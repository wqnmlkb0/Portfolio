import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Download, Mail, MousePointer2, Phone, Play, X } from "lucide-react";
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
    "波司登户外系列",
    "杨国福麻辣烫",
    "波司登",
    "美的",
    "美的",
    "极兔",
    "喜之郎果冻",
    "校服宣传片",
    "飒美特夏季校服",
    "极寒",
    "波司登·极寒（TVC）",
    "波司登·泡芙（TVC）",
    "短剧·润唇膏广告（工作流）",
    "短剧·牙刷广告（工作流）",
    "短剧·眼镜广告（工作流）",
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
      cover: id === "ai-4" ? "/portfolio/covers/ai4-outdoor.jpg" : `/portfolio/covers/${coverPrefix}${index}.${coverExt}`,
      desc: categoryMeta[group].desc,
      tone: categoryMeta[group].tone,
    };
  });
}

const videos = [
  ...buildVideos("animation", 17, "tvc", "Commercial Motion"),
  ...buildVideos("ai", videoTitleMap.ai.length, "social", "AIGC Social Film"),
  ...buildVideos("game", 9, "game", "Game Campaign"),
];

const featuredVideos = [
  "ai-14", "animation-1", "ai-10", "ai-15", "ai-4",
  "ai-8", "animation-8", "ai-18", "ai-17",
].map(id => videos.find(video => video.id === id));

function ResumeLink({ className }) {
  return <a className={className} href="/portfolio/常君龙_AI视觉内容专家.pdf" download="常君龙_AI视觉内容专家.pdf">
    <Download size={17} aria-hidden="true" />下载简历
  </a>;
}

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
      "通过两部短片，展示从剧本、选角、场景设定到分镜设计和成片审核的制作过程。",
    points: ["AI短剧制作实录", "分镜与成片对照", "创作 Skill 拆解"],
  },
  {
    id: "cases",
    title: "AI项目落地案例",
    image: "/portfolio/cases/wash-label-detector.png",
    tag: "PROJECT CASES",
    detail:
      "管理供应链 AI 质检项目，协调国内供应商为淘宝店铺制作商品短视频。",
    points: ["洗唛质检单批 1 分钟内", "4 条产线运行", "淘宝商品视频"],
  },
  {
    id: "digital-human",
    title: "数字人项目全流程管理与交付",
    image: "/portfolio/covers/cover-digital-human-site.png",
    tag: "DIGITAL HUMAN",
    detail:
      "全程负责大会数字主持人与全息数字人制作，建立可复用的形象、声音、背景和动作资产。",
    points: ["大会数字主持人", "全息数字人", "六组动作训练"],
  },
];

const inspections = ["内销洗唛检测", "外销洗唛检测", "绒朵检测", "标识检测"];
const poses = [
  ["waiting", "待机"], ["open-hands", "双手展开"], ["small-open-hands", "小幅展开"],
  ["right-emphasis", "右手强调"], ["right-invite", "右侧引导"], ["left-invite", "左侧引导"],
];

function Milestones({ steps }) {
  return <ol className="delivery-line">{steps.map(([title, copy], i) =>
    <li key={title}><b><i>0{i + 1}</i>{title}</b><span>{copy}</span></li>
  )}</ol>;
}

