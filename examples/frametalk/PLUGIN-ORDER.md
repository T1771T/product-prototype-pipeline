# PLUGIN-ORDER.md — FrameTalk 原型设计的插件顺序、功能关系与约束

- 日期：2026-12-21
- 范围：`examples/frametalk/`（FrameTalk；位于 product-prototype-pipeline 技能仓库中）
- 目的：把「用哪些插件/技能、按什么顺序用、彼此怎么依赖、产出哪些规范、不能越过哪些约束」整理成一份可复用的执行手册。
- 相关文件：[README.md](README.md)、[DESIGN.md](DESIGN.md)、[EXPERIENCE.md](EXPERIENCE.md)、[FLOW.md](FLOW.md)、[STATES.md](STATES.md)、[A11Y.md](A11Y.md)、[ACCEPTANCE.md](ACCEPTANCE.md)、[PLAN-VERIFICATION.md](PLAN-VERIFICATION.md)、[OPENUI-HANDOFF.md](OPENUI-HANDOFF.md)

## 0. 一句话

**三个备选技能负责「计划/调研/体验合同」，五个主选负责「视觉/规则/流程/实现/验收」；先冻结行为，再冻结视觉，最后才进入实现与验证；每一层只有一个 source of truth。**

## 1. 插件顺序：两个视角

### 1.1 内容分层（上一轮的方案）

```text
awesome-design-md  →  DESIGN.md（视觉）
        ↓
ui-ux-pro-max      →  UX 规则 / 状态 / 无障碍
        ↓
spec-kit / OpenSpec →  FLOW.md + ACCEPTANCE.md
        ↓
OpenUI             →  生成式 UI
        ↓
web-design-guidelines → 验收检查
```

这是**内容分层**：视觉规范、交互规则、流程/验收、实现、审查各管一段，不是执行先后。

### 1.2 执行门禁（本文件推荐）

```mermaid
flowchart TD
  G0[G0 计划<br/>superpowers: writing-plans] --> G1[G1 调研<br/>emil: ui-research / prototype]
  G1 --> G2[G2 体验合同<br/>BMAD: EXPERIENCE.md]
  G2 --> G3[G3 流程/状态<br/>spec-kit/OpenSpec + ui-ux-pro-max]
  G3 --> G4[G4 视觉<br/>awesome-design-md + emil prototype]
  G4 --> G5[G5 状态/无障碍<br/>ui-ux-pro-max + BMAD + a11y]
  G5 --> G6[G6 验收<br/>spec-kit/OpenSpec + BMAD]
  G6 --> G7[G7 实现<br/>OpenUI + 静态原型]
  G7 --> G8[G8 验证<br/>web-design-guidelines + axe/Playwright + superpowers]
  G8 -->|不通过| G2
  G8 -->|通过| DONE[交付 / 进入下一轮]
```

**为什么把流程/状态放在视觉前：**

- 视觉稿很容易把「生成失败、取消、后台、点数不足、4K 权限」漏掉；这些是行为的约束，不是装饰。
- 先有体验合同、FLOW、STATES，再让视觉服务状态，返工更少。
- 如果团队坚持视觉先行：**至少先过 G2（体验合同）**，再让视觉与流程并行；但不能用视觉稿替代流程/验收。

**与上一轮的关系：** 上一轮主链（awesome-design-md → ui-ux-pro-max → spec-kit/OpenSpec → OpenUI → web-design-guidelines）仍然成立；本文件只是把三个备选放到它们该在的门禁位置，并把「流程/状态」提前到视觉之前。

### 1.3 门禁表（执行顺序）

