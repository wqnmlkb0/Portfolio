import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, MousePointer2, Phone, Play, X } from "lucide-react";
import BorderGlow from "./components/BorderGlow";
import SpecularButton from "./components/SpecularButton";

gsap.registerPlugin(ScrollTrigger);

const profile = {
  name: "常君龙",
  role: "AI Visual Director / 3D Motion Artist",
  phone: "13552527635",
  email: "243143768@qq.com",
};

const navItems = [
  ["作品", "showreel"],
  ["分类", "categories"],
  ["联系", "contact"],
];

const categoryMeta = {
  social: {
    label: "AIGC影像",
    tag: "AI",
    tone: "#7df6ff",
    glow: "186 100 74",
    desc: "AI生成、AI辅助、AIGC视频、数字内容与生成式视觉实验。",
  },
  tvc: {
    label: "商业广告",
    tag: "COMMERCIAL",
    tone: "#d6d9de",
    glow: "75 100 63",
    desc: "品牌广告、产品动态、TVC质感短片、社媒投放与商业传播物料。",
  },
  game: {
    label: "游戏广告",
    tag: "GAME",
    tone: "#ff6f61",
    glow: "6 100 70",
    desc: "游戏向镜头、角色/场景视觉、买量广告与动作节奏内容。",
  },
  visual: {
    label: "3D / 平面视觉",
    tag: "VISUAL",
    tone: "#9fb7ff",
    glow: "222 100 76",
    desc: "产品渲染、KV海报、3D合成、品牌视觉与平面传播物料。",
  },
};

function imageExtension(prefix, index) {
  if (prefix === "ai" && index >= 6) return "png";
  return "jpg";
}

const videoTitleMap = {
  animation: [
    "保时捷",
    "保时捷",
    "康佳",
    "Ultrabook",
    "康佳",
    "康佳",
    "美妆产品",
    "POCO",
    "医疗产品",
    "医疗产品",
    "医疗产品",
    "美的",
    "美的",
    "vivo",
    "uike",
    "雅迪",
    "雅迪",
  ],
  ai: [
    "AIGC品牌短片",
    "波司登",
    "冰洁",
    "哈尔滨啤酒",
    "杨国福麻辣烫",
    "波司登",
    "美的",
    "美的",
    "极兔",
    "喜之郎果冻",
    "校服宣传片",
    "飒美特夏季校服",
    "极寒",
  ],
  game: [
    "游戏广告镜头 01",
    "游戏广告镜头 02",
    "游戏广告镜头 03",
    "游戏广告镜头 04",
    "游戏广告镜头 05",
    "游戏广告镜头 06",
    "游戏广告镜头 07",
    "游戏广告镜头 08",
    "游戏广告镜头 09",
  ],
};

function buildVideos(prefix, count, group, titlePrefix, coverPrefix = prefix) {
  return Array.from({ length: count }, (_, offset) => {
    const index = offset + 1;
    const id = `${prefix}-${index}`;
    const coverExt = imageExtension(coverPrefix, index);
    const projectName = videoTitleMap[prefix]?.[offset] ?? `${titlePrefix} ${String(index).padStart(2, "0")}`;
    return {
      id,
      title: projectName,
      label: `${titlePrefix} ${String(index).padStart(2, "0")}`,
      category: categoryMeta[group].label,
      group,
      src: `/portfolio/videos/${prefix}${index}.mp4`,
      cover: `/portfolio/covers/${coverPrefix}${index}.${coverExt}`,
      desc: categoryMeta[group].desc,
      tone: categoryMeta[group].tone,
    };
  });
}

const videos = [
  ...buildVideos("animation", 17, "tvc", "Commercial Motion"),
  ...buildVideos("ai", 13, "social", "AIGC Social Film"),
  ...buildVideos("game", 9, "game", "Game Campaign"),
];

const visualCategoryWorks = [
  {
    title: "Y36 Curved Design",
    type: "产品KV / 2.5D视觉",
    image: "/portfolio/covers/3d-rendering1.jpg",
  },
  {
    title: "POCO X6",
    type: "手机产品渲染",
    image: "/portfolio/covers/3d-rendering3.jpg",
  },
  {
    title: "POCO M6 Pro",
    type: "功能卖点海报",
    image: "/portfolio/covers/3d-rendering4.jpg",
  },
  {
    title: "Rokid AR Glasses",
    type: "AR产品视觉",
    image: "/portfolio/covers/3d-rendering2.jpg",
  },
  {
    title: "YADEA Weekend",
    type: "品牌横幅KV",
    image: "/portfolio/covers/3d-rendering7.jpg",
  },
  {
    title: "EXEED Motor Show",
    type: "汽车活动海报",
    image: "/portfolio/covers/3d-rendering5.jpg",
  },
  {
    title: "Halloween Campaign",
    type: "节日场景渲染",
    image: "/portfolio/covers/3d-rendering8.jpg",
  },
  {
    title: "YADEA Tourism Day",
    type: "品牌横幅KV",
    image: "/portfolio/covers/3d-rendering6.jpg",
  },
];