function ProjectShowcase({ work, close }) {
  const digital = work.id === "digital-human";
  const zoom = useRef(null);
  const [photo, setPhoto] = useState(null);
  function picture(src, label) {
    return <button key={src} className="project-photo" onClick={() => {
      setPhoto({src, label});
      zoom.current.showModal();
    }}>
      <img src={src} alt={label} loading="lazy" />
      <span>{label} <ArrowUpRight size={15}/></span>
    </button>;
  }
  return <div className="case-panel showcase" data-digital={digital}>
    <header>
      <div><span>{work.tag}</span><h3>{work.title}</h3></div>
      <button onClick={close} aria-label="关闭"><X size={22}/></button>
    </header>
    {digital ? <>
      <section>
        <span>01　/　大会数字主持人</span>
        <h4>全权负责数字主持人交付</h4>
        <p>从平台选型到大会播出，我搭建了数字主持人的制作流程，为雏鹰培训大会和店长培训大会交付主持视频。</p>
        <div className="event-pair">
          {picture("/portfolio/digital-human/conference-site-1.png", "雏鹰培训大会")}
          {picture("/portfolio/digital-human/conference-site-2.png", "店长培训大会")}
        </div>
        <Milestones steps={[
          ["平台选型","比较制作方式，确定生成平台"],
          ["形象与声音","为大会匹配主持人形象和音色"],
          ["视频交付","生成口播，合成舞台背景"],
          ["资产复用","建立形象库、声音库和背景库"],
        ]}/>
      </section>
      <section>
        <span>02　/　全息数字人</span>
        <h4>一套形象，六组可复用动作</h4>
        <p>我将讲解、强调和引导拆成单独的动作训练，再按展示脚本组合生成视频，完成全息画面的后期合成。</p>
        <div className="pose-strip">
          {poses.map(([key, label]) => picture("/portfolio/digital-human/pose-" + key + ".png", label))}
        </div>
        <details><summary>查看动作训练平台</summary>
          {picture("/portfolio/digital-human/training-platform.png", "数字人动作训练与素材管理")}
        </details>
      </section>
    </> : <>
      <section>
        <div className="inspection">
          <div>
            <span>01　/　供应链质检</span>
            <h4>服装洗唛质检，单批用时缩短至 1 分钟内</h4>
            <div className="project-numbers">
              <div><strong>30</strong> 分钟<small>原单批用时</small></div>
              <div><strong>1</strong> 分钟内<small>AI 单批用时</small></div>
              <div><strong>4</strong> 条<small>稳定运行产线</small></div>
            </div>
            <h5>我负责的质检项目</h5>
            <div className="scope-tags">{inspections.map(label => <b key={label}>{label}</b>)}</div>
          </div>
          {picture("/portfolio/cases/wash-label-detector.png","洗唛检测设备")}
        </div>
        <Milestones steps={[
          ["需求与验收标准","和质检团队梳理误检样本，明确验收口径"],
          ["供应商选型","比较识别方案，组织供应商测试"],
          ["进度与联调","跟进硬件生产、软件开发和三方联调"],
          ["交付验收","按约定标准验收，跟进产线运行"],
        ]}/>
      </section>
      <section className="commerce">
        <div>
          <span>02　/　AI 内容生成平台</span>
          <h4>为淘宝店铺制作商品短视频</h4>
          <p>我对接电商团队与国内 AI 视频供应商，负责从需求确认到成片交付的质量管理。</p>
          <ul><li>把商品卖点整理成制作要求</li><li>审看样片，反馈修改意见并复核成片</li><li>交付店铺视频，跟踪内容产出</li></ul>
        </div>
        <div className="store-reels">{[1,2,3].map(i =>
          <video key={i} aria-label={"淘宝商品短视频示例 " + i} controls playsInline preload="none"
            onPlay={e => e.currentTarget.parentElement.querySelectorAll("video").forEach(v => {
              if (v !== e.currentTarget) v.pause();
            })}
            poster={"/portfolio/cases/ecommerce-platform-" + i + ".jpg"}
            src={"/portfolio/cases/ecommerce-platform-" + i + ".mp4"}/>
        )}</div>
      </section>
    </>}
    <dialog ref={zoom} className="project-zoom" aria-label={photo?.label}
      onClick={e => { if (e.target === zoom.current) zoom.current.close(); }}>
      <button aria-label="关闭大图" onClick={() => zoom.current.close()}><X/></button>
      {photo && <img src={photo.src} alt={photo.label}/>}
    </dialog>
  </div>;
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function thumbnail(src, size = 480) {
  const name = src.split("/").pop().split(".")[0];
  return `/portfolio/preview/${name}-${size}.webp`;
}

function Cover({ src, alt, priority = false }) {
  return <img src={thumbnail(src)} alt={alt}
    srcSet={`${thumbnail(src)} 480w, ${thumbnail(src, 840)} 840w`}
    sizes="(max-width: 640px) 80vw, 420px"
    decoding="async" loading={priority ? "eager" : "lazy"} />;
}

function HeroBackdrop({ paused }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [mobile] = useState(() => matchMedia("(max-width: 700px)").matches);
  const base = mobile ? "/portfolio/preview/mobile" : "/portfolio/preview/desktop";
  useEffect(() => {
    if (navigator.connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const node = ref.current;
    if (!visible || paused) {
      node.pause();
      return;
    }
    const timer = setTimeout(() => {
      if (!node.hasAttribute("src")) node.src = base + ".mp4";
      node.play().catch(() => {});
    }, 450);
    return () => clearTimeout(timer);
  }, [visible, paused, base]);
  return <>
    <img className="hero-video" src={base + ".webp"} alt="" fetchPriority="high" />
    <video ref={ref} className="hero-video" muted loop playsInline aria-hidden="true"
      style={{opacity: ready ? 0.8 : 0, transition: "opacity 300ms"}}
      onPlaying={() => setReady(true)} />
  </>;
}

function VideoThumb({ video, index, onOpen, compact = false, clone = false }) {
  const timer = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  const preview = (event) => {
    if (event.pointerType !== "mouse" || navigator.connection?.saveData ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setTimeout(() => setPlaying(true), 320);
  };
  const stop = () => {
    clearTimeout(timer.current);
    setPlaying(false);
  };

  return (
    <button
      className={`video-card${compact ? " is-compact" : ""}`}
      onClick={() => { stop(); onOpen(video); }}
      onPointerEnter={preview}
      onPointerLeave={stop}
      tabIndex={clone ? -1 : 0}
      aria-hidden={clone ? "true" : undefined}
      aria-label={`${video.title}，${video.category}，点击播放`}
      style={{ "--tone": video.tone }}
    >
      <Cover src={video.cover} alt={video.title + " 封面"} priority={!clone && index < 3} />
      {playing && <video src={video.src} muted loop playsInline autoPlay
        poster={thumbnail(video.cover)} onError={stop} />}
      <span className="video-index">{String(index + 1).padStart(2, "0")}</span>
      <span className="video-play">
        <Play size={16} fill="currentColor" />
      </span>
      {!compact && <strong>{video.title.replace("（工作流）", "")}</strong>}
      <em>{video.category}</em>
    </button>
  );
}

const filmRoot = "/portfolio/workflow/film/";
const stages = [
  ["01", "剧本创作", "把对白、动作和停顿写进 45 秒时间轴。"],
  ["02", "人物选角", "对比四位角色的候选形象，确认主角搭配。"],
  ["03", "角色设定", "用多角度参考图固定五官、发型与服装。"],
  ["04", "场景设定", "从四个机位确认吧台、入口和人物动线。"],
  ["05", "分镜设计", "用 11 个关键画面安排视线与反应镜头。"],
  ["06", "生成前审核", "核对画外音、人物站位和酒杯的连续性。"],
  ["07", "镜头复审", "拆开道谢与回应，检查对话停顿和表情。"],
  ["11", "成片截帧", "检查双语字幕与表演节奏。"],
];
const innStages = [
  ["08", "人物选角", "比较两位角色的造型与表情。"],
  ["09", "客栈设定", "对比三种客栈空间与光线。"],
  ["10", "走位复审", "逐镜核对人物位置和动作衔接。"],
];

const shotPairs = [
  [1, "酒会搭讪", "0.5"],
  [4, "假扮情侣解围", "13"],
  [10, "默契回应", "39.5"],
];

const skillSteps = [
  ["创意统筹", "DIRECTING", "先定故事的转折，再分配镜头", "45 秒竖屏短剧，四位角色，一个酒会场景。", "把解围、道谢、邀约拆成三个节拍，最后用男主的反应收尾。", "全片 11 镜时间表", "05", "director", "创作流程导演"],
  ["剧本创作", "WRITING", "让同一句称呼有两层意思", "陌生人假扮情侣，替对方解围。", "先让 Ethan 用 honey 化解尴尬，再让 Emma 在结尾用同一个称呼接住玩笑。", "对白与动作执行稿", "01", "comedy", "喜剧剧本风格"],
  ["视觉风格", "ART DIRECTION", "让人物从暖色背景里显出来", "夜晚的波士顿私人酒会，轻松、亲密。", "用琥珀色灯光和胡桃木墙板定下色调，保留深色礼服的轮廓，让远处宾客虚化。", "成片色调参考", "11", "film-style", "影片风格"],
  ["人物选角", "CASTING", "把两位主角放在一起看", "四位角色的人物小传、年龄与造型方向。", "每个角色先看三位候选人，再对照两位主角的合照，判断气质和年龄感是否合拍。", "四组候选人与主角配对", "02"],
  ["角色设定", "CHARACTER", "换了角度，仍能认出同一个人", "确认的选角照片与服装描述。", "为每位演员整理正面、侧面、背面和面部特写。反打镜头沿用同一套发型和服装参考。", "四位角色的多视图", "03", "character", "角色设定"],
  ["场景设计", "LOCATION", "先把人物进出场的路线走通", "吧台、双开门、壁炉与后厅的位置关系。", "从整体空间、吧台近景、反向视角和入场通道检查动线，确定 Ethan 从哪里走到 Emma 身边。", "酒会空间的四个视角", "04", "scene", "场景设定"],
  ["分镜设计", "STORYBOARD", "让观众看清谁在替谁解围", "带时间码的剧本、角色参考与场景图。", "第 4 镜把三人放进同一画面，第 5 镜切到 Emma 的反应，让她从迟疑到会意的变化有时间发生。", "11 镜分镜表", "05", "storyboard", "分镜故事板"],
  ["生成复审", "REVIEW", "把一句道谢拆成两个反应镜头", "生成片段、原始分镜与对白时间点。", "在第 8 镜分别检查 Emma 道谢和 Ethan 回应时的口型、视线与停顿，再看下一镜的邀约能否自然接上。", "V1.3 局部复审", "07"],
];

function SkillExplorer({ open }) {
  const [index, select] = useState(0);
  const [rules, showRules] = useState(false);
  const section = useRef(null);
  const [name, tag, headline, input, action, result, id, rule, ruleName] = skillSteps[index];
  const title = rules ? ruleName + " · Skill 规则" : result;
  const file = rules ? "skill-" + rule : id;
  useEffect(() => {
    if (location.hash === "#skills") {
      const panel = section.current.closest(".workflow-panel");
      panel.scrollTop = section.current.offsetTop;
    }
  }, []);
  return <section className="skill-lab" ref={section} aria-label="创作 Skill 拆解">
    <span>CREATIVE SKILLS　 /　 JUST PRETEND</span>
    <h4>AI 短剧创作工作流</h4>
    <p>选择制作环节，查看创作判断、项目产出和对应的 Skill 规则。</p>
    <div className="skill-route">
      {skillSteps.map(([label], i) => (
        <button key={label} aria-pressed={index === i} onClick={() => { select(i); showRules(false); }}>
          <small>0{i+1}</small>{label}
        </button>
      ))}
    </div>
    <div className="skill-detail" aria-live="polite">
      <div>
        <span>0{index+1}　/　{tag}</span>
        <h5>{headline}</h5>
        <dl>
          <dt>输入</dt><dd>{input}</dd>
          <dt>执行</dt><dd>{action}</dd>
          <dt>输出</dt><dd>{result}</dd>
        </dl>
      </div>
      <div className="skill-evidence">
        <div>
          <button aria-pressed={!rules} onClick={() => showRules(false)}>项目产出</button>
          {rule && <button aria-pressed={rules} onClick={() => showRules(true)}>Skill 规则</button>}
        </div>
        <button className="skill-proof" onClick={() => open(file, title)}>
          <img key={file} src={filmImage(file)} loading="lazy" alt={title}/>
          <span>{title}<ArrowUpRight size={17}/></span>
        </button>
      </div>
    </div>
  </section>;
}

function filmImage(id) {
  return id.startsWith("skill-") ? "/portfolio/workflow/" + id + ".png" : filmRoot + id + ".jpg";
}

function FilmWorkflow() {
  const viewer = useRef(null);
  const [media, setMedia] = useState(null);
  function open(id, title) {
    setMedia({ id, title });
    viewer.current.showModal();
    viewer.current.scrollTop = 0;
  }
  function gallery(items) {
    return <div className="film-grid">{items.map(([id, title, caption]) => (
      <button key={id} onClick={() => open(id, title)}>
        <img loading="lazy" src={filmRoot + id + ".jpg"} alt="" />
        <b>{title}<ArrowUpRight size={16}/></b>
        <small>{caption}</small>
      </button>
    ))}</div>;
  }
  return <section className="film-story">
    <div className="film-heading">
      <div><span>AI 短剧制作实录　 /　 EP 01</span>
        <h4>Just Pretend</h4>
        <p>一场假扮情侣的解围戏。用 11 个镜头，拍出从尴尬到默契的 45 秒。</p>
      </div>
      <button onClick={() => open("video", "Just Pretend · EP01")}><Play size={15} fill="currentColor"/>播放双语成片</button>
    </div>
    <h5>分镜与成片对照</h5>
    <div className="shot-pairs">
      {shotPairs.map(([num, scene, time]) => (
        <section key={num}>
          <h6>第 {num} 镜 · {scene}</h6>
          <div>
            {["plan", "still"].map((kind) => {
              const label = kind === "plan" ? "分镜设计" : "成片第 " + time + " 秒";
              const file = kind + "-" + num;
              return <button key={kind} onClick={() => open(file, scene + " · " + label)}>
                <img src={filmRoot + file + ".jpg"} alt={scene} />
                {label}
              </button>;
            })}
          </div>
        </section>
      ))}
    </div>
    <h5>从剧本到成片 <small>点击图片查看细节</small></h5>
    {gallery(stages)}
    <details>
      <summary>一蚊难倒英雄汉　·　古装短片制作过程</summary>
      {gallery(innStages)}
    </details>
    <SkillExplorer open={open} />
    <dialog className="film-viewer" ref={viewer} onClose={() => setMedia(null)}
      aria-label={media?.title} onClick={e => { if (e.target === viewer.current) viewer.current.close(); }}>
      <header>{media?.title}<button onClick={() => viewer.current.close()} aria-label="关闭预览"><X/></button></header>
      {media?.id === "video" ? <video src={filmRoot + "ep01.mp4"} controls autoPlay playsInline /> :
        media && <div><img className={/^(plan|still)-/.test(media.id) ? "shot-large" : ""} key={media.id} src={filmImage(media.id)} alt={media.title}/></div>}
    </dialog>
  </section>;
}

function App() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeWork, setActiveWork] = useState(() => visualWorks.find(work => work.id === (location.hash === "#skills" ? "workflow" : location.hash.slice(1))) ?? null);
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
  const railStart = useRef(null);
  const isRailAutoScrollRef = useRef(false);
  const appRootRef = useRef(null);
  const modalOpen = Boolean(activeVideo || activeImage || activeCategory || activeWork);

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
    if (modalOpen || matchMedia("(prefers-reduced-motion: reduce)").matches || isRailManual || isRailHovered || !isRailVisible || !isDocumentVisible) {
      return undefined;
    }

    let frameId;
    let lastTime = performance.now();
    const isMobileRail = window.matchMedia("(max-width: 640px)").matches;
    const speed = 100 / (isMobileRail ? 64 : 96);

    const moveRail = (time) => {
      railStart.current ??= time;
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      if (time - railStart.current > 3000) {
        setRailPosition(railProgressRef.current + delta * speed);
      }
      frameId = window.requestAnimationFrame(moveRail);
    };

    frameId = window.requestAnimationFrame(moveRail);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [modalOpen, isRailManual, isRailHovered, isRailVisible, isDocumentVisible]);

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
      gsap.from(".hero-title-char", { yPercent: 4, duration: 0.48, stagger: 0.04, ease: smooth });
      gsap.from(".video-rail-wrap", { y: 18, duration: 0.7, ease: cinematic });
      if (window.matchMedia("(max-width: 760px)").matches) return;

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
        <HeroBackdrop paused={!isDocumentVisible || modalOpen} />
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
          <button aria-label="联系合作" className="nav-cta" onClick={() => scrollToSection("contact")}>
            <span>联系合作</span>
            <ArrowUpRight size={16} />
          </button>
        </header>

        <div className="hero-center">
          <p className="eyebrow"><b>{profile.name}</b> AI 视觉导演 · 3D 动态设计师</p>
          <h1 className="hero-title" aria-label="画面先开口">
            {"画面先开口".split("").map((char, index) => (
              <span className="hero-title-mask" aria-hidden="true" key={`${char}-${index}`}>
                <span className="hero-title-char">{char}</span>
              </span>
            ))}
          </h1>
          <p>从广告创意、分镜到成片，也负责企业 AI 项目的落地。</p>
          <div className="hero-actions">
            <button className="primary-action" onClick={() => scrollToSection("showreel")}>
              <Play size={15} fill="currentColor" />浏览精选作品
            </button>
            <button className="ghost-action" onClick={() => scrollToSection("projects")}>查看项目能力</button>
            <ResumeLink className="resume-link" />
          </div>
        </div>

        <div id="showreel" className="video-rail-wrap">
          <div className="rail-heading">
            <div>
              <span>精选作品　/　{featuredVideos.length} 支</span>
              <small>品牌广告 · 3D 动画 · AI 短剧</small>
            </div>
            <button className="see-all" onClick={() => scrollToSection("categories")}>全部 {videos.length} 支视频 <ArrowUpRight size={16}/></button>
          </div>
          <div
            ref={railElementRef}
            className={`video-rail${isRailManual ? " is-manual" : ""}`}
            aria-label="精选视频作品自动循环列表"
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
                {featuredVideos.map((video, index) => (
                  <VideoThumb key={video.id} video={video} index={index} onOpen={setActiveVideo} />
                ))}
              </div>
              <div className="video-rail-sequence" aria-hidden="true">
                {featuredVideos.map((video, index) => (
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
              aria-label="拖动浏览精选视频作品"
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

      <section className="outcomes section-inner" aria-label="项目成果">
        <button onClick={() => setActiveWork(visualWorks[1])}><strong>30<small> 倍</small></strong>洗唛质检效率<ArrowUpRight /></button>
        <button onClick={() => setActiveWork(visualWorks[1])}><strong>4<small> 条</small></strong>质检产线稳定运行<ArrowUpRight /></button>
        <button onClick={() => setActiveWork(visualWorks[0])}><strong>{skillSteps.length}<small> 个环节</small></strong>AI 短剧制作流程<ArrowUpRight /></button>
        <button onClick={() => scrollToSection("categories")}><strong>{videos.length}<small> 支</small></strong>视频作品<ArrowUpRight /></button>
      </section>

      <section id="categories" className="categories section-pad">
        <div className="section-inner">
          <div className="section-heading categories-heading">
            <p className="eyebrow">WORK CATEGORIES</p>
            <h2>作品分类与项目能力</h2>
          </div>
          <div className="group-heading">
            <span>01</span>
            <h3>全部作品</h3>
            <p>按类别浏览视频与平面作品。</p>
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
          <div id="projects" className="group-heading group-heading-secondary">
            <span>02</span>
            <h3>项目能力</h3>
            <p>从短剧制作到供应链质检，查看我的职责、制作过程与交付成果。</p>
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
                <Cover src={work.image} alt={work.title} />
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
          <h2>聊聊你的项目</h2>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail size={20} />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`}>
              <Phone size={20} />
              {profile.phone}
            </a>
            <ResumeLink />
            <a href="#top">
              <MousePointer2 size={20} />
              回到顶部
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
              <video src={activeVideo.src} poster={thumbnail(activeVideo.cover, 840)} controls autoPlay playsInline />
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
                    <Cover src={item.image} alt={item.title} />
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
              </div>
              <FilmWorkflow />
            </div>
          ) : (
            <ProjectShowcase work={activeWork} close={() => setActiveWork(null)} />
          )}
        </div>
      )}
    </main>
  );
}

export default App;
