import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  return rss({
    title: `${SITE_CONFIG.name}（${SITE_CONFIG.cnName}）— 最新评测与网络技术指南`,
    description: SITE_CONFIG.description,
    site: context.site ?? SITE_CONFIG.domain,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/${post.data.section}/${post.slug}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
