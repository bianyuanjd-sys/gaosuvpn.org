# GaoSuVPN 独立视觉系统规范 — SITE-DNA

## 1. 视觉定位

**国际科技媒体 + 网络性能实验室 + 专业网络评测平台**。
结合深色精密实验室感（Dark Lab Header / Hero / Network Topology）与高可读性明亮编辑白底（Editorial White Content & Data Tables），避免千篇一律的纯黑渐变或赛博朋克霓虹 slop。

## 2. 品牌识别（Logo 与 Favicon）

- **品牌标识**：由双弧光高速轨道与方向矢量节点构成的几何 SVG Logo（`G` 与高速脉冲箭头融合），配备文字标 `GaoSuVPN` 与副标 `高速 VPN 评测实验室`。
- **Favicon**：`public/favicon.svg` 矢量图标，深海蓝底色 `#0B1221` + 电光青 `#06B6D4` 高速脉冲折线。

## 3. 色彩系统（Design Tokens）

| Token | 色值 | 用途 |
| :--- | :--- | :--- |
| `--bg-lab` | `#0B1221` | 深色实验室区块背景（Hero、拓扑图、页脚） |
| `--bg-lab-elevated` | `#131E36` | 深色区块卡片与悬浮面板 |
| `--bg-canvas` | `#F8FAFC` | 主体页面明亮画布背景 |
| `--bg-surface` | `#FFFFFF` | 内容卡片、数据表格与文章正文容器 |
| `--text-primary` | `#0F172A` | 主标题与正文文字 |
| `--text-secondary` | `#475569` | 辅助说明、摘要、元数据 |
| `--text-on-dark` | `#F1F5F9` | 深色背景主文字 |
| `--accent-primary` | `#0284C7` | 品牌主色（科技蓝，亮底高对比度） |
| `--accent-cyan` | `#06B6D4` | 实验室高亮色（线路脉冲、深色底主交互） |
| `--accent-emerald` | `#059669` | 状态正常 / 已核验 / 证据充分标识 |
| `--accent-amber` | `#D97706` | 待核验 / 注意事项 / 商业披露提示 |
| `--accent-rose` | `#E11D48` | 高风险 / 不推荐 / 连接失败诊断标识 |
| `--border-subtle` | `#E2E8F0` | 亮底精细分割线（1px） |
| `--border-dark` | `rgba(148, 163, 184, 0.2)` | 深底精细边框 |

## 4. 字体与排版系统

- **无衬线正文字体**：`'Inter', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', system-ui, sans-serif`
- **等宽数据/代码字体**：`'JetBrains Mono', 'Fira Code', ui-monospace, monospace`（用于延迟 ms、价格、端口、YAML 配置、版本号）
- **字号阶梯**：`clamp()` 响应式标题（H1: `2rem–3rem`，H2: `1.5rem–1.875rem`，正文: `1rem / 1.75` 行高）。

## 5. 间距、圆角与动效规范

- **容器最大宽度**：`1280px`（宽屏数据表与网格），阅读正文区最大宽度 `78ch`。
- **圆角规范**：卡片 `12px`，按钮/输入框 `8px`，徽章 `6px`（克制硬朗的工程感）。
- **轻量动效**：
  - Stepped Reveal（交叉观察器触发的轻量渐进显现，仅使用 `opacity` 与 `transform`）。
  - SVG 线路脉冲（`stroke-dashoffset` 纯 CSS 动画）。
  - 严格尊重 `@media (prefers-reduced-motion: reduce)`，减弱或禁用动画。
