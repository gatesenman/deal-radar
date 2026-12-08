# Deal Radar (radar d'offres sur tout le réseau) — Guide de l'utilisateur · v2.21.1

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Application bureau qui suit les offres des éditeurs d'IA et de logiciels

**Dernière version:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

Une application de bureau Windows qui **surveille en temps réel les offres des fournisseurs d'IA et de logiciels** — ChatGPT, Claude, Gemini, Cursor, DeepSeek et d'autres : essais gratuits, offres étudiantes, crédits d'API, baisses de prix, offres nouveaux utilisateurs, promotions à durée limitée, programmes startups et changements sur les pages tarifaires officielles. Chaque fournisseur a ses propres canaux officiels (blog, page tarifaire, journal des changements, page d'état, YouTube, versions GitHub, forums communautaires), plus des agrégateurs courants (Google/Bing News, Hacker News, Reddit et médias techniques régionaux). Les nouvelles offres peuvent déclencher une notification de bureau ou un envoi vers votre téléphone. Les offres de produits physiques (Apple, Nike, …) sont facultatives et désactivées par défaut. Les fournisseurs d'IA sont activés par défaut.

La version actuelle est **2.21.1**. Téléchargez l'installeur et le zip source depuis [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1) :

- **Installeur** : `DealRadar-Setup-2.21.1-x64.exe` (non signé ; Windows peut afficher SmartScreen. Une mise à niveau conserve vos données.)
- **Zip source** : `DealRadar-2.21.1-source.zip`

SHA256 :

## Captures d'écran

![Bienvenue](screenshots/final2-16-00-welcome.png)

*Bienvenue*

![Cartes d'offres, thème sombre](screenshots/final3-01-deals-cards-dark.png)

*Cartes d'offres, thème sombre*

![Éditeurs et marques](screenshots/final3-05-brands.png)

*Éditeurs et marques*

![Paramètres](screenshots/final3-09-settings.png)

*Paramètres*

## Fonctionnalités

- **Revérifications plus justes** : 404 souples sur les pages d'atterrissage et davantage de formulations « déjà terminé » ; les échéances acceptent les dates numériques et « plus que N jours » ; les prix reconnaissent des formes comme USD 20 / month.
- **Reconnaissance d'URL pour les protocoles** : en ajoutant un canal, coller une URL officielle sélectionne automatiquement le protocole (RSS, GitHub, page de prix, etc.). Vous pouvez encore cliquer sur « Reconnaître » pour découvrir les flux officiels de la page.
- **Collecte multi-canaux** : pour chaque éditeur, blogs officiels, pages de prix, journaux des modifications, pages d'état, YouTube, GitHub Releases, forums communautaires, etc., plus des agrégateurs tels que l'actualité / Hacker News / Reddit. Seuls des canaux officiels ou médiatiques régionaux grand public sont utilisés ; les sources de niche ne sont pas ajoutées.
- **Abonnements par défaut** : les éditeurs d'IA sont activés par défaut ; les autres logiciels et les marques de produits physiques sont désactivés. Vous pouvez le modifier sur la page d'accueil ou dans les paramètres.
- **Détection et alertes** : reconnaît automatiquement les essais, remises, quotas offerts, offres étudiants et startups, campagnes limitées dans le temps et changements de page de prix. Une nouvelle offre peut afficher une notification bureau et aussi être poussée vers un téléphone.
- **Interface en chinois et en anglais** : chinois simplifié / English. Le premier lancement suit la langue du système, et vous pouvez changer à tout moment dans les paramètres. Les éditeurs utilisent leurs vrais logos de marque.
- **Encore récupérable ?** : l'état de l'offre est en cours / bientôt terminé / expiré / inconnu. Les pages d'atterrissage peuvent être revérifiées, et la liste peut masquer les éléments expirés.
- **Me concerne** : un profil personnel (région, étudiant, nouvel utilisateur ou habitué, moyens de paiement) et un filtre « n'afficher que ce qui me concerne », conservé après un redémarrage.
- **Recherche d'éditeur et guide de récupération** : cherchez les offres actuelles et les prix officiels d'un éditeur par nom chinois ou alias. Le détail donne les étapes de récupération, les liens officiels et la copie du code promo.
- **Transparence de la couverture** : par éditeur, voyez l'heure de la dernière vérification, les sources utilisées, pourquoi quelque chose a échoué, et les canaux inaccessibles sans connexion.
- **Page de prix** : tarifs de forfaits structurés, conversion en yuans et historique des prix. Les alertes ne se déclenchent que lorsqu'un montant ou un forfait change, afin de réduire les fausses alertes.
- **Déduplication et fiabilité** : fusion des quasi-doublons avec MinHash, corroboration multi-sources et fiabilité de la source. Une republication sur le même site ne compte pas comme source indépendante.
- **Interrogation à faible trafic** : cache ETag / Last-Modified (encore valable après un redémarrage), intervalles adaptatifs et gigue, pour qu'un tour n'épuise pas le budget de requêtes.
- **Canaux de diffusion** : WeCom, Feishu, DingTalk, Telegram, ServerChan, ntfy et un webhook générique. Les secrets ne sont stockés que sur cet ordinateur. Les synthèses quotidiennes / hebdomadaires, les alertes de vues enregistrées et les rappels d'expiration d'essai sont pris en charge.
- **Autres** : préréglages de prise en main (étudiant / développeur / utilisateurs en Chine, etc.), cartes de partage (Markdown / image), filtres et recherche, vues carte et tableau, favoris et export CSV, et éditeurs et canaux personnalisés.

## Prérequis

Electron · JavaScript · analyse HTML et RSS/XML (`fast-xml-parser`, `node-html-parser`)

Un journal de versions plus complet est dans [CHANGELOG.md](CHANGELOG.md), l'explication de conception dans [DESIGN.md](DESIGN.md), les notes d'enquête dans [RESEARCH.md](RESEARCH.md).

## Installation

La version actuelle est **2.21.1**. Téléchargez l'installeur et le zip source depuis [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1) :

- **Installeur** : `DealRadar-Setup-2.21.1-x64.exe` (non signé ; Windows peut afficher SmartScreen. Une mise à niveau conserve vos données.)
- **Zip source** : `DealRadar-2.21.1-source.zip`

SHA256 :

```
Voir SHA256SUMS.txt sur la version v2.21.1 pour les sommes de contrôle de l'installeur et des sources.
(le SHA256 du zip source est dans le sidecar `.sha256` de la version)
```

L'application n'est pas signée par code. Si Windows SmartScreen affiche « Windows a protégé votre PC », cliquez sur « Plus d'infos → Exécuter quand même ».

Les mises à niveau conservent les favoris, les réglages, les fournisseurs personnalisés et les canaux. Les données sont migrées automatiquement.

Depuis les sources (Node.js + npm) :

```bash
npm install
npm start
npm test
npm run dist:win     # installeur Windows + construction portable, lorsque l'environnement le permet
```

## Documentation

- [Journal des modifications](CHANGELOG.md)
- [Fichier de licence](LICENSE)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce projet est placé sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour les détails.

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

