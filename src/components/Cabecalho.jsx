import { useEffect, useState } from "react";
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

// Diz qual seção o visitante está vendo, para destacar o link dela no menu:
// é a última seção cujo topo já passou um pouco abaixo do menu fixo.
// No fim da página vale a última seção (Contato).
function useSecaoAtual() {
  const [atual, setAtual] = useState("");
  useEffect(() => {
    const calcular = () => {
      const limite = 72 + window.innerHeight * 0.25;
      const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let ativo = "";
      for (const l of linksMenu) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= limite) ativo = l.href;
      }
      if (noFim) ativo = linksMenu[linksMenu.length - 1].href;
      setAtual(ativo);
    };
    calcular();
    window.addEventListener("scroll", calcular, { passive: true });
    window.addEventListener("resize", calcular);
    return () => {
      window.removeEventListener("scroll", calcular);
      window.removeEventListener("resize", calcular);
    };
  }, []);
  return atual;
}

function Links({ atual, aoClicar }) {
  return linksMenu.map((l) => (
    <li key={l.href}>
      <a
        href={l.href}
        className={atual === l.href ? "ativo" : undefined}
        aria-current={atual === l.href ? "location" : undefined}
        onClick={aoClicar}
      >
        {l.texto}
      </a>
    </li>
  ));
}

export default function Cabecalho() {
  const atual = useSecaoAtual();
  const [aberto, setAberto] = useState(false);

  // Fecha o menu do celular com Esc.
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="nav">
      <div className="container">
        <Marca />
        <nav aria-label="Principal">
          <ul className="nav-links">
            <Links atual={atual} />
          </ul>
        </nav>
        <div className="nav-acoes">
          <a className="btn btn-primario" href={WHATSAPP_DEMO} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
            <Icon nome="i-wpp" />
            <span>Falar no WhatsApp</span>
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((a) => !a)}
          >
            <Icon nome={aberto ? "i-fechar" : "i-menu"} />
          </button>
        </div>
      </div>
      <nav className="menu-painel" id="menu-celular" aria-label="Seções do site" hidden={!aberto}>
        <ul className="container">
          <Links atual={atual} aoClicar={() => setAberto(false)} />
        </ul>
      </nav>
    </header>
  );
}
