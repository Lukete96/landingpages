# Site 2D-Imports Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir a vitrine digital da 2D-Imports (Início, Catálogo, Contato) em Astro, pronta pra deploy na Vercel, seguindo a spec em `docs/superpowers/specs/2026-07-07-site-2d-imports-design.md`.

**Architecture:** Site estático Astro com uma content collection `produtos` (arquivos Markdown, um por produto) e uma collection `blog` vazia (reservada pro pipeline `publicar-tema`/`aprovar-post`). Três páginas consomem componentes compartilhados (Header, Footer, WhatsAppButton, ProdutoCard) dentro de um layout base que aplica a identidade visual (preto + dourado + fontes street).

**Tech Stack:** Astro 4.x, TypeScript (modo strict do Astro), Node 24 / npm 11, sem framework de UI (só `.astro` components), deploy Vercel (preset estático, sem adapter).

## Global Constraints

- Projeto vive em `site/astro-site/` (subpasta do repo, não a raiz)
- WhatsApp: `https://wa.me/5561996239275`
- Instagram: `https://www.instagram.com/imports2d`
- Localização: "Riacho Fundo 2 - DF"
- Cores: fundo `#000000`, dourado `#D4AF37`, dourado claro `#F4D160`, texto `#FFFFFF`
- Fonte de título: `Anton` (Google Fonts), fonte de corpo: `Inter` (Google Fonts), carregadas via `<link>` no `<head>` (não self-hosted)
- Categorias de produto: `camiseta` | `blusa` | `camisa-time`
- Sem carrinho/checkout, sem busca/filtro no catálogo, sem link de blog no menu (collection vazia por enquanto), sem domínio customizado
- Logo fonte: `identidade/logo-2d-imports.jpg` (raiz do repo) — copiar pra `public/img/`

---

### Task 1: Scaffold do projeto Astro

**Files:**
- Create: `site/astro-site/package.json`
- Create: `site/astro-site/astro.config.mjs`
- Create: `site/astro-site/tsconfig.json`
- Create: `site/astro-site/.gitignore`
- Create: `site/astro-site/src/pages/index.astro` (placeholder temporário — sobrescrito na Task 9)

**Interfaces:**
- Produces: projeto Astro instalável via `npm install`, buildável via `npm run build`

- [ ] **Step 1: Criar `package.json`**

```json
{
  "name": "2d-imports-site",
  "type": "module",
  "version": "0.1.0",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check"
  },
  "dependencies": {
    "astro": "^4.16.0"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.4",
    "typescript": "^5.6.3"
  }
}
```

- [ ] **Step 2: Criar `astro.config.mjs`**

```js
import { defineConfig } from 'astro/config';

export default defineConfig({});
```

- [ ] **Step 3: Criar `tsconfig.json`**

```json
{
  "extends": "astro/tsconfigs/strict"
}
```

- [ ] **Step 4: Criar `.gitignore`**

```
dist/
.astro/
```

- [ ] **Step 5: Criar página placeholder `src/pages/index.astro`**

```astro
---
---
<html>
  <body>
    <p>2D-Imports — em construção</p>
  </body>
</html>
```

- [ ] **Step 6: Instalar dependências**

Run: `cd site/astro-site && npm install`
Expected: instala sem erros, cria `node_modules/` e `package-lock.json`

- [ ] **Step 7: Build de verificação**

Run: `cd site/astro-site && npm run build`
Expected: `Complete!` no output, gera `dist/index.html`

- [ ] **Step 8: Commit**

```bash
git add site/astro-site/package.json site/astro-site/package-lock.json site/astro-site/astro.config.mjs site/astro-site/tsconfig.json site/astro-site/.gitignore site/astro-site/src/pages/index.astro
git commit -m "feat(site): scaffold do projeto Astro"
```

---

### Task 2: Design tokens (`global.css`)

**Files:**
- Create: `site/astro-site/src/styles/global.css`

**Interfaces:**
- Produces: variáveis CSS `--cor-fundo`, `--cor-dourado`, `--cor-dourado-claro`, `--cor-texto`, `--fonte-titulo`, `--fonte-corpo`, classes utilitárias `.btn-cta`, `.btn-cta-secundario`, e estilo global de `h1`/`h2`/`h3` (dourado com contorno branco)

- [ ] **Step 1: Criar `src/styles/global.css`**

