import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: "#3698b1" },   
      secondary: { main: "#a87919" }, 
    },
    typography: {
      fontFamily: "Poppins, sans-serif",
    },
    shape: { borderRadius: 12 },
  });