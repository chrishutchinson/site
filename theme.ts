import { Theme } from "theme-ui";

// The design language of /pal, applied to the whole site: a white page, one
// narrow centred column, Instrument Sans, quiet grey for secondary text,
// cobalt for focus, and a terracotta pill for the one thing to do next.

const sans = `"Instrument Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`;
const mono = `ui-monospace, SFMono-Regular, Menlo, monospace`;

const theme: Theme = {
  config: {
    useColorSchemeMediaQuery: "system",
    useLocalStorage: false,
  },
  colors: {
    text: "#14162a",
    background: "#ffffff",
    muted: "#5d6177",
    line: "#e2e4ed",
    surface: "#f1f2f7",
    primary: "#22398a",
    accent: "#22398a",
    cta: "#b3412c",
    ctaText: "#ffffff",
    // Older names some components still use.
    buff: "#ffffff",
    subtle: "#5d6177",
    gray: "#5d6177",
    modes: {
      dark: {
        text: "#ededee",
        background: "#0f0f10",
        muted: "#a1a1a6",
        line: "#2a2a2c",
        surface: "#1c1c1e",
        primary: "#8fa6e8",
        accent: "#8fa6e8",
        cta: "#d4583e",
        ctaText: "#ffffff",
        buff: "#0f0f10",
        subtle: "#a1a1a6",
        gray: "#a1a1a6",
      },
    },
  },
  fonts: {
    body: sans,
    heading: sans,
    monospace: mono,
  },
  fontSizes: [12, 13, 14, 15, 16, 20, 28, 40, 52],
  lineHeights: {
    heading: 1.25,
    body: 1.6,
    article: 1.7,
  },
  fontWeights: {
    body: 400,
    medium: 500,
    semibold: 600,
    heading: 700,
  },
  sizes: {
    column: 560,
  },
  links: {
    nav: {
      color: "muted",
      textDecoration: "none",
      ":hover": { color: "text" },
    },
    plain: {
      color: "inherit",
      textDecoration: "none",
    },
    navLink: {
      color: "inherit",
      textDecoration: "none",
    },
  },
  buttons: {
    primary: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      font: `600 14.5px/1 ${sans}`,
      px: "20px",
      py: "13px",
      borderRadius: 999,
      bg: "cta",
      color: "ctaText",
      textDecoration: "none",
      cursor: "pointer",
      ":hover": { filter: "brightness(1.08)" },
    },
    outline: {
      variant: "buttons.primary",
      bg: "transparent",
      color: "text",
      boxShadow: (t) => `inset 0 0 0 1px ${t.colors?.line}`,
      ":hover": {
        filter: "none",
        boxShadow: (t) => `inset 0 0 0 1px ${t.colors?.muted}`,
      },
    },
  },
  text: {
    body: {
      fontFamily: "body",
      lineHeight: "body",
      fontWeight: "body",
    },
    article: {
      fontFamily: "body",
      fontSize: 4,
      lineHeight: "article",
      fontWeight: "body",
    },
    heading: {
      fontFamily: "heading",
      lineHeight: "heading",
      fontWeight: "heading",
      letterSpacing: "-0.02em",
    },
    label: {
      fontSize: 1,
      color: "muted",
    },
    blockquote: {
      display: "block",
      pl: 3,
      borderLeft: "2px solid",
      borderColor: "line",
      color: "muted",
    },
  },
  styles: {
    root: {
      fontFamily: "body",
      fontSize: 3,
      fontWeight: "body",
      lineHeight: "body",
      color: "text",
      bg: "background",
      WebkitFontSmoothing: "antialiased",
      textUnderlineOffset: "3px",
      "*:focus-visible": {
        outline: "2px solid",
        outlineColor: "accent",
        outlineOffset: "3px",
        borderRadius: "6px",
      },
      "::selection": {
        bg: "surface",
      },
      code: {
        fontFamily: "monospace",
        fontSize: "0.9em",
      },
    },
    hr: {
      border: 0,
      height: "1px",
      bg: "line",
    },
    a: {
      color: "inherit",
      textDecorationColor: (t) => t.colors?.line as string,
      textDecorationThickness: "1px",
      transition: "text-decoration-color .15s ease",
      ":hover": {
        textDecorationColor: (t) => t.colors?.muted as string,
      },
    },
    h1: {
      variant: "text.heading",
    },
    h2: {
      variant: "text.heading",
    },
  },
};

export default theme;
