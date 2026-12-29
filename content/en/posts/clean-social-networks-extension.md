---
title: "An extension to declutter YouTube and LinkedIn"
date: 2026-12-05
description: "I put a browser extension on GitHub that hides YouTube and LinkedIn recommendations, Shorts, news and upsells, built with security in mind."
tags: ["extensions", "security", "javascript", "github-actions"]
translationKey: "clean-social-networks"
fullText: true
external: "https://www.linkedin.com/posts/rafaelholder_subi-no-github-uma-extens%C3%A3o-de-navegador-activity-7535084189688369152-tTux"
---

I put a browser extension on GitHub that makes YouTube and LinkedIn easier to use (other networks are coming, and I may publish it on the Chrome Web Store).

When I open YouTube, I get all that clutter of recommendations, Shorts and so on. On LinkedIn, it is news, games, upsells and ads of every kind. With the extension, each of these can be switched on or off from its menu. Goodbye, Premium upsells.

## Security

I built the extension with security in mind:

- **Minimal permissions:** it only runs on YouTube and LinkedIn. The only external request fetches the dislike count, and it can be turned off.
- **No remote code:** everything it runs ships in the package. Nothing is downloaded after it is installed.
- **Nothing is removed from the pages,** only hidden with CSS.
- **58 automated tests** run on GitHub Actions on every change. Some of them check the security of the code itself. To make sure the tests catch real mistakes, I brought back a bug I had fixed and watched the test fail.
- **Dependabot** suggests dependency updates, and each one only goes in after it passes the tests.

## Installing

It installs through developer mode, with step-by-step instructions in the [Clean Social Networks repository on GitHub](https://github.com/rafaelholder/clean-social-networks).
