import { useState } from "react";
import LandingView from "./components/landingView";
import WorkspaceView, { type WorkspaceTab } from "./components/workspaceView";
import PreviewDeviceShell, { type PreviewDevice } from "./components/previewDeviceShell";

function readEmbedConfig(): { isEmbeddedMobileWeb: boolean; initialSurface: "landing" | "workspace" } {
  if (typeof window === "undefined") {
    return { isEmbeddedMobileWeb: false, initialSurface: "workspace" };
  }
  const params = new URLSearchParams(window.location.search);
  const isEmbeddedMobileWeb = params.get("embed") === "mobile-web";
  const surfaceParam = params.get("surface");
  // 桌面安装版默认直接进入工作台；手机端 H5 默认打开品牌官网（除非显式传入 workspace）
  const initialSurface: "landing" | "workspace" =
    surfaceParam === "landing"
      ? "landing"
      : surfaceParam === "workspace"
        ? "workspace"
        : isEmbeddedMobileWeb
          ? "landing"
          : "workspace";
  return { isEmbeddedMobileWeb, initialSurface };
}

export default function App() {
  const { isEmbeddedMobileWeb, initialSurface } = readEmbedConfig();
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [surface, setSurface] = useState<"landing" | "workspace">(initialSurface);
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>("overview");

  const handleEnterWorkspace = (tab: string = "overview") => {
    setWorkspaceTab(tab as WorkspaceTab);
    setSurface("workspace");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const webAppContent =
    surface === "workspace" ? (
      <WorkspaceView
        initialTab={workspaceTab}
        onBackToLanding={() => {
          setSurface("landing");
          window.scrollTo({ top: 0, behavior: "auto" });
        }}
      />
    ) : (
      <LandingView onEnterWorkspace={handleEnterWorkspace} />
    );

  if (isEmbeddedMobileWeb) {
    return webAppContent;
  }

  return (
    <PreviewDeviceShell
      device={device}
      onChangeDevice={setDevice}
      surface={surface}
      onToggleSurface={(next) => {
        setSurface(next);
        window.scrollTo({ top: 0, behavior: "auto" });
      }}
    >
      {webAppContent}
    </PreviewDeviceShell>
  );
}
