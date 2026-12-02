import cinemaHeroImg from "../assets/images/cinema_hero_stage_1796182063487.jpg";
import cinemaPrevisImg from "../assets/images/cinema_previs_wireframe_1796182063806.jpg";
import cinemaNoirImg from "../assets/images/cinema_drama_noir_1796182065971.jpg";
import cinemaPenthouseImg from "../assets/images/cinema_drama_penthouse_1796182065716.jpg";
import cinemaCharacterImg from "../assets/images/cinema_character_sheet_1796182067680.jpg";

export const studioImages = {
  heroStage: cinemaHeroImg,
  previsStage: cinemaPrevisImg,
  ancientScene: cinemaNoirImg,
  modernScene: cinemaPenthouseImg,
  leadCharacter: cinemaCharacterImg,
  courtyardSet: cinemaPrevisImg,
};

export type EpisodeStage = "剧本定稿" | "3D预演" | "分镜抽卡" | "视频生成" | "审片修改" | "已交付";

export interface EpisodeItem {
  id: string;
  number: number;
  title: string;
  stage: EpisodeStage;
  assignee: string;
  lockedBy: string | null;
  shotsDone: number;
  shotsTotal: number;
  costCny: number;
  wasteRate: number;
  updatedAt: string;
}

export interface DramaProject {
  id: string;
  name: string;
  genre: string;
  platform: string;
  totalEpisodes: number;
  deliveredEpisodes: number;
  budgetCny: number;
  spentCny: number;
  quotePerEpisodeCny: number;
  director: string;
  cover: string;
  episodes: EpisodeItem[];
}

export interface LockedAsset {
  id: string;
  projectId: string;
  name: string;
  mentionKey: string;
  category: "角色定妆" | "核心场景" | "固定声线";
  locked: boolean;
  version: string;
  updatedBy: string;
  notes: string;
  image?: string;
  voiceProfile?: string;
}

export interface PrevisSetItem {
  id: string;
  name: string;
  category: "古风宫廷" | "都市豪门" | "悬疑街巷";
  propsCount: number;
  cameras: number;
  format: string;
  image: string;
  summary: string;
}

export interface ReviewComment {
  id: string;
  episodeId: string;
  timecode: string;
  seconds: number;
  author: string;
  role: string;
  nodeId: string;
  nodeLabel: string;
  content: string;
  resolved: boolean;
  versionTag: string;
  createdAt: string;
}

export interface StudioMember {
  id: string;
  name: string;
  account: string;
  role: "制片人" | "总导演" | "分镜组长" | "编剧" | "抽卡执行" | "后期剪辑";
  dailyLimitCny: number;
  monthSpentCny: number;
  passRate: number;
  disabled: boolean;
  lastActive: string;
}

export interface ModelRouteTier {
  id: string;
  publicAlias: string;
  businessLabel: string;
  category: "视频生成" | "图像定妆" | "剧本推理" | "角色配音";
  priceDisplay: string;
  upstreamStatus: string;
  avgLatency: string;
}

export interface CanvasNodeItem {
  id: string;
  kind: "script" | "asset" | "previs" | "video" | "export";
  title: string;
  subtitle: string;
  x: number;
  y: number;
  width: number;
  tier?: string;
  costEstimate?: string;
  status: string;
  prompt?: string;
  image?: string;
  locked?: boolean;
}

