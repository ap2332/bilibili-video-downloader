# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

**Langues :**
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

Cet outil télécharge des vidéos Bilibili sur plusieurs plateformes. Il utilise **Tauri**, **Rust** et **Vue 3**.

> **Mention IA :** Certaines parties de ce projet (fonctionnalités récentes, correctifs et documentation) ont été générées ou assistées par IA.

## Fonctionnalités principales

- **Téléchargements HD (1080P) sans connexion :** Utilise `/x/player/playurl` (sans WBI) avec `try_look=1` et des cookies anonymes `buvid3`/`buvid4`.
- **Basculement automatique de CDN :** Passe automatiquement aux CDN de secours en cas de blocage ou d'erreur (`HTTP 403` / `567`).
- **Téléchargement par segments et reprise :** Téléchargements parallèles avec reprise.
- **Prise en charge complète :** Vidéos classiques, bangumi, cours, danmaku (XML/ASS), sous-titres, couvertures, NFO et chapitres.

## Compilation

Exécutez les commandes suivantes une par une depuis la racine du dépôt.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licence

Le code original de [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) reste sous [licence MIT](../LICENSE_lanyeeee.md) ; ses mentions de droit d’auteur et d’autorisation doivent être conservées. Les nouvelles contributions originales à ce dépôt sont disponibles, au choix, sous [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) ou [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Les obligations de licence et d’attribution des tiers restent applicables. Voir [LICENSE.md](../LICENSE.md).