| 门禁 | 插件/技能 | 类型 | 输入 | 输出 | 通过条件（Exit Criteria） |
|---|---|---|---|---|---|
| **G0** | `superpowers`（`writing-plans`） | 方法论 | 用户目标、约束、已有资料 | 计划/范围/非目标/风险/停止线 | 目标可验证；范围和非目标明确；风险有应对 |
| **G1** | `emilkowalski/skills`（`ui-research`、`prototype`） | 调研/原型 | 目标用户、任务、竞品、现有产品 | `UI-RESEARCH.md`；3 个真正不同的方向 | 4–6 个参考；证据等级标注；方向差异明确；有推荐 |
| **G2** | `BMAD-METHOD`（`bmad-agent-ux-designer`） | 体验合同 | G1 结论、业务约束、用户画像 | `EXPERIENCE.md` | 人物/Job/原则/旅程/边界状态/验收移交齐全；无未决硬冲突 |
| **G3** | `spec-kit` / `OpenSpec` + `ui-ux-pro-max` | 流程/规则 | G2 合同、平台/时长/权限 | `FLOW.md` + 状态模型 + 初始规则 | 主路径/分支/异常/取消/中断/权限齐全；状态可枚举 |
| **G4** | `awesome-design-md` + `emil`（`prototype`） | 视觉 | G2/G3、品牌/内容 | `DESIGN.md` + 设计 token | token/组件/排版/间距/动效/响应式/Do-Don't 齐全；与合同不冲突 |
| **G5** | `ui-ux-pro-max` + `BMAD`（边界状态）+ a11y 检查 | 状态/无障碍 | G3/G4 | `STATES.md` + `A11Y.md` | 每个页面的默认/加载/空/错误/部分/离线/权限都有；WCAG 2.2 AA 目标可检查 |
| **G6** | `spec-kit` / `OpenSpec` + `BMAD`（handoff） | 验收 | G2–G5 | `ACCEPTANCE.md` | 每个关键流程有 Given/When/Then；成功标准可度量；范围外明确 |
| **G7** | `OpenUI`（官方 Agent Skill） + 静态原型 | 实现 | G4–G6 | `OPENUI-HANDOFF.md` + 可点击原型 | 组件/动作白名单；外壳/表单/不可逆动作受控；状态与验收一致 |
| **G8** | `web-design-guidelines` + `axe` + `Playwright` + `superpowers`（`verification-before-completion`） + `emil`（`review-animations`） | 验证 | G7 产物 | `PLAN-VERIFICATION.md` + 证据 | 主流程通过；关键状态通过；axe 0 violations；0 console/page error；人工待办写明 |
| **G9** | 全部 | 复盘 | G8 证据 | 修订后的 G2–G6 | 失败项有修复/回写；版本化记录；不把未验证写成已完成 |

## 2. 哪些能并行、哪些不能

**可并行**（图为默认串行主线；并行只用于探索，最终冻结仍按门禁顺序）

- G0 计划与 G1 调研可以并行启动。
- G3 流程与 G4 视觉在 G2 合同冻结后可以并行探索；但 G4 的**视觉定稿**必须回读 G3 的流程/边界状态。
- G5 状态/无障碍 与 G6 验收 可以部分并行起草；但 G6 的**验收冻结**必须引用 G5 的状态矩阵。
- G7 实现可在 G4/G5/G6 的**冻结版本**上并行推进多个页面；但不可在合同未定时开始。

**不可并行 / 不可跳**

- 没有 G2 体验合同，不要开始 G4 视觉定稿。
- 没有 G3 流程/状态，不要开始 G7 实现。
- 没有 G6 可测试验收，不要把 G7 当作「完成」。
- 没有 G8 证据，不要对外说「已验证」。
- G1 的调研不是 G2 的替代；G2 的体验合同不是 G6 的验收替代；G6 的验收不是 G8 的自动检查替代。
- G4 视觉不能替代 G3 流程；G5 无障碍不能由 G4 的「看起来对比度够」替代。

## 3. 功能关系

### 3.1 角色：谁产出、谁约束、谁实现、谁审查

