---
title: "Uma extensão para limpar o YouTube e o LinkedIn"
date: 2026-12-05
description: "Subi no GitHub uma extensão de navegador que esconde recomendações, Shorts, notícias e ofertas do YouTube e do LinkedIn, construída com foco em segurança."
tags: ["extensões", "segurança", "javascript", "github-actions"]
translationKey: "clean-social-networks"
fullText: true
external: "https://www.linkedin.com/posts/rafaelholder_subi-no-github-uma-extens%C3%A3o-de-navegador-activity-7535084189688369152-tTux"
---

Subi no GitHub uma extensão de navegador que melhora a usabilidade do YouTube e do LinkedIn (outras redes em breve, e talvez eu a suba na loja do Google).

Quando eu abro o YouTube, vem todo aquele lixo de recomendações, Shorts etc. No LinkedIn, são N notícias, jogos, ofertas e anúncios diferentes. Com a extensão, cada item pode ser ligado ou desligado pelo menu. Adeus, ofertas do Premium.

## Segurança

Construí a extensão focando na segurança:

- **Permissões mínimas:** ela só roda no YouTube e no LinkedIn. A única chamada externa busca a contagem de dislikes e pode ser desligada.
- **Sem código remoto:** tudo o que executa está no pacote. Nada é baixado depois de instalado.
- **Nada é removido das páginas,** só escondido com CSS.
- **58 testes automatizados,** que rodam no GitHub Actions a cada alteração. Parte deles verifica a segurança do próprio código. Para confirmar que os testes pegam erros de verdade, recriei um bug que eu tinha corrigido e vi o teste falhar.
- **Dependabot** sugere atualizações das dependências, e cada uma só entra depois de passar pelos testes.

## Instalação

A instalação é pelo modo de desenvolvedor, com o passo a passo no [repositório do Clean Social Networks no GitHub](https://github.com/rafaelholder/clean-social-networks).
