# Product Prototype Pipeline（产品原型流水线）

[English](README.md) | **简体中文**

> 把 8 个公开 Agent Skills 组合成一条**带门禁的产品原型设计工作流**：调研 → 体验合同 → 流程/状态 → 视觉系统 → 无障碍/验收 → 实现 → 验证。

**AIGC 视频平台原型（FrameTalk）只是测试案例，不是这个技能的最终内容。** 真正可复用的是组合方式、门禁、模板和证据标准。完整测试案例在 [`examples/frametalk/`](examples/frametalk/)；旧独立仓库的提交历史也已并入本仓库。

![Skill](https://img.shields.io/badge/skill-product--prototype--pipeline-blue)
![Agent Skills](https://img.shields.io/badge/Agent%20Skills-compatible-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-0.3.1-lightgrey)

## 中文文档

- [组合规范与标准](STANDARDS.md)
- [使用方式](USAGE.md)
- [注意事项与停止线](CAUTIONS.md)
- 本文件：项目总览和中文介绍

## 这个技能解决什么问题

单个 Agent Skill 各自很强，但分散使用时会互相冲突：

- `awesome-design-md` 与 BMAD 都可能生成 `DESIGN.md`；
- `ui-ux-pro-max` 会给设计令牌建议，但视觉规范应该有一个唯一来源；
- `emil` 的调研/审美是证据和品味，不是规则库；
- `spec-kit`/`OpenSpec` 定义验收，OpenUI 做实现，`web-design-guidelines` 做审查。

本技能是**编排层**：每个门禁对应一个产物，每层只有一个 source of truth，提供明确的 fallback 和停止线。它**不打包**这 8 个技能；它组合它们的方法。某个来源没安装时，可以用技能内的模板/参考继续，不会被阻塞。

## 八个来源

**三个备选**（按 2026-12-21 的 GitHub 星标筛选）：

| 来源 | 作用 | 门禁 |
|---|---|---|
| [superpowers](https://github.com/obra/superpowers) | 计划 + 验证纪律 | G0/G8 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 调研、原型方向、动效复盘 | G1/G4/G8 |
| [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 体验合同 | G2 |

**五个主选**：

- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) — 视觉系统 / DESIGN.md（数据仓库；没有官方 SKILL.md）
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — UX 规则、状态、无障碍
- [spec-kit](https://github.com/github/spec-kit) / [OpenSpec](https://github.com/Fission-AI/OpenSpec) — 流程、验收
- [OpenUI](https://github.com/thesysdev/openui)（+ [官方 skill](https://github.com/thesysdev/skills)）— 生成式 UI 实现/交接
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills) — UI/无障碍审查

计数口径：8 类来源；按仓库拆开为 10 个公开仓库；真正提供 `SKILL.md` 的为 7 个。详细说明与 fallback 见 [`references/composition.md`](references/composition.md)。

## 包含内容

| 路径 | 用途 |
|---|---|
| [`SKILL.md`](SKILL.md) | Agent Skill 本体：触发条件、模式、门禁、规则、停止线 |
| [`STANDARDS.md`](STANDARDS.md) | 组合规范与标准（中文） |
| [`USAGE.md`](USAGE.md) | 安装、触发、模式、脚本、验证（中文） |
| [`CAUTIONS.md`](CAUTIONS.md) | 注意事项、反模式、停止线（中文） |
| [`README.zh-CN.md`](README.zh-CN.md) | 本中文说明 |
| [`references/pipeline.md`](references/pipeline.md) | G0–G9 门禁、输入/输出、退出条件 |
| [`references/composition.md`](references/composition.md) | 八个技能、fallback、冲突优先级、安装示例 |
| [`references/artifacts.md`](references/artifacts.md) | 产物契约、必填章节、目录树 |
| [`references/variants.md`](references/variants.md) | 颜色/风格/行业变体规则 |
| [`references/quality.md`](references/quality.md) | 清单、证据、停止线 |
| [`references/prompts.md`](references/prompts.md) | 各模式的提示词模板 |
| [`templates/`](templates/) | 产物模板（EXPERIENCE、FLOW、STATES、DESIGN、A11Y、ACCEPTANCE 等） |
| [`scripts/scaffold.py`](scripts/scaffold.py) | 生成项目骨架 |
| [`scripts/check.py`](scripts/check.py) | 检查必需产物/占位符 |
| [`examples/frametalk/`](examples/frametalk/) | 完整 AIGC 测试案例：原型、文档、截图、变体、测试 |
| [`examples/frametalk.md`](examples/frametalk.md) | AIGC 测试案例研究 |
| [`tests/test_scripts.sh`](tests/test_scripts.sh) | 脚本冒烟测试（scaffold/check/strict/lean/variant） |

## 安装

仓库已经公开（public）：

```bash
npx skills add https://github.com/T1771T/product-prototype-pipeline --skill product-prototype-pipeline
```

也可以把本目录复制到 Agent 的 skills 目录；目录名与 `SKILL.md` 的 `name` 必须一致：`product-prototype-pipeline`。

八个底层来源都是**可选依赖**。只安装你要用的层；示例与 fallback 在 [`references/composition.md`](references/composition.md)。不安装它们时，本技能仍可用自带模板和参考。

## 使用

自然触发，或明确指定：

```text
用 product-prototype-pipeline 设计 [产品] 的可点击原型。
用户：[角色]。核心任务：[Job]。范围：[流程]。
平台：web，1440×900 / 390×844。模式：full。
行业/合规：[行业]。语言：中文。
```

更多提示词见 [`references/prompts.md`](references/prompts.md)。

### 四种模式

| 模式 | 最适合 | 必需输出 |
|---|---|---|
| `lean` | 快速验证单个流程 | EXPERIENCE、FLOW、STATES、A11Y、ACCEPTANCE、原型 |
| `full` | 可交接的规格 + 原型 | 全部产物、实现/交接、测试、证据 |
| `audit` | 审查已有原型 | findings、修复计划、更新后的产物 |
| `variant` | 颜色/风格/行业变体 | `variant.json`、token/样式、更新文档/截图 |

### 开始一个项目

```bash
python3 scripts/scaffold.py --product "My Product" --out ./my-prototype --mode full
python3 scripts/check.py --dir ./my-prototype --mode full
```

## 门禁

```text
G0 Frame/plan → G1 Research → G2 Experience → G3 Flow/state
→ G4 Visual → G5 A11y/state → G6 Acceptance → G7 Implementation
→ G8 Verification → G9 Iterate
```

- `full` 模式下 G2/G3/G6 不可跳。
- 可以并行探索，但要按顺序冻结；视觉冻结等待流程/状态；实现等待视觉/状态/验收契约冻结。
- 没有证据就不算完成；检查失败要回到负责该层的门禁。

详见 [`references/pipeline.md`](references/pipeline.md)。

## 硬规则

- 每层只有一个 source of truth。
- 只新增状态，不删除核心状态/恢复路径。
- 行为先于视觉。
- 无障碍是门禁；axe 0 不等于 WCAG 合规。
- 不放真实 PII/PHI、凭据、客户数据或未授权品牌资产。
- 不伪造“已完成/生产就绪/WCAG 合规”的声明。
- OpenUI/Agent：组件/动作白名单、服务端校验、不允许任意 HTML、不允许模型触发不可逆动作。
- 演示控制只属于演示；原型不伪装成生产系统。

## 测试案例

[`examples/frametalk.md`](examples/frametalk.md) 说明本流水线如何产出 AIGC 视频平台原型。原型通过静态 HTML 走通了 G0–G8、完成 32 项检查；它只是**一个测试案例**，不是技能规定的产品领域。完整示例在 [`examples/frametalk/`](examples/frametalk/)；其历史提交已并入本仓库，原独立仓库已删除。

## 测试

```bash
bash tests/test_scripts.sh
```

预期：`test_scripts: OK`。脚本只使用 Python 标准库；不安装原型运行时依赖。

## 状态与限制

- 版本 0.3.1；组合方法、规范、使用方式、注意事项已文档化；辅助脚本已测试。
- 8 个底层技能未打包；许可证/版本各自独立。
- 本技能不替代用户研究、法律/合规审查或人工无障碍测试。
- 它不是生产实现流水线；它产出原型与交接规格。
- AIGC 示例在 `examples/frametalk/`；本仓库公开。请用自己的产品再验证。

## 许可

MIT — 见 [`LICENSE`](LICENSE)。八个外部来源保留各自许可证，未随本仓库再分发。

## 致谢

感谢 superpowers、emilkowalski/skills、BMAD-METHOD、awesome-design-md、ui-ux-pro-max、spec-kit、OpenSpec、OpenUI、thesysdev/skills、web-design-guidelines 的作者和社区。
