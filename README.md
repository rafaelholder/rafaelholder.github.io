# rafaelholder.github.io

Site pessoal e blog de Rafael Holder, Desenvolvedor SAP ABAP Jr. No ar em [rafaelholder.github.io](https://rafaelholder.github.io/).

A página inicial abre com uma view CDS que descreve o site e, embaixo, a prévia dos dados dela: a linha do código e a linha da prévia acendem juntas. Depois vêm projetos, blog, experiência e contato. O site tem versão em português (na raiz) e em inglês (em `/en/`), tema escuro (padrão) e claro, e a identidade visual "Terminal": marca `› rh_`, títulos em Martian Mono, texto em IBM Plex Sans e o âmbar só no que é ativo.

## Como está organizado

| Caminho | O que tem |
|---|---|
| `hugo.toml` | Configuração: idiomas, menus, links de contato |
| `content/pt/`, `content/en/` | Textos em Markdown, um diretório por idioma |
| `content/*/posts/` | Os posts. Um post e a tradução dele compartilham o `translationKey` |
| `data/cv.yaml` | Experiência, certificações, habilidades e projetos, nos dois idiomas. `featured: true` põe o projeto em destaque, com problema, decisão e prova |
| `layouts/` | Templates do Hugo, partials e shortcodes (`experiencia`, `certificacoes`, `habilidades`, `projetos`) |
| `layouts/_markup/` | Realce próprio para blocos de código `cds` |
| `assets/css/`, `assets/js/` | CSS e JavaScript, minificados pelo Hugo no build |
| `i18n/` | Textos fixos da interface em PT e EN |
| `static/fonts/` | Martian Mono, IBM Plex Sans e IBM Plex Mono (latino), com as licenças SIL OFL 1.1 |
| `static/assets/` | Ícone, og-image e imagens servidas como estão |
| `.github/workflows/hugo.yml` | Compila e publica no GitHub Pages a cada push na `main` |

## Rodar localmente

Precisa do [Hugo extended](https://gohugo.io/) (no Windows: `winget install Hugo.Hugo.Extended`).

```
hugo server
```

O site abre em http://localhost:1313. Para gerar os arquivos finais em `public/` (fora do Git), rode `hugo --gc --minify`.

## Escrever um post

Crie `content/pt/posts/<slug>.md`:

```markdown
---
title: "Título do post"
date: 2026-12-04
description: "Resumo de uma ou duas frases, que aparece na lista e no compartilhamento."
tags: ["sap", "abap"]
translationKey: "um-identificador"
---

Texto em Markdown.
```

Para a versão em inglês, crie `content/en/posts/<slug>.md` com o mesmo `translationKey`. Um post sem tradução aparece só no idioma em que foi escrito. Para um texto que vive em outro lugar (como no LinkedIn), acrescente `external: "<url>"` e o post ganha o link para o original. `featured: true` faz do post o destaque do blog na página inicial.

Blocos de código CDS usam a linguagem `cds`. Com `split: true`, o primeiro bloco fica fixo ao lado do texto em telas largas, e um título como `## A composição {data-lines="5"}` acende a linha 5 enquanto a seção é lida.

## Segurança

Em produção a página leva uma Content-Security-Policy que só aceita scripts, estilos e fontes do próprio site; o único script embutido (`assets/js/theme.js`) é liberado pelo hash, calculado no build. Por isso não use `style=""` nem `<script>` soltos nos templates.

## Publicação

O GitHub Pages não compila Hugo sozinho, então o workflow `hugo.yml` faz isso. Em Settings > Pages > Build and deployment, a origem precisa ser **GitHub Actions**.

## Licença

MIT, ver [LICENSE](LICENSE).
