import { Icon } from "./Icons.jsx";
import { bancos, beneficiosFI } from "../dados.js";

function SimulacaoExemplo() {
  return (
    <div
      className="simula revela"
      role="img"
      aria-label={`Exemplo ilustrativo de simulação de financiamento dentro do CRM: Corolla 2021 de R$ 98.900, entrada de R$ 30.000 em 48 meses, simulado em ${bancos.length} bancos.`}
    >
      <div className="simula-top">
        <span>Simulação de financiamento</span>
        <small>Exemplo ilustrativo</small>
      </div>
      <div className="simula-carro">
        <span className="ico"><Icon nome="i-carro" /></span>
        <div>
          <b>Corolla XEi 2021</b>
          <small>Cliente: Rafael S. · Lead do Instagram</small>
        </div>
      </div>
      <div className="simula-campos">
        <div><small>Valor do carro</small><b>R$ 98.900</b></div>
        <div><small>Entrada</small><b>R$ 30.000</b></div>
        <div><small>Prazo</small><b>48 meses</b></div>
      </div>
      <div className="simula-bancos">
        {bancos.slice(0, 5).map((b) => (
          <span key={b}>{b}</span>
        ))}
        <span className="mais">+{bancos.length - 5}</span>
      </div>
      <div className="btn btn-primario">
        <Icon nome="i-check" />
        Simular em {bancos.length} bancos
      </div>
    </div>
  );
}

export default function Financiamento() {
  return (
    <section className="bloco fi" id="fi" aria-labelledby="fi-titulo">
      <div className="container">
        <div className="fi-grade">
          <div className="revela">
            <span className="rotulo">Módulo F&amp;I</span>
            <h2 id="fi-titulo">
              Simule o financiamento <span className="kw">dentro do CRM</span>
            </h2>
            <p className="fi-texto">
              O vendedor simula com os bancos sem sair da Aucta, junto da conversa com o cliente. Menos sistema
              aberto e a condição chega mais rápido pra quem quer comprar.
            </p>
            <ul className="fi-lista">
              {beneficiosFI.map((b) => (
                <li key={b.destaque}>
                  <Icon nome="i-check" />
                  <span>
                    <b>{b.destaque}</b> {b.texto}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <SimulacaoExemplo />
        </div>

        <div className="bancos revela">
          <p>
            <b>{bancos.length} bancos e financeiras</b> na simulação
          </p>
          <ul>
            {bancos.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
