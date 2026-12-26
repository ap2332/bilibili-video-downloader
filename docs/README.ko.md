# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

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

여러 플랫폼에서 Bilibili 동영상을 다운로드할 수 있는 도구입니다. **Tauri**, **Rust**, **Vue 3**를 사용합니다.

> **AI 고지:** 이 프로젝트의 일부(최근 기능, 수정 사항 및 문서 포함)는 AI로 생성되거나 AI의 도움을 받아 작성되었습니다.

## 주요 기능

- **비로그인 고화질(1080P) 다운로드:** 비 WBI `/x/player/playurl` 엔드포인트에 `try_look=1`과 익명 `buvid3`/`buvid4` 쿠키를 사용하여 1080P/720P DASH 스트림을 가져옵니다.
- **자동 CDN 폴백:** 기본 CDN이 차단되거나 오류(`HTTP 403` / `567`)가 발생하면 자동으로 백업 CDN으로 전환합니다.
- **청크 병렬 다운로드 및 이어받기:** 병렬 다운로드와 중단 지점 재개를 지원합니다.
- **다양한 미디어 지원:** 일반 동영상, 애니메이션, 강좌, 탄막(XML/ASS), 자막, 커버, NFO 및 챕터 지원.

## 빌드

저장소의 루트 디렉터리에서 다음 명령을 순서대로 실행하세요.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## 라이선스

[`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader)의 원본 코드는 계속 [MIT 라이선스](../LICENSE_lanyeeee.md)를 따르며, 저작권 및 허가 고지를 유지해야 합니다. 이 저장소의 새 독자적 기여분은 [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) 또는 [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md) 중 원하는 라이선스를 선택하여 사용할 수 있습니다. 기존 제3자 라이선스 및 저작자 표시 의무는 계속 적용됩니다. 자세한 내용은 [LICENSE.md](../LICENSE.md)를 참조하세요.
