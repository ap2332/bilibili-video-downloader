# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

**言語：**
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

**Tauri**、**Rust**、**Vue 3** で構築されたクロスプラットフォーム Bilibili 動画ダウンローダーです。

> **AI 開示:** 本プロジェクトの一部（最近の機能、修正、ドキュメントを含む）は AI によって生成または支援されています。

## 主な機能

- **未ログインでの高画質（1080P）ダウンロード:** 非 WBI の `/x/player/playurl` に `try_look=1` と匿名 `buvid3`/`buvid4` Cookie を付与して 1080P/720P DASH ストリームを取得します。
- **CDN 自動フォールバック:** メイン CDN がブロックまたはエラー（`HTTP 403` / `567` など）になった際、自動的にバックアップ CDN へ切り替えます。
- **チャンク並列ダウンロードとレジューム:** 途中再開に対応しています。
- **多彩なメディア対応:** 通常動画、アニメ、講座、弾幕（XML/ASS）、字幕、カバー画像、NFO、チャプターに対応。

## ビルド

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## ライセンス

[MIT License](../LICENSE) の下で提供されています。サードパーティのライセンス・帰属表示要件に従う必要があります。
