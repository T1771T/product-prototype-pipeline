# DEPLOYMENT.md — 公开技能清单与跨环境部署说明

- 日期：2026-12-21
- 结论先说：**这个目录不包含任何公开技能的代码；它只包含用这些技能/方法产出的原型、规范、模板和验证脚本。**
- **静态部署原型：0 个技能需要安装。** 复制目录、用浏览器打开（或静态托管）即可。
- **要在新环境继续用同一套技能生产：需要按需安装。** 不需要全装；按你要继续做哪一层装哪一层。

## 1. 三种计数口径（避免“到底几个”的歧义）

| 口径 | 数量 | 说明 |
|---|---:|---|
| **流程类别** | **8 类** | 3 个备选 + 5 个主选；`spec-kit/OpenSpec` 按一类算 |
| **公开仓库** | **10 个** | `spec-kit` 与 `OpenSpec` 分开、`OpenUI` 框架与官方 skill 分开 |
| **SKILL.md 形式的 Agent Skill** | **7 个** | superpowers、emil、BMAD、ui-ux-pro-max、OpenSpec、OpenUI 官方 skill、web-design-guidelines |

另外：
- `awesome-design-md` 原版是 **DESIGN.md 数据仓库**，不是 SKILL.md；社区有封装，但原版没有。
- `spec-kit` 是 **CLI/命令/模板**，不是单个 SKILL.md；它内部的 `.github/skills` 用于仓库维护，不是它的产品工作流。
- `OpenUI` 本体是 **框架**；官方 Agent Skill 在 `thesysdev/skills`。
- `axe-core`、`Playwright` 是 **测试工具**，不是技能。

## 2. 公开来源清单