const visualWorks = [
  {
    id: "workflow",
    title: "AIGC工作流搭建",
    image: "/portfolio/covers/cover-workflow-comfyui.png",
    tag: "AI WORKFLOW",
    detail:
      "围绕AIGC生产搭建提示词、图像生成、视频生成、审片反馈、素材归档和多Agent协作流程，让创意从单点产出变成可复用的生产系统。",
    points: ["提示词库与风格规范", "批量视觉测试与筛选", "成片标准与交付流程"],
  },
  {
    id: "cases",
    title: "AI项目落地案例",
    image: "/portfolio/cases/wash-label-detector.png",
    tag: "PROJECT CASES",
    detail:
      "用于展开重点项目的目标、周期、角色分工、风险处理和最终交付。这里后续可以补充更完整的项目复盘。",
    points: ["需求拆解与排期", "跨团队推进", "交付节点与质量验收"],
  },
  {
    id: "digital-human",
    title: "数字人项目推进",
    image: "/portfolio/covers/cover-digital-human-site.png",
    tag: "DIGITAL HUMAN",
    detail:
      "负责公司数字人相关内容的制作推进与资产沉淀，覆盖大会数字主持人、品牌传播数字人及全息数字人模块。",
    points: ["数字人形象库 / 声音库 / 背景库沉淀", "AI形象生成与动作训练", "视频生成、合成与交付推进"],
  },
];

const projectCases = [
  {
    title: "AI内销洗唛质检",
    tag: "AI QUALITY INSPECTION",
    image: "/portfolio/cases/wash-label-detector.png",
    overview:
      "针对服装洗唛人工质检效率低的问题，推动AI洗唛自动化质检系统建设，引入计算机视觉与AI识别能力，替代原有人工质检模式。",
    goal:
      "当前阶段聚焦内销洗唛自动化质检，目标实现文本、图标、颜色及复杂场景识别，单标签检测全链路压缩至90秒以内，整体识别准确率达到97%及以上，错误标签拦截率达到100%。",
    role:
      "作为项目落地主导角色，负责业务痛点梳理、需求拆解、供应商筛选、方案把控、合同后项目推进，以及硬件生产、软件开发和三方联调进度跟进。",
    stats: ["90秒以内", "97%+ 准确率", "100% 错误拦截目标"],
  },
  {
    title: "绒朵AI检测",
    tag: "DOWN QUALITY AI",
    overview:
      "面向羽绒检测业务规模扩大后的产能瓶颈，推动基于工业相机与AI视觉识别的绒朵智能检测系统建设。",
    goal:
      "以AI替代人工完成相机指令下发、实时拍照、智能分类与自动计数统计，并将检测结果同步至企业SCM系统，打通质检与供应链数据链路。",
    role:
      "承担项目经理型职责，负责业务需求沟通、供应商方案把控、跨部门协同、关键节点推进和系统落地应用跟进。",
    stats: ["2300批次业务背景", "75% 效率提升目标", "SCM数据链路打通"],
  },
  {
    title: "AI内容生产平台",
    tag: "AI CONTENT PLATFORM",
    overview:
      "通过AI技术实现视频等营销内容的规模化创作，缩短制作周期，支撑多平台、多账号的高频内容需求。",
    goal:
      "围绕电商和抖音两大核心场景，支持电商微详情覆盖、转化提升、抖音广告投放与直播引流，覆盖集团约30家电商线上店铺、约20家抖音线上店铺/账号和30个自播直播间。",
    role:
      "负责业务方与供应商对接，持续把控AI内容生产供应商的视频制作质量，提出优化意见，跟进内容产出数据和项目落地效果。",
    stats: ["30家电商店铺", "20家抖音店铺/账号", "直播切片约200+条/周"],
    videos: [
      {
        src: "/portfolio/cases/ecommerce-platform-1.mp4",
        poster: "/portfolio/cases/ecommerce-platform-1.jpg",
      },
      {
        src: "/portfolio/cases/ecommerce-platform-2.mp4",
        poster: "/portfolio/cases/ecommerce-platform-2.jpg",
      },
      {
        src: "/portfolio/cases/ecommerce-platform-3.mp4",
        poster: "/portfolio/cases/ecommerce-platform-3.jpg",
      },
    ],
  },
];

