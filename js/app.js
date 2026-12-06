(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],G=window.GUIDES,K="aiguide-progress",KS="aiguide-steps";
let st={done:{},mark:{}},steps={};try{const x=JSON.parse(localStorage.getItem(K));if(x&&x.done)st={done:x.done,mark:x.mark||{}}}catch(e){}try{steps=JSON.parse(localStorage.getItem(KS))||{}}catch(e){}
let f={q:"",tool:"All",status:"All"},view="guides",dir="fwd",pushed=false,pending=null;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}},saveSteps=()=>{try{localStorage.setItem(KS,JSON.stringify(steps))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=m=>{const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200)};
const P={search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4V3z"/>',activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
share:'<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v14"/>',check:'<path d="M5 12l5 5L20 7"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',chevl:'<path d="M15 5l-7 7 7 7"/>',chevr:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
hermes:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',claude:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',lovable:'<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>',n8n:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12h4l4-5.5M11.5 12l4 5.5"/>',fullstack:'<path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',dark:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',contrast:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6z" fill="currentColor"/>'};
const svg=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
$$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",svg(e.dataset.ic,+e.dataset.s||18)));
const tools=["All","Hermes","Claude","Lovable","n8n","Full-Stack"],stat=["All","Completed","Bookmarked","Remaining"],modes=["system","light","dark","contrast"];
const slug=a=>a.toLowerCase().replace(/[^a-z0-9]/g,""),TM={Hermes:{i:"hermes",d:"Persistent-memory agent"},Claude:{i:"claude",d:"Claude Code & Agent SDK"},Lovable:{i:"lovable",d:"AI app & UI builder"},n8n:{i:"n8n",d:"Visual workflow automation"},"Full-Stack":{i:"fullstack",d:"Connect it all & ship"}};
const LBL={system:"Auto",light:"Light",dark:"Dark",contrast:"High Contrast"},SHORT={system:"Auto",light:"Light",dark:"Dark",contrast:"Contrast"},TICON={system:"auto",light:"light",dark:"dark",contrast:"contrast"};
const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function vt(fn,d){if(d)document.documentElement.dataset.dir=d;if(document.startViewTransition&&!reduce()){try{document.startViewTransition(fn);return}catch(e){}}fn()}
const top=()=>scrollTo({top:0,behavior:"instant"}),centerChip=()=>{const r=$("#tools"),c=r.querySelector("[aria-pressed=true]");if(c)r.scrollLeft=c.offsetLeft-r.clientWidth/2+c.offsetWidth/2};
const go=(fn,d)=>vt(()=>{fn();render();centerChip()},d||"fwd");
function chips(el,arr,key){const sl=el.scrollLeft;el.innerHTML=arr.map(a=>`<button aria-pressed="${f[key]===a}" data-v="${a}" ${key=="tool"&&a!="All"?`class="t-${slug(a)}"`:""}>${key=="tool"&&a!="All"?svg(TM[a].i,16):""}<span>${a}</span></button>`).join("");el.scrollLeft=sl;el.onclick=e=>{const b=e.target.closest("[data-v]");if(b)go(()=>{f[key]=b.dataset.v})}}
function list(){const q=f.q.toLowerCase();return G.filter(g=>(f.tool=="All"||g.tool==f.tool)&&(f.status=="All"||(f.status=="Completed"?st.done[g.id]:f.status=="Bookmarked"?st.mark[g.id]:!st.done[g.id]))&&(!q||JSON.stringify(g).toLowerCase().includes(q)))}
function card(g){const d=st.done[g.id],m=st.mark[g.id],di={Beginner:"◔",Intermediate:"◑",Advanced:"●"}[g.difficulty],s=slug(g.tool);
return`<div class="cw t-${s}"><button class="card" data-c="${g.code}"><span class="label tb">${svg(TM[g.tool].i,14)}${g.code} · ${g.tool}</span><span class="body"><span class="ttl">${esc(g.title)}</span><span class="out">${esc(g.outcome)}</span><span class="badges"><span class="badge b-diff">${di} ${g.difficulty}</span><span class="badge">${g.estimatedTime}</span><span class="badge b-cat">${esc(g.category)}</span><span class="badge b-pre">${g.prerequisites.length} prereq</span>${d?'<span class="badge">✓ Done</span>':""}${m?'<span class="badge">★ Saved</span>':""}</span></span></button></div>`}
const C=2*Math.PI*30;
function rings(){const el=$("#per");if(el.children.length!==5)el.innerHTML=tools.slice(1).map(t=>`<div class="ring-item t-${slug(t)}"><svg class="ring" viewBox="0 0 72 72" width="72" height="72" role="img"><circle class="rt" cx="36" cy="36" r="30"/><circle class="rf" cx="36" cy="36" r="30" stroke="var(--tc)" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}" transform="rotate(-90 36 36)"/><text class="rtx" x="36" y="41">0%</text></svg><small class="rl"></small></div>`).join("");
tools.slice(1).forEach((t,i)=>{const r=G.filter(g=>g.tool==t),n=r.filter(g=>st.done[g.id]).length,p=Math.round(n/r.length*100),it=el.children[i];it.querySelector(".ring").setAttribute("aria-label",`${t}: ${n} of ${r.length} complete`);it.querySelector(".rtx").textContent=p+"%";it.querySelector(".rl").innerHTML=`<span class="tb">${svg(TM[t].i,14)}${t}</span><br>${n}/${r.length}`;const rf=it.querySelector(".rf");requestAnimationFrame(()=>rf.style.strokeDashoffset=(C*(1-p/100)).toFixed(2))})}
function render(){$("#main").dataset.view=view;chips($("#tools"),tools,"tool");chips($("#stat"),stat,"status");const l=list();
$("#grid").innerHTML=l.length?l.map(card).join(""):`<div class="empty"><h3>No guides match</h3><p>Try another word or clear the filters.</p></div>`;$("#count").textContent=`${l.length} of ${G.length}`;
const n=Object.keys(st.done).length,sv=Object.keys(st.mark).length,p=Math.round(n/G.length*100),nx=G.find(g=>!st.done[g.id]),first=n==0;
["pct","m-pct"].forEach(i=>$("#"+i).textContent=p+"%");["meter","m-meter"].forEach(i=>$("#"+i).style.width=p+"%");$$(".meter").forEach(e=>e.setAttribute("aria-valuenow",p));
$("#cnt").textContent=`${n} of ${G.length} guides complete`;$("#m-cnt").textContent=`${n} of ${G.length}`;$("#t-done").textContent=n;$("#t-saved").textContent=sv;$("#t-left").textContent=G.length-n;rings();
$("#trk").innerHTML=tools.slice(1).map(t=>{const r=G.filter(g=>g.tool==t),k=r.filter(g=>st.done[g.id]).length;return`<button class="trk t-${slug(t)}" data-tr="${t}">${svg(TM[t].i,24)}<span class="tt"><b>${t}</b><small>${k}/${r.length} done · ${TM[t].d}</small></span>${svg("chevr",20)}</button>`}).join("");
const code=nx?nx.code:"AG-001";$("#m-cta").dataset.c=code;$("#resume").dataset.c=code;
$("#m-cta").textContent=nx?(first?`Start ${nx.code} · ~${nx.estimatedTime}`:`Continue ${nx.code} · ~${nx.estimatedTime}`):"All complete · review any";
$("#resume").innerHTML=`<span class="cta-t"><span class="eyebrow">${nx?"CONTINUE":"ALL COMPLETE"} · ${code}</span><span class="ctitle">${esc(nx?nx.title:"Review any guide")}</span></span>${svg("chevr",20)}`;
$$("nav.bottom button").forEach(b=>{const t=b.dataset.tab;b.setAttribute("aria-pressed",String(t=="saved"?view=="guides"&&f.status=="Bookmarked":t=="guides"?view=="guides"&&f.status!="Bookmarked":t=="tracks"?view=="tracks":view=="progress"))})}
$("#trk").onclick=e=>{const b=e.target.closest("[data-tr]");if(b)go(()=>{view="guides";f.tool=b.dataset.tr;f.status="All";top()})};
const open1=e=>{dir="fwd";pushed=true;location.hash="guide-"+e.currentTarget.dataset.c};
$("#grid").onclick=e=>{const c=e.target.closest("[data-c]");if(c){dir="fwd";pushed=true;location.hash="guide-"+c.dataset.c}};$("#resume").onclick=open1;$("#m-cta").onclick=open1;
$("#q").oninput=e=>{f.q=e.target.value;render()};
/* drawer */
const dlg=$("#dlg");
function lang(s){if(/^\s*[\[{]/.test(s))return"JSON";if(/^\s*(create|alter|select|insert)\b/i.test(s))return"SQL";if(/^\s*(const|let|import|await|return|export default|\/\/)/m.test(s)&&!/^\s*(export [A-Z_]+=)/m.test(s))return"JS";
if(/^\s*(\$|curl|docker|git|npm|hermes|claude|export|mkdir|cat|ollama|pip|node|sudo|uv|tar|touch|ls|echo|wsl|iex|ssh|modal|python|journalctl|cd|touch|for)\b/m.test(s))return"BASH";if(/^\s*[\w.-]+:(\s|$)/m.test(s)&&!/^(System|Plan|Goal|Attack|Model|Base URL)/.test(s))return"YAML";return"TEXT"}
function syncActions(g){const d=!!st.done[g.id],m=!!st.mark[g.id];$("#dn").setAttribute("aria-pressed",d);$("#dn").innerHTML=svg("check")+`<span>${d?"Completed":"Complete"}</span>`;$("#bk").setAttribute("aria-pressed",m);$("#bk").innerHTML=svg("bookmark")+`<span>${m?"Saved":"Bookmark"}</span>`}
function showGuide(g){const i=G.indexOf(g),sd=steps[g.code]||[];
dlg.innerHTML=`<div class="sheet"><div class="grip" aria-hidden="true"><i></i></div><div class="stop"><span class="label tb t-${slug(g.tool)}">${svg(TM[g.tool].i,14)}${g.code} · ${g.tool}</span><span class="nv"><button id="pv" aria-label="Previous guide" ${i?"":"disabled"}>${svg("chevl")}</button><button id="nx" aria-label="Next guide" ${i<G.length-1?"":"disabled"}>${svg("chevr")}</button><button id="cl" aria-label="Close">${svg("x")}</button></span></div>
<div class="sbody"><h2>${esc(g.title)}</h2><p>${esc(g.outcome)}</p><p class="badges"><span class="badge">${g.difficulty}</span><span class="badge">${g.estimatedTime}</span><span class="badge">${esc(g.category)}</span></p><p><b>Prerequisites:</b> ${g.prerequisites.map(esc).join(", ")}</p>
<h3 class="stepsh">Steps <small class="sp" id="sp"></small></h3><ol class="steps">${g.steps.map((s,k)=>`<li><label><input type="checkbox" data-k="${k}" ${sd[k]?"checked":""}><span>${esc(s)}</span></label></li>`).join("")}</ol>
<div class="code"><div class="chead"><span class="lang">${lang(g.snippet)}</span><button id="cp" class="cpy" aria-label="Copy snippet">${svg("copy",16)}<span>Copy</span></button></div><pre><code>${esc(g.snippet)}</code></pre></div><p><b>Pro tip:</b> ${esc(g.proTip)}</p></div>
<div class="sact"><button id="dn" class="primary"></button><button id="bk"></button><button id="sh">${svg("share")}<span>Share</span></button></div></div>`;
syncActions(g);const cnt=()=>$("#sp").textContent=`${$$(".steps input:checked").length}/${g.steps.length}`;cnt();
$$(".steps input").forEach(c=>c.onchange=()=>{steps[g.code]=$$(".steps input").map(x=>x.checked);saveSteps();cnt()});
$("#cp").onclick=()=>navigator.clipboard.writeText(g.snippet).then(()=>{const b=$("#cp");b.classList.add("ok");b.innerHTML=svg("check",16)+"<span>Copied ✓</span>";setTimeout(()=>{if(b.isConnected){b.classList.remove("ok");b.innerHTML=svg("copy",16)+"<span>Copy</span>"}},1600)},()=>toast("Copy failed"));
$("#sh").onclick=async()=>{const url=location.href.split("#")[0]+"#guide-"+g.code;try{if(navigator.share){await navigator.share({title:`${g.code} · ${g.title}`,text:g.outcome,url});return}}catch(e){if(e&&e.name=="AbortError")return}try{await navigator.clipboard.writeText(url);toast("Link copied")}catch(e){toast(url)}};
$("#dn").onclick=()=>{st.done[g.id]?delete st.done[g.id]:st.done[g.id]=1;save();render();syncActions(g)};$("#bk").onclick=()=>{st.mark[g.id]?delete st.mark[g.id]:st.mark[g.id]=1;save();render();syncActions(g)};
$("#pv").onclick=()=>{dir="back";location.replace("#guide-"+G[i-1].code)};$("#nx").onclick=()=>{dir="fwd";location.replace("#guide-"+G[i+1].code)};$("#cl").onclick=closeGuide}
function closeGuide(){if(dlg.open)vt(()=>dlg.close(),"back")}
function route(){const m=location.hash.match(/^#guide-(AG-\d+)/),g=m&&G.find(x=>x.code==m[1]);
if(!g){closeGuide();const t=location.hash.match(/^#tool-(.+)/);if(t)go(()=>{view="guides";f.tool=decodeURIComponent(t[1]);f.status="All";top()});return}
const d=dir;dir="fwd";vt(()=>{showGuide(g);if(!dlg.open)dlg.showModal()},d)}
dlg.oncancel=e=>{e.preventDefault();closeGuide()};dlg.onclick=e=>{if(e.target===dlg)closeGuide()};
dlg.onclose=()=>{if(location.hash.startsWith("#guide")){pushed?history.back():history.replaceState(null,"",location.pathname+location.search);pushed=false}};
addEventListener("hashchange",route);
let drag=null;dlg.addEventListener("pointerdown",e=>{if(!e.target.closest(".grip"))return;drag={y:e.clientY,t:performance.now(),dy:0};dlg.setPointerCapture(e.pointerId);dlg.style.transition="none"});
dlg.addEventListener("pointermove",e=>{if(!drag)return;drag.dy=Math.max(0,e.clientY-drag.y);dlg.style.transform=`translateY(${drag.dy}px)`});
const endDrag=()=>{if(!drag)return;const dy=drag.dy,v=dy/Math.max(1,performance.now()-drag.t);drag=null,q=reduce()?0:1;dlg.style.transition=q?"transform .3s cubic-bezier(.22,1,.36,1)":"none";
if(dy>110||(v>.6&&dy>40)){dlg.style.transform="translateY(100%)";setTimeout(()=>{dlg.close();dlg.style.cssText=""},q?280:0)}else{dlg.style.transform="";setTimeout(()=>dlg.style.cssText="",q?320:0)}};
var q;dlg.addEventListener("pointerup",endDrag);dlg.addEventListener("pointercancel",endDrag);
/* theme */
let th=localStorage.getItem("aiguide-theme")||"system";
function applyTheme(){const d=th=="dark"||(th=="system"&&matchMedia("(prefers-color-scheme:dark)").matches);document.documentElement.dataset.theme=th=="contrast"?"contrast":d?"dark":"light";$("meta[name=theme-color]").content=th=="contrast"?"#000000":d?"#0b0e20":"#0a1464";const b=$("#theme");b.innerHTML=`${svg(TICON[th])}<span class="long">${LBL[th]}</span><span class="short">${SHORT[th]}</span>`;b.setAttribute("aria-label",`Theme: ${LBL[th]}. Activate to change.`)}
const setTheme=m=>{th=m;localStorage.setItem("aiguide-theme",m);applyTheme()};
$("#theme").onclick=()=>setTheme(modes[(modes.indexOf(th)+1)%modes.length]);matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>th=="system"&&applyTheme());applyTheme();
/* nav */
$$("nav.bottom button").forEach((b,i)=>b.onclick=()=>{const cur=$$("nav.bottom button").findIndex(x=>x.getAttribute("aria-pressed")=="true"),d=i>=cur?"fwd":"back",t=b.dataset.tab;
go(()=>{if(t=="guides"){view="guides";f.tool="All";f.status="All"}else if(t=="saved"){view="guides";f.status="Bookmarked"}else view=t;top()},d)});
/* command palette */
const cmd=$("#cmd"),ci=$("#cmd-in"),cl=$("#cmd-list");let items=[],ai=0;
const commands=()=>[{t:"Show all guides",k:"all reset clear",run:()=>go(()=>{view="guides";f.tool="All";f.status="All";f.q="";$("#q").value="";top()})},
...tools.slice(1).map(x=>({t:`Filter: ${x} guides`,k:`filter track tool ${x}`,run:()=>go(()=>{view="guides";f.tool=x;f.status="All";top()})})),
{t:"Show saved guides",k:"saved bookmarks",run:()=>go(()=>{view="guides";f.status="Bookmarked";top()})},{t:"Show remaining guides",k:"remaining todo",run:()=>go(()=>{view="guides";f.status="Remaining";top()})},
{t:"Go to Tracks",k:"tracks",run:()=>go(()=>{view="tracks";top()})},{t:"Go to Progress",k:"progress stats backup",run:()=>go(()=>{view="progress";top()})},
...modes.map(m=>({t:`Theme: ${LBL[m]}`,k:"theme appearance "+m,run:()=>setTheme(m)}))];
function results(q){q=q.trim().toLowerCase();const tk=q.split(/\s+/).filter(Boolean),all=[...commands().map(c=>({...c,kind:"cmd",h:(c.t+" "+c.k).toLowerCase()})),...G.map(g=>({kind:"guide",g,t:g.title,sub:`${g.code} · ${g.tool}`,h:`${g.code} ${g.title} ${g.tool} ${g.category}`.toLowerCase()}))];
if(!tk.length)return all.slice(0,16);return all.filter(x=>tk.every(k=>x.h.includes(k))).map(x=>({x,s:(x.h.startsWith(q)?0:x.h.includes(q)?1:2)+(x.kind=="cmd"?-.5:0)})).sort((a,b)=>a.s-b.s).slice(0,40).map(o=>o.x)}
function draw(){items=results(ci.value);ai=Math.min(ai,Math.max(items.length-1,0));cl.innerHTML=items.length?items.map((x,i)=>`<li role="option" id="o${i}" data-i="${i}" aria-selected="${i==ai}"><span>${esc(x.t)}</span><small>${x.kind=="cmd"?"Command":x.sub}</small></li>`).join(""):`<li role="option" aria-selected="false">No matches</li>`;ci.setAttribute("aria-activedescendant",items.length?"o"+ai:"")}
function mark(){$$("#cmd-list li").forEach((li,i)=>li.setAttribute("aria-selected",i==ai));ci.setAttribute("aria-activedescendant","o"+ai);const a=$("#o"+ai);if(a)a.scrollIntoView({block:"nearest"})}
function run(x){if(!x)return;cmd.close();if(x.kind=="cmd")x.run();else{dir="fwd";pushed=true;location.hash="guide-"+x.g.code}}
function openCmd(){if(cmd.open)return;ci.value="";ai=0;draw();cmd.showModal();ci.focus();$("#cmdk").setAttribute("aria-expanded","true")}
cmd.onclose=()=>$("#cmdk").setAttribute("aria-expanded","false");cmd.onclick=e=>{if(e.target===cmd)cmd.close()};
ci.oninput=()=>{ai=0;draw()};cl.onclick=e=>{const li=e.target.closest("[data-i]");if(li)run(items[+li.dataset.i])};
ci.onkeydown=e=>{if(e.key=="ArrowDown"){e.preventDefault();ai=Math.min(ai+1,items.length-1);mark()}else if(e.key=="ArrowUp"){e.preventDefault();ai=Math.max(ai-1,0);mark()}else if(e.key=="Enter"){e.preventDefault();run(items[ai])}};
$("#cmdk").onclick=openCmd;
addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()=="k"){e.preventDefault();cmd.open?cmd.close():openCmd();return}if(e.key=="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!dlg.open&&!cmd.open&&view=="guides"){e.preventDefault();$("#q").focus()}});
const mac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);$$(".kbd").forEach(k=>k.textContent=mac?"⌘K":"Ctrl K");
/* backup + restore check */
function check(o){if(!o||typeof o!="object"||!o.done||typeof o.done!="object")return{ok:false,msg:"Not a valid progress backup: the done list is missing."};const bad=[],cl=m=>{const r={};for(const k of Object.keys(m||{})){const n=+k;if(Number.isInteger(n)&&n>=1&&n<=G.length&&m[k])r[n]=1;else bad.push(k)}return r},done=cl(o.done),mark=cl(o.mark);
return{ok:true,done,mark,msg:`Valid backup: ${Object.keys(done).length} completed, ${Object.keys(mark).length} saved${bad.length?`, ${bad.length} unknown entries ignored`:""}${o.exported?` · exported ${String(o.exported).slice(0,10)}`:""}.`}}
$("#exp").onclick=()=>{const txt=JSON.stringify({app:"aiagentguide",v:1,exported:new Date().toISOString(),done:st.done,mark:st.mark},null,1),r=check(JSON.parse(txt)),same=r.ok&&Object.keys(r.done).length==Object.keys(st.done).length&&Object.keys(r.mark).length==Object.keys(st.mark).length;
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));a.download="aiagentguide-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
$("#chk").textContent=same?`Backup saved and verified. ${r.msg}`:"Backup saved, but verification failed. Try again.";toast(same?"Backup verified":"Backup check failed")};
$("#impbtn").onclick=()=>$("#imp").click();
$("#imp").onchange=e=>{const fl=e.target.files[0];if(!fl)return;fl.text().then(t=>{let o;try{o=JSON.parse(t)}catch(x){o=null}const r=check(o);pending=r.ok?r:null;$("#chk").textContent=r.ok?r.msg+" Nothing has changed yet.":r.msg||"That file is not valid JSON.";$("#apply").hidden=!r.ok;e.target.value=""})};
$("#apply").onclick=()=>{if(!pending)return;st={done:pending.done,mark:pending.mark};save();pending=null;$("#apply").hidden=true;render();$("#chk").textContent="Progress restored.";toast("Progress restored")};
$("#rst").onclick=()=>{if(confirm("Reset all progress?")){st={done:{},mark:{}};steps={};save();saveSteps();render()}};
const ob=$("#onb");if(localStorage.getItem("aiguide-onb"))ob.hidden=true;$("#onx").onclick=()=>{ob.hidden=true;localStorage.setItem("aiguide-onb",1)};
/* install: native prompt + iOS helper */
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1),standalone=navigator.standalone||matchMedia("(display-mode: standalone)").matches;
if(isIOS&&!standalone&&!localStorage.getItem("aiguide-ios"))$("#ios").hidden=false;$("#iosx").onclick=()=>{$("#ios").hidden=true;localStorage.setItem("aiguide-ios",1)};
const net=()=>$("#banner").hidden=navigator.onLine;addEventListener("online",net);addEventListener("offline",net);net();
let dp;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("#inst").hidden=false});$("#inst").onclick=()=>{dp.prompt();$("#inst").hidden=true};
if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").then(r=>r.addEventListener("updatefound",()=>{const w=r.installing;w.addEventListener("statechange",()=>{if(w.state=="installed"&&navigator.serviceWorker.controller){toast("Update ready, reloading");w.postMessage("SKIP_WAITING");setTimeout(()=>location.reload(),1200)}})}));
render();route()})();
