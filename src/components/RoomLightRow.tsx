import { StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { useTheme } from "@/logic/theme/ThemeProvider";
import { useRoomLight } from "@/logic/theme/useRoomLight";
import { textStyles } from "@/theme/typography";

const SUN =
  "M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5";

// Shows what the light sensor measures right now.
export function RoomLightRow() {
  const { colors } = useTheme();
  const lux = useRoomLight();

  return (
    <View style={styles.row}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d={SUN} stroke={colors.accent} strokeWidth={1.6} />
      </Svg>
      <Text style={[textStyles.body, styles.label, { color: colors.text }]}>
        Room light
      </Text>
      <Text style={[textStyles.label, { color: colors.textMuted }]}>
        {lux === null ? "No light sensor" : `${Math.round(lux)} lux`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 12 },
  label: { flex: 1 },
});