```css
:root {
  --cor-fundo: #000000;
  --cor-dourado: #D4AF37;
  --cor-dourado-claro: #F4D160;
  --cor-texto: #FFFFFF;
  --fonte-titulo: 'Anton', sans-serif;
  --fonte-corpo: 'Inter', sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--cor-fundo);
  color: var(--cor-texto);
  font-family: var(--fonte-corpo);
}

h1, h2, h3, .titulo-graffiti {
  font-family: var(--fonte-titulo);
  color: var(--cor-dourado);
  -webkit-text-stroke: 1px white;
  text-shadow: 0 0 12px rgba(212, 175, 55, 0.6);
  letter-spacing: 0.02em;
}

.btn-cta {
  display: inline-block;
  background: var(--cor-dourado);
  color: #000;
  font-weight: 700;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  text-decoration: none;
  box-shadow: 0 0 16px rgba(212, 175, 55, 0.5);
  transition: transform 0.15s ease;
}

.btn-cta:hover {
  transform: scale(1.05);
}

.btn-cta-secundario {
  background: transparent;
  border: 2px solid var(--cor-dourado);
  color: var(--cor-dourado);
}
```

- [ ] **Step 2: Verificar que o build ainda passa**

Run: `cd site/astro-site && npm run build`
Expected: `Complete!` no output (o CSS ainda não é importado por nada, só precisa não quebrar o build)

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/styles/global.css
git commit -m "feat(site): design tokens da identidade visual"
```

---

### Task 3: Content collections (`config.ts`) + produtos placeholder

**Files:**
- Create: `site/astro-site/src/content/config.ts`
- Create: `site/astro-site/src/content/produtos/camisa-retro-alternativa.md`
- Create: `site/astro-site/src/content/produtos/camisa-time-classica.md`
- Create: `site/astro-site/src/content/produtos/camiseta-grafite-coroa.md`
- Create: `site/astro-site/src/content/produtos/camiseta-street-01.md`
- Create: `site/astro-site/src/content/produtos/blusa-oversized-dourada.md`
- Create: `site/astro-site/src/content/produtos/blusa-street-preta.md`
- Create: `site/astro-site/src/content/blog/.gitkeep`

**Interfaces:**
- Produces: collection `produtos` com schema `{ nome: string, categoria: 'camiseta'|'blusa'|'camisa-time', preco: number, imagem: string, descricao: string }`
- Produces: collection `blog` com schema `{ title: string, description: string, publishedAt: date, author: string, keywords: string[], draft: boolean }` (vazia, reservada pro pipeline publicar-tema/aprovar-post)

- [ ] **Step 1: Criar `src/content/config.ts`**

```ts
import { defineCollection, z } from 'astro:content';

