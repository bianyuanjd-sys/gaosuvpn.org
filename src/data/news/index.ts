import type { SectionTopicItem } from '../topics/types';

export interface NewsArticleItem extends SectionTopicItem {
  section: 'news';
  tag: string;
  date: string;
  summary: string;
}

export const NEWS_ARTICLES: NewsArticleItem[] = [
  {
    section: 'news',
    slug: 'gaosuvpn-v2-brand-database-launch',
    tag: '全站建档',
    date: '2026-12-06',
    updatedAt: '2026-12-06',
    title: 'GaoSuVPN V2.0 品牌数据库、统一套餐库与 18 项百科词条上线',
    summary:
      '完成 13 家主流专线与高性价比品牌档案建档、全站唯一主推收口（边缘节点 EdgeNova）、11 款开源/商业客户端教程与 A–E 五级评测证据体系建设。',
    description:
      '详细介绍 GaoSuVPN V2.0 全站架构升级：13 家结构化品牌数据库、统一价格套餐源、A–E 五级证据评测体系与 18 项代理网络核心百科词条。',
    directAnswer:
      'GaoSuVPN V2.0 正式上线结构化品牌数据库、全站统一价格数据源（Single Source of Truth）、11 款主流客户端档案与 18 项底层网络百科词条。全站坚持“商业推广透明披露、未核验信息不虚构、首购坚持月付防跑路”三大编辑准则，并将全站主推唯一收口至全线 IPLC 专线标杆——边缘节点（EdgeNova）。',
    points: [
      '品牌数据库已完整收录 13 家不同梯队与线路架构的代表性服务商，统一展示线路类型、支持协议、参考价格、优缺点与风险提示。',
      '全站主推聚焦单一标杆品牌（边缘节点 EdgeNova），避免多品牌并列“全站主推”造成新手决策疲劳，同时保留全部 13 家品牌的客观横向对比与独立评测。',
      '建立 A–E 五级评测证据体系，清晰区分官方公开参数、第三方公开基准、本地实测记录与编辑分析，杜绝虚构测速截图与无依据打分。',
      '同步上线 18 项协议与网络百科词条（覆盖 IEPL/IPLC、VLESS、Trojan、Shadowsocks、DNS 防泄漏、流量倍率等）与全站静态全文检索。',
    ],
    sections: [
      {
        id: 'why-v2-rebuild',
        heading: '为什么要打造可核验的 V2.0 第三方网络评测数据库？',
        paragraphs: [
          '过去几年，中文互联网上的“VPN 推荐”与“机场评测”内容长期存在三个顽疾：第一是信息高度碎片化且严重过期，很多文章还在推荐早已停更的旧客户端或价格早已翻倍的陈旧套餐；第二是评测与软广边界模糊，动辄把十几个品牌同时标成“最强第一”“闭眼买”，却绝口不提流量倍率、晚高峰抖动与不支持退款的风险；第三是大量专题文章字数极少、流于口号，新手看完依然不知道如何排查 ChatGPT Error 1020、Claude 风控或终端 CLI 代理超时。',
          'GaoSuVPN V2.0 正是为了彻底解决这三个痛点而重构的知识型评测站。我们把全站数据抽象为统一的 TypeScript 结构化数据源：品牌基础档案、套餐价格库、评测证据记录、客户端百科、全球线路专题与故障诊断指南彼此联动、交叉互链。只要某家品牌的起步价、优惠码或节点规模发生变动，修改单一数据源即可全站同步更新，彻底杜绝“首页写 18 元、详情页写 25 元”的矛盾。',
        ],
        table: {
          headers: ['V2.0 核心模块', '收录规模', '核心解决的用户痛点'],
          rows: [
            ['结构化品牌数据库（/brands/）', '13 家主流品牌', '集中核查线路、协议、AI/流媒体兼容性、局限性与风险提示'],
            ['统一价格套餐库（/pricing/）', '多档透明周期展示', '按月付 → 季/半年付 → 年付 → 一次性固定排序，禁止隐藏档位'],
            ['客户端全平台百科（/clients/）', '11 款主流工具', '提供官方 GitHub/App Store 来源与订阅导入、排障步骤'],
            ['网络技术与百科词典（/network/ /wiki/）', '28 项深度词条', '讲清 IEPL/IPLC、BGP、CN2、Fake-IP、流量倍率与晚高峰原理'],
            ['AI / 流媒体 / 故障诊断专题', '21+ 篇长文指南', '每篇覆盖根因拆解、配置命令、对照表与可执行核查清单'],
          ],
        },
      },
      {
        id: 'single-featured-and-evidence',
        heading: '全站主推收口原则与 A–E 五级评测证据体系说明',
        paragraphs: [
          '在 V2.0 的持续迭代中，我们收到了大量读者反馈：当排行榜上同时出现三四个“全站主推”标签时，纯新手依然不知道该先试用哪一家。为此，我们在本次更新中正式确立“单一全站主推”策略——全站仅保留 **边缘节点（EdgeNova）** 作为唯一主推品牌。',
          '这一选择基于三项可核验的综合优势：其一，全线采用 IPLC 物理专线与 200+ 节点覆盖，晚高峰丢包与抖动控制处于第一梯队；其二，全节点 1x 倍率且不限同时在线设备数，套餐结构包含 ¥22/月标准档（优惠码 `xk808` 享 8 折）、¥98 轻量年付以及 ¥100 永久不限时 100G 流量包，覆盖高频主力与低频冷备两类人群；其三，对主流开源客户端（Clash Verge Rev / Mihomo / Shadowrocket / FlClash）与主流流媒体、AI 服务具备良好的综合兼容性。',
          '与此同时，我们保留了其余 12 家不同定位品牌的完整客观档案与横向对比中心（`/compare/`），所有推广链接均严格标注 `rel="nofollow sponsored noopener"`，并坚持在每一篇评测中同步披露适用局限性与“首单月付试错”原则。',
        ],
      },
      {
        id: 'roadmap-and-maintenance',
        heading: '后续维护机制与资料核验更新节奏',
        paragraphs: [
          '代理网络与 AI 风控生态变化极快，任何“一次写完就不管”的评测站都会在半年内失去参考价值。GaoSuVPN 建立了固定周期的资料复核机制：每当主流开源内核（如 Mihomo、sing-box）发布破坏性配置变更、OpenAI / Anthropic / Google 调整地区策略，或收录品牌的套餐与优惠码出现变动时，我们都会在本栏目（行业资讯与更新日志）中同步发布可追溯的变更记录。',
          '读者也可以随时通过顶部搜索框（基于 Pagefind 静态全文索引）快速检索品牌名、报错代码（如 `Error 1020`、`Error 73`、`Timeout`）或客户端名称，直达对应的深度排障文章。',
        ],
      },
    ],
    checklist: [
      '浏览品牌数据库（/brands/）与横向对比页（/compare/），按自身宽带运营商与预算筛选候选项',
      '新用户优先从全站唯一主推品牌边缘节点（EdgeNova）的月付档位开始实测验证',
      '结合客户端百科（/clients/）从官方 GitHub 或正规外区 App Store 安装开源客户端',
      '遇到连网、AI 风控或晚高峰降速问题，优先使用站内搜索直达对应故障诊断专题',
    ],
    faqs: [
      {
        question: '为什么全站主推只保留边缘节点一家，其他 12 家品牌还能参考吗？',
        answer: '完全可以参考。将全站主推收口为单一标杆是为了减少新手的选择困难，其他 12 家品牌依然完整保留在品牌库、排行榜、深度评测与横向对比中，方便有特定协议偏好（如 Hysteria 2）、特定预算或需要寻找第二条备用线路的用户按需对比。',
      },
      {
        question: 'A–E 五级证据体系里的“第三方公开资料”是什么意思？',
        answer: '它代表该项指标（例如参考延迟、节点规模或可用率）源自公开可查的第三方评测记录或官方参数，而非本站虚构的单一宽带跑分。因为国内不同省份电信/联通/移动的晚高峰体验存在客观差异，我们始终建议用户以自己本地月付实测为准。',
      },
    ],
    relatedLinks: [
      { label: '浏览 13 家品牌数据库', href: '/brands/' },
      { label: '边缘节点品牌档案', href: '/brands/edgenova/' },
      { label: '统一价格套餐库', href: '/pricing/' },
      { label: '18 项知识百科词典', href: '/wiki/' },
    ],
  },
  {
    section: 'news',
    slug: 'codex-claude-code-cli-tun-guide-update',
    tag: 'AI 网络动态',
    date: '2026-12-06',
    updatedAt: '2026-12-06',
    title: '新增 Codex / Claude Code 终端 CLI 代理与 TUN 模式排障指南',
    summary:
      '针对 2026 年开发者高频使用的命令行 AI 编程工具不读取系统代理、认证回调超时与长输出断流问题，全面升级终端代理配置与风控规避文档。',
    description:
      '深度解读命令行 AI 编程工具（Claude Code / Codex CLI / Gemini CLI）网络架构变化，提供 TUN 虚拟网卡、PowerShell/Bash 环境变量与 Anthropic/OpenAI 风控规避最佳实践。',
    directAnswer:
      '2026 年 AI 编程已全面进入终端 Agent 时代（Claude Code、OpenAI Codex CLI、Gemini CLI 与 Cursor Agent），但大量开发者卡在第一步——“浏览器能打开网页版，终端 CLI 却一直报连接超时或 ECONNRESET”。本次专题更新完整补齐了 TUN 虚拟网卡一键接管方案、Windows PowerShell 与 macOS/Linux Bash/Zsh 代理变量模板以及跨国跳变防封规则。',
    points: [
      '命令行程序（Node.js / Python / Go / curl）默认忽略操作系统的图形化 HTTP 系统代理，未开 TUN 或未导出环境变量时全部直连导致超时。',
      'Claude Code 与 Codex CLI 在登录授权阶段需要“浏览器 OAuth 回调 + 终端本地回环监听”双向通信，若浏览器与终端出口 IP 国家不一致，极易触发 Anthropic 风控。',
      '通过 Clash Verge Rev 开启服务模式与 TUN 模式，可在操作系统网络层透明接管全部终端、IDE、WSL2 与子进程流量，是最省心的终极方案。',
      '在无管理员权限的企业电脑上，必须同时配置大小写代理变量与 `NO_PROXY` 本地回环放行，避免影响 localhost 授权回调与本地开发调试。',
    ],
    sections: [
      {
        id: 'ai-cli-network-shift',
        heading: '2026 AI 编程工作流变迁：为什么终端网络稳定性成了刚需？',
        paragraphs: [
          '与 2024–2025 年大家主要在浏览器里复制粘贴代码不同，2026 年的主流开发模式已经转向本地常驻的 Agentic CLI（例如 Anthropic 的 Claude Code、OpenAI 的 Codex CLI 以及集成在 VS Code / Cursor 中的多步工具调用代理）。这些工具会在单次任务中连续发起数十次带长上下文的 HTTPS / HTTP/2 / SSE 流式请求。',
          '这种高密度长连接对代理网络提出了全新的挑战：首先，如果底层线路在晚高峰丢包超过 2%，流式代码生成很容易中途报 `socket hang up` 或 `stream interrupted`，导致整轮重构功亏一篑；其次，如果开发者用浏览器走日本节点登录 Claude、而终端里的旧环境变量却指着另一个美国代理端口，短时间双地区并发请求会直接拉高账号风控分，甚至引发误封。',
          '为此，GaoSuVPN 在本次内容更新中，对 `AI 网络专题` 下的全部 4 篇核心文章（ChatGPT、Claude、Gemini、Codex/CLI）进行了全面扩充，每篇均补充了可直接复制执行的配置脚本、报错代码对照表与可验证的核查步骤。',
        ],
        table: {
          headers: ['典型开发报错', '根本技术原因', '推荐解决路径'],
          rows: [
            ['Waiting for authentication 一直卡死', '终端未走代理，或 NO_PROXY 未放行 127.0.0.1 回调', '开启 TUN 模式，或补充 NO_PROXY="localhost,127.0.0.1"'],
            ['fetch failed / ECONNRESET / TLS timeout', 'Node.js 忽略系统代理，或晚高峰公网线路丢包', '开启 TUN 模式 + 切换全线 IPLC 专线固定美/日节点'],
            ['Claude 账号突然触发安全验证或封禁', '使用了高并发免费节点，或浏览器与 CLI 出口国家不一致', '为 anthropic.com/claude.ai 建独立手动策略组，固定单一低负载节点'],
            ['WSL2 内无法访问宿主机 Clash 端口', 'WSL2 NAT 模式下 127.0.0.1 与宿主机隔离', '升级 WSL2 开启 networkingMode=mirrored 镜像网络模式'],
          ],
        },
      },
      {
        id: 'recommended-dev-stack',
        heading: '开发者推荐标准网络栈：专线订阅 + Clash Verge Rev TUN + 独立 AI 分流',
        paragraphs: [
          '为了把折腾网络的时间降到接近于零，我们为高频使用 AI 编程工具的工程师整理出一套经过大量实测验证的标准网络栈：',
          '底层线路上，选择晚高峰单线程稳定、支持多地区美/日/新节点且全节点 1x 倍率的物理专线（例如全站主推的边缘节点 EdgeNova，其全线 IPLC 专线与 200+ 节点可确保长上下文 SSE 输出稳定不中断）。',
          '本地客户端上，Windows 与 macOS 统一使用基于 Mihomo 内核的 Clash Verge Rev，安装服务模式并开启 TUN 虚拟网卡。在代理规则中，将 `openai.com`、`chatgpt.com`、`anthropic.com`、`claude.ai`、`generativelanguage.googleapis.com` 单独归入“AI 专用”手动选择策略组，锁定一个延迟适中且纯净的美国或日本节点（彻底避开香港，也不要绑定会自动跳地区的 url-test 分组）。',
        ],
        code: {
          lang: 'bash',
          content: `# 快速验证当前终端出口 IP 与三大 AI API 握手连通性（PowerShell / Bash 通用思路）
curl -s https://api.ipify.org
curl -I --max-time 10 https://api.openai.com
curl -I --max-time 10 https://api.anthropic.com
curl -I --max-time 10 https://generativelanguage.googleapis.com`,
        },
      },
      {
        id: 'enterprise-no-tun-fallback',
        heading: '无管理员权限时的优雅降级：Shell 快捷开关函数',
        paragraphs: [
          '如果公司配发的开发机锁定了管理员权限无法安装 TUN 驱动，也不必每次手动敲四行冗长的环境变量命令。建议在 PowerShell 的 `$PROFILE` 或 macOS/Linux 的 `~/.zshrc` 中封装两个简短函数 `proxy_on` 和 `proxy_off`，需要跑 `claude`、`codex`、`npm` 或 `git push` 时一键开启当前会话代理，调试国内内网接口时一键关闭，既安全又不污染全局环境。',
        ],
      },
    ],
    checklist: [
      '个人开发机优先开启 Clash Verge Rev 服务模式与 TUN 虚拟网卡，彻底解决终端漏代理问题',
      '确认浏览器与终端 CLI 通过 curl -s https://api.ipify.org 返回的出口 IP 归属同一非香港国家',
      '无 TUN 权限时在 Shell 配置文件中封装 proxy_on/proxy_off，并务必配置 NO_PROXY 放行本地回环',
      '为 OpenAI、Anthropic 与 Google AI 建立独立手动策略组，避免自动测速导致跨国 IP 跳变',
    ],
    faqs: [
      {
        question: '开启 TUN 模式后，还需要再在终端里设置 HTTP_PROXY 环境变量吗？',
        answer: '不需要，反而建议删掉手动设置的环境变量。TUN 模式已经在网卡层透明接管了所有进程流量，保留旧的环境变量（尤其是端口变动后）反而可能导致终端连向失效端口报错。',
      },
      {
        question: '为什么在 VS Code 集成终端里跑 CLI 报错，在外部系统终端里却正常？',
        answer: 'VS Code 集成终端会继承 VS Code 启动瞬间的环境变量快照，且 VS Code 自身设置里的 `http.proxy` 也会注入给子进程。修改环境变量或开启 TUN 后，请彻底重启 VS Code 并清空其设置里的过期 `http.proxy` 残留值。',
      },
    ],
    relatedLinks: [
      { label: 'Codex / Claude Code 终端代理完整教程', href: '/ai-network/codex-cli/' },
      { label: 'Claude 风控规避与分流指南', href: '/ai-network/claude/' },
      { label: 'ChatGPT Error 1020 解决指南', href: '/ai-network/chatgpt/' },
    ],
  },
  {
    section: 'news',
    slug: 'clash-verge-rev-mihomo-2026-standard',
    tag: '客户端生态',
    date: '2026-12-06',
    updatedAt: '2026-12-06',
    title: 'Clash Verge Rev 与 Mihomo 内核成为 2026 桌面端主流标准',
    summary:
      '系统梳理原版 Clash 与 Clash Meta 演进至 Mihomo 内核后的迁移要点、VLESS-Reality / Hysteria 2 新协议兼容性以及开源客户端防钓鱼安全指南。',
    description:
      '深入解析为什么 Clash Verge Rev + Mihomo 内核在 2026 年成为 Windows/macOS/Linux 桌面端绝对主流，并详解旧版 Clash 用户无痛迁移步骤与安全下载核验方法。',
    directAnswer:
      '随着原版 Clash 及 Clash for Windows 早已停止维护，2026 年桌面端代理生态已全面收敛至“开源社区驱动的 Mihomo 内核（原 Clash Meta）+ Clash Verge Rev / FlClash 图形壳”以及新兴的 sing-box 生态。仍在使用多年未更新旧版客户端的用户，强烈建议尽快迁移至 Clash Verge Rev，以完整支持 VLESS-Reality、Hysteria 2、现代 TUN 虚拟网卡与最新安全补丁。',
    points: [
      'Mihomo 是原 Clash Meta 更名后的延续内核，100% 向下兼容标准 Clash YAML 订阅，同时原生支持 VLESS-XTLS-Reality、Hysteria 2、TUIC、WireGuard 与 Shadowsocks 2022 等前沿协议。',
      'Clash Verge Rev 基于 Rust（Tauri）重构界面，相比早期基于 Electron 的旧客户端内存占用降低超过 60%，支持 Windows、macOS（Apple Silicon/Intel）与 Linux 全平台。',
      '仍在使用停更旧版 Clash for Windows 的用户不仅无法导入含新协议的现代订阅，还面临已知的本地 Web 漏洞与系统证书兼容隐患，迁移势在必行。',
      '搜索引擎中存在大量仿冒“Clash 中文官网”的高危钓鱼站点，下载客户端务必严格认准 GitHub 官方开源仓库发布页。',
    ],
    sections: [
      {
        id: 'ecosystem-evolution',
        heading: '从 Clash for Windows 到 Clash Verge Rev + Mihomo：桌面端生态为什么完成了统一？',
        paragraphs: [
          '回顾过去三年的代理客户端演进，许多老用户最早熟悉的是 Clash for Windows（CFW）与 ClashX。但随着原版内核及 CFW 永久停止更新，老旧内核停留在只支持 Shadowsocks、VMess 与基础 Trojan 的时代，既无法解析近年来机场广泛部署的 VLESS-XTLS-Reality 和 Hysteria 2 协议，也无法及时修复现代 Windows 11 / macOS 新版本中的 TUN 网卡兼容问题。',
          '在此背景下，社区开源接力并更名演进的 **Mihomo 内核** 迅速成为事实上的行业标准。它不仅完整继承了 Clash 强大的 Rule 规则分流引擎（GeoIP、GeoSite、Rule-Provider、Fake-IP DNS、链式代理 dialer-proxy），还将所有新一代抗封锁传输协议与性能优化融为一体。',
          '而在图形前端方面，基于 Rust + Tauri 构建的 **Clash Verge Rev** 凭借极低的内存占用（常驻仅约 30–60MB，远低于 Electron 软件动辄 300MB+）、优雅的中文界面、一键安装系统服务模式（Service Mode）开启 TUN，以及活跃的社区维护频率，无可争议地成为 2026 年 Windows、macOS 与 Linux 用户的首选桌面客户端。',
        ],
        table: {
          headers: ['对比维度', '已停更旧版客户端（如 CFW）', 'Clash Verge Rev（Mihomo 内核）'],
          rows: [
            ['协议支持范围', '仅基础 SS / VMess / Trojan', '全协议支持（含 VLESS-Reality / Hysteria 2 / SS-2022 / TUIC）'],
            ['资源占用（内存）', '较高（Electron 框架，常驻 250–400MB）', '极低（Tauri/Rust 架构，常驻约 30–60MB）'],
            ['TUN 虚拟网卡体验', '配置繁琐，新系统易报错', '内置一键服务模式安装，秒开全系统与终端接管'],
            ['安全与维护状态', '永久停更，存在历史漏洞风险', '开源社区高频持续更新，安全与系统适配有保障'],
            ['现代机场订阅兼容', '导入新协议节点时常直接报错解析失败', '完美兼容全站 13 家主流专线与极客协议机场订阅'],
          ],
        },
      },
      {
        id: 'migration-steps',
        heading: '旧版 Clash 用户 3 分钟无痛迁移至 Clash Verge Rev 操作指南',
        paragraphs: [
          '如果你电脑上目前还在跑几年前装的旧版 Clash，迁移到 Clash Verge Rev 完全不需要重买机场套餐，只需四步即可无缝切换：',
          '第一步，先在旧客户端里**关闭“系统代理”和“TUN 模式”**，然后彻底退出旧客户端并取消其开机自启（防止新旧客户端抢占本地端口或残留失效代理）。',
          '第二步，从本站客户端百科页核验的 GitHub 官方 Releases 地址下载对应你系统架构的最新安装包（Windows 常规选 `x64-setup.exe`，M 系列芯片 Mac 选 `aarch64.dmg`）。',
          '第三步，安装并启动 Clash Verge Rev，把你在机场后台（例如全站主推的边缘节点 EdgeNova 控制台）的订阅链接粘贴到“订阅”栏导入并单击激活。',
          '第四步，核对默认混合端口（Clash Verge Rev 默认使用 `7897`，如果你之前在 Git、浏览器扩展或 IDE 里硬编码过 `7890`，可以在设置里把端口顺手改回 `7890`，或者直接开启服务模式 + TUN 模式一劳永逸摆脱端口依赖）。',
        ],
      },
      {
        id: 'security-warning-phishing',
        heading: '重要安全提醒：严防搜索引擎“高仿 Clash 中文下载站”木马',
        paragraphs: [
          '正因为 Clash Verge Rev 与 Mihomo 用户基数庞大，2025–2026 年间搜索引擎中出现了大量购买广告位的山寨中文官网（域名通常包含 clash-xxx、verge-download 等字样）。这些钓鱼站提供的安装包被恶意捆绑了远控木马、剪贴板加密货币地址劫持程序，甚至会在后台窃取你的浏览器 Cookie 与订阅链接。',
          '请务必牢记一条绝对安全底线：**任何开源代理客户端（Clash Verge Rev、FlClash、v2rayN、Hiddify、sing-box）只从官方 GitHub Releases 下载；iOS 客户端（Shadowrocket、Stash、Surge）只从正规外区 App Store 下载**。本站的客户端百科（`/clients/`）已为 11 款主流工具逐一核验并标注了真实官方仓库地址，建议直接收藏核对。',
        ],
      },
    ],
    checklist: [
      '彻底关闭并退出已停更的老旧代理客户端，清除其开机自启与残留系统代理',
      '严格通过 GitHub 官方仓库下载对应 CPU 架构的最新版 Clash Verge Rev',
      '导入机场订阅并激活，确认 Mihomo 内核已正确识别全部节点与 Rule 分流规则',
      '根据需求在设置中统一端口或直接安装服务模式开启 TUN 虚拟网卡',
      '收藏官方发布渠道，切勿在搜索引擎广告或网盘群聊中下载来路不明的“汉化破解版”客户端',
    ],
    faqs: [
      {
        question: '除了 Clash Verge Rev，2026 年还有哪些值得关注的开源桌面/移动客户端？',
        answer: '桌面端与移动端跨平台开源新星 FlClash（基于 Flutter + Mihomo 内核）界面极简流畅，深受 Android 与轻量桌面用户喜爱；极客与路由器用户则广泛采用 sing-box 与 Hiddify；iOS 端依然由 Shadowrocket（小火箭）、Stash 与 Surge 三足鼎立。',
      },
      {
        question: '迁移到 Clash Verge Rev 后，原来机场的订阅链接需要更换吗？',
        answer: '绝大多数现代机场（包括边缘节点 EdgeNova 等全站收录品牌）的 Clash 订阅链接都直接兼容 Mihomo 内核，直接复制原订阅链接导入即可；如果导入后提示格式不兼容，只需在机场后台选择“Mihomo / Clash Meta 订阅”重新复制即可。',
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 完整安装教程', href: '/clients/clash-verge-rev/' },
      { label: 'Mihomo 内核深度档案', href: '/clients/mihomo/' },
      { label: '11 款主流客户端百科全览', href: '/clients/' },
    ],
  },
];

export function getNewsBySlug(slug: string): NewsArticleItem | undefined {
  return NEWS_ARTICLES.find((n) => n.slug === slug);
}