export const initialProjects: DramaProject[] = [
  {
    id: "proj-changan",
    name: "长安夜行录",
    genre: "古风悬疑短剧",
    platform: "红果 / 抖音端原生",
    totalEpisodes: 80,
    deliveredEpisodes: 46,
    budgetCny: 28000,
    spentCny: 14820.4,
    quotePerEpisodeCny: 920,
    director: "林致远",
    cover: cinemaNoirImg,
    episodes: [
      {
        id: "ep-12",
        number: 12,
        title: "雨巷截杀与密函反转",
        stage: "审片修改",
        assignee: "周予安",
        lockedBy: "周予安",
        shotsDone: 18,
        shotsTotal: 20,
        costCny: 214.6,
        wasteRate: 17.5,
        updatedAt: "12 分钟前",
      },
      {
        id: "ep-13",
        number: 13,
        title: "暗阁对峙与玉佩真相",
        stage: "视频生成",
        assignee: "陈思羽",
        lockedBy: "陈思羽",
        shotsDone: 14,
        shotsTotal: 22,
        costCny: 178.2,
        wasteRate: 19.2,
        updatedAt: "34 分钟前",
      },
      {
        id: "ep-14",
        number: 14,
        title: "长街灯会设局",
        stage: "3D预演",
        assignee: "许景明",
        lockedBy: null,
        shotsDone: 9,
        shotsTotal: 19,
        costCny: 62.8,
        wasteRate: 11.0,
        updatedAt: "1 小时前",
      },
      {
        id: "ep-11",
        number: 11,
        title: "渡口失踪案",
        stage: "已交付",
        assignee: "周予安",
        lockedBy: null,
        shotsDone: 21,
        shotsTotal: 21,
        costCny: 196.4,
        wasteRate: 15.8,
        updatedAt: "昨天 19:40",
      },
    ],
  },
  {
    id: "proj-summers",
    name: "黑金契约：第 99 次反转",
    genre: "都市高定情感剧",
    platform: "红果 / 海外 ReelShort",
    totalEpisodes: 60,
    deliveredEpisodes: 22,
    budgetCny: 22000,
    spentCny: 8410.0,
    quotePerEpisodeCny: 860,
    director: "沈知微",
    cover: cinemaPenthouseImg,
    episodes: [
      {
        id: "ep-23",
        number: 23,
        title: "顶层雨夜摊牌",
        stage: "分镜抽卡",
        assignee: "陈思羽",
        lockedBy: "陈思羽",
        shotsDone: 11,
        shotsTotal: 18,
        costCny: 142.5,
        wasteRate: 21.0,
        updatedAt: "25 分钟前",
      },
      {
        id: "ep-22",
        number: 22,
        title: "董事会股权逆转",
        stage: "已交付",
        assignee: "周予安",
        lockedBy: null,
        shotsDone: 19,
        shotsTotal: 19,
        costCny: 184.0,
        wasteRate: 16.4,
        updatedAt: "昨天 21:15",
      },
    ],
  },
];

export const initialAssets: LockedAsset[] = [
  {
    id: "asset-lead-f",
    projectId: "proj-changan",
    name: "苏晚晴 · 墨金立领女官主造型",
    mentionKey: "@苏晚晴_主造型",
    category: "角色定妆",
    locked: true,
    version: "V3 锁版",
    updatedBy: "林致远",
    notes: "墨黑暗金云纹立领丝绸长衫，双侧暖琥珀轮廓光，全剧第 1~40 集强制绑定。",
    image: cinemaCharacterImg,
  },
  {
    id: "asset-street",
    projectId: "proj-changan",
    name: "南城青石雨巷 · 暗夜主场景",
    mentionKey: "@南城雨巷_夜景",
    category: "核心场景",
    locked: true,
    version: "V2 锁版",
    updatedBy: "许景明",
    notes: "深黑雨夜高反差布光，单盏琥珀油纸灯笼映照湿滑青石板，与 3D 石拱片场对齐。",
    image: cinemaNoirImg,
  },
  {
    id: "asset-villa",
    projectId: "proj-summers",
    name: "雨夜顶层黑石公馆 · 客厅",
    mentionKey: "@顶层公馆_夜景",
    category: "核心场景",
    locked: true,
    version: "V1 锁版",
    updatedBy: "沈知微",
    notes: "炭黑洞石墙面与香槟金壁灯，落地窗雨滴与城市散景冷暖对比。",
    image: cinemaPenthouseImg,
  },
  {
    id: "asset-voice-f",
    projectId: "proj-changan",
    name: "苏晚晴 · 克制冷静声线",
    mentionKey: "@苏晚晴_配音",
    category: "固定声线",
    locked: true,
    version: "V2 锁版",
    updatedBy: "林致远",
    notes: "语速 0.96x，中低音域清晰咬字，适配古风悬疑独白与高压对峙。",
    voiceProfile: "女声 · 26岁 · 清冷知性 · 48kHz 棚录参考",
  },
];

