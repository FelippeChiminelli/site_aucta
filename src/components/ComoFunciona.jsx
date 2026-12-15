import { passos, numeros } from "../dados.js";

export function ComoFunciona() {
  return (
    <section className="bloco" id="como-funciona" aria-labelledby="cf-titulo">
      <div className="container">
        <div className="cabeca revela">
          <span className="rotulo">Como funciona</span>
          <h2 id="cf-titulo">
            Sua loja rodando com a Aucta <span className="kw">em 3 passos</span>
          </h2>
        </div>
        <div className="passos">
          {passos.map((p) => (
            <article className="passo revela" key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Numeros() {
  return (
    <section className="numeros" aria-label="Números da plataforma">
      <div className="container">
        {numeros.map((n) => (
          <div className="revela" key={n.texto}>
            <b><span>+</span>{n.valor}</b>
            <p>{n.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