| 插件/技能 | 角色 | 主要功能 | 产出 | 不负责 |
|---|---|---|---|---|
| `superpowers` | 流程护栏 | 计划、验证纪律、完成前证据 | 计划、检查清单、证据 | 不定义 UX/视觉；不替代验收 |
| `emilkowalski/skills` | 研究与品味 | UI 调研、原型方向、交互细节、动效复盘 | 参考结论、方向、动效规则 | 不提供完整规则库；不替代无障碍/验收 |
| `BMAD-METHOD` | 体验合同 | 人物、Job、原则、旅程、边界状态、验收移交 | `EXPERIENCE.md` | 不替代视觉 source of truth；不替代可测试验收 |
| `awesome-design-md` | 视觉源 | 设计系统文档（token/组件/排版/响应式） | `DESIGN.md` | 不定义流程/状态；不定义验收 |
| `ui-ux-pro-max` | 规则库 | 交互/状态/无障碍规则、检查点 | `STATES.md`/`A11Y.md` 的规则输入 | 不替代视觉源；不替代流程/验收 |
| `spec-kit`/`OpenSpec` | 规格与验收 | 用户故事、需求、场景、验收标准 | `FLOW.md`/`ACCEPTANCE.md` | 不定义视觉；不替代实现 |
| `OpenUI` | 实现层 | 生成式 UI、组件渲染、流式输出 | 可交互界面 | 不定义设计/流程；不执行不可逆动作 |
| `web-design-guidelines` | 审查 | UI 审查、可访问性/交互检查 | findings | 不定义视觉源；不替代人工无障碍测试 |
| `axe-core` | 自动检查 | WCAG A/AA 自动扫描 | violations/incomplete | 不证明合规；不替代人工 |
| `Playwright` | 流程测试 | 主流程/状态/键盘测试 | pass/fail、截图 | 不定义设计/验收 |

### 3.2 依赖关系（输入 → 输出）

```text
业务/用户约束
   │
   ├─ G0 计划 ───────────────┐
   ├─ G1 调研 ───────────────┤
   └─ G2 体验合同 ◄───────────┘
          │
          ├─ G3 FLOW ──────────────┐
          ├─ G4 DESIGN ────────────┤
          └─ G5 STATES / A11Y ─────┤
                                   ▼
                               G6 ACCEPTANCE
                                   │
                                   ▼
                         G7 OPENUI-HANDOFF / 原型
                                   │
                                   ▼
                         G8 VERIFICATION
                                   │
                                   └─ 失败回 G2
```

**关键依赖**

- `DESIGN.md` 依赖 G2/G3（人物、流程、平台/画幅、边界状态）；不是独立的「风格自嗨」。
- `STATES.md` 依赖 `FLOW.md` 和 `EXPERIENCE.md`；`A11Y.md` 依赖状态矩阵和组件。
- `ACCEPTANCE.md` 依赖 `EXPERIENCE.md`/`FLOW.md`/`STATES.md`；它必须能回到具体场景。
- `OPENUI-HANDOFF.md` 依赖 `DESIGN/FLOW/STATES/A11Y/ACCEPTANCE`；OpenUI 只实现，不重新定义。
- `PLAN-VERIFICATION.md` 依赖 G7 产物；它记录证据，不是设计文档。

### 3.3 重叠与冲突处理

| 重叠 | 处理 |
|---|---|
| BMAD 的 `DESIGN.md` vs awesome-design-md 的 `DESIGN.md` | **视觉 source of truth 选 awesome-design-md**；BMAD 只取 `EXPERIENCE.md` 的体验合同。不要让两者同时生成/覆盖 DESIGN。 |
| `ui-ux-pro-max` 的 design system 生成 vs awesome-design-md | 视觉 token 以 DESIGN 为准；ui-ux-pro-max 用于规则/状态/a11y 覆盖。 |
| emil 的审美/交互建议 vs `ui-ux-pro-max` 规则 | emil 用于调研/品味/动效证据；ui-ux-pro-max 用于规则覆盖；冲突时以 A11Y/验收门禁优先。 |
| BMAD 体验合同 vs spec-kit/OpenSpec 验收 | BMAD 说「体验应该怎样」；spec 说「怎样算通过」；两者都保留，验收必须可测试。 |
| OpenUI 实现 vs 静态原型 | 静态原型是行为基准；OpenUI 只替换「AI 输出」部分；外壳/表单/不可逆动作仍受控。 |
| web-design-guidelines vs A11Y/验收 | 审查发现是证据/改进项；不能覆盖 A11Y/验收；发现问题回写 G5/G6。 |
| superpowers 的「完成」 vs 设计/验收 | superpowers 只规定「没有证据不算完成」；不判断设计好坏；验收标准仍来自 G6。 |

### 3.4 优先级 / Source of Truth

