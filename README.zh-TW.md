# 全網優惠雷達（Deal Radar）

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

全網優惠雷達 Deal Radar — 監控 AI 與軟體廠商優惠

**最新發行版:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

**2.22.0** · 即時監控 ChatGPT、Claude、Gemini、Cursor、DeepSeek 等 AI / 軟體廠商優惠的 Windows 桌面應用，也可選監控實物品牌折扣。

中文 · [English](README.en.md)

當前版本是 **2.22.0**。Windows 安裝包和源碼包在 [GitHub Releases · v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)：

- Windows 安裝包：`DealRadar-Setup-2.22.0-x64.exe`（未籤名，Windows 可能提示 SmartScreen，屬預期；升級不會清空已有資料）
- 源碼包：`DealRadar-2.22.0-source.zip`

SHA256：

```
See SHA256SUMS.txt on the v2.22.0 Release for installer and source checksums.
（源碼包 SHA256 見 Release 附件 `.sha256`）
```

應用沒有數字籤名。Windows SmartScreen 可能提示「已保護你的電腦」，點「更多資訊 → 仍要運行」即可。從舊版本升級會保留本機優惠資料和設定。

也可以從源碼運行，或自行執行 `npm run dist:win` 打包。

以下爲倉庫 `screenshots/` 中已有的真實產品介面。

*歡迎頁 / Welcome screen*

*優惠卡片（深色） / Deal cards, dark theme*

*廠商與品牌 / Vendors and brands*

*設定 / Settings*

逐源實測與限制：[source-audit/README.md](source-audit/README.md)。源啓用不等於可訪問；官方資訊無優惠不代表失敗，驗證頁/空解析不計爲正常。未承諾 99% 覆蓋率。

## 介面截圖

![歡迎頁](screenshots/final2-16-00-welcome.png)

*歡迎頁*

![優惠卡片（深色）](screenshots/final3-01-deals-cards-dark.png)

*優惠卡片（深色）*

![廠商與品牌](screenshots/final3-05-brands.png)

*廠商與品牌*

![設定](screenshots/final3-09-settings.png)

*設定*

## 功能特色

- **複查更準**：落地頁軟 404 與更多「已結束」用語；截止日期支持數字日期和「還有 N 天」；價格識別 USD 20 / month 等寫法。
- **網址識別協議**：添加渠道時貼上官方網址即可自動選好 RSS、GitHub、價格頁等協議；點「識別」仍可發現頁面上的官方訂閱源。
- **多渠道採集**：每個廠商走官方部落格、價格頁、更新日誌、狀態頁、YouTube、GitHub Releases、社區論壇等，再加上新聞 / Hacker News / Reddit 等聚合源。只使用主流官方或地區媒體渠道，不加小衆源。
- **預設證件**：AI 廠商預設開啓，其它軟體和實物品牌預設關閉，可在歡迎頁或設定裏改。
- **識別與提醒**：自動識別試用、折扣、贈送額度、學生與創業計劃、限時活動、價格頁變動；發現新優惠時桌面通知，也可推到手機。
- **中英介面**：簡體中文 / English，首次按系統語言，設定裏可隨時切換；廠商使用真實品牌 logo。
- **還能不能領**：優惠狀態分爲進行中 / 即將截止 / 已過期 / 未知；可複查落地頁；列表可隱藏已過期。
- **適用於我**：個人畫像（地區、學生、新/老使用者、支付方式）+「只看適用於我」篩選，重啓後保留。
- **廠商速查與領取指南**：按中文名或別名查詢某家當前優惠和官方價格；詳情提供領取步驟、官方連結和優惠碼複製。
- **覆蓋透明度**：按廠商查看上次檢查時間、用了哪些源、失敗原因，以及免登入條件下覆蓋不到的渠道。
- **價格頁**：結構化套餐價格、人民幣換算、價格歷史；只有金額或套餐變化才提醒，減少誤報。
- **去重與可信度**：MinHash 近重複合併、多源佐證、來源可靠度；同一站點轉帖不算獨立來源。
- **省流量輪詢**：ETag / Last-Modified 快取（重啓後仍有效）、自適應間隔與抖動，避免同一輪打滿請求。
- **推送渠道**：企業微信、飛書、釘釘、Telegram、Server醬、ntfy、通用 Webhook。密鑰只存在本機。支持每日 / 每周摘要、保存的視圖提醒、試用到期提醒。
- **其它**：上手預設（學生 / 開發者 / 國內使用者等）、分享卡片（Markdown / 圖片）、篩選與搜尋、卡片/表格視圖、收藏與 CSV 匯出、自定義廠商和渠道。

## 執行環境

Electron · JavaScript · HTML 解析與 RSS/XML（`fast-xml-parser`、`node-html-parser`）

更完整的版本記錄見 [CHANGELOG.md](CHANGELOG.md)，設計說明見 [DESIGN.md](DESIGN.md)，調研筆記見 [RESEARCH.md](RESEARCH.md)。

## 安裝

源碼在倉庫根目錄。需要 Node.js 和 npm。

```bash
npm install
npm start            # Electron
npm test
npm run dist:win     # 打包 Windows 安裝包與便攜版（需要相應環境）
```

資料保存在本機使用者目錄（Windows 上爲 `%APPDATA%\全網優惠雷達\`），升級不會清空。

## 相關文件

- [更新日誌](CHANGELOG.md)
- [許可證文件](LICENSE)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/deal-radar/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

