# Deal Radar (netzweiter Angebotsradar) — Benutzerleitfaden · v2.21.1

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop-App, die Angebote von KI- und Softwareanbietern verfolgt

**Aktuelle Version:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

Eine Windows-Desktop-App, die **Angebote von KI- und Softwareanbietern in Echtzeit überwacht** — ChatGPT, Claude, Gemini, Cursor, DeepSeek und mehr: kostenlose Tests, Studentenangebote, API-Guthaben, Preissenkungen, Angebote für neue Nutzer, zeitlich begrenzte Aktionen, Start-up-Programme und Änderungen auf offiziellen Preisseiten. Jeder Anbieter hat eigene offizielle Kanäle (Blog, Preisseite, Änderungsprotokoll, Statusseite, YouTube, GitHub-Versionen, Community-Foren), plus gängige Sammler (Google/Bing News, Hacker News, Reddit und regionale Technikmedien). Neue Angebote können eine Desktop-Benachrichtigung oder eine Zustellung auf Ihr Telefon auslösen. Angebote für physische Produkte (Apple, Nike, …) sind optional und standardmäßig aus. KI-Anbieter sind standardmäßig an.

Die aktuelle Version ist **2.21.1**. Laden Sie den Installer und das Quellen-Zip von [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1) herunter:

- **Installer**: `DealRadar-Setup-2.21.1-x64.exe` (unsigniert; Windows kann SmartScreen anzeigen. Beim Upgrade bleiben Ihre Daten erhalten.)
- **Quellen-Zip**: `DealRadar-2.21.1-source.zip`

SHA256:

## Screenshots

![Willkommen](screenshots/final2-16-00-welcome.png)

*Willkommen*

![Angebotskarten, dunkles Thema](screenshots/final3-01-deals-cards-dark.png)

*Angebotskarten, dunkles Thema*

![Anbieter und Marken](screenshots/final3-05-brands.png)

*Anbieter und Marken*

![Einstellungen](screenshots/final3-09-settings.png)

*Einstellungen*

## Funktionen

