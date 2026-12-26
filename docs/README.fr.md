# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Français** · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest est un téléchargeur de vidéos Bilibili indépendant pour ordinateur. Il utilise Tauri, Rust et Vue 3. Il privilégie les téléchargements sans compte.

> L’IA a contribué au développement des fonctions, à la correction des erreurs et à la rédaction de la documentation.

## Téléchargement et installation

Téléchargez un programme d’installation ou une archive portable depuis les [versions publiées](https://github.com/ap2332/bilibili-video-downloader-guest/releases). Sélectionnez le fichier qui correspond à votre système d’exploitation et à votre architecture de processeur.

Pour la version portable, extrayez tous les fichiers dans un dossier. Conservez l’exécutable FFmpeg fourni à côté de l’application. Ne déplacez pas uniquement l’exécutable principal. Lancez l’application depuis le dossier extrait.

## Fonctions

- Téléchargement en mode invité : demandez des flux DASH jusqu’à 1080p lorsque Bilibili propose cette qualité aux invités.
- CDN de secours : utilisez une URL multimédia de secours disponible si le CDN principal ne peut pas transmettre le flux.
- Téléchargements parallèles : téléchargez les segments multimédias en parallèle et reprenez les tâches interrompues.
- Supports multimédias : vidéos, séries, cours, danmaku (XML ou ASS), sous-titres, couvertures, métadonnées NFO, chapitres et segments à ignorer.
- Réseau : connexion directe, proxy système ou proxy HTTP personnalisé.

## Mode invité et erreurs d’accès

Bilibili détermine la qualité et les contenus accessibles aux invités. Le 1080p sans compte n’est pas garanti. Les contenus restreints, dont la 4K, le HDR, le 1080p60 et les séries VIP, restent soumis aux exigences de compte ou d’abonnement. Téléchargez uniquement les contenus pour lesquels vous avez une autorisation.

Si Bilibili renvoie HTTP 412, cessez les requêtes répétées. Attendez avant de réessayer. Si l’erreur persiste, vérifiez la vidéo sur le site officiel. Si FFmpeg est absent, extrayez à nouveau l’intégralité de l’archive portable.

## Compilation et vérification

Installez Rust stable, Node.js LTS, pnpm 9.5 et les dépendances système de Tauri pour votre plateforme. Exécutez les commandes suivantes à la racine du dépôt pour vérifier le backend Rust et compiler le frontend.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

Après l’installation des dépendances, exécutez `pnpm tauri build` pour compiler l’application de bureau.

## Licence

Le code original de [lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) reste sous [licence MIT](../LICENSE_lanyeeee.md). Conservez les mentions de droits d’auteur et d’autorisation. Les nouvelles contributions originales sont disponibles au choix sous [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) ou [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Les obligations de licence et d’attribution des tiers restent applicables. Consultez [LICENSE.md](../LICENSE.md).
