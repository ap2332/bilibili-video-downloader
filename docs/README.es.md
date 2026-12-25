# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

**Idiomas:**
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

Descargador multiplataforma de videos de Bilibili creado con **Tauri**, **Rust** y **Vue 3**.

> **Aviso sobre IA:** Partes de este proyecto (incluidas funciones recientes, correcciones y documentación) fueron generadas o asistidas por IA.

## Características principales

- **Descargas HD (1080P) sin iniciar sesión:** Usa `/x/player/playurl` (sin WBI) con `try_look=1` y cookies anónimas `buvid3`/`buvid4`.
- **Cambio automático de CDN:** Cambia a CDNs de respaldo cuando el principal falla o es bloqueado (`HTTP 403` / `567`).
- **Descarga por fragmentos y reanudación:** Descarga paralela con soporte de reanudación.
- **Soporte completo:** Videos normales, bangumi, cursos, danmaku (XML/ASS), subtítulos, portadas, NFO y capítulos.

## Compilación

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licencia

Este repositorio se distribuye bajo la [MIT License](../LICENSE). Es posible que debas cumplir con requisitos de atribución de terceros.
