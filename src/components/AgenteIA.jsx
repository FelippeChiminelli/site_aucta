import { Icon } from "./Icons.jsx";
import { agenteIA } from "../dados.js";

function ConversaAgente() {
  const { pergunta, resposta, achados, sugestao, fontes } = agenteIA.exemplo;
  return (
    <div
      className="agente revela"
      role="img"
      aria-label={`Exemplo ilustrativo: o gestor pergunta ao seu agente de IA "${pergunta}" e o agente, conectado à Aucta, responde: ${resposta} ${achados.join(". ")}. Sugestão: ${sugestao}`}
    >
      <div className="agente-top">
        <span className="ico"><Icon nome="i-bot" /></span>
        <div>
          <b>Seu agente de IA</b>
          <small>Exemplo ilustrativo</small>
        </div>
        <span className="conectado"><i></i>Conectado à Aucta</span>
      </div>

      <div className="agente-corpo">
        <div className="fala gestor">{pergunta}</div>

        <div className="consulta">
          <Icon nome="i-chart" />
          Consultando o Aucta: {fontes.join(", ")}
        </div>

        <div className="fala agente-resp">
          <p>{resposta}</p>
          <ul>
            {achados.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="sugestao">
            <b>Sugestão:</b> {sugestao}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AgenteIA() {
  const { comparacao, perguntas } = agenteIA;
  return (
    <section className="bloco agente-sec" id="agente-ia" aria-labelledby="ag-titulo">
      <div className="brilho" aria-hidden="true"></div>
      <div className="container">
        <div className="cabeca revela">
          <span className="rotulo">Seu agente de IA + Aucta</span>
          <h2 id="ag-titulo">
            E se você pudesse <span className="kw">perguntar</span> o que está acontecendo na sua loja?
          </h2>
          <p>
            A IA da Aucta atende os seus clientes. Mas a Aucta também se conecta ao seu agente de IA: você pergunta
            em português, ele consulta os dados do CRM e responde com os números da sua operação. É análise e gestão
            comercial sem planilha e sem esperar relatório.
          </p>
        </div>

        <div className="agente-grade">
          <div className="agente-info">
            <div className="duas-ias">
              {comparacao.map((c) => (
                <article className={`ia-card revela ${c.destaque ? "destaque" : ""}`} key={c.titulo}>
                  <span className="quem">{c.quem}</span>
                  <h3>
                    <Icon nome={c.icone} />
                    {c.titulo}
                  </h3>
                  <p>{c.texto}</p>
                </article>
              ))}
            </div>

            <div className="perguntas revela">
              <p>Experimente perguntar:</p>
              <ul>
                {perguntas.map((q) => (
                  <li key={q}>“{q}”</li>
                ))}
              </ul>
            </div>
          </div>

          <ConversaAgente />
        </div>
      </div>
    </section>
  );
}
