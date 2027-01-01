import { pickTheme } from "@/logic/theme/themeManager";

describe("pickTheme", () => {
  test("a theme chosen by hand always wins", () => {
    expect(pickTheme("candlelit", true)).toBe("candlelit");
    expect(pickTheme("light", false)).toBe("light");
  });

  test("auto follows the phone", () => {
    expect(pickTheme("auto", true)).toBe("light");
    expect(pickTheme("auto", false)).toBe("dark");
  });
});
