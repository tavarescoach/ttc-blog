// Gera a imagem de compartilhamento (1200x630) de cada página:
// é o que aparece no WhatsApp, no Instagram e no Facebook quando alguém cola o link.
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import fs from "node:fs";
import path from "node:path";

const pasta = path.resolve("src/og");
const bebas = fs.readFileSync(path.join(pasta, "BebasNeue-Regular.ttf"));
const raleway = fs.readFileSync(path.join(pasta, "Raleway-Medium.ttf"));
const ralewayBold = fs.readFileSync(path.join(pasta, "Raleway-Bold.ttf"));
const png = (f: string) => `data:image/png;base64,${fs.readFileSync(path.join(pasta, f)).toString("base64")}`;
const logoTTC = png("ttc-logo-branco.png");
const logoLT = png("logo-lt.png");

type No = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): No => ({
  type,
  props: { style, children, ...extra },
});

export async function imagemOG(titulo: string, chapeu: string) {
  const tamanho = titulo.length > 60 ? 76 : titulo.length > 40 ? 88 : 104;
  const arvore = h(
    "div",
    {
      width: "1200px",
      height: "630px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "56px 64px",
      background: "linear-gradient(160deg, #011C40 0%, #0A2A55 100%)",
      color: "#fff",
      fontFamily: "Raleway",
    },
    [
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", width: "1072px" }, [
        h("img", { height: "64px" }, undefined, { src: logoTTC, height: 64, width: 170 }),
        h(
          "div",
          { display: "flex", fontSize: "22px", fontWeight: 700, letterSpacing: "3px", color: "#ff6b7a" },
          chapeu.toUpperCase()
        ),
      ]),
      h("div", { display: "flex", flexDirection: "column", width: "1072px" }, [
        h("div", { display: "flex", width: "90px", height: "6px", background: "#B20016", marginBottom: "24px" }),
        h(
          "div",
          { display: "flex", fontFamily: "Bebas Neue", fontSize: `${tamanho}px`, lineHeight: 1, letterSpacing: "1px", maxWidth: "1060px" },
          titulo.toUpperCase()
        ),
      ]),
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "26px", color: "#dfe3ea", width: "1072px" }, [
        h("div", { display: "flex" }, "blog.ttcstudio.com.br · Copacabana"),
        h("img", { height: "40px" }, undefined, { src: logoLT, height: 40, width: 247 }),
      ]),
    ]
  );

  const svg = await satori(arvore as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Bebas Neue", data: bebas, weight: 400, style: "normal" },
      { name: "Raleway", data: raleway, weight: 500, style: "normal" },
      { name: "Raleway", data: ralewayBold, weight: 700, style: "normal" },
    ],
  });
  return new Resvg(svg).render().asPng();
}
