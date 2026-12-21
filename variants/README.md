# variants/ — 变体模板与示例

> 规则与标准见 [../VARIANTS.md](../VARIANTS.md)。本目录是**模板/规格**，不是已接入运行时的主题。

## 目录

| 路径 | 类型 | 说明 |
|---|---|---|
| `_template/variant.json` | 模板 | 必填字段模板（复制后填） |
| `_template/tokens.css` | 模板 | 颜色 token 覆盖示例（暖纸浅色） |
| `_template/CHECKLIST.md` | 模板 | 变体验收清单 |
| `editorial-light/` | 颜色+风格 | 暖纸/编辑部；`tokens.css` 为浅色示例；仅 spec |
| `creator-playful/` | 风格 | 更活泼的创作者社区；仅 spec |
| `finance-enterprise/` | 行业+风格+颜色 | 金融/企业；新增审批/审计/权限/会话状态；仅 spec |

## 新建步骤

```bash
cp -r variants/_template variants/<your-id>
# 编辑 variants/<your-id>/variant.json、tokens.css，按 CHECKLIST.md 逐项检查
```

1. 先看 `VARIANTS.md` 的「不变量」与「三类变体」。
2. 复制 `_template` 到新目录；填 `variant.json`。
3. Industry：先写行业画像；新增状态/合规/验收；不得删除旧状态。
4. Style：至少改 4 个轴；更新 `DESIGN.md`/`UI-RESEARCH.md`。
5. Color：只覆盖 semantic token；检查对比度/状态/深浅主题；封面/视频/阴影也要覆盖。
6. 实现：只在 `tokens.css` / `data-theme` / `data-style` 覆盖；不复制行为状态机。
7. 验证：axe 0 violations、0 console error、键盘/焦点/减少动效/390/1440、验收通过。
8. 更新基线文档与 `variant.json` 的 `checks`，`status` 才能从 `spec` → `ready`。

## 说明

- 当前原型只实现 Studio Dark；这些示例是规格，不是已上线主题。
- 当前 `styles.css` 仍有约 73 处 hex + 136 处 rgba（出现次数，含重复） 硬编码在 `:root` 之外（主要在封面/视频渐变/阴影）；做真浅色主题前需先 tokenize 或逐项覆盖。
- 变体不能删除核心状态/恢复路径；不能把模拟写成生产；不能把演示控制当产品能力。
- 所有视觉/品牌/人物数据均为虚构；不要复制真实品牌资产。
