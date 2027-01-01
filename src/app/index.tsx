import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CandleScene, SCENE } from "@/components/CandleScene";
import { FrameButton } from "@/components/FrameButton";
import { useTheme } from "@/logic/theme/ThemeProvider";
import { fonts } from "@/logic/theme/typography";

// The first screen when you open the app.
export default function Start() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [size, setSize] = useState({
    width: SCENE.width,
    height: SCENE.height,
  });

  // Make the scene big enough to fill the screen on every phone.
  const scale = Math.max(size.width / SCENE.width, size.height / SCENE.height);

  return (
    <View
      style={[styles.screen, { backgroundColor: colors.scene.floor }]}
      onLayout={(event) => setSize(event.nativeEvent.layout)}
    >
      <View style={[styles.scene, { transform: [{ scale }] }]}>
        <CandleScene />
      </View>

      <View style={[styles.logo, { marginTop: insets.top + 64 }]}>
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

      <View style={{ marginBottom: insets.bottom + 56 }}>
        {/* replace: the back button closes the app instead of coming back here */}
        <FrameButton
          kind="secondary"
          label="Cross the threshold"
          onPress={() => router.replace("/today")}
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
});
