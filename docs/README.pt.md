# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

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

Downloader de vídeos Bilibili multiplataforma feito com **Tauri**, **Rust** e **Vue 3**.

> **Aviso de IA:** Partes deste projeto (incluindo recursos recentes, correções e documentação) foram geradas ou assistidas por IA.

## Principais recursos

- **Downloads em HD (1080P) sem login:** Usa `/x/player/playurl` (sem WBI) com `try_look=1` e cookies anônimos `buvid3`/`buvid4`.
- **Fallback automático de CDN:** Alterna automaticamente para CDNs de backup quando o principal é bloqueado (`HTTP 403` / `567`).
- **Download em partes e retomada:** Downloads paralelos com suporte a retomada.
- **Suporte completo:** Vídeos normais, bangumi, cursos, danmaku (XML/ASS), legendas, capas, NFO e capítulos.

## Compilação

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licença

Licenciado sob a [MIT License](../LICENSE). Talvez seja necessário cumprir requisitos de atribuição de terceiros.
