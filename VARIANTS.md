# VARIANTS.md — 颜色 / 风格 / 行业变体规范

- 日期：2026-12-21
- 适用：FrameTalk 原型及其衍生版本；也可作为其他 To B / To C 产品原型的变体模板。
- 模板与示例：`variants/_template/`、`variants/editorial-light/`、`variants/creator-playful/`、`variants/finance-enterprise/`
- 基线：Studio Dark（当前 `DESIGN.md` / `styles.css`）
- 目标：**让变更有明确边界**——哪些必须保持、哪些可以改、改到什么程度、用什么标准验收。

## 0. 一句话

**变体不是「换一套颜色」：颜色（color）、风格（style）、行业（industry）是三个不同层级。先冻结不变量，再按「行业 → 体验/流程/状态 → 风格 → 颜色 → 实现 → 验证」的顺序改。**

## 1. 不变量（任何变体都不能改）

以下内容不是「风格选择」，而是产品/交互契约；变体只能**增加**，不能删除：

1. **核心流程**：工作台 → 内容 → 视觉 → 分镜 → 生成 → 审片 → 导出。
2. **项目/镜头状态**：`draft / generating / failed / completed`；`ready / regenerating / queued / generating / done / error`。
3. **异步四出口**：成功、失败重试、取消、离开后台。
4. **失败恢复**：保留已完成镜头；失败定位到具体镜头；可单镜头/全部重试。
5. **生成前检查**：有分镜 → 无重生成中 → 在线 → 无任务冲突 → 点数足够。
6. **不可逆动作前提示**：生成、取消、4K、删除、导出。
7. **无障碍目标**：WCAG 2.2 AA；键盘、焦点、标签、错误摘要、`progressbar`、原生 dialog、减少动效、≥44px。
8. **文案底线**：错误具体到字段/镜头/原因；不隐藏限制；不承诺「一键爆款」；不伪造成功。
9. **原型边界**：演示控制只属于原型；不接真实账号/支付/渲染/发布/持久化；不把模拟写成生产。
10. **每层一个 source of truth**：视觉=`DESIGN.md`；体验=`EXPERIENCE.md`；流程=`FLOW.md`；状态=`STATES.md`；验收=`ACCEPTANCE.md`。
11. **OpenUI/Agent 边界**：变体不能放宽组件/动作白名单；不能绕过服务端权限/计费/审核检查；不可逆动作仍由用户点击 + 服务端校验。

**允许变化**：颜色 token、字体、圆角、密度、间距、图像风格、动效（在范围内）、品牌语气、行业内容/字段/信息架构、**新增**状态与流程、**新增**验收场景。

**禁止变化**：删除核心状态/恢复路径；用视觉覆盖无障碍；用行业/风格覆盖验收；把演示控制当产品能力；用模型输出替代服务端权限/计费校验。

## 2. 三类变体

| 类型 | 改什么 | 不改什么 | 典型触发 | 必须更新的产物 |
|---|---|---|---|---|
| **Color（颜色）** | 语义/品牌/表面/状态 token | 流程、状态、文案、布局、动效 | 换品牌色、深浅色、对比度主题 | `DESIGN.md`、`tokens.css`、`A11Y.md`、截图 |
| **Style（风格）** | 配色 + 字体 + 圆角 + 密度 + 图像 + 动效 + 语气（≥4 个轴） | 核心流程/状态/验收（除非新增） | 从「制片室」到「编辑部」「创作者社区」 | `DESIGN.md`、`UI-RESEARCH.md`、`A11Y.md`、截图 |
| **Industry（行业）** | 行业画像、内容/文案、信息架构、信任/合规、数据密度、**新增**状态/流程 | 核心流程/状态；不得删除；不得降低无障碍 | 金融、医疗、教育、电商、企业服务 | `EXPERIENCE.md`、`FLOW.md`、`STATES.md`、`ACCEPTANCE.md`、`DESIGN.md`/`A11Y.md`（如变） |

**组合顺序**：

```text
Industry profile（如有）
   → EXPERIENCE / FLOW / STATES（新增状态/字段/权限）
   → Style（≥4 个轴）
   → Color（token）
   → Implementation
   → Verification
```

> 只改颜色：Color-only，可以跳过 Industry/Style；仍要做 Color 的对比度/状态/截图验证。
> 只改风格：Style-only，必须改 ≥4 个轴，否则只是 Color 变体。
> 只改行业：Industry-only，必须新增行业状态/合规，不得只换颜色和文案。

## 3. Color（颜色）变体标准

### 3.1 Token 三层

