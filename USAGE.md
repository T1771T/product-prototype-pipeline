# 使用方式 — product-prototype-pipeline

本文件说明如何安装、触发、运行和验证这个组合技能。示例放在 `examples/frametalk/`（案例说明：`examples/frametalk.md`），不属于使用前提。

## 1. 安装

### 作为 Agent Skill 安装

仓库已公开（public）：

```bash
npx skills add https://github.com/T1771T/product-prototype-pipeline --skill product-prototype-pipeline
```

也可以把本目录复制到 Agent 的 skills 目录；目录名必须与 `SKILL.md` 的 `name` 一致：`product-prototype-pipeline`。

本工作区已复制到：

```text
.agents/skills/product-prototype-pipeline/
```

重载/新会话后生效（是否自动出现在技能列表取决于客户端）。

### 不安装也能用

本技能的核心是 `SKILL.md` + `templates/` + `references/`。可以直接把这些文件放进项目，按门禁手工执行；8 个外部技能全部是可选的。

## 2. 触发方式

直接在 Agent 里描述任务即可，例如：

```text
用 product-prototype-pipeline 设计 [产品] 的可点击原型。
用户：[角色]。核心任务：[Job]。
范围：[流程]；不做：[非目标]。
平台：web，1440×900 / 390×844。模式：full。
行业/合规：[行业]。语言：中文。
```

也可以显式要求模式：

- `lean`：只验证一个流程。
- `full`：完整规范 + 原型 + 实现/交接 + 验证。
- `audit`：审查既有原型，输出问题与修复计划，不默认重写。
- `variant`：颜色/风格/行业变体。

更多提示词见 `references/prompts.md`。

## 3. 运行前：最少需要的信息

- 产品名/一句话价值；
- 用户/角色；
- 范围与非目标；
- 平台与视口基线；
- 模式；
- 品牌/行业/合规/语言限制；
- 已有文件/设计系统；
- 输出位置（本地目录/GitHub/OpenUI 等）。

缺失的信息只问一次；不假设会改变产品方向的决策。

## 4. 运行顺序

```text
G0 计划 → G1 调研 → G2 体验合同 → G3 流程/状态
→ G4 视觉 → G5 状态/无障碍 → G6 验收 → G7 实现
→ G8 验证 → G9 迭代
```

- `full`：G2/G3/G6 不可跳。
- 并行只用于探索；冻结按顺序：行为 → 视觉 → 实现。
- 任何门禁失败，回到负责该层的门禁，不要在实现层打补丁掩盖。

## 5. 使用脚本

### 生成项目骨架

```bash
python3 scripts/scaffold.py --product "My Product" --out ./my-prototype --mode full
```

支持 `full` / `lean` / `variant`；`--force` 覆盖已有文件。`lean` 会生成 `README`、`EXPERIENCE`、`FLOW`、`STATES`、`A11Y`、`ACCEPTANCE`；`full` 生成全部；`variant` 生成 `README`、`DESIGN` 和 `variants/_template/`。

### 检查产物

```bash
python3 scripts/check.py --dir ./my-prototype --mode full
```

- 默认只报告占位符（WARN），不因模板占位符失败。
- `--strict` 会把占位符视为失败，适合提交前检查。
- `audit` / `variant` 模式也支持；variant 至少需要一个 `variants/*/variant.json`。

### 自测

```bash
bash tests/test_scripts.sh
```

## 6. 需要哪些外部技能？

不需要全装。按你要做的层选择：

| 目标 | 最小集合 |
|---|---|
| 只做 lean 原型 | 0；用本技能模板 + 浏览器 |
| 完整设计/规格 | awesome-design-md 数据 + ui-ux-pro-max + web-design-guidelines；可加 superpowers/emil |
| 体验/行业重 | BMAD + spec-kit/OpenSpec + ui-ux-pro-max + web-design-guidelines |
| OpenUI 实现 | OpenUI 框架 + 官方 OpenUI skill + ui-ux-pro-max |
| 只查看结果 | 0；静态原型不需要任何 skill |

安装示例、回退（fallback）和冲突优先级见 `references/composition.md`。技能缺失时按该文件的 fallback 执行，不要阻塞。

## 7. 输出是什么

一个 `full` 项目通常包含：

```text
README.md
UI-RESEARCH.md
EXPERIENCE.md
FLOW.md
STATES.md
DESIGN.md
A11Y.md
ACCEPTANCE.md
OPENUI-HANDOFF.md
PLAN-VERIFICATION.md
index.html / styles.css / app.js
tests/
screenshots/
variants/
```

各文件职责、必填章节、最小模式见 `references/artifacts.md`。

## 8. 如何验证

- 运行项目自己的检查/测试；
- axe/键盘/减少动效/移动端检查；
- 把命令、结果、未验证项写进 `PLAN-VERIFICATION.md`；
- 不要用“看起来可以”代替证据；
- 不要把 axe 0 当成 WCAG 合规。

## 9. 常见问题

**没有安装 superpowers/BMAD 等，能不能用？**
能。它们是可选来源；本技能提供 gate/模板/清单 fallback。

**能不能只做视觉？**
可以，但应标明是 color/style 变体；不能删除行为/状态/验收。做行业变体时必须补行业画像、合规、状态和验收。

**能不能直接上生产？**
不能。原型/规范不是生产实现；生产需要真实后端、权限、计费、审核、持久化和人工无障碍测试。

**要不要把所有外部技能都装上？**
不要。装你要用的层；全部安装会增加权限和维护成本。检查许可证/安装脚本，pin 版本。

**为什么有两个 `DESIGN.md` 来源？**
不要让它们同时生成。视觉 source of truth 只选一个（既有设计系统或 awesome-design-md）；BMAD 只负责体验合同。

## 10. 环境兼容

- **Agent 支持 Skills**：`npx skills add` 或复制目录。
- **不支持 Skills**：把 `SKILL.md`/`templates/`/`references/` 当作项目文档手工执行；不需要运行时依赖。
- **静态原型**：浏览器即可；不需要 Node/Python。
- **验证脚本**：如示例使用 Playwright/axe，需要对应工具；本技能自带脚本只用 Python 标准库。
- **OpenUI**：只有真正运行 OpenUI 时才需要框架/包/模型端点；静态原型不需要。

## 11. 示例

`examples/frametalk/` 是一个 AIGC 视频平台的测试案例（案例说明：`examples/frametalk.md`）；它不是使用本技能的前提，也不是本技能的最终领域。先用自己的产品验证，再决定是否推广到行业变体。
