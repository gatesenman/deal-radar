# Deal Radar (radar de ofertas em toda a rede) — Guia do utilizador · v2.21.1

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Aplicação de ambiente de trabalho que acompanha as ofertas de fornecedores de IA e software

**Última versão:** [v2.22.0](https://github.com/gatesenman/deal-radar/releases/tag/v2.22.0)

[中文说明](README.md) · English

Uma aplicação de ambiente de trabalho Windows que **monitoriza em tempo real ofertas de fornecedores de IA e de software** — ChatGPT, Claude, Gemini, Cursor, DeepSeek e outros: ensaios gratuitos, ofertas para estudantes, créditos de API, descidas de preço, ofertas para novos utilizadores, promoções por tempo limitado, programas para startups e alterações nas páginas oficiais de preços. Cada fornecedor tem os seus próprios canais oficiais (blogue, página de preços, registo de alterações, página de estado, YouTube, versões do GitHub, fóruns da comunidade), mais agregadores habituais (Google/Bing News, Hacker News, Reddit e média técnicos regionais). As ofertas novas podem disparar uma notificação de ambiente de trabalho ou um envio para o telemóvel. As ofertas de produtos físicos (Apple, Nike, …) são opcionais e estão desligadas por predefinição. Os fornecedores de IA estão ligados por predefinição.

A versão atual é **2.21.1**. Transfira o instalador e o zip de código de [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1):

- **Instalador**: `DealRadar-Setup-2.21.1-x64.exe` (não assinado; o Windows pode mostrar o SmartScreen. A atualização conserva os seus dados.)
- **Zip de código**: `DealRadar-2.21.1-source.zip`

SHA256:

## Capturas de ecrã

![Boas-vindas](screenshots/final2-16-00-welcome.png)

*Boas-vindas*

![Cartões de ofertas, tema escuro](screenshots/final3-01-deals-cards-dark.png)

*Cartões de ofertas, tema escuro*

![Fornecedores e marcas](screenshots/final3-05-brands.png)

*Fornecedores e marcas*

![Definições](screenshots/final3-09-settings.png)

*Definições*

## Funcionalidades

- **Reverificações mais precisas**: 404 suaves em páginas de destino e mais formulações de “já terminou”; os prazos aceitam datas numéricas e “faltam N dias”; os preços reconhecem formas como USD 20 / month.
- **Reconhecimento de URL para protocolos**: ao adicionar um canal, colar um URL oficial seleciona automaticamente o protocolo (RSS, GitHub, página de preços, etc.). Ainda pode clicar em “Reconhecer” para descobrir fontes oficiais de subscrição na página.
- **Recolha por vários canais**: para cada fornecedor, blogues oficiais, páginas de preços, registos de alterações, páginas de estado, YouTube, GitHub Releases, fóruns da comunidade e mais, mais agregadores como notícias / Hacker News / Reddit. Só se usam canais oficiais ou de média regionais de grande alcance; não se acrescentam fontes de nicho.
- **Subscrições predefinidas**: os fornecedores de IA estão ligados por predefinição; outro software e marcas de produtos físicos estão desligados. Pode alterar isto na página de boas-vindas ou nas definições.
- **Deteção e alertas**: reconhece automaticamente testes, descontos, quotas oferecidas, planos para estudantes e startups, campanhas por tempo limitado e alterações na página de preços. Novas ofertas podem mostrar uma notificação no ambiente de trabalho e também ser enviadas para o telemóvel.
- **Interface em chinês e inglês**: chinês simplificado / English. A primeira execução segue o idioma do sistema e pode mudar a qualquer momento nas definições. Os fornecedores usam os seus logótipos reais.
- **Ainda se pode levantar?**: o estado da oferta é em curso / termina em breve / expirada / desconhecido. As páginas de destino podem ser reverificadas, e a lista pode ocultar itens expirados.
- **Aplica-se a mim**: um perfil pessoal (região, estudante, utilizador novo ou habitual, métodos de pagamento) e um filtro “mostrar só o que se aplica a mim”, conservado após reiniciar.
- **Consulta de fornecedores e guia de levantamento**: pesquise as ofertas atuais e os preços oficiais de um fornecedor pelo nome chinês ou alias. O detalhe dá os passos de levantamento, ligações oficiais e a cópia do código promocional.
- **Transparência da cobertura**: por fornecedor, veja a hora da última verificação, que fontes foram usadas, porque algo falhou e os canais que não se podem cobrir sem iniciar sessão.
- **Página de preços**: preços de planos estruturados, conversão para yuan e histórico de preços. Só alerta quando um montante ou um plano muda, para reduzir falsos alarmes.
- **Deduplicação e fiabilidade**: fusão de quase-duplicados com MinHash, corroboração de várias fontes e fiabilidade da fonte. Uma republicação no mesmo sítio não conta como fonte independente.
- **Sondagem de baixo tráfego**: cache ETag / Last-Modified (continua válida após reiniciar), intervalos adaptativos e jitter, para que uma ronda não esgote o orçamento de pedidos.
- **Canais de envio**: WeCom, Feishu, DingTalk, Telegram, ServerChan, ntfy e um webhook genérico. Os segredos são guardados apenas neste computador. São suportados resumos diários / semanais, alertas de vistas guardadas e lembretes de fim de período de avaliação.
- **Outros**: predefinições de início (estudante / programador / utilizadores na China, etc.), cartões para partilhar (Markdown / imagem), filtros e pesquisa, vistas de cartão e de tabela, favoritos e exportação CSV, e fornecedores e canais personalizados.

## Requisitos

Electron · JavaScript · análise de HTML e RSS/XML (`fast-xml-parser`, `node-html-parser`)

Um registo de versões mais completo está em [CHANGELOG.md](CHANGELOG.md), a explicação de conceção em [DESIGN.md](DESIGN.md), as notas de investigação em [RESEARCH.md](RESEARCH.md).

## Instalação

A versão atual é **2.21.1**. Transfira o instalador e o zip de código de [GitHub Releases · v2.21.1](https://github.com/gatesenman/deal-radar/releases/tag/v2.21.1):

- **Instalador**: `DealRadar-Setup-2.21.1-x64.exe` (não assinado; o Windows pode mostrar o SmartScreen. A atualização conserva os seus dados.)
- **Zip de código**: `DealRadar-2.21.1-source.zip`

SHA256:

```
Ver SHA256SUMS.txt na versão v2.21.1 para as somas de verificação do instalador e do código.
(o SHA256 do zip de código está no sidecar `.sha256` da versão)
```

A aplicação não está assinada por código. Se o Windows SmartScreen mostrar «O Windows protegeu o seu PC», clique em «Mais informações → Executar mesmo assim».

As atualizações conservam favoritos, definições, fornecedores personalizados e canais. Os dados são migrados automaticamente.

A partir do código (Node.js + npm):

```bash
npm install
npm start
npm test
npm run dist:win     # instalador Windows + compilação portátil, quando o ambiente o suporta
```

## Documentação

- [Registo de alterações](CHANGELOG.md)
- [Ficheiro de licença](LICENSE)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este projeto é licenciado sob a licença MIT. Consulte o ficheiro [LICENSE](LICENSE) para mais pormenores.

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