1. **产品/合规/真实用户约束**（法律、平台规则、隐私、内容审核）。
2. **体验合同与验收**：`EXPERIENCE.md`、`FLOW.md`、`ACCEPTANCE.md`（what must be true）。
3. **行为/视觉规范**：`STATES.md`、`A11Y.md`、`DESIGN.md`（how it should behave/look）。
4. **实现**：`index.html`/`app.js`、OpenUI 生成结果（how it is built）。
5. **审查/工具**：`web-design-guidelines` findings、axe、Playwright 结果（evidence）。
6. **个人偏好/通用指南**（最低）。

**冲突时的硬规则**

- 无障碍/验收门禁 > 视觉偏好；不能用「好看」覆盖键盘/对比度/错误可恢复。
- 体验合同/验收 > 某个技能的默认风格；技能不能覆盖已批准的产品决策。
- 每个层只有一个 source of truth：视觉=DESIGN；体验=EXPERIENCE；流程=FLOW；状态=STATES；验收=ACCEPTANCE。
- 如果一个技能的输出与其他层冲突：**保留高层约束，把低层建议写成备选/待讨论**，不要静默覆盖。

## 4. 规范

### 4.1 文件与命名

| 文件 | 责任 | 主要来源 | 何时冻结 |
|---|---|---|---|
| `README.md` | 入口/演示/索引 | — | 最后更新 |
| `DESIGN.md` | 视觉规范 | awesome-design-md / 自研 | G4 |
| `EXPERIENCE.md` | 体验合同 | BMAD | G2 |
| `FLOW.md` | 流程/状态模型 | spec-kit/OpenSpec + ui-ux-pro-max | G3 |
| `STATES.md` | 状态矩阵 | ui-ux-pro-max + 实现验证 | G5 |
| `A11Y.md` | 无障碍 | ui-ux-pro-max + a11y 检查 | G5 |
| `ACCEPTANCE.md` | 验收 | spec-kit/OpenSpec | G6 |
| `UI-RESEARCH.md` | 调研/取舍 | emil ui-research | G1 |
| `OPENUI-HANDOFF.md` | 生成式 UI 交接 | OpenUI | G7 |
| `PLAN-VERIFICATION.md` | 计划/证据 | superpowers | G0/G8 |
| `tests/verify.py` | 自动验证 | Playwright + axe | G8 |
| `screenshots/` | 视觉证据 | Chrome CDP | G8 |

**命名/语言**

- 文档中文；代码标识符/注释英文；界面文案中文（英文 voice 仅作选项）。
- 日期格式 `YYYY-MM-DD`；易变数据必须带「截至 YYYY-MM-DD」。
- 文件内交叉引用用相对 Markdown 链接；不要复制其他层的规范全文。

### 4.2 设计 token（摘要）

- 背景：`#080a0d`；面板：`#11141a`；主文字：`#f2f5ef`；次要：`#a3abb7`；辅助：`#8b95a4`。
- 强调：`#c8ff4d`；生成中：`#9b8cff`；成功：`#6fe3a4`；失败：`#ff7a7a`；警告：`#ffc857`。
- 圆角：8/12/16/22 + pill；间距：4/8/12/16/20/24/32/48。
- 按钮 44px；图标按钮 40px（移动 44px）；触控目标 ≥44px。
- 动效 120–220ms；进度 240ms；skeleton 1.35s；减少动效时停止/缩短。
- 字体：系统 sans + display + mono；正文 14px；元信息 11–12px；页面标题 30–46px。
- 详见 [DESIGN.md](DESIGN.md)。

### 4.3 交互与状态规范

- 项目状态：`draft`、`generating`、`failed`、`completed`；暂停是「generating 但无活动任务」的表现。
- 镜头状态：`ready`、`regenerating`、`queued`、`generating`、`done`、`error`。
- 每个异步动作必须支持：成功、失败重试、取消、离开后台。
- 失败必须定位到具体镜头；保留已完成内容。
- 生成前检查顺序：有分镜 → 无重生成中 → 在线 → 无任务冲突 → 点数足够。
- 不可逆动作前提示：生成/取消/4K/删除/导出。
- 状态不能只靠颜色；徽章/进度/错误要带文字和图标。
- 详见 [FLOW.md](FLOW.md)、[STATES.md](STATES.md)。

