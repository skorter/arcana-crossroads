// Risk test (Phase 2): can the phone read the card names, also upside down?
// This screen is only for testing and gets deleted before the merge.
import TextRecognition from "@react-native-ml-kit/text-recognition";
import { CameraView, useCameraPermissions } from "expo-camera";
import { ImageManipulator } from "expo-image-manipulator";
import { useRef, useState } from "react";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Point = { x: number; y: number };
type FoundLine = { text: string; angle: number | null };

// The first two corner points are the start and end of the top of the text.
// Upright text gives about 0 degrees, upside-down text about 180.
function getAngle(corners?: readonly Point[]) {
  if (!corners || corners.length < 2) return null;
  const [start, end] = corners;
  const degrees =
    (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI;
  return Math.round(degrees);
}

function getDirection(angle: number | null) {
  if (angle === null) return "direction unknown";
  const size = Math.abs(angle);
  if (size <= 45) return `upright (${angle}°)`;
  if (size >= 135) return `REVERSED (${angle}°)`;
  return `sideways (${angle}°)`;
}

export default function CardTest() {
  const camera = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const [turned, setTurned] = useState(false);
  const [lines, setLines] = useState<FoundLine[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function readText(uri: string) {
    const result = await TextRecognition.recognize(uri);
    const found = result.blocks.flatMap((block) =>
      block.lines.map((line) => ({
        text: line.text,
        angle: getAngle(line.cornerPoints),
      })),
    );
    setPhoto(uri);
    setLines(found);
  }

  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await task();
    } catch (e) {
      setError(String(e));
    }
    setBusy(false);
  }

  const takePhoto = () =>
    run(async () => {
      const picture = await camera.current?.takePictureAsync();
      if (!picture) return;
      setTurned(false);
      await readText(picture.uri);
    });

  const turnAndRead = () =>
    run(async () => {
      if (!photo) return;
      const image = await ImageManipulator.manipulate(photo)
        .rotate(180)
        .renderAsync();
      const saved = await image.saveAsync();
      setTurned(!turned);
      await readText(saved.uri);
    });

  function reset() {
    setPhoto(null);
    setLines([]);
    setTurned(false);
    setError(null);
  }

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          The camera is needed to read your cards.
        </Text>
        <Button title="Allow camera" onPress={requestPermission} />
      </View>
    );
  }

  if (!photo) {
    return (
      <View style={styles.fill}>
        <CameraView ref={camera} style={styles.fill} facing="back" />
        <View style={styles.bar}>
          {error && <Text style={styles.error}>{error}</Text>}
          <Button
            title={busy ? "Reading..." : "Take photo"}
            onPress={takePhoto}
            disabled={busy}
          />
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.results}>
      <Image
        source={{ uri: photo }}
        style={styles.photo}
        resizeMode="contain"
      />
      <Text style={styles.title}>
        {lines.length} lines found{turned ? " (photo turned 180°)" : ""}
      </Text>
      {lines.map((line, index) => (
        <Text key={index} style={styles.text}>
          {line.text} - {getDirection(line.angle)}
        </Text>
      ))}
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        title="Turn 180° and read again"
        onPress={turnAndRead}
        disabled={busy}
      />
      <Button title="New photo" onPress={reset} disabled={busy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { flex: 1, justifyContent: "center", padding: 24, gap: 16 },
  bar: { padding: 24, paddingBottom: 64, gap: 12 },
  results: { padding: 24, paddingBottom: 64, gap: 12 },
  photo: { width: "100%", height: 320 },
  title: { fontSize: 18, fontWeight: "bold" },
  text: { fontSize: 16 },
  error: { color: "red" },
});
