---
name: "ReelForge Studio (剧铸工坊)"
version: "1.0.0"
theme: "dark-cinema-editorial"
colors:
  background: "#070709"
  sidebar: "#0B0B0F"
  panel: "#0D0D11"
  surface: "#131318"
  surfaceElevated: "#191920"
  primary: "#F4F4F5"
  onPrimary: "#070709"
  secondary: "#A1A1AA"
  muted: "#71717A"
  accent: "#E5A95C"
  accentHover: "#F0BA73"
  borderSubtle: "rgba(255, 255, 255, 0.08)"
  borderHover: "rgba(255, 255, 255, 0.16)"
  glassLight: "rgba(255, 255, 255, 0.055)"
  glassDark: "rgba(13, 13, 18, 0.88)"
  semanticSuccess: "#4ADE80"
  semanticWarning: "#F59E0B"
  semanticDanger: "#F87171"
typography:
  displayEditorial:
    fontFamily: "'Instrument Serif', 'Noto Serif SC', Georgia, serif"
    fontStyle: "italic"
    fontWeight: "400"
  h1:
    fontFamily: "'Inter', 'Noto Sans SC', sans-serif"
    fontSize: "4.625rem"
    lineHeight: "1.06"
    letterSpacing: "-0.03em"
    fontWeight: "500"
  h2:
    fontFamily: "'Inter', 'Noto Sans SC', sans-serif"
    fontSize: "2.75rem"
    lineHeight: "1.12"
    letterSpacing: "-0.03em"
    fontWeight: "500"
  h3:
    fontFamily: "'Inter', 'Noto Sans SC', sans-serif"
    fontSize: "1.5rem"
    lineHeight: "1.25"
    letterSpacing: "-0.02em"
    fontWeight: "500"
  body:
    fontFamily: "'Inter', 'Noto Sans SC', sans-serif"
    fontSize: "0.875rem"
    lineHeight: "1.65"
    fontWeight: "400"
  monoCode:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontVariantNumeric: "tabular-nums"
spacing:
  base: "8px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  sidebarWidth: "252px"
  topbarHeight: "56px"
  maxContentWidth: "1440px"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  iosCard: "20px"
  androidCard: "16px"
  pill: "9999px"
components:
  buttonHeightSm: "32px"
  buttonHeightMd: "40px"
  buttonHeightLg: "48px"
  inputHeight: "42px"
  modalMaxWidth: "460px"
  fabSize: "48px"
  mobileTabBarHeightIos: "82px"
  mobileTabBarHeightAndroid: "74px"
---

# Design System: ReelForge Studio（剧铸工坊）

## Overview

**ReelForge Studio（剧铸工坊）** 是面向 AI 短剧与漫剧制作工作室的工业化 ToB 协同制片操作系统。整体视觉哲学定调为 **Dark Cinema Editorial meets Liquid Glass（暗黑影院编辑美学 × 液态毛玻璃）**，灵感源自 MotionSites.ai 暗黑影院模板体系与 DaVinci Resolve 等专业影视后期软件。

- **核心产品定位**：消除传统 AI 生成的“抽盲盒”随机性，通过 3D 白模预演、剧目级角色声线锁版、无限画布协同、帧级云端审片与企业算力核算，将短剧生产改造为可核算毛利的工业流水线。
- **桌面端默认直达工作台**：桌面安装版客户端定位为高频生产力工具，启动后**直接进入制片工作台（Workspace）**，不以营销官网首屏阻塞日常制片流程；品牌商业官网主要用于 Web 获客与移动端 H5 触达。
- **四端职责分工**：
  - **桌面端（Desktop · ≥1280px）**：安装即进工作台，承载无限画布编排、3D 取景预演、分集锁排期与企业算力审计。
  - **iOS 端（iPhone 16 Pro · 393×852pt）**：面向外出的总导演与制片人，主打 9:16 竖屏逐帧审片、单手打点审批、锁版资产核验与公账熔断。
  - **安卓端（Android M3 · 412×915dp）**：遵循 Material 3 Dark 规范，提供右下角快捷打点 FAB 与实时剧目统筹闭环。
  - **手机端（Mobile Web H5 · 390×844px）**：面向外部甲方免登录防泄密审片链接，以及移动端官网访问与预约演示。

## Colors