const produtos = defineCollection({
  type: 'content',
  schema: z.object({
    nome: z.string(),
    categoria: z.enum(['camiseta', 'blusa', 'camisa-time']),
    preco: z.number(),
    imagem: z.string().default(''),
    descricao: z.string(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.date(),
    author: z.string(),
    keywords: z.array(z.string()),
    draft: z.boolean().default(true),
  }),
});

export const collections = { produtos, blog };
```

- [ ] **Step 2: Criar os 6 produtos placeholder**

`src/content/produtos/camisa-retro-alternativa.md`:

```md
---
nome: "Camisa Retrô Edição Alternativa"
categoria: "camisa-time"
preco: 129.90
imagem: ""
descricao: "Estampa exclusiva, tecido leve, caimento street."
---
```

`src/content/produtos/camisa-time-classica.md`:

```md
---
nome: "Camisa Time Clássica Estampada"
categoria: "camisa-time"
preco: 119.90
imagem: ""
descricao: "Modelo clássico com estampa diferenciada nas costas."
---
```

`src/content/produtos/camiseta-grafite-coroa.md`:

```md
---
nome: "Camiseta Grafite Coroa Dourada"
categoria: "camiseta"
preco: 79.90
imagem: ""
descricao: "Estampa grafite com a coroa da 2D-Imports, 100% algodão."
---
```

`src/content/produtos/camiseta-street-01.md`:

```md
---
nome: "Camiseta Street Alternativa 01"
categoria: "camiseta"
preco: 69.90
imagem: ""
descricao: "Corte reto, estampa frontal exclusiva estilo street."
---
```

`src/content/produtos/blusa-oversized-dourada.md`:

```md
---
nome: "Blusa Oversized Detalhe Dourado"
categoria: "blusa"
preco: 99.90
imagem: ""
descricao: "Caimento oversized com detalhe gráfico dourado."
---
```

`src/content/produtos/blusa-street-preta.md`:

```md
---
nome: "Blusa Street Preta Estampada"
categoria: "blusa"
preco: 89.90
imagem: ""
descricao: "Blusa preta com estampa alternativa na frente."
---
```

- [ ] **Step 3: Criar `src/content/blog/.gitkeep`**

```

```

(arquivo vazio, só pra versionar a pasta)

- [ ] **Step 4: Rodar type check das collections**

Run: `cd site/astro-site && npm run check`
Expected: `0 errors` no output (confirma que os 6 arquivos batem com o schema)

- [ ] **Step 5: Commit**

```bash
git add site/astro-site/src/content/
git commit -m "feat(site): content collections de produtos e blog + 6 produtos placeholder"
```

---

### Task 4: Componente `WhatsAppButton`

**Files:**
- Create: `site/astro-site/src/components/WhatsAppButton.astro`

**Interfaces:**
- Produces: componente `<WhatsAppButton />` sem props, renderiza link flutuante fixo pro WhatsApp (`https://wa.me/5561996239275`)

- [ ] **Step 1: Criar `src/components/WhatsAppButton.astro`**

```astro
---
const numero = "5561996239275";
const mensagem = "Salve! Vim pelo site da 2D-Imports e quero saber mais";
const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
---
<a href={link} class="whatsapp-flutuante" target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp">
  WhatsApp
</a>

<style>
  .whatsapp-flutuante {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    background: var(--cor-dourado);
    color: #000;
    font-family: var(--fonte-titulo);
    font-weight: 700;
    padding: 0.75rem 1.25rem;
    border-radius: 999px;
    text-decoration: none;
    box-shadow: 0 0 16px rgba(212, 175, 55, 0.6);
    z-index: 50;
  }
</style>
```

- [ ] **Step 2: Rodar type check**

Run: `cd site/astro-site && npm run check`
Expected: `0 errors`

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/components/WhatsAppButton.astro
git commit -m "feat(site): componente WhatsAppButton flutuante"
```

---

### Task 5: Componente `Header`

**Files:**
- Create: `site/astro-site/src/components/Header.astro`

**Interfaces:**
- Consumes: `WhatsAppButton` (Task 4) — `import WhatsAppButton from './WhatsAppButton.astro'`, sem props
- Produces: componente `<Header />` sem props, renderiza logo + nav (Início/Catálogo/Contato) + `<WhatsAppButton />`

- [ ] **Step 1: Criar `src/components/Header.astro`**

```astro
---
import WhatsAppButton from './WhatsAppButton.astro';
---
<header class="cabecalho">
  <a href="/" class="logo-link">
    <img src="/img/logo-2d-imports.jpg" alt="2D-Imports" width="60" />
    <span class="nome-marca">2D-IMPORTS</span>
  </a>
  <nav>
    <a href="/">Início</a>
    <a href="/catalogo">Catálogo</a>
    <a href="/contato">Contato</a>
  </nav>
</header>
<WhatsAppButton />

<style>
  .cabecalho {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    border-bottom: 1px solid rgba(212, 175, 55, 0.3);
  }
  .logo-link {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    text-decoration: none;
  }
  .logo-link img {
    border-radius: 8px;
  }
  .nome-marca {
    font-family: var(--fonte-titulo);
    color: var(--cor-dourado);
    -webkit-text-stroke: 0.5px white;
    font-size: 1.25rem;
  }
  nav {
    display: flex;
    gap: 1.5rem;
  }
  nav a {
    color: var(--cor-texto);
    text-decoration: none;
    font-weight: 600;
  }
  nav a:hover {
    color: var(--cor-dourado);
  }
</style>
```

- [ ] **Step 2: Rodar type check**

Run: `cd site/astro-site && npm run check`
Expected: `0 errors`

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/components/Header.astro
git commit -m "feat(site): componente Header com nav e logo"
```

---

### Task 6: Componente `Footer`

**Files:**
- Create: `site/astro-site/src/components/Footer.astro`

**Interfaces:**
- Produces: componente `<Footer />` sem props, renderiza logo + localização + links Instagram/WhatsApp

- [ ] **Step 1: Criar `src/components/Footer.astro`**

```astro
---
---
<footer class="rodape">
  <img src="/img/logo-2d-imports.jpg" alt="2D-Imports" width="80" />
  <p>2D-Imports · Riacho Fundo 2 - DF</p>
  <div class="links-rodape">
    <a href="https://www.instagram.com/imports2d" target="_blank" rel="noopener noreferrer">Instagram</a>
    <a href="https://wa.me/5561996239275" target="_blank" rel="noopener noreferrer">WhatsApp</a>
  </div>
</footer>

<style>
  .rodape {
    text-align: center;
    padding: 3rem 1rem 6rem;
    border-top: 1px solid rgba(212, 175, 55, 0.3);
  }
  .rodape img {
    border-radius: 8px;
    margin-bottom: 0.75rem;
  }
  .links-rodape {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    margin-top: 0.75rem;
  }
  .links-rodape a {
    color: var(--cor-dourado);
    text-decoration: none;
    font-weight: 600;
  }
</style>
```

- [ ] **Step 2: Rodar type check**

Run: `cd site/astro-site && npm run check`
Expected: `0 errors`

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/components/Footer.astro
git commit -m "feat(site): componente Footer com contato e localização"
```

---

### Task 7: Layout `Base.astro`

**Files:**
- Create: `site/astro-site/src/layouts/Base.astro`

**Interfaces:**
- Consumes: `Header` (Task 5), `Footer` (Task 6), `../styles/global.css` (Task 2)
- Produces: layout `<Base title={string}>` com prop `title: string`, expõe `<slot />` pro conteúdo de cada página, monta `<head>` com fontes Anton/Inter via Google Fonts

- [ ] **Step 1: Criar `src/layouts/Base.astro`**

```astro
---
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';

interface Props {
  title: string;
}
const { title } = Astro.props;
---
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title} · 2D-Imports</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <Header />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- [ ] **Step 2: Rodar type check**

