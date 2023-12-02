import React from "react";
import ReactDOM from "react-dom/client";
import Router from "./router/index.tsx";
import "./styles/globals.css";
import MyToaster from "./components/Toast.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MyToaster />
    <Router />
  </React.StrictMode>
);
