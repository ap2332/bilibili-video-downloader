# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

**Sprachen:**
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

Plattformübergreifender Bilibili-Video-Downloader mit **Tauri**, **Rust** und **Vue 3**.

> **KI-Hinweis:** Teile dieses Projekts (einschließlich neuerer Funktionen, Fehlerbehebungen und Dokumentation) wurden mit KI erstellt oder unterstützt.

## Hauptfunktionen

- **HD-Downloads (1080P) ohne Login:** Nutzt `/x/player/playurl` (ohne WBI) mit `try_look=1` und anonymen `buvid3`/`buvid4`-Cookies.
- **Automatisches CDN-Fallback:** Wechselt bei Blockierungen oder Fehlern (`HTTP 403` / `567`) automatisch auf Backup-CDNs.
- **Parallele Chunks & Fortsetzung:** Schnelle Downloads mit Wiederaufnahmefunktion.
- **Umfangreiche Unterstützung:** Normale Videos, Bangumi, Kurse, Danmaku (XML/ASS), Untertitel, Cover, NFO und Kapitel.

## Build

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Lizenz

Dieses Projekt steht unter der [MIT License](../LICENSE). Bitte beachte ggf. Lizenz- und Namensnennungspflichten von Drittanbietern.
