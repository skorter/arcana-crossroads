import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

import { FrameButton } from "@/components/FrameButton";
import { Screen } from "@/components/Screen";
import { useTheme } from "@/logic/theme/ThemeProvider";
import { spacing, textStyles } from "@/logic/theme/typography";

type PanelProps = { title: string; text: string; onPress?: () => void };

function Panel({ title, text, onPress }: PanelProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[
        styles.panel,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Text style={[textStyles.heading, { color: colors.text }]}>{title}</Text>
      <Text style={[textStyles.body, { color: colors.textMuted }]}>{text}</Text>
    </Pressable>
  );
}

export default function Today() {
  const date = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <Screen title="Today" subtitle={date}>
      <FrameButton
        label="Start a reading"
        onPress={() => router.navigate("/read")}
      />
      {/* Gets real content once readings are saved in the database. */}
      <Panel title="Continue" text="You have no unfinished reading." />
      <Panel
        title="Practise alone"
        text="Explain cards out loud to a practice client, without a real person at the table."
        onPress={() => router.navigate("/learn")}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing.xs,
    padding: spacing.l,
    borderRadius: 14,
    borderWidth: 1,
  },
});
