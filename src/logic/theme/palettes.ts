// The three colour themes of "A candlelit room". Every screen takes its colours from here.

export type ThemeName = "light" | "dark" | "candlelit";

export type Palette = {
  background: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string; // gilt: the reading
  onAccent: string; // text on a gilt button
  rose: string; // Learn and the practice clients
  success: string;
  glow: string;
  tabBar: string;
  tabBarBorder: string;
  scene: {
    wall: string;
    curtain: string;
    curtainFold: string;
    pelmet: string;
    floor: string;
    floorLine: string;
    glow: string;
  };
};

export const palettes: Record<ThemeName, Palette> = {
  light: {
    background: "#F4EEE2",
    surface: "#EAE2D1",
    border: "#D6CBB5",
    text: "#1F1B36",
    textMuted: "#5E5878",
    accent: "#805C1C",
    onAccent: "#F4EEE2",
    rose: "#A63A66",
    success: "#56661C",
    glow: "#B05C78",
    tabBar: "#EDE5D5",
    tabBarBorder: "#DDD2BE",
    scene: {
      wall: "#F4EEE2",
      curtain: "#DCC3C6",
      curtainFold: "#CDAFB5",
      pelmet: "#C9A9B0",
      floor: "#DFCFB6",
      floorLine: "#CDBB9E",
      glow: "#FFF6DC",
    },
  },
  dark: {
    background: "#16142A",
    surface: "#211D3E",
    border: "#2C2850",
    text: "#F2EADB",
    textMuted: "#A8A1C4",
    accent: "#D6AE64",
    onAccent: "#16142A",
    rose: "#E07AA0",
    success: "#B5C27A",
    glow: "#8C3470",
    tabBar: "#100E20",
    tabBarBorder: "#2C2850",
    scene: {
      wall: "#16142A",
      curtain: "#2C1840",
      curtainFold: "#1D0F2C",
      pelmet: "#22122F",
      floor: "#241A30",
      floorLine: "#1A1224",
      glow: "#FFA854",
    },
  },
  candlelit: {
    background: "#0D0B1A",
    surface: "#171226",
    border: "#2A2038",
    text: "#DCCBA8",
    textMuted: "#A39288",
    accent: "#C08A4A",
    onAccent: "#0D0B1A",
    rose: "#C26A86",
    success: "#9AA565",
    glow: "#7A2C60",
    tabBar: "#090712",
    tabBarBorder: "#2A2038",
    scene: {
      wall: "#0D0B1A",
      curtain: "#241232",
      curtainFold: "#160A20",
      pelmet: "#1A0D24",
      floor: "#1C1424",
      floorLine: "#130D1A",
      glow: "#FFA854",
    },
  },
};

// Tarot cards stay dark in every theme, like the real deck on the table.
export const cardColors = {
  background: "#231C3E",
  frame: "#D6AE64",
  line: "#F0CF8A",
  backFrame: "#6C5A86",
  backLine: "#8E7AB0",
};

// Only for dots and emblem lines, never for text.
export const suitColors = {
  cups: "#6FB5AC",
  wands: "#E0866A",
  swords: "#9DB0E0",
  pentacles: "#B5C27A",
};
