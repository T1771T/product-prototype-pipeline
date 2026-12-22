> **此仓库已合并到 [T1771T/product-prototype-pipeline](https://github.com/T1771T/product-prototype-pipeline) 的 `examples/frametalk/`，并归档保留。**  
> 组合技能见 [product-prototype-pipeline](https://github.com/T1771T/product-prototype-pipeline)；这是 AIGC 测试案例。

# FrameTalk — AIGC 视频生成平台产品原型

> 一个虚构的 AIGC 视频工作室，用来演示「产品原型 + 交互规范 + 验收」如何串成一条完整流程。  
> 核心任务：把一句话或一份脚本，变成 3 条可审改的 15–60 秒短视频草稿。

![HTML](https://img.shields.io/badge/HTML-single%20file-orange)
![No build](https://img.shields.io/badge/build-none-brightgreen)
![Tests](https://img.shields.io/badge/tests-32%20passed-brightgreen)
![axe-core](https://img.shields.io/badge/axe-20%20states%20scanned-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

![FrameTalk 工作台](screenshots/dashboard.png)

## 这是什么

FrameTalk 是一个**可点击的产品原型**，用来演示一个 AIGC 视频工具从「主题/脚本 → 视觉与声音 → 分镜 → 生成 → 审片 → 导出」的完整工作流，以及围绕它的设计、交互、无障碍和验收规范。

- 一个静态 HTML/CSS/JS 原型：无需构建、无需后端、无需登录。
- 一套可交接的文档：`DESIGN.md`、`EXPERIENCE.md`、`FLOW.md`、`STATES.md`、`A11Y.md`、`ACCEPTANCE.md`。
- 一套方法论：插件/技能的执行顺序、变体规范、OpenUI 交接、部署与技能清单。
- 一次有证据的验证：Playwright 主流程 + axe 自动扫描 + 键盘/对话框检查。

**它不是什么：**

- 不是可上线产品：没有真实账号、支付、渲染、上传、发布、多人协作或持久化。
- 不是真实视频播放器：画面是 CSS 渐变占位；导出按钮不会产生真实 MP4。
- 不是 OpenUI 运行时：示例先用静态 HTML 验证交互契约；OpenUI 的接入方式见 [OPENUI-HANDOFF.md](OPENUI-HANDOFF.md)。
- 不是多主题组件库：当前只实现 Studio Dark；`variants/` 是规格模板，不是已接入主题。
- 不是真实品牌复刻：FrameTalk 的视觉系统是原创示例，所有数据/人物/品牌均为虚构。

## 快速开始

```bash
git clone https://github.com/T1771T/frametalk-aigc-video-prototype.git
cd frametalk-aigc-video-prototype
open index.html          # macOS
# 或：python3 -m http.server 8000  → 打开 http://localhost:8000/
```

- 桌面端：1440×900 为设计基准。
- 移动端：390×844 已验证；底部导航 + 单列布局。
- 推荐浏览器：Chrome / Edge / Safari 最新版。
- 左下角「演示控制」可以模拟失败、点数不足、离线、空状态和减少动效。
- 所有项目、账号、点数、数据均为虚构示例。
- 运行时**不加载外部字体、图片、CDN 或脚本**；不需要 Node/Python。

## 安装

**看原型：0 安装。** 只需要浏览器；或者任意静态托管。

**跑验证（可选）：**

```bash
python3 -m pip install -r requirements-dev.txt
# 默认使用本机 Google Chrome；如用 Playwright 自带 Chromium：
# python3 -m playwright install chromium
# BROWSER_CHANNEL=chromium python3 tests/verify.py

# 可选：可访问性扫描
npm install axe-core@4.10.3
AXE_PATH=node_modules/axe-core/axe.min.js python3 tests/verify.py
```

- 默认结果：**32 passed / 0 failed**；axe 未安装时会跳过扫描。
- 需要 Python 3.10+、Playwright、Chrome；`tests/verify.py` 不需要任何 Agent Skill。

**继续用 Agent 生产/修改（可选）：** 需要按需安装外部技能，不是全装；把本目录当作产物，技能当作生产工具。详见 [DEPLOYMENT.md](DEPLOYMENT.md) 和 [PLUGIN-ORDER.md](PLUGIN-ORDER.md)。

- 只读文档/手动改：0 技能。
- 做颜色/风格变体：`awesome-design-md` 数据 + `ui-ux-pro-max` + `web-design-guidelines`，可加 emil。
- 做行业变体：BMAD（EXPERIENCE）+ OpenSpec/spec-kit（流程/验收）+ `ui-ux-pro-max` + `web-design-guidelines`，并补合规/领域专家。
- 真正跑 OpenUI：OpenUI 框架/包 + 模型端点 + 官方 OpenUI skill。
- 公开仓库共 10 个；SKILL.md 形式 7 个；详细清单/安装示例见 [DEPLOYMENT.md](DEPLOYMENT.md)。

## 如何使用

完整演示路径：

1. **工作台**：打开 `index.html`。看本周额度、剩余点数、最近项目；点击「演示控制」→ 勾选「隐藏示例项目」→ 看空状态；取消勾选恢复。
2. **开始创建**：点「新建视频」；直接点「下一步：视觉与声音」→ 看错误摘要和焦点；点一个主题建议，再下一步。
3. **视觉与声音**：切换风格、开关旁白/字幕；看「预计消耗」；点「生成分镜」；看骨架屏 → 3 个镜头。
4. **分镜**：编辑镜头 1 的画面描述并保存；上移/下移镜头 2；重新生成镜头 1；删除一个镜头看汇总变化；全部删掉看空状态，再点「生成分镜」。
5. **生成**：点「生成视频」。过程中可以切到工作台，侧边栏会出现「生成中 · X% · 查看进度」；约 4.6 秒后收到完成通知。也可以在演示控制里勾选「模拟生成失败（镜头 2）」，再点「重试镜头 2」看恢复。
6. **审片**：播放/暂停、拖进度条、关字幕；看文字脚本；点「通过并导出」→ 选 4K 看 Pro 限制 → 选 1080p 导出；再点「反馈这条视频」。
7. **项目**：回到项目列表，搜索、按状态筛选，制造「没有找到匹配的项目」；清空筛选。
8. **演示控制**：依次试「模拟生成失败」「模拟分镜生成失败」「模拟点数不足」「模拟离线」「隐藏示例项目」「减少动效」；最后「重置演示」。
9. **移动端**：缩窄到 390px；看底部导航、堆叠布局和固定底部导航。

## 中间包含哪些内容

| 文件 | 作用 |
|---|---|
| [index.html](index.html) | 可点击原型入口 |
| [styles.css](styles.css) | 原创设计系统与响应式样式 |
| [app.js](app.js) | 状态机、生成模拟、播放器、演示控制 |
| [DESIGN.md](DESIGN.md) | 视觉语言、色彩、字体、组件、动效、响应式 |
| [EXPERIENCE.md](EXPERIENCE.md) | 体验合同：目标、原则、流程摘要、边界状态、无障碍、验收移交 |
| [FLOW.md](FLOW.md) | 主流程、分支、异常、状态模型、权限与中断 |
| [STATES.md](STATES.md) | 每个页面的默认/加载/空/错误/部分/离线状态与文案 |
| [A11Y.md](A11Y.md) | WCAG 2.2 AA 检查、键盘、焦点、动态内容、媒体、动效、测试记录 |
| [ACCEPTANCE.md](ACCEPTANCE.md) | 验收场景（Given/When/Then）、需求、可度量成功标准、范围外 |
| [UI-RESEARCH.md](UI-RESEARCH.md) | 交互调研、参考产品、取舍、三个视觉方向、动效复盘 |
| [OPENUI-HANDOFF.md](OPENUI-HANDOFF.md) | 组件契约、状态/动作、如何交给 OpenUI |
| [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md) | 实施计划、验证命令与证据、未完成/待验证 |
| [PLUGIN-ORDER.md](PLUGIN-ORDER.md) | 插件/技能的执行顺序、功能关系、规范与约束 |
| [VARIANTS.md](VARIANTS.md) | 颜色/风格/行业变体标准、流程、清单与停止线 |
| [variants/](variants/) | 变体模板与示例（editorial-light / creator-playful / finance-enterprise） |
| [DEPLOYMENT.md](DEPLOYMENT.md) | 公开技能清单、10 个来源、安装必要性与跨环境部署模式 |
| [screenshots/](screenshots/) | 桌面/移动端与关键状态截图 |
| [tests/verify.py](tests/verify.py) | 可选的 Playwright 验证脚本（主流程 + axe） |
| [tests/verify-output.txt](tests/verify-output.txt) | 验证输出（32 passed / 0 failed） |
| [requirements-dev.txt](requirements-dev.txt) | 验证脚本的可选 Python 依赖 |
| [favicon.svg](favicon.svg) | 原型页面的站点图标 |
| [CONTRIBUTING.md](CONTRIBUTING.md) / [SECURITY.md](SECURITY.md) | 贡献规则 / 安全问题报告 |
| [CHANGELOG.md](CHANGELOG.md) / [LICENSE](LICENSE) | 版本记录 / MIT 许可 |

## 技能与流程

本示例使用 3 个备选 + 5 个主选，共 8 类公开来源（10 个公开仓库）：

**备选（按 2026-12-21 星标）**

| 备选技能 | 星标 | 角色 | 产物 |
|---|---:|---|---|
| [obra/superpowers](https://github.com/obra/superpowers) | 341.3k | 计划与验证纪律（writing-plans / verification-before-completion） | [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md) |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 67.0k | UI 调研、原型方向、交互细节、动效复盘 | [UI-RESEARCH.md](UI-RESEARCH.md) |
| [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 57.1k | 体验合同（EXPERIENCE.md 思路；视觉源仍用 awesome-design-md） | [EXPERIENCE.md](EXPERIENCE.md) |

**主选（5 类）**

- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) → 视觉规范 / DESIGN.md
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) → UX 规则/状态/无障碍
- [spec-kit](https://github.com/github/spec-kit) / [OpenSpec](https://github.com/Fission-AI/OpenSpec) → 流程/验收
- [OpenUI](https://github.com/thesysdev/openui) → 生成式 UI / 交接
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills) → 审查

**融合方式：**

```text
superpowers → 计划 / 验证（横切）
awesome-design-md → DESIGN.md（视觉）
emil ui-research → UI-RESEARCH.md（调研/原型/动效）
ui-ux-pro-max → STATES.md / A11Y.md（规则/状态/无障碍）
BMAD → EXPERIENCE.md（体验合同）
spec-kit / OpenSpec → FLOW.md / ACCEPTANCE.md（流程/验收）
OpenUI → OPENUI-HANDOFF.md（组件契约）
web-design-guidelines + axe → 验收证据
```

> 技能是外部生产工具，**不是本原型的运行时依赖**；本仓库不包含技能代码。安装/部署细节见 [DEPLOYMENT.md](DEPLOYMENT.md)，执行门禁见 [PLUGIN-ORDER.md](PLUGIN-ORDER.md)。

## 变体：颜色 / 风格 / 行业

- 当前只实现 **Studio Dark**；`variants/` 里的是规格模板，不是已接入主题。
- 规则：先冻结不变量（流程/状态/恢复/无障碍/验收），再按「行业 → 体验/流程/状态 → 风格 → 颜色 → 实现 → 验证」调整。
- 颜色：只覆盖 semantic token；正文 4.5:1 / 大字 3:1 / UI 3:1；状态色独立、不靠颜色；深色/浅色分别检查。
- 风格：7 个轴（密度/几何/字体/温度/图像/动效/语气），至少改 4 个轴；否则只是颜色变体。
- 行业：先写行业画像；新增状态/合规/验收；不得删除核心状态；不得放真实 PII/PHI；需法务/领域专家。
- 详见 [VARIANTS.md](VARIANTS.md)，模板在 `variants/_template/`，示例：`editorial-light`、`creator-playful`、`finance-enterprise`。

## 验证

- `node --check app.js`：通过。
- Playwright 主流程：新建 → 校验 → 分镜 → 生成 → 审片 → 导出，全部通过；0 个 console/page error。
- 额外场景：分镜失败/重试、生成失败/重试、后台生成、取消、离线、点数不足、空状态、搜索/筛选、反馈、演示控制、重置均已验证（细节见 [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md)）。
- axe-core（WCAG 2.0/2.1/2.2 A/AA 标签）：本次评估累计 20 个页面/状态，**0 violations**；`tests/verify.py` 覆盖其中 10 个；仍有少量 `incomplete`（主要是渐变背景上的对比度无法自动判定），需要人工复核。
- 键盘：验证了对话框 Escape 关闭、焦点返回触发按钮、Tab 顺序；未做真实屏幕阅读器人工测试。

## 部署到 GitHub Pages

仓库根目录有 `index.html`，可以直接作为静态站点。私有仓库的 Pages 取决于你的 GitHub 计划；如不可用，先将仓库改为 public 或跳过此节（原型仍可通过 clone 使用）。

1. 推送到 GitHub。
2. 打开仓库 **Settings → Pages**。
3. **Build and deployment → Deploy from a branch**，选择 `main` / `(root)`。
4. 访问 `https://T1771T.github.io/frametalk-aigc-video-prototype/`。

仓库包含 `.nojekyll`，避免 GitHub Pages 的 Jekyll 处理忽略 `_template` 等目录；无需构建。`README.md` 只是文档，`index.html` 是站点首页。

## 原型边界

| 已实现（原型级） | 模拟 / 占位 | 未实现（生产范围） |
|---|---|---|
| 工作台、项目列表、搜索/筛选 | 视频画面（CSS 渐变） | 真实视频渲染 |
| 四步向导、校验、错误摘要 | 生成耗时（4.6 秒） | 真实模型调用 |
| 分镜编辑、排序、单镜头重试、删除 | 点数扣减（仅展示） | 支付/套餐 |
| 生成进度、失败、重试、取消、后台任务 | 导出文件 | 真实编码/下载 |
| 审片播放器（占位）、字幕、文字脚本 | 保存/通知 | 账号、多人协作、发布、持久化 |
| 4K 权限提示、AI 标识、字幕文件选项 | 4K 权限 | 真实权限系统 |
| 反馈、帮助、演示控制、减少动效 | 离线 | 真实网络与内容审核 |

> 所有数据、品牌名、人物名与指标都是虚构的；视觉系统为原创，不复制任何外部品牌资产。技能/工具为外部项目，未随仓库分发。

## 贡献 / 安全 / 许可

- 贡献规则见 [CONTRIBUTING.md](CONTRIBUTING.md)；安全问题见 [SECURITY.md](SECURITY.md)。
- License: **MIT** — 见 [LICENSE](LICENSE)。
- 外部技能/工具保留各自许可证；本仓库只包含本示例的产物和模板。
- 变更记录见 [CHANGELOG.md](CHANGELOG.md)。

## 致谢

本示例的方法来自公开的 Agent Skills / 开源项目：[superpowers](https://github.com/obra/superpowers)、[emilkowalski/skills](https://github.com/emilkowalski/skills)、[BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)、[awesome-design-md](https://github.com/VoltAgent/awesome-design-md)、[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)、[spec-kit](https://github.com/github/spec-kit)、[OpenSpec](https://github.com/Fission-AI/OpenSpec)、[OpenUI](https://github.com/thesysdev/openui)、[web-design-guidelines](https://github.com/vercel-labs/agent-skills)。感谢这些项目的作者与社区。
