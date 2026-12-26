# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **日本語** · [한국어](README.ko.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest は独立したデスクトップ向け Bilibili 動画ダウンローダーです。Tauri、Rust、Vue 3 を使用し、アカウントなしでのダウンロードを優先します。

> 機能開発、不具合修正、文書作成に AI が使用されています。

## ダウンロードとインストール

[リリース](https://github.com/ap2332/bilibili-video-downloader-guest/releases) からインストーラーまたはポータブル版のアーカイブをダウンロードしてください。OS と CPU アーキテクチャに合うファイルを選択します。

ポータブル版では、すべてのファイルを同じフォルダーに展開してください。同梱の FFmpeg 実行ファイルはアプリと同じ場所に置きます。メインの実行ファイルだけを移動しないでください。展開したフォルダーからアプリを起動します。

## 主な機能

- ゲストダウンロード：Bilibili がゲストに提供する場合、最大 1080p の DASH ストリームを要求できます。
- CDN フォールバック：主 CDN がストリームを配信できない場合、利用可能な予備のメディア URL を使用します。
- 並列ダウンロード：メディアの分割データを並列に取得し、中断したタスクを再開します。
- メディア対応：通常の動画、番組、講座、弾幕（XML または ASS）、字幕、サムネイル、NFO メタデータ、チャプター、スキップ区間。
- ネットワーク設定：直接接続、システムプロキシ、カスタム HTTP プロキシを選択できます。

## ゲストモードとアクセスエラー

ゲストが利用できる画質とコンテンツは Bilibili が決定します。未ログインでの 1080p は保証されません。4K、HDR、1080p60、VIP 番組などの制限付きコンテンツには、引き続きアカウントや会員資格が必要です。ダウンロードが許可されているコンテンツだけを取得してください。

HTTP 412 が返された場合は、繰り返しリクエストを送信せず、時間を置いて再試行してください。エラーが続く場合は公式サイトで動画を確認します。FFmpeg がない場合は、ポータブル版をすべて展開し直してください。

## ビルドと検証

Rust の安定版、Node.js LTS、pnpm 9.5、対象プラットフォームの Tauri システム依存関係をインストールします。リポジトリのルートで次のコマンドを実行し、Rust バックエンドの確認とフロントエンドのビルドを行います。

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

依存関係をインストールした後、`pnpm tauri build` を実行してデスクトップアプリをビルドします。

## ライセンス

[lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) の元のコードには引き続き [MIT ライセンス](../LICENSE_lanyeeee.md) が適用されます。著作権表示と許諾表示を保持してください。新規の独自貢献には、[MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) または [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md) を選択できます。既存の第三者ライセンスと著作者表示の要件も引き続き適用されます。詳細は [LICENSE.md](../LICENSE.md) を参照してください。
