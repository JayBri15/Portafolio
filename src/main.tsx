import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "../styles.css";

// Busca el nodo del documento donde React montará toda la aplicación.
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("No se encontró el elemento raíz de React.");
}

// Activa comprobaciones adicionales de React durante el desarrollo.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);