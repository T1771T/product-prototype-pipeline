# UI-RESEARCH.md — FrameTalk 交互调研

> 方法来自 `emilkowalski/skills` 的 `ui-research`：先确定要做的决定，再选 4–6 个参考，按同一组维度看（前/后、状态、输入、动效、文案、对错的理由），最后给一个明确建议。
> **证据等级**：本调研以公开文档/教程为主（documented），没有登录产品做逐帧测量（not measured），也没有看到真实付费墙后的界面。本文所有判断都应视为「文档 + 设计推断」，不是用户测试结果。

## 1. The Decision

我们要定的不是「视频生成器长什么样」，而是：

> 一个非设计师的内容运营，在 30 分钟内把一个卖点变成可发布草稿时，应该在哪个时刻看到什么、在哪一步做决定、失败时怎么恢复？

拆成四个必须回答的问题：

1. **先写脚本/主题，还是先选模型/风格？** → 先内容，再视觉；减少第一次面对空白时间线的压力。
2. **分镜要不要让人确认？** → 要。它是「贵动作」前的检查点，也是 AI 提议与人确认的边界。
3. **生成过程要不要允许离开？** → 要。后台继续 + 进度入口 + 完成通知，比盯着进度条更适合内容运营。
4. **失败/限制如何呈现？** → 定位到镜头/额度/权限，保留已完成，给可恢复路径；不把额度问题画成系统错误。

## 2. References

