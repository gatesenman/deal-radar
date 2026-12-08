# Deal Radar (全网优惠雷达) — User Guide · v2.21.1

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop app that tracks AI and software vendor deals

**Latest release:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

A Windows desktop app that **monitors offers from AI and software vendors in real time** — ChatGPT, Claude, Gemini, Cursor, DeepSeek and more: free trials, student offers, API credits, price cuts, new-user deals, limited-time promotions, startup programs, and changes on official pricing pages. Every vendor has its own official channels (blog, pricing page, changelog, status page, YouTube, GitHub releases, community forums), plus mainstream aggregators (Google/Bing News, Hacker News, Reddit, and regional tech media). New offers can trigger a desktop notification or a push to your phone. Physical-product deals (Apple, Nike, …) are optional and off by default. AI vendors are on by default.

The current version is **2.21.1**. Download the installer and source zip from [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1):

- **Installer**: `DealRadar-Setup-2.21.1-x64.exe` (unsigned; Windows may show SmartScreen. Upgrading keeps your data.)
- **Source zip**: `DealRadar-2.21.1-source.zip`

SHA256:

## Screenshots

![Welcome](screenshots/final2-16-00-welcome.png)

*Welcome*

![Deal cards, dark theme](screenshots/final3-01-deals-cards-dark.png)

*Deal cards, dark theme*

![Vendors and brands](screenshots/final3-05-brands.png)

*Vendors and brands*

![Settings](screenshots/final3-09-settings.png)

*Settings*

## Features

- **More accurate rechecks**: soft 404s on landing pages and more “already ended” wording; deadlines accept numeric dates and “N days left”; prices recognize forms such as USD 20 / month.
- **URL recognition for protocols**: when you add a channel, pasting an official URL automatically selects the right protocol (RSS, GitHub, a price page, and so on). You can still click “Recognize” to discover official feeds on the page.
- **Multi-channel collection**: for each vendor, official blogs, pricing pages, changelogs, status pages, YouTube, GitHub Releases, community forums, and more, plus aggregators such as news / Hacker News / Reddit. Only mainstream official or regional media channels are used; niche sources are not added.
- **Default subscriptions**: AI vendors are on by default; other software and physical-product brands are off by default. You can change this on the welcome page or in settings.
- **Detection and alerts**: automatically recognizes trials, discounts, bonus quotas, student and startup plans, limited-time campaigns, and price-page changes. New deals can raise a desktop notification and can also be pushed to a phone.
- **Chinese and English interface**: Simplified Chinese / English. The first run follows the system language, and you can switch at any time in settings. Vendors use their real brand logos.
- **Still claimable?**: deal status is ongoing / ending soon / expired / unknown. Landing pages can be rechecked, and the list can hide expired items.
- **Applies to me**: a personal profile (region, student, new or returning user, payment methods) plus a “only show what applies to me” filter, kept after a restart.
- **Vendor lookup and claim guide**: search a vendor’s current deals and official prices by Chinese name or alias. The detail view gives claim steps, official links, and promo-code copy.
- **Coverage transparency**: by vendor, see the last check time, which sources were used, why something failed, and channels that cannot be covered without logging in.
- **Pricing page**: structured plan prices, conversion to Chinese yuan, and price history. Alerts fire only when an amount or plan changes, to cut false alarms.
- **Dedup and trust**: near-duplicate merging with MinHash, multi-source corroboration, and source reliability. A repost on the same site does not count as an independent source.
- **Low-traffic polling**: ETag / Last-Modified caching (still valid after a restart), adaptive intervals, and jitter, so one round does not fill the request budget.
- **Push channels**: WeCom, Feishu, DingTalk, Telegram, ServerChan, ntfy, and a generic webhook. Secrets are stored only on this machine. Daily / weekly digests, saved-view alerts, and trial-expiry reminders are supported.
- **Other**: getting-started presets (student / developer / users in China, and so on), share cards (Markdown / image), filters and search, card and table views, favorites and CSV export, and custom vendors and channels.

## Requirements

Electron · JavaScript · HTML parsing and RSS/XML (`fast-xml-parser`, `node-html-parser`)

A fuller version history is in [CHANGELOG.md](CHANGELOG.md), the design notes are in [DESIGN.md](DESIGN.md), and the research notes are in [RESEARCH.md](RESEARCH.md).

## Installation

The current version is **2.21.1**. Download the installer and source zip from [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1):

- **Installer**: `DealRadar-Setup-2.21.1-x64.exe` (unsigned; Windows may show SmartScreen. Upgrading keeps your data.)
- **Source zip**: `DealRadar-2.21.1-source.zip`

SHA256:

```
See SHA256SUMS.txt on the v2.21.1 Release for installer and source checksums.
(source zip SHA256 is in the Release `.sha256` sidecar)
```

The app is not code-signed. If Windows SmartScreen shows “Windows protected your PC”, click “More info → Run anyway”.

Upgrades keep favorites, settings, custom vendors, and channels. Data is migrated automatically.

From source (Node.js + npm):

```bash
npm install
npm start
npm test
npm run dist:win     # Windows installer + portable build, when the environment supports it
```

## Documentation

- [Changelog](CHANGELOG.md)
- [License file](LICENSE)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/deal-radar/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