色彩架构围绕**零色偏暗场校色环境**与**单一电影光束强调色**构建，严格禁止在工作台注入大面积高饱和彩色背景干扰画面评审。

```yaml
roles:
  canvas: "#070709"        # 影院黑曜石底色，零反光干扰
  chrome: "#0B0B0F"        # 桌面侧边栏与预览壳深炭灰
  card: "#131318"          # 标准内容卡与数据表容器
  elevated: "#191920"      # 悬浮下拉、审片待处理卡片、选中节点
  inkPrimary: "#F4F4F5"    # 胶片银白（主文字与高对比主按钮底色）
  inkSecondary: "#A1A1AA"  # 中性雾灰（次级说明与表头）
  inkMuted: "#71717A"      # 低频注释与时间戳
  accent: "#E5A95C"        # 暖钨丝琥珀金（全站唯一焦点强调色）
```

- **Obsidian Neutral Scale (`#070709` → `#191920`)**：作为所有视频监视器、无限画布与 3D 视口的绝对中性背景，保证导演审片时肤色、阴影与光影判断准确。
- **Warm Tungsten Amber (`#E5A95C` / Hover `#F0BA73`)**：模拟电影片场钨丝聚光灯，专用于激活指示条、连线光流、时间轴播放头、单集均耗数字及关键操作焦点。
- **High-Contrast Ivory CTA (`#F4F4F5` bg + `#070709` text)**：主按钮始终保持最高 WCAG AAA 对比度，凌厉清晰，避免低对比度彩色渐变按钮。
- **Low-Saturation Semantic Tokens**：过审/锁版用低透明翡翠（`#4ADE80` + `12%` 底），待修改用琥珀（`#F59E0B`），离职停权与超额熔断用玫瑰红（`#F87171`）。

## Typography

采用**电影衬线斜体 × 现代无衬线 × 等宽技术数字**的三轨字体系统：

- **Editorial Serif Accent (`Instrument Serif` + `Noto Serif SC`)**：仅用于品牌后缀（`ReelForge` *Studio*）及官网核心标题中的关键叙事词，传递高定影视工坊气质，**不得**用于表单标签、长段正文或工作台数据表。
- **UI Sans (`Inter` + `Noto Sans SC`)**：承担全部工作台导航、卡片标题、节点说明、审片正文与按钮文案。标题收紧字距（`-0.02em ~ -0.03em`），正文保持 `1.6–1.7` 宽松行高。
- **Technical Monospace (`JetBrains Mono` + `tabular-nums`)**：强制应用于时间码（`00:00:04:12`）、集数编号（`EP.12`）、镜头焦段（`35mm · f/2.0`）、资产引用词（`@苏晚晴_主造型`）以及所有金额与百分比，确保表格纵向数字绝不抖动。

## Layout

严格遵循 `8px` 基础空间网格，四端按真实设备视口与人机工程学分层布局：

- **Desktop Workspace（桌面端）**：
  - 固定左侧导航栏 `252px`（含品牌标识、剧目切换器、6 大主模块入口与底部公账卡片）。
  - 顶部面包屑与当前在制集数状态条 `56px`（`sticky top-0` + 毛玻璃穿透）。
  - 主工作区最大宽度 `1440px`，内边距 `24px–28px`；画布与审片台采用 `8:4` 或 `7:5` 非对称双栏，确保主监视器始终占据 ≥60% 视觉权重。
- **iOS Native App（393×852pt）**：
  - 顶部预留 `48px` 状态栏与 Dynamic Island 灵动岛安全区；正文单列流式排布，水平边距 `16px`。
  - 底部悬浮毛玻璃 4-Tab 导航栏 + `Home Indicator` 安全垫，正文底部预留 `96px` 滚动缓冲防止遮挡。
- **Android Native App（412×915dp）**：
  - 顶部居中打孔状态栏 + `Material 3` 紧凑型 Top App Bar。
  - 底部采用 `Material 3 Navigation Bar`（激活项带圆角胶囊背板）+ 右下角距底 `78px` 的暖金圆角方形 FAB。
- **Mobile Web H5（390×844px）**：
  - 在独立 390px 移动视口内触发完整响应式断点，顶部折叠为液态玻璃汉堡抽屉菜单，所有网格自动塌缩为单列，表格启用横向安全滚动。

## Elevation & Depth

暗黑界面不依赖厚重黑色投影制造层次，而是通过**表面明度阶梯 + 1px 顶部玻璃内高光 + 极细边界线**建立精准空间深度：