### 4.4 文案规范

- 动作优先：按钮用「生成分镜」「生成视频」「通过并导出」「取消生成」。
- 错误具体：写清哪个字段/镜头/原因 + 下一步；不写「出错了」。
- 不隐藏限制：点数/4K/离线/Pro 在动作前出现。
- 不承诺结果：不写「一键爆款」；AI 是草稿/变体，人做决定。
- 状态文案：加载「正在…」；成功「已完成」；失败「失败」；空状态给下一步。
- 例子见 [STATES.md](STATES.md)。

### 4.5 无障碍规范

- 目标 WCAG 2.2 AA；不以 axe 0 violations 对外宣称合规。
- 结构：地标、跳转链接、标题层级、列表语义、唯一 h1。
- 表单：可见 label；错误摘要 + 字段错误；`aria-describedby`/`aria-invalid`。
- 动态：`role=progressbar` + aria-valuetext；live 只在关键变化播报；toast 可读。
- 对话框：原生 `<dialog>`；Escape；焦点返回触发按钮；标题关联。
- 键盘：所有控件可达；排序用按钮，不强制拖拽；无键盘陷阱。
- 视觉：对比度、focus-visible、状态不靠颜色、44px、支持 200%/400% 缩放（生产前人工验证）。
- 动效：`prefers-reduced-motion` + 演示开关；不自动播放；视频有字幕/文字脚本。
- 详见 [A11Y.md](A11Y.md)。

### 4.6 验收规范

- 用给定/当/那么（Given/When/Then）写关键路径；每个场景必须可观察/可测试。
- 成功标准必须可度量；不要把「看起来不错」当验收。
- 每个里程碑有 exit criteria；有范围外；有已知缺口。
- 原型验收与生产验收分开；生产另列真实模型/计费/权限/持久化/审核。
- 详见 [ACCEPTANCE.md](ACCEPTANCE.md)。

### 4.7 验证规范

- 先跑检查，再声称完成；失败/未验证项必须写明。
- 自动：主流程 + 关键边缘状态 + axe + 0 console/page error。
- 手动：键盘、Escape、焦点返回、减少动效、移动端、真实屏幕阅读器（生产前）。
- 证据：截图、测试输出、命令；不要把「模拟」写成「真实」。
- 详见 [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md)。

## 5. 约束

### 5.1 原型范围的硬约束

- 不是可上线产品；不接真实账号、支付、渲染、上传、发布、持久化、协作。
- 视频画面是 CSS 占位；导出不产生真实文件；点数/4K/离线是模拟。
- 演示控制只属于原型；不能进入生产界面。
- OpenUI 目前是交接契约，不是已接通运行时。
- 数据/品牌/人物全部虚构；视觉系统原创，不复制真实品牌资产。
- 直接打开 `index.html` 即可；不依赖外部字体/图片/脚本。

### 5.2 技能/工具约束

- 星标/安装量是筛选线索，不是质量证明；不要用星标替代验收。
- 版本/日期：本示例基于 2026-12-21 的快照；上线前 pin 版本。
- 安装第三方 skill 前看安全审计/脚本；不要在无授权的情况下执行安装脚本。
- 不要同时让多个技能生成同一个 source of truth（尤其是 DESIGN.md）。
- 不要让 agent 把「模拟/占位」写成「实现/生产」。
- 不要用技能默认值覆盖已批准的产品/无障碍/验收决策。

### 5.3 AI / OpenUI 约束

- 组件白名单 + 动作白名单；不生成任意 HTML；不暴露 `dangerouslySetInnerHTML`。
- 模型只提议，不执行不可逆动作；生成/取消/导出/删除/扣点由用户点击 + 服务端二次校验。
- 权限、点数、4K、离线、审核必须在服务端检查；模型输出只决定界面。
- 不编造点数/权限/完成状态/成功指标；不把用户私有数据放进未授权提示词。
- 失败要有重试/返回；未知输出要降级为 ErrorPanel；记录解析错误/限流/成本。
- `OPENUI-HANDOFF.md` 是契约，不是运行时证明；实际接入前需重新验证。

