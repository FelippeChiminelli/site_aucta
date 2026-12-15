import { Icon } from "./Icons.jsx";
import { destaquesHero, painelExemplo, WHATSAPP_DEMO } from "../dados.js";

function PainelComercial() {
  const { mes, kpis, meta, vendedores, alerta, aviso } = painelExemplo;
  const maiorVenda = Math.max(...vendedores.map((v) => v.vendas));
  const vendidos = vendedores.reduce((soma, v) => soma + v.vendas, 0);
  const pctMeta = Math.round((vendidos / meta) * 100);

  return (
    <div className="hero-visual">
      <div
        className="painel"
        role="img"
        aria-label={`Exemplo ilustrativo do painel comercial da Aucta: ${kpis.map((k) => `${k.rotulo} ${k.valor}`).join(", ")}; ${vendidos} de ${meta} carros da meta do mês; ranking de vendedores ${vendedores.map((v) => `${v.nome} com ${v.vendas} vendas`).join(", ")}; alerta: ${alerta}.`}
      >
        <div className="painel-top">
          <div>
            <b>Painel comercial</b>
            <small>{mes} · Exemplo ilustrativo</small>
          </div>
          <span className="ao-vivo"><i></i>Ao vivo</span>
        </div>

        <div className="painel-kpis">
          {kpis.map((k) => (
            <div key={k.rotulo}>
              <small>{k.rotulo}</small>
              <b>{k.valor}</b>
              <em>{k.variacao}</em>
            </div>
          ))}
        </div>

        <div className="painel-meta">
          <div><span>Meta do mês</span><b>{vendidos} de {meta} carros</b></div>
          <div className="barra"><i style={{ width: `${pctMeta}%` }}></i></div>
        </div>

        <div className="painel-ranking">
          <small>Quem está vendendo</small>
          {vendedores.map((v, i) => (
            <div className="linha" key={v.nome}>
              <span className="pos">{i + 1}</span>
              <span className="nome">{v.nome}</span>
              <span className="trilho"><i style={{ width: `${(v.vendas / maiorVenda) * 100}%` }}></i></span>
              <b>{v.vendas}</b>
            </div>
          ))}
        </div>

        <div className="painel-alerta">
          <Icon nome="i-bell" />
          <div>
            <b>Onde a loja está perdendo venda</b>
            <span>{alerta}</span>
          </div>
        </div>
      </div>

      <div className="aviso-ia" aria-hidden="true">
        <span className="ico"><Icon nome="i-wpp" /></span>
        <div>
          <b>{aviso.titulo}</b>
          <small>{aviso.texto}</small>
        </div>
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
        <PainelComercial />
      </div>
    </section>
  );
}
