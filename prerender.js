// Coloca o HTML gerado pelo React dentro de dist/index.html (no lugar de <!--app-->).
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { render } from "./dist-ssr/entry-server.js";

const arquivo = "dist/index.html";
const modelo = readFileSync(arquivo, "utf8");
if (!modelo.includes("<!--app-->")) throw new Error("Marcador <!--app--> não encontrado em dist/index.html");
writeFileSync(arquivo, modelo.replace("<!--app-->", render()));
rmSync("dist-ssr", { recursive: true, force: true });
console.log("Pré-renderização concluída: dist/index.html");
