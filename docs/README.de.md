# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · **Deutsch** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest ist ein unabhängiger Bilibili-Video-Downloader für Desktop-Systeme. Er verwendet Tauri, Rust und Vue 3. Downloads ohne Benutzerkonto haben Vorrang.

> KI hat bei der Entwicklung von Funktionen, Fehlerkorrekturen und Dokumentation geholfen.

## Download und Installation

Lade ein Installationsprogramm oder portables Archiv von [Releases](https://github.com/ap2332/bilibili-video-downloader-guest/releases) herunter. Wähle die Datei für dein Betriebssystem und deine CPU-Architektur.

Entpacke beim portablen Archiv alle Dateien in einen Ordner. Lass die mitgelieferte FFmpeg-Datei neben der Anwendung. Verschiebe nicht nur die Hauptanwendung. Starte sie aus dem entpackten Ordner.

## Funktionen

- Gastdownloads: DASH-Streams bis 1080p anfordern, wenn Bilibili diese Qualität für Gäste bereitstellt.
- CDN-Ausweichlösung: Eine verfügbare alternative Medien-URL verwenden, wenn das primäre CDN den Stream nicht liefern kann.
- Parallele Downloads: Mediensegmente parallel herunterladen und unterbrochene Aufgaben fortsetzen.
- Medien: Videos, Serien, Kurse, Danmaku (XML oder ASS), Untertitel, Cover, NFO-Metadaten, Kapitel und überspringbare Abschnitte.
- Netzwerk: direkte Verbindung, Systemproxy oder benutzerdefinierter HTTP-Proxy.

## Gastmodus und Zugriffsfehler

Bilibili legt fest, welche Qualität und Inhalte Gäste erhalten. 1080p ohne Konto ist nicht garantiert. Konten- oder Mitgliedschaftsanforderungen für eingeschränkte Inhalte wie 4K, HDR, 1080p60 oder VIP-Serien bleiben bestehen. Lade nur Inhalte herunter, für die du die Erlaubnis hast.

Beende bei HTTP 412 wiederholte Anfragen. Warte vor dem nächsten Versuch. Prüfe das Video auf der offiziellen Website, wenn der Fehler bestehen bleibt. Entpacke das vollständige portable Archiv erneut, falls FFmpeg fehlt.

## Erstellen und prüfen

Installiere Rust Stable, Node.js LTS, pnpm 9.5 und die Tauri-Systemabhängigkeiten für deine Plattform. Führe diese Befehle im Stammverzeichnis aus. Sie prüfen das Rust-Backend und erstellen das Frontend.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

Führe nach der Installation der Abhängigkeiten `pnpm tauri build` aus, um die Desktop-Anwendung zu erstellen.

## Lizenz

Der Originalcode von [lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) steht weiterhin unter der [MIT-Lizenz](../LICENSE_lanyeeee.md). Bewahre die Urheberrechts- und Lizenzhinweise auf. Neue eigenständige Beiträge stehen wahlweise unter [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) oder [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Lizenz- und Namensnennungspflichten Dritter gelten weiterhin. Siehe [LICENSE.md](../LICENSE.md).
