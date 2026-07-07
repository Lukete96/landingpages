# 2D-Imports — Site

Vitrine digital da 2D-Imports, construída em Astro.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Abre em `http://localhost:4321`.

## Build

```bash
npm run build
```

Gera o site estático em `dist/`.

## Deploy (Vercel)

- **Root Directory:** `site/astro-site` (o repo tem esse projeto numa subpasta, não na raiz)
- **Build Command:** `npm run build` (padrão do preset Astro)
- **Output Directory:** `dist` (padrão do preset Astro)
- Sem variáveis de ambiente obrigatórias pro build. A skill `/aprovar-post` (fora deste projeto) espera uma variável `SITE_URL` no `.env` da raiz do repo apontando pra URL final do site depois do deploy (ex: `https://2d-imports.vercel.app`).

## Estrutura

- `src/pages/` — Início, Catálogo, Contato
- `src/content/produtos/` — catálogo de produtos (um arquivo Markdown por produto)
- `src/content/blog/` — reservado pro pipeline `publicar-tema`/`aprovar-post` (vazio por enquanto)
- `src/components/`, `src/layouts/` — componentes e layout compartilhados
- `src/styles/global.css` — tokens de cor e fonte da identidade visual
