# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

**Idiomas:**
[English](../README.md) |
[繁體中文 (台灣)](README.zh-TW.md) |
[简体中文 (中国)](README.zh-CN.md) |
[Español](README.es.md) |
[Deutsch](README.de.md) |
[日本語](README.ja.md) |
[한국어](README.ko.md) |
[Français](README.fr.md) |
[Português](README.pt.md) |
[Русский](README.ru.md) |
[Italiano](README.it.md)

Esta ferramenta baixa vídeos do Bilibili em várias plataformas. Usa **Tauri**, **Rust** e **Vue 3**.

> **Aviso de IA:** Partes deste projeto (incluindo recursos recentes, correções e documentação) foram geradas ou assistidas por IA.

## Principais recursos

- **Downloads em HD (1080P) sem login:** Usa `/x/player/playurl` (sem WBI) com `try_look=1` e cookies anônimos `buvid3`/`buvid4`.
- **Fallback automático de CDN:** Alterna automaticamente para CDNs de backup quando o principal é bloqueado (`HTTP 403` / `567`).
- **Download em partes e retomada:** Downloads paralelos com suporte a retomada.
- **Suporte completo:** Vídeos normais, bangumi, cursos, danmaku (XML/ASS), legendas, capas, NFO e capítulos.

## Compilação

Execute os comandos a seguir, um de cada vez, na raiz do repositório.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licença

O código original de [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) permanece sob a [licença MIT](../LICENSE_lanyeeee.md); os avisos de direitos autorais e de permissão devem ser preservados. As novas contribuições originais a este repositório estão disponíveis, à sua escolha, sob [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) ou [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). As obrigações de licença e atribuição de terceiros continuam válidas. Consulte [LICENSE.md](../LICENSE.md).
