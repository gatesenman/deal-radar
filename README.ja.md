# Deal Radar（全網優待レーダー）— ユーザーガイド · v2.21.1

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI およびソフトウェアベンダーの優待を追跡するデスクトップアプリ

**最新リリース:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

AI およびソフトベンダーのオファーを**リアルタイムで監視する** Windows デスクトップアプリです — ChatGPT、Claude、Gemini、Cursor、DeepSeek など：無料試用、学生向けオファー、API クレジット、値下げ、新規ユーザー向け、期間限定の販促、スタートアッププログラム、公式価格ページの変更。各ベンダーには独自の公式チャネル（ブログ、価格ページ、変更履歴、ステータスページ、YouTube、GitHub リリース、コミュニティフォーラム）に加え、主要な集約源（Google/Bing News、Hacker News、Reddit、地域の技術メディア）があります。新しいオファーはデスクトップ通知や携帯へのプッシュを起こせます。実物商品の取引（Apple、Nike、…）は任意で、既定はオフです。AI ベンダーは既定でオンです。

現行版は **2.21.1** です。インストーラーとソース zip は [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1) からダウンロードできます：

- **インストーラー**：`DealRadar-Setup-2.21.1-x64.exe`（未署名。Windows は SmartScreen を示すことがあります。アップグレードではデータは残ります。）
- **ソース zip**：`DealRadar-2.21.1-source.zip`

SHA256：

## スクリーンショット

![ようこそ](screenshots/final2-16-00-welcome.png)

*ようこそ*

![優待カード、ダークテーマ](screenshots/final3-01-deals-cards-dark.png)

*優待カード、ダークテーマ*

![ベンダーとブランド](screenshots/final3-05-brands.png)

*ベンダーとブランド*

![設定](screenshots/final3-09-settings.png)

*設定*

## 機能

- **より正確な再確認**：ランディングページのソフト 404 や、より多くの「終了済み」表現。締め切りは数字の日付と「残り N 日」に対応。価格は USD 20 / month のような書き方も認識します。
- **URL からのプロトコル識別**：チャネル追加時に公式 URL を貼ると、RSS、GitHub、価格ページなどのプロトコルが自動で選ばれます。「識別」を押せば、ページ上の公式購読源も見つけられます。
- **複数経路の収集**：各ベンダーについて、公式ブログ、価格ページ、更新履歴、ステータスページ、YouTube、GitHub Releases、コミュニティフォーラムなどに加え、ニュース / Hacker News / Reddit などの集約源を使います。主流の公式または地域メディア経路のみを使い、ニッチなソースは加えません。
- **デフォルト購読**：AI ベンダーは既定でオン、その他のソフトや実物ブランドは既定でオフ。ウェルカムページまたは設定で変更できます。
- **検出と通知**：試用、割引、付与枠、学生・スタートアッププラン、期間限定キャンペーン、価格ページの変更を自動で認識します。新しい優待があればデスクトップ通知し、携帯電話へ送ることもできます。
- **中英界面**：簡体字中国語 / English。初回はシステムの言語に従い、設定でいつでも切り替えられます。各社は実際のブランドロゴを使います。
- **まだ受け取れるか**：優待の状態は進行中 / まもなく締切 / 期限切れ / 不明。ランディングページを再確認でき、リストで期限切れを隠せます。
- **自分に適用**：個人プロフィール（地域、学生、新規/既存ユーザー、支払い方法）と「自分に適用されるものだけ表示」フィルター。再起動後も残ります。
- **ベンダー速査と受け取り案内**：中国語名や別名で、その会社の現在の優待と公式価格を調べられます。詳細には受け取り手順、公式リンク、クーポンコードのコピーがあります。
- **対象範囲の透明度**：ベンダーごとに、前回の確認時刻、使ったソース、失敗理由、ログインなしでは届かない経路が分かります。
- **価格ページ**：構造化されたプラン価格、人民元換算、価格履歴。金額またはプランが変わったときだけ通知し、誤報を減らします。
- **重複除去と信頼度**：MinHash による近似重複の統合、複数ソースの裏付け、出典の信頼性。同一サイトへの転載は独立した出典とはみなしません。
- **通信を抑えたポーリング**：ETag / Last-Modified キャッシュ（再起動後も有効）、適応間隔とジッターにより、同一ラウンドで要求を使い切りません。
- **プッシュ経路**：企業微信、Feishu（飛書）、DingTalk（釘釘）、Telegram、Server 酱、ntfy、汎用 Webhook。秘密情報は本機にのみ保存されます。日次 / 週次の要約、保存したビューの通知、試用期限の通知に対応します。
- **その他**：はじめのプリセット（学生 / 開発者 / 国内ユーザーなど）、共有カード（Markdown / 画像）、絞り込みと検索、カード / 表ビュー、お気に入りと CSV 書き出し、カスタムベンダーと経路。

## 動作環境

Electron · JavaScript · HTML の解析と RSS/XML（`fast-xml-parser`、`node-html-parser`）

より詳しい版の記録は [CHANGELOG.md](CHANGELOG.md)、設計説明は [DESIGN.md](DESIGN.md)、調査メモは [RESEARCH.md](RESEARCH.md) にあります。

## インストール

現行版は **2.21.1** です。インストーラーとソース zip は [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1) からダウンロードできます：

- **インストーラー**：`DealRadar-Setup-2.21.1-x64.exe`（未署名。Windows は SmartScreen を示すことがあります。アップグレードではデータは残ります。）
- **ソース zip**：`DealRadar-2.21.1-source.zip`

SHA256：

```
インストーラーとソースのチェックサムは、v2.21.1 Release の SHA256SUMS.txt を参照してください。
（ソース zip の SHA256 は Release の `.sha256` サイドカーにあります）
```

アプリはコード署名されていません。Windows SmartScreen が「Windows が PC を保護しました」と出したら、「詳細情報 → それでも実行する」をクリックしてください。

アップグレードではお気に入り、設定、カスタムベンダー、チャネルが残ります。データは自動で移行されます。

ソースから（Node.js + npm）：

```bash
npm install
npm start
npm test
npm run dist:win     # 環境が対応していれば、Windows インストーラー + ポータブル構築
```

## 関連ドキュメント

- [変更履歴](CHANGELOG.md)
- [ライセンスファイル](LICENSE)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このプロジェクトは MIT ライセンスです。詳細は [LICENSE](LICENSE) を参照してください。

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

