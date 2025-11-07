import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#1E4C9A" },
    secondary: { main: "#0AA1DD" },
    background: { default: "#EEF5FB", paper: "rgba(255,255,255,0.7)" },
    text: { primary: "#0E1B2A", secondary: "#6B7A90" },
  },
  typography: {
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    h1: { fontWeight: 800, letterSpacing: -0.5 },
    h2: { fontWeight: 700, letterSpacing: -0.2 },
    h4: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backdropFilter: "blur(10px)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
        },
      },
    },
  },
});

export default theme;
