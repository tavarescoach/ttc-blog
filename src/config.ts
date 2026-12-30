// Configurações do blog TTC. Mude aqui, não no meio do código.

export const SITE = {
  url: "https://blog.ttcstudio.com.br",
  nome: "Blog TTC",
  marca: "TTC Centro de Performance",
  descricao:
    "Treino de força explicado para quem tem a rotina corrida: o que a ciência mostra, o que funciona na prática e como começar. Do TTC, em Copacabana.",
  idioma: "pt-BR",
  // Enquanto for false, o site pede ao Google para NÃO indexar (fase de revisão).
  // Trocar para true no dia do lançamento, com o "ok" do Luan.
  noAr: true,
};

export const AUTOR = {
  nome: "Luan Tavares",
  cargo: "Direção Técnica do TTC",
  registro: "CREF 050595-G/RJ",
  bio: "Profissional de educação física formado pela UFRJ, com MBA em Gestão de Academias. Dirige o TTC Centro de Performance, em Copacabana, onde turmas de até 6 alunos treinam força com um programa individual.",
  instagram: "https://www.instagram.com/tavarescoach/",
};

export const STUDIO = {
  nome: "TTC Centro de Performance",
  endereco: "Av. Nossa Senhora de Copacabana, 1085, loja D",
  bairro: "Copacabana",
  cidade: "Rio de Janeiro",
  uf: "RJ",
  pais: "BR",
  site: "https://www.ttcstudio.com.br",
  instagram: "https://www.instagram.com/tavarescoachtrainingcenter/",
  whatsapp: "5521994642004",
};

// Link do WhatsApp com código de origem (regra-codigo-ref-ttc.md):
// api.whatsapp.com, %20 no lugar de espaço e texto SEM acento.
export function linkWhatsApp(ref: string, texto = "Ola, vim pelo blog do TTC.") {
  return `https://api.whatsapp.com/send?phone=${STUDIO.whatsapp}&text=${encodeURIComponent(
    `${texto} Ref: ${ref}`
  )}`;
}

// Link da bio que já existe (abre o WhatsApp com "Ref: IG").
export const LINK_WHATSAPP_BIO = "https://agente.ttcstudio.com.br/webhook/ig";

// Formulário da Brevo. Vazio até a conta da Brevo existir (manual de e-mail, Parte 1).
// Quando existir, colar aqui o link de compartilhamento do formulário "Presente 6 movimentos (blog)" — hoje é o guia dos 4 movimentos.
export const BREVO_FORM_URL = "https://e5954237.sibforms.com/v2/serve/MUIFAGw0xvEiLxj3uvsnyWvg_QM7bRp_FOPHxpEZOwFSL8IIPhh120mZ5bZcRX33gmhhmPCo1UuYkpM5jrj_M7KieMzxbwcAkwguoGFr6K5NB7sXfKCtxoINE2RchOvOhievIE77YsLIeHfKq3DSmBKsxVrMgCPztA3zLWhPzSFioqHjUY7Jo7FQWm5Xn9AoGLqDnJKlUdyN-nIOMQ==";
