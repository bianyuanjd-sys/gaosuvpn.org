---
title: "新手从零导入机场订阅与全平台客户端配置完整教程（2026）"
description: "详解 Windows、macOS、iOS 与 Android 平台开源/主流代理客户端选型、订阅链接导入、Rule/Global/Direct 模式差异、TUN 模式开启及常见导入报错修复。"
directAnswer: "全平台通用四步法：1）按系统安装主流客户端（桌面选 Clash Verge Rev / FlClash，iOS 选 Shadowrocket，安卓选 FlClash / Hiddify）；2）在机场后台复制订阅链接（切勿泄露给他人）；3）在客户端“订阅/配置”页粘贴链接导入并点击卡片使其处于激活选中状态；4）确认代理模式为 Rule（规则模式），打开系统代理开关即可。"
category: "新手教程"
section: "tutorials"
keywords: ["Clash 订阅导入", "Clash Verge Rev 教程", "Shadowrocket 教程", "Windows 教程", "macOS 教程", "iOS 教程", "Android 教程"]
publishedAt: "2026-12-05"
updatedAt: "2026-12-05"
readingTime: "11 分钟"
featured: true
sources:
  - label: "代理客户端百科全书（11 款软件档案）"
    url: "/clients/"
  - label: "Clash Verge Rev 详细配置档案"
    url: "/clients/clash-verge-rev/"
  - label: "Shadowrocket 小火箭使用教程"
    url: "/clients/shadowrocket/"
  - label: "VPN 连接失败诊断中心"
    url: "/diagnostics/diagnostics-master-checklist/"
faqs:
  - category: "客户端选型"
    question: "Windows 和 macOS 桌面端现在应该下载哪个 Clash 版本？"
    answer: "原版 Clash for Windows 已停更归档，2026 年桌面端主流推荐使用基于 Mihomo 内核、持续积极维护的开源客户端 Clash Verge Rev 或跨平台 FlClash；它们原生支持 VLESS-Reality 与 Hysteria 2 等现代协议。"
    relatedArticle: "/clients/clash-verge-rev/"
  - category: "客户端选型"
    question: "iPhone / iPad 为什么在国区 App Store 搜不到 Shadowrocket（小火箭）？"
    answer: "根据地区应用商店政策，代理类工具在中国大陆区 App Store 已下架。你需要登录一个非中国大陆区 Apple ID（如美区、港区或台区账号）在 App Store 中购买并下载 Shadowrocket 或 Stash，下载完成后切回日常国区账号即可正常使用。"
    relatedArticle: "/clients/shadowrocket/"
  - category: "操作问题"
    question: "订阅导入成功了，节点也有延迟数字，为什么还是上不了网？"
    answer: "最常见原因是只完成了“导入”但没有“激活配置”或“开启系统代理”。请在订阅页点击刚刚导入的卡片使其边框高亮，并回到软件首页打开“系统代理（System Proxy）”开关。"
  - category: "代理模式"
    question: "Rule（规则）、Global（全局）和 Direct（直连）三种模式有什么区别？"
    answer: "Rule 规则模式依据域名与 IP 规则库实现国内直连、海外走代理，日常应始终保持此模式；Global 全局模式让全部流量都走代理，会导致国内网站变慢并浪费流量；Direct 直连模式则等同于暂时关闭代理。"
  - category: "导入报错"
    question: "导入订阅时提示 client error(Connect) 或下载失败怎么办？"
    answer: "通常是因为订阅域名在当前网络下解析受阻，或本地残余代理占用了端口。可尝试：1）检查系统时间是否准确；2）在导入弹窗中勾选允许无效证书测试；3）用浏览器直接访问订阅链接下载 .yaml 配置文件后通过“本地文件”导入。"
    relatedArticle: "/diagnostics/diagnostics-master-checklist/"
  - category: "安全注意"
    question: "机场订阅链接可以分享给朋友一起用吗？"
    answer: "不建议直接分享订阅链接。订阅链接相当于你账号的完整节点凭证，泄露后他人可直接消耗你的套餐流量，甚至导致账号因同时在线设备数超限或并发异常被服务商封禁。"
  - category: "安卓设置"
    question: "Android 安卓手机锁屏或切换后台后代理经常自动断开怎么办？"
    answer: "这是国产安卓系统的后台省电机制强行杀掉了代理进程。请进入系统“设置 → 应用管理 → 找到 FlClash/v2rayNG → 电池设置”，改为“无限制（允许后台高耗电）”，并在多任务界面给应用加锁。"
  - category: "隐私与规则"
    question: "需要自己手动写分流规则吗？"
    answer: "绝大多数成熟机场下发的 Clash / Shadowrocket 订阅都已经自带完整的国内直连与流媒体/AI 分流规则，新手直接导入使用即可，无需手动修改 YAML 文件。"
  - category: "多设备"
    question: "家里电脑、手机和电视都需要用，是每台装客户端还是配置路由器？"
    answer: "如果只有 2–3 台个人设备，直接在各自设备上安装客户端最简单稳定；如果家里有 Apple TV、游戏主机或大量智能终端，可考虑在 OpenWrt 软路由上配置 OpenClash 或 ShellCrash 实现全屋无感分流。"
