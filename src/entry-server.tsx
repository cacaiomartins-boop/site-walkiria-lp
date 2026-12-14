import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { temas } from "./data/clinic";

// Páginas que viram HTML pronto no build (usado por scripts/prerender.mjs).
export const rotas = ["/", "/privacidade"];

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

export { headDe, resumoParaIA } from "./lib/seo";
export { clinic } from "./data/clinic";
