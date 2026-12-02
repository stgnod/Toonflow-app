import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clapperboard,
  Film,
  Layers,
  Lock,
  Menu,
  Play,
  ShieldCheck,
  Sliders,
  Sparkles,
  X,
} from "lucide-react";
import { studioImages } from "../data/studioData";

interface LandingViewProps {
  onEnterWorkspace: (initialTab?: string) => void;
}

const workflowSteps = [
  {
    index: "01",
    title: "剧本拆镜与红果钩子编排",
    subtitle: "Script to Shotlist",
    desc: "导入整部 80 集短剧剧本，AI 制片人按竖屏节奏自动拆解前 3 秒黄金钩子、情绪反转点与景别清单，并强制挂载全剧锁版资产。",
    metric: "80 集拆镜耗时 14 分钟",
    image: studioImages.ancientScene,
    caption: "《长安夜行录》EP.12 · 雨夜青石巷分镜定调",
  },
  {
    index: "02",
    title: "3D 白模预演锁定机位与走位",
    subtitle: "Virtual Pre-Visualization",
    desc: "在内置 3D 片场中摆放角色、灯光与 35mm 推轨路径，先看 3D 预演确认构图与运动轨迹，再导出深度图驱动视频生成，把抽卡废片率压到 18% 以下。",
    metric: "无效抽卡成本降低 62%",
    image: studioImages.previsStage,
    caption: "TrumanMap 3D 片场 · 弧形轨道与视锥预演",
  },
  {
    index: "03",
    title: "无限画布多岗协同与锁版资产",
    subtitle: "Node Canvas & Asset Bible",
    desc: "分集锁机制防止多人覆盖画布，总导演锁定的 @角色定妆、@核心场景 与固定声线全剧强制生效，执行人员仅按业务档位一键出片。",
    metric: "跨 80 集角色一致率 96.4%",
    image: studioImages.leadCharacter,
    caption: "Project Bible · @苏晚晴_主造型 V3 锁版",
  },
  {
    index: "04",
    title: "帧级云端审片与剪映工程直出",
    subtitle: "Frame-Sync Review & Delivery",
    desc: "甲方无需注册即可在带防泄密水印的审片链接上按帧打点批注，意见一键跳回对应画布节点重抽，定稿直出剪映 / CapCut 多轨草稿包。",
    metric: "单集后期交付提速 4.5 倍",
    image: studioImages.modernScene,
    caption: "《黑金契约》EP.23 · 帧级审片与多轨交付",
  },
];

const pricingPlans = [
  {
    name: "精品创作版",
    enName: "Boutique Studio",
    price: "¥2,980",
    unit: "/ 月",
    seats: "含 8 个协同席位 · 2 部在制剧目",
    desc: "适合刚从个人散兵转向团队化交付的 AI 短剧/漫剧创作小组。",
    features: [
      "无限画布分集协同与 3D 白模预演库",
      "剧目级角色/场景/声线锁版（Project Bible）",
      "帧级云端审片与甲方免登录分享链接",
      "企业公账算力池 + 按业务档位统一计费",
    ],
    highlighted: false,
  },
  {
    name: "旗舰工坊版",
    enName: "Production House",
    price: "¥7,980",
    unit: "/ 月",
    seats: "含 25 个协同席位 · 不限剧目数量",
    desc: "面向月产 4~10 部短剧的成熟制作公司，打通成本核算与工业流水线。",
    features: [
      "包含精品创作版全部核心能力",
      "单集/单剧算力成本与废片率自动核算看板",
      "6 大制片岗位 RBAC 权限与员工日耗红线熔断",
      "剪映 / CapCut 多轨草稿与 SRT 字幕一键打包",
      "多上游高并发视频模型双通道自动容灾路由",
    ],
    highlighted: true,
  },
  {
    name: "MCN / 私有化版",
    enName: "Enterprise Vault",
    price: "定制报价",
    unit: "/ 年",
    seats: "50+ 席位 · 专属云或局域网私有部署",
    desc: "面向大型影视 MCN、承制基地与版权平台，满足最高级别资产安全要求。",
    features: [
      "私有化部署 + 企业自有 OSS 存储直连",
      "动态隐形水印与离职人员一键踢出交接",
      "专属 3D 定制片场建模与企业模型路由接入",
      "独立 SLA 保障与驻场导演工作流培训",
    ],
    highlighted: false,
  },
];

