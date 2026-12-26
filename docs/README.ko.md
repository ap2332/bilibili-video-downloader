# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · **한국어** · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest는 독립적인 데스크톱용 Bilibili 동영상 다운로더입니다. Tauri, Rust, Vue 3를 사용하며 계정 없이 다운로드하는 기능을 우선합니다.

> 기능 개발, 오류 수정 및 문서 작성에 AI의 도움을 받았습니다.

## 다운로드 및 설치

[릴리스](https://github.com/ap2332/bilibili-video-downloader-guest/releases)에서 설치 프로그램 또는 휴대용 압축 파일을 다운로드하세요. 운영 체제와 CPU 아키텍처에 맞는 파일을 선택합니다.

휴대용 버전은 모든 파일을 한 폴더에 압축 해제하세요. 함께 제공된 FFmpeg 실행 파일을 앱과 같은 폴더에 두세요. 기본 실행 파일만 옮기지 마세요. 압축을 푼 폴더에서 앱을 실행합니다.

## 기능

- 게스트 다운로드: Bilibili가 방문자에게 해당 화질을 제공할 때 최대 1080p DASH 스트림을 요청합니다.
- CDN 대체: 기본 CDN이 스트림을 전송하지 못하면 사용 가능한 예비 미디어 URL을 사용합니다.
- 병렬 다운로드: 미디어 조각을 병렬로 다운로드하고 중단된 작업을 다시 시작합니다.
- 미디어 지원: 일반 동영상, 애니메이션, 강좌, 탄막(XML 또는 ASS), 자막, 표지, NFO 메타데이터, 챕터 및 건너뛸 구간.
- 네트워크 설정: 직접 연결, 시스템 프록시 또는 사용자 지정 HTTP 프록시를 선택합니다.

## 게스트 모드 및 접근 오류

게스트가 이용할 수 있는 화질과 콘텐츠는 Bilibili가 결정합니다. 로그인하지 않은 상태에서 1080p는 보장되지 않습니다. 4K, HDR, 1080p60, VIP 애니메이션 등 제한된 콘텐츠에는 계정 또는 멤버십 요건이 적용됩니다. 다운로드 권한이 있는 콘텐츠만 다운로드하세요.

HTTP 412가 반환되면 반복 요청을 멈추고 잠시 후 다시 시도하세요. 오류가 계속되면 공식 웹사이트에서 동영상을 확인하세요. FFmpeg가 없으면 휴대용 압축 파일 전체를 다시 해제하세요.

## 빌드 및 검증

Rust 안정 버전, Node.js LTS, pnpm 9.5 및 해당 플랫폼의 Tauri 시스템 의존성을 설치하세요. 저장소 루트에서 다음 명령을 실행하여 Rust 백엔드를 검사하고 프런트엔드를 빌드합니다.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

의존성을 설치한 후 `pnpm tauri build`를 실행하여 데스크톱 앱을 빌드하세요.

## 라이선스

[lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader)의 원본 코드는 계속해서 [MIT 라이선스](../LICENSE_lanyeeee.md)를 따릅니다. 기존 저작권 및 허가 고지를 유지하세요. 새로운 독자적 기여는 [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) 또는 [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md) 중 하나를 선택하여 사용할 수 있습니다. 기존 제3자 라이선스 및 저작자 표시 요구 사항은 계속 적용됩니다. 자세한 내용은 [LICENSE.md](../LICENSE.md)를 참조하세요.
