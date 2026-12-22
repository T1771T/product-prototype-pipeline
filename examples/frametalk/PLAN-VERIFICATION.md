# PLAN-VERIFICATION.md — 实施计划与验证证据

> 本文件用 `obra/superpowers` 的 `writing-plans` 方式拆任务，用 `verification-before-completion` 的方式记录「先跑检查，再声称完成」。  
> 结论：原型主流程与关键边缘状态已验证；生产范围未验证，见最后一节。

## 1. Plan（writing-plans 风格）

**Goal**：交付一个可点击的 AIGC 视频平台原型，并把视觉、体验、流程、状态、无障碍、验收、OpenUI 交接分层沉淀。

| # | 任务 | 文件 | 验证方式 |
|---|---|---|---|
| 1 | 定义人物、Job、主流程、异常与状态模型 | `README.md`、`EXPERIENCE.md`、`FLOW.md`、`STATES.md` | 文档交叉引用；`ACCEPTANCE.md` 场景可追溯 |
| 2 | 建立原创视觉系统 | `DESIGN.md`、`styles.css` | 设计 token 与组件一致；对比度 axe 扫描 |
| 3 | 应用外壳、工作台、项目列表 | `index.html`、`app.js`、`styles.css` | Playwright：加载、3 个项目卡、空状态、搜索/筛选 |
| 4 | Step 1/2 表单、校验、错误摘要 | `app.js` | Playwright：空主题/空脚本错误、焦点、脚本模式 |
| 5 | 分镜：加载、失败、编辑、排序、重生成、删除、空 | `app.js` | Playwright：骨架屏 → 3 镜头；编辑/重生成/删空/重生成 |
| 6 | 生成：进度、后台、取消、失败、重试、任务冲突 | `app.js` | Playwright：成功、后台入口、取消、失败/重试、任务冲突 |
| 7 | 审片：占位播放器、字幕、文字脚本、导出、反馈 | `app.js` | Playwright：播放/暂停、4K 限制、1080p 导出、反馈校验 |
| 8 | 演示控制：失败/分镜失败/点数不足/离线/空/减少动效/重置 | `app.js` | Playwright + 手动：各开关、重置 |
| 9 | 无障碍与响应式 | `styles.css`、`app.js`、`A11Y.md` | axe：20 状态 0 violations；键盘/Escape；390px |
| 10 | OpenUI 交接契约 | `OPENUI-HANDOFF.md` | 组件/状态/动作清单；与原型对照 |
| 11 | 验证与证据 | `tests/verify.py`、`tests/verify-output.txt`、本文件 | 见下 |

## 2. Verification（先跑，再下结论）

### 2.1 环境

- 日期：2026-12-21。
- 浏览器：Chrome（Playwright headless）。
- 视口：1440×900，移动 390×844（device scale 2）。
- 工具：Playwright（Python）、axe-core 4.10.3、Node.js `--check`。
- 测试脚本：[tests/verify.py](tests/verify.py)；输出：[tests/verify-output.txt](tests/verify-output.txt)。

### 2.2 命令与结果

```bash
# 1) JS 语法
node --check app.js
# 结果：syntax ok

# 2) 独立验证脚本（可选，需要 Playwright + Chrome + axe-core）
AXE_PATH=/path/to/axe.min.js python3 tests/verify.py
# 结果：passed: 32  failed: 0  → ALL CHECKS PASSED
```

`tests/verify.py` 覆盖：

- 工作台加载（3 张项目卡）。
- Step 1 空主题校验、错误摘要聚焦。
- Step 1 → Step 2 切换；旁白关闭后声音下拉禁用。
- 分镜生成（3 镜头）；单镜头编辑保存；单镜头重生成；删除全部 → 空状态 → 重新生成。
- 生成成功 → 审片。
- 播放器播放/暂停。
- 导出 4K 限制；切 1080p → 导出完成。
- 反馈空提交校验；提交成功。
- 演示控制弹窗；隐藏示例项目 → 空状态。
- 移动端工作台/向导加载。
- 10 个状态的 axe 自动扫描。
- 浏览器 console/page error 为 0。

### 2.3 额外场景检查（本会话手动/Playwright）

