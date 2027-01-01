import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CandleScene, SCENE } from "@/components/CandleScene";
import { FrameButton } from "@/components/FrameButton";
import { useTheme } from "@/logic/theme/ThemeProvider";
import { fonts, spacing, textStyles } from "@/logic/theme/typography";

export default function Today() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [size, setSize] = useState({
    width: SCENE.width,
    height: SCENE.height,
  });

  // Make the scene big enough to fill the screen on every phone.
  const scale = Math.max(size.width / SCENE.width, size.height / SCENE.height);

  // Keep the question on one line, also on a narrow phone.
  const questionSize = Math.min(27, size.width * 0.066);

  return (
    <View
      style={[styles.screen, { backgroundColor: colors.scene.floor }]}
      onLayout={(event) => setSize(event.nativeEvent.layout)}
    >
      <View style={[styles.scene, { transform: [{ scale }] }]}>
        <CandleScene />
      </View>

      <View style={[styles.logo, { marginTop: insets.top + 48 * scale }]}>
        <Text
          accessibilityRole="header"
          style={[styles.name, { color: colors.text }]}
        >
          ARCANA
        </Text>
        <View style={styles.subtitle}>
          <View style={[styles.line, { backgroundColor: colors.accent }]} />
          <Text style={[styles.crossroads, { color: colors.accent }]}>
            CROSSROADS
          </Text>
          <View style={[styles.line, { backgroundColor: colors.accent }]} />
        </View>
      </View>

      <Pressable
        accessibilityRole="link"
        onPress={() => router.navigate("/learn")}
        style={[styles.practise, { top: insets.top }]}
      >
        <Text style={[textStyles.label, { color: colors.textMuted }]}>
          Practise alone
        </Text>
      </Pressable>

      <View style={[styles.start, { marginBottom: 52 * scale }]}>
        <Text
          style={[
            textStyles.heading,
            styles.question,
            { color: colors.text, fontSize: questionSize },
          ]}
        >
          Who sits across from you{" "}
          <Text style={{ fontFamily: fonts.headingItalic, color: colors.rose }}>
            tonight
          </Text>
          ?
        </Text>
        <FrameButton
          kind="secondary"
          label="Begin a reading"
          onPress={() => router.navigate("/read")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
  },
  scene: { position: "absolute", bottom: 0, transformOrigin: "50% 100%" },
  logo: { alignItems: "center", gap: 6 },
  name: {
    fontFamily: fonts.heading,
    fontSize: 42,
    lineHeight: 50,
    letterSpacing: 9,
  },
  subtitle: { flexDirection: "row", alignItems: "center", gap: 10 },
  crossroads: {
    fontFamily: fonts.heading,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: 6,
  },
  line: { width: 28, height: 1 },
  practise: {
    position: "absolute",
    right: spacing.l,
    minHeight: 48,
    justifyContent: "center",
  },
  start: { alignItems: "center", gap: spacing.l, paddingHorizontal: spacing.l },
  question: { textAlign: "center" },
});
