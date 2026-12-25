# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

**Lingue:**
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

Downloader video Bilibili multipiattaforma realizzato con **Tauri**, **Rust** e **Vue 3**.

> **Nota sull'IA:** Parti di questo progetto (incluse funzionalità recenti, correzioni e documentazione) sono state generate o assistite dall'IA.

## Funzionalità principali

- **Download HD (1080P) senza accesso:** Utilizza `/x/player/playurl` (senza WBI) con `try_look=1` e cookie anonimi `buvid3`/`buvid4`.
- **Fallback automatico CDN:** Passa automaticamente ai CDN di backup in caso di blocco o errori (`HTTP 403` / `567`).
- **Download a blocchi e ripresa:** Download paralleli con ripresa delle attività interrotte.
- **Supporto completo:** Video normali, bangumi, corsi, danmaku (XML/ASS), sottotitoli, copertine, NFO e capitoli.

## Compilazione

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licenza

Distribuito con licenza [MIT License](../LICENSE). Potrebbe essere necessario rispettare i requisiti di attribuzione di terze parti.
