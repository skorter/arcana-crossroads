// Risk test (Phase 2): does the phone understand me when I explain a card?
// This screen is only for testing and gets deleted before the merge.
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { useRef, useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

const LANGUAGE = "en-US";
const ON_DEVICE_SERVICE = "com.google.android.as";

// Example cards with a few words you could use in your explanation.
const CARDS = [
  {
    name: "The Sun",
    concepts: ["joy", "success", "energy"],
    example:
      "This card is the Sun. It stands for joy and success, and it gives you a lot of energy.",
  },
  {
    name: "The Hermit",
    concepts: ["alone", "wisdom", "reflection"],
    example:
      "This card is the Hermit. He is alone, but he finds wisdom through quiet reflection.",
  },
  {
    name: "Three of Cups",
    concepts: ["friends", "celebration", "together"],
    example:
      "This is the Three of Cups. It is a celebration with friends who are happy together.",
  },
];

export default function SpeechTest() {
  const [cardIndex, setCardIndex] = useState(0);
  const [onPhoneOnly, setOnPhoneOnly] = useState(true);
  const [useCardWords, setUseCardWords] = useState(false);
  const [listening, setListening] = useState(false);
  const [finished, setFinished] = useState(""); // text that will not change anymore
  const [current, setCurrent] = useState(""); // the sentence you are saying now
  const [live, setLive] = useState<string[]>([]); // the last live text of each finished sentence
  const [message, setMessage] = useState("");
  const lastLive = useRef(""); // the newest live text, before the phone makes it final

  useSpeechRecognitionEvent("start", () => setListening(true));
  useSpeechRecognitionEvent("end", () => setListening(false));
  useSpeechRecognitionEvent("error", (event) => {
    setMessage(`Error: ${event.error} - ${event.message}`);
  });
  useSpeechRecognitionEvent("result", (event) => {
    const text = event.results[0]?.transcript ?? "";
    if (event.isFinal) {
      setFinished((before) => `${before} ${text}`.trim());
      const liveSentence = lastLive.current || text;
      setLive((before) => [...before, liveSentence]);
      lastLive.current = "";
      setCurrent("");
    } else {
      lastLive.current = text;
      setCurrent(text);
    }
  });

  const card = CARDS[cardIndex];
  const finalText = `${finished} ${current}`.trim();
  const liveText = [...live, current].join(" ").trim();
  const hears = (text: string, words: string) =>
    text.toLowerCase().includes(words.toLowerCase());

  async function checkModel() {
    try {
      const { installedLocales } =
        await ExpoSpeechRecognitionModule.getSupportedLocales({
          androidRecognitionServicePackage: ON_DEVICE_SERVICE,
        });
      setMessage(
        installedLocales.includes(LANGUAGE)
          ? `The offline model for ${LANGUAGE} is installed.`
          : `Not installed: ${LANGUAGE}. Installed: ${installedLocales.join(", ") || "none"}`,
      );
    } catch (e) {
      setMessage(String(e));
    }
  }

  async function downloadModel() {
    try {
      const result =
        await ExpoSpeechRecognitionModule.androidTriggerOfflineModelDownload({
          locale: LANGUAGE,
        });
      setMessage(`${result.status}: ${result.message}`);
    } catch (e) {
      setMessage(String(e));
    }
  }

  async function start() {
    const permission =
      await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!permission.granted) {
      setMessage("The microphone is needed to hear your explanation.");
      return;
    }
    clear();
    ExpoSpeechRecognitionModule.start({
      lang: LANGUAGE,
      interimResults: true,
      continuous: true,
      requiresOnDeviceRecognition: onPhoneOnly,
      // Tells the recognizer which words it can expect.
      contextualStrings: useCardWords ? [card.name, ...card.concepts] : [],
    });
  }

  function clear() {
    setFinished("");
    setCurrent("");
    setLive([]);
    lastLive.current = "";
    setMessage("");
  }

  function nextCard() {
    clear();
    setCardIndex((cardIndex + 1) % CARDS.length);
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>1. Offline model</Text>
      <Button
        title="Check the model"
        onPress={checkModel}
        disabled={listening}
      />
      <Button
        title="Download the model"
        onPress={downloadModel}
        disabled={listening}
      />
      <View style={styles.row}>
        <Text style={styles.text}>Only on this phone</Text>
        <Switch
          value={onPhoneOnly}
          onValueChange={setOnPhoneOnly}
          disabled={listening}
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>Tell it the card words</Text>
        <Switch
          value={useCardWords}
          onValueChange={setUseCardWords}
          disabled={listening}
        />
      </View>
      {message !== "" && <Text style={styles.message}>{message}</Text>}

      <Text style={styles.title}>2. Explain: {card.name}</Text>
      <Text style={styles.text}>Say: “{card.example}”</Text>
      {[card.name, ...card.concepts].map((words) => (
        <Text key={words} style={styles.text}>
          {words}: live {hears(liveText, words) ? "✓" : "✗"} final{" "}
          {hears(finalText, words) ? "✓" : "✗"}
        </Text>
      ))}
      {listening ? (
        <Button
          title="Stop"
          color="#B3261E"
          onPress={() => ExpoSpeechRecognitionModule.stop()}
        />
      ) : (
        <Button title="Start listening" onPress={start} />
      )}
      <Button title="Next card" onPress={nextCard} disabled={listening} />

      <Text style={styles.title}>3. What the phone heard</Text>
      <Text style={styles.text}>
        Live: {liveText || (listening ? "listening..." : "nothing yet")}
      </Text>
      <Text style={styles.text}>Final: {finalText || "nothing yet"}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, paddingBottom: 64, gap: 12 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 18, fontWeight: "bold", marginTop: 12 },
  text: { fontSize: 16 },
  message: { fontSize: 14, color: "#B3261E" },
});