- **Level 0（Canvas / Monitor `#070709`）**：最深层画布、无限点阵网格与播放器黑框。
- **Level 1（Cinema Card `#131318`）**：`1px solid rgba(255, 255, 255, 0.08)` + `inset 0 1px 0 rgba(255, 255, 255, 0.05)`，悬停态边框过渡至 `rgba(229, 169, 92, 0.34)`。
- **Level 2（Liquid Glass Overlay）**：
  - 亮透态（`.liquidGlass`）：`backdrop-filter: blur(22px) saturate(140%)`，配 `inset 0 1px 0 rgba(255, 255, 255, 0.16)`，用于悬浮导航与取景器浮标。
  - 深邃态（`.liquidGlassDark`）：`backdrop-filter: blur(24px)`，用于模态弹窗、预约演示与剪映导出浮层。

## Shapes

圆角体系随端形态与组件密度严格区分，杜绝随意混用：

- **全局主按钮与状态切换器**：全圆角胶囊（`9999px`），在暗黑直角网格中形成明确可点击视觉锚点。
- **桌面端大卡片与监视器容器**：`16px`（`rounded-2xl`）至 `24px`（`rounded-3xl`）；内部嵌套缩略图与输入控件采用 `12px`（`rounded-xl`）保持同心圆角比例。
- **iOS 原生端**：采用柔和连续大圆角（主卡片 `20px`、内嵌条目 `18px`、输入条胶囊化）。
- **Android Material 3 端**：遵循 M3 容器几何（主卡片 `16px`、FAB 为 `16px` 圆角方形、底部激活指示器为 `9999px` 胶囊）。
- **技术标签与版本号**：克制小圆角 `6px`（`rounded-md`），严禁把静态元数据做成膨胀胶囊按钮。

## Motion & Micro-interaction

全站坚持零重型动画依赖，所有过渡均由纯 CSS 实现并响应 `prefers-reduced-motion`：

- **交互过渡基线**：颜色、边框与表面微抬升统一 `200ms–220ms ease`。
- **电影推轨动效（`animateCinemaDrift`）**：官网首屏虚拟片场背景以 `28s ease-in-out` 做 `1.03 → 1.09` 极缓慢微推拉，营造真实轨道机呼吸感。
- **光标钨丝微光**：官网 Hero 区域响应鼠标坐标渲染柔和暖琥珀径向光晕（透明度 `0.085`），强化片场追光质感。
- **抽屉与菜单动效**：移动端抽屉菜单采用错峰位移透明度过渡（`75ms / 100ms / 150ms`），点击即响应无阻滞。

## Components

所有组件须严格遵守以下原子规格、状态机与平台差异，确保新页面与既有工作台保持一致的工业精度。

### 1. 基础原子组件（Core Primitives）

#### 1.1 按钮（Buttons）
| 变体 | 默认态（Default） | 悬停态（Hover） | 尺寸与圆角 | 适用场景 |
| --- | --- | --- | --- | --- |
| **Primary（主按钮）** | 背景 `#F4F4F5`，文字 `#070709`，字重 `500` | 背景 `#FFFFFF`，微弱银白外光晕 | 高 `36px–48px`，全圆角 `9999px` | 进入工作台、确认重抽、导出草稿、提交表单（单屏主操作 ≤ 1 个） |
| **Liquid Glass（玻璃次按钮）** | `.liquidGlass` 材质，文字 `#F4F4F5` | 边框过渡至 `rgba(229,169,92,0.5)` | 高 `36px–46px`，全圆角 `9999px` | 观看演示、复制审片链接、3D 预演快捷入口 |
| **Secondary（暗场次按钮）** | 背景 `rgba(255,255,255,0.06)`，边框 `rgba(255,255,255,0.1)`，文字 `#F4F4F5` | 背景 `rgba(255,255,255,0.12)` | 高 `32px–40px`，圆角 `8px–12px` | 表格行内「画布/审片」、工具栏开关 |
| **Ghost（幽灵按钮）** | 透明底，文字 `#A1A1AA` | 背景 `rgba(255,255,255,0.05)`，文字 `#F4F4F5` | 高 `32px–36px`，圆角 `8px–12px` | 图标按钮、画布缩放微调、返回官网 |
| **Semantic Toggle（风控/锁版开关）** | 正常态暗底灰边；警报/停权态 `rgba(248,113,113,0.15)` 底 + `#F87171` 字 | 边框切换至目标语义色 `40%` 透明 | 高 `30px–34px`，圆角 `8px` | 离职一键停权、资产解锁/锁版切换 |

