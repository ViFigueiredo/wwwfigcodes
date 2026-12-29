import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import App from "./App.tsx";
import "./globals.css";
import { captureReferral } from "./lib/referral";

// Antes da primeira renderização: os links do WhatsApp já nascem com o código.
captureReferral(window.location.search);

createRoot(document.getElementById("root")!).render(
  <Router>
    <App />
  </Router>,
);
