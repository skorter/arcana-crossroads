import type { ThemeName } from "../../theme/palettes";

// What the reader can choose on the You screen.
export type ThemeChoice = "auto" | ThemeName;

export const themeChoices: { value: ThemeChoice; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "candlelit", label: "Candlelit" },
];

// A theme chosen by hand always wins. Auto follows the phone for now;
// the light sensor takes this over in the next step.
export function pickTheme(
  choice: ThemeChoice,
  phoneIsLight: boolean,
): ThemeName {
  if (choice !== "auto") return choice;
  return phoneIsLight ? "light" : "dark";
}