```text
Primitive（原始色）   --color-neutral-900: #0b0e12; --color-brand-500: #c8ff4d; ...
        ↓
Semantic（语义）      --bg; --panel; --text; --accent; --danger; --success; ...
        ↓
Component（组件）      --button-primary-bg: var(--accent); --input-border: var(--line-strong); ...
```

- 变体只覆盖 **Semantic / Primitive**；不要在每个组件里写死 hex/rgba。
- 组件规则只引用 component/semantic token，不直接引用原始色。
- 当前 `styles.css` 的 `:root` 已有一批语义 token（`--bg`/`--panel`/`--text` 等），但仍有大量渐变/封面/视频/阴影使用固定色值；做 Color 变体前必须先 tokenize（见 §8 的现状审计）。

### 3.2 必须满足的硬标准

| 项 | 标准 | 检查 |
|---|---|---|
| 正文对比度 | 正常文字 ≥ **4.5:1**；大号文字 ≥ **3:1** | axe + 人工 |
| 非文字/UI 对比度 | 控件边界、焦点、图标、进度 ≥ **3:1** | 人工/axe |
| 状态色 | success/error/warning/info 必须有独立语义；不能用品牌色替代 error | 组件/状态检查 |
| 颜色不是唯一编码 | 状态/错误/选中/禁用必须配文字或图标 | 灰度截图 + axe |
| 主色数量 | 每屏 1 个主品牌色 + 1 个辅助强调；状态色另计 | 视觉审查 |
| 表面层级 | `bg / bg-2 / panel / panel-2 / panel-3 / inset` 3–4 层；相邻层用 3–6% 亮度差 + 边框 | 视觉审查 |
| 渐变 | 只用于封面/视频占位/媒体装饰；不用于语义背景；2–3 stops；文字必须可读 | 人工 |
| 焦点/选中/禁用 | 与背景/主色都可区分；焦点可见 | 键盘检查 |
| 深浅主题 | 每个主题独立检查；不假设「深色改浅色只是反色」 | axe + 截图 |
| 品牌色不合格时 | 用品牌色做填充 + 保证其上文字对比；或品牌色只做边框/图标；禁止降低对比度 | 人工 |
| 色盲/灰度 | 状态、图表、按钮不能只靠 hue 区分 | 灰度/CVD 模拟 |
| 暗色/亮色背景图 | 图片/渐变上的文字必须检查；必要时加 scrim | 人工 |

### 3.3 品牌色映射

- 品牌色有两条路：
  1. **主色**：品牌色作为 primary 填充，文字用深色/白色中通过对比度的那一个；按钮 hover/pressed 做明度变化（不要新增 hue）。
  2. **强调色**：品牌色只用于图标、选中态、边框、图表；主按钮用中性色。适合品牌色本身对比度不稳定的情况。
- 不要把品牌色同时用作 error/success/warning；语义色保持独立。
- 不要用品牌色覆盖 `--accent` 的可访问版本；如果品牌色太浅，用 `--accent` 的深色/描边变体，而不是降低按钮文字对比度。

### 3.4 颜色变体模板

- 模板：`variants/_template/tokens.css`
- 示例：`variants/editorial-light/`（浅色 + 编辑部风格；仅 spec）
- 切换方式（实现时）：`<html data-theme="editorial-light">` + 覆盖文件；**当前原型尚未接入主题切换**。
- 示例 token（编辑部浅色）见模板；它是示意，采用前必须跑 axe/对比度。
- 注意：封面/视频渐变、阴影、`backdrop-filter`、hover 的 rgba 在浅色主题下需要单独覆盖，否则会出现「浅底但深色渐变」的割裂。

## 4. Style（风格）变体标准

### 4.1 七个轴

| 轴 | 取值 | 允许范围/约束 |
|---|---|---|
| **Density** | compact / standard / airy | 间距 0.75–1.25×；触控目标仍 ≥44px；元信息不小于 10px |
| **Geometry** | sharp / soft / pill | 圆角家族选一套（4–8 / 12–16 / 999）；不要混用超过 2 种半径语言 |
| **Typography** | grotesk / editorial / mono | 最多 2 个主字体 + 1 个 mono；正文 14–16px；h1 24–46px；行高 ≥1.45 |
| **Color temperature** | neutral / warm / cool | 可改表面/品牌色；语义色独立；对比度标准不变 |
| **Imagery** | photo / illustration / 3D / abstract | 必须有 alt/替代；不模仿真实品牌资产；图片需性能预算 |
| **Motion** | minimal / functional / expressive | 100–300ms；无 hover 位移；无无限装饰；无自动播放；减少动效必须保留 |
| **Tone** | formal / neutral / playful | 文案可调，但错误必须具体；不夸大、不甩锅、不隐藏限制 |

