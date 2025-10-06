import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { ThemeProvider } from "@/components/theme-provider.tsx";
import applyThemeColors, { applySEOConfig } from "@/lib/theme.ts";
import "./index.css";

// Apply custom theme colors and SEO configuration
applyThemeColors();
applySEOConfig();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="light" storageKey="driving-school-theme">
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
