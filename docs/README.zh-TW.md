# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · **繁體中文（台灣）** · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest 是獨立的 Bilibili 桌面影片下載器，使用 Tauri、Rust 與 Vue 3 開發。此工具優先支援未登入下載。

> 本專案的功能開發、錯誤修正與文件撰寫有 AI 協助。

## 下載與安裝

從 [版本發布頁面](https://github.com/ap2332/bilibili-video-downloader-guest/releases) 下載安裝程式或免安裝壓縮檔。請選擇符合你的作業系統及 CPU 架構的檔案。

使用免安裝版時，將所有檔案解壓縮至同一資料夾。請將內附的 FFmpeg 執行檔與主程式放在一起，不要只移動主程式。從解壓縮後的資料夾啟動程式。

## 主要功能

- 訪客下載：當 Bilibili 開放對應畫質給訪客時，可請求最高 1080p 的 DASH 串流。
- CDN 備援：主 CDN 無法傳送串流時，使用可用的備援媒體網址。
- 平行下載：平行下載媒體分片，並可繼續中斷的任務。
- 媒體支援：支援一般影片、番劇、課程、彈幕（XML 或 ASS）、字幕、封面、NFO 中繼資料、章節及跳過片段。
- 網路設定：可選擇直接連線、系統代理或自訂 HTTP 代理。

## 訪客模式與存取錯誤

Bilibili 決定訪客可取得的畫質與內容，未登入不保證能取得 1080p。4K、HDR、1080p60 或會員番劇等受限內容，仍須符合平台的帳號與會員要求。只下載你有權下載的內容。

如遇 HTTP 412，請停止重複請求，稍後再試。若錯誤持續，請在官方網站確認影片是否可存取。若缺少 FFmpeg，重新完整解壓縮免安裝檔案。

## 建置與驗證

安裝穩定版 Rust、Node.js LTS、pnpm 9.5，以及符合平台的 Tauri 系統相依套件。在儲存庫根目錄執行以下指令，檢查 Rust 後端並建置前端。

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

安裝相依套件後，執行 `pnpm tauri build` 建置桌面應用程式。

## 授權

[lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) 的原始程式碼仍採用 [MIT 授權](../LICENSE_lanyeeee.md)，須保留其著作權及授權聲明。本儲存庫新增的原創貢獻可由使用者選擇 [MIT No Attribution（MIT-0）](../LICENSE-mit-0.md) 或 [BSD Zero Clause（0BSD）](../LICENSE-0bsd.md) 授權。既有第三方授權與署名義務仍然適用。詳見 [LICENSE.md](../LICENSE.md)。
