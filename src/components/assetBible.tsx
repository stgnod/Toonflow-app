import { useState } from "react";
import { Lock, Mic, Plus, Search, Unlock, X } from "lucide-react";
import { LockedAsset, studioImages } from "../data/studioData";

interface AssetBibleProps {
  projectId: string;
  projectName: string;
  assets: LockedAsset[];
  onUpdateAssets: (next: LockedAsset[]) => void;
}

export default function AssetBible({
  projectId,
  projectName,
  assets,
  onUpdateAssets,
}: AssetBibleProps) {
  const [filter, setFilter] = useState<string>("全部");
  const [query, setQuery] = useState<string>("");
  const [createOpen, setCreateOpen] = useState(false);
  const [newAsset, setNewAsset] = useState({
    name: "",
    mentionKey: "",
    category: "角色定妆" as LockedAsset["category"],
    notes: "",
  });

  const projectAssets = assets.filter((a) => {
    const matchProject = a.projectId === projectId || filter === "全部剧目";
    const matchCat = filter === "全部" || filter === "全部剧目" || a.category === filter;
    const matchQuery =
      !query.trim() ||
      a.name.includes(query.trim()) ||
      a.mentionKey.includes(query.trim()) ||
      a.notes.includes(query.trim());
    return matchProject && matchCat && matchQuery;
  });

  const toggleLock = (id: string) => {
    onUpdateAssets(
      assets.map((a) =>
        a.id === id
          ? {
              ...a,
              locked: !a.locked,
              version: !a.locked ? "V3 锁版" : "草稿可编辑",
            }
          : a,
      ),
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsset.name.trim()) return;
    const mention = newAsset.mentionKey.trim().startsWith("@")
      ? newAsset.mentionKey.trim()
      : `@${newAsset.mentionKey.trim() || newAsset.name.trim()}`;
    const created: LockedAsset = {
      id: `asset-${Date.now()}`,
      projectId,
      name: newAsset.name.trim(),
      mentionKey: mention,
      category: newAsset.category,
      locked: true,
      version: "V1 锁版",
      updatedBy: "林致远",
      notes: newAsset.notes.trim() || "全剧强制引用，确保视觉与造型跨集一致。",
      image:
        newAsset.category === "固定声线"
          ? undefined
          : newAsset.category === "角色定妆"
            ? studioImages.leadCharacter
            : studioImages.ancientScene,
      voiceProfile:
        newAsset.category === "固定声线" ? "自定义棚录声纹 · 48kHz 参考音频" : undefined,
    };
    onUpdateAssets([created, ...assets]);
    setNewAsset({ name: "", mentionKey: "", category: "角色定妆", notes: "" });
    setCreateOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
            PROJECT BIBLE · {projectName}
          </div>
          <h1 className="mt-1 text-[24px] font-medium text-[#f4f4f5]">角色、场景与声线锁版库</h1>
          <p className="mt-1 text-[13.5px] text-[#a1a1aa]">
            总导演定版后的核心资产全剧强制生效，执行人员在无限画布通过 @引用 一键调用且不可私自篡改。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-5 py-2.5 text-[13px] font-medium text-[#070709] hover:bg-white transition-colors self-start"
        >
          <Plus className="h-4 w-4" />
          登记新锁版资产
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {["全部", "角色定妆", "核心场景", "固定声线", "全部剧目"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] border transition-colors ${
                filter === cat
                  ? "bg-[#f4f4f5] text-[#070709] border-[#f4f4f5] font-medium"
                  : "bg-white/[0.03] text-[#a1a1aa] border-white/[0.08] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索资产名或 @引用词..."
            className="w-full rounded-full bg-white/[0.04] border border-white/10 pl-9 pr-4 py-2 text-[13px] text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-[#e5a95c]/60"
          />
        </div>
      </div>

      {/* Asset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projectAssets.map((asset) => (
          <div
            key={asset.id}
            className="cinemaCard cinemaCardHover rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              {asset.image ? (
                <div className="relative h-56 bg-black overflow-hidden">
                  <img
                    src={asset.image}
                    alt={asset.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131318] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-[11px] fontMonoCode px-2.5 py-1 rounded-md bg-black/75 text-[#d4d4d8] border border-white/10">
                    {asset.category}
                  </span>
                  <span
                    className={`absolute top-3 right-3 text-[11px] fontMonoCode px-2.5 py-1 rounded-md border ${
                      asset.locked
                        ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35"
                        : "bg-amber-500/15 text-amber-400 border-amber-500/35"
                    }`}
                  >
                    {asset.version}
                  </span>
                </div>
              ) : (
                <div className="h-56 bg-gradient-to-br from-[#191922] to-[#0f0f14] p-6 flex flex-col justify-between border-b border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className="h-10 w-10 rounded-xl bg-[#e5a95c]/15 border border-[#e5a95c]/35 flex items-center justify-center text-[#e5a95c]">
                      <Mic className="h-5 w-5" />
                    </span>
                    <span
                      className={`text-[11px] fontMonoCode px-2.5 py-1 rounded-md border ${
                        asset.locked
                          ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35"
                          : "bg-amber-500/15 text-amber-400 border-amber-500/35"
                      }`}
                    >
                      {asset.version}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-end gap-1 h-12 mb-3">
                      {[32, 68, 45, 92, 60, 84, 38, 76, 52, 88, 44, 66, 30, 58, 72].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className="flex-1 rounded-full bg-[#e5a95c]/65"
                        />
                      ))}
                    </div>
                    <div className="text-[12px] fontMonoCode text-[#a1a1aa]">
                      {asset.voiceProfile}
                    </div>
                  </div>
                </div>
              )}

              <div className="p-5 space-y-2.5">
                <div className="text-[12px] fontMonoCode text-[#e5a95c]">{asset.mentionKey}</div>
                <h3 className="text-[16px] font-medium text-[#f4f4f5]">{asset.name}</h3>
                <p className="text-[13px] text-[#a1a1aa] leading-relaxed">{asset.notes}</p>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-white/[0.06] flex items-center justify-between text-[12px]">
              <span className="text-[#71717a]">定版人：{asset.updatedBy}</span>
              <button
                type="button"
                onClick={() => toggleLock(asset.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                  asset.locked
                    ? "bg-white/[0.04] border-white/10 text-[#d4d4d8] hover:border-amber-400/40"
                    : "bg-[#e5a95c]/15 border-[#e5a95c]/40 text-[#e5a95c]"
                }`}
              >
                {asset.locked ? (
                  <>
                    <Unlock className="h-3.5 w-3.5" /> 解除锁版
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" /> 重新锁版
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Asset Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="liquidGlassDark w-full max-w-[460px] rounded-3xl p-6 relative">
            <button
              type="button"
              aria-label="关闭弹窗"
              onClick={() => setCreateOpen(false)}
              className="absolute right-5 top-5 h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#a1a1aa] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
                  NEW BIBLE ASSET
                </div>
                <h3 className="mt-1 text-[20px] font-medium text-[#f4f4f5]">登记剧目锁版资产</h3>
              </div>

              <div>
                <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">资产名称</label>
                <input
                  type="text"
                  required
                  value={newAsset.name}
                  onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                  placeholder="例如：陆沉舟 · 暗纹大氅造型"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-[13.5px] text-[#f4f4f5] focus:outline-none focus:border-[#e5a95c]/60"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">资产类型</label>
                  <select
                    value={newAsset.category}
                    onChange={(e) =>
                      setNewAsset({
                        ...newAsset,
                        category: e.target.value as LockedAsset["category"],
                      })
                    }
                    className="w-full rounded-xl bg-[#131318] border border-white/10 px-3 py-2.5 text-[13.5px] text-[#f4f4f5] focus:outline-none focus:border-[#e5a95c]/60"
                  >
                    <option value="角色定妆">角色定妆</option>
                    <option value="核心场景">核心场景</option>
                    <option value="固定声线">固定声线</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">画布 @引用标识</label>
                  <input
                    type="text"
                    value={newAsset.mentionKey}
                    onChange={(e) => setNewAsset({ ...newAsset, mentionKey: e.target.value })}
                    placeholder="@陆沉舟_主造型"
                    className="w-full rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5 text-[13.5px] text-[#f4f4f5] focus:outline-none focus:border-[#e5a95c]/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12.5px] text-[#d4d4d8] mb-1.5">造型与光影约束说明</label>
                <textarea
                  rows={3}
                  value={newAsset.notes}
                  onChange={(e) => setNewAsset({ ...newAsset, notes: e.target.value })}
                  placeholder="写明服装纹样、光线色温或适用集数范围..."
                  className="w-full rounded-xl bg-white/[0.05] border border-white/10 p-3 text-[13.5px] text-[#f4f4f5] focus:outline-none focus:border-[#e5a95c]/60 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#f4f4f5] text-[#070709] text-[13.5px] font-medium hover:bg-white"
              >
                保存并立即锁版
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
