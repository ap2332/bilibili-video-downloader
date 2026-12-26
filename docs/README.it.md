# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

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

Questo strumento scarica video di Bilibili su più piattaforme. Utilizza **Tauri**, **Rust** e **Vue 3**.

> **Nota sull'IA:** Parti di questo progetto (incluse funzionalità recenti, correzioni e documentazione) sono state generate o assistite dall'IA.

## Funzionalità principali

- **Download HD (1080P) senza accesso:** Utilizza `/x/player/playurl` (senza WBI) con `try_look=1` e cookie anonimi `buvid3`/`buvid4`.
- **Fallback automatico CDN:** Passa automaticamente ai CDN di backup in caso di blocco o errori (`HTTP 403` / `567`).
- **Download a blocchi e ripresa:** Download paralleli con ripresa delle attività interrotte.
- **Supporto completo:** Video normali, bangumi, corsi, danmaku (XML/ASS), sottotitoli, copertine, NFO e capitoli.

## Compilazione

Esegui i comandi seguenti uno per volta dalla radice del repository.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licenza

Il codice originale di [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) rimane soggetto alla [licenza MIT](../LICENSE_lanyeeee.md); le relative note di copyright e autorizzazione devono essere conservate. I nuovi contributi originali a questo repository sono disponibili, a scelta, con [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) o [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Restano validi gli obblighi di licenza e attribuzione di terze parti. Vedere [LICENSE.md](../LICENSE.md).
