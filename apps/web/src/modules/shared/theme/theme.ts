import { createTheme } from "@mui/material/styles";

export const frotaPrimeTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#293a30",
      light: "#3a5142",
      dark: "#1d2923",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#d7ed6d",
      light: "#e4f496",
      dark: "#bfd94a",
      contrastText: "#202722",
    },
    background: {
      default: "#edf0eb",
      paper: "#f8f9f6",
    },
    text: {
      primary: "#202722",
      secondary: "#68746d",
    },
    divider: "#dce1db",
    success: {
      main: "#597c43",
      light: "#edf4e6",
      dark: "#304b29",
      contrastText: "#304b29",
    },
    error: {
      main: "#bd563d",
      light: "#fbefeb",
      dark: "#8c3829",
      contrastText: "#8c3829",
    },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 600,
      color: "#26332a",
    },
    h2: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 600,
      color: "#26332a",
    },
    h3: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 600,
      color: "#26332a",
    },
    h4: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 600,
      color: "#26332a",
    },
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 3,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#edf0eb",
          color: "#202722",
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 3,
          fontWeight: 700,
          letterSpacing: "0.01em",
          transition:
            "background-color 140ms ease, border-color 140ms ease, transform 140ms ease",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 3,
          fontSize: "0.875rem",
          color: "#202722",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#cbd3cc",
            transition: "border-color 120ms ease",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#929b94",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#455f4d",
            borderWidth: "1px",
          },
          "&.Mui-focused": {
            boxShadow: "0 0 0 3px rgb(69 95 77 / 12%)",
          },
          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bd563d",
          },
          "&.Mui-error.Mui-focused": {
            boxShadow: "0 0 0 3px rgb(189 86 61 / 12%)",
          },
          "&.Mui-disabled": {
            backgroundColor: "#f2f4f0",
          },
        },
        input: {
          "&::placeholder": {
            color: "#929b94",
            opacity: 1,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          padding: "0 12px 10px",
          borderBottom: "1px solid #d5dcd5",
          color: "#68746d",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.8px",
          textTransform: "uppercase",
          backgroundColor: "transparent",
          whiteSpace: "nowrap",
        },
        body: {
          padding: "12px",
          borderBottom: "1px solid #e3e7e2",
          color: "#26332a",
          fontSize: "13px",
          whiteSpace: "nowrap",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:last-child td": {
            borderBottom: 0,
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: "1px solid #dce1db",
          borderRadius: 5,
          backgroundColor: "#ffffff",
          boxShadow: "0 10px 28px rgb(29 41 35 / 10%)",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          color: "#202722",
          "&.Mui-selected": {
            backgroundColor: "#edf2eb",
            color: "#26332a",
            fontWeight: 600,
          },
          "&.Mui-selected:hover": {
            backgroundColor: "#e4f0d8",
          },
        },
      },
    },
  },
});
