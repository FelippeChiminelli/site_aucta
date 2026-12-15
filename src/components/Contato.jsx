import { Icon } from "./Icons.jsx";
import { Marca } from "./Cabecalho.jsx";
import {
  beneficiosDemo,
  INSTAGRAM_URL,
  WHATSAPP_DEMO,
  WHATSAPP_EXIBICAO,
  WHATSAPP_SIMPLES,
} from "../dados.js";

export function ChamadaFinal() {
  return (
    <section className="final" id="contato" aria-labelledby="final-titulo">
      <div className="padrao" aria-hidden="true"></div>
      <div className="container">
        <div>
          <span className="rotulo">E a sua loja?</span>
          <h2 id="final-titulo">Pare de perder cliente por demora no WhatsApp</h2>
          <p>Chama a gente e veja em poucos minutos como a Aucta funcionaria na sua loja.</p>
        </div>
        <div className="final-card">
          <h3>Demonstração gratuita</h3>
          <p>Direto no WhatsApp, sem compromisso.</p>
          <ul>
            {beneficiosDemo.map((b) => (
              <li key={b}>
                <Icon nome="i-check" />
                {b}
              </li>
            ))}
          </ul>
          <a className="btn btn-primario" href={WHATSAPP_DEMO} target="_blank" rel="noopener">
            <Icon nome="i-wpp" />
            Quero ver a Aucta na minha loja
          </a>
          <span className="tel">ou ligue {WHATSAPP_EXIBICAO}</span>
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer>
      <div className="container">
        <Marca tamanho={28} estilo={{ fontSize: 17 }} />
        <span>Joinville · Santa Catarina</span>
        <nav aria-label="Redes">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram @aucta_</a>
          <a href={WHATSAPP_SIMPLES} target="_blank" rel="noopener">WhatsApp</a>
        </nav>
      </div>
    </footer>
  );
}

// Botão fixo no celular; some quando a chamada final está na tela.
export function BotaoFlutuante({ oculto }) {
  return (
    <a
      className={`btn btn-primario flutuante${oculto ? " oculto" : ""}`}
      href={WHATSAPP_DEMO}
      target="_blank"
      rel="noopener"
      tabIndex={oculto ? -1 : undefined}
    >
      <Icon nome="i-wpp" />
      Agendar demonstração
    </a>
  );
}
