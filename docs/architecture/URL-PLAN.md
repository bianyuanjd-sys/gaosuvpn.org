# URL 路由规划 — URL-PLAN

所有 URL 采用小写语义化英文路径、结尾统一保留斜杠（`trailingSlash: 'always'`），确保静态生成稳定性与 SEO 一致性。

## 一级栏目与核心子路由

- `/` — 首页
- `/vpn-recommend/` — VPN 推荐总览
- `/vpn-recommend/[topic]/` — 场景专题（如 `fast-vpn`, `stable-vpn`, `budget-vpn`, `monthly-vpn`, `ai-vpn`, `streaming-vpn`, `beginner-guide` 等）
- `/ranking/` — 2026 机场推荐排行榜
- `/ranking/[category]/` — 细分排行（如 `high-speed`, `stability`, `value`, `iepl-iplc`, `monthly`）
- `/brands/` — 品牌数据库索引
- `/brands/[slug]/` — 独立品牌档案页
- `/reviews/` — 深度评测中心
- `/reviews/[slug]/` — 独立品牌评测报告
- `/compare/` — 品牌横向对比中心
- `/compare/[slug]/` — 双品牌/多维对比详情
- `/pricing/` — 统一价格套餐数据库
- `/network/` — 全球线路与网络技术中心
- `/network/[slug]/` — 线路与指标专题（`iepl`, `iplc`, `bgp`, `cn2`, `transit`, `direct`, `latency-packet-loss`, `evening-peak`）
- `/ai-network/` — AI 网络应用专题中心
- `/ai-network/[slug]/` — ChatGPT / Claude / Gemini / Codex 网络专题
- `/streaming/` — 流媒体专题中心
- `/streaming/[slug]/` — Netflix / Disney+ / YouTube / 地区差异专题
- `/clients/` — 客户端百科索引
- `/clients/[slug]/` — 11 款主流客户端独立页面
- `/tutorials/` — 新手教程中心
- `/tutorials/[slug]/` — 基础概念与多平台教程
- `/diagnostics/` — 网络故障诊断中心
- `/diagnostics/[slug]/` — 故障症状排查页面
- `/wiki/` — 网络技术知识百科
- `/wiki/[slug]/` — 18+ 核心术语词条页
- `/news/` — 行业资讯与更新日志
- `/news/[slug]/` — 资讯详情页
- `/about/` — 关于 GaoSuVPN 与评测方法论
- `/disclosure/` — 商业合作与推广披露说明
- `/404/` — 自定义 404 导航页
