import { createContext, useContext, useState, type ReactNode } from "react";
import { useColorScheme } from "react-native";

import { palettes, type Palette, type ThemeName } from "../../theme/palettes";
import { pickTheme, type ThemeChoice } from "./themeManager";

type Theme = {
  name: ThemeName;
  colors: Palette;
  choice: ThemeChoice;
  setChoice: (choice: ThemeChoice) => void;
};

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Not saved yet: the database comes later in this phase.
  const [choice, setChoice] = useState<ThemeChoice>("auto");
  const phoneIsLight = useColorScheme() === "light";
  const name = pickTheme(choice, phoneIsLight);

  return (
    <ThemeContext.Provider
      value={{ name, colors: palettes[name], choice, setChoice }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme only works inside ThemeProvider");
  return theme;
}
