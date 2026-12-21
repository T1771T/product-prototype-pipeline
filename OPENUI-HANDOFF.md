# OPENUI-HANDOFF.md — 从静态原型到 OpenUI

> 本文件不是 OpenUI 运行时代码；它是一份**交接契约**：告诉负责实现的人/Agent，哪些组件、哪些状态、哪些动作要交给 OpenUI，以及如何用本目录的规范约束生成。
> 参考：[thesysdev/openui](https://github.com/thesysdev/openui)、官方 Agent Skill（`npx skills add thesysdev/skills --skill openui`）、[OpenUI 文档](https://www.openui.com/docs/mcp)。

## 1. 为什么先做静态原型

本目录的 `index.html` 是**行为基准**：它用静态 HTML/JS 把状态、焦点、错误、后台任务、取消、重试、导出限制都跑通了。OpenUI 接入时，不应重新发明这些行为；应该让 OpenUI 只负责「AI 生成的那部分界面」，而把外壳、表单、不可逆动作交给受控组件。

**分工建议**

| 层 | 由谁负责 | 说明 |
|---|---|---|
| 应用外壳（侧边栏、顶部、移动导航、页面标题） | 静态 React/应用代码 | 不交给模型生成；保持导航稳定 |
| 表单（主题、脚本、平台、时长、风格、声音、字幕） | 静态受控组件 | 需要校验、错误摘要、焦点管理；不适合生成 |
| 分镜/生成/审片中的「AI 输出」 | **OpenUI** | AI 可以决定：分镜卡内容、镜头描述、生成状态、失败解释、审片摘要 |
| 不可逆动作（生成、取消、导出、4K、删除） | 受控组件 + 服务端校验 | 模型只能**提议**，不能直接执行；必须由用户点击 + 服务端检查 |
| 演示控制 | 不进入生产 | 仅原型评审用 |

## 2. 组件契约

> 以下 props 是建议契约；实际实现可改为 React/Vue/Svelte，但**状态与动作不能减少**。`A11Y` 一列是组件必须满足的最低要求。

### Shell / Navigation

| 组件 | Props | 状态 | 动作 | A11Y |
|---|---|---|---|---|
| `AppShell` | `activeNav`, `credits`, `activeJob`, `user` | `dashboard/projects/wizard/generation/review` | 导航、新建、查看任务 | 地标、`aria-current`、移动导航 |
| `CreditsCard` | `credits`, `estimate` | 正常/不足 | 查看套餐 | 数字可读；不足有文字 |
| `ActiveJobButton` | `jobId`, `title`, `progress` | 隐藏/生成中 | 打开任务 | `aria-label` 含进度 |

### Project

| 组件 | Props | 状态 | 动作 | A11Y |
|---|---|---|---|---|
| `ProjectCard` | `id`, `title`, `platform`, `ratio`, `duration`, `style`, `status`, `progress`, `coverVariant`, `updatedLabel` | draft/generating/failed/completed | 打开 | 整卡 button；`aria-label` 含标题+状态；不靠颜色 |
| `StatusBadge` | `status`, `progress` | 5 种 | 无 | 图标 + 文字 |
| `EmptyState` | `variant`（no-projects/no-results）, `onCreate`, `onClear` | 空 | 新建/清除 | 标题 + 说明 + 行动 |

### Wizard

| 组件 | Props | 状态 | 动作 | A11Y |
|---|---|---|---|---|
| `StepIndicator` | `current`, `labels` | 5 步 | 无 | `<ol>`、`aria-current="step"` |
| `BriefForm` | `topic`, `platform`, `duration`, `tone`, `mode`, `script`, `errors` | AI/脚本；校验错误 | 输入、下一步、保存退出 | label、`aria-required`、error summary、焦点 |
| `SelectionGroup` | `legend`, `options`, `value` | 默认/选中/禁用 | 选择 | `role="radiogroup"` 或 fieldset；键盘 |
| `StylePicker` | `styles`, `voiceOn`, `voice`, `captions`, `music`, `ratio`, `cost` | 默认/选中/关闭 | 选择、上一步、生成分镜/查看分镜 | 卡片 radio；开关 `role="switch"` |
| `CostSummary` | `credits`, `actualDuration` | 正常/不足 | 无 | 与按钮关联；不隐藏 |

### Storyboard

| 组件 | Props | 状态 | 动作 | A11Y |
|---|---|---|---|---|
| `StoryboardList` | `scenes`, `loading`, `error`, `empty` | loading/error/empty/ready | 重生成全部、生成视频 | `<ol>`；`role=status`/`alert` |
| `SceneCard` | `scene`（title, prompt, caption, duration, visual, status, version, regenerating）, `index`, `editing` | ready/regenerating/queued/generating/done/error；编辑中 | 编辑/保存/取消、上移/下移、删除、单镜头重生成 | 按钮名称、禁用、焦点、文本替代 |
| `SceneEdit` | `value`, `onSave`, `onCancel` | 默认/保存 | 保存/取消 | label、textarea、焦点回到编辑按钮 |

### Generation

| 组件 | Props | 状态 | 动作 | A11Y |
|---|---|---|---|---|
| `GenerationProgress` | `progress`, `scenes[]`, `currentIndex`, `status` | running/paused/failed/completed | 取消、重试、返回分镜 | `progressbar` + `aria-valuetext`；镜头变化才更新 live |
| `GenerationError` | `sceneNumber`, `message`, `demoFlag?` | failed | 重试该镜头/返回/全部 | `role=alert`；具体到镜头 |
| `GenerationSuccess` | `version`, `duration`, `sceneCount` | completed | 查看成片/返回 | 不自动跳转 |
| `CancelConfirmDialog` | `onKeep`, `onCancel` | 默认 | 继续/取消 | 原生 dialog；焦点在安全动作 |
| `NoCreditsDialog` | `required`, `available` | 不足 | 返回/查看套餐 | 动作前提示 |
| `ActiveJobDialog` | `title`, `progress` | 冲突 | 稍后/查看任务 | 不覆盖旧任务 |

### Review

| 组件 | Props | 状态 | 动作 | A11Y |
|---|---|---|---|---|
| `ReviewPlayer` | `scenes`, `time`, `playing`, `captions`, `ratio` | 播放/暂停/结束 | 播放/暂停、拖动、字幕 | 不自动播放；range 标签；文字脚本；`aria-pressed` |
| `ReviewInfo` | `platform`, `ratio`, `duration`, `style`, `sceneCount` | 默认 | 无 | 定义列表/标题 |
| `ReviewChecklist` | `sceneStatus`, `captions`, `voice`, `credits` | 默认 | 无 | 文本状态 |
| `ReviewActions` | `onExport`, `onReroll`, `onFeedback` | 默认 | 导出/重生/反馈 | 三个按钮 |
| `ExportDialog` | `res`, `aiLabel`, `srt`, `progress` | 1080p/4K 受限/准备中/完成 | 选择/开始/下载/关闭 | 4K 提示 + 禁用；准备中 `aria-live` |
| `FeedbackDialog` | `reasons`, `comment`, `error` | 默认/校验错误 | 提交/取消 | 校验；至少一项或文字 |

### 原型专用（不要进入生产）

- `DemoControls`：失败/分镜失败/点数不足/离线/空项目/减少动效/重置。生产环境应删除，或放在开发工具中。

## 3. OpenUI 使用方式

1. **组件库**：把上面的组件实现为 OpenUI 的允许组件集合；每个组件提供 schema、允许动作、状态。不要把 `html`/`dangerouslySetInnerHTML` 暴露给模型。
2. **系统提示**：用 OpenUI 的 `library.prompt()` 或等价 API 从组件库生成提示；不要把本文件整篇塞进 prompt，按需引用。
3. **流式渲染**：分镜/生成/审片摘要等可以流式生成；外壳/表单/不可逆动作不要流式生成。
4. **调试**：用官方 Agent Skill + OpenUI Playground 检查生成的组件是否符合契约；重点看错误、空、加载、禁用、权限状态。
5. **降级**：模型输出无法解析时，显示静态 `ErrorPanel` 并提供「重试/返回」；不要显示空白。
6. **安全**：
   - 组件白名单；动作白名单；不可逆动作必须服务端二次检查。
   - 模型不得直接触发「取消/导出/删除/扣点」；只能渲染按钮，点击后走服务端。
   - 记录模型输出（脱敏）与解析错误；设 token/速率上限。
   - 不把用户私有数据（主题/脚本/素材）放进训练或未授权的第三方调用。
7. **验收**：用 [ACCEPTANCE.md](ACCEPTANCE.md) 的场景测生成结果；用 [A11Y.md](A11Y.md) 的自动+人工检查；用 [PLAN-VERIFICATION.md](PLAN-VERIFICATION.md) 的方法留证据。

## 4. 一个最小生成示例（伪代码）

> 下面是**契约级**示例，不是 OpenUI Lang 语法；真实语法以官方文档/Skill 为准。

```ts
// 允许模型生成的组件：只限「建议/展示」类。
const storyboardLibrary = {
  StoryboardList: {
    props: ['scenes', 'loading', 'error'],
    actions: ['RegenerateAll', 'GenerateVideo'],
    children: ['SceneCard']
  },
  SceneCard: {
    props: ['title', 'prompt', 'caption', 'duration', 'status', 'visual'],
    actions: ['EditScene', 'RegenerateScene', 'MoveScene', 'DeleteScene']
  },
  GenerationError: {
    props: ['sceneNumber', 'message'],
    actions: ['RetryScene', 'BackToStoryboard', 'RegenerateAll']
  }
};

const systemPrompt = libraryPrompt(storyboardLibrary, {
  preamble: '你是 FrameTalk 的分镜/生成状态 UI 生成器。只使用允许的组件和动作。',
  rules: [
    '不要生成未列出的组件或任意 HTML。',
    '失败必须具体到镜头，并保留已完成镜头。',
    '取消/导出/删除/扣点只能作为建议动作，不能直接执行。',
    '不要编造点数、权限或已完成状态。'
  ]
});
```

**服务端校验**：在真正启动生成/导出/取消前，重新检查：镜头存在、没有活动任务、点数、4K 权限、离线、内容/版权规则。模型输出只决定界面，不决定权限。

## 5. OpenUI 需要保留的行为清单

- 分镜：加载、失败重试、空、编辑、排序、单镜头重生成、删除、全部重生成。
- 生成：进度、当前镜头、排队/生成中/完成/失败、后台继续、取消确认、任务冲突、点数不足、离线。
- 审片：播放/暂停/进度/字幕/文字脚本、4K 限制、导出准备/完成、反馈校验。
- 无障碍：`role=progressbar`、live 状态、focus 管理、dialog 焦点返回、减少动效、≥44px。
- 状态：不自动跳转；失败保留已完成；取消保留分镜；不可逆动作前提示。

## 6. 待确认

- OpenUI 版本/包（本示例基于 2026-12-21 的公开文档；上线前锁定版本）。
- 生成哪些部分：建议只生成分镜/状态/审片摘要；外壳/表单/导出保持静态。
- 模型与 token 预算：分镜 3–6 镜头；一次失败/重试的提示词上限。
- 与现有 React 架构的集成方式（官方 Skill/CLI/Playground）。
- 生产权限/计费/审核的服务端契约。

## 7. 来源

- [thesysdev/openui](https://github.com/thesysdev/openui)
- [OpenUI — Coding Agent Setup](https://www.openui.com/docs/mcp)
- [OpenUI — Agent Skill 仓库](https://github.com/thesysdev/skills)
- 本目录 [DESIGN.md](DESIGN.md)、[FLOW.md](FLOW.md)、[STATES.md](STATES.md)、[A11Y.md](A11Y.md)、[ACCEPTANCE.md](ACCEPTANCE.md)
