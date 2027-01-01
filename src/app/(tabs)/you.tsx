import { useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { ExpoSpeechRecognitionModule } from "expo-speech-recognition";
import { useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { RoomLightRow } from "@/components/RoomLightRow";
import { Screen } from "@/components/Screen";
import { useTheme } from "@/logic/theme/ThemeProvider";
import { themeChoices } from "@/logic/theme/themeManager";
import { spacing, textStyles } from "@/theme/typography";

const ICONS = {
  microphone:
    "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM5 11a7 7 0 0 0 14 0M12 18v3",
  camera:
    "M4 8h3l2-3h6l2 3h3v11H4ZM15.5 13a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0",
  card: "M7 3h10v18H7ZM9.5 5.5h5v13h-5Z",
};

type RowProps = {
  icon: keyof typeof ICONS;
  label: string;
  value?: string;
  good?: boolean;
  onPress: () => void;
};

function Row({ icon, label, value, good, onPress }: RowProps) {
  const { colors } = useTheme();

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d={ICONS[icon]} stroke={colors.accent} strokeWidth={1.6} />
      </Svg>
      <Text style={[textStyles.body, styles.grow, { color: colors.text }]}>
        {label}
      </Text>
      {value && (
        <Text
          style={[
            textStyles.label,
            { color: good ? colors.success : colors.textMuted },
          ]}
        >
          {value}
        </Text>
      )}
      <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
        <Path d="M9 6l6 6-6 6" stroke={colors.textMuted} strokeWidth={1.8} />
      </Svg>
    </Pressable>
  );
}

export default function You() {
  const { colors, choice, setChoice } = useTheme();
  const [camera, askCamera] = useCameraPermissions();
  const [microphoneAllowed, setMicrophoneAllowed] = useState(false);

  useEffect(() => {
    ExpoSpeechRecognitionModule.getPermissionsAsync()
      .then((permission) => setMicrophoneAllowed(permission.granted))
      .catch(() => setMicrophoneAllowed(false));
  }, []);

  // Android only asks a few times. After that, the phone's settings are the only way.
  async function changeCamera() {
    if (camera?.granted || camera?.canAskAgain === false)
      await Linking.openSettings();
    else await askCamera();
  }

  async function changeMicrophone() {
    const before = await ExpoSpeechRecognitionModule.getPermissionsAsync();
    if (before.granted || !before.canAskAgain) {
      await Linking.openSettings();
      return;
    }
    const after = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    setMicrophoneAllowed(after.granted);
  }

  const panel = [
    styles.panel,
    { backgroundColor: colors.surface, borderColor: colors.border },
  ];
  const label = [textStyles.label, { color: colors.textMuted }];

  return (
    <Screen title="You" subtitle="Settings for this phone">
      <View style={styles.section}>
        <Text style={label}>Access</Text>
        <View style={panel}>
          <Row
            icon="microphone"
            label="Microphone"
            value={microphoneAllowed ? "Allowed" : "Not allowed"}
            good={microphoneAllowed}
            onPress={changeMicrophone}
          />
          <View style={{ height: 1, backgroundColor: colors.border }} />
          <Row
            icon="camera"
            label="Camera"
            value={camera?.granted ? "Allowed" : "Not allowed"}
            good={camera?.granted}
            onPress={changeCamera}
          />
          <View style={{ height: 1, backgroundColor: colors.border }} />
          <RoomLightRow />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={label}>Theme</Text>
        <View
          accessibilityRole="radiogroup"
          style={[styles.choices, { borderColor: colors.textMuted }]}
        >
          {themeChoices.map(({ value, label: name }) => {
            const selected = value === choice;
            return (
              <Pressable
                key={value}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                onPress={() => setChoice(value)}
                style={[
                  styles.choice,
                  selected && {
                    backgroundColor: colors.surface,
                    borderColor: colors.accent,
                  },
                ]}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    textStyles.button,
                    styles.choiceText,
                    { color: selected ? colors.accent : colors.textMuted },
                  ]}
                >
                  {name}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={label}>Auto follows your phone for now.</Text>
      </View>

      {__DEV__ && (
        <View style={styles.section}>
          <Text style={label}>Risk tests (only while developing)</Text>
          <View style={panel}>
            <Row
              icon="card"
              label="Card test"
              onPress={() => router.navigate("/card-test")}
            />
            <View style={{ height: 1, backgroundColor: colors.border }} />
            <Row
              icon="microphone"
              label="Speech test"
              onPress={() => router.navigate("/speech-test")}
            />
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.s },
  panel: { borderRadius: 14, borderWidth: 1, paddingHorizontal: spacing.m },
  row: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 12 },
  grow: { flex: 1 },
  choices: {
    minHeight: 48,
    flexDirection: "row",
    padding: 3,
    borderRadius: 24,
    borderWidth: 1,
  },
  choice: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "transparent",
  },
  choiceText: { fontSize: 17 },
});
