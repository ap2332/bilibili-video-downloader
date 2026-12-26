# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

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

Dieser plattformübergreifende Bilibili-Video-Downloader verwendet **Tauri**, **Rust** und **Vue 3**.

> **KI-Hinweis:** Teile dieses Projekts (einschließlich neuerer Funktionen, Fehlerbehebungen und Dokumentation) wurden mit KI erstellt oder unterstützt.

## Hauptfunktionen

- **HD-Downloads (1080P) ohne Login:** Nutzt `/x/player/playurl` (ohne WBI) mit `try_look=1` und anonymen `buvid3`/`buvid4`-Cookies.
- **Automatisches CDN-Fallback:** Wechselt bei Blockierungen oder Fehlern (`HTTP 403` / `567`) automatisch auf Backup-CDNs.
- **Parallele Chunks & Fortsetzung:** Schnelle Downloads mit Wiederaufnahmefunktion.
- **Umfangreiche Unterstützung:** Normale Videos, Bangumi, Kurse, Danmaku (XML/ASS), Untertitel, Cover, NFO und Kapitel.

## Build

Führe die folgenden Befehle einzeln im Stammverzeichnis des Repositorys aus.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Lizenz

Der ursprüngliche Code von [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) steht weiterhin unter der [MIT-Lizenz](../LICENSE_lanyeeee.md); die Urheberrechts- und Lizenzhinweise sind beizubehalten. Neue eigenständige Beiträge zu diesem Repository stehen nach Wahl unter [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) oder [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Bestehende Lizenz- und Namensnennungspflichten Dritter bleiben unberührt. Siehe [LICENSE.md](../LICENSE.md).
