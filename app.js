// ORacle v2 app logic — semantic scoring, facets, modal, Shumway AI, compare.

const DIFF_LABEL = {intro:"Introductory",inter:"Intermediate",adv:"Advanced",expert:"Expert"};
const DIFF_RANK = {intro:1,inter:2,adv:3,expert:4};
const DIFF_CLASS = {intro:"diff-intro",inter:"diff-inter",adv:"diff-adv",expert:"diff-expert"};

const state = {
  query:"",
  sort:"default",
  facets:{difficulty:new Set(),anatomy:new Set(),technique:new Set(),surgeon:new Set()},
  compare:new Set()
};

// ---------- Tokenization & scoring ----------
function tokenize(s){return (s||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(t=>t.length>1)}

function scoreVideo(v,query){
  if(!query) return 0;
  const qtoks = tokenize(query);
  if(!qtoks.length) return 0;
  let score = 0;
  const titleToks = tokenize(v.title);
  const tagToks = v.tags.flatMap(t=>tokenize(t));
  const anatToks = v.anatomy.flatMap(t=>tokenize(t));
  const techToks = v.technique.flatMap(t=>tokenize(t));
  const transToks = tokenize(v.transcript);
  const summToks = tokenize(v.summary);
  const chapToks = v.chapters.flatMap(c=>tokenize(c.title+" "+c.detail));
  // Exact phrase bonus
  const fullQ = query.toLowerCase();
  if((v.title+" "+v.summary+" "+v.transcript).toLowerCase().includes(fullQ)) score += 50;
  for(const qt of qtoks){
    if(titleToks.includes(qt)) score += 20;
    if(tagToks.includes(qt)) score += 15;
    if(anatToks.includes(qt)) score += 12;
    if(techToks.includes(qt)) score += 12;
    if(chapToks.includes(qt)) score += 10;
    if(summToks.includes(qt)) score += 6;
    if(transToks.includes(qt)) score += 4;
    // partial / stem match in title (e.g. "neochord" matches "neochords")
    if(!titleToks.includes(qt) && titleToks.some(t=>t.includes(qt)||qt.includes(t))) score += 8;
  }
  return score;
}

function filterVideos(){
  let list = VIDEOS.map(v=>({v,score:scoreVideo(v,state.query)}));
  if(state.query){list = list.filter(x=>x.score>0)}
  // Facet filters
  const f = state.facets;
  if(f.difficulty.size) list = list.filter(x=>f.difficulty.has(x.v.difficulty));
  if(f.anatomy.size) list = list.filter(x=>x.v.anatomy.some(a=>f.anatomy.has(a)));
  if(f.technique.size) list = list.filter(x=>x.v.technique.some(t=>f.technique.has(t)));
  if(f.surgeon.size) list = list.filter(x=>f.surgeon.has(x.v.surgeon));
  // Sort
  const s = state.query ? "relevance" : state.sort;
  if(s==="relevance") list.sort((a,b)=>b.score-a.score);
  else if(s==="difficulty") list.sort((a,b)=>DIFF_RANK[a.v.difficulty]-DIFF_RANK[b.v.difficulty]);
  else if(s==="duration") list.sort((a,b)=>a.v.durationSec-b.v.durationSec);
  else if(s==="date") list.sort((a,b)=>new Date(b.v.date)-new Date(a.v.date));
  return list;
}

// ---------- Rendering ----------
function renderGrid(){
  const list = filterVideos();
  const grid = document.getElementById("grid");
  const count = document.getElementById("resultcount");
  count.textContent = state.query
    ? `${list.length} match${list.length===1?"":"es"} for "${state.query}"`
    : `${list.length} video${list.length===1?"":"s"} — all`;
  document.getElementById("searchmeta").textContent = state.query ? `${list.length} match${list.length===1?"":"es"}` : "";
  if(!list.length){
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--ink3)">No videos matched. Try simpler terms — "neochord", "P2", "Cox Maze", "redo".</div>`;
    return;
  }
  grid.innerHTML = list.map(({v,score})=>{
    const inCompare = state.compare.has(v.id);
    return `<div class="card" data-id="${v.id}">
      <div class="thumb">
        <button class="compare-btn ${inCompare?'active':''}" data-compare="${v.id}">${inCompare?'✓ COMPARE':'+ COMPARE'}</button>
        <div class="play"><svg width="22" height="22" viewBox="0 0 24 24" fill="white"><polygon points="8,5 20,12 8,19"/></svg></div>
        <span class="duration">${v.duration}</span>
      </div>
      <div class="cardbody">
        <div class="cardmeta">
          <span class="diff ${DIFF_CLASS[v.difficulty]}">${DIFF_LABEL[v.difficulty]}</span>
          <span style="font-size:11px;color:var(--ink3)">${v.date}</span>
        </div>
        <div class="cardtitle">${v.title}</div>
        <div class="cardauth">${v.surgeon}</div>
        <div class="tags">${v.anatomy.slice(0,3).map(a=>`<span class="tag">${a}</span>`).join("")}</div>
        ${state.query && score ? `<div class="match">Match score: ${score}</div>` : ""}
        <a href="${v.ctsnetUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="margin-top:10px;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#f87171;letter-spacing:0.5px;text-decoration:none;padding:6px 10px;background:rgba(206,48,44,0.12);border:1px solid rgba(206,48,44,0.35);border-radius:6px;width:fit-content">VIEW ON CTSNET ↗</a>
      </div>
    </div>`;
  }).join("");
}

