# Deal Radar(전망 혜택 레이더) — 사용자 안내 · v2.21.1

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 및 소프트웨어 공급업체 혜택을 추적하는 데스크톱 앱

**최신 릴리스:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

AI와 소프트웨어 업체의 혜택을 **실시간으로 감시하는** Windows 데스크톱 앱입니다 — ChatGPT, Claude, Gemini, Cursor, DeepSeek 등: 무료 체험, 학생 혜택, API 크레딧, 가격 인하, 신규 사용자 혜택, 기간 한정 프로모션, 스타트업 프로그램, 공식 가격 페이지의 변경. 각 업체에는 자체 공식 채널(블로그, 가격 페이지, 변경 기록, 상태 페이지, YouTube, GitHub 릴리스, 커뮤니티 포럼)과 함께 주요 집계원(Google/Bing News, Hacker News, Reddit, 지역 기술 미디어)이 있습니다. 새 혜택은 데스크톱 알림이나 휴대전화 푸시를 일으킬 수 있습니다. 실물 상품 거래(Apple, Nike, …)는 선택이며 기본적으로 꺼져 있습니다. AI 업체는 기본적으로 켜져 있습니다.

현재 버전은 **2.21.1**입니다. 설치 프로그램과 소스 zip은 [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1)에서 받으세요:

- **설치 프로그램**: `DealRadar-Setup-2.21.1-x64.exe`(서명되지 않음. Windows가 SmartScreen을 표시할 수 있습니다. 업그레이드 시 데이터는 유지됩니다.)
- **소스 zip**: `DealRadar-2.21.1-source.zip`

SHA256:

## 스크린샷

![환영합니다](screenshots/final2-16-00-welcome.png)

*환영합니다*

![혜택 카드, 어두운 테마](screenshots/final3-01-deals-cards-dark.png)

*혜택 카드, 어두운 테마*

![공급업체와 브랜드](screenshots/final3-05-brands.png)

*공급업체와 브랜드*

![설정](screenshots/final3-09-settings.png)

*설정*

## 기능

- **더 정확한 재확인**: 랜딩 페이지의 소프트 404와 더 많은 '이미 종료' 표현. 마감은 숫자 날짜와 '앞으로 N일'을 지원하고, 가격은 USD 20 / month 같은 표기도 인식합니다.
- **프로토콜 URL 인식**: 채널을 추가할 때 공식 URL을 붙여 넣으면 RSS, GitHub, 가격 페이지 등 프로토콜이 자동으로 선택됩니다. '인식'을 눌러 페이지의 공식 구독 피드를 찾을 수도 있습니다.
- **다중 경로 수집**: 공급업체마다 공식 블로그, 가격 페이지, 변경 로그, 상태 페이지, YouTube, GitHub Releases, 커뮤니티 포럼 등에 더해 뉴스 / Hacker News / Reddit 같은 수집원을 씁니다. 주류 공식 또는 지역 미디어 경로만 쓰고, 틈새 소스는 넣지 않습니다.
- **기본 구독**: AI 공급업체는 기본으로 켜지고, 다른 소프트웨어와 실물 브랜드는 기본으로 꺼집니다. 환영 페이지나 설정에서 바꿀 수 있습니다.
- **감지와 알림**: 평가판, 할인, 지급 한도, 학생 및 스타트업 플랜, 기간 한정 행사, 가격 페이지 변경을 자동으로 인식합니다. 새 혜택이 있으면 데스크톱 알림을 띄우고 휴대전화로 보낼 수도 있습니다.
- **중·영 인터페이스**: 간체 중국어 / English. 첫 실행은 시스템 언어를 따르고, 설정에서 언제든 바꿀 수 있습니다. 공급업체는 실제 브랜드 로고를 사용합니다.
- **아직 받을 수 있나**: 혜택 상태는 진행 중 / 곧 마감 / 만료 / 알 수 없음입니다. 랜딩 페이지를 다시 확인할 수 있고, 목록에서 만료된 항목을 숨길 수 있습니다.
- **나에게 해당**: 개인 프로필(지역, 학생, 신규/기존 사용자, 결제 수단)과 '나에게 해당하는 것만 보기' 필터. 다시 시작해도 유지됩니다.
- **공급업체 조회와 수령 안내**: 중국어 이름이나 별칭으로 해당 업체의 현재 혜택과 공식 가격을 찾습니다. 상세에는 수령 단계, 공식 링크, 할인 코드 복사가 있습니다.
- **적용 범위의 투명성**: 공급업체별로 마지막 확인 시각, 사용한 소스, 실패 이유, 로그인 없이는 다루지 못하는 경로를 볼 수 있습니다.
- **가격 페이지**: 구조화된 요금제 가격, 위안화 환산, 가격 이력. 금액이나 요금제가 바뀔 때만 알려 오탐을 줄입니다.
- **중복 제거와 신뢰도**: MinHash로 거의 같은 항목을 합치고, 여러 출처로 뒷받침하며, 출처 신뢰도를 봅니다. 같은 사이트의 전재는 독립 출처로 치지 않습니다.
- **트래픽을 아끼는 폴링**: ETag / Last-Modified 캐시(다시 시작한 뒤에도 유효), 적응형 간격과 지터로 한 라운드에서 요청을 다 쓰지 않습니다.
- **푸시 경로**: 기업 위챗, Feishu(페이슈), DingTalk(딩토크), Telegram, Server酱, ntfy, 일반 Webhook. 비밀 값은 이 컴퓨터에만 저장됩니다. 일간 / 주간 요약, 저장한 보기 알림, 평가판 만료 알림을 지원합니다.
- **기타**: 시작 프리셋(학생 / 개발자 / 국내 사용자 등), 공유 카드(Markdown / 이미지), 필터와 검색, 카드/표 보기, 즐겨찾기와 CSV 내보내기, 사용자 지정 공급업체와 경로.

## 요구 사항

Electron · JavaScript · HTML 구문 분석과 RSS/XML(`fast-xml-parser`, `node-html-parser`)

더 완전한 버전 기록은 [CHANGELOG.md](CHANGELOG.md), 설계 설명은 [DESIGN.md](DESIGN.md), 조사 메모는 [RESEARCH.md](RESEARCH.md)에 있습니다.

## 설치

현재 버전은 **2.21.1**입니다. 설치 프로그램과 소스 zip은 [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1)에서 받으세요:

- **설치 프로그램**: `DealRadar-Setup-2.21.1-x64.exe`(서명되지 않음. Windows가 SmartScreen을 표시할 수 있습니다. 업그레이드 시 데이터는 유지됩니다.)
- **소스 zip**: `DealRadar-2.21.1-source.zip`

SHA256:

```
설치 프로그램과 소스 검사합은 v2.21.1 Release의 SHA256SUMS.txt를 보세요.
(소스 zip SHA256은 Release의 `.sha256` 사이드카에 있습니다)
```

앱은 코드 서명되지 않았습니다. Windows SmartScreen이 "Windows가 PC를 보호했습니다"를 보여 주면 "자세한 정보 → 그래도 실행"을 클릭하세요.

업그레이드는 즐겨찾기, 설정, 사용자 지정 업체, 채널을 유지합니다. 데이터는 자동으로 이전됩니다.

소스에서(Node.js + npm):

```bash
npm install
npm start
npm test
npm run dist:win     # 환경이 지원하면 Windows 설치 프로그램 + 휴대용 빌드
```

## 관련 문서

- [변경 기록](CHANGELOG.md)
- [라이선스 파일](LICENSE)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 프로젝트는 MIT 라이선스입니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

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

