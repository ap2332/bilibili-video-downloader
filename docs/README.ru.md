# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../LICENSE)

**Языки:**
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

Кроссплатформенный загрузчик видео Bilibili на **Tauri**, **Rust** и **Vue 3**.

> **Уведомление об ИИ:** Часть этого проекта (включая недавние функции, исправления и документацию) была создана или подготовлена с помощью ИИ.

## Основные возможности

- **Загрузка в HD (1080P) без входа:** Использует `/x/player/playurl` (без WBI) с `try_look=1` и анонимными cookie `buvid3`/`buvid4`.
- **Автоматическое переключение CDN:** При блокировке или ошибках (`HTTP 403` / `567`) автоматически переключается на резервные CDN.
- **Параллельная загрузка чанков и докачка:** Поддерживает возобновление загрузок.
- **Полная поддержка медиа:** Обычные видео, аниме, курсы, danmaku (XML/ASS), субтитры, обложки, NFO и главы.

## Сборка

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Лицензия

Проект распространяется по лицензии [MIT License](../LICENSE). Возможно, вам потребуется соблюдать требования атрибуции сторонних библиотек.
