import { contrast } from "@/theme/contrast";
import { palettes, type ThemeName } from "@/theme/palettes";

const names = Object.keys(palettes) as ThemeName[];

describe.each(names)("contrast in the %s theme", (name) => {
  const colors = palettes[name];

  test.each(["text", "textMuted", "accent", "rose", "success"] as const)(
    "%s is readable on the background and on panels",
    (color) => {
      expect(contrast(colors[color], colors.background)).toBeGreaterThanOrEqual(
        4.5,
      );
      expect(contrast(colors[color], colors.surface)).toBeGreaterThanOrEqual(
        4.5,
      );
    },
  );

  test("the tab bar labels are readable", () => {
    expect(contrast(colors.textMuted, colors.tabBar)).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(contrast(colors.accent, colors.tabBar)).toBeGreaterThanOrEqual(4.5);
  });

  test("text on a gilt button is readable", () => {
    expect(contrast(colors.onAccent, colors.accent)).toBeGreaterThanOrEqual(
      4.5,
    );
  });

  test("text on the Start screen is readable", () => {
    expect(contrast(colors.text, colors.scene.floor)).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(contrast(colors.accent, colors.scene.floor)).toBeGreaterThanOrEqual(
      3,
    );
  });
});
