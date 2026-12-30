import { createTheme, alpha } from "@mui/material/styles";

// Design tokens shared by the MUI theme and plain CSS (see index.css :root).
export const tokens = {
  bg: "#fff4ec",
  bgRaised: "#fffaf6",
  surface: "rgba(255, 255, 255, 0.76)",
  surfaceHover: "rgba(230, 35, 127, 0.07)",
  border: "rgba(120, 30, 70, 0.16)",
  borderStrong: "rgba(120, 30, 70, 0.32)",
  text: "#2b1020",
  muted: "#64404f",
  gold: "#6b4200",
  rose: "#b0175f",
  pink: "#c2186b",
  gradient: "linear-gradient(120deg, #ffc933 0%, #ffb3d1 50%, #ff6fab 100%)",
};

const display = "'Space Grotesk', 'Inter', system-ui, sans-serif";
const body = "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: tokens.gold, contrastText: "#ffffff" },
    secondary: { main: tokens.pink },
    info: { main: tokens.rose },
    background: { default: tokens.bg, paper: tokens.bgRaised },
    text: { primary: tokens.text, secondary: tokens.muted },
    divider: tokens.border,
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 700, letterSpacing: "-0.04em" },
    h2: { fontFamily: display, fontWeight: 700, letterSpacing: "-0.03em" },
    h3: { fontFamily: display, fontWeight: 700, letterSpacing: "-0.03em" },
    h4: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.02em" },
    h5: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.01em" },
    h6: { fontFamily: display, fontWeight: 600 },
    button: { fontFamily: display, fontWeight: 600, textTransform: "none", letterSpacing: 0 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: tokens.bg } },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: tokens.surface,
          border: `1px solid ${tokens.border}`,
        },
      },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 20 } },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          border: `1px solid ${tokens.borderStrong}`,
          borderRadius: 20,
          backgroundColor: tokens.bgRaised,
          boxShadow: "0 24px 64px rgba(90, 20, 50, 0.4)",
        },
        paperFullScreen: { borderRadius: 0, border: "none" },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: { backgroundColor: "rgba(60, 12, 38, 0.5)" },
        invisible: { backgroundColor: "transparent" },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "transparent" },
      styleOverrides: {
        root: {
          backgroundColor: "#ffe3ee",
          border: "none",
          borderBottom: `1px solid ${tokens.border}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 22, transition: "all .25s ease" },
        contained: {
          background: tokens.gradient,
          backgroundSize: "200% 100%",
          color: tokens.text,
          boxShadow: `0 0 0 0 ${alpha(tokens.rose, 0)}`,
          "&:hover": {
            backgroundPosition: "100% 0",
            boxShadow: `0 8px 30px -6px ${alpha(tokens.rose, 0.7)}`,
            transform: "translateY(-2px)",
          },
        },
        outlined: {
          borderColor: tokens.borderStrong,
          color: tokens.text,
          backgroundColor: tokens.surface,
          "&:hover": {
            borderColor: tokens.gold,
            backgroundColor: alpha(tokens.gold, 0.08),
            boxShadow: `0 0 24px -6px ${alpha(tokens.gold, 0.6)}`,
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: "all .2s ease", "&:hover": { backgroundColor: alpha(tokens.gold, 0.1) } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backgroundColor: tokens.surface,
          "& fieldset": { borderColor: tokens.border },
          "&:hover fieldset": { borderColor: tokens.borderStrong },
          "&.Mui-focused fieldset": { borderColor: tokens.gold },
          "&.Mui-focused": { boxShadow: `0 0 0 4px ${alpha(tokens.gold, 0.12)}` },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: tokens.border },
        head: {
          backgroundColor: tokens.bgRaised,
          color: tokens.muted,
          fontFamily: "'JetBrains Mono', monospace",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { transition: "background .2s", "&:hover": { backgroundColor: tokens.surfaceHover } },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.surface,
          "&::before": { display: "none" },
          "&.Mui-expanded": { borderColor: alpha(tokens.gold, 0.4) },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 500 },
        outlined: { borderColor: tokens.borderStrong, backgroundColor: tokens.surface },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: tokens.text,
          border: `1px solid ${tokens.borderStrong}`,
          fontSize: 12,
        },
      },
    },
  },
});

export default theme;
