import type { APIRoute } from "astro";
import { postsPublicados } from "../../lib/posts";
import { imagemOG } from "../../lib/og";

export async function getStaticPaths() {
  const posts = await postsPublicados();
  return [
    { params: { slug: "inicio" }, props: { titulo: "Força para a vida real, explicada sem enrolação", chapeu: "Blog do TTC" } },
    { params: { slug: "guia" }, props: { titulo: "Guia grátis: os 4 movimentos que a vida pede", chapeu: "Grátis" } },
    ...posts.map((p) => ({ params: { slug: p.id }, props: { titulo: p.data.titulo, chapeu: p.data.tema } })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const { titulo, chapeu } = props as { titulo: string; chapeu: string };
  const png = await imagemOG(titulo, chapeu);
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
