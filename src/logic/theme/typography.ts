// Names of the fonts that are loaded in src/app/_layout.tsx.
export const fonts = {
  heading: "CormorantGaramond_500Medium",
  headingBold: "CormorantGaramond_600SemiBold",
  headingItalic: "CormorantGaramond_500Medium_Italic",
  body: "DMSans_400Regular",
  bodyMedium: "DMSans_500Medium",
};

// Cormorant Garamond: card names, titles and buttons. Italic: the reader's own words.
// DM Sans: everything functional.
export const textStyles = {
  title: { fontFamily: fonts.heading, fontSize: 40, lineHeight: 46 },
  heading: { fontFamily: fonts.heading, fontSize: 27, lineHeight: 33 },
  button: { fontFamily: fonts.headingBold, fontSize: 20, lineHeight: 26 },
  quote: { fontFamily: fonts.headingItalic, fontSize: 21, lineHeight: 28 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18 },
  tab: { fontFamily: fonts.body, fontSize: 11, lineHeight: 14 },
};

export const spacing = { xs: 4, s: 8, m: 14, l: 20, xl: 32 };
