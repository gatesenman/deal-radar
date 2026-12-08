# Deal Radar (radar de ofertas en toda la red) — Guía del usuario · v2.21.1

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Aplicación de escritorio que sigue las ofertas de proveedores de IA y software

**Última versión:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

Una aplicación de escritorio Windows que **supervisa en tiempo real ofertas de proveedores de IA y software** — ChatGPT, Claude, Gemini, Cursor, DeepSeek y más: pruebas gratuitas, ofertas para estudiantes, créditos de API, bajadas de precio, ofertas para nuevos usuarios, promociones por tiempo limitado, programas para startups y cambios en las páginas oficiales de precios. Cada proveedor tiene sus propios canales oficiales (blog, página de precios, registro de cambios, página de estado, YouTube, versiones de GitHub, foros de la comunidad), más agregadores habituales (Google/Bing News, Hacker News, Reddit y medios técnicos regionales). Las ofertas nuevas pueden disparar una notificación de escritorio o un envío al teléfono. Las ofertas de productos físicos (Apple, Nike, …) son opcionales y están desactivadas por defecto. Los proveedores de IA están activados por defecto.

La versión actual es **2.21.1**. Descargue el instalador y el zip de código desde [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1):

- **Instalador**: `DealRadar-Setup-2.21.1-x64.exe` (sin firmar; Windows puede mostrar SmartScreen. Al actualizar se conservan los datos.)
- **Zip de código**: `DealRadar-2.21.1-source.zip`

SHA256:

## Capturas de pantalla

![Bienvenida](screenshots/final2-16-00-welcome.png)

*Bienvenida*

![Tarjetas de ofertas, tema oscuro](screenshots/final3-01-deals-cards-dark.png)

*Tarjetas de ofertas, tema oscuro*

![Proveedores y marcas](screenshots/final3-05-brands.png)

*Proveedores y marcas*

![Ajustes](screenshots/final3-09-settings.png)

*Ajustes*

## Funciones

- **Rechequeos más precisos**: 404 suaves en páginas de destino y más formulaciones de “ya terminó”; las fechas límite aceptan fechas numéricas y “quedan N días”; los precios reconocen formas como USD 20 / month.
- **Reconocimiento de URL para protocolos**: al añadir un canal, pegar una URL oficial elige automáticamente el protocolo (RSS, GitHub, página de precios, etc.). Puede pulsar “Reconocer” para descubrir fuentes de suscripción oficiales en la página.
- **Recogida por varios canales**: para cada proveedor, blogs oficiales, páginas de precios, registros de cambios, páginas de estado, YouTube, GitHub Releases, foros de la comunidad y más, más agregadores como noticias / Hacker News / Reddit. Solo se usan canales oficiales o de medios regionales de amplio alcance; no se añaden fuentes de nicho.
- **Suscripciones predeterminadas**: los proveedores de IA están activados por defecto; otras marcas de software y de productos físicos están desactivadas. Puede cambiarlo en la página de bienvenida o en ajustes.
- **Detección y avisos**: reconoce automáticamente pruebas, descuentos, cupos de cortesía, planes para estudiantes y startups, campañas por tiempo limitado y cambios en la página de precios. Las ofertas nuevas pueden mostrar una notificación de escritorio y también enviarse al teléfono.
- **Interfaz en chino e inglés**: chino simplificado / English. La primera ejecución sigue el idioma del sistema y puede cambiarlo en cualquier momento en ajustes. Los proveedores usan sus logotipos reales.
- **¿Todavía se puede reclamar?**: el estado de la oferta es en curso / caduca pronto / caducada / desconocido. Se pueden volver a comprobar las páginas de destino, y la lista puede ocultar lo caducado.
- **Me aplica**: un perfil personal (región, estudiante, usuario nuevo o habitual, formas de pago) y un filtro “mostrar solo lo que me aplica”, que se conserva al reiniciar.
- **Consulta de proveedores y guía para reclamar**: busque las ofertas actuales y los precios oficiales de una empresa por nombre chino o alias. El detalle da los pasos para reclamar, enlaces oficiales y copia del código promocional.
- **Transparencia de cobertura**: por proveedor, vea la hora de la última comprobación, qué fuentes se usaron, por qué falló algo y los canales que no se pueden cubrir sin iniciar sesión.
- **Página de precios**: precios de planes estructurados, conversión a yuanes y historial de precios. Solo avisa cuando cambia un importe o un plan, para reducir falsas alarmas.
- **Deduplicación y confiabilidad**: fusión de casi duplicados con MinHash, corroboración de varias fuentes y fiabilidad de la fuente. Una republicación en el mismo sitio no cuenta como fuente independiente.
- **Sondeo de bajo tráfico**: caché ETag / Last-Modified (sigue valiendo tras reiniciar), intervalos adaptativos y jitter, para que una ronda no agote las solicitudes.
- **Canales de envío**: WeCom, Feishu, DingTalk, Telegram, ServerChan, ntfy y un webhook genérico. Los secretos se guardan solo en este equipo. Se admiten resúmenes diarios / semanales, avisos de vistas guardadas y recordatorios de fin de prueba.
- **Otros**: preajustes de inicio (estudiante / desarrollador / usuarios en China, etc.), tarjetas para compartir (Markdown / imagen), filtros y búsqueda, vistas de tarjeta y de tabla, favoritos y exportación CSV, y proveedores y canales personalizados.

## Requisitos

Electron · JavaScript · análisis de HTML y RSS/XML (`fast-xml-parser`, `node-html-parser`)

Un registro de versiones más completo está en [CHANGELOG.md](CHANGELOG.md), la explicación de diseño en [DESIGN.md](DESIGN.md) y las notas de investigación en [RESEARCH.md](RESEARCH.md).

## Instalación

La versión actual es **2.21.1**. Descargue el instalador y el zip de código desde [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1):

- **Instalador**: `DealRadar-Setup-2.21.1-x64.exe` (sin firmar; Windows puede mostrar SmartScreen. Al actualizar se conservan los datos.)
- **Zip de código**: `DealRadar-2.21.1-source.zip`

SHA256:

```
Consulte SHA256SUMS.txt en la versión v2.21.1 para las sumas de comprobación del instalador y del código.
(el SHA256 del zip de código está en el sidecar `.sha256` de la versión)
```

La aplicación no está firmada con código. Si Windows SmartScreen muestra «Windows protegió su PC», pulse «Más información → Ejecutar de todos modos».

Las actualizaciones conservan favoritos, ajustes, proveedores personalizados y canales. Los datos se migran automáticamente.

Desde el código (Node.js + npm):

```bash
npm install
npm start
npm test
npm run dist:win     # instalador de Windows + compilación portable, cuando el entorno lo admite
```

## Documentación

- [Registro de cambios](CHANGELOG.md)
- [Archivo de licencia](LICENSE)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este proyecto se publica bajo la licencia MIT. Consulte el archivo [LICENSE](LICENSE) para más detalles.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/deal-radar/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/deal-radar/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