export default function LandingView({ onEnterWorkspace }: LandingViewProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [heroPreviewIndex, setHeroPreviewIndex] = useState(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [cursorSpot, setCursorSpot] = useState({ x: 52, y: 38 });
  const [demoForm, setDemoForm] = useState({ studioName: "", contact: "", teamSize: "10-25 人团队" });
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const heroReels = [
    { label: "01 · 虚拟片场主镜", tag: "ARRI 35mm · 24fps", img: studioImages.heroStage },
    { label: "02 · 3D 白模预演", tag: "TrumanMap 推轨", img: studioImages.previsStage },
    { label: "03 · 古风悬疑实片", tag: "长安夜行录 EP.12", img: studioImages.ancientScene },
  ];

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorSpot({ x, y });
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoForm.studioName.trim() || !demoForm.contact.trim()) return;
    setDemoSubmitted(true);
  };

  const currentStep = workflowSteps[activeStep];

  return (
    <div className="min-h-screen bg-[#070709] text-[#f4f4f5] overflow-x-hidden">
      {/* ================= HERO SECTION (MotionSites Dark Cinema Editorial) ================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between"
      >
        {/* Cinematic Background Layer with Slow Camera Drift */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#050507]">
          <img
            src={heroReels[heroPreviewIndex].img}
            alt="AI 短剧虚拟制片片场"
            className="h-full w-full object-cover object-center opacity-70 animateCinemaDrift transition-opacity duration-700"
          />
          {/* Deep Obsidian Cinema Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,9,0.74) 0%, rgba(7,7,9,0.28) 42%, rgba(7,7,9,0.88) 86%, #070709 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 72% 28%, rgba(229,169,92,0.14), transparent 55%), linear-gradient(90deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.42) 55%, rgba(7,7,9,0.68) 100%)",
            }}
          />
          {/* Subtle Cursor-Reactive Tungsten Glow */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              background: `radial-gradient(620px circle at ${cursorSpot.x}% ${cursorSpot.y}%, rgba(229, 169, 92, 0.085), transparent 60%)`,
            }}
          />
          <div className="absolute inset-0 filmGrainOverlay" />
        </div>

        {/* Floating Liquid-Glass Top Navigation */}
        <header className="relative z-30 mx-auto w-full max-w-[1380px] px-5 sm:px-8 pt-5 sm:pt-6">
          <div className="liquidGlass rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 text-left focus:outline-none group"
            >
              <span className="h-8 w-8 rounded-full bg-[#f4f4f5] text-[#070709] flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Clapperboard className="h-4 w-4" />
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#f4f4f5]">
                  ReelForge
                </span>
                <span className="fontEditorial italic text-[17px] text-[#e5a95c]">Studio</span>
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-8 text-[13.5px] text-[#a1a1aa]">
              <a href="#capabilities" className="hover:text-[#f4f4f5] transition-colors">
                核心引擎
              </a>
              <a href="#workflow" className="hover:text-[#f4f4f5] transition-colors">
                工业流水线
              </a>
              <a href="#pricing" className="hover:text-[#f4f4f5] transition-colors">
                企业方案
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDemoSubmitted(false);
                  setDemoModalOpen(true);
                }}
                className="px-4 py-2 rounded-full text-[13px] font-medium text-[#d4d4d8] hover:text-[#f4f4f5] hover:bg-white/[0.06] transition-colors"
              >
                预约演示
              </button>
              <button
                type="button"
                onClick={() => onEnterWorkspace("overview")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-4 py-2 text-[13px] font-medium text-[#070709] hover:bg-white transition-all shadow-[0_0_24px_rgba(244,244,245,0.18)]"
              >
                进入工作台
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              aria-label="切换导航菜单"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden h-9 w-9 rounded-full flex items-center justify-center text-[#f4f4f5] hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Mobile Staggered Liquid-Glass Drawer */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
              mobileMenuOpen ? "max-h-80 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0 pointer-events-none"
            }`}
          >
            <div className="liquidGlassDark rounded-2xl p-4 space-y-2">
              {[
                { label: "核心引擎", href: "#capabilities", delay: "delay-75" },
                { label: "工业流水线", href: "#workflow", delay: "delay-100" },
                { label: "企业方案", href: "#pricing", delay: "delay-150" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl text-[14px] text-[#d4d4d8] hover:bg-white/[0.06] hover:text-white transition-all duration-300 ${
                    item.delay
                  } ${mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onEnterWorkspace("overview");
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#f4f4f5] text-[#070709] text-[13.5px] font-medium"
                >
                  进入制片工作台
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setDemoSubmitted(false);
                    setDemoModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl border border-white/15 text-[#d4d4d8] text-[13.5px]"
                >
                  预约企业演示
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Main Content */}
        <div className="relative z-20 mx-auto w-full max-w-[1380px] px-5 sm:px-8 pt-14 pb-10 flex-1 flex flex-col justify-center">
          <div className="max-w-[820px]">
            <div className="inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-[#e5a95c] fontMonoCode mb-6">
              <span className="h-[1px] w-8 bg-[#e5a95c]/70" />
              <span>AI SHORT DRAMA PRODUCTION OS · ENTERPRISE</span>
            </div>

            <h1 className="text-[40px] sm:text-[62px] lg:text-[74px] leading-[1.06] tracking-[-0.03em] font-medium text-[#f4f4f5]">
              让 AI 短剧从
              <span className="fontEditorial italic font-normal text-[#e5a95c] px-2">
                随机抽卡
              </span>
              <br />
              迈入工业化制片时代
            </h1>

            <p className="mt-6 max-w-[590px] text-[15.5px] sm:text-[17px] leading-[1.7] text-[#a1a1aa] font-light">
              专为短剧与漫剧工作室打造的协同制片操作系统。融合 3D 白模片场预演、剧目级角色声线锁版、帧级云端审片与单集算力核算，让每一分算力都精准落在成片镜头里。
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onEnterWorkspace("overview")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f4f5] px-7 py-3.5 text-[14.5px] font-medium text-[#070709] hover:bg-white transition-all shadow-[0_12px_36px_rgba(244,244,245,0.16)]"
              >
                进入短剧制片工作台
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="liquidGlass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[14.5px] font-medium text-[#f4f4f5] hover:border-[#e5a95c]/50 transition-all"
              >
                <span className="h-6 w-6 rounded-full bg-[#e5a95c]/20 border border-[#e5a95c]/50 flex items-center justify-center text-[#e5a95c]">
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </span>
                观看 90 秒片场实录
              </button>
            </div>
          </div>
        </div>

        {/* Hero Bottom Cinema Telemetry & Interactive Reel Switcher */}
        <div className="relative z-20 mx-auto w-full max-w-[1380px] px-5 sm:px-8 pb-8 sm:pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[12px] fontMonoCode text-[#a1a1aa]">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e5a95c]" />
              24FPS · 9:16 & 16:9 NATIVE
            </span>
            <span>TRUMANMAP 3D PREVIS</span>
            <span>JIANYING / CAPCUT SYNC</span>
          </div>

          {/* Interactive Monitor Scene Switcher */}
          <div className="liquidGlassDark rounded-2xl p-2 flex items-center gap-2 self-start lg:self-auto">
            {heroReels.map((reel, idx) => {
              const active = idx === heroPreviewIndex;
              return (
                <button
                  key={reel.label}
                  type="button"
                  onClick={() => setHeroPreviewIndex(idx)}
                  className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-all ${
                    active
                      ? "bg-white/[0.09] border border-[#e5a95c]/45"
                      : "border border-transparent hover:bg-white/[0.04]"
                  }`}
                >
                  <img
                    src={reel.img}
                    alt={reel.label}
                    className="h-10 w-16 rounded-lg object-cover shrink-0 border border-white/10"
                  />
                  <div className="hidden sm:block pr-1">
                    <div className="text-[12px] font-medium text-[#f4f4f5] leading-tight">
                      {reel.label}
                    </div>
                    <div className="text-[10.5px] fontMonoCode text-[#a1a1aa] mt-0.5">
                      {reel.tag}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PROOF METRICS STRIP ================= */}
      <section className="border-y border-white/[0.07] bg-[#0a0a0e]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: "¥198", label: "单集平均 AI 算力成本", note: "相比盲抽降低 62%" },
            { value: "17.4%", label: "全链路平均抽卡废片率", note: "3D 白模预演锁机位" },
            { value: "96.4%", label: "80 集长剧角色一致性", note: "剧目级 Bible 强制锁定" },
            { value: "4.5×", label: "工作室单周交付集数", note: "帧级审片直出剪映草稿" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="text-[32px] sm:text-[40px] font-light tracking-[-0.03em] text-[#f4f4f5] tabular-nums">
                {stat.value}
              </div>
              <div className="text-[14px] font-medium text-[#d4d4d8]">{stat.label}</div>
              <div className="text-[12px] text-[#71717a]">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 01 · CAPABILITIES BENTO ================= */}
      <section id="capabilities" className="mx-auto max-w-[1380px] px-5 sm:px-8 py-24 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-[12px] fontMonoCode tracking-[0.2em] uppercase text-[#e5a95c] mb-3">
              01 / CORE ARCHITECTURE
            </div>
            <h2 className="text-[32px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-[#f4f4f5]">
              为工业化短剧产能而生的
              <span className="fontEditorial italic font-normal text-[#e5a95c] ml-2">
                四大核心引擎
              </span>
            </h2>
          </div>
          <p className="max-w-[420px] text-[14.5px] leading-relaxed text-[#a1a1aa]">
            不是把零散 AI 工具拼在一起，而是以真实影视制片流程重建角色资产、空间调度、帧级审片与算力风控。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Featured Card 1: 3D Previs */}
          <div className="lg:col-span-7 cinemaCard cinemaCardHover rounded-3xl overflow-hidden flex flex-col justify-between group">
            <div className="p-7 sm:p-8 pb-5">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] fontMonoCode tracking-[0.16em] uppercase text-[#e5a95c]">
                  TRUMANMAP 3D PREVIS
                </span>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace("previs")}
                  className="text-[12.5px] text-[#a1a1aa] hover:text-[#f4f4f5] inline-flex items-center gap-1 transition-colors"
                >
                  体验 3D 片场 <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <h3 className="mt-3 text-[24px] font-medium text-[#f4f4f5] tracking-[-0.02em]">
                先走 3D 白模机位，再生成电影级成片
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#a1a1aa] max-w-[540px]">
                内置古风宫廷、都市豪门、暗夜悬疑高频 3D 虚拟片场。导演直接拖拽 35mm 推轨与过肩机位，一键输出深度图与运动骨架喂给视频大模型，彻底终结“运镜抽盲盒”。
              </p>
            </div>
            <div className="relative h-[260px] sm:h-[310px] mx-5 mb-5 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={studioImages.previsStage}
                alt="3D 白模片场预演"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[12px] fontMonoCode text-[#d4d4d8]">
                <span>CAM-03 · 35MM DOLLY ARC · 12.5M</span>
                <span className="text-[#e5a95c]">DEPTH + POSE SYNC</span>
              </div>
            </div>
          </div>

          {/* Featured Card 2: Project Bible */}
          <div className="lg:col-span-5 cinemaCard cinemaCardHover rounded-3xl overflow-hidden flex flex-col justify-between group">
            <div className="p-7 sm:p-8 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] fontMonoCode tracking-[0.16em] uppercase text-[#e5a95c]">
                  PROJECT BIBLE LOCK
                </span>
                <Lock className="h-4 w-4 text-[#e5a95c]" />
              </div>
              <h3 className="mt-3 text-[24px] font-medium text-[#f4f4f5] tracking-[-0.02em]">
                全剧锁版资产圣经
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#a1a1aa]">
                总导演一键锁版 @角色定妆、@场景光影 与固定声线，80 集并行生产不跑脸、不串服，执行人员只可引用不可篡改。
              </p>
            </div>
            <div className="relative h-[260px] sm:h-[310px] mx-5 mb-5 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={studioImages.leadCharacter}
                alt="角色定妆锁版卡"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/90 via-[#070709]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <div className="text-[14px] font-medium text-[#f4f4f5]">@苏晚晴_主造型</div>
                  <div className="text-[12px] text-[#a1a1aa]">第 1~40 集强制绑定 · 锁脸权重 0.92</div>
                </div>
                <span className="text-[11px] fontMonoCode px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  V3 LOCKED
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Card 3: Frame-Sync Review */}
          <div className="lg:col-span-6 cinemaCard cinemaCardHover rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#e5a95c]">
                  <Film className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace("review")}
                  className="text-[12.5px] text-[#a1a1aa] hover:text-[#f4f4f5] inline-flex items-center gap-1"
                >
                  进入审片台 <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <h3 className="text-[21px] font-medium text-[#f4f4f5]">
                帧级审片标注，一键回跳重抽节点
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#a1a1aa]">
                告别微信群发 MP4 靠截图沟通。支持 9:16 竖屏 / 16:9 横屏切换，甲方在时间轴精确到帧打点评论，执行同学点击批注直接定位到无限画布对应镜头节点原地重抽。
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between text-[12.5px] fontMonoCode text-[#a1a1aa]">
              <span>TIMECODE 00:00:04:12 → NODE-VIDEO-04</span>
              <span className="text-[#e5a95c]">动态防泄密水印</span>
            </div>
          </div>

          {/* Secondary Card 4: Cost & Billing */}
          <div className="lg:col-span-6 cinemaCard cinemaCardHover rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#e5a95c]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace("billing")}
                  className="text-[12.5px] text-[#a1a1aa] hover:text-[#f4f4f5] inline-flex items-center gap-1"
                >
                  查看核算中心 <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <h3 className="text-[21px] font-medium text-[#f4f4f5]">
                企业公账算力池、日耗熔断与单集 ROI 核算
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#a1a1aa]">
                员工永不接触上游模型 API Key，按业务画质档位统一扣费。老板实时掌握每部剧、每一集、每位执行人员的算力消耗与毛利率，单日超额自动熔断止损。
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between text-[12.5px] fontMonoCode text-[#a1a1aa]">
              <span>RBAC 6 岗位隔离 · 离职一键回收</span>
              <span className="text-emerald-400">单集毛利 78.2%</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 02 · INTERACTIVE WORKFLOW SHOWCASE ================= */}
      <section id="workflow" className="border-t border-white/[0.07] bg-[#0a0a0e]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-24 sm:py-28">
          <div className="mb-14">
            <div className="text-[12px] fontMonoCode tracking-[0.2em] uppercase text-[#e5a95c] mb-3">
              02 / PRODUCTION PIPELINE
            </div>
            <h2 className="text-[32px] sm:text-[44px] font-medium tracking-[-0.03em] text-[#f4f4f5]">
              四步闭环，把不确定创作变成
              <span className="fontEditorial italic font-normal text-[#e5a95c] ml-2">
                可复制流水线
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step List */}
            <div className="lg:col-span-5 space-y-2.5">
              {workflowSteps.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.index}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left rounded-2xl p-5 transition-all border ${
                      isActive
                        ? "bg-[#15151c] border-[#e5a95c]/45 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
                        : "bg-transparent border-white/[0.06] hover:bg-white/[0.03] hover:border-white/[0.12]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[12px] fontMonoCode ${
                          isActive ? "text-[#e5a95c]" : "text-[#71717a]"
                        }`}
                      >
                        STEP {step.index} · {step.subtitle}
                      </span>
                      <span className="text-[11.5px] fontMonoCode text-[#a1a1aa] tabular-nums">
                        {step.metric}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[17px] font-medium text-[#f4f4f5]">{step.title}</h3>
                    {isActive && (
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#a1a1aa]">
                        {step.desc}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Cinema Monitor Preview Frame */}
            <div className="lg:col-span-7 cinemaCard rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between pb-3.5 px-1 border-b border-white/[0.07]">
                <div className="flex items-center gap-2 text-[12px] fontMonoCode text-[#a1a1aa]">
                  <span className="h-2 w-2 rounded-full bg-[#e5a95c]" />
                  <span>MONITOR · STEP {currentStep.index}</span>
                </div>
                <span className="text-[12px] text-[#71717a]">{currentStep.caption}</span>
              </div>

              <div className="relative mt-4 aspect-[16/10] rounded-2xl overflow-hidden bg-[#050507] border border-white/10">
                <img
                  src={currentStep.image}
                  alt={currentStep.title}
                  className="h-full w-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
                      {currentStep.metric}
                    </div>
                    <div className="mt-1 text-[20px] font-medium text-[#f4f4f5]">
                      {currentStep.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onEnterWorkspace(
                        activeStep === 1
                          ? "previs"
                          : activeStep === 2
                            ? "assets"
                            : activeStep === 3
                              ? "review"
                              : "canvas",
                      )
                    }
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-4 py-2 text-[13px] font-medium text-[#070709] hover:bg-white transition-colors"
                  >
                    在工作台体验
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 · ENTERPRISE PRICING ================= */}
      <section id="pricing" className="mx-auto max-w-[1380px] px-5 sm:px-8 py-24 sm:py-28">
        <div className="text-center max-w-[660px] mx-auto mb-16">
          <div className="text-[12px] fontMonoCode tracking-[0.2em] uppercase text-[#e5a95c] mb-3">
            03 / ENTERPRISE PLANS
          </div>
          <h2 className="text-[32px] sm:text-[44px] font-medium tracking-[-0.03em] text-[#f4f4f5]">
            按制片规模灵活订阅，算力透明按需结算
          </h2>
          <p className="mt-3 text-[15px] text-[#a1a1aa]">
            所有版本均支持 14 天真实剧目试拍，支持对公转账与企业专票。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                plan.highlighted
                  ? "bg-gradient-to-b from-[#1a1814] via-[#131318] to-[#0f0f14] border border-[#e5a95c]/55 shadow-[0_24px_60px_-24px_rgba(229,169,92,0.22)]"
                  : "cinemaCard"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] fontMonoCode uppercase tracking-[0.16em] text-[#a1a1aa]">
                    {plan.enName}
                  </span>
                  {plan.highlighted && (
                    <span className="text-[11px] fontMonoCode px-2.5 py-0.5 rounded-md bg-[#e5a95c]/15 text-[#e5a95c] border border-[#e5a95c]/35">
                      RECOMMENDED
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-[24px] font-medium text-[#f4f4f5]">{plan.name}</h3>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-[38px] font-light tracking-[-0.03em] text-[#f4f4f5] tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-[14px] text-[#71717a]">{plan.unit}</span>
                </div>
                <div className="mt-2 text-[13px] text-[#e5a95c]">{plan.seats}</div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#a1a1aa]">{plan.desc}</p>

                <ul className="mt-7 pt-6 border-t border-white/[0.08] space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[13.5px] text-[#d4d4d8]">
                      <Check className="h-4 w-4 text-[#e5a95c] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (plan.highlighted) {
                    onEnterWorkspace("overview");
                  } else {
                    setDemoSubmitted(false);
                    setDemoModalOpen(true);
                  }
                }}
                className={`mt-8 w-full py-3.5 rounded-full text-[14px] font-medium transition-all ${
                  plan.highlighted
                    ? "bg-[#f4f4f5] text-[#070709] hover:bg-white"
                    : "bg-white/[0.06] text-[#f4f4f5] border border-white/10 hover:bg-white/[0.1]"
                }`}
              >
                {plan.highlighted ? "立即体验旗舰工作台" : "联系制片顾问预约演示"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/[0.07] bg-[#050507]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Clapperboard className="h-4 w-4 text-[#e5a95c]" />
            <span className="text-[14px] font-medium text-[#f4f4f5]">ReelForge 剧铸工坊</span>
            <span className="text-[12.5px] text-[#71717a]">· AI 短剧工业化协同制片平台</span>
          </div>
          <div className="flex items-center gap-6 text-[12.5px] text-[#71717a]">
            <button
              type="button"
              onClick={() => onEnterWorkspace("canvas")}
              className="hover:text-[#f4f4f5] transition-colors"
            >
              无限画布
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace("previs")}
              className="hover:text-[#f4f4f5] transition-colors"
            >
              3D 预演片场
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace("billing")}
              className="hover:text-[#f4f4f5] transition-colors"
            >
              企业算力核算
            </button>
          </div>
        </div>
      </footer>

      {/* ================= BOOKING MODAL ================= */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="liquidGlassDark w-full max-w-[460px] rounded-3xl p-7 relative">
            <button
              type="button"
              aria-label="关闭弹窗"
              onClick={() => setDemoModalOpen(false)}
              className="absolute right-5 top-5 h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#a1a1aa] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {demoSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="text-[20px] font-medium text-[#f4f4f5]">预约已登记</h3>
                <p className="text-[13.5px] text-[#a1a1aa] leading-relaxed">
                  制片架构师将在 2 小时内联系「{demoForm.studioName}」，为您安排 1v1 真实剧目试拍演示。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDemoModalOpen(false);
                    onEnterWorkspace("overview");
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-6 py-2.5 text-[13.5px] font-medium text-[#070709]"
                >
                  先进入在线体验工作台
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="space-y-4">
                <div>
                  <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
                    ENTERPRISE DEMO
                  </div>
                  <h3 className="mt-1.5 text-[22px] font-medium text-[#f4f4f5]">
                    预约工作室 1v1 制片演示
                  </h3>
                  <p className="mt-1 text-[13px] text-[#a1a1aa]">
                    含 14 天完整试拍权限与 3D 预演片场试用额度。
                  </p>
                </div>

                <div>
                  <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">
                    工作室 / 公司名称
                  </label>
                  <input
                    type="text"
                    required
                    value={demoForm.studioName}
                    onChange={(e) => setDemoForm({ ...demoForm, studioName: e.target.value })}
                    placeholder="例如：星芒短剧制片工坊"
                    className="w-full rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-[14px] text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#e5a95c]/60"
                  />
                </div>

                <div>
                  <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">
                    制片人联系方式（手机或微信）
                  </label>
                  <input
                    type="text"
                    required
                    value={demoForm.contact}
                    onChange={(e) => setDemoForm({ ...demoForm, contact: e.target.value })}
                    placeholder="请输入手机号或微信号"
                    className="w-full rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-[14px] text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#e5a95c]/60"
                  />
                </div>

                <div>
                  <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">当前团队规模</label>
                  <select
                    value={demoForm.teamSize}
                    onChange={(e) => setDemoForm({ ...demoForm, teamSize: e.target.value })}
                    className="w-full rounded-xl bg-[#131318] border border-white/10 px-3.5 py-2.5 text-[14px] text-[#f4f4f5] focus:outline-none focus:border-[#e5a95c]/60"
                  >
                    <option value="5-10 人小组">5-10 人创作小组</option>
                    <option value="10-25 人团队">10-25 人短剧工作室</option>
                    <option value="25-50 人公司">25-50 人制作公司</option>
                    <option value="50 人以上 MCN">50 人以上 MCN / 承制基地</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#f4f4f5] text-[#070709] text-[14px] font-medium hover:bg-white transition-colors"
                >
                  提交预约申请
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= SHOWREEL MODAL ================= */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="liquidGlassDark w-full max-w-[820px] rounded-3xl overflow-hidden border border-white/15">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#e5a95c]" />
                <span className="text-[14px] font-medium text-[#f4f4f5]">
                  ReelForge 剧铸工坊 · 90 秒片场制片流程实录
                </span>
              </div>
              <button
                type="button"
                aria-label="关闭预览"
                onClick={() => setVideoModalOpen(false)}
                className="h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#a1a1aa] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-video bg-[#050507]">
              <img
                src={studioImages.ancientScene}
                alt="片场流程预览"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/90 via-transparent to-black/30 flex flex-col justify-between p-6">
                <div className="flex items-center justify-between text-[11.5px] fontMonoCode text-[#d4d4d8]">
                  <span>REC · 00:00:18:04 · 24FPS</span>
                  <span className="text-[#e5a95c]">SHOWREEL PREVIEW</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="text-[18px] font-medium text-[#f4f4f5]">
                      《长安夜行录》EP.12：从 3D 白模预演到 4K 成片交付
                    </div>
                    <div className="mt-1 text-[13px] text-[#a1a1aa] flex items-center gap-4">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5 text-[#e5a95c]" /> 20 镜头并行画布
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Sliders className="h-3.5 w-3.5 text-[#e5a95c]" /> 单集算力 ¥214.60
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setVideoModalOpen(false);
                      onEnterWorkspace("canvas");
                    }}
                    className="shrink-0 rounded-full bg-[#f4f4f5] px-5 py-2.5 text-[13px] font-medium text-[#070709] hover:bg-white"
                  >
                    直接进入该集画布
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
