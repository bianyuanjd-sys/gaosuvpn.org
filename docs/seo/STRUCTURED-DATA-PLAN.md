# 结构化数据规划 — STRUCTURED-DATA-PLAN

严格遵循“符合内容条件才输出”的原则：

- **全站基础 (`BaseLayout.astro`)**：`Organization`、`WebSite`（含站内搜索 `SearchAction`）。
- **文章详情页 (`ArticleCollectionPage.astro`)**：`Article`（含 `datePublished`、`dateModified`、`author`）。
- **含问答结构的页面 (`index.astro` 与含 `faqs` 的文章)**：`FAQPage`。
- **禁止滥用**：不在未核验实时库存/价格的页面强行输出虚假 `Product` / `Offer` 评分聚合。