const workflowCases = [
  {
    title: "图像内容生成工作流",
    tag: "AI IMAGE CONTENT",
    overview:
      "围绕服装、电商与社媒素材的高频生产需求，把单次AI出图整理成可复用的图像生成流程，覆盖参考图整理、主体锁定、服装替换、背景替换和批量测试。",
    role:
      "沉淀的重点不是单张图，而是把不同业务场景拆成可重复调用的节点：校服上身效果图用于设计展示验证，冰洁服装/背景替换用于素材迭代测试，抖音批量背景用于投放方向筛选。",
    stats: ["参考图整理", "主体锁定", "服装/背景替换", "批量测试", "业务场景复用"],
    evidenceTitle: "已沉淀的内容",
    evidence: [
      {
        label: "校服上身效果图",
        text: "基于款式图和人像参考，快速生成超写实上身效果，用于设计展示和需求沟通。",
      },
      {
        label: "冰洁服装替换测试",
        text: "通过ComfyUI节点流程控制服装、姿态和背景替换，减少重复试错。",
      },
      {
        label: "抖音批量背景测试",
        text: "将同一主体延展到不同场景，快速筛选更适合短视频投放的视觉方向。",
      },
    ],
    images: [
      "/portfolio/workflow/ai-image-uniform.png",
      "/portfolio/workflow/ai-image-bingjie.png",
      "/portfolio/workflow/ai-image-douyin.png",
    ],
  },
  {
    title: "AIGC影片制片协同工作流",
    tag: "MULTI-SKILL PIPELINE",
    overview:
      "把AIGC影片制作拆成多个专业角色，让导演、风格、角色、场景、分镜和镜头提示各自输出明确内容，减少前后环节互相打架的问题。",
    role:
      "这套协同流程用于把一个创意从故事方向推进到可执行镜头：先确定影片风格，再锁定角色和场景，随后拆分故事板，最后生成可用于视频模型的镜头提示词。",
    stats: ["创意开发", "影片风格", "角色锁定", "场景设定", "故事板拆解", "镜头提示"],
    evidenceTitle: "Skill分工与输出",
    evidence: [
      {
        label: "总导演 / 导演",
        text: "负责判断创意方向、故事节奏和整体取舍，避免后续生成偏离主题。",
      },
      {
        label: "影片风格 / 角色 / 场景",
        text: "分别沉淀风格圣经、角色设定和场景设定，保证画面语言前后一致。",
      },
      {
        label: "分镜 / 故事板 / 镜头提示",
        text: "把脚本拆成可执行镜头，再转成视频生成需要的镜头提示和动作节奏。",
      },
    ],
    images: [
      "/portfolio/workflow/skill-character.png",
      "/portfolio/workflow/skill-director.png",
      "/portfolio/workflow/skill-film-style.png",
      "/portfolio/workflow/skill-comedy.png",
      "/portfolio/workflow/skill-scene.png",
      "/portfolio/workflow/skill-storyboard.png",
    ],
  },
  {
    title: "提示词与风格规范沉淀",
    tag: "PROMPT SYSTEM",
    overview:
      "把反复验证有效的提示词写法、镜头表达和品牌风格描述整理成固定结构，后续做类似项目时可以直接复用和调整。",
    role:
      "实际制作时先确定画面目标，再把主体、场景、镜头、光影、风格和负面约束拆开写，避免提示词只靠感觉堆词。",
    stats: ["提示词结构", "镜头表达", "风格关键词", "角色一致性", "负面约束"],
    evidenceTitle: "可复用的提示词结构",
    evidence: [
      {
        label: "画面目标",
        text: "先写清楚这张图或这条视频要解决什么问题：展示款式、制造情绪、突出产品，还是用于投放测试。",
      },
      {
        label: "镜头与风格",
        text: "把景别、机位、运动方式、光影氛围、材质质感拆开描述，让画面更可控。",
      },
      {
        label: "一致性约束",
        text: "对角色、服装、Logo、背景和负面问题单独约束，方便多轮生成时保持统一。",
      },
    ],
    textMode: "tags",
    blocks: [
      {
        title: "镜头与画面语言",
        items: ["景别", "机位", "镜头运动", "光影氛围", "画面节奏"],
      },
      {
        title: "风格与品牌一致性",
        items: ["品牌调性", "色彩倾向", "材质质感", "角色身份锁定", "场景连续性"],
      },
      {
        title: "提示词编写方法",
        items: ["主体描述", "场景设定", "风格关键词", "镜头提示", "负面提示"],
      },
    ],
  },
  {
    title: "生产交付与复盘流程",
    tag: "DELIVERY PIPELINE",
    overview:
      "把AIGC内容生产从一次性生成，整理成能够推进、反馈、迭代和交付的项目流程，让每一步都有明确产出。",
    role:
      "面对商业项目时，同步跟进需求确认、参考方向、生成测试、审核反馈、版本整理和成片归档，避免内容生产停留在零散试图阶段。",
    stats: ["需求确认", "参考素材", "生成测试", "审核反馈", "版本迭代", "交付归档"],
    evidenceTitle: "每个节点的实际产出",
    evidence: [
      {
        label: "需求与参考包",
        text: "整理业务目标、参考图、参考视频、品牌限制和交付规格，先对齐方向再开做。",
      },
      {
        label: "测试与反馈表",
        text: "记录生成方案、有效提示词、失败问题和修改意见，方便下一轮快速迭代。",
      },
      {
        label: "版本与归档",
        text: "按项目整理最终视频、封面、源素材和可复用经验，后续同类项目可以继续调用。",
      },
    ],
    textMode: "steps",
    steps: ["需求拆解", "参考素材准备", "AI内容生成", "审核反馈", "版本迭代", "成片交付", "项目复盘"],
  },
];

