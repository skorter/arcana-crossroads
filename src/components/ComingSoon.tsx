import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/logic/theme/ThemeProvider";
import { spacing, textStyles } from "@/logic/theme/typography";

import { Screen } from "./Screen";

type Props = { title: string; subtitle: string; text: string };

// For tabs that are not built yet.
export function ComingSoon({ title, subtitle, text }: Props) {
  const { colors } = useTheme();

  return (
    <Screen title={title} subtitle={subtitle}>
      <View style={styles.center}>
        <Text style={[textStyles.heading, { color: colors.accent }]}>
          Coming soon
        </Text>
        <Text
          style={[textStyles.body, styles.text, { color: colors.textMuted }]}
        >
          {text}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.s,
  },
  text: { textAlign: "center", maxWidth: 280 },
});
