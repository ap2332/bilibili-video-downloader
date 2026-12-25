# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](LICENSE.md)

**Languages:**
[English](README.md) |
[繁體中文 (台灣)](docs/README.zh-TW.md) |
[简体中文 (中国)](docs/README.zh-CN.md) |
[Español](docs/README.es.md) |
[Deutsch](docs/README.de.md) |
[日本語](docs/README.ja.md) |
[한국어](docs/README.ko.md) |
[Français](docs/README.fr.md) |
[Português](docs/README.pt.md) |
[Русский](docs/README.ru.md) |
[Italiano](docs/README.it.md)

A cross-platform Bilibili video downloader built with **Tauri**, **Rust**, and **Vue 3**.

> **AI Disclosure:** Portions of this project (including recent features, fixes, and documentation) were generated or assisted by AI.

## Key Features

- **Unauthenticated HD (1080P) Downloads:** Uses the non-WBI `/x/player/playurl` endpoint with `try_look=1` and anonymous `buvid3`/`buvid4` cookies to retrieve 1080P/720P DASH streams without logging in.
- **Automatic CDN Fallback:** Automatically switches to backup CDN URLs when the primary CDN returns errors (e.g., `HTTP 403` / `567`) or is blocked during chunk downloads.
- **Chunked & Resumable Downloads:** Splits media streams into parallel chunks with resume support.
- **Rich Media Support:** Supports normal videos, bangumi, courses, danmaku (XML/ASS), subtitles, covers, NFO metadata, and chapter/skip segments.
- **Proxy Support:** Configurable no-proxy, system proxy, or custom HTTP proxy.

## Build & Verify

```bash
# Check Rust backend
cargo check --manifest-path src-tauri/Cargo.toml

# Install frontend dependencies and build
pnpm install
pnpm build
```

## Notes

- Guest 1080P availability depends on Bilibili's server-side `try_look=1` policy. Content requiring login or VIP membership (e.g., 4K/HDR, 1080P60, VIP bangumi) still requires an account.
- You may need to comply with third-party attribution and license requirements.

## License

The original code from [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) remains under the [MIT License](LICENSE_lanyeeee.md); its copyright and permission notices must be retained. New original contributions to this repository are available under either [MIT No Attribution (MIT-0)](LICENSE-mit-0.md) or [BSD Zero Clause (0BSD)](LICENSE-0bsd.md), at your option. This does not remove existing third-party license or attribution obligations. See [LICENSE.md](LICENSE.md) for the licensing overview.