const digitalHumanCases = [
  {
    title: "大会数字主持人内容制作与资产沉淀",
    tag: "DIGITAL HOST",
    overview:
      "从0到1牵头搭建公司大会数字主持人内容制作流程，调研可用平台与制作方式，并持续支持多场公司级大会、内部活动及品牌传播场景。",
    role:
      "负责数字主持人形象选择、声音匹配、口播视频生成、背景合成与成片交付，并沉淀主持人形象库、声音资产库和视频背景库，形成可复用的数字人大会内容资产。",
    stats: ["从0到1搭建", "牵头制作交付", "形象 / 声音 / 背景资产库", "多场大会支持"],
    mediaTitle: "大会现场应用",
    media: [
      {
        src: "/portfolio/digital-human/conference-site-1.png",
        label: "雏鹰培训大会现场画面",
      },
      {
        src: "/portfolio/digital-human/conference-site-2.png",
        label: "店长培训大会现场画面",
      },
    ],
  },
  {
    title: "全息数字人内容模块搭建",
    tag: "HOLOGRAPHIC AVATAR",
    overview:
      "通过AI生成数字人形象，并围绕等待、双手强调、右手强调等展示动作进行单动作训练，逐步形成可复用的专属数字人资产。",
    role:
      "模型训练完成后继续生成数字人视频，并结合展示场景进行后期合成，最终用于全息展示中的数字人内容模块。整体覆盖形象生成、动作训练、视频生成、合成落地与项目推进。",
    stats: ["AI形象生成", "动作训练", "数字人视频生成", "全息展示合成"],
    mediaTitle: "动作训练与生成流程",
    media: [
      {
        src: "/portfolio/digital-human/pose-waiting.png",
        label: "等待",
      },
      {
        src: "/portfolio/digital-human/pose-open-hands.png",
        label: "双手打开",
      },
      {
        src: "/portfolio/digital-human/pose-small-open-hands.png",
        label: "双手小幅度打开",
      },
      {
        src: "/portfolio/digital-human/pose-right-emphasis.png",
        label: "右手掌强调",
      },
      {
        src: "/portfolio/digital-human/pose-right-invite.png",
        label: "右手向右有请",
      },
      {
        src: "/portfolio/digital-human/pose-left-invite.png",
        label: "左手向左有请",
      },
      {
        src: "/portfolio/digital-human/training-platform.png",
        label: "训练平台界面",
        wide: true,
      },
    ],
  },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function VideoThumb({ video, index, onOpen, compact = false, clone = false }) {
  const videoRef = useRef(null);
  const isPriorityImage = !clone && (compact || index < 6);
  const shouldPrimePreview = !clone && !compact && index < 4;

  const preview = () => {
    const node = videoRef.current;
    if (!node) return;
    if (node.readyState < 2) {
      node.load();
    }
    node.currentTime = 0;
    node.play().catch(() => {});
  };

  const stop = () => {
    const node = videoRef.current;
    if (!node) return;
    node.pause();
    node.currentTime = 0;
  };

  return (
    <button
      className={`video-card${compact ? " is-compact" : ""}`}
      onClick={() => onOpen(video)}
      onPointerEnter={preview}
      onPointerLeave={stop}
      tabIndex={clone ? -1 : 0}
      aria-hidden={clone ? "true" : undefined}
      aria-label={`${video.title}，${video.category}，点击播放`}
      style={{ "--tone": video.tone }}
    >
      <img
        src={video.cover}
        alt={`${video.title} 封面`}
        loading={isPriorityImage ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={isPriorityImage ? "high" : "low"}
      />
      <video
        ref={videoRef}
        src={video.src}
        muted
        loop
        playsInline
        preload={shouldPrimePreview ? "metadata" : "none"}
        poster={video.cover}
      />
      <span className="video-index">{String(index + 1).padStart(2, "0")}</span>
      <span className="video-play">
        <Play size={16} fill="currentColor" />
      </span>
      <em>{video.category}</em>
    </button>
  );
}

function App() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeWork, setActiveWork] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [isNavFloating, setIsNavFloating] = useState(false);
  const [railProgress, setRailProgress] = useState(0);
  const [isRailManual, setIsRailManual] = useState(false);
  const [isRailHovered, setIsRailHovered] = useState(false);
  const [isRailVisible, setIsRailVisible] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const railElementRef = useRef(null);
  const railTrackRef = useRef(null);
  const railSliderRef = useRef(null);
  const railProgressRef = useRef(0);
  const isRailAutoScrollRef = useRef(false);
  const appRootRef = useRef(null);
  const heroVideo = videos.find((video) => video.id === "animation-1") ?? videos[0];
  const categoryVideos = activeCategory ? videos.filter((video) => video.group === activeCategory) : [];
  const activeCategoryIsVisual = activeCategory === "visual";

  const setRailPosition = (value) => {
    const nextValue = ((value % 100) + 100) % 100;
    const offset = `${nextValue / 2}%`;
    const isMobileRail =
      typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;

    railProgressRef.current = nextValue;
    railElementRef.current?.style.setProperty("--rail-offset", offset);

    if (railTrackRef.current && !isMobileRail) {
      railTrackRef.current.style.transform = `translate3d(-${offset}, 0, 0)`;
    }

    if (railElementRef.current && isMobileRail) {
      railTrackRef.current?.style.removeProperty("transform");
      const maxLoopScroll = Math.max(railElementRef.current.scrollWidth / 2, 1);
      isRailAutoScrollRef.current = true;
      railElementRef.current.scrollLeft = maxLoopScroll * (nextValue / 100);
      window.requestAnimationFrame(() => {
        isRailAutoScrollRef.current = false;
      });
    }

    if (railSliderRef.current) {
      railSliderRef.current.value = String(nextValue);
    }
  };

  const releaseRailControl = () => {
    setRailProgress(railProgressRef.current);
    setIsRailManual(false);
  };

  const updateRailProgress = (event) => {
    const nextValue = Number(event.target.value);
    setIsRailManual(true);
    setRailProgress(nextValue);
    setRailPosition(nextValue);
  };

  const syncRailFromScroll = () => {
    const rail = railElementRef.current;
    if (!rail) return;
    const maxLoopScroll = Math.max(rail.scrollWidth / 2, 1);
    const nextValue = ((rail.scrollLeft % maxLoopScroll) / maxLoopScroll) * 100;
    railProgressRef.current = nextValue;
    setRailProgress(nextValue);

    if (railSliderRef.current) {
      railSliderRef.current.value = String(nextValue);
    }
  };

  const canPauseRailOnHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    const updateNavState = () => {
      setIsNavFloating(window.scrollY > 8);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState);

    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    const node = railElementRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsRailVisible(entry.isIntersecting);
      },
      { rootMargin: "220px 0px" },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isRailManual || isRailHovered || !isRailVisible || !isDocumentVisible) {
      return undefined;
    }

    let frameId;
    let lastTime = performance.now();
    const isMobileRail = window.matchMedia("(max-width: 640px)").matches;
    const speed = 100 / (isMobileRail ? 64 : 96);

    const moveRail = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      setRailPosition(railProgressRef.current + delta * speed);
      frameId = window.requestAnimationFrame(moveRail);
    };

    frameId = window.requestAnimationFrame(moveRail);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isRailManual, isRailHovered, isRailVisible, isDocumentVisible]);

  useEffect(() => {
    const rail = railElementRef.current;
    if (!rail || !window.matchMedia("(max-width: 640px)").matches) {
      return undefined;
    }

    let scrollEndTimer;
    const handleScroll = () => {
      if (isRailAutoScrollRef.current) return;
      setIsRailManual(true);
      syncRailFromScroll();
      window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(releaseRailControl, 700);
    };

    rail.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(scrollEndTimer);
      rail.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isRailManual) {
      return undefined;
    }

    window.addEventListener("pointerup", releaseRailControl);
    window.addEventListener("pointercancel", releaseRailControl);

    return () => {
      window.removeEventListener("pointerup", releaseRailControl);
      window.removeEventListener("pointercancel", releaseRailControl);
    };
  }, [isRailManual]);

  useLayoutEffect(() => {
    const root = appRootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const smooth = "power4.out";
      const cinematic = "expo.out";
      const railCards = ".video-rail .video-rail-sequence:first-child .video-card";

      gsap.set(".hero-nav", { y: -36, opacity: 0 });
      gsap.set(".hero-video", { scale: 1.12, filter: "brightness(0.62) saturate(0.72)" });
      gsap.set(".hero .eyebrow", { yPercent: 130, opacity: 0 });
      gsap.set(".hero-title-char", {
        yPercent: 118,
        scaleY: 0.42,
        opacity: 0,
        transformOrigin: "50% 100%",
      });
      gsap.set(".hero-center p:not(.eyebrow)", { y: 30, opacity: 0, clipPath: "inset(0 0 100% 0)" });
      gsap.set(".hero-actions", { y: 28, opacity: 0 });
      gsap.set(".video-rail-wrap", { y: 72, opacity: 0, scale: 0.985 });
      gsap.set(railCards, { y: 42, opacity: 0, scale: 0.965 });

      const opening = gsap.timeline({ defaults: { ease: cinematic } });
      opening
        .to(".hero-video", {
          scale: 1,
          filter: "brightness(0.86) saturate(0.9)",
          duration: 2.2,
        })
        .to(".hero-nav", { y: 0, opacity: 1, duration: 1.05 }, 0.12)
        .to(".hero .eyebrow", { yPercent: 0, opacity: 1, duration: 1 }, 0.32)
        .to(
          ".hero-title-char",
          {
            yPercent: 0,
            scaleY: 1,
            opacity: 1,
            duration: 1.28,
            stagger: 0.055,
          },
          0.48,
        )
        .to(
          ".hero-center p:not(.eyebrow)",
          { y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1.05 },
          0.92,
        )
        .to(".hero-actions", { y: 0, opacity: 1, duration: 0.9 }, 1.08)
        .to(
          ".video-rail-wrap",
          { y: 0, opacity: 1, scale: 1, duration: 1.18 },
          1.24,
        )
        .to(
          railCards,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.95,
            stagger: { each: 0.035, from: "start" },
          },
          1.48,
        );

      gsap.utils.toArray(".section-heading").forEach((heading) => {
        const eyebrow = heading.querySelector(".eyebrow");
        const title = heading.querySelector("h2");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heading,
            start: "top 82%",
            once: true,
          },
        });

        if (eyebrow) {
          tl.from(eyebrow, {
            xPercent: -24,
            y: 96,
            scale: 1.55,
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
            duration: 1.15,
            ease: cinematic,
          });
        }

        if (title) {
          tl.from(
            title,
            {
              y: 70,
              scaleY: 0.78,
              opacity: 0,
              transformOrigin: "50% 100%",
              clipPath: "inset(0 0 100% 0)",
              duration: 1,
              ease: smooth,
            },
            "-=0.7",
          );
        }
      });

      gsap.utils.toArray(".group-heading").forEach((heading) => {
        gsap.from(heading.children, {
          scrollTrigger: {
            trigger: heading,
            start: "top 86%",
            once: true,
          },
          y: 54,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.9,
          stagger: 0.09,
          ease: smooth,
        });
      });

      gsap.utils.toArray(".category-grid, .visual-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(".category-glow, .visual-card");
        gsap.from(cards, {
          scrollTrigger: {
            trigger: grid,
            start: "top 80%",
            once: true,
          },
          y: 96,
          opacity: 0,
          scale: 0.94,
          clipPath: "inset(18% 0 0 0 round 16px)",
          duration: 1.15,
          stagger: 0.12,
          ease: smooth,
        });
      });

      gsap.utils.toArray(".visual-card img").forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -8, scale: 1.14 },
          {
            yPercent: 8,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest(".visual-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
            },
          },
        );
      });

      gsap.utils.toArray(".contact .eyebrow, .contact h2, .contact-links, .footer-note").forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: ".contact",
            start: "top 75%",
            once: true,
          },
          y: 84,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 1.05,
          delay: index * 0.1,
          ease: smooth,
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={appRootRef}>
      <section className="hero section-full" id="top">
        <video
          className="hero-video"
          src={heroVideo.src}
          poster={heroVideo.cover}
          muted
          autoPlay
          loop
          playsInline
        />
        <div className="hero-overlay" />

        <header className={`hero-nav${isNavFloating ? " is-floating" : ""}`} aria-label="主导航">
          <a className="brand" href="#top" aria-label="返回首页">
            CJL
          </a>
          <nav>
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollToSection(id)}>
                {label}
              </button>
            ))}
          </nav>
          <button className="nav-cta" onClick={() => scrollToSection("contact")}>
            <span>联系合作</span>
            <ArrowUpRight size={16} />
          </button>
        </header>

        <div className="hero-center">
          <p className="eyebrow">AI VISUAL / 3D MOTION / COMMERCIAL SHOWREEL</p>
          <h1 className="hero-title" aria-label="画面先开口">
            {"画面先开口".split("").map((char, index) => (
              <span className="hero-title-mask" aria-hidden="true" key={`${char}-${index}`}>
                <span className="hero-title-char">{char}</span>
              </span>
            ))}
          </h1>
          <p>先看作品，再了解项目能力。</p>
          <div className="hero-actions">
            <button className="primary-action" onClick={() => scrollToSection("categories")}>
              浏览全部视频
            </button>
            <button className="ghost-action" onClick={() => setActiveVideo(heroVideo)}>
              <Play size={15} fill="currentColor" />
              播放首支作品
            </button>
          </div>
        </div>

        <div id="showreel" className="video-rail-wrap">
          <div className="rail-heading">
            <div>
              <span>Selected Videos</span>
              <small>AIGC影像、商业广告与游戏买量素材的动态作品集合</small>
            </div>
            <strong className="rail-count">{videos.length} WORKS</strong>
          </div>
          <div
            ref={railElementRef}
            className={`video-rail${isRailManual ? " is-manual" : ""}`}
            aria-label="全部视频作品自动循环列表"
            style={{ "--rail-offset": `${railProgress / 2}%` }}
            onMouseEnter={() => {
              if (canPauseRailOnHover()) setIsRailHovered(true);
            }}
            onMouseLeave={() => {
              if (canPauseRailOnHover()) setIsRailHovered(false);
            }}
          >
            <div className="video-rail-track" ref={railTrackRef}>
              <div className="video-rail-sequence">
                {videos.map((video, index) => (
                  <VideoThumb key={video.id} video={video} index={index} onOpen={setActiveVideo} />
                ))}
              </div>
              <div className="video-rail-sequence" aria-hidden="true">
                {videos.map((video, index) => (
                  <VideoThumb
                    key={`${video.id}-clone`}
                    video={video}
                    index={index}
                    onOpen={setActiveVideo}
                    clone
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="rail-slider">
            <span>拖动浏览</span>
            <input
              ref={railSliderRef}
              type="range"
              min="0"
              max="100"
              defaultValue={railProgress}
              aria-label="拖动浏览全部视频作品"
              onPointerDown={() => setIsRailManual(true)}
              onPointerUp={releaseRailControl}
              onPointerCancel={releaseRailControl}
              onKeyDown={() => setIsRailManual(true)}
              onKeyUp={releaseRailControl}
              onBlur={releaseRailControl}
              onChange={updateRailProgress}
            />
          </div>
        </div>
      </section>

      <section id="categories" className="categories section-pad">
        <div className="section-inner">
          <div className="section-heading categories-heading">
            <p className="eyebrow">WORK CATEGORIES</p>
            <h2>作品分类与项目能力</h2>
          </div>
          <div className="group-heading">
            <span>01</span>
            <h3>广告作品分类</h3>
            <p>按能力方向快速进入视频作品，方便招聘方或甲方直接查看对应类型。</p>
          </div>
          <div className="category-grid">
            {Object.entries(categoryMeta).map(([key, category], index) => (
              <BorderGlow
                key={key}
                className="category-glow"
                edgeSensitivity={24}
                glowColor={category.glow}
                backgroundColor="#0b0e13"
                borderRadius={16}
                glowRadius={34}
                glowIntensity={0.82}
                coneSpread={21}
                fillOpacity={0.22}
                animated={index === 0}
                colors={[category.tone, "#c7ff43", "#7df6ff"]}
              >
                <button className="category-card" onClick={() => setActiveCategory(key)} style={{ "--tone": category.tone }}>
                  <span>{category.tag}</span>
                  <h3>{category.label}</h3>
                  <p>{category.desc}</p>
                  <strong>{key === "visual" ? visualCategoryWorks.length : videos.filter((video) => video.group === key).length} {key === "visual" ? "张作品" : "支视频"}</strong>
                  <small>点击查看内容</small>
                </button>
              </BorderGlow>
            ))}
          </div>
          <div className="group-heading group-heading-secondary">
            <span>02</span>
            <h3>项目能力入口</h3>
            <p>展示工作流搭建、AI项目落地、数字人推进和视觉资产设计等更深层能力。</p>
          </div>
          <div className="visual-grid">
            {visualWorks.map((work, index) => (
              <SpecularButton
                key={work.id}
                className={`visual-card visual-card-${work.id}`}
                radius={14}
                lineColor={index === 1 ? "#c7ff43" : "#7df6ff"}
                baseColor={index === 2 ? "rgba(255, 111, 97, 0.36)" : "rgba(255, 255, 255, 0.2)"}
                intensity={0.86}
                tint="rgba(255, 255, 255, 0.025)"
                onClick={() => setActiveWork(work)}
                aria-label={`查看${work.title}`}
              >
                <img src={work.image} alt={work.title} />
                <span>{work.tag}</span>
                <div className="visual-card-copy">
                  <h3>{work.title}</h3>
                  <p>{work.detail}</p>
                  <ul>
                    {work.points.slice(0, 3).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </SpecularButton>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="contact section-full">
        <div className="section-inner contact-inner">
          <p className="eyebrow">CONTACT</p>
          <h2>如果作品方向匹配，可以继续聊项目</h2>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail size={20} />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`}>
              <Phone size={20} />
              {profile.phone}
            </a>
            <a href="#top">
              <MousePointer2 size={20} />
              Back to top
            </a>
          </div>
          <p className="footer-note">
            {profile.name} / {profile.role}
          </p>
        </div>
      </footer>

      {activeVideo && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${activeVideo.title} 播放窗口`}>
          <button className="modal-backdrop" onClick={() => setActiveVideo(null)} aria-label="关闭播放窗口" />
          <div className="modal-panel">
            <button className="modal-close" onClick={() => setActiveVideo(null)} aria-label="关闭">
              <X size={22} />
            </button>
            <div className="modal-player">
              <video src={activeVideo.src} poster={activeVideo.cover} controls autoPlay playsInline />
            </div>
            <div className="modal-info">
              <span>{activeVideo.category}</span>
              <h3>{activeVideo.title}</h3>
              <p>{activeVideo.desc}</p>
            </div>
          </div>
        </div>
      )}

      {activeCategory && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${categoryMeta[activeCategory].label} 内容`}>
          <button className="modal-backdrop" onClick={() => setActiveCategory(null)} aria-label="关闭分类内容" />
          <div className="collection-panel">
            <button className="modal-close" onClick={() => setActiveCategory(null)} aria-label="关闭">
              <X size={22} />
            </button>
            <div className="collection-head">
              <span>{categoryMeta[activeCategory].tag}</span>
              <h3>{categoryMeta[activeCategory].label}</h3>
              <p>{categoryMeta[activeCategory].desc}</p>
            </div>
            {activeCategoryIsVisual ? (
              <div className="collection-grid image-collection-grid">
                {visualCategoryWorks.map((item) => (
                  <button className="image-work-card" key={item.image} onClick={() => setActiveImage(item)}>
                    <img src={item.image} alt={item.title} loading="eager" />
                    <span>{item.type}</span>
                    <strong>{item.title}</strong>
                  </button>
                ))}
              </div>
            ) : (
              <div className="collection-grid">
                {categoryVideos.map((video, index) => (
                  <VideoThumb
                    key={video.id}
                    video={video}
                    index={index}
                    onOpen={(item) => {
                      setActiveCategory(null);
                      setActiveVideo(item);
                    }}
                    compact
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeImage && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${activeImage.title} 图片预览`}>
          <button className="modal-backdrop" onClick={() => setActiveImage(null)} aria-label="关闭图片预览" />
          <div className="image-preview-panel">
            <button className="modal-close" onClick={() => setActiveImage(null)} aria-label="关闭">
              <X size={22} />
            </button>
            <img src={activeImage.image} alt={activeImage.title} />
            <div>
              <span>{activeImage.type}</span>
              <h3>{activeImage.title}</h3>
            </div>
          </div>
        </div>
      )}

      {activeWork && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${activeWork.title} 介绍`}>
          <button className="modal-backdrop" onClick={() => setActiveWork(null)} aria-label="关闭介绍" />
          {activeWork.id === "workflow" ? (
            <div className="case-panel workflow-panel">
              <button className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭">
                <X size={22} />
              </button>
              <div className="case-head">
                <span>AI WORKFLOW</span>
                <h3>AIGC工作流搭建</h3>
                <p>从图像生成、影片制片协同、提示词规范到交付复盘，展示我如何把AI能力整理成可复用、可协同、可规模化的生产体系。</p>
              </div>
              <div className="case-list">
                {workflowCases.map((item) => (
                  <article className={`case-card workflow-card${item.textMode ? " workflow-card-text" : ""}`} key={item.title}>
                    <div className="case-copy">
                      <span>{item.tag}</span>
                      <h4>{item.title}</h4>
                      <p>{item.overview}</p>
                      <strong>{item.role}</strong>
                      {item.evidence && (
                        <div className="workflow-evidence-copy">
                          <p>{item.evidenceTitle}</p>
                          <div>
                            {item.evidence.map((evidence) => (
                              <section key={evidence.label}>
                                <b>{evidence.label}</b>
                                <small>{evidence.text}</small>
                              </section>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="case-stats">
                        {item.stats.map((stat) => (
                          <em key={stat}>{stat}</em>
                        ))}
                      </div>
                    </div>
                    {item.images ? (
                      <div className="workflow-gallery">
                        {item.images.map((src) => (
                          <img key={src} src={src} alt={`${item.title} 展示图`} loading="eager" />
                        ))}
                      </div>
                    ) : item.textMode === "tags" ? (
                      <div className="workflow-system-card">
                        {item.blocks.map((block) => (
                          <section key={block.title}>
                            <h5>{block.title}</h5>
                            <div>
                              {block.items.map((label) => (
                                <span key={label}>{label}</span>
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    ) : (
                      <div className="workflow-steps" aria-label={`${item.title} 流程`}>
                        {item.steps.map((step, index) => (
                          <span key={step} data-index={String(index + 1).padStart(2, "0")}>
                            {step}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : activeWork.id === "cases" ? (
            <div className="case-panel">
              <button className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭">
                <X size={22} />
              </button>
              <div className="case-head">
                <span>PROJECT CASES</span>
                <h3>AI项目落地案例</h3>
                <p>重点展示我在AI项目中承担的落地推进、业务沟通、供应商管理、质量把控和交付验收能力。</p>
              </div>
              <div className="case-list">
                {projectCases.map((item) => (
                  <article className={`case-card${!item.image && !item.videos ? " is-full" : ""}`} key={item.title}>
                    <div className="case-copy">
                      <span>{item.tag}</span>
                      <h4>{item.title}</h4>
                      <p>{item.overview}</p>
                      <p>{item.goal}</p>
                      <strong>{item.role}</strong>
                      <div className="case-stats">
                        {item.stats.map((stat) => (
                          <em key={stat}>{stat}</em>
                        ))}
                      </div>
                    </div>
                    {item.image && <img src={item.image} alt={`${item.title} 项目设备`} loading="eager" />}
                    {item.videos && (
                      <div className="case-videos">
                        {item.videos.map((video, index) => (
                          <video
                            key={video.src}
                            src={video.src}
                            poster={video.poster}
                            controls
                            preload="metadata"
                            playsInline
                            aria-label={`AI内容生产平台展示视频 ${index + 1}`}
                          />
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : activeWork.id === "digital-human" ? (
            <div className="case-panel digital-human-panel">
              <button className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭">
                <X size={22} />
              </button>
              <div className="case-head digital-human-head">
                <span>DIGITAL HUMAN</span>
                <h3>数字人项目推进</h3>
                <p>
                  负责公司数字人相关内容的制作推进与资产沉淀，覆盖大会数字主持人、品牌传播数字人及全息数字人模块。从数字人形象选择、声音匹配、AI视频生成、动作训练到后期合成，推进数字人内容从单次交付走向可复用资产体系。
                </p>
                <div className="case-stats digital-human-tags">
                  {activeWork.points.map((point) => (
                    <em key={point}>{point}</em>
                  ))}
                </div>
              </div>
              <div className="case-list digital-human-list">
                {digitalHumanCases.map((item) => (
                  <article className="digital-human-card" key={item.title}>
                    <span>{item.tag}</span>
                    <h4>{item.title}</h4>
                    <p>{item.overview}</p>
                    <strong>{item.role}</strong>
                    <div className="case-stats">
                      {item.stats.map((stat) => (
                        <em key={stat}>{stat}</em>
                      ))}
                    </div>
                    {item.media && (
                      <div className="digital-human-media">
                        <p>{item.mediaTitle}</p>
                        <div className="digital-human-gallery">
                          {item.media.map((media) => (
                            <figure className={media.wide ? "is-wide" : ""} key={media.src}>
                              <img src={media.src} alt={`${item.title} - ${media.label}`} loading="eager" />
                              <figcaption>{media.label}</figcaption>
                            </figure>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="detail-panel">
              <button className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭">
                <X size={22} />
              </button>
              <img src={activeWork.image} alt={activeWork.title} />
              <div className="detail-copy">
                <span>{activeWork.tag}</span>
                <h3>{activeWork.title}</h3>
                <p>{activeWork.detail}</p>
                <ul>
                  {activeWork.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

export default App;
