# 组合规范与标准 — product-prototype-pipeline

本文件说明“多个插件组合成的技能”本身的标准，不依赖某个示例产品。AIGC 视频平台只是 `examples/frametalk/` 中的测试案例（案例说明：`examples/frametalk.md`）。

## 1. 目的与范围

本技能把“调研、体验合同、UX 规则、流程/验收、视觉系统、生成式 UI 实现、审查”组合成一条带门禁的产品原型流程。它：

- 规定每个阶段产出什么、如何验收、什么不能跳过；
- 规定多个技能冲突时谁优先；
- 规定哪些来源是必需的、哪些是可选的；
- 规定原型/交付的边界和停止线。

它不负责：生产环境的真实账号、支付、渲染、上传、发布、持久化；公司层面的经营决策；法律/合规意见；用户研究替代；人工无障碍合规测试。

## 2. 组合模型

组合来源共 8 类：

| 类别 | 来源 | 类型 | 默认角色 |
|---|---|---|---|
| 备选 | superpowers | SKILL.md 框架 | G0 计划、G8 验证纪律 |
| 备选 | emilkowalski/skills | SKILL.md 集合 | G1 调研、G4 原型、G8 动效复盘 |
| 备选 | BMAD-METHOD | 方法与 skills | G2 体验合同 |
| 主选 | awesome-design-md | DESIGN.md 数据 | G4 视觉参考/设计系统 |
| 主选 | ui-ux-pro-max | SKILL.md | G3/G5 规则、状态、无障碍 |
| 主选 | spec-kit / OpenSpec | CLI + (OpenSpec) skills | G3 流程、G6 验收 |
| 主选 | OpenUI（+ 官方 skill） | 框架 + SKILL.md | G7 生成式 UI/交接 |
| 主选 | web-design-guidelines | SKILL.md | G8 审查 |

计数口径（截至 2026-12-21）：8 类来源；按仓库拆开为 10 个公开仓库；真正提供 `SKILL.md` 的为 7 个。`awesome-design-md` 是数据仓库、`spec-kit` 是 CLI、`OpenUI` 本体是框架、`axe-core`/`Playwright` 是测试工具。

这些来源全部是**可选依赖**。本技能不打包它们的代码，也不能假定它们已安装。缺失时使用本技能内的 fallback；不因一个来源缺失而停止整个流程。

## 3. 组合原则

1. **一层一个 source of truth**：视觉=`DESIGN.md`；体验=`EXPERIENCE.md`；流程=`FLOW.md`；状态=`STATES.md`；验收=`ACCEPTANCE.md`。
2. **一个 artifact 一个 owner gate**；不要在多个文件中重复同一规范，引用即可。
3. **可选技能只提供方法/证据，不覆盖高层约束**。
4. **先冻结行为，再冻结视觉，再实现**。
5. **每个门禁有退出条件**；失败回到负责该层的门禁。
6. **只能新增，不能删除核心状态/恢复路径**。
7. **证据优先**：没有检查结果，不能声称完成/合规/生产就绪。
8. **不自动放大范围**：用户说 lean，就按 lean；要 full 需明确。
9. **冲突先定优先级**，再改文件；不允许静默覆盖。
10. **技能可替换，产物契约不可跳过**。

## 4. 冲突优先级

1. 产品/法律/合规/真实用户约束。
2. `EXPERIENCE.md`、`FLOW.md`、`ACCEPTANCE.md`（必须为真）。
3. `STATES.md`、`A11Y.md`、`DESIGN.md`（行为/视觉规范）。
4. 实现（静态原型/OpenUI）。
5. 审查工具（web-design-guidelines/axe/Playwright）的 findings。
6. 个人风格偏好。

典型冲突：

- BMAD 与 awesome-design-md 都产出视觉文档：本技能中视觉由 awesome-design-md/既有设计系统负责；BMAD 负责 `EXPERIENCE.md`。
- ui-ux-pro-max 建议视觉令牌：视觉令牌以 `DESIGN.md` 为准；它负责规则/状态/a11y。
- emil 的审美/交互建议：作为证据/品味，不替代无障碍/验收规则。
- spec-kit/OpenSpec 与 BMAD：体验合同说“应该怎样”，验收说“怎样算通过”；两者都保留。
- OpenUI 与静态原型：静态原型是行为基准；OpenUI 只实现，不重新定义流程。
- web-design-guidelines 与验收：审查 findings 是证据/改进项，不能覆盖验收；发现问题回写对应门禁。