function renderFacets(){
  const counts = {difficulty:{},anatomy:{},technique:{},surgeon:{}};
  for(const v of VIDEOS){
    counts.difficulty[v.difficulty] = (counts.difficulty[v.difficulty]||0)+1;
    for(const a of v.anatomy) counts.anatomy[a] = (counts.anatomy[a]||0)+1;
    for(const t of v.technique) counts.technique[t] = (counts.technique[t]||0)+1;
    counts.surgeon[v.surgeon] = (counts.surgeon[v.surgeon]||0)+1;
  }
  const facetHTML = (group,obj,labeler=x=>x)=>Object.entries(obj).sort((a,b)=>b[1]-a[1]).map(([k,c])=>{
    const active = state.facets[group].has(k);
    return `<div class="facet ${active?'active':''}" data-facet="${group}" data-val="${k}"><span>${labeler(k)}</span><span class="count">${c}</span></div>`;
  }).join("");
  document.getElementById("diff-facets").innerHTML = facetHTML("difficulty",counts.difficulty,k=>DIFF_LABEL[k]);
  document.getElementById("anat-facets").innerHTML = facetHTML("anatomy",counts.anatomy);
  document.getElementById("tech-facets").innerHTML = facetHTML("technique",counts.technique);
  document.getElementById("surg-facets").innerHTML = facetHTML("surgeon",counts.surgeon);
}

// ---------- Modal ----------
let currentVideo = null;

