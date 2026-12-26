# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · **Italiano**

BVD Guest è un programma indipendente per scaricare video Bilibili su computer. Utilizza Tauri, Rust e Vue 3. Dà priorità ai download senza account.

> L’IA ha contribuito allo sviluppo delle funzioni, alla correzione degli errori e alla stesura della documentazione.

## Download e installazione

Scarica un programma di installazione o un archivio portatile dalla pagina delle [versioni](https://github.com/ap2332/bilibili-video-downloader-guest/releases). Seleziona il file per il tuo sistema operativo e l’architettura della CPU.

Per la versione portatile, estrai tutti i file in una cartella. Mantieni l’eseguibile FFmpeg fornito accanto all’applicazione. Non spostare soltanto l’eseguibile principale. Avvia l’applicazione dalla cartella estratta.

## Funzioni

- Download come ospite: richiede flussi DASH fino a 1080p quando Bilibili offre questa qualità agli ospiti.
- CDN di riserva: utilizza un URL multimediale alternativo disponibile quando il CDN principale non riesce a trasmettere il flusso.
- Download paralleli: scarica i segmenti multimediali in parallelo e riprende le attività interrotte.
- Contenuti multimediali: video, serie, corsi, danmaku (XML o ASS), sottotitoli, copertine, metadati NFO, capitoli e segmenti da saltare.
- Rete: connessione diretta, proxy di sistema o proxy HTTP personalizzato.

## Modalità ospite ed errori di accesso

Bilibili determina la qualità e i contenuti disponibili agli ospiti. Il 1080p senza account non è garantito. I contenuti soggetti a restrizioni, come 4K, HDR, 1080p60 e serie VIP, restano soggetti ai requisiti di account o abbonamento. Scarica solo i contenuti per cui hai l’autorizzazione.

Se Bilibili restituisce HTTP 412, interrompi le richieste ripetute. Attendi prima di riprovare. Se l’errore persiste, verifica il video sul sito ufficiale. Se FFmpeg manca, estrai nuovamente l’intero archivio portatile.

## Compilazione e verifica

Installa Rust stabile, Node.js LTS, pnpm 9.5 e le dipendenze di sistema di Tauri per la piattaforma. Esegui questi comandi dalla radice del repository per verificare il backend Rust e compilare il frontend.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

Dopo avere installato le dipendenze, esegui `pnpm tauri build` per compilare l’applicazione desktop.

## Licenza

Il codice originale di [lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) rimane sotto [licenza MIT](../LICENSE_lanyeeee.md). Conserva gli avvisi di copyright e di autorizzazione. I nuovi contributi originali sono disponibili, a tua scelta, sotto [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) o [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md). Gli obblighi di licenza e attribuzione di terze parti restano validi. Consulta [LICENSE.md](../LICENSE.md).