| 参考 | 类型 | 看到了什么 | 证据 |
|---|---|---|---|
| [CapCut — Script-to-Video](https://www.capcut.com/resource/script-to-video-with-capcut-from-script-to-an-editable-draft) | 公开教程（2026-12-02） | 脚本按行映射到镜头；先生成分镜/草稿；场景级旁白与字幕；生成前确认点数；可先出 480p 预览；按表格逐行检查成片 | documented |
| [Adobe Firefly — AI Video Generator](https://www.adobe.com/products/firefly/features/ai-video-generator.html) | 官方产品页 | 文本/图片生成片段；多模型选择；不同模型时长不同（4/5/8/10/30s）；4K 需要付费；可比较模型/变体；有 storyboard 能力 | documented |
| [Google Flow — 5 tips](https://blog.google/innovation-and-ai/products/flow-video-tips/) | 官方博客（仅标题/摘要可读） | 先构图/分镜，再生成；场景/镜头级控制 | documented（paraphrase；未读到完整正文） |
| FrameTalk 原型 | 自有原型 | 我们的状态模型、按钮文案、错误/恢复路径 | 本仓库 |

> 我们尝试打开 Canva 帮助页（403）和 Pika 教程（抓取失败），没有把它们当成已验证参考；没有把「记忆中的产品」当作事实。

## 3. What We Found（按同一组维度）

| 维度 | CapCut | Adobe Firefly | Google Flow | FrameTalk 的取舍 |
|---|---|---|---|---|
| **Before** | 先选脚本/主题、画幅、时长、风格，再生成 | 先选模型、prompt/图片、时长，再生成 | 先有画面/分镜，再生成视频 | 先内容（主题/脚本）→ 视觉/声音 → 分镜确认 → 生成；模型选择不进入主流程 |
| **After** | 分镜/场景面板，逐行修正；可替换镜头；再导出 | 片段/变体，可继续在编辑器剪辑、配音、加音效 | 镜头级生成与再生成 | 审片页：成片信息 + 生成检查 + 导出/重生/反馈；不做时间线 |
| **States** | 先生成 480p 预览、确认点数；失败/重试在场景级 | 多模型、时长差异、4K 付费限制 | 分镜/镜头级 | 状态：加载/就绪/失败/空/后台/取消/暂停/成功；点数/4K/离线单独呈现 |
| **Input** | 脚本行 → 镜头；逐行检查 | prompt / 参考图；模型/时长 | 画面/镜头 | 主题或脚本；平台/时长/语气；风格/旁白/字幕；分镜逐条编辑/排序/重试 |
| **Motion** | 未测量；以操作反馈为主 | 未测量 | 未测量 | 只做状态反馈：进度的线性推进、骨架屏、轻微过渡；不做 hover 位移/页面入场 |
| **Words** | 「按行映射」「逐行检查」；场景级 voice/caption | 「Generate」「Download」「4K」「paid plan」 | 「storyboard」「scene」 | 「先分镜，再生成」「镜头 2 生成失败」「重试镜头 2」「你可以离开此页面」 |
| **What's missing** | 专业时间线/高级编辑留给编辑器 | 多模型选择对新手是负担 | 分镜需要先有图 | 我们不选「模型 picker」、不做上传参考图、不做时间线；把复杂度留给后续版本 |

## 4. What We Adopted / Skipped

**Adopted**

1. **先分镜，后生成**（CapCut / Flow / Firefly storyboard）：主题/脚本 → 可编辑分镜 → 生成。分镜是人的检查点。
2. **按行/按镜头拆**（CapCut）：镜头级状态与单镜头重试；脚本模式按行拆。
3. **先生成前确认点数**（CapCut）：Step 2 显示预计消耗；生成前弹窗检查点数。
4. **后台生成 + 进度入口**（CapCut 的异步生成体验，推断）：侧边栏「生成中 · X%」+ 完成通知。
5. **4K 是权限，不是错误**（Firefly 4K paid）：导出时 warning + 禁用；不画成红色失败。
6. **字幕/旁白是默认能力**（CapCut）：字幕默认开；旁白可关；审片有文字脚本。
7. **AI 标识默认开**（生产合规推断）：导出弹窗默认勾选，不隐藏。
8. **多模型不进入主流程**（反 Firefly 的多模型 picker）：先降低认知负担；后期可以在「高级」里加模型选择。

**Skipped / Deferred**

- 参考图上传 / 图生视频：需要上传、版权、素材管理；本原型只做文本/脚本。
- 完整时间线/多轨编辑：不是内容运营的首个瓶颈。
- 协作/批注/审批流：先做个人审片与反馈。
- 发布到平台：先做导出。
- 真实音频/音乐库：只做开关和占位。
- 模型对比/并排比较：比 4K/点数更后期。
- 自定义画幅（1:1、4:5 等）：先锁定 9:16 / 16:9，避免参数爆炸。

## 5. Three Directions Considered

`emilkowalski/skills` 的 `prototype` 精神是给几个真正不同的方向，而不是三种换色。我们比较了：

| 方向 | 感觉 | 适合 | 为什么没选 |
|---|---|---|---|
| **Studio Dark（采用）** | 深色制片室、青柠强调、细边框、安静 | 夜间工作、以视频预览为中心、状态密集 | — |
| Editorial Light | 纸感/编辑部、浅色底、衬线标题 | 品牌团队、文字向内容 | 视频预览会变弱；大量状态/进度在浅色上需要更多边框；与「工作台」的夜间使用场景不匹配 |
| Creator Playful | 高饱和、贴纸/emoji、强动效 | 个人创作者、娱乐向 | 状态/错误/额度的可读性下降；容易把工具变成内容本身；不符合 B 端审片场景 |

采用 Studio Dark 的关键理由：**视频预览是深色的，工具界面让位于画面**；青柠色只在动作/当前状态出现，深色背景让状态、进度和错误更安静、更容易比较。

## 6. Motion Review

按 `review-animations` 的检查思路：

- **进/出**：不做页面入场；视图切换只做轻量滚动与焦点移动。
- **时长/曲线**：控件 120–220ms `cubic-bezier(.2,.8,.2,1)`；进度 240ms linear；视频占位 400ms。
- **属性**：优先背景/边框/透明度；不做 width/height 动画（进度条宽度是状态值，不是装饰）。
- **Hover**：不做位移/缩放（之前有，已移除）；只做背景/亮度/边框变化。这样点击目标不移动，减少误触。
- **Jank**：不监听滚动做视差；不使用 rAF 循环；进度用 120ms interval 更新；骨架用 CSS shimmer。
- **减少动效**：系统 `prefers-reduced-motion` + 演示开关；skeleton/过渡停止；滚动即时。
- **状态反馈**：spinner + 百分比 + 文字三重编码；不靠一个转圈。
- **禁止**：自动播放、闪烁、无限循环装饰动画、hover-only 信息。

## 7. Open Questions / What Would Need Real Testing

- **分镜确认是不是太重？** 对「我只想要 3 个快速版本」的用户，分镜可能增加摩擦；需要用可用性测试验证「跳过分镜直接生成」的需求。
- **后台生成的通知方式**：侧边栏入口 + toast 是否足够？是否需要系统通知/邮件？
- **模型选择**：什么时候值得让用户选模型/时长/分辨率？目前默认隐藏，可能限制高级用户。
- **点数/套餐**：预计消耗在 Step 2 还是生成前弹窗？哪个更能减少「到最后一刻才发现」？
- **4K/AI 标识**：平台规则/合规文案需要法务确认。
- **旁白/字幕**：真实产品需要音频质量/口音/语言/字幕同步；原型只表达开关与状态。
- **移动端**：底部导航 + 固定 footer 在真实手机上是否足够？需要真机测试。
- **真实屏幕阅读器**：error summary、toast、progress 的播报节奏需要人工验证。

## 8. Recommendation

**做「先分镜、后生成」的内容工作台；把最贵的生成动作放在人的确认之后；把失败/限制/后台/取消做成明确的状态，而不是隐藏在 toast 里。**

具体到界面：

- 工作台 → 向导（内容 → 视觉 → 分镜）→ 生成 → 审片 → 导出。
- 分镜是确认点；镜头级编辑/排序/重试。
- 生成可后台、可取消、可重试；失败保留已完成。
- 点数/4K 在动作前提示；AI 标识默认开。
- 视觉方向选 Studio Dark；动效只解释状态。

## 9. Sources

- [CapCut — Script-to-Video with CapCut: From Script to an Editable Draft](https://www.capcut.com/resource/script-to-video-with-capcut-from-script-to-an-editable-draft)
- [Adobe Firefly — Free AI Video Generator](https://www.adobe.com/products/firefly/features/ai-video-generator.html)
- [Google — 5 tips for using Flow](https://blog.google/innovation-and-ai/products/flow-video-tips/)
- [emilkowalski/skills](https://github.com/emilkowalski/skills)
- [OpenUI (thesysdev)](https://github.com/thesysdev/openui)（组件契约/生成式 UI 的参考，非本调研的产品界面）
