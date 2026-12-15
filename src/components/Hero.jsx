import { Icon } from "./Icons.jsx";
import FotosCarro from "./FotosCarro.jsx";
import { destaquesHero, WHATSAPP_DEMO } from "../dados.js";

function ConversaExemplo() {
  return (
    <div
      className="chat"
      role="img"
      aria-label="Exemplo de conversa: às 23h12 um cliente pergunta pelo Corolla 2021, a IA da loja responde com fotos, pergunta sobre troca e agenda um test-drive para o vendedor Carlos."
    >
      <div className="chat-top">
        <div className="avatar" aria-hidden="true">RS</div>
        <div>
          <b style={{ fontSize: 15 }}>Rafael S.</b>
          <small>Lead · Instagram</small>
        </div>
        <span className="hora"><i></i>23:12</span>
      </div>
      <div className="chat-body">
        <div className="msg cliente">
          Boa noite! O Corolla 2021 ainda tá disponível?<small>23:12</small>
        </div>
        <div className="msg ia">
          <span className="tag">IA da loja</span>
          Boa noite, Rafael! Tá sim 🙂 Te mandei as fotos. Você tem carro pra dar na troca?
          <FotosCarro />
          <small>23:12</small>
        </div>
        <div className="msg cliente">
          Tenho um Onix 2018. Dá pra ver amanhã?<small>23:14</small>
        </div>
        <div className="msg ia">
          <span className="tag">IA da loja</span>
          Dá sim! Deixei seu test-drive marcado pra amanhã às 10h com o Carlos.<small>23:14</small>
        </div>
        <span className="repasse">
          <Icon nome="i-check" />
          Lead qualificado e repassado ao Carlos
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="padrao" aria-hidden="true"></div>
      <div className="container">
        <div>
          <span className="rotulo">Gestão e performance comercial para seminovos</span>
          <h1>
            Mais controle no comercial. <span className="kw">Mais carro vendido.</span>
          </h1>
          <p className="lead">
            A Aucta organiza o comercial da sua loja: atende o cliente na hora, distribui os leads entre os
            vendedores e mostra todo dia quem vende, quanto vende e onde a loja está perdendo venda.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primario" href={WHATSAPP_DEMO} target="_blank" rel="noopener">
              <Icon nome="i-wpp" />
              Agendar demonstração
            </a>
            <a className="btn btn-secundario" href="#recursos">
              Ver o que a Aucta faz
              <Icon nome="i-seta" />
            </a>
          </div>
          <div className="hero-stats">
            {destaquesHero.map((d) => (
              <div key={d.texto}>
                <b>{d.valor}</b>
                <span>{d.texto}</span>
              </div>
            ))}
          </div>
        </div>
        <ConversaExemplo />
      </div>
    </section>
  );
}
