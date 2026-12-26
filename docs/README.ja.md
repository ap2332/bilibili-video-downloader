# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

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

Bilibili の動画を複数のプラットフォームでダウンロードするツールです。**Tauri**、**Rust**、**Vue 3** を使用しています。

> **AI 開示:** 本プロジェクトの一部（最近の機能、修正、ドキュメントを含む）は AI によって生成または支援されています。

## 主な機能

- **未ログインでの高画質（1080P）ダウンロード:** 非 WBI の `/x/player/playurl` に `try_look=1` と匿名 `buvid3`/`buvid4` Cookie を付与して 1080P/720P DASH ストリームを取得します。
- **CDN 自動フォールバック:** メイン CDN がブロックまたはエラー（`HTTP 403` / `567` など）になった際、自動的にバックアップ CDN へ切り替えます。
- **チャンク並列ダウンロードとレジューム:** 途中再開に対応しています。
- **多彩なメディア対応:** 通常動画、アニメ、講座、弾幕（XML/ASS）、字幕、カバー画像、NFO、チャプターに対応。

## ビルド

リポジトリのルートで次のコマンドを順番に実行してください。

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## ライセンス

[`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) の元のコードは引き続き [MIT ライセンス](../LICENSE_lanyeeee.md) に従い、著作権表示と許諾表示を保持する必要があります。このリポジトリへの新規の独自貢献は、[MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) または [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md) のいずれかを選択して利用できます。既存の第三者のライセンスおよび帰属表示に関する義務は引き続き適用されます。詳細は [LICENSE.md](../LICENSE.md) を参照してください。
