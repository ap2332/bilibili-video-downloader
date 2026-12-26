# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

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

Esta herramienta permite descargar videos de Bilibili en varias plataformas. Utiliza **Tauri**, **Rust** y **Vue 3**.

> **Aviso sobre IA:** Partes de este proyecto (incluidas funciones recientes, correcciones y documentación) fueron generadas o asistidas por IA.

## Características principales

- **Descargas HD (1080P) sin iniciar sesión:** Usa `/x/player/playurl` (sin WBI) con `try_look=1` y cookies anónimas `buvid3`/`buvid4`.
- **Cambio automático de CDN:** Cambia a CDNs de respaldo cuando el principal falla o es bloqueado (`HTTP 403` / `567`).
- **Descarga por fragmentos y reanudación:** Descarga paralela con soporte de reanudación.
- **Soporte completo:** Videos normales, bangumi, cursos, danmaku (XML/ASS), subtítulos, portadas, NFO y capítulos.

## Compilación

Ejecuta estos comandos uno por uno desde la raíz del repositorio.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Licencia

El código original de [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) sigue bajo la [licencia MIT](../LICENSE_lanyeeee.md); deben conservarse sus avisos de derechos de autor y permiso. Las nuevas contribuciones originales a este repositorio están disponibles, a tu elección, bajo [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) o [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Las obligaciones de licencia y atribución de terceros siguen vigentes. Consulta [LICENSE.md](../LICENSE.md).
