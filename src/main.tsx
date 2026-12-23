import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Activa los efectos de index.css solo si el visitante no pidió menos movimiento.
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const syncEffects = () => document.documentElement.classList.toggle("fx", !lessMotion.matches);
syncEffects();
lessMotion.addEventListener("change", syncEffects);

createRoot(document.getElementById("root")!).render(<App />);
