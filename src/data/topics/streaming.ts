import type { SectionTopicItem } from './types';

export const STREAMING_TOPICS: SectionTopicItem[] = [
  {
    section: 'streaming',
    slug: 'netflix',
    title: 'Netflix VPN 解锁原理与仅显示自制剧排查',
    description: '深度解析 Netflix 非自制剧完整解锁与 Originals 自制剧降级的底层判定逻辑，以及节点选区、DNS 解锁与 4K 播放条件。',
    directAnswer:
      '如果 Netflix 登录正常但只能搜到自制剧（Originals，例如《怪奇物语》），搜不到第三方版权剧集，说明当前节点 IP 已被 Netflix 识别为普通机房代理并触发“版权降级”。解决方法是切换至服务商明确标注支持 Netflix 非自制剧解锁或原生 IP 的专线节点，并确保客户端规则完整接管 Netflix 全部关联域名。',
    points: [
      'Netflix 的 IP 检测分为三个级别：完全封锁（提示使用代理）、仅自制剧（版权降级）以及全片库非自制剧完整解锁。',
      '新加坡、香港、台湾、日本与美国地区的片库版权和中文字幕覆盖差异极大，港台新节点通常拥有最全的繁简中文字幕。',
      '现代高端专线机场大多采用“原生住宅/商业落地 IP”或“后端 DNS 流媒体解锁”实现全节点完整解锁，无需用户手动折腾。',
      '能否稳定播放 Netflix 4K 杜比视界不仅取决于代理带宽（需 25Mbps+ 稳定单线程），还取决于浏览器/设备的 DRM 硬件解密等级。',
    ],
    sections: [
      {
        id: 'netflix-detection-levels',
        heading: 'Netflix 为什么会“只显示自制剧”？读懂版权与代理风控机制',
        paragraphs: [
          'Netflix 在全球 190 多个国家和地区运营，但不同地区的第三方影视版权（例如华纳、索尼、派拉蒙以及各地区动漫与热播韩剧）是按地域独立采购的。为了履行版权方协议，Netflix 部署了全球最成熟的代理与 VPN 识别库，核心依据包括出口 IP 的 ASN 归属（是否为数据中心机房）、IP 历史并发账号数以及 DNS 解析位置。',
          '早期 Netflix 遇到机房 IP 会直接弹出“You seem to be using an unblocker or proxy”报错并禁止播放；近年来策略改为更隐蔽的“软降级”——账号依然能登录、页面依然能打开，但片库会被自动过滤，只剩下 Netflix 自己拥有全球版权的自制剧（Netflix Originals），所有热门第三方版权电影、美剧和日漫都会悄无声息地消失。',
          '验证当前节点是否真正完整解锁非常简单：在 Netflix 搜索栏里搜索《老友记（Friends）》、《绝命毒师（Breaking Bad）》或当地热门第三方版权剧。如果能搜到并点击正常起播，说明属于完整的非自制剧解锁；如果搜索结果里完全找不到，只推荐一堆 Netflix 自制片，就说明该节点仅停留在“自制剧降级”状态，需要切换节点。',
        ],
        table: {
          headers: ['地区节点', '中文字幕覆盖度', '片库特色', '典型延迟（专线）'],
          rows: [
            ['香港 / 台湾', '极高（几乎全片库含中字）', '华语院线、港台剧、同步日漫与韩剧最全', '25–55 ms'],
            ['新加坡', '高（大量简繁中文字幕）', '欧美热门剧集与亚洲内容兼顾，稳定性极佳', '45–75 ms'],
            ['日本', '中低（以日英字幕为主）', '全球最全的日本动漫、日剧与本土电影片库', '45–80 ms'],
            ['美国', '中等（主流大剧含中字）', '欧美经典电影、美剧与喜剧专场规模最大', '130–180 ms'],
          ],
        },
      },
      {
        id: 'dns-unlock-vs-native-ip',
        heading: '原生 IP 解锁与后端 DNS 解锁的区别及体验对比',
        paragraphs: [
          '主流专线机场（例如全站主推的边缘节点 EdgeNova，其全线 IPLC 专线与 200+ 节点均针对 Netflix、Disney+ 等主流流媒体做了专项解锁优化）通常采用两种技术路线实现完整片库解锁：原生落地 IP 与后端 DNS 流媒体解锁。',
          '原生落地 IP 是指机场在新加坡、日本、台湾等地直接租用 IP 归属地与机房完全一致、且尚未被 Netflix 拉黑的纯净 IP 段。这种方案延迟最低、路由最短，但单 IP 成本高且一旦涌入过多高并发用户，仍存在被 Netflix 周期性更新识别库误杀的风险。',
          '后端 DNS 解锁则是机场在海外落地机房内部配置智能分流：平时普通网页流量直出，当检测到请求发往 `netflix.com`、`nflxvideo.net`、`nflxso.net` 等流媒体域名时，在服务端透明转发给专门维护的高纯净度解锁落地机。对用户而言完全无感，且即使某一批解锁 IP 失效，机场运维只需在后端秒级切换即可恢复全线节点解锁，稳定率反而极高。',
        ],
        bullets: [
          '在 Clash Verge Rev 或 Shadowrocket 中，请确保流媒体策略组（Netflix / Streaming）已将 `netflix.com`、`netflix.net`、`nflximg.net`、`nflxvideo.net`、`nflxso.net` 全部纳入同一地区节点。',
          '如果客户端使用了“负载均衡（load-balance）”策略组，播放视频时视频分片请求可能被分散到多个不同 IP，直接触发 Netflix 播放报错（M7111-5059），务必改为单节点固定选择。',
          '使用 Chrome 浏览器观看 Netflix 时默认受限于 Widevine L3 最高仅 720p；Windows 用户请使用 Microsoft Edge 或微软商店 Netflix 客户端，macOS 用户请使用 Safari 才能原生解锁 4K 杜比视界。',
        ],
      },
      {
        id: '4k-playback-and-tv-setup',
        heading: '电视盒子（Apple TV / Android TV）与 4K HDR 流畅播放要点',
        paragraphs: [
          '越来越多家庭用户喜欢在客厅电视上用 Apple TV、Shield TV 或自带系统的智能电视观看 Netflix 4K HDR。电视端追剧对网络有两项硬指标：第一是晚高峰稳定单线程速度需达到 25–40Mbps（Netflix 4K 最高码率约 15–18Mbps，需预留缓冲余量）；第二是设备本身的代理接管方式。',
          'Apple TV（tvOS 17 及以上）现在已原生支持 VPN 类客户端（如 Stash、Shadowrocket TV 版或 Surge for Apple TV），直接导入机场订阅并选择港/台/新专线节点即可，无需再单独折腾旁路由；而普通 Android TV 或游戏主机（PS5/Xbox）则推荐在局域网路由器（OpenWrt / 软路由）上运行 Mihomo/OpenClash，统一接管客厅设备流量。',
          '需要特别提醒的是，Netflix 近年来推行“同户装置（Household）”限制策略。如果在短时间内多个不同家庭宽带、不同国家 IP 频繁共享同一个 Netflix 账号，电视端可能会弹出同户验证。保持常用节点地区稳定（例如全家统一固定在新加坡或台湾专线节点）能大幅减少异常验证弹窗。',
        ],
      },
    ],
    checklist: [
      '在 Netflix 中搜索第三方版权剧集（如《老友记》或热门日漫），确认并非仅显示自制剧',
      '将 Netflix 策略组固定指向单一港/台/新/日解锁节点，切勿开启多节点负载均衡',
      '电脑端观看 4K 请使用 Windows Edge / macOS Safari，避免 Chrome 受 DRM 限制锁死 720p',
      '确保晚高峰单线程带宽稳定在 25Mbps 以上，优先使用全线 IPLC/IEPL 专线节点',
      '电视端（Apple TV / Android TV）保持固定地区节点，降低触发同户验证的频率',
    ],
    faqs: [
      {
        question: '为什么节点切换后，Netflix 手机 App 里显示的还是上一个国家的片库？',
        answer: 'Netflix App 会缓存地区会话和片库索引。切换节点后，必须彻底杀掉 App 后台进程（上划关闭）再重新打开，才能刷新为新地区的片库。',
      },
      {
        question: '看 Netflix 4K 一个小时大概消耗多少机场流量？',
        answer: 'Netflix 官方标注 1080p 高清每小时约消耗 3GB 流量，4K 超高清（UHD）每小时约消耗 7GB 流量。如果每天看 2 小时 4K，建议选择月流量 150GB 以上且为 1x 倍率的专线套餐。',
      },
    ],
    relatedLinks: [
      { label: 'Netflix 与 Disney+ 完整流媒体指南', href: '/streaming/netflix-disney-streaming-guide/' },
      { label: '原生 IP 与家宽 IP 区别', href: '/streaming/native-ip/' },
      { label: '全站品牌数据库', href: '/brands/' },
    ],
    updatedAt: '2026-12-06',
  },
  {
    section: 'streaming',
    slug: 'disney-plus',
    title: 'Disney+ 地区限制与节点兼容性说明',
    description: '全面排查 Disney+ 打开白屏、Error 73 地区不可用、Error 83 设备不兼容以及港台/新/美区片库与字幕差异。',
    directAnswer:
      'Disney+ 对广播 IP 与代理特征的校验比 Netflix 更直接，一旦节点未被正确识别为授权地区，就会直接白屏、无限转圈或弹出 Error 73（服务在您所在地区不可用）。解决核心是：选择支持 Disney+ 解锁的香港、台湾、新加坡、日本或美国专线节点，并确保分流规则完整包含 disneyplus.com、bamgrid.com 与 disney-plus.net。',
    points: [
      'Disney+ 仅在特定授权国家/地区提供服务，且其底层鉴权由 Bamtech（bamgrid.com）独立完成，漏分流任意子域名都会导致登录白屏。',
      'Error 73 代表出口 IP 被判定为未开放地区或已被拉黑的机房代理；Error 83 通常与浏览器 DRM 插件或客户端 TLS 拦截有关。',
      '香港、台湾与新加坡区的 Disney+ 完整包含 Star 成人影视专区与丰富中文字幕，体验与片库完整度显著优于部分欧美区（美区不含 Star 专区）。',
      '使用边缘节点（EdgeNova）等明确支持 Disney+ 解锁的全线 IPLC 专线，并关闭客户端 IPv6 泄漏，即可在桌面端与电视端稳定播放 4K IMAX Enhanced 内容。',
    ],
    sections: [
      {
        id: 'disney-error-codes',
        heading: 'Disney+ 常见报错代码（Error 73 / 42 / 83 / 白屏）全解析',
        paragraphs: [
          '与 Netflix 遇到机房 IP 时“仅显示自制剧”的温和做法不同，Disney+ 的风控策略非常强硬：只要出口 IP 被其风控引擎判定为非授权地区或高风险数据中心，首页会直接拒绝加载，表现为浏览器无限转圈、空白蓝屏，或者直接弹出 Error 73。',
          '很多用户明明切到了“香港”或“新加坡”节点依然报 Error 73，背后通常有三个隐蔽原因：第一，该节点的 IP 虽然地理上位于香港，但在 MaxMind 或 Disney 内部地理库中被错误归类或已被批量拉黑；第二，客户端分流规则太旧，只代理了 `disneyplus.com`，却漏掉了核心鉴权与流媒体分发域名 `bamgrid.com`、`dssott.com` 和 `disney-plus.net`，导致主页面和鉴权接口走了不同 IP；第三，本地宽带的 IPv6 流量泄漏，让 Disney+ 看到了真实国内归属地。',
        ],
        table: {
          headers: ['错误代码 / 现象', '典型含义', '对应排障方法'],
          rows: [
            ['Error 73', '地区不可用或代理 IP 被拦截', '切换已验证支持 Disney+ 解锁的港/台/新/日节点 + 清理 Cookie'],
            ['打开页面纯蓝屏 / 无限转圈', 'bamgrid.com 等关联域名漏分流或被拦截', '更新客户端规则集，关闭广告拦截插件，开启 TUN 模式'],
            ['Error 42', '网络连接中断或服务暂时不可达', '检查晚高峰节点丢包率，更换低延迟专线节点'],
            ['Error 83', '设备兼容性或 DRM 校验失败', '更新浏览器/App，关闭代理客户端的 MITM 解密或换用 Edge/Safari'],
          ],
        },
      },
      {
        id: 'region-catalog-differences',
        heading: '港台、新加坡、日本与美区片库怎么选？为什么多数人首选港新？',
        paragraphs: [
          'Disney+ 账号支持全球漫游（大部分地区的订阅在切换节点后会自动加载当地片库），但不同地区的片库内容与字幕体验差别很大。',
          '对于中文用户，香港、台湾与新加坡节点是体验最好的三大区域。这三个地区不仅全面覆盖迪士尼动画、皮克斯、漫威、星球大战与国家地理，还免费内置了“Star”综合频道（包含大量福克斯、FX、Hulu 出品的优质美剧与院线大片），并且几乎所有新上线剧集都同步提供精准的繁体或简体中文字幕。',
          '相比之下，美国区由于 Hulu 在北美独立运营，普通美区 Disney+ 订阅里不包含大量 Star 频道的成人向剧集；日本区虽然独占了大量热门日本动画新番（如部分迪士尼独占番剧），但中文字幕覆盖率较低。因此，日常追剧建议将 Disney+ 策略组默认锁定在新加坡或香港解锁节点，仅在追特定日漫独占番时临时切换至日本节点。',
        ],
        bullets: [
          '在 Clash Verge Rev / Mihomo 中，推荐直接使用维护活跃的 `Disney` 规则集（Rule-Provider），完整覆盖 `disneyplus.com`、`bamgrid.com`、`disney-plus.net`、`dssott.com`、`cdn.registerdisney.go.com` 等全部关联域名。',
          '注意广告拦截器（如 AdGuard、uBlock Origin 或路由器去广告插件）有时会误杀 Disney+ 的遥测与授权域名，导致点击播放后一直转圈，务必将上述域名加入白名单。',
          '切换地区节点后，浏览器请清理站点 Cookie 或使用无痕窗口重新登录；移动端与 Apple TV 请彻底关闭 App 后台进程后重启。',
        ],
      },
      {
        id: '4k-imax-and-bandwidth',
        heading: '流畅播放 4K IMAX Enhanced 与杜比全景声的带宽及设备要求',
        paragraphs: [
          'Disney+ 的视频码率在主流流媒体平台中偏高，尤其是支持 IMAX Enhanced 画幅与 Dolby Vision（杜比视界）+ Dolby Atmos（杜比全景声）的漫威与星战大片，瞬时码率经常突破 20–25Mbps。',
          '如果使用普通公网直连节点在晚高峰观看，极易出现画质自动降级到 720p 模糊画面或频繁卡顿。建议搭配全线 IPLC/IEPL 物理专线（如全站主推的边缘节点 EdgeNova），确保晚高峰单线程速率稳定维持在 35Mbps 以上。设备方面，Apple TV 4K、Shield TV 与主流智能电视原生 App 是释放 4K 杜比视界的最佳载体；电脑网页端受限于浏览器 DRM 策略，通常最高仅支持 720p–1080p，建议大屏观影优先使用电视盒子或平板官方 App。',
        ],
      },
    ],
    checklist: [
      '确认分流规则已完整覆盖 disneyplus.com、bamgrid.com、disney-plus.net 与 dssott.com',
      '将 Disney+ 策略组固定指向支持解锁的香港、台湾或新加坡专线节点',
      '在代理客户端关闭或完整接管 IPv6，防止真实归属地泄漏触发 Error 73',
      '将 Disney+ 相关域名加入浏览器广告拦截与路由器去广告白名单',
      '切换节点地区后彻底重启 App 或清理浏览器站点 Cookie 再验证片库',
    ],
    faqs: [
      {
        question: '为什么同一个节点能解锁 Netflix，打开 Disney+ 却报 Error 73？',
        answer: '两家平台使用的 IP 地理数据库与代理风控列表完全独立。某些机房 IP 尚未被 Netflix 封禁，但已经被 Disney+ 拉黑。请切换服务商明确标注支持 Disney+ 解锁的节点，或向工单反馈更新该地区的解锁路由。',
      },
      {
        question: 'Disney+ 网页端画质总是很模糊，怎么调到 4K？',
        answer: 'Disney+ 对电脑网页端有严格的版权保护限制，Chrome/Firefox 通常被限制在 720p，Windows Edge 和 macOS Safari 最高约 1080p。想要体验完整的 4K 杜比视界与 IMAX Enhanced，必须使用 Apple TV、Android TV、PS5/Xbox 或智能电视自带的官方客户端。',
      },
    ],
    relatedLinks: [
      { label: '流媒体解锁完整长文指南', href: '/streaming/netflix-disney-streaming-guide/' },
      { label: 'Netflix 自制剧降级排查', href: '/streaming/netflix/' },
      { label: '边缘节点品牌档案', href: '/brands/edgenova/' },
    ],
    updatedAt: '2026-12-06',
  },
  {
    section: 'streaming',
    slug: 'youtube',
    title: 'YouTube 4K/8K 播放缓冲与晚高峰降速优化',
    description: '从带宽需求、单线程吞吐瓶颈、运营商 QUIC/UDP 晚高峰限速到解码与缓存设置，全面解决 YouTube 4K/8K 卡顿转圈问题。',
    directAnswer:
      'YouTube 流畅播放 4K 60fps 视频需要 25–40Mbps 以上持续单线程带宽，8K 60fps 则需要 80–120Mbps 以上。如果你在晚高峰遇到进度条加载慢或频繁转圈，请依次排查：1）右键打开“详细统计信息”查看真实 Connection Speed；2）关闭浏览器的 Experimental QUIC（规避运营商 UDP 限速）；3）切换至 IEPL/IPLC 专线节点避开公网出口拥堵。',
    points: [
      'YouTube 视频播放右键选择“详细统计信息（Stats for nerds）”，其中的 Connection Speed（连接速度）是衡量节点真实单线程视频吞吐的金标准。',
      'Chrome 与 Edge 默认优先通过 QUIC（基于 UDP 443 端口）拉取 YouTube 视频流，而国内部分宽带运营商在晚高峰对 UDP 存在严格 QoS 限速，禁用 QUIC 往往立竿见影。',
      'YouTube 本身几乎不封锁机房 IP，因此观看 4K/8K 只需优先挑选离自己物理距离最近、带宽冗余最大的香港、台湾、新加坡或日本专线节点。',
      '部分老旧电脑或轻薄本播放 4K/8K AV1/VP9 视频卡顿并非网速慢，而是本地 CPU 软解跑满导致掉帧（Dropped Frames），需开启硬件加速。',
    ],
    sections: [
      {
        id: 'read-stats-for-nerds',
        heading: '第一步：学会看懂 YouTube“详细统计信息”，精准区分网络卡顿与硬件掉帧',
        paragraphs: [
          '当 YouTube 4K 视频卡顿时，很多用户第一反应是“机场节点不行”，但实际排查中大约有三成卡顿其实是浏览器硬件解码或本地 QUIC 协议冲突造成的。想要一眼看穿真相，只需在正在播放的 YouTube 视频画面上点击鼠标右键，选择最底部的“详细统计信息（Stats for nerds）”。',
          '弹出的半透明面板里，只需要重点盯住三行核心指标：第一行是 **Connection Speed（连接速度）**，单位通常是 Kbps（例如 50000 Kbps 约等于 50 Mbps）。4K 30fps 视频至少需要 20000–25000 Kbps，4K 60fps HDR 需要 35000–50000 Kbps，8K 60fps 则需要 100000 Kbps 以上才能做到拖动进度条秒开。',
          '第二行是 **Buffer Health（缓冲健康度）**，它显示当前已提前缓存好的视频秒数。如果 Connection Speed 很高但 Buffer Health 始终卡在 0–2 秒，说明链路存在严重的间歇性丢包或代理客户端连接池异常。',
          '第三行是 **Frames（帧数 / Dropped 丢帧数）**。如果你看到 Connection Speed 高达 80000 Kbps、Buffer Health 也有 30 秒，但 Dropped 丢帧数字不断飙升，这与 VPN 网速毫无关系，而是你的电脑显卡不支持 AV1/VP9 硬件解码，CPU 满载导致画面掉帧。',
        ],
        table: {
          headers: ['目标清晰度', '最低稳定连接速度（Connection Speed）', '拖动秒开推荐速度', '每小时约耗流量'],
          rows: [
            ['1080p 60fps', '8,000–12,000 Kbps (8–12 Mbps)', '20,000+ Kbps', '约 1.5–2.5 GB'],
            ['2K (1440p) 60fps', '15,000–20,000 Kbps (15–20 Mbps)', '35,000+ Kbps', '约 3.5–4.5 GB'],
            ['4K (2160p) 60fps HDR', '30,000–45,000 Kbps (30–45 Mbps)', '60,000–100,000+ Kbps', '约 7–12 GB'],
            ['8K (4320p) 60fps', '80,000–120,000 Kbps (80–120 Mbps)', '150,000–250,000+ Kbps', '约 20–35 GB'],
          ],
        },
      },
      {
        id: 'disable-quic-and-udp-qos',
        heading: '第二步：禁用浏览器 QUIC 协议，破解晚高峰 UDP 限速魔咒',
        paragraphs: [
          '这是解决 YouTube 晚高峰莫名降速最立竿见影的实战技巧。Google 为 YouTube 全面部署了 HTTP/3（QUIC）传输协议，底层跑在 UDP 443 端口上。在海外无限制网络环境中，QUIC 能减少握手延迟；但在国内复杂的宽带环境下，不少省市的电信、联通或移动运营商会在 20:00–23:00 晚高峰对大流量的 UDP 数据包实施激进的 QoS 限速或随机丢弃。',
          '结果就是：浏览器通过代理软件发送了大量 UDP/QUIC 视频请求，在本地宽带第一跳就被运营商限速，哪怕你买的是顶级 IEPL 专线，Connection Speed 也可能被压死在 3000–8000 Kbps，连 1080p 都卡顿。',
          '验证和修复只需要 10 秒钟：在 Chrome 或 Edge 地址栏输入 `chrome://flags/#enable-quic`（Edge 输入 `edge://flags/#enable-quic`），将 **Experimental QUIC protocol** 从 Default 改为 **Disabled**，然后点击右下角 Relaunch 重启浏览器。禁用后，YouTube 会自动回落到稳定且不受 UDP 限速影响的 TCP HTTPS 传输，很多用户反馈重启后 Connection Speed 直接从 8000 Kbps 飙升至 100000+ Kbps。',
        ],
        bullets: [
          '如果你使用的是 Clash Verge Rev / Mihomo，也可以在规则集顶部添加一条 `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT` 规则，强制所有客户端（包括手机 YouTube App）放弃 QUIC 回落到 TCP，彻底绕开 UDP QoS 限速。',
          '部分老旧电脑播放 YouTube 4K 卡顿时，可在浏览器扩展商店安装 h264ify 或在 YouTube 设置 -> 播放和性能中关闭“首选 AV1”，强制使用兼容性更好的硬件解码格式。',
          '切勿在看 4K 视频时将 YouTube 挂在延迟 200ms 以上的欧美冷门节点上；优先选择物理距离更近的香港、台湾、新加坡或日本专线节点（如边缘节点 EdgeNova 的全线 IPLC 港/日/新节点），往返延迟低、TCP 窗口爬升快，拖动进度条几乎零等待。',
        ],
      },
      {
        id: 'evening-peak-route-choice',
        heading: '第三步：晚高峰线路选型与路由器/多端观看优化',
        paragraphs: [
          '如果你已经排除了本地硬件解码和 QUIC/UDP 限速，但每天晚上 9 点 Connection Speed 依然跌破 15000 Kbps，那么问题就出在节点线路本身：普通公网直连或超售中转线路在晚高峰已经塞满。',
          '真正想实现“晚高峰 4K/8K 随拖随播”，应优先选择全线 IPLC/IEPL 物理专线架构的服务。因为专线走内网跨境通道，不受公网国际出口拥堵影响，且像边缘节点（EdgeNova）等全节点 1x 倍率套餐在看高码率视频时不会额外扣除双倍流量，性价比和观影自由度都高得多。',
        ],
      },
    ],
    checklist: [
      '打开 YouTube 视频右键“详细统计信息”，核查 Connection Speed 与 Dropped Frames 判断是网速还是解码瓶颈',
      '在 Chrome/Edge 的 flags 设置中禁用 Experimental QUIC protocol，规避运营商晚高峰 UDP 限速',
      '在 Clash/Mihomo 中优先选择物理距离近的港/台/新/日专线节点承载 YouTube 流量',
      '确保浏览器已开启硬件加速，老旧设备可在 YouTube 设置中关闭 AV1 软解',
      '若晚高峰仍持续低于 20000 Kbps，建议切换至全线 IPLC/IEPL 专线服务实测对比',
    ],
    faqs: [
      {
        question: '禁用浏览器的 QUIC 协议会影响其他网站正常访问吗？',
        answer: '完全不会。禁用 QUIC 只是让浏览器回落到成熟稳定的 TCP TLS（HTTP/2）协议，所有网站均 100% 兼容，在存在 UDP 限速的宽带环境下反而会更稳更快。',
      },
      {
        question: '为什么手机看 YouTube 4K 很流畅，电脑连同一个 Wi-Fi 却很卡？',
        answer: '常见原因有两个：一是电脑端浏览器默认走了 QUIC 遇到限速或安装了冲突插件；二是电脑显示器分辨率高且浏览器默认拉取 AV1 编码的 4K 流导致 CPU 软解掉帧。按上述两步排查即可快速解决。',
      },
    ],
    relatedLinks: [
      { label: '晚高峰拥堵机制深度解析', href: '/network/evening-peak/' },
      { label: '高速 VPN 与专线机场指南', href: '/vpn-recommend/fast-vpn/' },
      { label: '晚高峰速度下降诊断', href: '/diagnostics/evening-peak-slow/' },
    ],
    updatedAt: '2026-12-06',
  },
  {
    section: 'streaming',
    slug: 'native-ip',
    title: '原生 IP、家宽 IP 与广播 IP 的区别',
    description: '系统科普原生 IP、住宅家宽 IP（ISP/Residential）与机房广播 IP 的技术差异，帮你判断哪些场景真的需要多花钱买原生或家宽 IP。',
    directAnswer:
      '简单区分三者：原生 IP 指 IP 注册归属国家与服务器实际所在机房一致；广播 IP 指将他国 IP 段通过 BGP 广播到当前机房使用；家宽 IP（住宅 IP）则归属当地民用宽带运营商（ISP）ASN，风控信任度最高。日常浏览和看 YouTube 无需纠结 IP 类型，但针对 Netflix 非自制剧、TikTok 运营、Claude 主力防封与跨境电商后台，原生或家宽 IP 的价值就非常突出。',
    points: [
      '原生 IP（Native IP）与广播 IP（Broadcast IP）的区别在于 WHOIS 注册国家与物理机房位置是否一致，直接影响流媒体与地区服务的地理判定。',
      '住宅家宽 IP（Residential / ISP IP）在 ASN 数据库中被标记为普通家庭宽带而非数据中心（Hosting/IDC），最不容易触发 TikTok 0 播放、Claude 封号或银行风控。',
      '绝大多数机场提供的都是“机房原生 IP”或“机房 IP + DNS 解锁”；真正的独享静态家宽 IP 成本高昂，仅建议在有明确商业或防封刚需时按需采购。',
      '不要盲目相信某些低价宣传的“全节点双 ISP 独享家宽”，学会用 ipinfo.io、ip-api.com 与 Scamalytics 自行核验 ASN 类型与风控评分。',
    ],
    sections: [
      {
        id: 'three-ip-types-compared',
        heading: '一表读懂：机房广播 IP、机房原生 IP 与住宅家宽 IP 的核心差异',
        paragraphs: [
          '在选购 VPN、机场或跨境电商网络方案时，“原生 IP”“双 ISP”“纯净家宽”“广播 IP”是最常出现的专业术语，同时也是营销话术重灾区。要避免花冤枉钱，必须从互联网基础资源分配（RIR 区域互联网注册机构与 ASN 自治系统号）的底层逻辑把它们彻底分清。',
          '全球 IPv4 地址早已枯竭，各大云厂商和机房为了扩充地址池，经常从其他地区（例如美国 ARIN 或欧洲 RIPE）购买或租用闲置 IP 段，然后通过 BGP 协议广播到香港、新加坡或日本的服务器上使用，这就是**广播 IP**。广播 IP 用来上 Google、看 YouTube、拉 GitHub 速度完全不受影响，但由于其历史注册地在别的国家，Netflix、Disney+ 或 Google 定位库经常会“认错国家”或直接将其判定为机房代理。',
          '**原生 IP**则是指 IP 的注册国家与服务器物理所在地完全一致（例如日本 APNIC 注册的 IP 用在东京机房）。原生机房 IP 在流媒体解锁和地区服务识别上表现明显优于广播 IP，但它依然归属于数据中心（Data Center / Hosting）ASN，面对 TikTok 运营、Claude 严格风控或欧美金融支付风控时，依然容易被识别为机房服务器流量。',
          '**住宅家宽 IP（Residential / ISP IP）**则归属于当地真实的民用宽带运营商（例如美国 AT&T、Comcast，日本 NTT 民用宽带，台湾中华电信 HiNet）。在风控系统的视角里，来自家宽 IP 的流量与当地普通居民在家上网几乎没有区别，因此信任度最高。',
        ],
        table: {
          headers: ['IP 类型', 'ASN 归属特征', '典型流媒体/AI/电商表现', '市场参考成本', '适用场景'],
          rows: [
            ['机房广播 IP', 'Data Center（注册国 ≠ 机房国）', '易触发 Netflix 仅自制剧、Google 定位漂移', '最低（普通机场常见）', '日常查资料、GitHub、YouTube 4K'],
            ['机房原生 IP', 'Data Center（注册国 = 机房国）', '较好解锁 Netflix / Disney+ / ChatGPT', '中等（优质专线机场主力）', '追剧、ChatGPT/Gemini、综合日常主力'],
            ['静态住宅 / ISP IP', 'ISP / Consumer（民用宽带属性）', '极高信任度，适配 TikTok、Claude、跨境店铺', '较高（通常按单 IP 单独计费）', 'TikTok 运营、外贸独立站、重度 Claude 防封'],
          ],
        },
      },
      {
        id: 'how-to-verify-ip',
        heading: '如何自己 30 秒验证当前节点的 IP 属性与纯净度？',
        paragraphs: [
          '商家页面上写了“原生家宽”并不代表真实如此。你可以连接节点后，用浏览器无痕窗口打开以下几类公开查询工具，30 秒内就能自己验明正身：',
          '第一，查看 ASN 与类型（Usage Type）：访问 `ipinfo.io` 或 `ping0.cc`，重点观察 `type` 或 `ASN` 字段。如果显示为 `hosting` 或云厂商名称（如 DigitalOcean、AWS、Vultr、Cloudflare、DMIT、RackNerd 等），那么无论速度多快，它都属于数据中心机房 IP；只有当 ASN 与公司字段均显示为民用宽带运营商（`isp`），才属于双 ISP 住宅属性。',
          '第二，核对注册地与实际位置：对比 WHOIS 国家与物理延迟。如果一个标称“日本”的节点延迟只有 35ms（明显在香港），或者 WHOIS 显示在美国，就属于典型的拉取或广播 IP。',
          '第三，检查风控与滥用评分：通过 `scamalytics.com/ip` 或直接测试访问 Google 搜索是否频繁弹出人机验证码（reCAPTCHA）。如果在 Google 正常搜索关键词就跳验证码，说明该共享 IP 近期并发量过高，纯净度已经下降。',
        ],
        bullets: [
          '不要盲目迷信“越贵的 IP 越好”：家宽 IP 往往受限于当地民用宽带的上行带宽与路由绕路，直连延迟和峰值吞吐通常不如机房 IEPL/IPLC 专线。',
          '高阶玩家的黄金架构是“链式代理（中转专线 + 住宅落地）”：先通过边缘节点（EdgeNova）等高速 IPLC 专线低延迟跨境，再在客户端用 `dialer-proxy` 链式跳转到自己的独享静态住宅 IP，兼得专线速度与家宽纯净度。',
          '普通个人用户如果只是看 YouTube 4K、Netflix/Disney+ 以及日常用 ChatGPT，直接使用全站主推的边缘节点等具备流媒体与 AI 解锁能力的专线机场即可，完全不必为不需要的独享家宽支付高额月租。',
        ],
      },
      {
        id: 'avoid-overpaying',
        heading: '按需消费指南：什么情况不必买家宽，什么情况值得投入？',
        paragraphs: [
          '市场上很多商家利用信息差，把普通用户本来只需要 20 元/月专线机场就能解决的需求，包装成上百元/月的“独享住宅家宽套餐”。',
          '总结一条最实用的决策边界：如果你的核心需求是 **YouTube 4K/8K、Netflix、Disney+、Google 学术、GitHub 以及日常 ChatGPT/Gemini**，一家口碑好、支持流媒体解锁的 IPLC/IEPL 专线机场已经 100% 满足要求，多花钱买单 IP 家宽反而会牺牲多地区切换灵活性与带宽上限。只有当你从事 **TikTok 海外短视频带货/直播、Amazon/Shopify 多店铺防关联、欧美银行/券商开户、或者每天重度依赖高价值 Claude 账号** 时，才值得专门采购独享静态住宅 IP 并配合专线中转使用。',
        ],
      },
    ],
    checklist: [
      '明确自身核心需求：普通影音与日常 AI 选专线机场即可，电商/TikTok/强风控才需静态家宽',
      '使用 ipinfo.io 核查出口 IP 的 ASN 类型（区分 hosting 机房与 isp 住宅）',
      '通过 Google 搜索是否频繁弹验证码、Netflix 是否显示非自制剧检验 IP 实际纯净度',
      '如确需使用静态家宽，优先采用“专线机场中转 + 独享家宽落地”的链式代理架构',
      '避免为不需要的高溢价概念买单，坚持月付小额实测验证',
    ],
    faqs: [
      {
        question: '为什么有些家宽 IP 测速很慢，看 4K 视频反而卡顿？',
        answer: '因为住宅家宽 IP 往往部署在普通民用宽带或小型 ISP 机房，没有针对中国大陆做专线路由优化，直连过去丢包率高。解决方法是在 Clash/Mihomo 中配置链式代理，用专线节点作为前置中转，家宽节点仅作为最终落地。',
      },
      {
        question: '机场提供的“共享原生 IP”安全吗？可以用来运营 TikTok 吗？',
        answer: '用来看 Netflix、Disney+ 等流媒体完全没问题；但用来运营高价值 TikTok 商业账号或跨境电商店铺则不推荐，因为同一共享 IP 上可能有其他用户的违规行为导致连带限流或关联封店，这类商业场景应使用独享静态 IP。',
      },
    ],
    relatedLinks: [
      { label: 'IP 与出口归属地百科', href: '/wiki/ip/' },
      { label: 'Netflix 完整解锁排查', href: '/streaming/netflix/' },
      { label: 'Claude 风控规避指南', href: '/ai-network/claude/' },
    ],
    updatedAt: '2026-12-06',
  },
];
