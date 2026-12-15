import { useState } from "react";
import { Icon } from "./Icons.jsx";
import { lojas } from "../dados.js";

// Faixa rolando com as lojas clientes. A lista é duplicada para o loop ficar contínuo;
// a cópia fica escondida de leitores de tela.
function Faixa({ lista }) {
  return (
    <ul className="faixa" role="list">
      {[false, true].map((copia) =>
        lista.map((nome) => (
          <li key={`${nome}-${copia}`} className={`loja${copia ? " dup" : ""}`} aria-hidden={copia || undefined}>
            <Icon nome="i-carro" />
            {nome}
          </li>
        ))
      )}
    </ul>
  );
}

export default function Clientes() {
  const [pausado, setPausado] = useState(false);
  const metade = Math.ceil(lojas.length / 2);

  return (
    <section className={`clientes${pausado ? " pausado" : ""}`} id="clientes" aria-labelledby="clientes-titulo">
      <div className="container">
        <div className="clientes-topo">
          <p id="clientes-titulo">
            Quem vende mais <b>já usa a Aucta</b>. Algumas das lojas clientes:
          </p>
          <button className="pausar" type="button" aria-pressed={pausado} onClick={() => setPausado((p) => !p)}>
            <Icon nome={pausado ? "i-play" : "i-pause"} />
            <span>{pausado ? "Retomar" : "Pausar"}</span>
          </button>
        </div>
      </div>
      <div className="marquee">
        <Faixa lista={lojas.slice(0, metade)} />
        <Faixa lista={lojas.slice(metade)} />
      </div>
    </section>
  );
}
