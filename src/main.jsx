import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MaintenancePage from "./components/MaintenancePage.jsx";
import App from "./App.jsx";
import { initThemeSystem } from "./lib/theme";

const MAINTENANCE_MODE = false;

if (!MAINTENANCE_MODE) {
  import("./festivalTheme");
  initThemeSystem();

  // Intentional application appreciation message - emitted once per page load
  console.log("Thanks for being a valued user at CampusRide");

  // Register Service Worker for background push notifications
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => { });
    });
  }
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {MAINTENANCE_MODE ? <MaintenancePage /> : <App />}
  </StrictMode>
);
