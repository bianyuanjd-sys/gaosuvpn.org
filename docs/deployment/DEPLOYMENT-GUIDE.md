# Cloudflare Pages 部署与搜索引擎上线指南 — DEPLOYMENT-GUIDE

## 1. 本地开发与构建命令

- **类型与模板检查**：`npm.cmd run check`（执行 `astro check && tsc --noEmit`）
- **生产构建与索引生成**：`npm.cmd run build`（执行 `astro check && astro build && npx pagefind --site dist`）
- **本地预览**：`npm.cmd run preview`

## 2. Cloudflare Pages 部署配置

- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Node.js 版本环境变量**：`NODE_VERSION = 22`（或 `24`）
- **自定义域名**：绑定 `gaosuvpn.org` 与 `www.gaosuvpn.org`（建议将 `www` 301 重定向至主域 `https://gaosuvpn.org`）。

## 3. Google Search Console & Bing Webmaster Tools 上线清单

1. 验证站点所有权（DNS TXT 记录推荐）。
2. 提交 Sitemap：`https://gaosuvpn.org/sitemap-index.xml`。
3. 核查 `https://gaosuvpn.org/robots.txt` 与 `/404/` 状态码。
4. **注意**：提交 Sitemap 成功不等于已被索引或获得排名，需持续观察覆盖率报告。