export const previsSets: PrevisSetItem[] = [
  {
    id: "set-courtyard-street",
    name: "暗影石拱长廊与主街 3D 片场",
    category: "悬疑街巷",
    propsCount: 1540,
    cameras: 12,
    format: "支持 9:16 竖屏与 16:9 横屏",
    image: cinemaPrevisImg,
    summary: "内置 12.5m 弧形推拉轨道与 35mm 过肩机位，一键导出深度图、白模运动参考与分镜表。",
  },
  {
    id: "set-modern-penthouse",
    name: "雨夜顶层黑石公馆片场",
    category: "都市豪门",
    propsCount: 890,
    cameras: 9,
    format: "支持 9:16 竖屏与 16:9 横屏",
    image: cinemaPenthouseImg,
    summary: "适配霸总谈判、家族博弈与反转摊牌戏，预设 9 组低机位压迫感推近机位。",
  },
  {
    id: "set-jiangnan-alley",
    name: "长安夜雨青石长巷与灯笼街",
    category: "古风宫廷",
    propsCount: 2180,
    cameras: 16,
    format: "支持 9:16 竖屏与 16:9 横屏",
    image: cinemaNoirImg,
    summary: "完整降雨、雾效与暖光源预设，覆盖追逐、截杀、暗阁密谈三大高频古风悬疑桥段。",
  },
];

export const initialReviews: ReviewComment[] = [
  {
    id: "rev-1",
    episodeId: "ep-12",
    timecode: "00:00:04:12",
    seconds: 4.5,
    author: "林致远",
    role: "总导演",
    nodeId: "node-video-04",
    nodeLabel: "Shot-04 视频生成节点",
    content: "第 4 秒镜头推进略慢，前 3 秒黄金钩子不够抓人，请改为 35mm 急推近景并保留提灯背影轮廓。",
    resolved: false,
    versionTag: "V2",
    createdAt: "18 分钟前",
  },
  {
    id: "rev-2",
    episodeId: "ep-12",
    timecode: "00:00:14:08",
    seconds: 14.3,
    author: "甲方制片 · 顾先生",
    role: "外部审片",
    nodeId: "node-asset-lead",
    nodeLabel: "角色锁版 · @苏晚晴_主造型",
    content: "女主墨金领口绣纹与第 11 集完全一致，暗调暖轮廓光质感极佳，这一镜直接过审。",
    resolved: true,
    versionTag: "V2",
    createdAt: "42 分钟前",
  },
  {
    id: "rev-3",
    episodeId: "ep-12",
    timecode: "00:00:26:19",
    seconds: 26.8,
    author: "林致远",
    role: "总导演",
    nodeId: "node-previs-03",
    nodeLabel: "TrumanMap 3D 机位节点",
    content: "石拱转角处的过肩机位高度偏高，请在白模预演中下压俯仰角 8 度后重新导出参考视频。",
    resolved: false,
    versionTag: "V1",
    createdAt: "1 小时前",
  },
];

export const initialMembers: StudioMember[] = [
  {
    id: "mem-1",
    name: "林致远",
    account: "lin.zhiyuan",
    role: "总导演",
    dailyLimitCny: 2000,
    monthSpentCny: 3120.5,
    passRate: 91.2,
    disabled: false,
    lastActive: "刚刚在线",
  },
  {
    id: "mem-2",
    name: "周予安",
    account: "zhou.yuan",
    role: "抽卡执行",
    dailyLimitCny: 600,
    monthSpentCny: 6840.2,
    passRate: 83.6,
    disabled: false,
    lastActive: "5 分钟前",
  },
  {
    id: "mem-3",
    name: "陈思羽",
    account: "chen.siyu",
    role: "抽卡执行",
    dailyLimitCny: 600,
    monthSpentCny: 5912.8,
    passRate: 79.4,
    disabled: false,
    lastActive: "14 分钟前",
  },
  {
    id: "mem-4",
    name: "许景明",
    account: "xu.jingming",
    role: "分镜组长",
    dailyLimitCny: 1000,
    monthSpentCny: 2410.0,
    passRate: 88.9,
    disabled: false,
    lastActive: "38 分钟前",
  },
  {
    id: "mem-5",
    name: "赵明轩",
    account: "zhao.mx",
    role: "编剧",
    dailyLimitCny: 150,
    monthSpentCny: 326.9,
    passRate: 95.0,
    disabled: false,
    lastActive: "2 小时前",
  },
];

