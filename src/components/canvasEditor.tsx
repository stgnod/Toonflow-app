import { useState } from "react";
import {
  Bot,
  Check,
  Download,
  Lock,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { CanvasNodeItem, initialCanvasNodes, modelRouteTiers } from "../data/studioData";

interface CanvasEditorProps {
  episodeTitle: string;
  highlightedNodeId: string | null;
  onClearHighlight: () => void;
  onDeductWallet: (amount: number) => void;
}

const edges: { from: string; to: string }[] = [
  { from: "node-script-01", to: "node-asset-lead" },
  { from: "node-script-01", to: "node-previs-03" },
  { from: "node-asset-lead", to: "node-video-04" },
  { from: "node-previs-03", to: "node-video-04" },
  { from: "node-video-04", to: "node-export-05" },
];

const kindAccentMap: Record<CanvasNodeItem["kind"], { label: string; dot: string }> = {
  script: { label: "SCRIPT", dot: "bg-zinc-300" },
  asset: { label: "BIBLE LOCK", dot: "bg-emerald-400" },
  previs: { label: "3D PREVIS", dot: "bg-sky-400" },
  video: { label: "VIDEO GEN", dot: "bg-[#e5a95c]" },
  export: { label: "TIMELINE", dot: "bg-violet-400" },
};

export default function CanvasEditor({
  episodeTitle,
  highlightedNodeId,
  onClearHighlight,
  onDeductWallet,
}: CanvasEditorProps) {
  const [nodes, setNodes] = useState<CanvasNodeItem[]>(initialCanvasNodes);
  const [selectedId, setSelectedId] = useState<string>(highlightedNodeId ?? "node-video-04");
  const [zoom, setZoom] = useState<number>(0.88);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 24, y: 20 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [selectedTier, setSelectedTier] = useState<string>(modelRouteTiers[0].id);
  const [regenerating, setRegenerating] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [agentMessages, setAgentMessages] = useState<
    { role: "assistant" | "user"; text: string }[]
  >([
    {
      role: "assistant",
      text: "已读取本集总导演审片意见：Shot-04 需强化前 3 秒推轨节奏并保持 @苏晚晴_主造型 暗调轮廓光一致。是否由我自动更新提示词并发起 1 次高一致 S 档重抽？",
    },
  ]);
  const [agentInput, setAgentInput] = useState("");

  const activeNodeId = highlightedNodeId ?? selectedId;
  const selectedNode = nodes.find((n) => n.id === activeNodeId) ?? nodes[3];
  const currentTierObj = modelRouteTiers.find((t) => t.id === selectedTier) ?? modelRouteTiers[0];

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-canvas-node]")) return;
    setDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
  };

  const handleMouseUp = () => setDragging(false);

  const handleRegenerate = () => {
    if (regenerating) return;
    setRegenerating(true);
    const fee = selectedTier === "tier-comic-fast" ? 1.8 : 3.6;
    setTimeout(() => {
      onDeductWallet(fee);
      setNodes((prev) =>
        prev.map((n) =>
          n.id === selectedNode.id
            ? {
                ...n,
                tier: currentTierObj.businessLabel,
                status: `V3 重抽已完成 · 实扣 ¥${fee.toFixed(2)}`,
              }
            : n,
        ),
      );
      setRegenerating(false);
    }, 900);
  };

  const handleSendAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentInput.trim()) return;
    const text = agentInput.trim();
    setAgentInput("");
    setAgentMessages((prev) => [
      ...prev,
      { role: "user", text },
      {
        role: "assistant",
        text: `已收到指令「${text}」。已为 Shot-04 绑定 35mm 急推运动曲线并锁死 @苏晚晴_主造型 V3，预估本次重抽消耗 ¥3.60，点击右侧「按当前档位重抽」即可执行。`,
      },
    ]);
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="cinemaCard rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#e5a95c]" />
          <span className="text-[14px] font-medium text-[#f4f4f5]">{episodeTitle}</span>
          <span className="text-[11.5px] fontMonoCode px-2 py-0.5 rounded bg-emerald-500/12 text-emerald-400 border border-emerald-500/25">
            锁持中 · 周予安
          </span>
          {highlightedNodeId && (
            <button
              type="button"
              onClick={onClearHighlight}
              className="text-[11.5px] fontMonoCode px-2.5 py-0.5 rounded bg-[#e5a95c]/15 text-[#e5a95c] border border-[#e5a95c]/35 inline-flex items-center gap-1"
            >
              已定位审片节点 <X className="h-3 w-3" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-xl bg-white/[0.04] border border-white/[0.08] p-0.5">
            <button
              type="button"
              aria-label="缩小画布"
              onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.1).toFixed(2))))}
              className="h-7 w-7 rounded-lg flex items-center justify-center text-[#a1a1aa] hover:text-white hover:bg-white/[0.06]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="px-2.5 text-[12px] fontMonoCode text-[#d4d4d8] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              aria-label="放大画布"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="h-7 w-7 rounded-lg flex items-center justify-center text-[#a1a1aa] hover:text-white hover:bg-white/[0.06]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="重置视图"
              onClick={() => {
                setZoom(0.88);
                setPan({ x: 24, y: 20 });
              }}
              className="h-7 w-7 rounded-lg flex items-center justify-center text-[#a1a1aa] hover:text-white hover:bg-white/[0.06]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAgentOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12.5px] font-medium border transition-colors ${
              agentOpen
                ? "bg-[#e5a95c]/15 text-[#e5a95c] border-[#e5a95c]/40"
                : "bg-white/[0.05] text-[#d4d4d8] border-white/10 hover:bg-white/[0.09]"
            }`}
          >
            <Bot className="h-3.5 w-3.5" />
            制片 Agent
          </button>

          <button
            type="button"
            onClick={() => {
              setExportDone(false);
              setExportOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4f4f5] px-4 py-2 text-[12.5px] font-medium text-[#070709] hover:bg-white transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            导出剪映草稿
          </button>
        </div>
      </div>

      {/* Main Split: Infinite Canvas + Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* Infinite Canvas Surface */}
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`xl:col-span-8 relative h-[560px] rounded-2xl border border-white/[0.09] canvasGridSurface overflow-hidden select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div className="absolute left-4 bottom-3 z-20 text-[11px] fontMonoCode text-[#71717a] pointer-events-none">
            按住空白画布拖拽平移 · 点击节点检查参数与重抽
          </div>

          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: "0 0",
            }}
            className="relative w-[1280px] h-[520px]"
          >
            {/* Bezier SVG Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
              {edges.map((edge) => {
                const from = nodes.find((n) => n.id === edge.from);
                const to = nodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;
                const x1 = from.x + from.width;
                const y1 = from.y + 72;
                const x2 = to.x;
                const y2 = to.y + 72;
                const cx = (x1 + x2) / 2;
                const isConnected = from.id === activeNodeId || to.id === activeNodeId;
                return (
                  <path
                    key={`${edge.from}-${edge.to}`}
                    d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isConnected ? "#e5a95c" : "rgba(255,255,255,0.18)"}
                    strokeWidth={isConnected ? 2.2 : 1.5}
                    strokeDasharray={isConnected ? "none" : "4 4"}
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {nodes.map((node) => {
              const isSelected = node.id === activeNodeId;
              const isHighlighted = node.id === highlightedNodeId;
              const meta = kindAccentMap[node.kind];
              return (
                <div
                  key={node.id}
                  data-canvas-node="true"
                  onClick={() => {
                    setSelectedId(node.id);
                    if (highlightedNodeId && highlightedNodeId !== node.id) onClearHighlight();
                  }}
                  style={{ left: node.x, top: node.y, width: node.width }}
                  className={`absolute rounded-2xl bg-[#121218]/95 backdrop-blur-md transition-all cursor-pointer ${
                    isHighlighted
                      ? "border-2 border-[#e5a95c] shadow-[0_0_32px_rgba(229,169,92,0.3)]"
                      : isSelected
                        ? "border border-[#e5a95c]/75 shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
                        : "border border-white/[0.1] hover:border-white/25"
                  }`}
                >
                  <div className="px-3.5 py-2.5 border-b border-white/[0.06] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] fontMonoCode text-[#a1a1aa]">
                      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                      {meta.label}
                    </span>
                    {node.locked && <Lock className="h-3.5 w-3.5 text-emerald-400" />}
                  </div>

                  <div className="p-3.5 space-y-2.5">
                    <div>
                      <div className="text-[13.5px] font-medium text-[#f4f4f5] leading-snug">
                        {node.title}
                      </div>
                      <div className="text-[11.5px] text-[#71717a] mt-0.5">{node.subtitle}</div>
                    </div>

                    {node.image && (
                      <div className="h-28 rounded-xl overflow-hidden border border-white/[0.08] bg-black">
                        <img
                          src={node.image}
                          alt={node.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 text-[11px] fontMonoCode">
                      <span className="text-[#a1a1aa] truncate">{node.status}</span>
                      {node.costEstimate && (
                        <span className="text-[#e5a95c] shrink-0 ml-2">{node.costEstimate}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Node Inspector Panel */}
        <div className="xl:col-span-4 cinemaCard rounded-2xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="pb-3.5 border-b border-white/[0.07]">
              <div className="text-[11px] fontMonoCode uppercase tracking-[0.16em] text-[#e5a95c]">
                NODE INSPECTOR · {selectedNode.id}
              </div>
              <h3 className="mt-1.5 text-[18px] font-medium text-[#f4f4f5]">{selectedNode.title}</h3>
              <p className="text-[12.5px] text-[#71717a] mt-0.5">{selectedNode.subtitle}</p>
            </div>

            {selectedNode.image && (
              <div className="aspect-video rounded-xl overflow-hidden border border-white/10 bg-black">
                <img
                  src={selectedNode.image}
                  alt={selectedNode.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {selectedNode.prompt && (
              <div>
                <label className="block text-[12px] text-[#a1a1aa] mb-1.5">镜头导演指令</label>
                <textarea
                  rows={3}
                  value={selectedNode.prompt}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNodes((prev) =>
                      prev.map((n) => (n.id === selectedNode.id ? { ...n, prompt: val } : n)),
                    );
                  }}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-3 text-[13px] leading-relaxed text-[#f4f4f5] focus:outline-none focus:border-[#e5a95c]/60 resize-none"
                />
              </div>
            )}

            <div>
              <label className="block text-[12px] text-[#a1a1aa] mb-1.5">
                企业算力网关业务档位（已脱敏上游密钥）
              </label>
              <div className="space-y-2">
                {modelRouteTiers.slice(0, 2).map((tier) => {
                  const active = selectedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`w-full rounded-xl p-3 text-left border transition-colors ${
                        active
                          ? "bg-[#e5a95c]/10 border-[#e5a95c]/50"
                          : "bg-white/[0.03] border-white/[0.07] hover:border-white/15"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-medium text-[#f4f4f5]">
                          {tier.businessLabel}
                        </span>
                        <span className="text-[12px] fontMonoCode text-[#e5a95c] tabular-nums">
                          {tier.priceDisplay}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11.5px] text-[#71717a]">
                        <span>{tier.upstreamStatus}</span>
                        <span className="fontMonoCode">{tier.avgLatency}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.07] space-y-2.5">
            <div className="flex items-center justify-between text-[12px] text-[#a1a1aa]">
              <span>当前节点状态</span>
              <span className="fontMonoCode text-[#d4d4d8]">{selectedNode.status}</span>
            </div>
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={regenerating}
              className="w-full py-3 rounded-full bg-[#f4f4f5] text-[#070709] text-[13.5px] font-medium hover:bg-white disabled:opacity-60 inline-flex items-center justify-center gap-2 transition-all"
            >
              <RefreshCw className={`h-4 w-4 ${regenerating ? "animate-spin" : ""}`} />
              {regenerating
                ? "正在调用企业通道渲染..."
                : `按「${currentTierObj.businessLabel.split("·")[0].trim()}」重抽 (预扣 ¥${
                    selectedTier === "tier-comic-fast" ? "1.80" : "3.60"
                  })`}
            </button>
          </div>
        </div>
      </div>

      {/* Optional Producer Agent Drawer */}
      {agentOpen && (
        <div className="cinemaCard rounded-2xl p-5 border border-[#e5a95c]/30 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#e5a95c]" />
              <span className="text-[14px] font-medium text-[#f4f4f5]">
                AI 制片导演助理 · 自动联动画布节点
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAgentOpen(false)}
              className="text-[#71717a] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            {agentMessages.map((msg, i) => (
              <div
                key={i}
                className={`rounded-xl px-4 py-2.5 text-[13px] leading-relaxed ${
                  msg.role === "assistant"
                    ? "bg-white/[0.04] text-[#d4d4d8] border border-white/[0.06]"
                    : "bg-[#e5a95c]/15 text-[#f4f4f5] border border-[#e5a95c]/30 ml-8"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSendAgent} className="flex gap-2">
            <input
              type="text"
              value={agentInput}
              onChange={(e) => setAgentInput(e.target.value)}
              placeholder="例如：把 Shot-04 改成前 2 秒极速推近，并增强雨滴反光..."
              className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-[13px] text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#e5a95c]/60"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#f4f4f5] px-5 py-2.5 text-[13px] font-medium text-[#070709] hover:bg-white"
            >
              发送指令
            </button>
          </form>
        </div>
      )}

      {/* Jianying Export Modal */}
      {exportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="liquidGlassDark w-full max-w-[460px] rounded-3xl p-6 relative space-y-5">
            <button
              type="button"
              aria-label="关闭弹窗"
              onClick={() => setExportOpen(false)}
              className="absolute right-5 top-5 h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#a1a1aa] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div>
              <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
                TIMELINE EXPORT
              </div>
              <h3 className="mt-1.5 text-[20px] font-medium text-[#f4f4f5]">
                打包剪映 / CapCut 多轨工程包
              </h3>
              <p className="mt-1 text-[13px] text-[#a1a1aa]">
                自动合流视频轨、角色配音轨、环境音效与精准帧对齐 SRT 字幕。
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 space-y-2 text-[13px] text-[#d4d4d8]">
              <div className="flex justify-between">
                <span className="text-[#71717a]">导出集数</span>
                <span>{episodeTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717a]">画幅规格</span>
                <span className="fontMonoCode">1080×1920 · 24fps</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717a]">包含轨道</span>
                <span>20 视频镜头 + 配音 + SRT</span>
              </div>
            </div>

            {exportDone ? (
              <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/30 p-3.5 flex items-center gap-2.5 text-[13px] text-emerald-400">
                <Check className="h-4 w-4 shrink-0" />
                <span>草稿包 draft_ep12_v3.zip 已准备就绪，可直接拖入剪映专业版打开。</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setExportDone(true)}
                className="w-full py-3 rounded-full bg-[#f4f4f5] text-[#070709] text-[13.5px] font-medium hover:bg-white"
              >
                生成多轨草稿包
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