- **通用状态约束**：
  - `Disabled`：`opacity: 0.55`、`pointer-events: none`，不改变主色板。
  - `Loading`：保持原按钮宽度避免抖动，前置 `16px` 旋转图标（`animate-spin`）并替换为进行中动词（如「正在调用企业通道渲染...」）。
  - `Focus-Visible`：统一使用 `rgba(229,169,92,0.6)` 边框高亮，不使用浏览器默认蓝色外框。

#### 1.2 输入框、文本域与选择器（Inputs / Textarea / Select）
- **基础外观**：背景 `rgba(255,255,255,0.04–0.05)`，边框 `1px solid rgba(255,255,255,0.10)`，文字 `#F4F4F5`（`13px–14px`），占位符 `#71717A`。
- **尺寸与圆角**：单行输入与下拉框高 `40px–42px`（圆角 `12px`，搜索框可用全圆角）；导演指令文本域默认 `3` 行且禁止自由拉伸（`resize-none`）；表格内数字配额输入框宽 `112px`、圆角 `8px`、强制 `JetBrains Mono` + `tabular-nums`。
- **焦点态（Focus）**：边框切为 `rgba(229,169,92,0.6)`，无刺眼外发光。
- **下拉菜单（Select / Popover）**：原生下拉背景显式设为 `#131318`，自定义下拉容器使用 `#16161D` + `border-white/12` + `shadow-2xl`。

#### 1.3 分段控制器与筛选条（Segmented Control & Filter Pills）
- **Segmented Control（互斥视图切换）**：外框 `bg-white/[0.04]` + `border-white/[0.08]` + `padding: 2px–4px` + 全圆角；选中项用 `#F4F4F5` 底 `#070709` 字（或暖金 `20%` 底 `#E5A95C` 字），用于「桌面/iOS/安卓/手机端切换」「16:9 与 9:16 切换」。
- **Filter Chips（分类筛选）**：单行水平排列，选中态纯白黑字，未选态 `bg-white/[0.03]` + `#A1A1AA` 字。

#### 1.4 状态徽标与元数据标签（Badges & Status Indicators）
- **阶段圆点（Status Dot）**：表格阶段列采用「`8px` 语义圆点 + 纯文字」，禁止给每一行阶段套高饱和胶囊背景。
- **紧凑技术徽标（Technical Badge）**：仅用于关键版本与风控态（如 `V3 LOCKED`、`锁持中 · 周予安`、`RECOMMENDED`），采用 `11px` `JetBrains Mono`、内边距 `2px 8px`、圆角 `6px`、低透明语义底（`12%–15%`）+ 细边框（`25%–35%`）。

#### 1.5 模态弹窗与 Toast 反馈（Modals & Toasts）
- **Modal 容器**：全屏遮罩 `bg-black/75` + `backdrop-blur-md`；内容体采用 `.liquidGlassDark`，标准表单弹窗最大宽 `460px`（视频预览弹窗 `820px`），圆角 `24px`，内边距 `24px–28px`，右上角固定 `32×32px` 圆形关闭按钮。
- **Toast 轻量提示**：用于同步、划拨与打点即时反馈，采用 `#181822/95` + `border-[#E5A95C]/45` 细框 + 暖金勾选图标，停留 `1.8s` 后自动消失。

#### 1.6 进度条与时间轴滑块（Progress Bar & Timeline Scrubber）
- **进度条**：轨道高 `6px`、`bg-white/[0.08]` 全圆角，填充色固定为暖琥珀金 `#E5A95C`。
- **审片时间轴滑块**：原生 range `accent-color: #E5A95C`，下方紧贴 `12px` 批注打点轨，未闭环批注为 `#E5A95C` 圆点（`10px`），已过审批注为 `#4ADE80` 圆点，悬停放大 `1.25×` 并支持点击直跳该帧。

---

### 2. 核心业务复合组件（Studio Domain Components）

