# GaoSuVPN（高速 VPN）项目总览 — PROJECT-OVERVIEW

- **项目名称**：GaoSuVPN（高速 VPN）
- **项目域名**：`https://gaosuvpn.org`
- **项目版本**：V2.0
- **技术栈**：Astro 5 + TypeScript + 原生 CSS（Design Tokens / 零冗余框架）+ Pagefind 站内搜索
- **部署目标**：Cloudflare Pages（静态生成 SSG 为主）
- **核验与建档日期**：2026-12-05

## 1. 项目定位与核心目标

GaoSuVPN（gaosuvpn.org）是一个**第三方 VPN 推荐、机场评测、套餐对比与网络技术导航平台**。网站不自营任何代理节点或 VPN 服务，而是以独立第三方评测与技术编辑视角，服务以下人群：

1. VPN 与代理新手用户（入门概念、选购避坑、客户端导入）
2. 需要对比套餐价格、流量与倍率的用户
3. 关注网络线路（IEPL / IPLC / BGP / CN2 / 直连）与晚高峰稳定性的进阶用户
4. AI 工具使用者（ChatGPT、Claude、Gemini、Codex、AI 编程工具网络排障）
5. 流媒体与跨区内容用户（Netflix、Disney+、YouTube 等兼容性参考）
6. Clash Verge Rev、Mihomo、Shadowrocket、sing-box 等第三方客户端用户

## 2. 四大核心建设原则

- **真实资料优先**：所有品牌参数、套餐价格、线路信息、实测结果均标注来源与最后核验日期；未核验字段显式标记为 `待核验`，绝不编造虚构数据。
- **商业与客观分离**：明确区分商业合作推广入口与客观评测/排行依据；全站统一展示商业推广披露声明，外部推广链接统一使用 `rel="nofollow sponsored noopener"`。
- **GEO / AEO / SEO 原生架构**：采用 Answer-First（先给直接答案，再展开原理与步骤）结构，配合完整的 Canonical、Sitemap、RSS、面包屑与条件式 JSON-LD 结构化数据。
- **工程轻量与高性能**：以 Astro SSG 为核心，控制客户端 JavaScript 体积，遵循移动优先与 `prefers-reduced-motion` 无障碍规范。

## 3. 当前执行状态（Phase 01）

- **环境检查**：目录初始为空；Node.js `v24.21.0`，npm `11.19.0`，pnpm 可用，Git `2.54.0`。
- **已完成**：项目定位、Site DNA、15 个一级栏目规划、URL 映射规划、180+ 关键词研究台账、开发路线图。
- **下一阶段**：Phase 02 — Astro 工程初始化、TypeScript Schema、Content Collections 与基础布局。
