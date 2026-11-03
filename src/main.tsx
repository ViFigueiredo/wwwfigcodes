import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import App from "./App.tsx";
import { SessionContextProvider } from "./components/SessionContextProvider.tsx";
import MissingConfigScreen from "./components/MissingConfigScreen.tsx";
import { supabaseConfigured, missingSupabaseEnv } from "./integrations/supabase/client.ts";
import "./globals.css";

const container = document.getElementById("root")!;

createRoot(container).render(
  supabaseConfigured ? (
    <Router>
      <SessionContextProvider>
        <App />
      </SessionContextProvider>
    </Router>
  ) : (
    <MissingConfigScreen missing={missingSupabaseEnv} />
  ),
);
