import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { useTheme } from "@/logic/theme/ThemeProvider";
import { spacing, textStyles } from "@/logic/theme/typography";

type Props = {
  label: string;
  onPress: () => void;
  kind?: "primary" | "secondary";
};

function Star({ color }: { color: string }) {
  return (
    <Svg width={12} height={12} viewBox="0 0 100 100">
      <Path
        d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z"
        fill={color}
      />
    </Svg>
  );
}

// A button with the double frame of a tarot card.
export function FrameButton({ label, onPress, kind = "primary" }: Props) {
  const { colors } = useTheme();
  const primary = kind === "primary";
  const ink = primary ? colors.onAccent : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.outer,
        {
          borderColor: colors.accent,
          backgroundColor: primary ? colors.accent : colors.background,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.inner,
          { borderColor: primary ? colors.onAccent : colors.accent },
        ]}
      >
        <Star color={primary ? colors.onAccent : colors.accent} />
        <Text style={[textStyles.button, { color: ink }]}>{label}</Text>
        <Star color={primary ? colors.onAccent : colors.accent} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: { minHeight: 58, borderRadius: 29, borderWidth: 1, padding: 4 },
  inner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.m,
    paddingHorizontal: spacing.l,
    borderRadius: 25,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
