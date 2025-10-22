import React from "react";
import ReactDOM from "react-dom/client";
import Router from "./router/index.tsx";
import "./styles/globals.css";
import MyToaster from "./components/Toast.tsx";
import ThemeProvider from "./components/ThemeProvider.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <MyToaster />
      <Router />
    </ThemeProvider>
  </React.StrictMode>
);