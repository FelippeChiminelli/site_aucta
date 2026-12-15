import { Icon } from "./Icons.jsx";
import { habilidadesIA } from "../dados.js";

function Card({ classe, icone, titulo, texto, children }) {
  return (
    <article className={`card ${classe} revela`}>
      {children}
      <h3>
        <Icon nome={icone} />
        {titulo}
      </h3>
      <p>{texto}</p>
    </article>
  );
}

export default function Recursos() {
  return (
    <section className="bloco recursos" id="recursos" aria-labelledby="rec-titulo">
      <div className="container">
        <div className="cabeca revela">
          <span className="rotulo">O que a Aucta faz</span>
          <h2 id="rec-titulo">
            Do primeiro “oi” até a <span className="kw">venda</span>, num lugar só
          </h2>
          <p>IA, WhatsApp, estoque e relatórios trabalhando juntos, configurados para a sua loja.</p>
        </div>

        <div className="bento">
          <Card
            classe="c-ia"
            icone="i-bot"
            titulo="IA que atende pela sua loja"
            texto="O cliente mandou mensagem às 23h? A IA da sua loja respondeu, qualificou e deixou o test-drive marcado."
          >
            <div className="visual" style={{ flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-start" }}>
              <div className="relogio" aria-hidden="true">
                23<em>:</em>12
              </div>
              <ul className="ia-lista">
                {habilidadesIA.map((h) => (
                  <li key={h}>
                    <Icon nome="i-check" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card
            classe="c-rel"
            icone="i-chart"
            titulo="Relatório das 8h no WhatsApp"
            texto="Leads por origem e por vendedor, vendas e clientes sem contato. Exemplo ilustrativo."
          >
            <div className="visual">
              <div className="relatorio" aria-hidden="true">
                <div className="t">Relatório da loja <span>08:00</span></div>
                <div className="row"><span>Leads ontem</span><b>23</b></div>
                <div className="row"><span>Vendas no mês</span><b>14</b></div>
                <div className="row"><span>Tempo de resposta</span><b>2 min</b></div>
              </div>
            </div>
          </Card>

          <Card
            classe="c-rod"
            icone="i-users"
            titulo="Rodízio automático de leads"
            texto="Cada cliente vai para o próximo vendedor. Sem resposta em 24h, ele muda de mão."
          >
            <div className="visual">
              <div className="rodizio" aria-hidden="true">
                <div className="lead">Lead</div>
                <div className="seta"></div>
                <div className="vend">
                  <span><i></i>Ana</span>
                  <span className="ativo"><i></i>Carlos</span>
                  <span><i></i>Diego</span>
                </div>
              </div>
            </div>
          </Card>

          <Card classe="c-est" icone="i-carro" titulo="Avisa quando chegar" texto="O carro que o cliente queria entrou no estoque? A Aucta avisa.">
            <div className="visual"><div className="grande-ico"><Icon nome="i-bell" /></div></div>
          </Card>

          <Card classe="c-wpp" icone="i-wpp" titulo="WhatsApp da loja" texto="Vários números numa tela só. Vendedor saiu, as conversas ficam.">
            <div className="visual"><div className="grande-ico"><Icon nome="i-msgs" /></div></div>
          </Card>

          <Card classe="c-kan" icone="i-kanban" titulo="Funil em Kanban" texto="Arraste o cliente de etapa em etapa até a venda.">
            <div className="visual">
              <div className="colunas" aria-hidden="true">
                <div><small>Novo</small><span></span><span></span><span></span></div>
                <div><small>Visita</small><span></span><span></span></div>
                <div><small>Vendido</small><span></span></div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
