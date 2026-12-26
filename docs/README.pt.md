# ![2332's BVD Guest](assets/2332s-bvd-guest.svg)

[![Release](https://img.shields.io/github/v/release/ap2332/bilibili-video-downloader-guest)](https://github.com/ap2332/bilibili-video-downloader-guest/releases)
[![License: MIT + MIT-0 or 0BSD](https://img.shields.io/badge/License-MIT%20%2B%20%28MIT--0%20OR%200BSD%29-blue)](../LICENSE.md)

[English](../README.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · **Português** · [Русский](README.ru.md) · [Italiano](README.it.md)

BVD Guest é um baixador independente de vídeos do Bilibili para computadores. Usa Tauri, Rust e Vue 3. Prioriza downloads sem conta.

> A IA auxiliou no desenvolvimento de funções, na correção de erros e na redação da documentação.

## Download e instalação

Baixe um instalador ou arquivo portátil na página de [versões](https://github.com/ap2332/bilibili-video-downloader-guest/releases). Selecione o arquivo correspondente ao sistema operacional e à arquitetura da CPU.

Para a versão portátil, extraia todos os arquivos para uma pasta. Mantenha o executável FFmpeg fornecido na mesma pasta do aplicativo. Não mova apenas o executável principal. Inicie o aplicativo na pasta extraída.

## Funções

- Download como visitante: solicita fluxos DASH de até 1080p quando o Bilibili disponibiliza essa qualidade para visitantes.
- CDN de reserva: usa uma URL de mídia alternativa disponível quando a CDN principal não consegue transmitir o fluxo.
- Downloads paralelos: baixa segmentos de mídia em paralelo e retoma tarefas interrompidas.
- Mídia: vídeos, séries, cursos, danmaku (XML ou ASS), legendas, capas, metadados NFO, capítulos e segmentos que podem ser ignorados.
- Rede: conexão direta, proxy do sistema ou proxy HTTP personalizado.

## Modo visitante e erros de acesso

O Bilibili determina a qualidade e os conteúdos disponíveis para visitantes. O 1080p sem conta não é garantido. Conteúdos restritos, como 4K, HDR, 1080p60 e séries VIP, continuam sujeitos aos requisitos de conta ou assinatura. Baixe apenas conteúdos que você tem permissão para baixar.

Se o Bilibili retornar HTTP 412, interrompa as solicitações repetidas. Aguarde antes de tentar novamente. Se o erro persistir, verifique o vídeo no site oficial. Se o FFmpeg estiver ausente, extraia novamente todo o arquivo portátil.

## Compilação e verificação

Instale Rust estável, Node.js LTS, pnpm 9.5 e as dependências de sistema do Tauri para sua plataforma. Execute estes comandos na raiz do repositório para verificar o backend Rust e compilar o frontend.

```sh
cargo check --manifest-path src-tauri/Cargo.toml
pnpm install
pnpm build
```

Após instalar as dependências, execute `pnpm tauri build` para compilar o aplicativo de desktop.

## Licença

O código original de [lanyeeee/bilibili-video-downloader](https://github.com/lanyeeee/bilibili-video-downloader) permanece sob a [licença MIT](../LICENSE_lanyeeee.md). Preserve os avisos de direitos autorais e de permissão. As novas contribuições originais estão disponíveis sob [MIT No Attribution (MIT-0)](../LICENSE-mit-0.md) ou [BSD Zero Clause (0BSD)](../LICENSE-0bsd.md), à sua escolha. As obrigações de licença e atribuição de terceiros continuam em vigor. Consulte [LICENSE.md](../LICENSE.md).
