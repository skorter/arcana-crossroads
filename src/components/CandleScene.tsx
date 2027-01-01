import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

import { cardColors } from "@/logic/theme/palettes";
import { useTheme } from "@/logic/theme/ThemeProvider";

// The scene is drawn on this size and then scaled to fill the screen.
export const SCENE = { width: 390, height: 758 };

const STAR = "M50 8 L57 43 L92 50 L57 57 L50 92 L43 57 L8 50 L43 43 Z";
const MOON = "M30 26 a26 26 0 1 0 40 0 a20 20 0 1 1 -40 0 Z";
const WHEEL = "M50 8 V92 M8 50 H92 M80 50 a30 30 0 1 1 -60 0 a30 30 0 1 1 60 0";

function TableCard({
  icon,
  turn,
  main,
}: {
  icon: string;
  turn: string;
  main?: boolean;
}) {
  return (
    <View
      style={[
        styles.card,
        { transform: [{ rotate: turn }] },
        main && { width: 92, height: 150, borderColor: cardColors.frame },
        main && { boxShadow: "0 0 36px rgba(214, 174, 100, 0.5)" },
      ]}
    >
      <View style={styles.cardInner}>
        <Svg
          width={main ? 50 : 40}
          height={main ? 50 : 40}
          viewBox="0 0 100 100"
        >
          <Path
            d={icon}
            fill="none"
            stroke={main ? cardColors.line : cardColors.backLine}
            strokeWidth={3}
          />
        </Svg>
      </View>
    </View>
  );
}

// The room on the Today screen: curtains, a candle, a crystal ball and three cards.
export function CandleScene() {
  const { colors, name } = useTheme();
  const { scene } = colors;
  const daylight = name === "light";
  const reducedMotion = useReducedMotion();
  const flicker = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) return;
    flicker.set(
      withRepeat(
        withTiming(1, { duration: 850, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      ),
    );
  }, [flicker, reducedMotion]);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.7 + flicker.get() * 0.3,
    transform: [{ scale: 1 + flicker.get() * 0.1 }],
  }));
  const flameStyle = useAnimatedStyle(() => ({
    transformOrigin: "50% 100%",
    transform: [
      { scaleX: 1 - flicker.get() * 0.1 },
      { scaleY: 1 + flicker.get() * 0.1 },
    ],
  }));

  return (
    <View style={styles.scene} importantForAccessibility="no-hide-descendants">
      <Svg
        width={390}
        height={758}
        viewBox="0 64 390 758"
        style={StyleSheet.absoluteFill}
      >
        <Defs>
          <RadialGradient id="plum" cx="50%" cy="32%" rx="70%" ry="45%">
            <Stop
              offset="0"
              stopColor={colors.glow}
              stopOpacity={daylight ? 0.14 : 0.38}
            />
            <Stop offset="1" stopColor={colors.glow} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="warm" cx="20%" cy="52%" rx="62%" ry="32%">
            <Stop offset="0" stopColor={scene.glow} stopOpacity={0.26} />
            <Stop offset="1" stopColor={scene.glow} stopOpacity={0} />
          </RadialGradient>
          <LinearGradient id="wax" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#A8987C" />
            <Stop offset="0.4" stopColor="#E3D7BE" />
            <Stop offset="1" stopColor="#8F7F66" />
          </LinearGradient>
        </Defs>

        <Rect y={64} width={390} height={758} fill={scene.wall} />
        <Rect y={64} width={390} height={758} fill="url(#plum)" />

        <Path
          d="M0 0 H92 C74 140 98 280 70 420 C58 480 66 520 48 560 H0 Z"
          fill={scene.curtain}
        />
        <Path
          d="M390 0 H298 C316 140 292 280 320 420 C332 480 324 520 342 560 H390 Z"
          fill={scene.curtain}
        />
        <Path
          d="M24 0 C18 190 34 380 16 560 M52 0 C44 170 60 340 40 520 M76 0 C66 150 80 300 60 450 M366 0 C372 190 356 380 374 560 M338 0 C346 170 330 340 350 520 M314 0 C324 150 310 300 330 450"
          stroke={scene.curtainFold}
          strokeWidth={5}
          fill="none"
        />
        <Path d="M0 64 H390 V76 C300 90 90 90 0 76 Z" fill={scene.pelmet} />

        <Rect y={552} width={390} height={270} fill={scene.floorLine} />
        <Path d="M-40 844 L44 478 H346 L430 844 Z" fill={scene.floor} />
        <Path
          d="M104 478 L40 844 M164 478 L144 844 M226 478 L246 844 M286 478 L350 844"
          stroke={scene.floorLine}
          strokeWidth={1.5}
        />
        <Rect y={64} width={390} height={758} fill="url(#warm)" />

        <Rect x={78} y={394} width={36} height={92} rx={4} fill="url(#wax)" />
        <Rect x={82} y={394} width={7} height={26} rx={3} fill="#E8DDC6" />
        <Path d="M96 388 V395" stroke="#2A1E14" strokeWidth={2} />

        <G opacity={0.9}>
          <Path d="M296 380 h16 v16 h-16 Z" fill="#3A2A22" />
          <Path
            d="M298 396 h12 v20 h-12 Z"
            fill="#AA8CD2"
            fillOpacity={0.15}
            stroke={cardColors.backLine}
            strokeOpacity={0.6}
          />
          <Circle
            cx={304}
            cy={446}
            r={36}
            fill="#966EC8"
            fillOpacity={0.15}
            stroke={cardColors.backLine}
            strokeOpacity={0.6}
          />
          <Path
            d="M282 432 a26 26 0 0 1 14 -18"
            stroke="#FFF0FF"
            strokeOpacity={0.6}
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
          <Circle cx={312} cy={456} r={3} fill="#F7D9A0" />
        </G>
      </Svg>

      <Animated.View style={[styles.halo, haloStyle]}>
        <Svg width={100} height={100}>
          <Defs>
            <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#FFC46E" stopOpacity={0.5} />
              <Stop offset="1" stopColor="#FF9646" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={50} cy={50} r={50} fill="url(#halo)" />
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.flame, flameStyle]}>
        <Svg width={14} height={28} viewBox="0 0 14 28">
          <Defs>
            <RadialGradient id="flame" cx="50%" cy="72%" rx="50%" ry="75%">
              <Stop offset="0" stopColor="#FFF6DC" />
              <Stop offset="0.5" stopColor="#FFC266" />
              <Stop
                offset="1"
                stopColor="#FF8232"
                stopOpacity={daylight ? 0.9 : 0.4}
              />
            </RadialGradient>
          </Defs>
          <Path
            d="M7 0 C10 9 14 13 14 19 A7 8 0 0 1 0 19 C0 13 4 9 7 0 Z"
            fill="url(#flame)"
          />
        </Svg>
      </Animated.View>

      <View style={styles.table}>
        <TableCard icon={WHEEL} turn="-5deg" />
        <TableCard icon={STAR} turn="0deg" main />
        <TableCard icon={MOON} turn="5deg" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { width: SCENE.width, height: SCENE.height, overflow: "hidden" },
  halo: { position: "absolute", left: 46, top: 276 },
  flame: { position: "absolute", left: 89, top: 298 },
  table: {
    position: "absolute",
    top: 422,
    left: 0,
    right: 0,
    height: 170,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    transform: [{ perspective: 620 }, { rotateX: "54deg" }],
  },
  card: {
    width: 86,
    height: 140,
    padding: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: cardColors.backFrame,
    backgroundColor: cardColors.background,
  },
  cardInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "rgba(160, 140, 200, 0.35)",
  },
});
