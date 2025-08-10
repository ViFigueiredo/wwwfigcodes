import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import App from "./App.tsx";
import { SessionContextProvider } from "./components/SessionContextProvider.tsx";
import "./globals.css";

createRoot(document.getElementById("root")!).render(
  <Router>
    <SessionContextProvider>
      <App />
    </SessionContextProvider>
  </Router>
);