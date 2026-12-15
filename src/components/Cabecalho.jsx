import { Icon } from "./Icons.jsx";
import { linksMenu, WHATSAPP_DEMO } from "../dados.js";

export function Marca({ tamanho = 34, estilo }) {
  return (
    <a className="marca" href="#topo" aria-label="Aucta Tech, início" style={estilo}>
      <Icon nome="logo" style={{ width: tamanho, height: tamanho }} />
      <span>
        Aucta <b>tech</b>
      </span>
    </a>
  );
}

export default function Cabecalho() {
  return (
    <header className="nav">
      <div className="container">
        <Marca />
        <nav aria-label="Principal">
          <ul className="nav-links">
            {linksMenu.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primario" href={WHATSAPP_DEMO} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
          <Icon nome="i-wpp" />
          <span>Falar no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
