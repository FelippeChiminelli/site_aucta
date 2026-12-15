// Usado só no build: gera o HTML do site já pronto, para o Google ler sem precisar rodar JavaScript.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