**Style 与 Color 的边界**：一个变体至少改变 **4 个轴**，才算 Style；只改 1–3 个轴（尤其只改颜色）按 Color 处理。

### 4.2 Style 变体的硬约束

- 不能改变核心流程/状态/验收；只能**新增**。 
- 不能降低可访问性：对比度、焦点、键盘、标签、减少动效、触控目标。
- 不能引入自动播放、闪烁、无限循环装饰、hover 位移/缩放、滚动视差。
- 字体必须有 CJK fallback；不允许中文正文小于 12px；不把英文全大写用于中文段落。
- 布局：页面最大宽度 1024–1440px；侧边栏 200–280px；断点 980/760/520（可微调但必须测试）；移动底部导航保留安全区。
- 图像：不得使用真实品牌 logo/人物/受版权保护的素材；必须可替换、有 alt/文字替代。
- 语气：playful 也要保留错误具体、操作可恢复；不能把安全/权限提示做成玩笑。
- Style 变体必须更新 `DESIGN.md`、`UI-RESEARCH.md`（方向/取舍）、截图；若动效/排版变化，更新 `A11Y.md`。

### 4.3 三个参考方向

| 方向 | 密度 | 几何 | 字体 | 图像 | 动效 | 语气 | 适用 |
|---|---|---|---|---|---|---|---|
| **Studio Dark（基线）** | standard | soft | grotesk + mono | 抽象光/产品占位 | functional | neutral | 内容创作、夜间工作台 |
| **Editorial Light** | airy | soft/sharp | editorial + serif display | 纸张/摄影 | minimal | formal | 品牌团队、内容出版 |
| **Creator Playful** | compact | pill | grotesk/rounded | 插画/3D | expressive | playful | 个人创作者、社区 |

> 示例 manifest 见 `variants/editorial-light/`、`variants/creator-playful/`；它们是**规格**，不是已上线主题。

## 5. Industry（行业）变体标准

### 5.1 先写行业画像（Industry Profile）

每个行业变体必须先填以下字段，未填不得进入实现：

| 字段 | 说明 | 例子 |
|---|---|---|
| 受众/角色 | 谁在用、是否专业用户 | 内容运营 / 医生 / 理财顾问 |
| 任务频率 | 每天/每周/一次性 | 每日高频 vs 一次性 |
| 风险/信任 | 出错成本、合规、信任门槛 | 高（医疗/金融）vs 中（电商） |
| 数据密度 | 表格/表单/媒体为主 | 高密度表格 vs 媒体主屏 |
| 内容类型 | 文本/图片/视频/数据 | 视频、报表、病历、课程 |
| 平台 | 桌面/移动/嵌入 | 桌面工作台 / 移动端 |
| 合规 | 法律/行业/平台规则 | 医疗隐私、金融审计、广告法、AI 标识 |
| 品牌/语气 | 正式/中性/活泼 | 金融=克制；教育=友好但不幼稚 |
| 图像 | 摄影/插画/3D/抽象 | 医疗=真实但克制 |
| 动效 | minimal/functional/expressive | 金融=minimal；创作=functional |
| 关键指标 | 成功定义 | 任务完成率、时间、错误率、审批时长 |
| 新增状态 | 行业必须新增的 state | 审批、审计、同意、年龄门、库存、会话过期 |

### 5.2 行业不是「换个颜色」

行业变体通常要改：

- **内容与文案**：术语、字段、合规提示、信任信号、空状态、错误解释。
- **信息架构/流程**：审批、审核、多角色、数据保留、导出/审计。
- **状态**：在现有 state 上**新增**（不得删除）。
- **数据/隐私**：敏感字段、权限、脱敏、删除/保留；原型中不得放真实 PII/PHI。
- **验收**：新增行业场景（审批、同意、审计、权限拒绝、库存、年龄门等）。
- **合法性与领域专家**：必须做法律/合规审查；不得用通用设计规范替代法规。

### 5.3 行业参考矩阵（示例，不是刻板印象）

| 行业 | 必须新增/注意的状态 | 合规/信任要点 | 视觉/交互倾向 |
|---|---|---|---|
| **内容创作/营销（基线）** | AI 标识、版权/授权、失败重试、点数 | 平台规则、AI 标识、版权 | 媒体优先、快速迭代、Studio Dark |
| **电商** | 库存不足、价格变化、促销、退货/退款、地址校验 | 广告法/价格标示、支付安全、退换货 | 图像优先、强 CTA、信任/评价；可高对比/浅色 |
| **金融/企业** | 审批、审计日志、权限拒绝、会话过期、MFA、数据保留 | 审计、隐私、反欺诈、监管 | 高密度表格、克制动效、中性/蓝色、明确权限 |
| **医疗/健康** | 知情同意、患者/敏感数据、医生审核、紧急信息、年龄 | 医疗隐私、医疗声明、无障碍、留痕 | 平静、高对比、真实摄影；不做游戏化 |
| **教育** | 年龄门、家长同意、学习进度、低带宽、教师审核 | 未成年人数据、广告限制、无障碍 | 友好、进度清晰、可读性优先；避免过度游戏化 |