#### 2.1 桌面端固定侧边栏与剧目切换器（Sidebar & Project Switcher）
- 宽固定 `252px`、底色 `#0B0B0F`、右边框 `1px solid rgba(255,255,255,0.07)`，分为四段：品牌标识 → 剧目切换下拉卡 → 6 大模块主导航 → 底部公账余额卡与返回官网按钮。
- 激活导航项采用 `bg-white/[0.07]` + 左侧 `2.5px` 暖琥珀金圆角竖条 + 图标高亮 `#E5A95C`；审片入口右侧显示等宽未闭环角标。

#### 2.2 剧目暗幕横幅与经营 KPI 卡片（Project Hero & KPI Cards）
- **剧目横幅**：最小高 `210px`、圆角 `24px`，底图铺设当前剧目暗调剧照（`opacity: 0.55`）并叠加左深右透暗黑渐变遮罩（`rgba(7,7,9,0.94) → rgba(7,7,9,0.35)`），保证左侧剧名与交付进度高对比可读。
- **KPI 四联卡**：使用 `.cinemaCard`（圆角 `16px`，内边距 `20px`），结构固定为「12.5px 指标名 → 28px Light `tabular-nums` 核心大数 → 12px 经营注释」，严禁堆砌多余图标与边框装饰。

#### 2.3 工业排期与算力 RBAC 数据表（Studio Data Tables）
- 极简无竖线、无斑马纹设计；表头为 `11.5px` `JetBrains Mono` 大写 `#71717A`，行分割线 `rgba(255,255,255,0.05)`，行悬停 `bg-white/[0.025]`。
- 金额、单集均耗、废片率、毛利率列强制**右对齐 + 等宽数字**；离职停权行整行 `opacity: 0.5` 并叠加极弱玫瑰红底警示。

#### 2.4 无限画布节点与贝塞尔连线（Canvas Nodes & Edges）
- **画布底面**：`.canvasGridSurface`（`#09090C` + `24px` 间距微亮圆点阵 + 左上极柔和暖金环境晕），支持空白区拖拽平移与 `55%–125%` 缩放。
- **节点卡片**：宽 `236px–274px`、圆角 `16px`、底色 `#121218/95`；头部包含 `6px` 分类色点（`SCRIPT` 银灰 / `BIBLE LOCK` 翡翠 / `3D PREVIS` 天蓝 / `VIDEO GEN` 暖金 / `TIMELINE` 浅紫）+ 锁版小锁图标；正文可嵌 `112px` 高预览缩略图与底部等宽预扣费用。
- **高亮规则**：常规边框 `rgba(255,255,255,0.10)`；点击选中切为 `#E5A95C/75` 并点亮所有关联贝塞尔曲线（从虚线 `rgba(255,255,255,0.18)` 变为实线 `#E5A95C` `2.2px`）；由审片批注回跳时触发 `2px` 暖金外光晕锁定焦点。

#### 2.5 3D 导演取景器与片场卡片（3D Viewfinder & Stage Cards）
- **取景器画框**：`16:9` 纯黑画框内嵌三分线安全框（`border-white/20` + 内部 `10%` 白线）与中心 `20×20px` 暖金准星；左下角显示轨道参数，右下角显示布光预设，均使用 `.liquidGlassDark` 胶囊浮标。
- **右侧控制台**：分「预设导演机位（焦段 + 俯仰角 + 运镜路径）」与「片场打光模式」两组，底部固定全宽主按钮一键导出深度图至画布。

#### 2.6 剧目锁版资产卡片（Project Bible Cards）
- 统一三列网格、圆角 `16px`：
  - **视觉资产卡（角色定妆 / 核心场景）**：顶部 `224px` 剧照（角色图强制 `object-top` 保头构图）+ 底部暗场渐隐 + 左上分类标 + 右上锁版状态标。
  - **固定声线卡**：顶部 `224px` 暗黑声纹可视化区（15 根暖金圆头柱状波形 + `48kHz` 声纹参数），保持与图文卡完全齐平的高度。
- 卡片中部展示等宽 `@引用词`（`#E5A95C`）、资产名与约束说明；底部左显定版人、右置「锁版/解锁」切换键。

#### 2.7 逐帧审片监视器与批注卡片（Frame Review Monitor & Notes）
- 播放器外框 `#040406`，支持一键在 `16:9` 全宽与 `9:16`（宽 `240px–270px`）竖屏短剧画框间平滑过渡；画面中央叠加 `-12deg` 半透明防泄密水印（`rgba(255,255,255,0.15)`），左上角固定等宽实时时间码。
- 右侧批注卡片：未闭环批注采用 `#17171F` + `border-[#E5A95C]/25`，已闭环批注降不透明度 `75%`；每条批注底部左侧提供「定位到对应画布节点」暖金跳转链，右侧提供「标记完成/已闭环」按钮。