- **Genauere erneute Prüfungen**: Soft-404 auf Zielseiten und mehr Formulierungen für „bereits beendet“; Fristen akzeptieren numerische Daten und „noch N Tage“; Preise erkennen Schreibweisen wie USD 20 / month.
- **URL-Erkennung für Protokolle**: Beim Hinzufügen eines Kanals wählt das Einfügen einer offiziellen URL automatisch das Protokoll (RSS, GitHub, Preisseite usw.). Über „Erkennen“ finden Sie weiterhin offizielle Abonnementquellen auf der Seite.
- **Mehrkanal-Erfassung**: pro Anbieter offizielle Blogs, Preisseiten, Änderungsprotokolle, Statusseiten, YouTube, GitHub Releases, Community-Foren und mehr, plus Aggregatoren wie Nachrichten / Hacker News / Reddit. Es werden nur gängige offizielle oder regionale Medienkanäle genutzt; Nischenquellen kommen nicht hinzu.
- **Standardabos**: KI-Anbieter sind standardmäßig an; andere Software und Marken physischer Produkte sind standardmäßig aus. Sie können das auf der Willkommensseite oder in den Einstellungen ändern.
- **Erkennung und Hinweise**: erkennt automatisch Testphasen, Rabatte, geschenkte Kontingente, Studierenden- und Startup-Tarife, zeitlich begrenzte Aktionen und Änderungen auf der Preisseite. Neue Angebote können eine Desktop-Benachrichtigung auslösen und auch aufs Telefon geschickt werden.
- **Chinesische und englische Oberfläche**: Vereinfachtes Chinesisch / English. Beim ersten Start gilt die Systemsprache; in den Einstellungen können Sie jederzeit wechseln. Anbieter verwenden ihre echten Markenlogos.
- **Noch einlösbar?**: Der Angebotsstatus ist laufend / endet bald / abgelaufen / unbekannt. Zielseiten können erneut geprüft werden, und die Liste kann Abgelaufenes ausblenden.
- **Betrifft mich**: ein persönliches Profil (Region, Studium, neuer oder bestehender Nutzer, Zahlungsarten) plus der Filter „nur anzeigen, was auf mich zutrifft“, der nach einem Neustart erhalten bleibt.
- **Anbietersuche und Einlösehilfe**: Suchen Sie aktuelle Angebote und offizielle Preise eines Anbieters nach chinesischem Namen oder Alias. Die Detailansicht nennt Einlöseschritte, offizielle Links und das Kopieren des Aktionscodes.
- **Transparenz der Abdeckung**: pro Anbieter sehen Sie den Zeitpunkt der letzten Prüfung, welche Quellen genutzt wurden, warum etwas scheiterte, und Kanäle, die ohne Anmeldung nicht erreichbar sind.
- **Preisseite**: strukturierte Tarife, Umrechnung in Yuan und Preisverlauf. Hinweise nur, wenn sich ein Betrag oder ein Tarif ändert, um Fehlalarme zu verringern.
- **Deduplizierung und Vertrauenswürdigkeit**: Zusammenführen naher Duplikate mit MinHash, Bestätigung aus mehreren Quellen und Zuverlässigkeit der Quelle. Ein weiterveröffentlichter Beitrag auf derselben Website zählt nicht als unabhängige Quelle.
- **Verkehrsarmes Abrufen**: ETag-/Last-Modified-Cache (bleibt nach einem Neustart gültig), angepasste Intervalle und Jitter, damit eine Runde das Anfragebudget nicht ausschöpft.
- **Zustellkanäle**: WeCom, Feishu, DingTalk, Telegram, ServerChan, ntfy und ein allgemeiner Webhook. Geheimnisse werden nur auf diesem Rechner gespeichert. Unterstützt werden tägliche / wöchentliche Zusammenfassungen, Hinweise zu gespeicherten Ansichten und Erinnerungen an das Ende einer Testphase.
- **Sonstiges**: Einstiegsvoreinstellungen (Studierende / Entwickler / Nutzer in China usw.), Teilen-Karten (Markdown / Bild), Filter und Suche, Karten- und Tabellenansicht, Favoriten und CSV-Export sowie eigene Anbieter und Kanäle.

## Voraussetzungen

Electron · JavaScript · HTML-Auswertung und RSS/XML (`fast-xml-parser`, `node-html-parser`)

Ein vollständigerer Versionsverlauf steht in [CHANGELOG.md](CHANGELOG.md), die Gestaltungserklärung in [DESIGN.md](DESIGN.md), die Forschungsnotizen in [RESEARCH.md](RESEARCH.md).

## Installation

Die aktuelle Version ist **2.21.1**. Laden Sie den Installer und das Quellen-Zip von [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1) herunter:

- **Installer**: `DealRadar-Setup-2.21.1-x64.exe` (unsigniert; Windows kann SmartScreen anzeigen. Beim Upgrade bleiben Ihre Daten erhalten.)
- **Quellen-Zip**: `DealRadar-2.21.1-source.zip`

SHA256:

```
Siehe SHA256SUMS.txt auf der Version v2.21.1 für Prüfsummen von Installer und Quellen.
(die SHA256 des Quellen-Zips steht in der `.sha256`-Begleitdatei der Version)
```

Die App ist nicht codesigniert. Wenn Windows SmartScreen „Windows hat Ihren PC geschützt“ anzeigt, klicken Sie auf „Weitere Informationen → Trotzdem ausführen“.

Upgrades behalten Favoriten, Einstellungen, benutzerdefinierte Anbieter und Kanäle. Daten werden automatisch übertragen.

Aus dem Quellcode (Node.js + npm):

```bash
npm install
npm start
npm test
npm run dist:win     # Windows-Installer + tragbare Erstellung, wenn die Umgebung es unterstützt
```

## Dokumentation

- [Änderungsprotokoll](CHANGELOG.md)
- [Lizenzdatei](LICENSE)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Details stehen in der Datei [LICENSE](LICENSE).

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

