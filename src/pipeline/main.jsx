import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BarChart3, Bot, BrainCircuit, Check, CheckCircle2, ChevronDown, CircleDollarSign, Clipboard,
  Clock3, Download, Eye, FileCheck2, Film, Filter, LayoutDashboard, MoreHorizontal,
  PackageCheck, Plus, RotateCcw, Search, Send, Settings, ShieldCheck, Sparkles,
  UploadCloud, X, XCircle,
} from "lucide-react";
import "./pipeline.css";
import "./pipeline-agent.css";
import "./pipeline-isolation.css";

const STORAGE_KEY = "flowstock-red-gold-production-v7";

const seedAssets = [
  {
    id: "FS-20260802-002", title: "赤金光带粒子庆典舞台大屏循环背景", category: "舞台背景",
    status: "ready", score: 88, duration: "7.75s", format: "2208×936 · 高品质", cost: 0, loop: true,
    keywords: ["赤金", "金色光带", "金色粒子", "红色背景", "庆典舞台", "舞台背景", "大屏背景", "LED大屏", "年会", "颁奖典礼", "发布会", "晚会", "开场背景", "循环视频", "无缝循环", "动态背景"], ai: true,
    description: "深红与金色光带构成对称舞台空间，金色粒子缓慢下落，中央留有标题与节目包装安全区。适用于年会、颁奖典礼、发布会、晚会及LED大屏包装。",
    image: "/pipeline/FS-20260802-002/red-gold-stage-base-v3-approved.png", video: "/pipeline/FS-20260802-002/kling3-red-gold-stage-v3-loop.mp4", updated: "上传资料已准备", risk: "低",
    imagePrompt: "深红色超宽庆典舞台，左右连续金色光带向中心汇聚，中等密度粒子分组分布，中央保持干净留白，亮度受控。",
    videoPrompt: "固定镜头，只让现有光带缓慢均匀脉动、现有金色光点轻柔下落；不新增粒子，不改变构图，不产生文字或标志。",
    audit: { verdict: "通过，已进入上传准备", reason: "Codex 图像预审86分、成片审核88分。标题、简介和16个检索关键词已完成相关性与版权风险检查；提交光厂前仍需要你的最终确认。" },
    checks: { technical: true, aiQuality: true, rights: true, commercial: true },
  },
  {
    id: "ECOM-0802-002", title: "香槟金产品展示台柔光流动背景", category: "电商展示",
    status: "review", score: 84, duration: "8s", format: "智能比例 · 高品质", cost: 4.2, loop: true,
    keywords: ["展示台", "香槟金", "电商", "产品背景", "柔光"], ai: true,
    video: null, updated: "演示数据", risk: "低",
    imagePrompt: "香槟金弧形展示台，柔和棚拍光，产品区域稳定，无文字无品牌，奢华电商质感。",
    videoPrompt: "柔光从左向右缓慢扫过，展示台保持完全稳定，背景光晕轻微呼吸，避免镜头旋转。",
    audit: { verdict: "补充后通过", reason: "技术质量合格，但商业用途描述不够具体；建议明确适用品类并增加产品安全区。" },
    checks: { technical: true, aiQuality: true, rights: true, commercial: false },
  },
  {
    id: "LIVE-0802-003", title: "紫蓝霓虹竖屏直播间动态包装背景", category: "直播包装",
    status: "fix", score: 68, duration: "10s", format: "智能比例 · 高品质", cost: 5.8, loop: true,
    keywords: ["直播", "竖屏", "霓虹", "动态背景"], ai: true,
    video: null, updated: "演示数据", risk: "中",
    imagePrompt: "紫蓝霓虹直播间背景，中央人物区域干净，两侧光带对称，无文字无人物。",
    videoPrompt: "两侧光带缓慢向上流动，中央区域不发生形变，竖屏构图，避免闪烁与高频明暗变化。",
    audit: { verdict: "退回修复", reason: "检测到局部亮度突变，可能影响字幕和人物叠加；需要降低闪烁频率后重新生成。" },
    checks: { technical: false, aiQuality: true, rights: true, commercial: true },
  },
  {
    id: "PART-0801-004", title: "金色粒子上升庆典无缝循环背景", category: "粒子背景",
    status: "ready", score: 95, duration: "10s", format: "智能比例 · 高品质", cost: 3.1, loop: true,
    keywords: ["金色粒子", "庆典", "年会", "循环", "背景"], ai: true,
    video: null, updated: "演示数据", risk: "低",
    imagePrompt: "黑金空间中细腻金色粒子，中央与下三分之一保持干净，年会庆典氛围。",
    videoPrompt: "粒子持续匀速上升，景深轻微变化，画面边缘干净，首尾粒子分布一致，实现无缝循环。",
    audit: { verdict: "建议通过", reason: "循环结构稳定、用途明确、无第三方元素，标题和关键词与画面一致。" },
    checks: { technical: true, aiQuality: true, rights: true, commercial: true },
  },
  {
    id: "TECH-0801-005", title: "银蓝磁流线条企业宣传片背景", category: "商业科技",
    status: "submitted", score: 89, duration: "8s", format: "智能比例 · 高品质", cost: 3.9, loop: true,
    keywords: ["银蓝", "磁流", "企业", "宣传片", "科技背景"], ai: true,
    video: null, updated: "演示数据", risk: "低",
    imagePrompt: "银蓝磁流线条形成空间峡谷，中心偏右留白，企业科技视觉，无文字无标志。",
    videoPrompt: "磁流线条从左向右稳定运动，镜头极慢推进，保持空间纵深，避免线条突然断裂。",
    audit: { verdict: "建议通过", reason: "技术和合规检查均通过，适合企业宣传片与发布会背景。" },
    checks: { technical: true, aiQuality: true, rights: true, commercial: true },
  },
];

