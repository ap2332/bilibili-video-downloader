# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · **简体中文（中国）** · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest 是独立的哔哩哔哩桌面视频下载器，使用 Tauri、Rust 和 Vue 3 开发。此工具优先支持未登录下载。

> 项目的功能开发、错误修复和文档编写有 AI 协助。

## 下载和安装

从 [发布页面](https://github.com/ap2332/bilibili-video-downloader-guest/releases) 下载安装程序或便携压缩包。请选择与操作系统和 CPU 架构匹配的文件。

使用便携版时，将所有文件解压到同一文件夹。将附带的 FFmpeg 可执行文件与主程序放在一起，不要只移动主程序。从解压后的文件夹启动程序。

## 主要功能

- 访客下载：当哔哩哔哩向访客开放相应画质时，可请求最高 1080p 的 DASH 流。
- CDN 备用：主 CDN 无法传输视频流时，使用可用的备用媒体地址。
- 并行下载：并行下载媒体分片，并继续中断的任务。
- 媒体支持：支持普通视频、番剧、课程、弹幕（XML 或 ASS）、字幕、封面、NFO 元数据、章节及跳过片段。
- 网络设置：可选择直接连接、系统代理或自定义 HTTP 代理。

## 访客模式和访问错误

哔哩哔哩决定访客可获取的画质和内容，未登录不保证能获取 1080p。4K、HDR、1080p60 或会员番剧等受限内容仍须满足平台的账号或会员要求。只下载你有权下载的内容。

遇到 HTTP 412 时，请停止重复请求，稍后再试。如果错误持续，请在官方网站确认视频是否可以访问。如果缺少 FFmpeg，请重新完整解压便携压缩包。

## 构建和验证

安装稳定版 Rust、Node.js LTS、pnpm 9.5，以及对应平台的 Tauri 系统依赖。在仓库根目录运行以下命令，检查 Rust 后端并构建前端。

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

安装依赖后，运行 `pnpm tauri build` 构建桌面应用。

## 许可证

[lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) 的原始代码仍采用 [MIT 许可证](../LICENSE_lanyeeee.md)，须保留其版权和许可声明。本仓库新增的原创贡献可由使用者选择 [MIT No Attribution（MIT-0）](../LICENSE-mit-0.md) 或 [BSD Zero Clause（0BSD）](../LICENSE-0bsd.md) 许可证。现有第三方许可及署名义务仍然适用。详见 [LICENSE.md](../LICENSE.md)。
