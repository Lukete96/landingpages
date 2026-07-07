# Site 2D-Imports — Design

## Objetivo

Vitrine digital pra 2D-Imports (loja física de camisetas, blusas e camisas de
time com estampas alternativas). Não é loja online — não tem carrinho nem
checkout. O site mostra a marca e o catálogo, e direciona o visitante pro
WhatsApp pra fechar a compra.

## Stack

- **Astro**, gerador de site estático. Escolhido porque:
  - As skills `publicar-tema` e `aprovar-post` já esperam um site com blog em
    Markdown na estrutura `site/astro-site/src/content/blog/`, com
    frontmatter `draft`/`publishedAt`. Construir em Astro agora deixa o site
    já compatível com esse pipeline, sem retrabalho depois.
  - Catálogo de produtos vira uma content collection — cada produto é um
    arquivo, sem precisar mexer em código pra adicionar/editar.
- **Hospedagem: Vercel**, deploy automático a partir do `main` do GitHub.
  Combina com o que `aprovar-post` espera (`SITE_URL` + deploy automático).

## Estrutura de pastas

```
site/astro-site/
  src/
    content/
      config.ts          # define as collections (blog, produtos)
      blog/               # vazio por enquanto — populado por /publicar-tema
      produtos/           # arquivos .md, um por produto
    components/
      Header.astro        # logo + nav + botão WhatsApp flutuante
      Footer.astro         # logo + links (Insta, WhatsApp, localização)
      ProdutoCard.astro    # card de produto (placeholder de imagem se não tiver foto)
      WhatsAppButton.astro # botão flutuante fixo, usado em todas as páginas
    layouts/
      Base.astro           # <head>, fontes, header/footer, wrapper preto+dourado
    pages/
      index.astro           # Início: hero + produtos em destaque
      catalogo.astro         # grade com todos os produtos
      contato.astro          # WhatsApp, Instagram, localização
    styles/
      global.css             # tokens de cor/fonte da identidade visual
  public/
    img/
      logo-2d-imports.jpg    # copiado de identidade/
      posts/                  # reservado pra imagens do blog (aprovar-post)
```

## Páginas

### `/` — Início
- Hero: logo, título forte (ex: "Roupa que carrega notoriedade"), subtítulo
  curto puxado pro tom de voz da marca
- 3-4 produtos em destaque (reaproveita `ProdutoCard`)
- CTA duplo: "Ver catálogo" (→ `/catalogo`) e "Chamar no WhatsApp" (→ link direto)

### `/catalogo` — Catálogo
- Grade responsiva de `ProdutoCard`, um por produto da collection `produtos`
- Cada card: nome, categoria (camiseta / blusa / camisa de time), preço,
  imagem (ou placeholder com "foto em breve" se o campo `imagem` estiver vazio)
- Sem filtro/busca nessa primeira versão — catálogo pequeno não precisa

### `/contato` — Contato
- Botão grande WhatsApp: `https://wa.me/5561996239275`
- Link Instagram: `https://www.instagram.com/imports2d`
- Localização: Riacho Fundo 2 - DF (texto, sem mapa embutido nessa versão)

### Header (todas as páginas)
- Logo à esquerda, nav (Início / Catálogo / Contato) à direita
- Botão de WhatsApp flutuante fixo no canto (mobile e desktop)

## Modelo de dados — Produto

Cada produto é um arquivo `src/content/produtos/<slug>.md`:

```yaml
---
nome: "Camisa Retrô Edição Alternativa"
categoria: "camisa-time"   # camiseta | blusa | camisa-time
preco: 129.90
imagem: ""                  # vazio = mostra placeholder "foto em breve"
descricao: "Estampa exclusiva, tecido leve, caimento street."
---
```

Sem produtos reais ainda — a implementação cria ~6 produtos placeholder
cobrindo as 3 categorias, com `imagem: ""`, pra o site não ficar vazio e
Eduardo trocar os dados depois sem tocar em código.

## Identidade visual

Aplicando `identidade/design-guide.md`:

- Fundo preto (`#000000` ou próximo), dourado como cor de destaque/CTA
  (`#D4AF37` ou similar — a definir no CSS com 1-2 variações de tom)
- Texto de título com contorno branco sobre dourado
- Fonte de título: bold/impactante estilo street/graffiti (candidata: "Anton"
  ou "Bungee", via Google Fonts, auto-hospedada — sem preocupação de licença)
- Fonte de corpo: legível, neutra (ex: "Inter")
- Glow dourado sutil em botões/CTAs (`box-shadow` com blur dourado)
- Logo (coroa dourada) no header e footer, 120-200px de largura

## Placeholder de produto sem foto

Card sem imagem real mostra um bloco com o gradiente/cor da marca (preto →
dourado) e um ícone simples (camiseta) + texto "Foto em breve" — não usa
banco de imagens genérico, pra não destoar da identidade.

## Fora de escopo (por enquanto)

- Blog: estrutura de pastas criada, mas sem posts — populada depois pelas
  skills `publicar-tema`/`aprovar-post`. Sem link no menu até ter conteúdo.
- Carrinho/checkout, busca/filtro de catálogo, mapa embutido, multi-idioma
- Domínio próprio — publica primeiro em URL Vercel (`*.vercel.app`), domínio
  customizado é decisão futura do Eduardo

## Testagem

- Rodar `npm run dev` local e conferir visualmente as 3 páginas (mobile e
  desktop) antes de considerar pronto
- Conferir que os links de WhatsApp e Instagram abrem corretamente
- Conferir contraste dourado/preto e legibilidade do contorno branco nos títulos
