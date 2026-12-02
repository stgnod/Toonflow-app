import { useState } from "react";
import { ArrowUpRight, Camera, Check, Sun } from "lucide-react";
import { previsSets } from "../data/studioData";

interface PrevisLibraryProps {
  onSendToCanvas: () => void;
}

const cameraPresets = [
  { id: "cam-35", label: "35mm 弧形推轨", focal: "35mm · f/2.0", pitch: "-4°", move: "Dolly In 12.5m" },
  { id: "cam-85", label: "85mm 情绪特写", focal: "85mm · f/1.4", pitch: "0°", move: "Slow Push 2.4m" },
  { id: "cam-ots", label: "过肩压迫机位", focal: "50mm · f/2.8", pitch: "-8°", move: "Static OTS" },
  { id: "cam-wide", label: "24mm 悬疑全景", focal: "24mm · f/4.0", pitch: "+6°", move: "Crane Up 4.0m" },
];

const lightingPresets = [
  { id: "noir", label: "暗夜钨丝冷暖光", filter: "brightness(0.92) contrast(1.14)" },
  { id: "clay", label: "纯净灰白模检验", filter: "grayscale(0.88) contrast(1.08)" },
  { id: "warm", label: "黄金悬疑灯笼光", filter: "sepia(0.24) contrast(1.12) brightness(0.95)" },
];

export default function PrevisLibrary({ onSendToCanvas }: PrevisLibraryProps) {
  const [category, setCategory] = useState<string>("全部");
  const [selectedSetId, setSelectedSetId] = useState<string>(previsSets[0].id);
  const [cameraId, setCameraId] = useState<string>(cameraPresets[0].id);
  const [lightId, setLightId] = useState<string>(lightingPresets[0].id);
  const [sentNotice, setSentNotice] = useState(false);

  const filteredSets =
    category === "全部" ? previsSets : previsSets.filter((s) => s.category === category);
  const selectedSet = previsSets.find((s) => s.id === selectedSetId) ?? previsSets[0];
  const currentCamera = cameraPresets.find((c) => c.id === cameraId) ?? cameraPresets[0];
  const currentLight = lightingPresets.find((l) => l.id === lightId) ?? lightingPresets[0];

  const handleExport = () => {
    setSentNotice(true);
    setTimeout(() => {
      setSentNotice(false);
      onSendToCanvas();
    }, 650);
  };

  return (
    <div className="space-y-6">
      {/* Header & Category Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
            TRUMANMAP 3D STAGE
          </div>
          <h1 className="mt-1 text-[24px] font-medium text-[#f4f4f5]">3D 白模预演片场库</h1>
          <p className="mt-1 text-[13.5px] text-[#a1a1aa]">
            在消耗视频算力前先通过 3D 取景器锁定机位、走位与布光，一键导出深度图与骨架轨至画布。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["全部", "悬疑街巷", "都市豪门", "古风宫廷"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] transition-colors border ${
                category === cat
                  ? "bg-[#f4f4f5] text-[#070709] border-[#f4f4f5] font-medium"
                  : "bg-white/[0.03] text-[#a1a1aa] border-white/[0.08] hover:text-[#f4f4f5]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Director 3D Viewfinder Stage */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 cinemaCard rounded-3xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-[12px] fontMonoCode text-[#a1a1aa]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#e5a95c]" />
              VIEWFINDER · {selectedSet.name}
            </span>
            <span>{currentCamera.focal} · PITCH {currentCamera.pitch}</span>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/10">
            <img
              src={selectedSet.image}
              alt={selectedSet.name}
              style={{ filter: currentLight.filter }}
              className="h-full w-full object-cover transition-all duration-500"
            />
            {/* Cinema Safe Frame & Rule-of-Thirds Reticle */}
            <div className="absolute inset-6 border border-white/20 pointer-events-none">
              <div className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-white/10" />
              <div className="absolute left-2/3 top-0 bottom-0 w-[1px] bg-white/10" />
              <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-white/10" />
              <div className="absolute top-2/3 left-0 right-0 h-[1px] bg-white/10" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 border border-[#e5a95c]/80" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11.5px] fontMonoCode">
              <span className="liquidGlassDark px-3 py-1.5 rounded-lg text-[#f4f4f5]">
                TRACK: {currentCamera.move}
              </span>
              <span className="liquidGlassDark px-3 py-1.5 rounded-lg text-[#e5a95c]">
                LIGHT: {currentLight.label}
              </span>
            </div>
          </div>
        </div>

        {/* Camera & Lighting Controls */}
        <div className="xl:col-span-4 cinemaCard rounded-3xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#f4f4f5] mb-2.5">
                <Camera className="h-4 w-4 text-[#e5a95c]" />
                <span>预设导演机位</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {cameraPresets.map((cam) => {
                  const active = cam.id === cameraId;
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => setCameraId(cam.id)}
                      className={`rounded-xl px-3.5 py-2.5 text-left border transition-colors ${
                        active
                          ? "bg-[#e5a95c]/12 border-[#e5a95c]/50 text-[#f4f4f5]"
                          : "bg-white/[0.03] border-white/[0.07] text-[#a1a1aa] hover:border-white/15"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[13px] font-medium">
                        <span>{cam.label}</span>
                        <span className="fontMonoCode text-[11px] text-[#e5a95c]">{cam.focal}</span>
                      </div>
                      <div className="text-[11.5px] text-[#71717a] mt-0.5 fontMonoCode">
                        {cam.move} · 俯仰 {cam.pitch}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#f4f4f5] mb-2.5">
                <Sun className="h-4 w-4 text-[#e5a95c]" />
                <span>片场打光与视图模式</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {lightingPresets.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLightId(l.id)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] border transition-colors ${
                      lightId === l.id
                        ? "bg-white/[0.1] text-[#f4f4f5] border-[#e5a95c]/50"
                        : "bg-white/[0.03] text-[#a1a1aa] border-white/[0.08] hover:text-white"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="w-full py-3 rounded-full bg-[#f4f4f5] text-[#070709] text-[13.5px] font-medium hover:bg-white inline-flex items-center justify-center gap-2 transition-colors"
          >
            {sentNotice ? (
              <>
                <Check className="h-4 w-4" /> 已同步至无限画布
              </>
            ) : (
              <>
                导出机位深度图并推送画布 <ArrowUpRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Stage Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filteredSets.map((setItem) => {
          const active = setItem.id === selectedSet.id;
          return (
            <button
              key={setItem.id}
              type="button"
              onClick={() => setSelectedSetId(setItem.id)}
              className={`text-left rounded-2xl overflow-hidden border transition-all ${
                active
                  ? "bg-[#16161d] border-[#e5a95c]/55"
                  : "cinemaCard hover:border-white/20"
              }`}
            >
              <div className="relative h-44 overflow-hidden bg-black">
                <img
                  src={setItem.image}
                  alt={setItem.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3 left-3 text-[11px] fontMonoCode px-2.5 py-1 rounded-md bg-black/70 text-[#e5a95c] border border-white/10">
                  {setItem.category}
                </span>
              </div>
              <div className="p-4 space-y-2">
                <div className="text-[15px] font-medium text-[#f4f4f5]">{setItem.name}</div>
                <p className="text-[12.5px] text-[#a1a1aa] leading-relaxed line-clamp-2">
                  {setItem.summary}
                </p>
                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11.5px] fontMonoCode text-[#71717a] tabular-nums">
                  <span>{setItem.propsCount} 道具资产</span>
                  <span>{setItem.cameras} 预设机位</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