function openVideo(id,jumpChapter){
  const v = VIDEOS.find(x=>x.id===id);
  if(!v) return;
  currentVideo = v;
  document.getElementById("m-title").textContent = v.title;
  document.getElementById("m-meta").textContent = `${v.surgeon} · ${v.duration} · ${DIFF_LABEL[v.difficulty]} · ${v.date}`;
  // Rebuild modal body if compare mode replaced it
  if(!document.getElementById("m-fallback")){
    document.querySelector(".modalbody").innerHTML = `
      <div class="player" id="m-player">
        <div id="m-fallback" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px;background:linear-gradient(135deg,#0C2452,#060F1E)">
          <div style="font-size:11px;font-weight:800;letter-spacing:3px;color:var(--red);margin-bottom:14px">CTSNET ATLAS · GAUDIANI SERIES</div>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="#CE302C" style="margin-bottom:16px"><polygon points="8,5 20,12 8,19"/></svg>
          <div style="font-size:16px;font-weight:800;color:var(--ink);margin-bottom:8px;max-width:480px" id="m-fallback-title"></div>
          <div style="font-size:13px;color:var(--ink3);margin-bottom:22px;line-height:1.5;max-width:520px">CTSNet hosts the canonical Gaudiani video on their platform. Click below to watch the full operative video. Use the chapters on the right to navigate the procedure timeline.</div>
          <a id="m-watch" target="_blank" rel="noopener" style="background:#CE302C;color:white;font-weight:800;font-size:13px;letter-spacing:1px;padding:12px 24px;border-radius:10px;text-decoration:none;display:inline-flex;align-items:center;gap:8px">▶ WATCH ON CTSNET.ORG →</a>
          <div style="margin-top:18px;font-size:11px;color:rgba(165,211,233,0.55);max-width:480px">CTSNet partnership demo · Khalpey AI Lab adds the semantic search, chapter index, and Shumway AI tutor on top of CTSNet's video infrastructure.</div>
        </div>
        <div id="m-overlay" style="position:absolute;left:12px;bottom:12px;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);border-left:3px solid var(--red);padding:8px 12px;border-radius:6px;font-size:12px;color:white;max-width:70%;pointer-events:none;opacity:0;transition:opacity 0.2s;z-index:3">
          <div id="m-current-chap" style="font-weight:700"></div>
          <div id="m-current-detail" style="font-size:11px;color:var(--ink2);margin-top:2px"></div>
        </div>
        <div style="position:absolute;top:10px;left:10px;background:rgba(206,48,44,0.92);color:white;font-size:9px;font-weight:800;letter-spacing:1.5px;padding:3px 8px;border-radius:4px;z-index:3">CTSNET ATLAS</div>
      </div>
      <div class="chapters">
        <h4>CHAPTERS · CLICK TO OPEN ON CTSNET</h4>
        <div id="m-chapters"></div>
        <a href="${v.ctsnetUrl}" target="_blank" rel="noopener" style="display:block;margin-top:14px;padding:10px 12px;background:rgba(206,48,44,0.15);border:1px solid rgba(206,48,44,0.4);color:#f87171;font-weight:700;font-size:12px;text-align:center;border-radius:8px;text-decoration:none;letter-spacing:1px">VIEW FULL VIDEO ON CTSNET.ORG →</a>
      </div>`;
  }
  // Update fallback panel + watch link
  document.getElementById("m-fallback-title").textContent = v.title;
  document.getElementById("m-watch").href = v.ctsnetUrl;
  // Render chapters (each clickable → opens CTSNet URL; chapter timestamp shown for reference)
  document.getElementById("m-chapters").innerHTML = v.chapters.map(c=>`
    <div class="chap" data-sec="${c.sec}" data-ts="${c.t}" data-title="${c.title.replace(/"/g,'&quot;')}" data-detail="${c.detail.replace(/"/g,'&quot;')}" data-ctsnet="${v.ctsnetUrl}">
      <span class="ts">${c.t}</span>
      <div><div class="ct">${c.title} <span style="font-size:10px;color:var(--red);font-weight:800;margin-left:4px">↗</span></div><div class="cd">${c.detail}</div></div>
    </div>`).join("");
  // Update "view full video" link if it exists
  const viewBtn = document.querySelector(".chapters a[href*='ctsnet']");
  if(viewBtn) viewBtn.href = v.ctsnetUrl;

  // Highlight initial chapter
  const initial = jumpChapter ? v.chapters.find(c=>c.t===jumpChapter) : v.chapters[0];
  if(initial){
    document.querySelectorAll(".chap").forEach(el=>el.classList.toggle("active", el.dataset.ts === initial.t));
    const ov = document.getElementById("m-overlay");
    document.getElementById("m-current-chap").textContent = `▶ ${initial.t} — ${initial.title}`;
    document.getElementById("m-current-detail").textContent = initial.detail;
    if(ov) ov.style.opacity = "1";
  }
  document.getElementById("modal").classList.add("show");
}
function closeModal(){document.getElementById("modal").classList.remove("show")}

