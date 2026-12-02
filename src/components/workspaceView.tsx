import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  ChevronDown,
  Clapperboard,
  Film,
  FolderKanban,
  Layers,
  Lock,
  Menu,
  PlayCircle,
  Wallet,
  X,
} from "lucide-react";
import {
  DramaProject,
  EpisodeItem,
  initialAssets,
  initialMembers,
  initialProjects,
  initialReviews,
  LockedAsset,
  ReviewComment,
  StudioMember,
} from "../data/studioData";
import CanvasEditor from "./canvasEditor";
import PrevisLibrary from "./previsLibrary";
import AssetBible from "./assetBible";
import FrameReview from "./frameReview";
import CostBilling from "./costBilling";

interface WorkspaceViewProps {
  initialTab?: string;
  onBackToLanding: () => void;
}

export type WorkspaceTab = "overview" | "canvas" | "previs" | "assets" | "review" | "billing";

const navItems: { id: WorkspaceTab; label: string; en: string; icon: typeof FolderKanban }[] = [
  { id: "overview", label: "项目总览", en: "Overview", icon: FolderKanban },
  { id: "canvas", label: "无限画布分镜台", en: "Node Canvas", icon: Layers },
  { id: "previs", label: "3D 预演片场库", en: "3D Previs", icon: Box },
  { id: "assets", label: "角色与场景圣经", en: "Asset Bible", icon: Lock },
  { id: "review", label: "逐帧审片标注", en: "Frame Review", icon: PlayCircle },
  { id: "billing", label: "算力账单与权限", en: "Cost & RBAC", icon: Wallet },
];

const stageDotMap: Record<EpisodeItem["stage"], string> = {
  剧本定稿: "bg-zinc-400",
  "3D预演": "bg-sky-400",
  分镜抽卡: "bg-violet-400",
  视频生成: "bg-[#e5a95c]",
  审片修改: "bg-amber-400",
  已交付: "bg-emerald-400",
};

