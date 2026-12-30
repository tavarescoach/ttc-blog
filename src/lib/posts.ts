import { getCollection } from "astro:content";

// Posts publicados, do mais novo para o mais antigo.
// Rascunhos aparecem só no modo de desenvolvimento.
export async function postsPublicados() {
  const todos = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.rascunho);
  return todos.sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}

export function dataBR(d: Date) {
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function minutosLeitura(texto: string) {
  const palavras = texto.trim().split(/\s+/).length;
  return Math.max(1, Math.round(palavras / 200));
}
