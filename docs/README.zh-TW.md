# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

**語言：**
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

本工具可在多種平台下載 Bilibili 影片，使用 **Tauri**、**Rust** 與 **Vue 3** 開發。

> **AI 聲明：** 本專案部分內容（包含近期功能、修正與說明文件）由 AI 產生或協助撰寫。

## 主要功能

- **未登入下載高清影片（1080P）：** 未登入時自動使用非 WBI 的 `/x/player/playurl` 端點搭配 `try_look=1` 與匿名 `buvid3`/`buvid4` Cookie，取得 1080P/720P DASH 串流。
- **CDN 自動備援切換：** 當主 CDN 發生錯誤（如 `HTTP 403` / `567`）或遭到阻擋時，自動切換至備用 CDN 下載分片。
- **多執行緒分片與斷點續傳：** 支援並行分片下載與續傳。
- **完整媒體支援：** 支援一般影片、番劇、課程、彈幕（XML/ASS）、字幕、封面、NFO 中繼資料與章節／跳過片段。
- **代理設定：** 支援直連、系統代理或自訂 HTTP 代理。

## 建置與驗證

在儲存庫根目錄依序執行下列指令。

```bash
# 檢查 Rust 後端
cargo check --manifest-path src-tauri/Cargo.toml

# 安裝前端相依套件並建置
pnpm install
pnpm build
```

## 注意事項

- 未登入能否取得 1080P 取決於 B 站伺服器端的 `try_look=1` 策略；需要登入或大會員權限的內容（如 4K/HDR、1080P60、會員番劇）仍需登入帳號。
- 你可能需要遵守其他第三方署名授權的要求。

## 授權

[`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) 的原始程式碼仍採用 [MIT 授權](../LICENSE_lanyeeee.md)，須保留原有的著作權及授權聲明。本儲存庫新增的原創貢獻，由使用者自行選擇 [MIT No Attribution（MIT-0）](../LICENSE-mit-0.md) 或 [BSD Zero Clause（0BSD）](../LICENSE-0bsd.md) 授權。既有的第三方授權及署名義務仍然適用。完整說明見 [LICENSE.md](../LICENSE.md)。
