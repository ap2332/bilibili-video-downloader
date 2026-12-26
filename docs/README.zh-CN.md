# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

**语言：**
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

本工具可在多个平台下载 Bilibili 视频。采用 **Tauri**、**Rust** 和 **Vue 3** 开发。

> **AI 声明：** 本项目部分内容（包括近期功能、修复与文档）由 AI 生成或协助编写。

## 主要功能

- **未登录下载高清视频（1080P）：** 未登录时自动使用非 WBI 的 `/x/player/playurl` 接口配合 `try_look=1` 与匿名 `buvid3`/`buvid4` Cookie，获取 1080P/720P DASH 流。
- **CDN 自动备用切换：** 当主 CDN 失败（如 `HTTP 403` / `567`）或被屏蔽时，自动切换到备用 CDN 下载分片。
- **分片并行与断点续传：** 支持多线程分片下载与续传。
- **丰富媒体支持：** 支持普通视频、番剧、课程、弹幕（XML/ASS）、字幕、封面、NFO 元数据及章节/跳过片段。
- **代理支持：** 支持直连、系统代理或自定义 HTTP 代理。

## 构建与验证

在仓库根目录依次执行以下命令。

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## 说明

- 未登录获取 1080P 取决于 B 站服务端的 `try_look=1` 策略；需要登录或大会员的内容（如 4K/HDR、1080P60、大会员番剧）仍需登录账号。
- 你可能需要遵守其他第三方署名授权的要求。

## 许可证

[`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) 的原始代码仍采用 [MIT 许可证](../LICENSE_lanyeeee.md)，须保留原有的版权及许可声明。本仓库新增的原创贡献可由使用者自行选择 [MIT No Attribution（MIT-0）](../LICENSE-mit-0.md) 或 [BSD Zero Clause（0BSD）](../LICENSE-0bsd.md) 授权。既有的第三方许可及署名义务仍然适用。完整说明见 [LICENSE.md](../LICENSE.md)。