// ---------- Shumway AI ----------
function shumwayAnswer(question){
  const qLower = question.toLowerCase();
  // Score every KB entry by trigger match count
  let best = null, bestScore = 0;
  for(const entry of SHUMWAY_KB){
    let s = 0;
    for(const trig of entry.triggers){
      if(qLower.includes(trig)) s += trig.length;
    }
    if(s > bestScore){bestScore = s; best = entry}
  }
  return best ? {answer:best.answer,cite:best.cite,extraCites:best.extraCites||[],matched:true}
              : {answer:"I don't have that specifically covered in the current Gaudiani Atlas set (8 videos, mitral valve only). Try asking about: P2 prolapse, neochord sizing, Cox Maze, calcified annulus, SAM, redo repair, bileaflet, myectomy, or anomalous coronary. With the full 50-video CTSNet pilot, I will cover the entire cardiac atlas.",cite:null,extraCites:[],matched:false};
}

function vancouverCite(videoId,chapter){
  const v = VIDEOS.find(x=>x.id===videoId);
  return `${v.surgeon}. ${v.title}. CTSNet Atlas of Cardiac Surgery (Gaudiani Series); ${v.date}. Available at: CTSNet.org. Timestamp ${chapter}.`;
}

function renderShumwayMessage(question,result){
  const chat = document.getElementById("chat");
  const userMsg = document.createElement("div");
  userMsg.className = "msg user";
  userMsg.textContent = question;
  chat.appendChild(userMsg);

  const aiMsg = document.createElement("div");
  aiMsg.className = "msg ai";
  let citeHTML = "";
  if(result.cite){
    const v = VIDEOS.find(x=>x.id===result.cite.videoId);
    const extras = result.extraCites.map(ec=>{
      const ev = VIDEOS.find(x=>x.id===ec.videoId);
      return `<div style="margin-top:6px"><strong>Also:</strong> <a href="${ev.ctsnetUrl}" target="_blank" rel="noopener" data-jump="${ec.videoId}" data-chap="${ec.chapter}">${ev.title.split("—")[0].trim()} @ ${ec.chapter} ↗</a> — ${ec.chapterTitle}</div>`;
    }).join("");
    const citeText = vancouverCite(result.cite.videoId,result.cite.chapter);
    citeHTML = `
      <div class="cite">
        <strong>📺 Source:</strong> <a href="${v.ctsnetUrl}" target="_blank" rel="noopener" data-jump="${result.cite.videoId}" data-chap="${result.cite.chapter}">${v.title} @ ${result.cite.chapter} ↗</a> — ${result.cite.chapterTitle}
        ${extras}
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
          <a href="${v.ctsnetUrl}" target="_blank" rel="noopener" style="font-size:10px;font-weight:800;letter-spacing:1px;color:#f87171;background:rgba(206,48,44,0.15);border:1px solid rgba(206,48,44,0.4);padding:5px 10px;border-radius:5px;text-decoration:none">▶ WATCH ON CTSNET</a>
          <span class="copy-cite" data-cite="${citeText.replace(/"/g,'&quot;')}">📋 COPY VANCOUVER CITATION</span>
        </div>
      </div>`;
  }
  aiMsg.innerHTML = `<div class="who">SHUMWAY AI · v2</div><div>${result.answer}</div>${citeHTML}`;
  chat.appendChild(aiMsg);
  chat.scrollTop = chat.scrollHeight;
}