---

### 3. 四端专有组件规范（Platform-Specific Components）

#### 3.1 iOS 原生端组件（iPhone 16 Pro · 393×852pt）
- **顶部安全区与导航**：顶部集成 `48px` 状态栏 + 居中 `112×26px` Dynamic Island 灵动岛；导航栏采用毛玻璃大标题（`20px` Semibold）+ 顶部 `10px` 暖金品牌眉标 `REELFORGE iOS`。
- **内容卡片**：采用 iOS Inset Grouped 连续大圆角（主卡片 `20px`、列表项 `18px`），输入打点条与主操作按钮全胶囊化（`9999px`）。
- **底部毛玻璃 TabBar**：固定底部、背景 `#0D0D12/88` + `backdrop-blur-2xl` + 顶部分割线，4 个 Tab（竖屏审片 / 剧目排期 / 锁版资产 / 算力风控）以纯图标 + `10px` 标签排布，激活态整组切换 `#E5A95C`，底部居中预留 `128×4px` Home Indicator。

#### 3.2 安卓原生端组件（Android Flagship · 412×915dp · Material 3 Dark）
- **顶部打孔状态栏与 Top App Bar**：顶部 `40px` 居中打孔状态栏 + 紧凑 `Material 3` 顶栏（左侧 `28×28px` 暖金细边 `RF` 方标 + 标题与当前集数副标题）。
- **Material 3 卡片与按钮**：容器统一 `16px` 圆角（`rounded-2xl`），按钮与输入框采用 `12px` 圆角（`rounded-xl`），区别于 iOS 的全胶囊语言。
- **浮动操作按钮（FAB）**：审片页右下角悬浮 `48×48px` 暖琥珀金圆角方形 FAB（`rounded-2xl`，`#E5A95C` 底 + `#070709` 图标 + 暖金投影），一键展开/收起帧级打点输入条。
- **Material 3 Navigation Bar**：底色 `#121219`，激活项图标包裹 `56×28px` 暖金 `20%` 透明胶囊指示背板，底部居中 `96×4px` 系统手势指示条。

#### 3.3 手机 Web H5 端组件（Mobile Web · 390×844px）
- **悬浮折叠导航**：顶部液态玻璃胶囊栏仅保留左侧品牌标与右侧汉堡菜单键；展开后以 `.liquidGlassDark` 圆角抽屉呈现导航链接（带 `75ms / 100ms / 150ms` 错峰渐入）与底部全宽主/次双按钮。
- **响应式容器适配**：通过真实 `390px` 视口加载完整 Web 页面，所有 Bento 卡片、双栏工作台与价格卡自动塌缩为单列，排期表与账单表启用横向滚动，保障外部甲方免登录审片与移动端官网浏览零截断。

## Voice & Content Strategy

面向短剧工作室老板、总导演、分镜师与制片统筹，文案须**专业、克制、重经营结果与工业精度**，拒绝空泛 AI 营销口号。

### Do's
- **DO** 优先使用影视制片与短剧工业术语（如「白模预演」「锁版圣经」「3 秒黄金钩子」「单集均耗」「废片率」「剪映多轨草稿」）。
- **DO** 在所有算力、价格、集数、毛利率与时间码数字上强制启用 `tabular-nums` 与等宽字体。
- **DO** 在企业算力相关界面明确强调「上游密钥脱敏」「业务档位计费」「日耗红线熔断」与「防泄密水印」。
- **DO** 让桌面端默认直接打开工作台，保障工作室高频生产效率。

### Don'ts
- **DON'T** 在工作台主界面使用高饱和纯绿、霓虹紫或浅色强反光大背景，避免破坏导演校色与审片专注度。
- **DON'T** 将静态标签、时间码或状态文案包装成大量花哨的胶囊按钮（严格控制视觉噪音）。
- **DON'T** 在前端 UI 暴露任何上游模型原始 API Key 或具体第三方厂商接口路径。
- **DON'T** 把桌面端复杂多列表格原封不动压缩塞进手机端，iOS 与安卓端必须聚焦 9:16 竖屏审片与快捷审批风控。