Run: `cd site/astro-site && npm run check`
Expected: `0 errors`

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/layouts/Base.astro
git commit -m "feat(site): layout base com head, fontes e header/footer"
```

---

### Task 8: Componente `ProdutoCard`

**Files:**
- Create: `site/astro-site/src/components/ProdutoCard.astro`

**Interfaces:**
- Produces: componente `<ProdutoCard nome={string} categoria={'camiseta'|'blusa'|'camisa-time'} preco={number} imagem={string} />`, renderiza placeholder "Foto em breve" quando `imagem === ''`

- [ ] **Step 1: Criar `src/components/ProdutoCard.astro`**

```astro
---
interface Props {
  nome: string;
  categoria: 'camiseta' | 'blusa' | 'camisa-time';
  preco: number;
  imagem: string;
}
const { nome, categoria, preco, imagem } = Astro.props;

const rotulos: Record<string, string> = {
  'camiseta': 'Camiseta',
  'blusa': 'Blusa',
  'camisa-time': 'Camisa de time',
};

const precoFormatado = preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
---
<article class="card-produto">
  {imagem ? (
    <img src={imagem} alt={nome} class="imagem-produto" />
  ) : (
    <div class="placeholder-produto">
      <span class="icone-camiseta">👕</span>
      <span>Foto em breve</span>
    </div>
  )}
  <div class="info-produto">
    <span class="categoria-produto">{rotulos[categoria]}</span>
    <h3>{nome}</h3>
    <p class="preco-produto">{precoFormatado}</p>
  </div>
</article>

