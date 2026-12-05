export interface NavItem {
  label: string;
  href: string;
  group: 'core' | 'tech' | 'support';
  description: string;
}

export const SITE_CONFIG = {
  name: 'GaoSuVPN',
  cnName: '高速 VPN',
  domain: 'https://gaosuvpn.org',
  tagline: '第三方 VPN 推荐、机场评测与网络技术实验室',
  description:
    'GaoSuVPN（gaosuvpn.org）提供独立第三方 VPN 推荐、机场排行榜、品牌数据库、深度证据评测、统一套餐对比、IEPL/IPLC 线路解析、AI 网络排障与 Clash 客户端百科。',
  defaultOgImage: '/og-default.svg',
  disclosureShort:
    '部分外部链接可能属于商业推广链接，网站可能因此获得推广收益。商业合作关系不等同于客观性能排名，具体评价以公开资料、测试方法与实际证据为依据。',
  lastUpdated: '2026-12-05',
};

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/', group: 'core', description: '全站导航与核心专题枢纽' },
  { label: 'VPN 推荐', href: '/vpn-recommend/', group: 'core', description: '按场景与预算选购指南' },
  { label: '机场排行', href: '/ranking/', group: 'core', description: '2026 透明评分排行榜' },
  { label: '品牌库', href: '/brands/', group: 'core', description: '多品牌档案与核验状态' },
  { label: '深度评测', href: '/reviews/', group: 'core', description: '15 维证据体系评测报告' },
  { label: '品牌对比', href: '/compare/', group: 'core', description: '双品牌与套餐横向对比' },
  { label: '价格套餐', href: '/pricing/', group: 'core', description: '统一套餐数据库（月付/年付/一次性）' },
  { label: '线路技术', href: '/network/', group: 'tech', description: 'IEPL/IPLC/BGP/CN2 深度解析' },
  { label: 'AI 网络', href: '/ai-network/', group: 'tech', description: 'ChatGPT/Claude/Gemini/Codex 连接方案' },
  { label: '流媒体', href: '/streaming/', group: 'tech', description: 'Netflix/Disney+/YouTube 兼容指南' },
  { label: '客户端', href: '/clients/', group: 'tech', description: 'Clash Verge Rev/Shadowrocket/sing-box 百科' },
  { label: '教程', href: '/tutorials/', group: 'support', description: '新手入门与全平台配置' },
  { label: '网络诊断', href: '/diagnostics/', group: 'support', description: '超时/丢包/DNS/晚高峰排障' },
  { label: '知识百科', href: '/wiki/', group: 'support', description: '协议与网络术语权威词典' },
  { label: '行业资讯', href: '/news/', group: 'support', description: '客户端更新与行业动态' },
];
