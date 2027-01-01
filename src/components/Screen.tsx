import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { useTheme } from "@/logic/theme/ThemeProvider";
import { spacing, textStyles } from "@/logic/theme/typography";

type Props = { title: string; subtitle?: string; children?: ReactNode };

// The base of most screens: background, plum glow at the top and a title.
export function Screen({ title, subtitle, children }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.fill, { backgroundColor: colors.background }]}>
      <Svg style={styles.glow} width="100%" height={280} pointerEvents="none">
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="10%" rx="80%" ry="85%">
            <Stop offset="0" stopColor={colors.glow} stopOpacity={0.4} />
            <Stop offset="1" stopColor={colors.glow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#glow)" />
      </Svg>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.l },
        ]}
      >
        <View>
          <Text
            accessibilityRole="header"
            style={[textStyles.title, { color: colors.text }]}
          >
            {title}
          </Text>
          {subtitle && (
            <Text style={[textStyles.label, { color: colors.textMuted }]}>
              {subtitle}
            </Text>
          )}
        </View>
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  glow: { position: "absolute", top: 0, left: 0 },
  content: {
    paddingHorizontal: spacing.l,
    paddingBottom: 56,
    gap: spacing.l,
    flexGrow: 1,
  },
});