**行业变体的硬约束**

- 不得删除核心状态/恢复路径；只能新增；新增状态必须更新 `FLOW/STATES/ACCEPTANCE`。
- 不得用颜色/图像暗示行业而不改信息架构/合规（例如「 healthcare = 蓝色」不够）。
- 不得复制竞品界面/品牌资产；不要用刻板印象替代用户研究。
- 不得把真实患者/客户/员工数据放进原型或 prompt；用合成/脱敏数据。
- 行业合规模糊时，先停在 G2/G3，找法务/领域专家；不要用设计规范替代法律意见。
- 行业变体必须新增验收场景；原有验收必须保留并通过。

## 6. Variant Manifest 与目录

### 6.1 目录

```text
variants/
  _template/
    variant.json
    tokens.css
    CHECKLIST.md
  editorial-light/
    variant.json
  creator-playful/
    variant.json
  finance-enterprise/
    variant.json
```

- 基线是当前 `DESIGN/EXPERIENCE/FLOW/STATES/A11Y/ACCEPTANCE`。
- 变体不复制整套文档；只写差异（tokens、新增状态、验收新增项）。基线文档继续作为 source of truth，变体通过 manifest 引用。
- `variants/_template/` 是起点；`editorial-light`/`creator-playful`/`finance-enterprise` 是示例 spec，未实现。
- 变体实现时：新增 `tokens.css`（覆盖 semantic/primitive）与一个 `data-theme`/`data-style` 选择器；不复制/改写整个 `styles.css`。
- 需要保留基线版本号/日期；`basedOn` 填基线版本或提交。

### 6.2 `variant.json` 必填字段

| 字段 | 含义 |
|---|---|
| `id` | kebab-case 唯一 ID |
| `type` | `color` / `style` / `industry` / 组合 |
| `basedOn` | 基线（例如 `studio-dark`） |
| `industry` | 适用行业；非行业变体填 `general` |
| `status` | `spec` / `draft` / `review` / `ready` |
| `date` / `owner` | 日期、负责人 |
| `intent` | 一句话目标 |
| `styleAxes` | 密度/几何/字体/图像/动效/语气（如适用） |
| `addedStates` / `removedStates` | 新增/删除状态；**`removedStates` 必须为空** |
| `compliance` | 行业/法律/平台约束 |
| `acceptance` | 新增验收场景 + 基线场景引用 |
| `checks` | axe/contrast/tests/键盘/移动/截图 |
| `screenshots` | 证据文件 |
| `notes` | 已知缺口/未实现 |

### 6.3 示例

- `variants/editorial-light/variant.json`：Color + Style；纸张/浅色；改变 6 个轴；无新增状态。
- `variants/creator-playful/variant.json`：Style；创作者社区；更活泼；无新增状态。
- `variants/finance-enterprise/variant.json`：Industry + Style + Color；新增 approval/audit/permission/session 状态；合规审查。

## 7. 变体流程（7 步）

1. **V0 分类**：Color / Style / Industry / 组合；复制 `_template`；填 `variant.json`。
2. **V1 行业画像（如适用）**：填 §5.1；列出新增状态/字段/合规；找法务/领域专家。
3. **V2 体验/流程/状态（如适用）**：更新 `EXPERIENCE/FLOW/STATES`；只能新增，不删除；更新 `ACCEPTANCE` 新增场景。
4. **V3 风格（如适用）**：明确 ≥4 个轴；更新 `DESIGN`/`UI-RESEARCH`；确认动效/排版/布局范围。
5. **V4 颜色**：定义/覆盖 semantic token；品牌色映射；检查对比度/状态/深浅主题；确认封面/视频/阴影。
6. **V5 实现**：只在 `tokens.css`/`data-theme`/`data-style` 覆盖；不复制行为；不写死 hex/rgba；不改核心状态机。
7. **V6 验证**：axe/对比度/键盘/焦点/减少动效/390/1440/验收/截图；更新 `A11Y` 与 `PLAN-VERIFICATION`；通过后 status 才能为 `ready`。

