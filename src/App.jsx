import { useEffect, useState } from "react";
import { IconSprite } from "./components/Icons.jsx";
import Cabecalho from "./components/Cabecalho.jsx";
import Hero from "./components/Hero.jsx";
import Clientes from "./components/Clientes.jsx";
import ParaQuem from "./components/ParaQuem.jsx";
import Recursos from "./components/Recursos.jsx";
import Financiamento from "./components/Financiamento.jsx";
import AgenteIA from "./components/AgenteIA.jsx";
import { ComoFunciona, Numeros } from "./components/ComoFunciona.jsx";
import { ChamadaFinal, Rodape, BotaoFlutuante, WhatsAppFlutuante } from "./components/Contato.jsx";

// Faz os blocos com a classe .revela aparecerem ao rolar a página.
function useRevelarAoRolar() {
  useEffect(() => {
    const els = document.querySelectorAll(".revela");
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || semMovimento) {
      els.forEach((e) => e.classList.add("visivel"));
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visivel");
            observador.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((e, i) => {
      e.style.transitionDelay = `${(i % 3) * 60}ms`;
      observador.observe(e);
    });
    return () => observador.disconnect();
  }, []);
}

// Diz se a chamada final (#contato) está visível, para esconder o botão flutuante.
function useContatoVisivel() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const alvo = document.getElementById("contato");
    if (!alvo || !("IntersectionObserver" in window)) return;
    const observador = new IntersectionObserver(([en]) => setVisivel(en.isIntersecting), { threshold: 0.15 });
    observador.observe(alvo);
    return () => observador.disconnect();
  }, []);
  return visivel;
}

export default function App() {
  useRevelarAoRolar();
  const contatoVisivel = useContatoVisivel();

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <IconSprite />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Clientes />
        <ParaQuem />
        <Recursos />
        <Financiamento />
        <AgenteIA />
        <ComoFunciona />
        <Numeros />
        <ChamadaFinal />
      </main>
      <Rodape />
      <BotaoFlutuante oculto={contatoVisivel} />
      <WhatsAppFlutuante />
    </>
  );
}
