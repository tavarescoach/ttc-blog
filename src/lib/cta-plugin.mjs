// Plugin que coloca chamadas (WhatsApp e e-mail) ao longo do texto de todo post,
// antes do 2º, do 4º e do 6º subtítulo (h2), alternando os dois tipos.
// Assim nenhum post precisa de chamada escrita à mão.

const WHATS = "5521994642004";
const MAPA = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("TTC Centro de Performance, Av. Nossa Senhora de Copacabana, 1085, loja D, Copacabana, Rio de Janeiro");

function linkWhats(ref) {
  const texto = `Ola, vim pelo blog do TTC e quero agendar minha consulta-treino. Ref: ${ref}`;
  return `https://api.whatsapp.com/send?phone=${WHATS}&text=${encodeURIComponent(texto)}`;
}

function el(tagName, properties, children = []) {
  return { type: "element", tagName, properties, children };
}
function txt(value) {
  return { type: "text", value };
}

function ctaWhats() {
  return el("aside", { className: ["cta-inline", "cta-whats"] }, [
    el("p", { className: ["cta-titulo"] }, [txt("Quer ajuda para começar?")]),
    el("p", {}, [
      txt("Conheça nossa sede em Copacabana, RJ. A primeira visita é uma consulta-treino gratuita: uma conversa, um treino na turma e uma recomendação para você."),
    ]),
    el("p", { className: ["cta-endereco"] }, [
      el("a", { href: MAPA, rel: ["noopener"], target: "_blank" }, [
        txt("Av. Nossa Senhora de Copacabana, 1085, loja D · Copacabana, Rio de Janeiro"),
      ]),
    ]),
    el("a", { className: ["cta-botao"], href: linkWhats("BLOG-TEXTO"), rel: ["noopener"] }, [
      txt("Agendar pelo WhatsApp"),
    ]),
  ]);
}

function ctaEmail() {
  return el("aside", { className: ["cta-inline", "cta-email"] }, [
    el("p", { className: ["cta-titulo"] }, [txt("Receba uma dica como esta por semana")]),
    el("p", {}, [txt("3 minutos de leitura, com a fonte de cada estudo e uma ação de 5 minutos. Grátis.")]),
    el("a", { className: ["cta-botao"], href: "/guia" }, [txt("Quero receber")]),
  ]);
}

export default function rehypeCtaTTC() {
  return (tree) => {
    const filhos = tree.children;
    let contagem = 0;
    const posicoes = [];
    filhos.forEach((no, i) => {
      if (no.type === "element" && no.tagName === "h2") {
        contagem += 1;
        if (contagem === 2 || contagem === 4 || contagem === 6) posicoes.push({ i, n: contagem });
      }
    });
    // Insere de trás para frente para não deslocar os índices.
    posicoes.reverse().forEach(({ i, n }) => {
      const bloco = n === 4 ? ctaEmail() : ctaWhats();
      filhos.splice(i, 0, bloco);
    });
  };
}
