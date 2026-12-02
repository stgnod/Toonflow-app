import { useState } from "react";
import {
  Battery,
  Globe,
  Monitor,
  Signal,
  Smartphone,
  Wifi,
} from "lucide-react";
import MobileNativeApp from "./mobileNativeApp";

export type PreviewDevice = "desktop" | "ios" | "android" | "mobileWeb";

interface PreviewDeviceShellProps {
  device: PreviewDevice;
  onChangeDevice: (next: PreviewDevice) => void;
  surface: "landing" | "workspace";
  onToggleSurface: (next: "landing" | "workspace") => void;
  children: React.ReactNode;
}

const deviceOptions: {
  id: PreviewDevice;
  label: string;
  spec: string;
  icon: typeof Monitor;
}[] = [
  { id: "desktop", label: "桌面端", spec: "Desktop · 1440px", icon: Monitor },
  { id: "ios", label: "iOS 端", spec: "iPhone 16 Pro · 393×852", icon: Smartphone },
  { id: "android", label: "安卓端", spec: "Android M3 · 412×915", icon: Smartphone },
  { id: "mobileWeb", label: "手机端", spec: "Mobile H5 · 390×844", icon: Globe },
];

export default function PreviewDeviceShell({
  device,
  onChangeDevice,
  surface,
  onToggleSurface,
  children,
}: PreviewDeviceShellProps) {
  const [mobileWebPath, setMobileWebPath] = useState<"landing" | "workspace">("landing");

  const activeSpec = deviceOptions.find((d) => d.id === device) ?? deviceOptions[0];

  const iframeSrc =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}?embed=mobile-web&surface=${mobileWebPath}`
      : `?embed=mobile-web&surface=${mobileWebPath}`;

  return (
    <div className="min-h-screen bg-[#050507] text-[#f4f4f5] flex flex-col">
      {/* Persistent Top Multi-Device Preview Switcher */}
      <div className="sticky top-0 z-50 h-11 px-3 sm:px-5 bg-[#09090d]/95 backdrop-blur-xl border-b border-white/[0.08] flex items-center justify-between gap-3">
        <div className="hidden lg:flex items-center gap-2 text-[11.5px] fontMonoCode text-[#a1a1aa]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e5a95c]" />
          <span>MULTI-DEVICE PREVIEW</span>
          <span className="text-[#52525b]">·</span>
          <span className="text-[#71717a]">{activeSpec.spec}</span>
        </div>

        {/* 4-Terminal Segmented Control */}
        <div className="mx-auto lg:mx-0 flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] p-0.5">
          {deviceOptions.map((opt) => {
            const Icon = opt.icon;
            const active = device === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeDevice(opt.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] transition-all ${
                  active
                    ? "bg-[#f4f4f5] text-[#070709] font-medium shadow-sm"
                    : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Surface Switch for Web Views */}
        <div className="hidden sm:flex items-center gap-1.5">
          {(device === "desktop" || device === "mobileWeb") && (
            <div className="flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] p-0.5 text-[11.5px]">
              <button
                type="button"
                onClick={() => {
                  if (device === "desktop") onToggleSurface("landing");
                  else setMobileWebPath("landing");
                }}
                className={`px-2.5 py-0.5 rounded-full transition-colors ${
                  (device === "desktop" ? surface : mobileWebPath) === "landing"
                    ? "bg-[#e5a95c]/20 text-[#e5a95c]"
                    : "text-[#71717a] hover:text-[#d4d4d8]"
                }`}
              >
                品牌官网
              </button>
              <button
                type="button"
                onClick={() => {
                  if (device === "desktop") onToggleSurface("workspace");
                  else setMobileWebPath("workspace");
                }}
                className={`px-2.5 py-0.5 rounded-full transition-colors ${
                  (device === "desktop" ? surface : mobileWebPath) === "workspace"
                    ? "bg-[#e5a95c]/20 text-[#e5a95c]"
                    : "text-[#71717a] hover:text-[#d4d4d8]"
                }`}
              >
                制片工作台
              </button>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP VIEW (Full Native Viewport) */}
      {device === "desktop" && <div className="flex-1">{children}</div>}

      {/* iOS / ANDROID / MOBILE WEB DEVICE STAGE */}
      {device !== "desktop" && (
        <div
          className="flex-1 flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 50% 18%, rgba(229,169,92,0.09), transparent 55%), #050507",
          }}
        >
          {/* Context Caption Above Device */}
          <div className="mb-5 text-center space-y-1">
            <div className="text-[11px] fontMonoCode uppercase tracking-[0.2em] text-[#e5a95c]">
              {device === "ios"
                ? "iOS NATIVE STUDIO APP · SWIFTUI / LIQUID GLASS"
                : device === "android"
                  ? "ANDROID NATIVE STUDIO APP · MATERIAL 3 DARK"
                  : "MOBILE WEB H5 · RESPONSIVE 390PX VIEWPORT"}
            </div>
            <p className="text-[13px] text-[#a1a1aa]">
              {device === "ios"
                ? "面向总导演与制片人的 iOS 移动审批端：9:16 竖屏逐帧批注、资产锁版核验与公账熔断"
                : device === "android"
                  ? "面向制片统筹的 Android 原生端：Material 3 暗色层级、右下角快捷打点 FAB 与实时排期"
                  : "移动端浏览器 H5 真实响应式视口：支持外部甲方免登录审片与官网移动触达"}
            </p>
          </div>

          {/* iPhone 16 Pro Frame */}
          {device === "ios" && (
            <div className="w-[393px] max-w-full h-[812px] max-h-[82vh] rounded-[52px] bg-[#16161c] p-[11px] border border-white/20 shadow-[0_32px_90px_rgba(0,0,0,0.9)] flex flex-col">
              <div className="flex-1 rounded-[42px] bg-[#070709] overflow-hidden flex flex-col relative border border-white/[0.08]">
                {/* iOS Status Bar + Dynamic Island */}
                <div className="shrink-0 h-12 px-6 flex items-center justify-between bg-[#0b0b0f] text-[12px] font-medium text-[#f4f4f5] relative z-20">
                  <span className="tabular-nums">9:41</span>
                  <div className="h-[26px] w-[112px] rounded-full bg-black border border-white/[0.08] flex items-center justify-end pr-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1a1a24] border border-white/10" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[#f4f4f5]">
                    <Signal className="h-3.5 w-3.5" />
                    <Wifi className="h-3.5 w-3.5" />
                    <Battery className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex-1 min-h-0">
                  <MobileNativeApp platform="ios" />
                </div>
              </div>
            </div>
          )}

          {/* Android Flagship Frame */}
          {device === "android" && (
            <div className="w-[412px] max-w-full h-[820px] max-h-[82vh] rounded-[40px] bg-[#18181f] p-[10px] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] flex flex-col">
              <div className="flex-1 rounded-[31px] bg-[#070709] overflow-hidden flex flex-col relative border border-white/[0.08]">
                {/* Android Status Bar + Punch-Hole Camera */}
                <div className="shrink-0 h-10 px-5 flex items-center justify-between bg-[#101016] text-[11.5px] fontMonoCode text-[#d4d4d8] relative z-20">
                  <span className="tabular-nums">19:42</span>
                  <div className="h-3.5 w-3.5 rounded-full bg-black border border-white/15" />
                  <div className="flex items-center gap-1.5">
                    <span>5G</span>
                    <Signal className="h-3 w-3" />
                    <Wifi className="h-3 w-3" />
                    <Battery className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-h-0">
                  <MobileNativeApp platform="android" />
                </div>
              </div>
            </div>
          )}

          {/* Mobile Web H5 Frame (True 390px Responsive Iframe) */}
          {device === "mobileWeb" && (
            <div className="w-[390px] max-w-full h-[812px] max-h-[82vh] rounded-[44px] bg-[#16161c] p-[10px] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] flex flex-col">
              <div className="flex-1 rounded-[35px] bg-[#070709] overflow-hidden flex flex-col border border-white/[0.08]">
                {/* Mobile Browser Chrome */}
                <div className="shrink-0 bg-[#101016] px-4 pt-3 pb-2.5 border-b border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between text-[11px] fontMonoCode text-[#a1a1aa]">
                    <span>9:41</span>
                    <div className="flex items-center gap-1.5">
                      <Wifi className="h-3 w-3" />
                      <Battery className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="rounded-full bg-[#1a1a22] border border-white/[0.08] px-3 py-1.5 flex items-center justify-between text-[11.5px] fontMonoCode text-[#d4d4d8]">
                    <span className="truncate">
                      https://studio.reelforge.ai/{mobileWebPath === "workspace" ? "workspace" : ""}
                    </span>
                    <span className="text-[10px] text-[#e5a95c] ml-2 shrink-0">H5</span>
                  </div>
                </div>

                {/* Real 390px Responsive Viewport */}
                <iframe
                  key={mobileWebPath}
                  src={iframeSrc}
                  title="手机端 H5 响应式预览"
                  className="flex-1 w-full border-0 bg-[#070709]"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