export const modelRouteTiers: ModelRouteTier[] = [
  {
    id: "tier-cinema-s",
    publicAlias: "drama-cinema-s",
    businessLabel: "电影写实 · 高一致 S 档",
    category: "视频生成",
    priceDisplay: "¥0.72 / 秒",
    upstreamStatus: "主备双通道自动容灾",
    avgLatency: "38s / 5秒镜头",
  },
  {
    id: "tier-comic-fast",
    publicAlias: "comic-turbo-v2",
    businessLabel: "漫剧爽文 · 极速出片档",
    category: "视频生成",
    priceDisplay: "¥0.36 / 秒",
    upstreamStatus: "低谷时段自动择优",
    avgLatency: "19s / 5秒镜头",
  },
  {
    id: "tier-lookbook",
    publicAlias: "character-lock-hd",
    businessLabel: "角色三视图 · 锁脸精绘",
    category: "图像定妆",
    priceDisplay: "¥0.18 / 张",
    upstreamStatus: "高并发企业通道",
    avgLatency: "4.2s / 张",
  },
  {
    id: "tier-script-pro",
    publicAlias: "director-script-pro",
    businessLabel: "短剧拆集与钩子编剧",
    category: "剧本推理",
    priceDisplay: "¥0.012 / 千字",
    upstreamStatus: "缓存命中减免 60%",
    avgLatency: "1.8s 首字",
  },
];

export const initialCanvasNodes: CanvasNodeItem[] = [
  {
    id: "node-script-01",
    kind: "script",
    title: "第 12 集 · 剧本拆镜",
    subtitle: "红果 3 秒钩子模式 · 20 镜头",
    x: 44,
    y: 96,
    width: 248,
    status: "已定稿",
    prompt: "夜雨古巷，黑衣人提灯穿行，镜头自背后急推切入苏晚晴回眸特写，台词卡在第 3 秒抛出密函反转。",
  },
  {
    id: "node-asset-lead",
    kind: "asset",
    title: "角色锁版 · @苏晚晴_主造型",
    subtitle: "剧目 Bible 强制绑定 · V3",
    x: 344,
    y: 28,
    width: 246,
    status: "已锁版",
    locked: true,
    image: cinemaCharacterImg,
  },
  {
    id: "node-previs-03",
    kind: "previs",
    title: "TrumanMap 3D 机位节点",
    subtitle: "35mm 弧形推轨 · 12.5m 走位路径",
    x: 344,
    y: 256,
    width: 246,
    status: "已导出深度与白模视频",
    image: cinemaPrevisImg,
  },
  {
    id: "node-video-04",
    kind: "video",
    title: "Shot-04 视频生成节点",
    subtitle: "引用 @苏晚晴_主造型 + 3D 预演轨",
    x: 648,
    y: 112,
    width: 274,
    tier: "电影写实 · 高一致 S 档",
    costEstimate: "预占 ¥3.60 / 5秒",
    status: "待按审片意见重抽",
    prompt: "雨夜青石巷口，35mm 推轨镜头跟随提灯背影加速推进，暖琥珀灯火映在湿润地面，明暗高对比影院质感。",
    image: cinemaNoirImg,
  },
  {
    id: "node-export-05",
    kind: "export",
    title: "剪映 / CapCut 草稿合流",
    subtitle: "视频轨 + 克隆配音 + SRT 字幕",
    x: 976,
    y: 138,
    width: 236,
    status: "18 / 20 镜头已就绪",
  },
];
