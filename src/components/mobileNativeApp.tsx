import { useState } from "react";
import {
  Check,
  CheckCircle2,
  FolderKanban,
  Lock,
  MessageSquarePlus,
  Pause,
  Play,
  PlayCircle,
  Plus,
  Send,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  Wallet,
} from "lucide-react";
import {
  initialAssets,
  initialMembers,
  initialProjects,
  initialReviews,
  LockedAsset,
  ReviewComment,
  StudioMember,
  studioImages,
} from "../data/studioData";

interface MobileNativeAppProps {
  platform: "ios" | "android";
}

type MobileTab = "review" | "schedule" | "assets" | "billing";

const totalSec = 36;

function formatTc(sec: number) {
  const whole = Math.floor(sec);
  const f = Math.round((sec - whole) * 24) % 24;
  return `00:00:${String(whole).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
}

export default function MobileNativeApp({ platform }: MobileNativeAppProps) {
  const isIos = platform === "ios";
  const [tab, setTab] = useState<MobileTab>("review");
  const [playing, setPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(4.5);
  const [reviews, setReviews] = useState<ReviewComment[]>(initialReviews);
  const [assets, setAssets] = useState<LockedAsset[]>(initialAssets);
  const [members, setMembers] = useState<StudioMember[]>(initialMembers);
  const [noteInput, setNoteInput] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [walletBalance, setWalletBalance] = useState(18640.5);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    const item: ReviewComment = {
      id: `mrev-${Date.now()}`,
      episodeId: "ep-12",
      timecode: formatTc(currentSec),
      seconds: currentSec,
      author: "林致远",
      role: "总导演",
      nodeId: "node-video-04",
      nodeLabel: "Shot-04 视频节点",
      content: noteInput.trim(),
      resolved: false,
      versionTag: "V2",
      createdAt: "刚刚",
    };
    setReviews([item, ...reviews]);
    setNoteInput("");
    setComposerOpen(false);
    showToast(`已在 ${item.timecode} 打点并同步画布`);
  };

  const handleToggleResolve = (id: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, resolved: !r.resolved } : r)));
  };

  const handleToggleAssetLock = (id: string) => {
    setAssets((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, locked: !a.locked, version: !a.locked ? "V3 锁版" : "可编辑" }
          : a,
      ),
    );
  };

  const handleToggleMember = (id: string) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, disabled: !m.disabled } : m)));
  };

  const tabs: { id: MobileTab; label: string; icon: typeof PlayCircle }[] = [
    { id: "review", label: "竖屏审片", icon: PlayCircle },
    { id: "schedule", label: "剧目排期", icon: FolderKanban },
    { id: "assets", label: "锁版资产", icon: Lock },
    { id: "billing", label: "算力风控", icon: Wallet },
  ];

  const activeProject = initialProjects[0];

  return (
    <div className="relative h-full w-full flex flex-col bg-[#070709] text-[#f4f4f5] overflow-hidden select-none">
      {/* Platform Native Top App Bar */}
      <div
        className={`shrink-0 px-4 pb-3 border-b border-white/[0.07] ${
          isIos ? "pt-2 bg-[#0b0b0f]/90 backdrop-blur-xl" : "pt-3 bg-[#101016]"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            {isIos ? (
              <>
                <div className="text-[10px] fontMonoCode uppercase tracking-[0.16em] text-[#e5a95c]">
                  REELFORGE iOS
                </div>
                <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#f4f4f5]">
                  {tabs.find((t) => t.id === tab)?.label}
                </h2>
              </>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-lg bg-[#e5a95c]/15 border border-[#e5a95c]/40 flex items-center justify-center text-[#e5a95c] text-[12px] font-bold">
                  RF
                </span>
                <div>
                  <h2 className="text-[16px] font-medium text-[#f4f4f5] leading-tight">
                    {tabs.find((t) => t.id === tab)?.label}
                  </h2>
                  <div className="text-[10.5px] text-[#71717a]">{activeProject.name} · EP.12</div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => showToast("已同步至工作室云端画布")}
            className={`text-[11.5px] fontMonoCode px-2.5 py-1 border ${
              isIos
                ? "rounded-full bg-white/[0.06] border-white/10 text-[#e5a95c]"
                : "rounded-lg bg-[#1d1d26] border-white/10 text-[#e5a95c]"
            }`}
          >
            SYNC · LIVE
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3.5 pb-24">
        {/* TAB 1: VERTICAL 9:16 REVIEW */}
        {tab === "review" && (
          <>
            {/* 9:16 Vertical Short Drama Monitor */}
            <div
              className={`relative overflow-hidden bg-black border border-white/10 ${
                isIos ? "rounded-[22px]" : "rounded-2xl"
              }`}
            >
              <div className="relative aspect-[9/12] w-full overflow-hidden">
                <img
                  src={currentSec > 18 ? studioImages.previsStage : studioImages.ancientScene}
                  alt="竖屏短剧审片帧"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />

                {/* Top Overlay */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10.5px] fontMonoCode">
                  <span className="px-2 py-0.5 rounded bg-black/70 text-[#e5a95c] border border-white/10 tabular-nums">
                    {formatTc(currentSec)}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/65 text-[#d4d4d8]">
                    9:16 · V2
                  </span>
                </div>

                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-[10px] fontMonoCode tracking-[0.2em] text-white/15 -rotate-12">
                    REELFORGE · 内部审片水印
                  </span>
                </div>

                {/* Bottom Controls */}
                <div className="absolute bottom-3 left-3 right-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-medium text-white">
                        EP.12 雨巷截杀与密函反转
                      </div>
                      <div className="text-[11px] text-[#a1a1aa]">节点：Shot-04 视频生成</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying((p) => !p);
                        setCurrentSec((s) => (s > 30 ? 2 : Number((s + 2.2).toFixed(1))));
                      }}
                      className="h-9 w-9 rounded-full bg-[#f4f4f5] text-[#070709] flex items-center justify-center"
                    >
                      {playing ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={totalSec}
                    step={0.1}
                    value={currentSec}
                    onChange={(e) => setCurrentSec(Number(e.target.value))}
                    className="w-full accent-[#e5a95c]"
                  />
                </div>
              </div>
            </div>

            {/* Quick Note Composer (iOS inline bar or triggered by Android FAB) */}
            {(isIos || composerOpen) && (
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={`在 ${formatTc(currentSec)} 打点批注...`}
                  className={`flex-1 bg-[#14141b] border border-white/10 px-3 py-2 text-[12.5px] text-white placeholder:text-[#71717a] focus:outline-none focus:border-[#e5a95c]/60 ${
                    isIos ? "rounded-full" : "rounded-xl"
                  }`}
                />
                <button
                  type="submit"
                  className={`px-3.5 py-2 bg-[#f4f4f5] text-[#070709] text-[12px] font-medium inline-flex items-center gap-1 ${
                    isIos ? "rounded-full" : "rounded-xl"
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  打点
                </button>
              </form>
            )}

            {/* Review Comment Feed */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5 text-[11.5px] text-[#71717a]">
                <span>帧级批注 ({reviews.length})</span>
                <span className="fontMonoCode text-[#e5a95c]">
                  待处理 {reviews.filter((r) => !r.resolved).length}
                </span>
              </div>

              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className={`p-3.5 border ${
                    isIos ? "rounded-[18px]" : "rounded-2xl"
                  } ${
                    rev.resolved
                      ? "bg-[#111116] border-white/[0.06] opacity-70"
                      : "bg-[#16161e] border-[#e5a95c]/25"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCurrentSec(rev.seconds)}
                      className="fontMonoCode text-[#e5a95c] tabular-nums"
                    >
                      {rev.timecode}
                    </button>
                    <span className="text-[#71717a]">
                      {rev.author} · {rev.createdAt}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#e4e4e7]">
                    {rev.content}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[11px] text-[#71717a]">{rev.nodeLabel}</span>
                    <button
                      type="button"
                      onClick={() => handleToggleResolve(rev.id)}
                      className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full border ${
                        rev.resolved
                          ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                          : "bg-white/[0.05] text-[#d4d4d8] border-white/10"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {rev.resolved ? "已过审" : "标记通过"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* TAB 2: EPISODE SCHEDULE */}
        {tab === "schedule" && (
          <div className="space-y-3">
            <div
              className={`p-4 border border-[#e5a95c]/30 bg-gradient-to-br from-[#191714] to-[#111116] ${
                isIos ? "rounded-[20px]" : "rounded-2xl"
              }`}
            >
              <div className="text-[10.5px] fontMonoCode text-[#e5a95c]">
                {activeProject.genre}
              </div>
              <div className="mt-1 text-[17px] font-medium">{activeProject.name}</div>
              <div className="mt-2 flex items-center justify-between text-[12px] text-[#a1a1aa] tabular-nums">
                <span>
                  交付 {activeProject.deliveredEpisodes}/{activeProject.totalEpisodes} 集
                </span>
                <span className="fontMonoCode text-[#f4f4f5]">单集均耗 ¥322</span>
              </div>
              <div className="mt-2.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[58%] bg-[#e5a95c] rounded-full" />
              </div>
            </div>

            {activeProject.episodes.map((ep) => (
              <div
                key={ep.id}
                className={`p-3.5 bg-[#131319] border border-white/[0.07] space-y-2 ${
                  isIos ? "rounded-[18px]" : "rounded-2xl"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="fontMonoCode text-[11.5px] text-[#e5a95c]">
                    EP.{String(ep.number).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-white/[0.06] text-[#d4d4d8]">
                    {ep.stage}
                  </span>
                </div>
                <div className="text-[14px] font-medium text-[#f4f4f5]">{ep.title}</div>
                <div className="flex items-center justify-between text-[11.5px] text-[#71717a] tabular-nums">
                  <span>
                    {ep.assignee} · {ep.lockedBy ? "画布锁持中" : "空闲"}
                  </span>
                  <span className="fontMonoCode text-[#d4d4d8]">
                    {ep.shotsDone}/{ep.shotsTotal} 镜 · ¥{ep.costCny}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: LOCKED ASSETS */}
        {tab === "assets" && (
          <div className="space-y-3">
            {assets.map((asset) => (
              <div
                key={asset.id}
                className={`overflow-hidden bg-[#131319] border border-white/[0.08] ${
                  isIos ? "rounded-[20px]" : "rounded-2xl"
                }`}
              >
                {asset.image && (
                  <div className="h-32 w-full bg-black overflow-hidden relative">
                    <img
                      src={asset.image}
                      alt={asset.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute top-2.5 left-2.5 text-[10px] fontMonoCode px-2 py-0.5 rounded bg-black/75 text-[#d4d4d8]">
                      {asset.category}
                    </span>
                  </div>
                )}
                <div className="p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="fontMonoCode text-[11.5px] text-[#e5a95c]">
                      {asset.mentionKey}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleAssetLock(asset.id)}
                      className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full border ${
                        asset.locked
                          ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                          : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                      }`}
                    >
                      {asset.locked ? (
                        <>
                          <Lock className="h-3 w-3" /> 已锁版
                        </>
                      ) : (
                        <>
                          <Unlock className="h-3 w-3" /> 未锁定
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-[13.5px] font-medium text-[#f4f4f5]">{asset.name}</div>
                  <p className="text-[11.5px] text-[#a1a1aa] leading-relaxed">{asset.notes}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: COMPUTE TREASURY & RBAC */}
        {tab === "billing" && (
          <div className="space-y-3">
            <div
              className={`p-4 border border-[#e5a95c]/35 bg-gradient-to-br from-[#1b1812] to-[#111116] ${
                isIos ? "rounded-[20px]" : "rounded-2xl"
              }`}
            >
              <div className="text-[10.5px] fontMonoCode text-[#e5a95c]">STUDIO WALLET</div>
              <div className="mt-1 text-[28px] font-light tracking-[-0.02em] tabular-nums">
                ¥{walletBalance.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setWalletBalance((v) => v + 5000);
                  showToast("已快速划拨公账 +¥5,000");
                }}
                className={`mt-3 w-full py-2 bg-[#f4f4f5] text-[#070709] text-[12.5px] font-medium inline-flex items-center justify-center gap-1 ${
                  isIos ? "rounded-full" : "rounded-xl"
                }`}
              >
                <Plus className="h-3.5 w-3.5" /> 快捷划拨 ¥5,000
              </button>
            </div>

            <div className="text-[11.5px] text-[#71717a] px-0.5">团队成员日耗熔断与停权</div>
            {members.map((m) => (
              <div
                key={m.id}
                className={`p-3.5 bg-[#131319] border border-white/[0.07] flex items-center justify-between ${
                  isIos ? "rounded-[18px]" : "rounded-2xl"
                } ${m.disabled ? "opacity-55" : ""}`}
              >
                <div>
                  <div className="text-[13.5px] font-medium text-[#f4f4f5]">
                    {m.name} <span className="text-[11px] text-[#71717a]">· {m.role}</span>
                  </div>
                  <div className="text-[11px] fontMonoCode text-[#a1a1aa] mt-0.5 tabular-nums">
                    日限 ¥{m.dailyLimitCny} · 月耗 ¥{m.monthSpentCny}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleMember(m.id)}
                  className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-1.5 rounded-lg border ${
                    m.disabled
                      ? "bg-rose-500/15 text-rose-400 border-rose-500/35"
                      : "bg-white/[0.05] text-[#d4d4d8] border-white/10"
                  }`}
                >
                  {m.disabled ? (
                    <>
                      <ShieldAlert className="h-3 w-3" /> 已停权
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-3 w-3 text-emerald-400" /> 正常
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Android Material 3 FAB on Review Tab */}
      {!isIos && tab === "review" && (
        <button
          type="button"
          onClick={() => setComposerOpen((v) => !v)}
          aria-label="新增帧级批注"
          className="absolute right-4 bottom-[78px] z-30 h-12 w-12 rounded-2xl bg-[#e5a95c] text-[#070709] shadow-[0_10px_28px_rgba(229,169,92,0.4)] flex items-center justify-center active:scale-95 transition-transform"
        >
          <MessageSquarePlus className="h-5 w-5" />
        </button>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className="absolute top-16 left-4 right-4 z-40 rounded-xl bg-[#181822]/95 border border-[#e5a95c]/45 px-3.5 py-2.5 text-[12px] text-[#f4f4f5] flex items-center gap-2 shadow-2xl">
          <Check className="h-3.5 w-3.5 text-[#e5a95c] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Native Bottom Navigation */}
      {isIos ? (
        <div className="absolute bottom-0 inset-x-0 z-30 bg-[#0d0d12]/88 backdrop-blur-2xl border-t border-white/[0.09] pt-2 pb-5 px-2">
          <div className="grid grid-cols-4">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className="flex flex-col items-center gap-1 py-0.5"
                >
                  <Icon className={`h-5 w-5 ${active ? "text-[#e5a95c]" : "text-[#71717a]"}`} />
                  <span
                    className={`text-[10px] ${
                      active ? "text-[#e5a95c] font-medium" : "text-[#71717a]"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
          {/* iOS Home Indicator */}
          <div className="mx-auto mt-3 h-1 w-32 rounded-full bg-white/35" />
        </div>
      ) : (
        <div className="absolute bottom-0 inset-x-0 z-30 bg-[#121219] border-t border-white/[0.08] pt-2 pb-3 px-2">
          <div className="grid grid-cols-4">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className="flex flex-col items-center gap-1"
                >
                  <span
                    className={`h-7 w-14 rounded-full flex items-center justify-center transition-colors ${
                      active ? "bg-[#e5a95c]/20 text-[#e5a95c]" : "text-[#a1a1aa]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`text-[10.5px] ${
                      active ? "text-[#f4f4f5] font-medium" : "text-[#71717a]"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Android Gesture Pill */}
          <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-white/25" />
        </div>
      )}
    </div>
  );
}