export default function WorkspaceView({ initialTab = "overview", onBackToLanding }: WorkspaceViewProps) {
  const validTab = (["overview", "canvas", "previs", "assets", "review", "billing"].includes(initialTab)
    ? initialTab
    : "overview") as WorkspaceTab;

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(validTab);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [projects] = useState<DramaProject[]>(initialProjects);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialProjects[0].id);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);

  const [walletBalance, setWalletBalance] = useState<number>(18640.5);
  const [assets, setAssets] = useState<LockedAsset[]>(initialAssets);
  const [reviews, setReviews] = useState<ReviewComment[]>(initialReviews);
  const [members, setMembers] = useState<StudioMember[]>(initialMembers);
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);
  const [activeEpisodeId, setActiveEpisodeId] = useState<string>("ep-12");

  const currentProject = projects.find((p) => p.id === selectedProjectId) ?? projects[0];
  const activeEpisode =
    currentProject.episodes.find((e) => e.id === activeEpisodeId) ?? currentProject.episodes[0];
  const currentNav = navItems.find((n) => n.id === activeTab) ?? navItems[0];

  const handleDeductWallet = (amount: number) => {
    setWalletBalance((prev) => Math.max(0, Number((prev - amount).toFixed(2))));
  };

  const handleRechargeWallet = (amount: number) => {
    setWalletBalance((prev) => Number((prev + amount).toFixed(2)));
  };

  const handleJumpToCanvasNode = (nodeId: string) => {
    setHighlightedNodeId(nodeId);
    setActiveTab("canvas");
  };

  const avgCostPerEpisode =
    currentProject.deliveredEpisodes > 0
      ? (currentProject.spentCny / currentProject.deliveredEpisodes).toFixed(1)
      : "0.0";
  const grossMarginPct = (
    ((currentProject.quotePerEpisodeCny - Number(avgCostPerEpisode)) /
      currentProject.quotePerEpisodeCny) *
    100
  ).toFixed(1);
  const openReviewCount = reviews.filter((r) => !r.resolved).length;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0b0b0f] border-r border-white/[0.07]">
      {/* Brand Header */}
      <div className="px-5 pt-5 pb-4 flex items-center justify-between border-b border-white/[0.06]">
        <button
          type="button"
          onClick={onBackToLanding}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="h-8 w-8 rounded-full bg-[#f4f4f5] text-[#070709] flex items-center justify-center transition-transform group-hover:scale-105">
            <Clapperboard className="h-4 w-4" />
          </span>
          <span className="flex items-baseline gap-1">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#f4f4f5]">
              ReelForge
            </span>
            <span className="fontEditorial italic text-[16px] text-[#e5a95c]">Studio</span>
          </span>
        </button>

        <button
          type="button"
          aria-label="关闭侧边栏"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden h-8 w-8 rounded-lg flex items-center justify-center text-[#a1a1aa] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Project Switcher */}
      <div className="px-3.5 pt-4 pb-3 relative">
        <div className="px-1.5 mb-1.5 text-[10.5px] fontMonoCode uppercase tracking-[0.18em] text-[#71717a]">
          ACTIVE DRAMA
        </div>
        <button
          type="button"
          onClick={() => setProjectMenuOpen((v) => !v)}
          className="w-full rounded-xl bg-[#131319] border border-white/[0.08] hover:border-[#e5a95c]/40 px-3 py-2.5 flex items-center justify-between transition-colors"
        >
          <div className="min-w-0 text-left">
            <div className="text-[13.5px] font-medium text-[#f4f4f5] truncate">
              {currentProject.name}
            </div>
            <div className="text-[11.5px] text-[#71717a] truncate mt-0.5">
              {currentProject.genre} · {currentProject.deliveredEpisodes}/{currentProject.totalEpisodes}集
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-[#a1a1aa] shrink-0 transition-transform ${
              projectMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {projectMenuOpen && (
          <div className="absolute left-3.5 right-3.5 top-[92px] z-30 rounded-xl bg-[#16161d] border border-white/12 p-1.5 shadow-2xl">
            {projects.map((proj) => {
              const selected = proj.id === currentProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setActiveEpisodeId(proj.episodes[0].id);
                    setProjectMenuOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left transition-colors ${
                    selected ? "bg-white/[0.08] text-[#f4f4f5]" : "text-[#a1a1aa] hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="text-[13px] font-medium">{proj.name}</div>
                  <div className="text-[11px] text-[#71717a]">{proj.platform}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Module Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileNavOpen(false);
              }}
              className={`relative w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] transition-all ${
                active
                  ? "bg-white/[0.07] text-[#f4f4f5] font-medium border border-white/[0.08]"
                  : "text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-white/[0.03] border border-transparent"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-2.5 bottom-2.5 w-[2.5px] rounded-r-full bg-[#e5a95c]" />
              )}
              <span className="flex items-center gap-2.5">
                <Icon className={`h-4 w-4 ${active ? "text-[#e5a95c]" : "text-[#71717a]"}`} />
                <span>{item.label}</span>
              </span>
              {item.id === "review" && openReviewCount > 0 && (
                <span className="text-[11px] fontMonoCode px-1.5 py-0.5 rounded bg-[#e5a95c]/15 text-[#e5a95c] tabular-nums">
                  {openReviewCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Wallet & Return */}
      <div className="p-3.5 border-t border-white/[0.06] space-y-2.5">
        <button
          type="button"
          onClick={() => setActiveTab("billing")}
          className="w-full rounded-xl bg-[#131319] border border-white/[0.08] hover:border-[#e5a95c]/35 p-3 text-left transition-colors"
        >
          <div className="flex items-center justify-between text-[11px] fontMonoCode text-[#71717a]">
            <span>STUDIO WALLET</span>
            <span className="text-[#e5a95c]">公账充值 →</span>
          </div>
          <div className="mt-1 text-[20px] font-light tracking-[-0.02em] text-[#f4f4f5] tabular-nums">
            ¥{walletBalance.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}
          </div>
        </button>

        <button
          type="button"
          onClick={onBackToLanding}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-[12.5px] text-[#71717a] hover:text-[#f4f4f5] hover:bg-white/[0.04] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回品牌官网
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070709] text-[#f4f4f5] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[252px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[264px] max-w-[82vw] h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 bg-[#070709]/88 backdrop-blur-xl border-b border-white/[0.07] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="打开导航"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden h-9 w-9 rounded-lg bg-white/[0.05] flex items-center justify-center text-[#d4d4d8]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-[13px] truncate">
              <span className="text-[#71717a] hidden sm:inline">{currentProject.name}</span>
              <span className="text-[#3f3f46] hidden sm:inline">/</span>
              <span className="font-medium text-[#f4f4f5]">{currentNav.label}</span>
              <span className="hidden md:inline text-[11px] fontMonoCode uppercase tracking-[0.14em] text-[#71717a] ml-1">
                {currentNav.en}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-[12px] fontMonoCode text-[#a1a1aa] pr-3 border-r border-white/[0.08]">
              <Film className="h-3.5 w-3.5 text-[#e5a95c]" />
              <span>
                EP.{activeEpisode.number} · {activeEpisode.title}
              </span>
            </div>
            {activeTab !== "canvas" && (
              <button
                type="button"
                onClick={() => setActiveTab("canvas")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-4 py-1.5 text-[12.5px] font-medium text-[#070709] hover:bg-white transition-colors"
              >
                进入无限画布
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </header>

        {/* Active Module Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Project Hero Banner */}
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.09] min-h-[210px] flex flex-col justify-end p-6 sm:p-7">
                <img
                  src={currentProject.cover}
                  alt={currentProject.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(7,7,9,0.94) 0%, rgba(7,7,9,0.68) 58%, rgba(7,7,9,0.35) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div>
                    <div className="text-[11.5px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
                      {currentProject.genre} · {currentProject.platform}
                    </div>
                    <h1 className="mt-2 text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] text-[#f4f4f5]">
                      {currentProject.name}
                    </h1>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#a1a1aa]">
                      <span>总导演：{currentProject.director}</span>
                      <span className="tabular-nums">
                        交付进度：{currentProject.deliveredEpisodes} / {currentProject.totalEpisodes} 集
                      </span>
                      <span className="tabular-nums">
                        预算已用：¥{currentProject.spentCny.toLocaleString()} / ¥
                        {currentProject.budgetCny.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("previs")}
                      className="liquidGlass rounded-full px-4 py-2 text-[13px] text-[#f4f4f5] hover:border-[#e5a95c]/45 transition-colors"
                    >
                      3D 预演片场
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("review")}
                      className="liquidGlass rounded-full px-4 py-2 text-[13px] text-[#f4f4f5] hover:border-[#e5a95c]/45 transition-colors"
                    >
                      审片批注 ({openReviewCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("canvas")}
                      className="rounded-full bg-[#f4f4f5] px-5 py-2 text-[13px] font-medium text-[#070709] hover:bg-white transition-colors"
                    >
                      打开第 {activeEpisode.number} 集画布
                    </button>
                  </div>
                </div>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    label: "单集平均算力成本",
                    value: `¥${avgCostPerEpisode}`,
                    sub: `报价 ¥${currentProject.quotePerEpisodeCny}/集`,
                    accent: "text-[#e5a95c]",
                  },
                  {
                    label: "预估单集毛利率",
                    value: `${grossMarginPct}%`,
                    sub: "含 3D 预演与模型网关降本",
                    accent: "text-emerald-400",
                  },
                  {
                    label: "剧目锁版资产数",
                    value: `${assets.filter((a) => a.projectId === currentProject.id && a.locked).length} 项`,
                    sub: "角色 / 场景 / 声线全剧同步",
                    accent: "text-[#f4f4f5]",
                  },
                  {
                    label: "待闭环审片意见",
                    value: `${openReviewCount} 条`,
                    sub: "支持点击意见直达画布节点",
                    accent: openReviewCount > 0 ? "text-[#e5a95c]" : "text-emerald-400",
                  },
                ].map((kpi) => (
                  <div key={kpi.label} className="cinemaCard rounded-2xl p-5">
                    <div className="text-[12.5px] text-[#a1a1aa]">{kpi.label}</div>
                    <div
                      className={`mt-2.5 text-[28px] font-light tracking-[-0.02em] tabular-nums ${kpi.accent}`}
                    >
                      {kpi.value}
                    </div>
                    <div className="mt-1.5 text-[12px] text-[#71717a]">{kpi.sub}</div>
                  </div>
                ))}
              </div>

              {/* Episode Production Pipeline Table */}
              <div className="cinemaCard rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[16px] font-medium text-[#f4f4f5]">分集工业排期与画布锁状态</h2>
                    <p className="text-[12.5px] text-[#71717a] mt-0.5">
                      同一时刻仅允许一位成员持有分集画布编辑锁，杜绝多人覆盖。
                    </p>
                  </div>
                  <span className="text-[12px] fontMonoCode text-[#a1a1aa]">
                    TOTAL {currentProject.episodes.length} ACTIVE EPISODES
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.06] text-[11.5px] fontMonoCode uppercase tracking-[0.08em] text-[#71717a]">
                        <th className="py-3.5 px-6 font-normal">集数与标题</th>
                        <th className="py-3.5 px-4 font-normal">阶段</th>
                        <th className="py-3.5 px-4 font-normal">负责人 / 编辑锁</th>
                        <th className="py-3.5 px-4 font-normal">镜头进度</th>
                        <th className="py-3.5 px-4 font-normal text-right">单集耗费</th>
                        <th className="py-3.5 px-4 font-normal text-right">废片率</th>
                        <th className="py-3.5 px-6 font-normal text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-[13.5px]">
                      {currentProject.episodes.map((ep) => (
                        <tr
                          key={ep.id}
                          className="hover:bg-white/[0.025] transition-colors"
                        >
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2.5">
                              <span className="fontMonoCode text-[12px] text-[#e5a95c]">
                                EP.{String(ep.number).padStart(2, "0")}
                              </span>
                              <span className="font-medium text-[#f4f4f5]">{ep.title}</span>
                            </div>
                            <div className="text-[11.5px] text-[#71717a] mt-0.5">
                              更新于 {ep.updatedAt}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="inline-flex items-center gap-2 text-[13px] text-[#d4d4d8]">
                              <span className={`h-2 w-2 rounded-full ${stageDotMap[ep.stage]}`} />
                              {ep.stage}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-[#a1a1aa]">
                            <div>{ep.assignee}</div>
                            <div className="text-[11.5px] text-[#71717a]">
                              {ep.lockedBy ? `锁持中 · ${ep.lockedBy}` : "空闲可认领"}
                            </div>
                          </td>
                          <td className="py-4 px-4 tabular-nums">
                            <div className="flex items-center gap-2.5">
                              <div className="w-24 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#e5a95c]"
                                  style={{ width: `${(ep.shotsDone / ep.shotsTotal) * 100}%` }}
                                />
                              </div>
                              <span className="text-[12.5px] text-[#d4d4d8]">
                                {ep.shotsDone}/{ep.shotsTotal}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-[#f4f4f5]">
                            ¥{ep.costCny.toFixed(1)}
                          </td>
                          <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-[#a1a1aa]">
                            {ep.wasteRate.toFixed(1)}%
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveEpisodeId(ep.id);
                                  setActiveTab("canvas");
                                }}
                                className="rounded-lg bg-white/[0.06] hover:bg-white/[0.12] px-3 py-1.5 text-[12px] text-[#f4f4f5] transition-colors"
                              >
                                画布
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveEpisodeId(ep.id);
                                  setActiveTab("review");
                                }}
                                className="rounded-lg border border-white/10 hover:border-[#e5a95c]/45 px-3 py-1.5 text-[12px] text-[#d4d4d8] transition-colors"
                              >
                                审片
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "canvas" && (
            <CanvasEditor
              episodeTitle={`EP.${activeEpisode.number} · ${activeEpisode.title}`}
              highlightedNodeId={highlightedNodeId}
              onClearHighlight={() => setHighlightedNodeId(null)}
              onDeductWallet={handleDeductWallet}
            />
          )}

          {activeTab === "previs" && (
            <PrevisLibrary
              onSendToCanvas={() => {
                setHighlightedNodeId("node-previs-03");
                setActiveTab("canvas");
              }}
            />
          )}

          {activeTab === "assets" && (
            <AssetBible
              projectId={currentProject.id}
              projectName={currentProject.name}
              assets={assets}
              onUpdateAssets={setAssets}
            />
          )}

          {activeTab === "review" && (
            <FrameReview
              episodeLabel={`${currentProject.name} · EP.${activeEpisode.number} ${activeEpisode.title}`}
              reviews={reviews}
              onUpdateReviews={setReviews}
              onJumpToNode={handleJumpToCanvasNode}
            />
          )}

          {activeTab === "billing" && (
            <CostBilling
              walletBalance={walletBalance}
              projects={projects}
              members={members}
              onUpdateMembers={setMembers}
              onRecharge={handleRechargeWallet}
            />
          )}
        </main>
      </div>
    </div>
  );
}
