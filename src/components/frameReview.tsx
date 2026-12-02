import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Monitor,
  Pause,
  Play,
  Send,
  Smartphone,
} from "lucide-react";
import { ReviewComment, studioImages } from "../data/studioData";

interface FrameReviewProps {
  episodeLabel: string;
  reviews: ReviewComment[];
  onUpdateReviews: (next: ReviewComment[]) => void;
  onJumpToNode: (nodeId: string) => void;
}

const totalDuration = 36;

function formatTimecode(sec: number): string {
  const whole = Math.floor(sec);
  const frames = Math.round((sec - whole) * 24);
  const mm = String(Math.floor(whole / 60)).padStart(2, "0");
  const ss = String(whole % 60).padStart(2, "0");
  const ff = String(frames % 24).padStart(2, "0");
  return `00:${mm}:${ss}:${ff}`;
}

export default function FrameReview({
  episodeLabel,
  reviews,
  onUpdateReviews,
  onJumpToNode,
}: FrameReviewProps) {
  const [aspect, setAspect] = useState<"16:9" | "9:16">("16:9");
  const [currentSec, setCurrentSec] = useState<number>(4.5);
  const [playing, setPlaying] = useState<boolean>(false);
  const [noteText, setNoteText] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const handleTogglePlay = () => {
    setPlaying((prev) => {
      if (!prev) {
        setCurrentSec((s) => (s >= totalDuration - 1 ? 0 : Number((s + 1.5).toFixed(1))));
      }
      return !prev;
    });
  };

  const handleCopyShareLink = () => {
    const link = "https://review.reelforge.ai/ep-12?token=wm_78a9c4";
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    const item: ReviewComment = {
      id: `rev-${Date.now()}`,
      episodeId: "ep-12",
      timecode: formatTimecode(currentSec),
      seconds: currentSec,
      author: "林致远",
      role: "总导演",
      nodeId: "node-video-04",
      nodeLabel: "Shot-04 视频生成节点",
      content: noteText.trim(),
      resolved: false,
      versionTag: "V2",
      createdAt: "刚刚",
    };
    onUpdateReviews([item, ...reviews]);
    setNoteText("");
  };

  const toggleResolve = (id: string) => {
    onUpdateReviews(reviews.map((r) => (r.id === id ? { ...r, resolved: !r.resolved } : r)));
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
            FRAME-SYNC REVIEW ROOM
          </div>
          <h1 className="mt-1 text-[22px] font-medium text-[#f4f4f5]">{episodeLabel}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] p-1">
            <button
              type="button"
              onClick={() => setAspect("16:9")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] transition-colors ${
                aspect === "16:9" ? "bg-[#f4f4f5] text-[#070709] font-medium" : "text-[#a1a1aa]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" /> 16:9 横屏
            </button>
            <button
              type="button"
              onClick={() => setAspect("9:16")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] transition-colors ${
                aspect === "9:16" ? "bg-[#f4f4f5] text-[#070709] font-medium" : "text-[#a1a1aa]"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" /> 9:16 竖屏
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="liquidGlass rounded-full px-4 py-2 text-[12.5px] text-[#f4f4f5] hover:border-[#e5a95c]/50 inline-flex items-center gap-1.5 transition-colors"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" /> 已复制带水印审片链接
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#e5a95c]" /> 复制甲方免登录审片链接
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split: Dark Cinema Player + Frame Comments */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Monitor Player */}
        <div className="xl:col-span-7 cinemaCard rounded-3xl p-4 sm:p-5 space-y-4">
          <div className="rounded-2xl bg-[#040406] border border-white/[0.08] p-4 flex items-center justify-center min-h-[380px]">
            <div
              className={`relative overflow-hidden rounded-xl border border-white/10 bg-black transition-all duration-300 ${
                aspect === "16:9" ? "w-full aspect-video" : "w-[240px] sm:w-[270px] aspect-[9/16]"
              }`}
            >
              <img
                src={currentSec > 18 ? studioImages.previsStage : studioImages.ancientScene}
                alt="审片帧预览"
                className="h-full w-full object-cover"
              />
              {/* Subtle Anti-Leak Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-[12px] fontMonoCode tracking-[0.26em] text-white/15 -rotate-12">
                  REELFORGE STUDIO · INTERNAL REVIEW · V2
                </span>
              </div>
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/70 text-[11px] fontMonoCode text-[#e5a95c] border border-white/10 tabular-nums">
                TC {formatTimecode(currentSec)}
              </div>
            </div>
          </div>

          {/* Scrubber & Frame Markers */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={playing ? "暂停" : "播放"}
                onClick={handleTogglePlay}
                className="h-9 w-9 rounded-full bg-[#f4f4f5] text-[#070709] flex items-center justify-center hover:bg-white shrink-0"
              >
                {playing ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>

              <div className="flex-1 relative pt-1">
                <input
                  type="range"
                  min={0}
                  max={totalDuration}
                  step={0.1}
                  value={currentSec}
                  onChange={(e) => setCurrentSec(Number(e.target.value))}
                  className="w-full accent-[#e5a95c] cursor-pointer"
                />
                {/* Review Comment Dots on Timeline */}
                <div className="relative h-3 mt-0.5">
                  {reviews.map((rev) => (
                    <button
                      key={rev.id}
                      type="button"
                      title={`${rev.timecode} · ${rev.author}`}
                      onClick={() => setCurrentSec(rev.seconds)}
                      style={{ left: `${Math.min(98, (rev.seconds / totalDuration) * 100)}%` }}
                      className={`absolute top-0 -translate-x-1/2 h-2.5 w-2.5 rounded-full border border-black transition-transform hover:scale-125 ${
                        rev.resolved ? "bg-emerald-400" : "bg-[#e5a95c]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <span className="text-[12px] fontMonoCode text-[#a1a1aa] tabular-nums shrink-0">
                {formatTimecode(currentSec)} / 00:00:36:00
              </span>
            </div>

            {/* Add Frame Note Form */}
            <form onSubmit={handleAddComment} className="flex gap-2 pt-2 border-t border-white/[0.06]">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder={`在 ${formatTimecode(currentSec)} 处添加帧级修改意见...`}
                className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-[13px] text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#e5a95c]/60"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4f4f5] px-4 py-2.5 text-[13px] font-medium text-[#070709] hover:bg-white shrink-0"
              >
                <Send className="h-3.5 w-3.5" /> 打点批注
              </button>
            </form>
          </div>
        </div>

        {/* Comments List */}
        <div className="xl:col-span-5 cinemaCard rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
            <h2 className="text-[15.5px] font-medium text-[#f4f4f5]">
              时间轴审片记录 ({reviews.length})
            </h2>
            <span className="text-[12px] fontMonoCode text-[#a1a1aa]">
              待处理 {reviews.filter((r) => !r.resolved).length} 条
            </span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className={`rounded-2xl p-4 border transition-colors ${
                  rev.resolved
                    ? "bg-white/[0.02] border-white/[0.06] opacity-75"
                    : "bg-[#17171f] border-[#e5a95c]/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentSec(rev.seconds)}
                    className="fontMonoCode text-[12px] text-[#e5a95c] hover:underline tabular-nums"
                  >
                    {rev.timecode}
                  </button>
                  <div className="flex items-center gap-2 text-[11.5px] text-[#71717a]">
                    <span>{rev.author}</span>
                    <span>·</span>
                    <span>{rev.role}</span>
                  </div>
                </div>

                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#e4e4e7]">{rev.content}</p>

                <div className="mt-3.5 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToNode(rev.nodeId)}
                    className="inline-flex items-center gap-1 text-[12px] text-[#e5a95c] hover:text-[#f0ba73]"
                  >
                    定位到 {rev.nodeLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleResolve(rev.id)}
                    className={`inline-flex items-center gap-1 text-[12px] px-2.5 py-1 rounded-lg border transition-colors ${
                      rev.resolved
                        ? "bg-emerald-500/12 text-emerald-400 border-emerald-500/30"
                        : "bg-white/[0.04] text-[#a1a1aa] border-white/10 hover:text-white"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {rev.resolved ? "已闭环" : "标记完成"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