| 场景 | 结果 | 证据 |
|---|---|---|
| 脚本模式：空脚本校验；3 行脚本 → 3 镜头；标题取脚本首句 | 通过 | Playwright（手动） |
| 分镜失败（演示开关）→ 重试成功 | 通过 | Playwright |
| 生成失败（镜头 2）→ 关闭模拟开关 → 重试成功 | 通过 | Playwright；`generation-error.png` |
| 后台生成：离开生成页 → 侧边栏进度 → 完成通知 | 通过 | Playwright；`generation-running.png` |
| 取消生成：确认 → 回分镜 → 保留分镜 | 通过 | Playwright |
| 已有生成任务冲突 → 弹窗，不覆盖 | 通过 | Playwright |
| 点数不足 → 弹窗（需要 120 / 可用 80） | 通过 | Playwright |
| 离线 → banner + 阻止生成/重试 | 通过 | Playwright |
| 搜索无结果 → 空状态 → 清除筛选 | 通过 | Playwright |
| 状态筛选（草稿 2 / 失败 1） | 通过 | Playwright |
| 反馈提交（选原因 + 提交） | 通过 | Playwright |
| 重新生成整条 → 版本 B | 通过 | Playwright |
| 导出准备中关闭 → 不显示完成态 | 通过 | Playwright |
| 演示重置 → 回初始工作台 | 通过 | Playwright |
| 键盘：Escape 关弹窗、焦点返回触发按钮 | 通过 | Playwright |
| 减少动效：类切换 / 过渡停止 | 通过 | Playwright + 手动 |
| 空状态统计为 0 | 通过 | `empty-state.png` |

### 2.4 axe 自动扫描（20 个页面/状态）

规则：WCAG 2.0/2.1/2.2 A/AA 标签。结果：**0 violations**。

覆盖：工作台（默认/空）、Step 1、Step 2、分镜（就绪/加载/失败）、生成（运行/失败/成功）、审片、导出、点数不足、反馈、帮助、演示控制、移动端（工作台/Step 1/Step 2/分镜）。

注意：每个状态仍有少量 `incomplete`（主要是渐变背景上的对比度无法自动判断），需要在真实浏览器里人工确认；`violations = 0` 不等于 WCAG 合规。

### 2.5 截图

`screenshots/` 包含：工作台、项目列表、空状态、Step 2、分镜加载/就绪、生成中/成功/失败、审片、导出、移动端工作台/向导。截图使用 Chrome CDP 捕获；部分截图通过冻结计时器/间隔得到运行中状态（仅用于截图，不是产品行为）。

## 3. Verification-before-completion 清单

- [x] `app.js` 通过语法检查。
- [x] 主流程通过 Playwright；0 console/page error。
- [x] 失败/重试、后台、取消、冲突、点数不足、离线、空状态、搜索/筛选、反馈、4K 限制、导出关闭、重置均已检查。
- [x] axe 20 个状态 0 violations。
- [x] 键盘 Escape/焦点返回、Tab 路径抽查。
- [x] 390px 移动布局无横向滚动。
- [x] 截图与文档一致（标题、版本、状态）。
- [ ] 真实屏幕阅读器人工测试（未做）。
- [ ] 200%/400% 缩放、320px、Forced Colors（未做）。
- [ ] 真实视频/音频/字幕同步（未做；原型占位）。
- [ ] 真实账号/支付/权限/持久化/内容审核（未做；生产范围）。

## 4. 不能声称的事

- 不能声称「符合 WCAG 2.2 AA」——只能说「以 AA 为目标，axe 自动扫描通过，人工屏幕阅读器测试待做」。
- 不能声称「视频生成成功」——原型只验证界面状态与模拟任务。
- 不能声称「导出可用」——原型不产生真实文件。
- 不能声称「已通过用户测试」——本示例没有真实用户测试数据。
- 不能声称「已接入 OpenUI」——本示例是静态原型；[OPENUI-HANDOFF.md](OPENUI-HANDOFF.md) 是交接契约。

## 5. 生产前还需要的最小验证

1. 真实模型/渲染链路：成功率、失败率、延迟、成本、重试策略。
2. 真实计费/权限：点数冻结/扣减/退回；4K/团队权限。
3. 真实持久化：草稿、任务、版本历史、跨设备恢复。
4. 内容审核/版权/声音授权/平台规则。
5. 真实屏幕阅读器、200%/400% 缩放、320px、Forced Colors、语音控制。
6. 可用性测试：至少 5 名目标用户；测量首个分镜时间、首稿时间、主流程完成率、错误恢复率。
7. 生产级监控/告警/审计日志。

## 6. 复现说明

- 直接打开 `index.html` 即可手动复现；无需构建。
- 自动检查需要 Python + Playwright + Chrome；axe 可选，路径用 `AXE_PATH` 指定。 
- `tests/verify.py` 使用本地 HTTP 服务器（`127.0.0.1` 随机端口），避免 file:// 下 axe 读取样式表的 CORS 限制；原型本身仍可直接 file:// 打开。