<style>
  .card-produto {
    background: #0a0a0a;
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .imagem-produto {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }
  .placeholder-produto {
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    background: linear-gradient(135deg, #000 0%, #2a2200 100%);
    color: var(--cor-dourado);
    font-weight: 600;
  }
  .icone-camiseta {
    font-size: 2.5rem;
  }
  .info-produto {
    padding: 1rem;
  }
  .categoria-produto {
    font-size: 0.75rem;
    text-transform: uppercase;
    color: var(--cor-dourado-claro);
    letter-spacing: 0.05em;
  }
  .info-produto h3 {
    margin: 0.25rem 0;
    font-size: 1.1rem;
    -webkit-text-stroke: 0.4px white;
  }
  .preco-produto {
    color: var(--cor-texto);
    font-weight: 700;
    margin: 0;
  }
</style>
```

- [ ] **Step 2: Rodar type check**

Run: `cd site/astro-site && npm run check`
Expected: `0 errors`

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/components/ProdutoCard.astro
git commit -m "feat(site): componente ProdutoCard com placeholder de foto"
```

---

### Task 9: Página Início (`index.astro`)

**Files:**
- Modify: `site/astro-site/src/pages/index.astro` (sobrescreve o placeholder da Task 1)

**Interfaces:**
- Consumes: `Base` (Task 7) prop `title: string`; `ProdutoCard` (Task 8) props `{ nome, categoria, preco, imagem }`; `getCollection('produtos')` de `astro:content` (Task 3)

- [ ] **Step 1: Sobrescrever `src/pages/index.astro`**

```astro
---
import Base from '../layouts/Base.astro';
import ProdutoCard from '../components/ProdutoCard.astro';
import { getCollection } from 'astro:content';

const todosProdutos = await getCollection('produtos');
const destaques = todosProdutos.slice(0, 4);
---
<Base title="Início">
  <section class="hero">
    <img src="/img/logo-2d-imports.jpg" alt="2D-Imports" width="160" />
    <h1>Roupa que carrega notoriedade</h1>
    <p>Camisetas, blusas e camisas de time com estampa que ninguém mais tem.</p>
    <div class="cta-hero">
      <a href="/catalogo" class="btn-cta">Ver catálogo</a>
      <a href="https://wa.me/5561996239275" class="btn-cta btn-cta-secundario" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
    </div>
  </section>

  <section class="destaques">
    <h2>Destaques</h2>
    <div class="grade-produtos">
      {destaques.map((produto) => (
        <ProdutoCard
          nome={produto.data.nome}
          categoria={produto.data.categoria}
          preco={produto.data.preco}
          imagem={produto.data.imagem}
        />
      ))}
    </div>
  </section>
</Base>

<style>
  .hero {
    text-align: center;
    padding: 4rem 1.5rem;
  }
  .hero h1 {
    font-size: 2.5rem;
    margin: 1rem 0;
  }
  .hero p {
    max-width: 32rem;
    margin: 0 auto 2rem;
  }
  .cta-hero {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
  .destaques {
    padding: 2rem 1.5rem 4rem;
  }
  .destaques h2 {
    text-align: center;
    margin-bottom: 2rem;
  }
  .grade-produtos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    max-width: 72rem;
    margin: 0 auto;
  }
</style>
```

- [ ] **Step 2: Rodar build**

Run: `cd site/astro-site && npm run build`
Expected: `Complete!`, `dist/index.html` contém `Roupa que carrega notoriedade` (confirma que a collection foi lida e a página renderizou)

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/pages/index.astro
git commit -m "feat(site): página Início com hero e produtos em destaque"
```

---

### Task 10: Página Catálogo (`catalogo.astro`)

**Files:**
- Create: `site/astro-site/src/pages/catalogo.astro`

**Interfaces:**
- Consumes: mesmos de Task 9 (`Base`, `ProdutoCard`, `getCollection('produtos')`)

- [ ] **Step 1: Criar `src/pages/catalogo.astro`**

```astro
---
import Base from '../layouts/Base.astro';
import ProdutoCard from '../components/ProdutoCard.astro';
import { getCollection } from 'astro:content';

const todosProdutos = await getCollection('produtos');
---
<Base title="Catálogo">
  <section class="catalogo">
    <h1>Catálogo</h1>
    <div class="grade-produtos">
      {todosProdutos.map((produto) => (
        <ProdutoCard
          nome={produto.data.nome}
          categoria={produto.data.categoria}
          preco={produto.data.preco}
          imagem={produto.data.imagem}
        />
      ))}
    </div>
  </section>
</Base>

<style>
  .catalogo {
    padding: 3rem 1.5rem 4rem;
  }
  .catalogo h1 {
    text-align: center;
    margin-bottom: 2rem;
  }
  .grade-produtos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    max-width: 72rem;
    margin: 0 auto;
  }
</style>
```

- [ ] **Step 2: Rodar build**

Run: `cd site/astro-site && npm run build`
Expected: `Complete!`, gera `dist/catalogo/index.html` com os 6 produtos (confirma via `grep -o "card-produto" dist/catalogo/index.html | wc -l` retornando `6` — usa `-o` porque o HTML pode sair numa linha só e `grep -c` contaria linhas, não ocorrências)

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/pages/catalogo.astro
git commit -m "feat(site): página Catálogo com todos os produtos"
```

---

### Task 11: Página Contato (`contato.astro`)

**Files:**
- Create: `site/astro-site/src/pages/contato.astro`

**Interfaces:**
- Consumes: `Base` (Task 7)

- [ ] **Step 1: Criar `src/pages/contato.astro`**

```astro
---
import Base from '../layouts/Base.astro';
---
<Base title="Contato">
  <section class="contato">
    <h1>Fala com a gente</h1>
    <a href="https://wa.me/5561996239275" class="btn-cta btn-whatsapp" target="_blank" rel="noopener noreferrer">
      Chamar no WhatsApp
    </a>
    <div class="info-contato">
      <p><strong>Instagram:</strong> <a href="https://www.instagram.com/imports2d" target="_blank" rel="noopener noreferrer">@imports2d</a></p>
      <p><strong>Loja física:</strong> Riacho Fundo 2 - DF</p>
    </div>
  </section>
</Base>

<style>
  .contato {
    text-align: center;
    padding: 4rem 1.5rem;
  }
  .btn-whatsapp {
    font-size: 1.1rem;
    margin: 1.5rem 0;
  }
  .info-contato {
    margin-top: 2rem;
    font-size: 1.05rem;
  }
  .info-contato a {
    color: var(--cor-dourado);
  }
</style>
```

- [ ] **Step 2: Rodar build**

Run: `cd site/astro-site && npm run build`
Expected: `Complete!`, gera `dist/contato/index.html` contendo `wa.me/5561996239275` e `instagram.com/imports2d`

- [ ] **Step 3: Commit**

```bash
git add site/astro-site/src/pages/contato.astro
git commit -m "feat(site): página Contato com WhatsApp, Instagram e localização"
```

---

### Task 12: Assets estáticos e verificação final

**Files:**
- Create: `site/astro-site/public/img/logo-2d-imports.jpg` (cópia de `identidade/logo-2d-imports.jpg`)
- Create: `site/astro-site/public/img/posts/.gitkeep`

**Interfaces:**
- Nenhuma (task de assets + verificação, não introduz código novo)

- [ ] **Step 1: Copiar o logo pra pasta pública**

Run: `mkdir -p site/astro-site/public/img/posts && cp "identidade/logo-2d-imports.jpg" site/astro-site/public/img/logo-2d-imports.jpg`
Expected: arquivo copiado sem erro

- [ ] **Step 2: Criar `public/img/posts/.gitkeep`**

```

```

(pasta reservada pras imagens de blog copiadas pelo `/aprovar-post`)

- [ ] **Step 3: Build final completo**

Run: `cd site/astro-site && npm run build`
Expected: `Complete!`, `dist/` contém `index.html`, `catalogo/index.html`, `contato/index.html` e `img/logo-2d-imports.jpg`

- [ ] **Step 4: Rodar o dev server e verificar visualmente**

Run: `cd site/astro-site && npm run dev`

Abrir `http://localhost:4321/`, `http://localhost:4321/catalogo` e `http://localhost:4321/contato` no navegador e conferir:
- Logo aparece no header e footer das 3 páginas
- Fundo preto, títulos dourados com contorno branco, fonte Anton carregando nos títulos
- Botão flutuante de WhatsApp aparece em todas as páginas e abre `wa.me/5561996239275`
- Catálogo mostra os 6 produtos com placeholder "Foto em breve" (nenhum tem imagem real ainda)
- Página de contato mostra o link do Instagram (`@imports2d`) e a localização (Riacho Fundo 2 - DF)
- Layout não quebra no mobile (redimensionar a janela ou usar DevTools em modo responsivo)

Parar o dev server (Ctrl+C) depois de conferir.

- [ ] **Step 5: Commit**

```bash
git add site/astro-site/public/
git commit -m "feat(site): assets estáticos (logo + pasta de posts) e verificação final"
```

---

## Depois do plano

Deploy na Vercel fica fora deste plano (é uma ação em serviço externo, não uma tarefa de código) — depois que o Eduardo revisar o site localmente, o próximo passo é conectar o repo na Vercel (root directory `site/astro-site`) e configurar o `SITE_URL` no `.env` pro pipeline `aprovar-post` funcionar.
