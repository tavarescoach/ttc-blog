# Blog TTC

Blog do TTC Centro de Performance em **blog.ttcstudio.com.br**, hospedado de graça no Cloudflare Pages. Cada envio para o GitHub publica o site sozinho.

## Como publicar um post

1. Crie um arquivo em `src/content/blog/` com um nome curto, em minúsculas e com hífens. O nome vira o endereço: `forca-2-vezes-por-semana.md` vira `/blog/forca-2-vezes-por-semana`.
2. Copie o cabeçalho de um post existente e preencha:
   - `titulo`: até 70 caracteres, com a palavra-chave
   - `descricao`: até 160 caracteres (aparece no Google)
   - `data`, `tema`, `palavraChave`, `funil`
   - `ref`: código de origem para o WhatsApp (ex.: BLOG02)
   - `perguntas`: 2 a 4 perguntas e respostas (viram o bloco de perguntas frequentes e ajudam no GEO)
   - `fontes`: cada estudo citado, com link
   - `rascunho: true` enquanto o Luan não aprovar
3. Escreva o texto em Markdown seguindo `regra-mae-ofertas-e-copy-ttc.md` (uma dor, um destino, número real com fonte, um próximo passo).
4. Envie para o GitHub. Em cerca de 2 minutos o post está no ar.

## Antes do lançamento

Em `src/config.ts`, `noAr: false` pede ao Google para não indexar o site. No dia do lançamento, com o "ok" do Luan, troque para `noAr: true`.

Quando a conta da Brevo existir, cole o link do formulário em `BREVO_FORM_URL` (mesmo arquivo). Até lá, os botões de captura levam ao WhatsApp.

## Rodar no computador

```
npm install
npm run dev
```
