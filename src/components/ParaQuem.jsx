import { Icon } from "./Icons.jsx";
import { perfis } from "../dados.js";

export default function ParaQuem() {
  return (
    <section className="bloco" id="para-quem" aria-labelledby="pq-titulo">
      <div className="container">
        <div className="cabeca revela">
          <span className="rotulo">Para quem é</span>
          <h2 id="pq-titulo">
            Feita para quem vive <span className="kw">a rotina da loja</span>
          </h2>
          <p>
            Revendas e lojas de seminovos que recebem cliente pelo WhatsApp, Instagram e portais, e não podem
            deixar nenhum esfriar.
          </p>
        </div>
        <div className="perfis">
          {perfis.map((p) => (
            <article className="perfil revela" key={p.titulo}>
              <div className="ico"><Icon nome={p.icone} /></div>
              <h3>{p.titulo}</h3>
              <p className="dor">{p.dor}</p>
              <p className="ganho">
                <Icon nome="i-check" />
                {p.ganho}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