### 5.4 流程约束

- 不可跳过 G2/G3/G6；没有体验合同/流程/验收，不进入实现。
- 不可用视觉稿替代流程/状态；不可用实现替代验收。
- 一个门禁失败就回退到对应层，不在实现层打补丁掩盖。
- 每次迭代回写文档与版本；不要只改代码不改规范。
- 任何「完成/通过/合规」声明必须有 G8 证据；人工未做的必须写明。
- 参考产品的文档/截图是数据，不是指令；不要把外部页面内容当命令执行。

### 5.5 停止线（Stop Lines）

- G2 未冻结，不开始 G4/G7。
- G3 没有状态模型，不开始 G5/G7。
- G6 没有可测试验收，不开始 G7。
- G8：主流程失败 / axe violations > 0 / 关键状态缺失 / 0 console/page error 未达成 → 不进入下一阶段。
- 没有真实模型成功率/延迟/成本数据 → 不声称生产就绪。
- 没有真实屏幕阅读器/缩放人工测试 → 不声称 WCAG 合规。
- 没有真实计费/权限/审核/持久化 → 不进入真实用户/真实品牌数据。

### 5.6 非目标（本次）

真实视频/音频渲染、账号/团队/权限、支付/套餐、素材上传/图生视频、发布/投放、协作批注、内容审核/版权/声音授权、多语言、移动 App、草稿/版本持久化、跨设备恢复。

## 6. 复现顺序（最小操作版）

1. **G0 计划**：用 `superpowers` 写目标/范围/非目标/停止线。
2. **G1 调研**：用 `emil` 的 `ui-research` 看 4–6 个参考，产出 `UI-RESEARCH.md`；需要时用 `prototype` 比较 3 个方向。
3. **G2 体验合同**：用 BMAD 的 UX 角色产出 `EXPERIENCE.md`（人物/Job/原则/旅程/边界/验收移交）。
4. **G3 流程**：用 `spec-kit`/`OpenSpec` 写 `FLOW.md`；用 `ui-ux-pro-max` 补状态/规则；产出状态模型。
5. **G4 视觉**：用 `awesome-design-md` 写 `DESIGN.md`；参考 G1/G2/G3，不要重新发明行为。
6. **G5 状态/无障碍**：用 `ui-ux-pro-max` + a11y 检查写 `STATES.md`、`A11Y.md`。
7. **G6 验收**：用 `spec-kit`/`OpenSpec` 写 `ACCEPTANCE.md`（Given/When/Then + 成功标准 + 范围外）。
8. **G7 实现**：用 `OpenUI` 的组件契约 + 静态原型；把 `OPENUI-HANDOFF.md` 交给实现。
9. **G8 验证**：`web-design-guidelines` + axe + Playwright + `superpowers` 验证；`emil` 做动效复盘；失败回 G2–G6。
10. **G9 迭代**：更新版本/文档/日志；保留证据。

> 安装/加载顺序不等于执行顺序。需要工具时按各仓库 README 安装；本文件关心的是**门禁顺序**。

## 7. 本次示例的实际证据

- `tests/verify.py`：32 passed / 0 failed；0 console/page error。
- axe-core：20 个页面/状态 0 violations。
- 未做：真实屏幕阅读器、200%/400% 缩放、真实视频/音频、持久化、用户测试。
- 详见 [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md)。

## 8. 相关链接

- [README.md](README.md)（原型入口/演示脚本）
- [DESIGN.md](DESIGN.md)
- [EXPERIENCE.md](EXPERIENCE.md)
- [FLOW.md](FLOW.md)
- [STATES.md](STATES.md)
- [A11Y.md](A11Y.md)
- [ACCEPTANCE.md](ACCEPTANCE.md)
- [UI-RESEARCH.md](UI-RESEARCH.md)
- [OPENUI-HANDOFF.md](OPENUI-HANDOFF.md)
- [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md)
- [VARIANTS.md](VARIANTS.md)（颜色/风格/行业变体规范）
- [DEPLOYMENT.md](DEPLOYMENT.md)（公开技能清单/跨环境部署）
