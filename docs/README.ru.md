# bilibili-video-downloader

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader)](https://github.com/ap2332/bilibili-video-downloader/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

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

Этот инструмент загружает видео Bilibili на разных платформах. В нём используются **Tauri**, **Rust** и **Vue 3**.

> **Уведомление об ИИ:** Часть этого проекта (включая недавние функции, исправления и документацию) была создана или подготовлена с помощью ИИ.

## Основные возможности

- **Загрузка в HD (1080P) без входа:** Использует `/x/player/playurl` (без WBI) с `try_look=1` и анонимными cookie `buvid3`/`buvid4`.
- **Автоматическое переключение CDN:** При блокировке или ошибках (`HTTP 403` / `567`) автоматически переключается на резервные CDN.
- **Параллельная загрузка чанков и докачка:** Поддерживает возобновление загрузок.
- **Полная поддержка медиа:** Обычные видео, аниме, курсы, danmaku (XML/ASS), субтитры, обложки, NFO и главы.

## Сборка

Выполните следующие команды по очереди в корневом каталоге репозитория.

```bash
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

## Лицензия

Исходный код [`lanyeeee/bilibili-video-downloader`](https://github.com/lanyeeee/bilibili-video-downloader) по-прежнему распространяется по [лицензии MIT](../LICENSE_lanyeeee.md); уведомления об авторских правах и разрешении необходимо сохранять. Новые оригинальные вклады в этот репозиторий доступны на выбор по [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) или [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Обязательства по лицензиям и указанию авторства третьих лиц остаются в силе. См. [LICENSE.md](../LICENSE.md).