**基线文档必须更新**：`DESIGN`（如视觉/风格）、`EXPERIENCE/FLOW/STATES`（如行业/新增状态）、`A11Y`（如对比/动效/焦点）、`ACCEPTANCE`（如新增场景）、`UI-RESEARCH`（如风格方向）、`README`（变体入口/差异）、`PLAN-VERIFICATION`（证据）。

## 8. 验收清单与停止线

### 8.1 变体验收清单

- [ ] 已分类；`variant.json` 完整；`removedStates` 为空。
- [ ] 不变式仍成立；核心流程/状态未删除。
- [ ] 颜色：正文 4.5:1 / 大字 3:1 / UI 3:1；状态色独立；不靠颜色；渐变不用于语义背景。
- [ ] 风格：≥4 个轴；字体有 CJK fallback；正文 14–16px；触控 ≥44px；动效 100–300ms；无自动播放/闪烁/无限装饰。
- [ ] 行业（如适用）：画像/合规/新增状态/新增验收；领域专家/法务确认。
- [ ] axe：0 violations（列出状态）；人工对比度；灰度/CVD。
- [ ] 键盘：Tab/Escape/焦点返回/排序按钮；无键盘陷阱。
- [ ] 减少动效；390px 与 1440px；无横向滚动。
- [ ] 截图更新；文档更新；验收场景通过。
- [ ] 真实屏幕阅读器/200%-400% 缩放/真实数据/真实权限（生产前）。

### 8.2 停止线

- 颜色对比度不通过 / axe violations > 0 → 不进入实现/不发布。
- 行业变体没有画像/合规/新增状态/新增验收 → 不进入实现。
- 删除核心状态/恢复路径 → 直接拒绝。
- 没有人工屏幕阅读器/缩放测试 → 不声称 WCAG 合规。
- 没有真实模型/计费/权限/持久化验证 → 不声称生产就绪。
- 没有更新 `DESIGN/EXPERIENCE/FLOW/STATES/A11Y/ACCEPTANCE` → 不称为「变体完成」。
- 变体放宽 OpenUI 组件/动作白名单、或绕过服务端权限/计费/审核 → 直接拒绝。
- 变体把演示控制/模拟状态写成生产能力 → 直接拒绝。

## 9. 当前原型现状（诚实审计）

- **只实现了 Studio Dark**；`VARIANTS` 里的 three examples 是 spec，不是已接入主题。
- `styles.css` 的 `:root` 已有语义 token，且全文件有约 294 处 `var(--…)` 引用；但 `:root` 之外仍有 **约 73 处 hex + 136 处 rgba（出现次数，含重复）** 硬编码，主要集中在：
  - 封面/视频渐变（`cover-*`、`v-*`）；
  - 播放器/视频占位；
  - 部分阴影/hover/覆盖层。
- 另：`app.js` 里的 `LOGO_MARK` 品牌标记硬编码了 `#C8FF4D`；品牌色变体要同时处理 logo/品牌资产，不能只改 CSS token。
- 因此：
  - **Color-only 变体**：需要先把渐变/封面/阴影/覆盖层 tokenize 或做 variant 覆盖；仅改 `--bg/--panel/--text` 会得到「浅底但深色渐变」的割裂；品牌色变体还要处理 logo。
  - **Style 变体**：圆角/间距/字体已有 token 基础；但密度/布局/图片风格还需系统化。
  - **Industry 变体**：当前只服务内容创作；需要新增行业画像、状态、字段、合规与验收。
- 结论：**当前原型是「Studio Dark + 内容创作」的单基线，不是「可切换主题的组件库」**。`VARIANTS.md` 定义的是下一步怎么改，不是已实现的能力。

## 10. 相关文件

- [DESIGN.md](DESIGN.md)（视觉源；含 token）
- [EXPERIENCE.md](EXPERIENCE.md)（体验合同）
- [FLOW.md](FLOW.md)、[STATES.md](STATES.md)（流程/状态）
- [A11Y.md](A11Y.md)
- [ACCEPTANCE.md](ACCEPTANCE.md)
- [UI-RESEARCH.md](UI-RESEARCH.md)（风格方向/参考）
- [PLUGIN-ORDER.md](PLUGIN-ORDER.md)（执行门禁）
- [variants/_template/variant.json](variants/_template/variant.json)
- [variants/_template/tokens.css](variants/_template/tokens.css)
- [variants/_template/CHECKLIST.md](variants/_template/CHECKLIST.md)
- 示例：[variants/editorial-light/variant.json](variants/editorial-light/variant.json)、[variants/creator-playful/variant.json](variants/creator-playful/variant.json)、[variants/finance-enterprise/variant.json](variants/finance-enterprise/variant.json)
