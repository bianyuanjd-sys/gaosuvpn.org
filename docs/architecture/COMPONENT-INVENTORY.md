# 全站组件清单 — COMPONENT-INVENTORY

按功能域拆分至 `src/components/`，确保职责单一、数据与视觉分离、移动端自适应：

1. **layout/**：`BaseHead.astro`, `SiteHeader.astro`, `SiteFooter.astro`
2. **navigation/**：`MainNavigation.astro`, `MobileNavigation.astro`, `Breadcrumb.astro`, `TableOfContents.astro`
3. **cards/**：`ArticleCard.astro`, `ArticleGrid.astro`, `CategoryCard.astro`, `TopicCard.astro`, `StatisticsCard.astro`
4. **brands/**：`BrandCard.astro`, `BrandGrid.astro`, `BrandProfile.astro`, `RankingList.astro`
5. **pricing/**：`PricingCard.astro`, `PricingGrid.astro`（严格静态展示，无智能推荐）
6. **reviews/**：`ReviewSummary.astro`, `ReviewEvidence.astro`, `ReviewMethodology.astro`
7. **comparisons/**：`ComparisonTable.astro`
8. **articles/**：`ArticleHeader.astro`, `ArticleContent.astro`, `RelatedArticles.astro`, `AuthorProfile.astro`, `UpdateInformation.astro`, `SourceList.astro`
9. **search/**：`SearchBox.astro`（集成 Pagefind 与快捷跳转）
10. **seo/**：`JsonLd.astro`
11. **widgets/**：`NetworkDiagram.astro`, `FAQSection.astro`, `CTAButton.astro`, `DisclosureNotice.astro`