## 5. 门禁标准

| 门禁 | 名称 | 必须产出 | 退出条件（摘要） |
|---|---|---|---|
| G0 | 计划 | 计划/范围/非目标/风险 | 目标可验证；模式已定；风险有应对 |
| G1 | 调研 | UI-RESEARCH | 4–6 参考、证据级别、3 个方向、推荐 |
| G2 | 体验合同 | EXPERIENCE | 角色、Job、原则、旅程、行为契约、边界状态 |
| G3 | 流程/状态 | FLOW | 主路径/分支/错误/取消/重试/权限/离线；状态有限可测 |
| G4 | 视觉 | DESIGN | 令牌/组件/排版/动效/响应式/Do-Don't |
| G5 | 状态/无障碍 | STATES + A11Y | 每屏每状态；键盘/焦点/标签/动态/对话框/减少动效 |
| G6 | 验收 | ACCEPTANCE | Given/When/Then；可度量；范围外明确 |
| G7 | 实现 | 原型 + OPENUI-HANDOFF（如用） | 主流程可点；状态可达；移动/桌面可用 |
| G8 | 验证 | PLAN-VERIFICATION + 证据 | 主流程/状态/axe/console/键盘/减少动效 |
| G9 | 迭代 | 修订 | 失败回 G2–G6；文档/版本更新 |

`full` 模式 G2/G3/G6 不可跳；`lean` 至少保留 G2/G3/G6 的行为内容（见 `references/pipeline.md`）。

## 6. 产物标准与模式

完整产物树：`README`、`UI-RESEARCH`、`EXPERIENCE`、`FLOW`、`STATES`、`DESIGN`、`A11Y`、`ACCEPTANCE`、`OPENUI-HANDOFF`、`PLAN-VERIFICATION`、原型、测试、截图、变体。

- **full**：全部产物，用于交接。
- **lean**：`README`、`EXPERIENCE`、`FLOW`、`STATES`、`A11Y`（清单）、`ACCEPTANCE`、原型；可省略 `UI-RESEARCH`、`DESIGN`、`OPENUI-HANDOFF`、`PLAN-VERIFICATION`。
- **audit**：只读/审查既有原型，产出 findings + 修复计划；不默认重写。
- **variant**：颜色/风格/行业变体；只能新增状态/验收，不能删除核心状态。

每个文件的必填章节见 `references/artifacts.md`；模板见 `templates/`；可用 `scripts/scaffold.py` 生成骨架、`scripts/check.py` 检查。

## 7. 质量与验收标准

- 交互：每个异步动作有成功/失败重试/取消/离开后台；失败定位到具体步骤/字段/镜头；恢复保留已完成工作；不可逆动作有确认；空/加载/部分/离线/权限状态可达。
- 无障碍：目标 WCAG 2.2 AA；语义结构、标签、错误摘要、焦点管理、progressbar、原生 dialog、减少动效、44px；axe 0 不等于合规。
- 验收：Given/When/Then 可测试；成功标准可度量；原型验收与生产验收分开。
- 证据：命令/结果/截图/未验证项；没有证据不算完成。
- 变体：颜色 4.5:1/3:1/3:1；状态色独立；渐变只用于媒体；风格至少改 4 个轴；行业必须补合规/新增状态/新增验收。

## 8. 版本、命名与变更

- 技能名/目录名：`product-prototype-pipeline`（kebab-case）。
- 版本：语义化 `major.minor.patch`；当前 `0.2.0`。
- 变更必须同步 `SKILL.md`、`README.md`、`references/`、`templates/` 和相关 `examples`。
- 影响门禁/安全/许可的变更需在 CHANGELOG 写明。
- 不兼容变更升 major；新增门禁/模板/模式升 minor；修正升 patch。

## 9. 非目标

- 不提供生产后端、模型调用、支付、账号、持久化、内容审核、发布。
- 不替代用户研究、法律/合规、人工无障碍测试。
- 不保证某个示例的领域可泛化；需要用自己的产品再验证。
- 不强制安装全部 8 个来源；也不承诺所有 Agent 平台都支持全部能力。

## 10. 与示例的关系

FrameTalk 是**一个测试案例**，用于验证门禁/产物/证据能够串起来；它不是本技能的标准，也不是必需的产品领域。案例见 `examples/frametalk/`（案例说明：`examples/frametalk.md`）。本文件中的所有标准均以示例之外的产品为适用对象。
