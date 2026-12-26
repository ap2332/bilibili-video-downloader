# ![2332's BVD Guest](docs/assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](LICENSE.md)

**English** · [繁體中文（台灣）](docs/README.zh-TW.md) · [简体中文（中国）](docs/README.zh-CN.md) · [Español](docs/README.es.md) · [Deutsch](docs/README.de.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Français](docs/README.fr.md) · [Português](docs/README.pt.md) · [Русский](docs/README.ru.md) · [Italiano](docs/README.it.md)

BVD Guest is an independent Bilibili video downloader for desktop systems. It uses Tauri, Rust and Vue 3. The application gives priority to downloads without an account.

> AI helped develop features, correct errors and write documentation.

## Download and install

Download an installer or portable archive from [Releases](https://github.com/ap2332/bilibili-video-downloader-guest/releases). Select the file for your operating system and CPU architecture.

For a portable archive, extract all files into one folder. Keep the supplied FFmpeg executable in the same folder as the application. Do not move only the main executable. Start the application from the extracted folder.

## Features

- Guest downloads: Request DASH streams up to 1080p when Bilibili makes this quality available to guests.
- CDN fallback: Use an available backup media URL if the primary CDN cannot deliver a stream.
- Parallel downloads: Download media segments in parallel. Resume interrupted tasks.
- Media files: Download supported videos, bangumi, courses, danmaku (XML or ASS), subtitles, covers, NFO metadata and chapters or skip segments.
- Network settings: Select a direct connection, the system proxy or a custom HTTP proxy.

## Guest mode and access errors

Bilibili controls the video quality and content available to guests. Guest 1080p is not guaranteed. Account or membership requirements still apply to restricted content, such as 4K, HDR, 1080p60 or VIP bangumi. Download only content that you have permission to download.

If Bilibili returns HTTP 412, stop repeated requests. Wait before you try again. Check the video on the official website if the error continues. If FFmpeg is missing, extract the full portable archive again.

## Build and verify

Install Rust stable, Node.js LTS, pnpm 9.5 and the Tauri system dependencies for your platform. Run these commands from the repository root. These commands check the Rust backend and build the frontend.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

To build the desktop application, run `pnpm tauri build` after you install the dependencies.

## License

The original code from [lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) remains under the [MIT License](LICENSE_lanyeeee.md). Keep its copyright and permission notices. New original contributions are available under either [MIT No Attribution (MIT-0)](LICENSE-mit-0.md) or [BSD Zero Clause (0BSD)](LICENSE-0bsd.md), at your option. Existing third-party license and attribution requirements still apply. See [LICENSE.md](LICENSE.md) for details.