---

## 一、各平台主流开源与常用客户端对照表

在购买任何机场套餐后，第一步是准备与自己设备系统匹配的客户端。切勿通过搜索引擎来路不明的下载站获取破解版或山寨安装包，务必从 **GitHub 官方 Releases** 或 **非国区 App Store** 获取：

| 设备平台 | 推荐首选客户端 | 备选方案 | 底层内核 / 授权 |
| :--- | :--- | :--- | :--- |
| **Windows / macOS / Linux** | [Clash Verge Rev](/clients/clash-verge-rev/) | [FlClash](/clients/flclash/) / [v2rayN](/clients/v2rayn/) | Mihomo 内核 · 开源免费 |
| **iOS / iPadOS** | [Shadowrocket（小火箭）](/clients/shadowrocket/) | [Stash](/clients/stash/) / [Surge](/clients/surge/) | 非国区 App Store 付费买断 |
| **Android 安卓** | [FlClash](/clients/flclash/) | [Hiddify](/clients/hiddify/) / NekoBox | Mihomo / sing-box · 开源免费 |
| **软路由 / 家庭网关** | OpenClash / ShellCrash | sing-box 网关 | OpenWrt / Linux |

## 二、桌面端（Clash Verge Rev）标准配置四步走

### 第一步：获取并复制 Clash 订阅链接
登录服务商官网后台，找到 **“一键导入 Clash”** 或 **“复制订阅地址”** 按钮。一般标准订阅 URL 会根据客户端 User-Agent 自动下发适配 Mihomo 的 YAML 配置文件。

### 第二步：导入并激活订阅卡片
1. 打开 **Clash Verge Rev**，点击左侧菜单 **“订阅（Profiles）”**。
2. 在顶部输入框粘贴订阅链接，点击右侧 **“导入（Import）”**。
3. **关键一步**：导入成功后列表会出现新卡片，**必须鼠标左键点击该卡片**，使其边缘高亮或出现选中标记，否则软件仍在使用空白默认配置。

### 第三步：核对代理模式与挑选节点
进入左侧 **“代理（Proxies）”** 页面：
- 确认顶部模式处于 **Rule（规则模式）**。
- 展开主力策略组（如 `节点选择`），点击右侧测速按钮测试 HTTP 真连接延迟，挑选延迟较低的地区节点（使用 AI 工具时请避开香港节点，选择美/日/新节点）。

### 第四步：开启系统代理或 TUN 模式
回到左侧 **“概览 / 设置”** 页面，打开 **“系统代理（System Proxy）”** 开关。如果你需要让终端 CLI、Docker 或部分不走系统代理的桌面软件生效，请同时安装服务模式并开启 **TUN 模式**。

## 三、移动端（iOS 与 Android）配置要点

### 1. iOS（Shadowrocket 小火箭）
1. 在机场后台点击“一键导入 Shadowrocket”，或复制订阅链接后打开小火箭右上角 `+`，类型选择 `Subscribe`，粘贴 URL 并保存。
2. 在“配置”或首页确保 **“全局路由”设为 `配置（Config）`**（等同于规则分流模式），切勿长期停留在“代理（全局）”。
3. 打开顶部连接开关，首次连接需允许系统添加 VPN 描述文件并输入锁屏密码。

### 2. Android（FlClash / Hiddify）
1. 从 GitHub 官方仓库下载 `.apk` 安装包（区分 `arm64-v8a` 架构）。
2. 导入订阅并激活配置后，点击连接按钮并授予 Android VPN 权限。
3. 务必在系统电池管理中将该应用设为**允许后台运行 / 不限制省电**，避免锁屏断网。

## 四、三种代理模式深度对比

| 模式 | 工作逻辑 | 适用场景 | 注意事项 |
| :--- | :--- | :--- | :--- |
| **Rule（规则模式）** | 命中海外/代理规则走节点，国内 IP/域名直连 | **99% 日常使用场景首选** | 兼顾国内网速与海外访问，最省流量 |
| **Global（全局模式）** | 几乎全部流量强制通过选定节点转发 | 仅用于排查分流规则漏网问题 | 会导致国内网站变慢并迅速消耗套餐流量 |
| **Direct（直连模式）** | 全部流量不经过代理服务器直接发出 | 临时关闭代理但保留软件运行 | 等同于未开启翻墙连接 |

## 五、常见导入与连接报错处理

- **提示 `client error(Connect)` 或超时**：检查本地是否同时开启了其他旧代理软件占用端口；可先尝试用浏览器打开订阅链接把 `.yaml` 下载到本地，再使用客户端的“本地文件导入”功能。
- **提示 SSL/TLS 证书错误**：立即同步电脑或手机的系统时间至当前北京时间。
- **节点全部不可用**：确认机场套餐未到期且流量未耗尽，并点击订阅卡片上的刷新按钮拉取最新节点端口。
