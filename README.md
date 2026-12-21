# rafaelholder.github.io

Site pessoal e blog de Rafael Holder, Desenvolvedor SAP ABAP. No ar em [rafaelholder.github.io](https://rafaelholder.github.io/).

É um blog de texto: a página inicial lista os posts por mês, cada post tem tags, e há páginas de Sobre, Projetos e Arquivo. O site tem versão em português (na raiz) e em inglês (em `/en/`), tema escuro (padrão) e claro, e a identidade visual "Terminal": marca `› rh_`, títulos em Martian Mono, texto em IBM Plex Sans e o âmbar como destaque.

## Como está organizado

| Caminho | O que tem |
|---|---|
| `hugo.toml` | Configuração: idiomas, menus, links de contato |
| `content/pt/`, `content/en/` | Textos em Markdown, um diretório por idioma |
| `content/*/posts/` | Os posts. Um post e a tradução dele compartilham o `translationKey` |
| `data/cv.yaml` | Experiência, habilidades e projetos, nos dois idiomas |
| `layouts/` | Templates do Hugo, partials e shortcodes (`experiencia`, `habilidades`, `projetos`) |
| `assets/css/`, `assets/js/` | CSS e JavaScript, minificados pelo Hugo no build |
| `i18n/` | Textos fixos da interface em PT e EN |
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

Para a versão em inglês, crie `content/en/posts/<slug>.md` com o mesmo `translationKey`. Um post sem tradução aparece só no idioma em que foi escrito. Para um texto que vive em outro lugar (como no LinkedIn), acrescente `external: "<url>"` e o post ganha o link para o original.

## Publicação

O GitHub Pages não compila Hugo sozinho, então o workflow `hugo.yml` faz isso. Em Settings > Pages > Build and deployment, a origem precisa ser **GitHub Actions**.

## Licença

MIT, ver [LICENSE](LICENSE).
