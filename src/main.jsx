import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      {/* CssBaseline limpia los márgenes y pone el fondo gris clarito de MUI */}
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
