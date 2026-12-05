export const breakpoints = {
  mobile: "@media (max-width: 1024px)",
  tablet: "@media (min-width: 641px) and (max-width: 1024px)",
  desktop: "@media (min-width: 1025px)",
}

export const layout = {
  maxWidth: "1200px",
  gutter: "2rem",
  gutterMobile: "1.25rem",
}

/* One measure and one gutter for every top-level section, so content aligns
   down the page instead of each section setting its own edge. */
export const container = `
  width: 100%;
  max-width: ${layout.maxWidth};
  margin-inline: auto;
  padding-inline: ${layout.gutter};

  ${breakpoints.mobile} {
    padding-inline: ${layout.gutterMobile};
  }
`

/* Four steps, so a card never has to invent its own corner. */
export const radius = {
  sm: "8px",
  md: "12px",
  lg: "16px",
  pill: "999px",
}

/* Cards separate from the ground by value, not by shadow, so these stay low
   and are spent only on the few things that genuinely float. */
export const elevation = {
  none: "none",
  low: "0 1px 2px rgba(0, 0, 0, 0.16)",
  mid: "0 2px 4px rgba(0, 0, 0, 0.14), 0 10px 24px rgba(0, 0, 0, 0.16)",
  high: "0 4px 8px rgba(0, 0, 0, 0.16), 0 18px 40px rgba(0, 0, 0, 0.20)",
}

/* The page is lit once, warmly, from above — low sun over the field. Both
   stops sit at tiny alphas, which is what keeps it from banding the way a
   two-colour gradient does. Used on the hero and the blog pages so the whole
   site shares one light source. */
export const duskWash = `
  radial-gradient(
      120% 75% at 50% -8%,
      rgba(221, 161, 94, 0.16) 0%,
      rgba(221, 161, 94, 0.06) 34%,
      rgba(221, 161, 94, 0) 66%
    ),
    radial-gradient(
      95% 60% at 86% 2%,
      rgba(52, 80, 126, 0.07) 0%,
      rgba(52, 80, 126, 0) 62%
    )
`

export const theme = {
  light: {
    fontSize: "16px",

    /* Home whites: cream wool, navy lettering, red stitching. Navy is the
       cream's true complement, so text reads crisp without going black. */
    background: "#FAF4E2",
    surface: "#F3EBD4",
    surfaceRaised: "#EBE1C6",

    foreground: "#1E2B42",
    primaryText: "#24334C",
    textMuted: "#4A566B",
    textSubtle: "#57627A",

    // Hairlines. `line` divides, `lineStrong` bounds a card.
    line: "rgba(30, 43, 66, 0.12)",
    lineStrong: "rgba(30, 43, 66, 0.2)",

    secondaryText: "#FAF4E2",
    card: "#F3EBD4",
    cardForeground: "#1E2B42",
    popover: "#FAF4E2",
    popoverForeground: "#1E2B42",
    primary: "#24395C",
    primaryForeground: "#FAF4E2",
    secondary: "#C8443B",
    secondaryForeground: "#FFFDF6",
    muted: "#EBE1C6",
    mutedForeground: "#4A566B",
    accent: "#C8443B",
    accentForeground: "#FFFDF6",
    destructive: "#B03049",
    destructiveForeground: "#ffffff",
    border: "rgba(30, 43, 66, 0.2)",
    input: "transparent",
    inputBackground: "#F3EBD4",
    switchBackground: "#cbced4",
    fontWeightMedium: 500,
    fontWeightNormal: 400,
    ring: "#C8443B",

    radius: radius.md,

    /* Keys keep their field names so components don't change: `bronze` is
       now the stitch red, `olive` the jersey navy. */
    olive: "#34507E",
    oliveText: "#4A566B",
    oliveSurface: "#34507E",
    forest: "#1B2740",
    cream: "#FFFDF6",
    chalk: "#1E2B42",
    bronze: "#C8443B",
    bronzeLight: "#D85A4F",
    rust: "#C8443B",
    onAccent: "#FFFDF6",

    // Icon colours
    github: "#1E2B42",
    linkedin: "#0A66C2",
    instagram: "#C13584",
  },

  dark: {
    fontSize: "16px",

    /* Surface ladder. Moss rather than forest: the old #283618 carried too
       much chroma for how dark it was and read as harsh over a whole page.
       Each step is roughly 1.2:1 above the last. */
    background: "#2F3629",
    surface: "#384031",
    surfaceRaised: "#414A39",

    /* Cream at #FEFAE0 hits ~12:1 on this ground, which reads as glare over a
       whole page. #EFEAD2 still clears AAA at ~10:1 and stops shimmering. */
    foreground: "#EFEAD2",
    primaryText: "#EFEAD2",
    textMuted: "#B9BE9E",
    textSubtle: "#99A578",

    line: "rgba(239, 234, 210, 0.12)",
    lineStrong: "rgba(239, 234, 210, 0.2)",

    secondaryText: "#606C38",
    card: "#384031",
    cardForeground: "#EFEAD2",
    popover: "#384031",
    popoverForeground: "#EFEAD2",
    primary: "#606C38",
    primaryForeground: "#EFEAD2",
    secondary: "#DDA15E",
    secondaryForeground: "#252B20",
    muted: "#414A39",
    mutedForeground: "#B9BE9E",
    accent: "#DDA15E",
    accentForeground: "#252B20",
    destructive: "#8C4A2F",
    destructiveForeground: "#F2C4A8",
    border: "rgba(239, 234, 210, 0.2)",
    input: "rgba(239, 234, 210, 0.06)",
    ring: "#DDA15E",
    fontWeightMedium: 500,
    fontWeightNormal: 400,

    radius: radius.md,

    // Field colours
    olive: "#7A8A4F",
    oliveText: "#99A578",
    oliveSurface: "#414A39",
    forest: "#252B20",
    cream: "#FEFAE0",
    chalk: "#EFEAD2",
    bronze: "#DDA15E",
    bronzeLight: "#E8B87A",
    /* softened from #d4823e: two warm tones this close were reading as one
       muddy accent, so bronze owns the UI and clay-rust stays illustration */
    rust: "#C4763F",
    onAccent: "#283618",

    // Icon colours
    github: "#E8CDB4",
    linkedin: "#4A9BE0",
    instagram: "#D46FA8",
  },
}

export default theme