// ---------- Learning Path ----------
function renderPath(){
  const groups = [
    {key:"intro",label:"FOUNDATION",desc:"Master the anatomy and vocabulary before anything else."},
    {key:"inter",label:"INTERMEDIATE",desc:"Standard chordal repair techniques and minimally invasive access."},
    {key:"adv",label:"ADVANCED",desc:"Complex prolapse patterns and respect-not-resect philosophy."},
    {key:"expert",label:"EXPERT",desc:"Combined procedures, calcified annulus, redo, and rare anatomy."}
  ];
  const path = document.getElementById("path");
  path.innerHTML = groups.map(g=>{
    const vids = VIDEOS.filter(v=>v.difficulty===g.key);
    return `<div style="margin-bottom:32px">
      <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:6px">
        <h3 style="font-size:14px;font-weight:800;letter-spacing:2px;color:var(--red)">${g.label}</h3>
        <span style="font-size:12px;color:var(--ink3)">${vids.length} video${vids.length===1?"":"s"}</span>
      </div>
      <p style="color:var(--ink3);font-size:13px;margin-bottom:14px">${g.desc}</p>
      <div class="grid">${vids.map(v=>`
        <div class="card" data-id="${v.id}">
          <div class="thumb">
            <div class="play"><svg width="22" height="22" viewBox="0 0 24 24" fill="white"><polygon points="8,5 20,12 8,19"/></svg></div>
            <span class="duration">${v.duration}</span>
          </div>
          <div class="cardbody">
            <div class="cardmeta"><span class="diff ${DIFF_CLASS[v.difficulty]}">${DIFF_LABEL[v.difficulty]}</span><span style="font-size:11px;color:var(--ink3)">${v.date}</span></div>
            <div class="cardtitle">${v.title}</div>
            <div class="cardauth">${v.surgeon}</div>
          </div>
        </div>`).join("")}</div>
    </div>`;
  }).join("");
}

// ---------- Compare ----------
function refreshCompareBar(){
  const bar = document.getElementById("comparebar");
  const n = state.compare.size;
  if(n===0){bar.classList.remove("show");return}
  bar.classList.add("show");
  document.getElementById("compare-pill").textContent = `${n} selected${n===2?" — ready to compare":" — pick "+(2-n)+" more"}`;
  document.getElementById("compare-go").style.opacity = n===2 ? "1" : "0.4";
}

function openCompare(){
  if(state.compare.size!==2) return;
  const [a,b] = [...state.compare].map(id=>VIDEOS.find(v=>v.id===id));
  const modal = document.getElementById("modal");
  document.getElementById("m-title").textContent = `Compare: ${a.title.split("—")[0].trim()} vs ${b.title.split("—")[0].trim()}`;
  document.getElementById("m-meta").textContent = `Side-by-side technique comparison`;
  document.querySelector(".modalbody").innerHTML = `
    ${[a,b].map(v=>`
      <div style="border-right:1px solid var(--line);padding:18px;overflow-y:auto;max-height:70vh">
        <div style="background:#000;aspect-ratio:16/9;border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:14px;color:var(--ink3);font-size:12px">▶ ${v.title.split("—")[0].trim()} (${v.duration})</div>
        <div style="font-size:13px;font-weight:700;margin-bottom:6px">${v.title}</div>
        <div style="font-size:11px;color:var(--ink3);margin-bottom:10px">${v.surgeon} · ${DIFF_LABEL[v.difficulty]}</div>
        <div style="font-size:12px;color:var(--ink2);margin-bottom:14px;line-height:1.5">${v.summary}</div>
        <div style="font-size:10px;font-weight:800;letter-spacing:2px;color:var(--ink2);margin-bottom:6px">CHAPTERS</div>
        ${v.chapters.map(c=>`<div style="font-size:12px;padding:6px 0;border-bottom:1px solid rgba(11,103,190,0.1)"><span style="color:var(--red);font-family:monospace;font-weight:700">${c.t}</span> &nbsp; ${c.title}</div>`).join("")}
      </div>`).join("")}
  `;
  modal.classList.add("show");
}

