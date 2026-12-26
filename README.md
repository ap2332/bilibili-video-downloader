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

This application downloads Bilibili videos on multiple platforms. It uses **Tauri**, **Rust**, and **Vue 3**.

> **AI Disclosure:** AI generated or helped to make parts of this project. These parts include recent features, corrections, and documentation.

## Key Features

- **Unauthenticated HD (1080P) Downloads:** The application uses the non-WBI `/x/player/playurl` endpoint with `try_look=1` and anonymous `buvid3`/`buvid4` cookies to retrieve 1080P/720P DASH streams without logging in.
- **Automatic CDN Fallback:** The application switches to backup CDN URLs if a primary CDN returns errors (for example, `HTTP 403` / `567`). It also switches if the primary CDN is blocked during chunk downloads.
- **Chunked & Resumable Downloads:** The application divides media streams into chunks. It downloads chunks in parallel and can continue interrupted downloads.
- **Rich Media Support:** The application supports normal videos, bangumi, courses, danmaku (XML/ASS), subtitles, covers, NFO metadata, and chapter/skip segments.
- **Proxy Support:** Select direct connection, system proxy, or custom HTTP proxy.

## Build & Verify

Run these commands in sequence from the repository root.

```bash
# Check Rust backend
cargo check --manifest-path src-tauri/Cargo.toml

# Install frontend dependencies and build
pnpm install
pnpm build
```

## Notes

- Bilibili's server policy for `try_look=1` controls guest 1080P availability. An account is necessary for content that requires login or VIP membership (for example, 4K/HDR, 1080P60, and VIP bangumi).
- Obey all applicable third-party attribution and license requirements.

## License

The original code from [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) remains under the [MIT License](LICENSE_lanyeeee.md). Keep its copyright and permission notices. New original contributions to this repository are available under either [MIT No Attribution (MIT-0)](LICENSE-mit-0.md) or [BSD Zero Clause (0BSD)](LICENSE-0bsd.md), at your option. This does not remove existing third-party license or attribution obligations. See [LICENSE.md](LICENSE.md) for the licensing overview.
