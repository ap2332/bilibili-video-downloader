# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · **Español** · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest es un descargador independiente de vídeos de Bilibili para equipos de escritorio. Utiliza Tauri, Rust y Vue 3. Da prioridad a las descargas sin cuenta.

> La IA ha ayudado a desarrollar funciones, corregir errores y redactar la documentación.

## Descarga e instalación

Descarga un instalador o archivo portátil desde [Versiones](https://github.com/ap2332/bilibili-video-downloader-guest/releases). Selecciona el archivo correspondiente a tu sistema operativo y arquitectura de CPU.

Para usar la versión portátil, extrae todos los archivos en una carpeta. Mantén el ejecutable de FFmpeg junto a la aplicación. No muevas únicamente el ejecutable principal. Inicia la aplicación desde la carpeta extraída.

## Funciones

- Descargas como invitado: solicita flujos DASH de hasta 1080p cuando Bilibili ofrece esa calidad a los invitados.
- CDN de respaldo: utiliza una URL multimedia alternativa disponible cuando la CDN principal no puede entregar el flujo.
- Descargas en paralelo: descarga segmentos multimedia en paralelo y reanuda las tareas interrumpidas.
- Contenido multimedia: vídeos, series, cursos, danmaku (XML o ASS), subtítulos, portadas, metadatos NFO, capítulos y segmentos que se pueden omitir.
- Red: conexión directa, proxy del sistema o proxy HTTP personalizado.

## Modo invitado y errores de acceso

Bilibili determina qué calidad y contenido pueden obtener los invitados. No se garantiza 1080p sin cuenta. El contenido restringido, como 4K, HDR, 1080p60 o series VIP, sigue sujeto a los requisitos de cuenta o membresía. Descarga únicamente contenido que tengas permiso para descargar.

Si Bilibili devuelve HTTP 412, deja de repetir las solicitudes. Espera antes de reintentar. Si el error persiste, comprueba el vídeo en el sitio oficial. Si falta FFmpeg, vuelve a extraer todo el archivo portátil.

## Compilación y verificación

Instala Rust estable, Node.js LTS, pnpm 9.5 y las dependencias de Tauri de tu plataforma. Ejecuta estos comandos desde la raíz del repositorio para comprobar el backend de Rust y compilar el frontend.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

Tras instalar las dependencias, ejecuta `pnpm tauri build` para compilar la aplicación de escritorio.

## Licencia

El código original de [lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) conserva la [licencia MIT](../LICENSE_lanyeeee.md). Conserva los avisos de derechos de autor y de licencia. Las nuevas contribuciones originales están disponibles bajo [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) o [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md), a tu elección. Los requisitos de licencia y atribución de terceros siguen vigentes. Consulta [LICENSE.md](../LICENSE.md).