| # | 来源 | 层级 | 形态 | 本示例中的用途 | 要装吗？ |
|---:|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | 备选 | Skill 框架（writing-plans / verification-before-completion 等） | 计划、完成前证据 | 只在新环境继续做计划/验证时 |
| 2 | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 备选 | Skill 集合（ui-research / prototype / review-animations 等） | 调研、原型方向、动效复盘 | 只在新环境继续做调研/原型/动效时 |
| 3 | [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 备选 | 方法与 Agent/Skill 集合（UX Designer 等） | 体验合同 `EXPERIENCE.md` | 只在新环境继续做体验合同时；整套较重 |
| 4 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 主选 | DESIGN.md 数据仓库（原版无 SKILL.md） | 设计系统参考/风格数据 | 不需要安装；复制/读取 `DESIGN.md` 即可 |
| 5 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 主选 | Skill | UX 规则/状态/无障碍检查 | 只在新环境继续用规则库时 |
| 6 | [spec-kit](https://github.com/github/spec-kit) | 主选 | CLI / 命令 / 模板 | 用户故事与验收模板 | 只在新环境继续用其 CLI/工作流时 |
| 7 | [OpenSpec](https://github.com/Fission-AI/OpenSpec) | 主选 | CLI + `openspec-*` Skills | 规格/场景/验收 | 只在新环境继续用其 CLI/技能时 |
| 8 | [OpenUI](https://github.com/thesysdev/openui) | 主选 | 生成式 UI 框架 | 实现层/交接 | 静态原型不需要；真正跑 OpenUI 时需要 |
| 9 | [thesysdev/skills](https://github.com/thesysdev/skills) | 主选 | 官方 OpenUI Agent Skill | 让 Agent 正确使用 OpenUI Lang/组件/渲染 | 只在新环境使用 OpenUI skill 时 |
| 10 | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 主选 | Skill 集合（web-design-guidelines 等） | UI/无障碍审查 | 只在新环境继续做审查时 |

> 表中「主选」按仓库拆开显示：5 个主选类别里的 `spec-kit/OpenSpec`、`OpenUI/官方 skill` 各占两行，所以主选是 7 个仓库、5 个类别；加上 3 个备选，合计 10 个仓库、8 个类别。
>
> 许可证/条款各仓库不同；代码/内容再分发前请核对各自 LICENSE。星标/安装量只是筛选线索，不代表质量。

## 3. 五种部署模式

### A. 只展示/评审原型（最常见）

- 需要：一个浏览器；或任意静态托管（Nginx/S3/Vercel Netlify/对象存储/本地文件）。
- 不需要：Node、Python、技能、OpenUI、模型 API、数据库。
- 目录可直接复制；`index.html` 引用同目录的 `styles.css`/`app.js`；无外部字体/图片/CDN。
- 如果托管在子路径：保持 `index.html`、`styles.css`、`app.js` 相对位置；`screenshots/` 与 markdown 不影响运行。
- 文件读取：`tests/verify.py` 用本地 HTTP 服务器，避免 file:// 下 axe 的 CORS 限制；原型本身可直接 file:// 打开。

### B. 跑自动验证

- 需要：Python 3.10+、Playwright Python 包、Google Chrome；`axe-core` 可选。
- 不需要：任何 Agent Skill。
- 运行：`AXE_PATH=/path/to/axe.min.js python3 tests/verify.py`。
- 结果：目前 **32 passed / 0 failed**；无 axe 时会跳过 axe 检查。
- 如果目标环境没有 Chrome：换成本机 Chromium 并修改脚本 `channel`，或安装 Chrome；这不影响原型部署。

### C. 在新环境继续用 Agent 生产/修改

- 需要：目标 Agent 支持 Agent Skills（Claude Code/Cursor/Codex/DSH 等），并按它的方式安装相应 skill。
- 不需要全装；按你继续做哪一层选（见 §4/§5）。
- 如果目标环境不支持 Skills：仍可直接读/改本目录的 Markdown、`index.html`、`styles.css`、`app.js`、`variants/`；**技能不是产物运行时的依赖**。
- 技能通常装在 Agent/profile/全局层，不是项目目录；不同平台命令不同，以下命令为示例。

### D. 真正接 OpenUI 运行时

- 需要：Node/包管理器、OpenUI 框架/组件库、模型 API key/端点；官方 OpenUI Agent Skill 可选（推荐）。
- 当前原型是静态 HTML，**没有运行 OpenUI**；`OPENUI-HANDOFF.md` 是契约，不是运行时证明。
- 安装示例：
  ```bash
  npx skills add thesysdev/skills --skill openui
  ```
- 运行 OpenUI 应用/渲染前，需按 [thesysdev/openui](https://github.com/thesysdev/openui) 的 README 安装包和配置模型；这不会影响静态原型。
- 组件/动作白名单、服务端权限/计费/审核检查仍然有效；模型不能直接执行不可逆动作。

### E. 只读规范/模板

- 需要：Markdown 阅读器/编辑器。
- 不需要任何安装；`PLUGIN-ORDER.md`、`VARIANTS.md`、`ACCEPTANCE.md`、`variants/_template/` 都是纯文件。

## 4. 按技能：安装示例与必要性

> 以下命令是**示例**；以目标平台的 skill manager 和各仓库 README 为准。不要在不信任的环境直接执行安装脚本。

| 来源 | 安装示例 | 什么时候需要 | 备注 |
|---|---|---|---|
| superpowers | `npx skills add https://github.com/obra/superpowers --skill writing-plans` | 需要计划/验证方法时 | 只装用到的 skill 即可；不要默认装整套 |
| emil | `npx skills add emilkowalski/skills` | 需要调研/原型/动效时 | 也可只装 `ui-research`/`prototype` 等 |
| BMAD | `npx skills add bmad-code-org/BMAD-METHOD/skills/method --skill '*'` 或按 README 用 `npx bmad-method install` 选择模块/平台 | 需要完整体验/UX 方法时 | 方法较重；至少需要 Node/Git/uv；可只取其 UX 方法；不要盲装 |
| awesome-design-md | 无 | 需要设计系统数据时 | 原版没有 SKILL.md；复制/读取 `DESIGN.md` 即可；社区封装另算 |
| ui-ux-pro-max | `npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` | 需要 UX 规则库时 | 单 skill；本地数据 |
| spec-kit | `uv tool install specify-cli` → `specify init` | 需要其 CLI/模板工作流时 | 不是 SKILL.md；需要 Python/uv |
| OpenSpec | `npm install -g @fission-ai/openspec@latest` → `openspec init`；或 `npx skills add https://github.com/fission-ai/openspec --skill openspec` | 需要规格/场景/验收工作流时 | Node 需较高版本（README 当前要求 22.20+）；CLI + skills 两种用法 |
| OpenUI 框架 | 按 [thesysdev/openui](https://github.com/thesysdev/openui) README 安装 | 真正跑生成式 UI 时 | 静态原型不需要 |
| OpenUI 官方 skill | `npx skills add thesysdev/skills --skill openui` | 让 Agent 正确使用 OpenUI 时 | 官方仓库；与框架分开 |
| web-design-guidelines | `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` | 需要 UI/无障碍审查时 | 单 skill；审查 findings 回写 A11Y/验收 |
| axe-core | `npm install axe-core` 或准备 `axe.min.js` | 跑自动无障碍扫描时 | 测试工具，不是技能 |
| Playwright | `pip install playwright`；准备 Chrome | 跑 `tests/verify.py` 时 | 测试工具，不是技能 |

## 5. 最小安装集合

| 目标 | 最小集合 |
|---|---|
| 只看/评审原型 | **0**（浏览器） |
| 手动改文案/颜色/布局 | **0**（编辑器；但颜色变体需先 tokenize） |
| 跑验证 | Python + Playwright + Chrome + 可选 axe-core |
| 用 Agent 做颜色/风格变体 | `awesome-design-md` 数据 + `ui-ux-pro-max` + `web-design-guidelines`（可选加 emil） |
| 用 Agent 做行业变体 | `BMAD`（EXPERIENCE）+ `OpenSpec`/`spec-kit`（流程/验收）+ `ui-ux-pro-max` + `web-design-guidelines`；合规/领域专家 |
| 完整复现本示例 | 7 个 SKILL.md 来源 + spec-kit/OpenSpec CLI + OpenUI 框架（如需运行时）+ Playwright/Chrome/axe |
| 接 OpenUI 运行时 | Node/包管理器 + OpenUI 框架/组件库 + 模型 API + 官方 OpenUI skill |

## 6. 新环境检查清单

- [ ] 复制整个 `outputs/2026-12-21-AIGC视频生成平台原型/` 目录；保持相对路径。
- [ ] 打开 `index.html`；确认无外部网络请求（字体/图片/脚本都在本地）。
- [ ] 如果只是展示：选静态托管或本地文件，不需要安装任何技能。
- [ ] 如果要跑验证：安装 Python/Playwright/Chrome；可选 `axe-core`；运行 `tests/verify.py`。
- [ ] 如果要继续用 Agent：确认目标平台支持 Agent Skills；安装 §4 里需要的 skill；pin 版本。
- [ ] 如果要跑 spec-kit/OpenSpec CLI：确认 Python/uv/Node 版本；不要把 CLI 当作运行时依赖。
- [ ] 如果要跑 OpenUI：安装框架/包、配置模型端点/API key；先用 `OPENUI-HANDOFF.md` 对齐组件/状态。
- [ ] 检查各仓库 LICENSE；不要复制未授权品牌/字体/图片；不要在原型里放真实 PII/PHI。
- [ ] 安装第三方 skill 前看安全审计/安装脚本；不要执行来路不明的脚本。
- [ ] 所有验证通过后再声明「完成」；未做人工屏幕阅读器/缩放/真实数据的，写明。

## 7. 这个目录里**没有**什么

- 没有公开技能的代码/SKILL.md/CLI；没有 `node_modules`。
- 没有 OpenUI 运行时；没有模型 API key；没有真实渲染/导出。
- 没有账号/支付/持久化/上传/发布；没有真实视频/音频。
- 没有真实品牌/人物/客户数据；没有真实 PII/PHI。
- 没有把 `variants` 示例接入主题切换；它们只是 spec。

## 8. 需要提醒的约束

- 技能是**生产工具**，不是**运行时依赖**；原型/文档可以独立部署。
- 版本：本示例基于 2026-12-21 的快照；上线前 pin 版本。
- 许可证：各仓库不同；再分发/商用前核对。
- 安全：第三方 skill 可能带脚本/外部调用；安装前审查；不要给不可信 skill 超出需要的权限。
- 技能不是质量证明：星标/安装量只是筛选线索。
- 如果目标环境不支持 Skills：直接读/改 Markdown 与静态代码；不要为了“装技能”引入不必要的复杂度。

## 9. 相关文件

- [PLUGIN-ORDER.md](PLUGIN-ORDER.md)（执行门禁/功能关系/约束）
- [VARIANTS.md](VARIANTS.md)（颜色/风格/行业变体规范）
- [README.md](README.md)（原型入口/演示脚本）
- [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md)（验证证据）
- [OPENUI-HANDOFF.md](OPENUI-HANDOFF.md)（OpenUI 交接契约）
- [tests/verify.py](tests/verify.py)（独立验证脚本）
