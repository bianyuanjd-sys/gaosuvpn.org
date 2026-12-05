import type { NetworkTopic } from '../../types/domain';

export const NETWORK_TOPICS: NetworkTopic[] = [
  {
    slug: 'iepl',
    name: 'IEPL 国际以太网专线',
    category: 'line',
    osi_layer: '数据链路层（二层以太网专线，MSTP/SDH 平台）',
    direct_answer:
      'IEPL（International Ethernet Private Line）是当前高端机场最主流的跨境专线方案。数据在国内入口加密后经二层内网专线直达境外落地机房，不经过公网防火墙，因此晚高峰几乎不受公网拥堵与端口阻断影响。',
    latency_range: '深港约 10–20ms；沪日约 40–55ms（不含本地最后一公里）',
    anti_blocking: '极强（不走公网出口，抗主动探测与封锁能力最高）',
    cost_level: '高（常见对应机场月付 ¥35–¥60+ 或更高节点倍率）',
    use_cases: ['商务办公与远程开发', '晚高峰 4K/8K 稳定流媒体', '低抖动游戏与实时语音', '高频 AI 工具连接'],
    key_points: [
      '二层软隔离，部署灵活且带宽调度效率高于传统 IPLC。',
      '普通用户与 IPLC 在平均延迟上几乎无肉眼可见差异。',
      '核心风险在于部分低价商家宣传“假专线”或严重超售导致入口拥堵。',
    ],
    limitations: [
      '国内设备到机场国内入口这一段仍依赖本地运营商（电信/联通/移动）质量。',
      '物理专线成本高，通常伴随较高的套餐价格或 1.5x–3x 流量倍率。',
    ],
    updated_at: '2026-12-05',
  },
  {
    slug: 'iplc',
    name: 'IPLC 国际私有专线',
    category: 'line',
    osi_layer: '物理层 / 电路交换专线',
    direct_answer:
      'IPLC（International Private Leased Circuit）是传统点对点物理层国际专线，相当于在两地之间铺设独占电路，抖动极小（通常 2–3ms 以内），同样不经过公网出口。',
    latency_range: '深港约 10–20ms；沪日约 40–50ms',
    anti_blocking: '极强（硬隔离内网直通）',
    cost_level: '极高（市场逐渐被更灵活的 IEPL 替代）',
    use_cases: ['对延迟抖动极度敏感的金融/实时交互', '高稳定性要求主力线路'],
    key_points: [
      '无额外以太网帧封装开销，理论抖动略低于 IEPL。',
      '在商业宣传中常与 IEPL 统称为“内网专线”。',
    ],
    limitations: [
      '扩展成本高昂，部分标注 IPLC 的机场实际混合使用 IEPL。',
    ],
    updated_at: '2026-12-05',
  },
  {
    slug: 'bgp',
    name: 'BGP 多线中转线路',
    category: 'line',
    osi_layer: '网络层（BGP 边界网关协议动态路由）',
    direct_answer:
      'BGP 中转通过在深圳、广州、上海、北京等国内多线机房部署入口服务器，自动为电信、联通、移动用户匹配最优入口，再通过优化链路转发至海外节点，是 ¥15–¥25 中端性价比机场的主力架构。',
    latency_range: '港台约 25–45ms；日新美约 60–170ms',
    anti_blocking: '中强（依赖加密协议与入口清洗）',
    cost_level: '中等（性价比均衡区间）',
    use_cases: ['日常追剧与网页浏览', '预算 ¥15–¥25/月的个人主力'],
    key_points: [
      '三网接入均衡，尤其改善移动/铁通用户直连海外绕路问题。',
      '配合 VLESS-Reality 或 Hysteria 2 可显著提升公网段抗丢包能力。',
    ],
    limitations: [
      '中转机至海外落地段仍可能经过公网，极端网络波动时期稳定性略逊于纯 IEPL/IPLC。',
    ],
    updated_at: '2026-12-05',
  },
  {
    slug: 'cn2',
    name: 'CN2 GT / CN2 GIA 优化线路',
    category: 'line',
    osi_layer: '网络层（中国电信下一代承载网 AS4809）',
    direct_answer:
      'CN2 是中国电信提供的优质国际骨干网。其中 CN2 GIA（Global Internet Access）去程与回程均走 AS4809 独立通道，晚高峰丢包率极低；而 CN2 GT 仅部分路径走 CN2，晚高峰仍可能受 163 骨干网拥堵波及。',
    latency_range: '美西 CN2 GIA 约 130–160ms；香港 CN2 GIA 约 20–35ms',
    anti_blocking: '中等（属公网优质路由，仍需强加密协议配合）',
    cost_level: '中高（带宽单价显著高于普通直连）',
    use_cases: ['电信宽带用户直连美西/香港', '自建 VPS 节点优选'],
    key_points: [
      '选购时务必区分 CN2 GIA 与 CN2 GT，两者晚高峰表现差距很大。',
      '联通用户通常对应 AS9929 / AS10099，移动用户对应 CMIN2。',
    ],
    limitations: [
      '单向或双向高带宽采购成本高，商业机场大规模使用往往不如 BGP 中转+专线灵活。',
    ],
    updated_at: '2026-12-05',
  },
  {
    slug: 'transit',
    name: '公网中转（Transit / Relay）',
    category: 'line',
    osi_layer: '传输层 / 应用层流量转发',
    direct_answer:
      '公网中转利用国内带宽充足的服务器作为跳板，将客户端流量加密转发至海外落地节点。相比本地直接连接海外 VPS，能有效规避家庭宽带国际出口 QOS 与路由绕远。',
    latency_range: '视国内入口与海外落地物理距离而定，通常 30–180ms',
    anti_blocking: '中等',
    cost_level: '低至中等',
    use_cases: ['性价比机场主力线路', '改善本地宽带直连海外丢包'],
    key_points: ['成本远低于物理专线，是经济型与中端机场的常见架构。'],
    limitations: ['国内中转机本身若遭遇端口扫描或限速，会影响整组节点可用性。'],
    updated_at: '2026-12-05',
  },
  {
    slug: 'direct',
    name: '普通国际直连（163 / 普通公网）',
    category: 'line',
    osi_layer: '公网普通路由',
    direct_answer:
      '直连线路指客户端不经任何国内中转或专线，直接连接海外服务器 IP。白天非高峰期可能跑满带宽，但晚高峰（20:00–23:00）极易出现高丢包、高延迟与速度骤降。',
    latency_range: '昼夜波动极大（50ms 至 400ms+）',
    anti_blocking: '较弱（极度依赖 Hysteria 2 / VLESS-Reality 等新协议抗封锁）',
    cost_level: '极低（常见于 ¥10 以下入门机场或个人自建）',
    use_cases: ['极低预算应急备用', '非晚高峰时段轻度查阅'],
    key_points: ['配合基于 QUIC 的 Hysteria 2 协议可在一定程度上对抗公网丢包。'],
    limitations: ['晚高峰体验不可控，不适合稳定办公或 4K 流媒体。'],
    updated_at: '2026-12-05',
  },
  {
    slug: 'latency-packet-loss',
    name: '网络延迟（Latency）与丢包率（Packet Loss）',
    category: 'metric',
    osi_layer: '全栈传输指标',
    direct_answer:
      '延迟决定“点击后多久开始响应”，丢包率决定“网页是否转圈、视频是否缓冲”。在代理体验中，低丢包率（<1%）往往比单纯追求极低延迟更重要。',
    latency_range: '港台 15–50ms / 日新 45–90ms / 美西 130–180ms',
    anti_blocking: '不适用（性能指标）',
    cost_level: '不适用',
    use_cases: ['节点筛选与排障', '区分假高速与真稳定'],
    key_points: [
      '客户端里的 ICMP Ping 延迟不能代表真实代理可用性，应以 HTTP/HTTPS 真连接延迟（URL-Test）为准。',
      '物理光速限制了地理距离下限，例如国内连美西不可能出现 30ms 的真实延迟。',
    ],
    limitations: ['单次测速仅反映瞬时状态，必须观察晚高峰连续采样。'],
    updated_at: '2026-12-05',
  },
  {
    slug: 'evening-peak',
    name: '晚高峰体验（20:00–23:00 拥堵机制）',
    category: 'metric',
    osi_layer: '骨干网出口与节点并发',
    direct_answer:
      '晚高峰（通常为北京时间 20:00–23:00）是全网家庭宽带国际访问并发最高的时段，也是检验机场是否“真专线、未超售”的唯一试金石。',
    latency_range: '优质专线几乎无波动；普通直连可飙升 2–5 倍',
    anti_blocking: '不适用',
    cost_level: '不适用',
    use_cases: ['购买新机场后的首日验收测试'],
    key_points: [
      '测试新机场务必在 20:30–22:30 进行 4K 视频单线程拖动与网页并发测试。',
      '白天跑满千兆但晚上卡成 PPT，通常是直连线路拥堵或严重超售的典型信号。',
    ],
    limitations: ['不同城市运营商在晚高峰的国际出口策略存在差异。'],
    updated_at: '2026-12-05',
  },
  {
    slug: 'node-multiplier',
    name: '节点流量倍率（Multiplier）计费机制',
    category: 'metric',
    osi_layer: '机场计费策略',
    direct_answer:
      '节点倍率是机场平衡不同成本线路流量的计费系数。例如使用 2x 倍率节点下载 1GB 文件，后台会扣除 2GB 套餐流量；使用 0.5x 倍率节点则仅扣除 0.5GB。',
    latency_range: '常见倍率范围 0.1x – 5x',
    anti_blocking: '不适用',
    cost_level: '直接影响每 GB 实际单价',
    use_cases: ['计算真实套餐性价比', '大流量下载省流选择'],
    key_points: [
      'IEPL/IPLC 专线或冷门原生 IP 节点常设 1.5x–3x 倍率以覆盖高昂成本。',
      '评估套餐是否划算，不能只看标称总流量，还要看常用主力节点的倍率。',
    ],
    limitations: ['部分机场不会在购买前公开所有节点的具体倍率表。'],
    updated_at: '2026-12-05',
  },
  {
    slug: 'protocols',
    name: '主流代理协议对比（SS / Trojan / VLESS / Hysteria 2）',
    category: 'protocol',
    osi_layer: '传输层 / 表示层加密协议',
    direct_answer:
      '2026 年主流机场与自建生态中，Shadowsocks (AEAD) 常配合 IEPL 专线实现极低开销转发；Trojan 与 VLESS-Reality 擅长在公网模拟正常 TLS 流量抗探测；Hysteria 2 基于 QUIC/UDP，擅长在恶劣丢包网络下强行拉高吞吐。',
    latency_range: '取决于底层线路，协议本身开销差异在毫秒级',
    anti_blocking: 'VLESS-Reality ≈ Trojan ≈ Hysteria 2 > 传统 VMess',
    cost_level: '开源免费协议',
    use_cases: ['客户端兼容选型', '针对运营商 UDP QOS 切换协议'],
    key_points: [
      '如果所在地区运营商对 UDP 限速（QoS）严重，Hysteria 2 可能表现不佳，应切回 TCP 系（Trojan / VLESS-Reality）。',
      '使用前确认客户端版本支持对应协议（如 Clash Verge Rev / sing-box 支持最全）。',
    ],
    limitations: ['协议本身不能突破物理线路拥堵，好协议需配合好线路。'],
    updated_at: '2026-12-05',
  },
];

export function getNetworkTopicBySlug(slug: string): NetworkTopic | undefined {
  return NETWORK_TOPICS.find((t) => t.slug === slug);
}
