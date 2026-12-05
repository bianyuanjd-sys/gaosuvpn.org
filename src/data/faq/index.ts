import type { FAQItem } from '../../types/domain';

export const GLOBAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: '选购原则',
    question: '2026 年选择 VPN 或机场最重要的避坑原则是什么？',
    answer:
      '第一原则是“坚持月付、谨慎年付”，避免服务商波动或跑路造成损失；第二原则是区分“直连 VPN”与“专线/中转机场”，在大陆网络环境下，采用 IEPL/IPLC 专线或 VLESS-Reality/Hysteria 2 协议的服务通常比传统直连 VPN 更稳定。',
    related_url: '/vpn-recommend/monthly-vpn/',
  },
  {
    id: 'faq-2',
    category: '线路技术',
    question: 'IEPL 和 IPLC 专线有什么区别？普通用户需要纠结吗？',
    answer:
      'IPLC 属于物理层电路专线，IEPL 属于数据链路层以太网专线，两者都不经过公网且抗封锁能力强。在平均延迟上两者肉眼几乎无差异（如深港约 10–20ms），普通用户无需纠结名称，更应关注服务商是否真实接入专线以及是否存在严重超售。',
    related_url: '/network/iepl/',
  },
  {
    id: 'faq-3',
    category: 'AI 网络',
    question: '为什么开了代理后 ChatGPT 或 Claude 还是无法连接或报错 1020？',
    answer:
      '常见原因有三点：1）节点落在香港、俄罗斯等不支持地区（必须切换至美国、日本、新加坡或欧洲节点）；2）共享节点 IP 被 Cloudflare 拉黑；3）未开启客户端 TUN 模式或存在浏览器 WebRTC 真实 IP 泄漏。',
    related_url: '/ai-network/chatgpt/',
  },
  {
    id: 'faq-4',
    category: '客户端',
    question: 'Windows 和 macOS 桌面端目前推荐用哪个客户端？',
    answer:
      '2026 年桌面端主流推荐使用基于 Mihomo 内核的开源客户端 Clash Verge Rev（或 FlClash）；若需要支持更广泛的现代协议如 Hysteria 2 与 VLESS-Reality，也可选择 sing-box、Hiddify 或 v2rayN。',
    related_url: '/clients/clash-verge-rev/',
  },
  {
    id: 'faq-5',
    category: '商业透明',
    question: 'GaoSuVPN 的排行榜和推荐会受商业推广影响吗？',
    answer:
      '不会。GaoSuVPN 明确区分“商业推广入口”与“客观评测/排行依据”。任何推广链接都会在页面显眼位置披露，且所有品牌资料均标注证据等级（A~E 类）与核验日期，未核验字段绝不编造。',
    related_url: '/disclosure/',
  },
];