// ---------- Event wiring ----------
function init(){
  renderFacets();
  renderGrid();
  renderPath();

  // Search
  const search = document.getElementById("search");
  search.addEventListener("input",e=>{state.query = e.target.value.trim(); renderGrid()});

  // Chips (atlas)
  document.querySelectorAll("#tab-atlas .chip").forEach(c=>{
    c.addEventListener("click",()=>{state.query = c.dataset.q; search.value = c.dataset.q; renderGrid()});
  });

  // Sort
  document.getElementById("sort").addEventListener("change",e=>{state.sort = e.target.value; renderGrid()});

  // Facets
  document.querySelector(".side").addEventListener("click",e=>{
    const f = e.target.closest(".facet");
    if(!f) return;
    const {facet,val} = f.dataset;
    const set = state.facets[facet];
    set.has(val) ? set.delete(val) : set.add(val);
    renderFacets();
    renderGrid();
  });
  document.getElementById("clear-filters").addEventListener("click",()=>{
    for(const k of Object.keys(state.facets)) state.facets[k].clear();
    state.query = ""; search.value = "";
    renderFacets(); renderGrid();
  });

  // Cards & compare
  document.body.addEventListener("click",e=>{
    const cmp = e.target.closest("[data-compare]");
    if(cmp){
      e.stopPropagation();
      const id = cmp.dataset.compare;
      if(state.compare.has(id)) state.compare.delete(id);
      else if(state.compare.size<2) state.compare.add(id);
      renderGrid(); renderPath(); refreshCompareBar();
      return;
    }
    const card = e.target.closest(".card[data-id]");
    if(card){openVideo(card.dataset.id); return}
    const chap = e.target.closest(".chap");
    if(chap){
      document.querySelectorAll(".chap").forEach(c=>c.classList.remove("active"));
      chap.classList.add("active");
      const cc = document.getElementById("m-current-chap");
      const cd = document.getElementById("m-current-detail");
      if(cc) cc.textContent = `▶ ${chap.dataset.ts} — ${chap.dataset.title}`;
      if(cd) cd.textContent = chap.dataset.detail || "";
      const ov = document.getElementById("m-overlay");
      if(ov) ov.style.opacity = "1";
      // Open CTSNet article in new tab
      if(chap.dataset.ctsnet){
        window.open(chap.dataset.ctsnet, "_blank", "noopener");
      }
      return;
    }
    const jump = e.target.closest("[data-jump]");
    if(jump){openVideo(jump.dataset.jump,jump.dataset.chap); return}
    const cc = e.target.closest("[data-cite]");
    if(cc){
      navigator.clipboard.writeText(cc.dataset.cite);
      cc.textContent = "✓ COPIED TO CLIPBOARD";
      setTimeout(()=>{cc.textContent = "📋 COPY VANCOUVER CITATION"},2000);
      return;
    }
  });

  document.getElementById("m-close").addEventListener("click",closeModal);
  document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

  // Tabs
  document.querySelectorAll(".tab").forEach(t=>{
    t.addEventListener("click",()=>{
      document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
      t.classList.add("active");
      document.querySelectorAll(".tabpane").forEach(p=>p.classList.add("hidden"));
      document.getElementById("tab-"+t.dataset.tab).classList.remove("hidden");
    });
  });

  // Shumway
  const shumInput = document.getElementById("shumway-input");
  function askShumway(q){
    if(!q.trim()) return;
    const result = shumwayAnswer(q);
    renderShumwayMessage(q,result);
    shumInput.value = "";
  }
  shumInput.addEventListener("keydown",e=>{if(e.key==="Enter")askShumway(shumInput.value)});
  document.querySelectorAll("#tab-shumway .chip").forEach(c=>{
    c.addEventListener("click",()=>askShumway(c.dataset.shum));
  });

  // Compare bar
  document.getElementById("compare-go").addEventListener("click",openCompare);
  document.getElementById("compare-clear").addEventListener("click",()=>{
    state.compare.clear(); renderGrid(); renderPath(); refreshCompareBar();
  });
}

init();
