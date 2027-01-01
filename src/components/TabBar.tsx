import type { BottomTabBarProps } from "expo-router/tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path } from "react-native-svg";

import { cardColors } from "@/logic/theme/palettes";
import { useTheme } from "@/logic/theme/ThemeProvider";
import { textStyles } from "@/logic/theme/typography";

const TABS: Record<string, { label: string; icon?: string }> = {
  today: {
    label: "Today",
    icon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z",
  },
  grimoire: {
    label: "Grimoire",
    icon: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3ZM5 17a3 3 0 0 1 3-3h11",
  },
  read: { label: "Read" }, // the raised card in the middle
  learn: {
    label: "Learn",
    icon: "M12 3c2.2 2.6 2.2 4.6 0 6-2.2-1.4-2.2-3.4 0-6ZM9 11h6v10H9ZM7 21h10",
  },
  you: {
    label: "You",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21a7.5 7.5 0 0 1 15 0",
  },
};

function ReadCard({ active }: { active: boolean }) {
  return (
    <View style={[styles.card, active && styles.cardActive]}>
      <View style={styles.cardInner}>
        <Svg
          width={26}
          height={26}
          viewBox="0 0 100 100"
          fill="none"
          stroke={cardColors.frame}
        >
          <Circle cx={50} cy={50} r={38} strokeWidth={2.5} />
          <Path d="M50 14 L71 79 L16 39 H84 L29 79 Z" strokeWidth={3} />
        </Svg>
      </View>
    </View>
  );
}

export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const tab = TABS[route.name];
        if (!tab) return null;
        const active = state.index === index;
        const color = active ? colors.accent : colors.textMuted;

        function open() {
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!active && !event.defaultPrevented) navigateToTab(route.key);
        }

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: active }}
            onPress={open}
            style={tab.icon ? styles.tab : styles.readTab}
          >
            {tab.icon ? (
              <Svg
                width={22}
                height={22}
                viewBox="0 0 24 24"
                fill="none"
                stroke={color}
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <Path d={tab.icon} />
              </Svg>
            ) : (
              <ReadCard active={active} />
            )}
            <Text style={[textStyles.tab, { color }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", borderTopWidth: 1 },
  tab: {
    flex: 1,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  readTab: {
    flex: 1,
    height: 100,
    marginTop: -39,
    marginBottom: 9,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  card: {
    width: 50,
    height: 70,
    padding: 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: cardColors.frame,
    backgroundColor: cardColors.background,
  },
  cardActive: { boxShadow: "0 0 22px rgba(214, 174, 100, 0.45)" },
  cardInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "rgba(214, 174, 100, 0.45)",
  },
});
