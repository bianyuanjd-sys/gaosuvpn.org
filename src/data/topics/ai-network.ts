import type { SectionTopicItem } from './types';

export const AI_NETWORK_TOPICS: SectionTopicItem[] = [
  {
    section: 'ai-network',
    slug: 'chatgpt',
    title: 'ChatGPT 网络连接失败与 Error 1020 解决指南',
    description: '系统排查 OpenAI 地区不支持、Cloudflare Error 1020 拦截、无限转圈、WebRTC 泄漏与浏览器缓存污染。',
    directAnswer:
      '遇到 ChatGPT 无法连接、提示“OpenAI services are not available in your country”或 Cloudflare Error 1020，请严格按四步排查：1）将节点切换至美国、日本、新加坡或台湾（彻底避开香港）；2）在客户端开启 TUN 模式并接管 DNS；3）使用无痕窗口清除 chatgpt.com 与 openai.com 旧缓存；4）排查浏览器广告拦截插件与 WebRTC 泄漏。',
    points: [
      'OpenAI 对香港地区 IP 实施直接封锁，使用香港节点访问无论速度多快都会触发地区不可用提示。',
      'Cloudflare Error 1020 与无限人机验证，本质上是当前出口 IP 被大量用户共享导致信誉分过低，换用低并发专线节点即可解决。',
      '浏览器旧 Cookie 会持久化记录先前的地区拒访状态，即便已经切换正确节点，也必须清理缓存或用无痕窗口重新验证。',
      '部分客户端仅接管 HTTP 代理而未接管 WebSocket 或 IPv6，容易导致 ChatGPT 页面能打开但发送消息一直转圈无回复。',
    ],
    sections: [
      {
        id: 'error-classification',
        heading: '先看报错类型：5 种常见 ChatGPT 网络故障精准定位',
        paragraphs: [
          '很多用户遇到 ChatGPT 打不开就盲目重启电脑或重装软件，其实不同报错对应的底层原因截然不同。先根据页面提示准确分类，往往 1 分钟就能对症下药。',
          '第一种是“Access denied / Error 1020”或无限循环 Cloudflare 人机验证。这说明你的请求已经到达 OpenAI 边缘节点，但你当前所用的代理出口 IP 被 Cloudflare 判定为高风险共享机房 IP。此时刷再多次验证码也无济于事，核心解法是更换更纯净的节点（例如切换至全站主推的边缘节点 EdgeNova 的美国、日本或新加坡专线节点）。',
          '第二种是“OpenAI’s services are not available in your country”。这通常意味着出口 IP 落在了香港或其他未开放地区，或者客户端的 Rule 分流规则未能命中 `chatgpt.com`、`auth.openai.com`，导致流量走了直连。',
          '第三种是页面能正常加载历史对话，但输入问题后一直转圈、报“Something went wrong”或回复到一半截断。这类问题高度集中在流式响应（SSE / EventStream）连接不稳定，常见诱因包括节点晚高峰丢包、浏览器扩展冲突、以及未开启 TUN 模式导致部分子域名（如 `oaiusercontent.com`、`ab.chatgpt.com`）未走代理。',
        ],
        table: {
          headers: ['故障现象 / 报错代码', '核心根因', '最快解决动作'],
          rows: [
            ['Error 1020 / Access Denied', '出口 IP 被 Cloudflare 风控拉黑', '切换低并发美国/日本/新加坡专线节点'],
            ['Not available in your country', '使用了香港节点或域名漏分流', '避开香港节点 + 清理浏览器 Cookie 后重试'],
            ['对话转圈 / 回复一半中断', '晚高峰链路丢包或子域名未走代理', '开启客户端 TUN 模式 + 换用低丢包专线节点'],
            ['登录按钮无响应 / 白屏', '浏览器缓存污染或广告拦截插件拦截', '使用无痕窗口 + 临时关闭拦截插件验证'],
            ['桌面 App 报错但网页正常', '桌面端不读取系统 HTTP 代理', '在 Clash Verge Rev 中开启 TUN 虚拟网卡模式'],
          ],
        },
      },
      {
        id: 'step-by-step-fix',
        heading: '四步标准修复流程：从节点分流到浏览器环境净化',
        paragraphs: [
          '第一步：检查并锁定 AI 专用策略组。打开 Clash Verge Rev、FlClash 或 Shadowrocket，找到 OpenAI / AI 策略组，将其固定指向美国、日本或新加坡节点。注意不要使用“自动测速（url-test）”分组去连 ChatGPT，因为自动测速可能会根据延迟波动把连接突然切到香港或另一个国家，直接触发会话失效。',
          '第二步：确保完整域名集与 TUN 模式生效。OpenAI 近年来将主域名从 `chat.openai.com` 迁移至 `chatgpt.com`，同时依赖 `oaistatic.com`、`oaiusercontent.com`、`auth0.com` 等多个关联域名。如果本地分流规则库过于陈旧，就会出现主页面走代理而静态资源或鉴权接口走直连的错乱现象。更新客户端内置规则集（GeoSite/Rule-Provider），并在桌面端开启 TUN 模式即可彻底根治。',
          '第三步：清理旧 Cookie 并用无痕窗口验证。切好节点后，按 `Ctrl + Shift + N`（macOS 为 `Cmd + Shift + N`）打开 Chrome/Edge 无痕窗口访问 `https://chatgpt.com`。如果无痕窗口完全正常，就说明普通窗口里残留了旧的地区错误 Cookie，只需在地址栏左侧点击锁形图标，清除 `chatgpt.com` 与 `openai.com` 的站点数据即可恢复。',
          '第四步：排查 IPv6 与 WebRTC 泄漏。如果本地宽带分配了公网 IPv6 地址，而代理节点只转发 IPv4，OpenAI 可能会通过 IPv6 识别出真实归属地。建议在客户端设置中关闭 IPv6 或开启完整双栈接管，并关闭 Chrome 中可能导致 WebRTC 暴露局域网/公网 IP 的插件。',
        ],
        bullets: [
          '使用 ChatGPT macOS / Windows 官方桌面 App 时，必须开启客户端 TUN 模式，否则 App 登录跳转回本地回调端口后容易卡死。',
          '如果公司或校园网内存在透明代理/HTTPS 审计，可能会破坏 OpenAI 的 TLS 证书校验，建议切换手机热点对比排查。',
          '避免同时安装多个代理类浏览器插件（如 SwitchyOmega 与其他免费 VPN 插件共存），它们会互相抢占浏览器代理控制权。',
        ],
      },
      {
        id: 'long-term-stability',
        heading: '长期稳定使用 ChatGPT Plus / Team 的网络维护建议',
        paragraphs: [
          '对于已经订阅 ChatGPT Plus、Pro 或 Team 付费版的用户，网络环境的“长期一致性”比单次连上更重要。频繁更换不同国家的免费节点，不仅影响对话速度，还可能让风控系统怀疑账号存在异常共享或盗刷风险。',
          '建议优先使用全线 IPLC 专线架构、节点负载控制得当的品牌（如全站主推的边缘节点 EdgeNova），挑选 1–2 个延迟稳定在 50–120ms 的日本或美国节点长期固定使用。这样既能保证 GPT-5 / o3 等推理模型长输出不断流，也能让语音对话（Advanced Voice Mode）和图像生成保持流畅体验。',
        ],
      },
    ],
    checklist: [
      '确认当前 AI 策略组已彻底避开香港节点，锁定为美国、日本、新加坡或台湾节点',
      '更新客户端分流规则，确保 chatgpt.com、openai.com、oaiusercontent.com 全部命中代理',
      '使用浏览器无痕窗口验证，并清理普通窗口中残留的旧 Cookie 与站点数据',
      '桌面端开启 Clash Verge Rev TUN 模式，解决官方客户端与流式响应断连问题',
      '关闭或接管 IPv6，并停用冲突的浏览器代理插件与激进广告拦截规则',
    ],
    faqs: [
      {
        question: '为什么手机 5G 网络下 ChatGPT 正常，连上家里 Wi-Fi 就报错？',
        answer: '这通常是家里宽带启用了 IPv6 且路由器/客户端未接管 IPv6 流量，或者家里宽带的本地 DNS 存在污染。在代理客户端中开启 Fake-IP 模式并关闭 IPv6，通常即可恢复正常。',
      },
      {
        question: 'ChatGPT 网页端正常，但调用 OpenAI API 一直超时怎么办？',
        answer: '因为本地 Python/Node.js 脚本默认不走浏览器的系统代理。请在 Clash Verge Rev 中开启 TUN 模式，或在终端中手动导出 HTTP_PROXY 和 HTTPS_PROXY 环境变量指向本地代理端口。',
      },
    ],
    relatedLinks: [
      { label: 'AI 完整排障深度长文', href: '/ai-network/chatgpt-claude-network-fix/' },
      { label: 'Claude 风控规避指南', href: '/ai-network/claude/' },
      { label: 'DNS 防泄漏技术百科', href: '/wiki/dns/' },
    ],
    updatedAt: '2026-12-06',
  },
  {
    section: 'ai-network',
    slug: 'claude',
    title: 'Claude 网络连接与 Anthropic 风控规避指南',
    description: '深度解析 Anthropic 对数据中心共享 IP 与跨国跳变的严格风控逻辑，提供 Claude 网页端与 Claude Code CLI 的高稳节点配置方案。',
    directAnswer:
      'Anthropic（Claude）的风控严格度远高于普通海外服务，对数据中心高并发共享 IP、香港地区 IP 以及短时间跨国切换极为敏感。要稳定使用 Claude 网页端与 Claude Code CLI，必须坚持三大铁律：固定单一可用地区（首选美国或日本）低并发专线节点、绝不用免费公共节点登录主力账号、桌面端配合 TUN 模式保持网页与终端出口 IP 完全一致。',
    points: [
      '切勿使用免费公共节点、低价万人骑机场或来路不明的浏览器免费 VPN 插件登录主力 Claude 账号，封号风险极高。',
      'Anthropic 同样明确封锁香港地区 IP；使用香港节点不仅无法访问，反复尝试登录还可能直接触发账号安全审查。',
      'Claude Code CLI 终端工具默认不读取系统 HTTP 代理，需开启 Clash Verge Rev TUN 模式或配置终端代理变量，且应确保终端与浏览器共用同一出口节点。',
      '注册、绑卡（Pro/Max 订阅）与日常登录建议全程保持同一国家地区（例如全程美国或全程日本），切忌上午美区、下午日区、晚上新加坡来回切换。',
    ],
    sections: [
      {
        id: 'why-claude-strict',
        heading: '为什么 Claude 比 ChatGPT 更容易触发封号或拒绝访问？',
        paragraphs: [
          '在 2026 年的主流大模型平台中，Anthropic 对访问来源与合规边界的审核最为严苛。许多用户明明正常付费订阅了 Claude Pro 或 Max，却在毫无预警的情况下收到“Your account has been disabled”邮件。复盘大量案例后可以发现，超过八成的误封并非因为对话内容违规，而是由“高危网络环境”直接诱发的。',
          'Anthropic 的风控模型会综合评估四个核心信号：第一是出口 IP 的 ASN 归属与滥用历史。廉价机房 IP 段如果曾被批量用于注册免费小号、自动化爬虫或中转池，整个 C 段 IP 都可能进入黑名单，新登录的账号会被连带标记。',
          '第二是账号的地理轨迹合理性。如果一个账号在 10 分钟内先从新加坡 IP 发起网页对话，随后又从德国 IP 发起 Claude Code API 请求，系统会立刻判定为“凭据共享或异常代理劫持”，从而直接冻结账号。',
          '第三是设备指纹与浏览器环境一致性。频繁更换浏览器、清空指纹、或同时在多个不同地区的云主机上登录同一个 Claude 网页会话，都会显著拉高风控评分。',
        ],
        table: {
          headers: ['高危操作行为', '触发风控风险等级', '正确替代方案'],
          rows: [
            ['使用免费公共节点或低价超售机场登录', '极高（极易秒封）', '使用负载可控的专线节点（如边缘节点美/日专线）或独享住宅 IP'],
            ['开启 url-test 自动测速导致 IP 频繁跨国跳变', '高（触发异地风控）', '为 Claude 单独建策略组，手动固定单一国家节点'],
            ['浏览器走日本节点、终端 CLI 走美国节点', '高（双地区并发异常）', '开启桌面 TUN 模式，统一接管浏览器与终端走同一节点'],
            ['使用香港节点尝试登录或刷新页面', '高（直接命中受限地区）', '在规则分流中确保 claude.ai 与 anthropic.com 永不走香港'],
          ],
        },
      },
      {
        id: 'claude-routing-rules',
        heading: '如何为 Claude 配置专属固定分流策略组？',
        paragraphs: [
          '最稳妥的网络隔离方式，是在 Clash Verge Rev（Mihomo）、Stash 或 Shadowrocket 中为 Anthropic 生态建立独立的规则分流。不要把 Claude 混在“节点选择（自动）”里随波逐流，而是显式将其域名集合指向一个固定地区的节点组。',
          '需要完整覆盖的核心域名包括：`claude.ai`、`anthropic.com`、`api.anthropic.com`、`console.anthropic.com`、`statsig.anthropic.com` 以及相关的 CDN 域名。如果漏掉了鉴权或遥测子域名，就可能出现主站走美国、子请求走直连或香港的“半截分流”现象，这正是很多用户莫名其妙被风控的隐蔽元凶。',
          '对于同时使用多款专线服务的用户，建议挑选节点池稳定、晚高峰不频繁掉线的品牌。例如全站主推的边缘节点（EdgeNova）采用全线 IPLC 专线，在美西与日本方向均具备充足节点冗余，固定其中一个延迟稳定的美国或日本节点专门服务 Claude，日常体验和安全性都会大幅提升。',
        ],
        code: {
          lang: 'yaml',
          content: `# Clash / Mihomo 建议追加的 Claude 专属分流规则示例
rules:
  - DOMAIN-SUFFIX,anthropic.com,Claude专用
  - DOMAIN-SUFFIX,claude.ai,Claude专用
  - DOMAIN-SUFFIX,claudeusercontent.com,Claude专用
  # 注意：将 "Claude专用" 策略组设为手动选择 (select)，固定绑定单一美国或日本节点`,
        },
      },
      {
        id: 'claude-code-cli-setup',
        heading: 'Claude Code CLI 与 IDE 编程环境的网络一致性保障',
        paragraphs: [
          '随着 Claude Code 成为 2026 年开发者高频使用的终端 AI 编程助手，越来越多封号或断连问题发生在命令行场景。常见症状包括：在终端执行 `claude` 登录授权时浏览器跳转成功，但终端卡在“Waiting for authentication”超时；或者长上下文代码重构中途报 `fetch failed` / `ECONNRESET`。',
          '根本原因在于终端进程默认不走系统代理，或者终端里手动设置的 `HTTPS_PROXY` 端口与系统代理指向的策略组不一致。推荐做法是直接在 Clash Verge Rev 中开启“服务模式 + TUN 模式”，并关闭终端里手动残留的旧代理环境变量。这样一来，Chrome 浏览器授权页面、Claude Code CLI 进程以及 MCP 工具请求都会经过同一张虚拟网卡、命中同一条 `Claude专用` 规则、从同一个美国或日本出口 IP 发出，既解决断连又最大程度规避风控。',
          '如果受限于公司电脑权限无法开启 TUN 模式，则必须在 PowerShell 或 Bash 中显式导出与客户端混合端口一致的 `HTTP_PROXY`、`HTTPS_PROXY` 与 `ALL_PROXY`，并在执行前用 `curl -s https://api.ipify.org` 核对终端出口 IP 是否与浏览器中查到的 IP 完全一致。',
        ],
        bullets: [
          '支付订阅 Claude Pro/Max 时，建议通过 iOS App Store（美区/日区礼品卡）或 Google Play 应用内购，比直接使用国内双币信用卡搭配高危 IP 触发风控的概率低得多。',
          '如果已有高价值主力账号且每日高频重度使用，可在专线机场的基础上额外配合一套固定出口的独享静态住宅 IP，实现最高级别的环境隔离。',
          '当某个节点出现 Cloudflare 频繁验证时，不要反复刷新提交登录表单，应先关闭页面、更换更纯净的同地区节点后再试。',
        ],
      },
    ],
    checklist: [
      '为 claude.ai 与 anthropic.com 建立独立的手动选择策略组，固定单一美国或日本节点',
      '彻底禁止香港节点与自动测速（url-test）策略组接触 Claude 域名',
      '开启桌面端 TUN 模式，确保浏览器与 Claude Code CLI 的出口 IP 完全一致',
      '核查客户端 IPv6 设置（关闭或完整接管），避免真实本地 IPv6 泄漏给 Anthropic',
      '绝不使用免费公共节点登录主力账号，付费订阅优先考虑正规应用商店内购渠道',
    ],
    faqs: [
      {
        question: '我的 Claude 账号已经稳定用了很久，偶尔换一次同国家节点会封号吗？',
        answer: '偶尔在同一个国家内切换干净的低并发专线节点（例如美国 A 节点切到美国 B 节点）通常风险较低；真正危险的是短时间内跨国频繁切换（美→新→日→英），或者切到了已被批量滥用的免费/低价共享 IP。',
      },
      {
        question: 'Claude Code CLI 提示无法连接到 api.anthropic.com，但网页版能打开是怎么回事？',
        answer: '这是典型的命令行进程未走系统代理。开启 Clash Verge Rev 的 TUN 模式即可立刻解决；若无法开 TUN，请在当前终端执行代理环境变量导出命令指向客户端混合端口（如 7897 或 7890）。',
      },
    ],
    relatedLinks: [
      { label: 'Codex / Claude Code 终端代理配置', href: '/ai-network/codex-cli/' },
      { label: 'AI 工具专用 VPN 选型指南', href: '/vpn-recommend/ai-vpn/' },
      { label: 'AI 网络完整排障长文', href: '/ai-network/chatgpt-claude-network-fix/' },
    ],
    updatedAt: '2026-12-06',
  },
  {
    section: 'ai-network',
    slug: 'gemini',
    title: 'Gemini 网络问题与 Google 账号地区归属排查',
    description: '全面解决 Google Gemini 提示所在国家/地区不可用、IPv6 泄漏、Google 账号地区绑定冲突与 AI Studio 无法访问问题。',
    directAnswer:
      'Gemini 与 Google AI Studio 的地区校验采用“代理出口 IP + IPv6 真实路由 + Google 账号关联国家”三重判定。出现地区不支持提示时，请依次执行：切换至美国、日本或新加坡节点（避开香港）→ 在代理客户端关闭或完整接管 IPv6 → 使用无痕窗口区分是 IP 问题还是 Google 账号归属地问题。',
    points: [
      '香港地区同样不在 Gemini 与 Google AI Studio 的官方支持列表中，必须切换到美国、日本、新加坡或台湾等支持地区节点。',
      '国内宽带普遍已开启 IPv6，如果代理客户端未接管 IPv6 流量，Google 会优先通过 IPv6 识别出你的真实网络位置，导致明明切了美国节点依然报错。',
      'Google 账号的“服务关联国家/地区”如果被长期锁定在香港或中国大陆，即便 IP 干净也可能受限，需前往 Google 政策页面核查并申请修正。',
      '开启客户端 Fake-IP DNS 模式与 TUN 虚拟网卡，可同步解决 Gemini 网页端、Android Gemini App 及 Gemini API 终端调用的地区冲突。',
    ],
    sections: [
      {
        id: 'triple-check-diagnosis',
        heading: '如何快速区分是“IP 地区问题”还是“Google 账号归属地问题”？',
        paragraphs: [
          '很多用户反馈：我已经把节点切到了美国，ChatGPT 都能正常用，为什么打开 `gemini.google.com` 或 `aistudio.google.com` 还是提示“Gemini isn’t currently supported in your country”？这正是 Google 生态与其他 AI 平台最大的区别——它不仅看你此刻的 IP，还看你的 IPv6 链路和 Google 账号历史归属地。',
          '定位问题根源最快的方法是“无痕未登录测试法”：打开 Chrome 无痕窗口，在不登录任何 Google 账号的情况下直接访问 `https://gemini.google.com` 和 `https://aistudio.google.com`。如果未登录状态下就能正常进入欢迎界面，说明你的代理节点 IP 和 IPv6 设置完全没问题，故障出在你登录的那个 Google 账号归属地被锁定在了受限地区；反之，如果未登录就已经报地区不可用，则说明当前节点 IP 被 Google 误判为香港/不支持地区，或者发生了 IPv6/DNS 泄漏。',
        ],
        table: {
          headers: ['测试现象', '故障根源', '对应解决步骤'],
          rows: [
            ['无痕未登录即报地区不可用', '节点 IP 被 Google 识别为受限地区，或发生 IPv6 泄漏', '换用美国/日本/新加坡原生或专线节点 + 关闭/接管 IPv6'],
            ['无痕未登录正常，登录后报地区不可用', 'Google 账号关联国家被锁定在不支持地区（如香港）', '核查 Google 服务关联地区并提交地区变更申请，或更换美/日区账号'],
            ['Gemini 正常但 AI Studio 报错', 'aistudio.google.com 或 API 域名未命中分流规则', '更新规则集，将 googleapis.com 与 aistudio.google.com 归入 AI 组'],
            ['手机端 Gemini App 无法唤醒', '手机系统语言/Play 商店地区或未开启全局 VPN 接管', '确保代理软件接管 Google 全家桶 App，且 Play 商店为美/日区'],
          ],
        },
      },
      {
        id: 'ipv6-and-dns-leak-fix',
        heading: '根治 IPv6 泄漏与 Google 定位飘移的具体操作',
        paragraphs: [
          '2026 年国内三大运营商家庭宽带与 5G 移动网络几乎默认下发公网 IPv6 地址。Google 全线服务都对 IPv6 极其友好（Happy Eyeballs 协议会优先尝试 IPv6 连接）。如果你的代理客户端只接管了 IPv4 流量，浏览器访问 `gemini.google.com` 时就会悄悄走本地直连 IPv6，Google 瞬间就知道流量来自国内，直接拒绝服务。',
          '在 Clash Verge Rev / Mihomo 中，彻底解决 IPv6 泄漏有两种方式：最简单的是在“设置 -> Clash 内核设置”中将 IPv6 开关关闭，并在系统网卡属性里暂时取消勾选 IPv6（或确保开启 TUN 模式且在 TUN 配置中开启 strict-route 严格路由）；第二种是在支持双栈代理的节点上开启完整 IPv6 接管。对于绝大多数普通用户，关闭客户端 IPv6 选项并配合 Fake-IP DNS 是兼容性最好、最省心的做法。',
          '验证是否彻底修复的方法很简单：在浏览器打开 `https://www.google.com`，拉到页面最底部查看左下角显示的地区名称。只有当底部明确显示“美国”“日本”或“新加坡”（而不是“香港”或“中国”）时，Gemini 才会稳定放行。',
        ],
        bullets: [
          '部分机场节点虽然名字写着“美国 01”，但底层可能是香港或欧洲广播 IP，Google 地理库更新延迟时会将其识别为非美区，换用边缘节点（EdgeNova）等大节点池服务的实测可用节点即可解决。',
          '在 Google 账号管理页面的“付款和订阅 -> 付款资料”中，检查是否保留了香港或国内付款资料；如不需要，建议将主力 AI 账号的付款资料统一为美区或日区。',
          '如果需要使用 Gemini 2.5 / 3 Pro 的 API 开发，请同时将 `generativelanguage.googleapis.com` 加入 AI 策略组并固定至美国或日本节点。',
        ],
      },
      {
        id: 'account-region-change',
        heading: 'Google 账号关联地区修正与多端同步注意事项',
        paragraphs: [
          '如果你通过无痕测试确认是 Google 账号本身的关联地区导致受限，可以访问 Google 官方的“服务条款国家/地区关联”查询页，查看当前账号被绑定的国家。如果显示为香港或未开放地区，可以在保持稳定美国/日本节点连接的前提下提交地区变更表单，通常 1–7 个工作日内会收到审核通过邮件。',
          '在日常使用中，切忌在同一台手机上频繁切换不同国家的代理节点同时打开 Google Maps、Play Store 与 Gemini。Google 会根据设备长期活跃的 IP 归属地动态校准账号所在国，保持节点地区长期稳定（例如始终固定在美西或东京专线节点），不仅能让 Gemini 和 AI Studio 长期稳定可用，也能避免 YouTube Premium 等关联服务出现跨区核验问题。',
        ],
      },
    ],
    checklist: [
      '使用无痕窗口未登录访问 gemini.google.com，先区分是节点 IP 问题还是 Google 账号归属地问题',
      '确保节点切换至美国、日本或新加坡，彻底避开香港节点',
      '在代理客户端中关闭或完整接管 IPv6，并检查 Google 首页左下角显示的定位地区',
      '将 gemini.google.com、aistudio.google.com、generativelanguage.googleapis.com 统一归入 AI 策略组',
      '确认 Google 账号的服务关联国家与付款资料地区未停留在受限区域',
    ],
    faqs: [
      {
        question: '为什么 Google 首页左下角显示“美国”，打开 Gemini 还是提示不可用？',
        answer: '这几乎可以确定是当前登录的 Google 账号被判定为未满 18 周岁、Google Workspace 管理员未开启 Gemini 权限，或者账号本身的服务关联国家被锁定在受限地区。请用另一个普通个人美区账号在无痕窗口对比测试。',
      },
      {
        question: '使用 Google AI Studio 调用 Gemini API 免费额度时，网络有什么特别要求？',
        answer: '同样需要避开香港节点并开启终端 TUN 模式（或配置 HTTPS_PROXY）。同时注意不要在高频并发脚本中使用经常变换地区的免费代理，以免触发 Google Cloud 的反滥用风控。',
      },
    ],
    relatedLinks: [
      { label: 'IP 显示异常与 IPv6 泄漏诊断', href: '/diagnostics/ip-mismatch/' },
      { label: 'AI 工具专用 VPN 选型', href: '/vpn-recommend/ai-vpn/' },
      { label: 'ChatGPT 连接失败排障', href: '/ai-network/chatgpt/' },
    ],
    updatedAt: '2026-12-06',
  },
  {
    section: 'ai-network',
    slug: 'codex-cli',
    title: 'Codex / Claude Code / AI 编程工具终端代理配置',
    description: '手把手解决命令行 CLI（Codex / Claude Code / Gemini CLI）与 IDE（Cursor / VS Code）无法走代理、TLS 报错与 WebSocket 断连问题。',
    directAnswer:
      '命令行 CLI 工具默认不会读取操作系统的 HTTP 系统代理，因此经常出现“浏览器能连 AI，但终端一直超时”的现象。最省心的终极方案是在 Clash Verge Rev 中安装服务模式并开启 TUN 虚拟网卡模式；若因权限限制无法开 TUN，则需在 PowerShell 或 Bash/Zsh 中显式导出 HTTP_PROXY 与 HTTPS_PROXY 环境变量指向本地代理端口。',
    points: [
      'Windows PowerShell 与 macOS/Linux Bash/Zsh 的代理环境变量语法完全不同，写错变量格式会导致代理完全不生效。',
      '开启 Clash Verge Rev / Mihomo 的 TUN 模式后，操作系统所有 TCP、UDP 与 DNS 流量均在网卡层透明接管，无需为每个 CLI 单独折腾配置。',
      'Cursor、VS Code 与 JetBrains IDE 的 AI 补全与 Agent 功能高度依赖 HTTP/2 与 WebSocket 长连接，晚高峰需配合低丢包专线节点使用。',
      '配置完成后务必用 `curl -I https://api.openai.com` 或 `curl -I https://api.anthropic.com` 验证终端是否真正通过目标地区代理握手成功。',
    ],
    sections: [
      {
        id: 'why-cli-ignores-proxy',
        heading: '为什么浏览器能打开 ChatGPT/Claude，终端 CLI 却连不上？',
        paragraphs: [
          '这是开发者在配置 Codex CLI、Claude Code、Gemini CLI、Aider 以及 Git / npm / pip 时最常踩的底层概念坑。当你在 Clash Verge Rev 中仅打开“系统代理（System Proxy）”开关时，客户端只是修改了 Windows 注册表或 macOS 系统偏好设置里的 HTTP/HTTPS 代理字段。',
          'Chrome、Edge、Safari 等图形化浏览器会主动去读取系统的代理设置，所以网页打开一切正常。然而，绝大多数命令行程序（包括 Node.js 的 undici/fetch、Python 的 requests/httpx、Go 的 net/http、Rust 的 reqwest 以及底层 curl）在设计上默认只检查当前 Shell 进程中的环境变量（`HTTP_PROXY` / `HTTPS_PROXY` / `ALL_PROXY`），完全忽略操作系统的图形化系统代理设置。',
          '因此，只要你没开 TUN 模式，也没在终端里设置代理环境变量，终端发出的所有 AI API 请求都会直接走本地宽带直连海外，最终必然卡死在 `Connection timed out`、`ECONNRESET` 或 `TLS handshake timeout`。',
        ],
      },
      {
        id: 'method1-tun-mode',
        heading: '方案一（强烈推荐）：开启 Clash Verge Rev TUN 虚拟网卡模式',
        paragraphs: [
          '对于个人开发机，开启 TUN 模式是一劳永逸的最佳实践。TUN 模式会在操作系统中创建一块虚拟网卡并接管系统路由表，所有离开本机的数据包（无论来自浏览器、PowerShell、WSL2、Git Bash、VS Code 还是 Docker）都会被 Mihomo 内核统一拦截，并按照你设定的 Rule 规则精准分流。',
          '开启步骤非常简单：打开 Clash Verge Rev → 进入“设置”页面 → 点击“服务模式（Service Mode）”右侧的安装图标并授予管理员权限 → 服务状态变为已激活后，直接打开“TUN 模式”开关。',
          '为了避免环境变量与 TUN 模式互相打架（例如之前手动配过失效的代理端口），开启 TUN 后建议检查并清空系统环境变量里残留的 `HTTP_PROXY` 和 `HTTPS_PROXY`，让所有流量干净地交由虚拟网卡处理。在网络底层，建议搭配全站主推的边缘节点（EdgeNova）等全线 IPLC 专线服务，将 AI 策略组固定至美西或日本节点，能确保 Agent 多轮工具调用与大文件 diff 生成不中断。',
        ],
      },
      {
        id: 'method2-shell-env',
        heading: '方案二（无管理员权限适用）：PowerShell 与 Bash/Zsh 环境变量配置',
        paragraphs: [
          '如果你使用的是受控的企业办公电脑，无法安装虚拟网卡驱动，或者只想让当前这一个终端窗口走代理，那么通过 Shell 环境变量指定本地混合端口（Clash Verge Rev 默认为 `7897`，旧版 Clash / v2rayN 常见为 `7890` 或 `10809`，请先在客户端设置页核对实际端口）就是最稳妥的替代方案。',
          '以下是 Windows PowerShell 5.1/7+ 与 macOS/Linux Bash/Zsh 的标准配置命令，可直接复制使用（请将端口号替换为你的客户端实际监听端口）：',
        ],
        code: {
          lang: 'bash',
          content: `# === Windows PowerShell（仅当前窗口生效）===
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"
$env:NO_PROXY="localhost,127.0.0.1,::1"

# === macOS / Linux (Bash / Zsh) ===
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export HTTP_PROXY="http://127.0.0.1:7897"
export HTTPS_PROXY="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"
export no_proxy="localhost,127.0.0.1,::1"

# === 验证终端出口 IP 与 API 连通性 ===
curl -s https://api.ipify.org
curl -I --max-time 10 https://api.openai.com
curl -I --max-time 10 https://api.anthropic.com`,
        },
        table: {
          headers: ['开发场景 / 工具', '常见问题症状', '针对性修复要点'],
          rows: [
            ['Node.js / Codex / Claude Code', 'fetch failed / 忽略系统代理', '开启 TUN 模式，或同时设置大小写 HTTPS_PROXY + 确认 Node 版本支持'],
            ['Cursor / VS Code', 'AI Chat 一直转圈或 HTTP/2 报错', '在设置中关闭 `cursor.general.disableHttp2` 尝试切换 HTTP/1.1，并开启 TUN'],
            ['WSL2 (Windows 子系统)', '127.0.0.1 连不上宿主机代理', '开启 WSL2 `networkingMode=mirrored` 镜像网络，或在客户端开启“允许局域网连接”'],
            ['Git SSH / HTTPS 推拉代码', 'Port 22 timeout 或 RPC failed', 'HTTPS 走环境变量/TUN；SSH 可改走 ssh.github.com:443 端口避免被拦截'],
          ],
        },
      },
    ],
    checklist: [
      '核对代理客户端实际监听的混合端口（Clash Verge Rev 默认 7897，Clash 旧版常为 7890）',
      '个人主力开发机优先安装服务模式并开启 TUN 虚拟网卡，避免遗漏子进程流量',
      '设置环境变量时同时覆盖大小写（http_proxy 与 HTTP_PROXY），并配置 NO_PROXY 放行本地回环地址',
      '使用 curl -s https://api.ipify.org 核对终端出口 IP 与浏览器出口 IP 属于同一可用国家',
      '将 api.openai.com、api.anthropic.com、generativelanguage.googleapis.com 固定至非香港专线节点',
    ],
    faqs: [
      {
        question: '为什么配置了 HTTPS_PROXY 后，curl 可以通，但运行本地 localhost 服务却报错了？',
        answer: '因为没有设置 NO_PROXY，导致发往 127.0.0.1 或 localhost 的本地调试请求也被送进了代理客户端。补充设置 NO_PROXY="localhost,127.0.0.1,::1" 即可解决。',
      },
      {
        question: 'Cursor 里频繁提示 Connection failed，但浏览器和 curl 都正常怎么办？',
        answer: 'Cursor 默认强制使用 HTTP/2 协议与后端通信，某些代理链路或中转节点在 HTTP/2 多路复用下容易断流。打开 Cursor 设置搜索 HTTP/2，开启 Disable HTTP/2（降级为 HTTP/1.1）并配合 TUN 模式，通常能立刻恢复稳定。',
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 完整教程', href: '/clients/clash-verge-rev/' },
      { label: 'Claude 风控规避指南', href: '/ai-network/claude/' },
      { label: 'AI 完整排障深度长文', href: '/ai-network/chatgpt-claude-network-fix/' },
    ],
    updatedAt: '2026-12-06',
  },
];
