# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

**언어:**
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

**Tauri**, **Rust**, **Vue 3**로 제작된 크로스 플랫폼 Bilibili 동영상 다운로더입니다.

> **AI 고지:** 이 프로젝트의 일부(최근 기능, 수정 사항 및 문서 포함)는 AI로 생성되거나 AI의 도움을 받아 작성되었습니다.

## 주요 기능

- **비로그인 고화질(1080P) 다운로드:** 비 WBI `/x/player/playurl` 엔드포인트에 `try_look=1`과 익명 `buvid3`/`buvid4` 쿠키를 사용하여 1080P/720P DASH 스트림을 가져옵니다.
- **자동 CDN 폴백:** 기본 CDN이 차단되거나 오류(`HTTP 403` / `567`)가 발생하면 자동으로 백업 CDN으로 전환합니다.
- **청크 병렬 다운로드 및 이어받기:** 병렬 다운로드와 중단 지점 재개를 지원합니다.
- **다양한 미디어 지원:** 일반 동영상, 애니메이션, 강좌, 탄막(XML/ASS), 자막, 커버, NFO 및 챕터 지원.

## 빌드

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## 라이선스

[MIT License](../LICENSE)를 따릅니다. 제3자 라이선스 및 저작자 표시 요구 사항을 준수해야 할 수 있습니다.