const statusMeta = {
  waiting: { label: "等待 LibTV 算力", tone: "violet" },
  review: { label: "待人工审核", tone: "amber" },
  fix: { label: "需要修复", tone: "red" },
  ready: { label: "待上传", tone: "blue" },
  submitted: { label: "已提交", tone: "green" },
  rejected: { label: "已淘汰", tone: "slate" },
};

const nav = [
  [LayoutDashboard, "生产总览"], [Film, "素材队列"], [FileCheck2, "Codex 审核", "2"],
  [UploadCloud, "上传准备", "1"], [BarChart3, "经营数据"],
];

function loadAssets() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return seedAssets;
    return saved.map((item) => ({ ...seedAssets.find((seed) => seed.id === item.id), ...item }));
  }
  catch { return seedAssets; }
}

function App() {
  const [assets, setAssets] = useState(loadAssets);
  const [selectedId, setSelectedId] = useState(seedAssets[0].id);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const selected = assets.find((item) => item.id === selectedId) || assets[0];

  const save = (next) => { setAssets(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  const updateSelected = (patch) => save(assets.map((a) => a.id === selected.id ? { ...a, ...patch, updated: "刚刚" } : a));
  const filtered = useMemo(() => assets.filter((a) =>
    (filter === "all" || a.status === filter) && `${a.title}${a.id}${a.category}`.toLowerCase().includes(query.toLowerCase())
  ), [assets, filter, query]);

  const counts = { review: assets.filter(a => a.status === "review").length, ready: assets.filter(a => a.status === "ready").length };
  const toast = (text) => { setNotice(text); window.setTimeout(() => setNotice(""), 2600); };
  const copyUpload = async () => {
    const text = `标题：${selected.title}\n分类：${selected.category}\n简介：${selected.description || ""}\n关键词：${selected.keywords.join("、")}\nAI生成内容：是\n素材编号：${selected.id}`;
    await navigator.clipboard.writeText(text); toast("上传资料已复制，可粘贴到光厂表单");
  };
  const exportData = () => {
    const blob = new Blob([JSON.stringify(assets, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const link = document.createElement("a");
    link.href = url; link.download = `flowstock-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(url);
    toast("流水线数据已导出");
  };

  return <div className="pipeline-shell">
    <a className="skip-link" href="#main-content">跳到主要内容</a>
    <aside className="sidebar">
      <div className="brand"><span><Sparkles size={18}/></span><div><b>FlowStock</b><small>素材流水线</small></div></div>
      <nav aria-label="主导航">
        {nav.map(([Icon, label, badge], i) => <button className={i === 1 ? "active" : ""} key={label}><Icon size={19}/><span>{label}</span>{badge && <em>{badge}</em>}</button>)}
      </nav>
      <div className="sidebar-foot"><button><Settings size={19}/><span>系统设置</span></button><div className="operator"><div><Bot size={17}/></div><span><b>Codex</b><small>策划 · 生成 · 审核</small></span><MoreHorizontal size={18}/></div></div>
    </aside>

    <main id="main-content">
      <header className="topbar">
        <div><p>2026年8月2日 · 星期日</p><h1>素材生产控制台</h1></div>
        <div className="top-actions"><div className="safe"><ShieldCheck size={17}/><span>Codex 审核已开启</span></div><button className="secondary" onClick={exportData}><Download size={18}/>导出数据</button><button className="primary" onClick={() => toast("请在 Codex 对话中说：开始一批新选题")}><Plus size={19}/>让 Codex 选题</button></div>
      </header>

      <section className="agent-flow" aria-label="自动生产链路">
        <div><BrainCircuit/><span><b>选题与提示词</b><small>Codex</small></span></div><i>→</i>
        <div><Sparkles/><span><b>首帧生图</b><small>Codex Image2</small></span></div><i>→</i>
        <div><Film/><span><b>单图生视频</b><small>LibTV · Kling 3.0 · 高品质</small></span></div><i>→</i>
        <div><FileCheck2/><span><b>找循环点并审核</b><small>Codex 裁剪与接缝检测</small></span></div>
      </section>

      <section className="kpis" aria-label="今日生产数据">
        <article><div className="kpi-icon violet"><Sparkles/></div><span>今日生成</span><strong>12</strong><small><b>+20%</b> 较昨日</small></article>
        <article><div className="kpi-icon amber"><Clock3/></div><span>待人工审核</span><strong>{counts.review}</strong><small>预计需要 6 分钟</small></article>
        <article><div className="kpi-icon blue"><PackageCheck/></div><span>待上传</span><strong>{counts.ready}</strong><small>资料已准备完整</small></article>
        <article><div className="kpi-icon green"><CircleDollarSign/></div><span>本月净收入</span><strong>¥ 328</strong><small><b>+12.4%</b> 月环比</small></article>
      </section>

      <section className="workspace">
        <div className="queue-panel">
          <div className="panel-title"><div><h2>素材队列</h2><p>从生成到上传的全部进度</p></div><button aria-label="更多队列操作"><MoreHorizontal/></button></div>
          <div className="toolbar">
            <label className="search"><Search size={18}/><span className="sr-only">搜索素材</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索标题或编号"/></label>
            <div className="filter"><Filter size={17}/><select value={filter} onChange={e => setFilter(e.target.value)} aria-label="按状态筛选"><option value="all">全部状态</option>{Object.entries(statusMeta).map(([key, item]) => <option value={key} key={key}>{item.label}</option>)}</select><ChevronDown size={15}/></div>
          </div>
          <div className="asset-list">
            {filtered.map(asset => <button key={asset.id} className={`asset-row ${selected?.id === asset.id ? "selected" : ""}`} onClick={() => setSelectedId(asset.id)}>
              <div className="thumb">{asset.video ? <video src={asset.video} muted preload="metadata"/> : asset.image ? <img src={asset.image} alt=""/> : <div className="media-placeholder"><Sparkles size={18}/><small>待生成</small></div>}<span><Film size={14}/>{asset.duration}</span></div>
              <div className="asset-copy"><div><span className={`status ${statusMeta[asset.status].tone}`}><i/>{statusMeta[asset.status].label}</span>{asset.loop && <span className="loop-badge">无缝循环</span>}<small>{asset.id}</small></div><h3>{asset.title}</h3><p>{asset.category} · {asset.format} · 成本 ¥{asset.cost.toFixed(2)}</p></div>
              <div className="score"><strong>{asset.score}</strong><span>质检分</span></div>
            </button>)}
            {!filtered.length && <div className="empty"><Search/><h3>没有匹配的素材</h3><p>调整搜索词或状态筛选后重试。</p></div>}
          </div>
        </div>

        {selected && <aside className="review-panel" aria-label="素材审核详情">
          <div className="review-head"><div><span>当前审核</span><h2>{selected.id}</h2></div><button aria-label="关闭详情" onClick={() => setSelectedId("")}><X/></button></div>
          <div className="preview">{selected.video ? <video key={selected.id} src={selected.video} controls muted/> : selected.image ? <img className="generated-base" src={selected.image} alt={`${selected.title}的 Image2 基础图`}/> : <div className="preview-placeholder"><Sparkles size={28}/><b>尚未生成真实素材</b><small>这里将显示本流水线通过 Image2 与 LibTV 新生成的视频</small></div>}<span className="ai-badge"><Sparkles size={14}/>{selected.video ? "可灵3.0成片" : selected.image ? "Image2基础图 · 视频排队中" : "流水线演示记录"}</span></div>
          <div className="review-body">
            <div className="review-summary"><div><span className={`status ${statusMeta[selected.status].tone}`}><i/>{statusMeta[selected.status].label}</span><span className={`risk ${selected.risk === "低" ? "low" : "mid"}`}>风险 {selected.risk}</span></div><h2>{selected.title}</h2></div>
            <section className="prompt-card"><span>IMAGE2 基础图提示词</span><p>{selected.imagePrompt}</p><span>LIBTV · KLING 3.0 单图视频提示词</span><p>{selected.videoPrompt}</p><small>循环策略：高品质单图生视频，不指定尾帧；Codex 自动寻找相似帧、裁剪循环段并检查接缝。固定关闭4K和音频。</small></section>
            <section className="codex-audit"><div><Bot size={17}/><b>Codex 审核结论：{selected.audit?.verdict}</b></div><p>{selected.audit?.reason}</p></section>
            <div className="metadata"><div><span>规格</span><b>{selected.format} · {selected.duration}</b></div><div><span>生成成本</span><b>¥ {selected.cost.toFixed(2)}</b></div><div><span>综合质检</span><b>{selected.score} / 100</b></div></div>
            <section className="checks"><div className="section-label"><h3>Codex 检查项</h3><span>{Object.values(selected.checks).filter(Boolean).length}/4 已通过</span></div>
              {[['technical','技术质量','无黑边、花屏、抖动或首尾跳帧'],['aiQuality','AI 画面质量','结构、透视、光影和运动连续'],['rights','权利与合规','无品牌、人物、IP，AI 标识正确'],['commercial','商业价值','用途明确，标题与画面准确']].map(([key,title,desc]) => <label className="check-row" key={key}><input type="checkbox" checked={selected.checks[key]} onChange={e => updateSelected({ checks: { ...selected.checks, [key]: e.target.checked } })}/><span className="checkmark"><Check size={15}/></span><span><b>{title}</b><small>{desc}</small></span></label>)}
            </section>
            <section className="keywords"><div className="section-label"><h3>上传关键词</h3><button onClick={copyUpload}><Clipboard size={15}/>复制资料</button></div><div>{selected.keywords.map(k => <span key={k}>{k}</span>)}</div></section>
            {selected.description && <section className="codex-audit"><div><FileCheck2 size={17}/><b>光厂素材简介</b></div><p>{selected.description}</p></section>}
          </div>
          <div className="review-actions">
            <button className="reject" onClick={() => { updateSelected({status:"rejected"}); toast("素材已淘汰，可在筛选中恢复") }}><XCircle size={19}/>淘汰</button>
            <button className="fix" onClick={() => { updateSelected({status:"fix"}); toast("已退回修复队列") }}><RotateCcw size={19}/>退回修复</button>
            <button className="approve" disabled={!Object.values(selected.checks).every(Boolean)} onClick={() => { updateSelected({status:"ready"}); toast("审核通过，已进入上传准备") }}><CheckCircle2 size={19}/>审核通过</button>
          </div>
        </aside>}
      </section>
      <section className="upload-strip"><div><span><Send size={19}/></span><div><h3>{counts.ready} 个素材已准备上传</h3><p>Codex 完成审核和资料整理；光厂版权承诺与最终提交仍保留你的确认。</p></div></div><button onClick={() => { const ready = assets.find(a => a.status === "ready"); if (ready) { setSelectedId(ready.id); toast("已定位到待上传素材") } }}><Eye size={18}/>检查上传资料</button></section>
    </main>
    {notice && <div className="toast" role="status"><Check size={18}/>{notice}</div>}
  </div>;
}

createRoot(document.getElementById("pipeline-root")).render(<React.StrictMode><App/></React.StrictMode>);
