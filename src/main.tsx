import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/cormorant";
import "@fontsource-variable/cormorant/wght-italic.css";
import "@fontsource-variable/hanken-grotesk";
import "./index.css";
import App from "./App";

const raiz = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Em produção a página já vem pronta do servidor (pré-renderizada): só "acorda" o JavaScript.
if (import.meta.env.PROD && raiz.children.length > 0) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
