(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],G=window.GUIDES,K="aiguide-progress";
let st={done:{},mark:{}};try{const x=JSON.parse(localStorage.getItem(K));if(x&&x.done)st={done:x.done,mark:x.mark||{}}}catch(e){}
let f={q:"",tool:"All",status:"All"},dir="fwd",pushed=false,pending=null;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=m=>{const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200)};
const tools=["All","Hermes","Claude","Lovable","n8n","Full-Stack"],stat=["All","Completed","Bookmarked","Remaining"],modes=["system","light","dark","contrast"];
const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function vt(fn,d){if(d)document.documentElement.dataset.dir=d;if(document.startViewTransition&&!reduce()){try{document.startViewTransition(fn);return}catch(e){}}fn()}
const go=(fn,d)=>vt(()=>{fn();render()},d||"fwd"),toList=()=>$("#list").scrollIntoView();
function chips(el,arr,key){el.innerHTML=arr.map(a=>`<button aria-pressed="${f[key]===a}" data-v="${a}">${a}</button>`).join("");el.onclick=e=>{const v=e.target.dataset.v;if(v)go(()=>{f[key]=v})}}
function list(){const q=f.q.toLowerCase();return G.filter(g=>(f.tool=="All"||g.tool==f.tool)&&(f.status=="All"||(f.status=="Completed"?st.done[g.id]:f.status=="Bookmarked"?st.mark[g.id]:!st.done[g.id]))&&(!q||JSON.stringify(g).toLowerCase().includes(q)))}
function card(g){const d=st.done[g.id],m=st.mark[g.id],di={Beginner:"◔",Intermediate:"◑",Advanced:"●"}[g.difficulty];
return`<div class="cw"><button class="card" data-c="${g.code}"><span class="label">${g.code} · ${g.tool}</span><span class="body"><span class="ttl">${esc(g.title)}</span><span class="out">${esc(g.outcome)}</span><span class="badges"><span class="badge b-diff">${di} ${g.difficulty}</span><span class="badge">${g.estimatedTime}</span><span class="badge b-cat">${esc(g.category)}</span><span class="badge b-pre">${g.prerequisites.length} prereq</span>${d?'<span class="badge">✓ Done</span>':""}${m?'<span class="badge">★ Saved</span>':""}</span></span></button></div>`}
function rings(){const el=$("#per");if(el.children.length!==5)el.innerHTML=tools.slice(1).map(()=>`<div class="ring-item"><div class="ring" role="img"><span></span></div><small></small></div>`).join("");
tools.slice(1).forEach((t,i)=>{const r=G.filter(g=>g.tool==t),n=r.filter(g=>st.done[g.id]).length,p=Math.round(n/r.length*100),it=el.children[i],rg=it.firstChild;rg.setAttribute("aria-label",`${t}: ${n} of ${r.length} complete`);rg.firstChild.textContent=p+"%";it.lastChild.innerHTML=`${t}<br>${n}/${r.length}`;requestAnimationFrame(()=>rg.style.setProperty("--p",p))})}
function render(){chips($("#tools"),tools,"tool");chips($("#stat"),stat,"status");const l=list();
$("#grid").innerHTML=l.length?l.map(card).join(""):`<div class="empty"><h3>No guides match</h3><p>Try another word or clear the filters.</p></div>`;
$("#count").textContent=`${l.length} of ${G.length}`;
const n=Object.keys(st.done).length,sv=Object.keys(st.mark).length,p=Math.round(n/G.length*100);
$("#pct").textContent=p+"%";$("#meter").style.width=p+"%";$(".meter").setAttribute("aria-valuenow",p);$("#cnt").textContent=`${n} of ${G.length} guides complete`;
$("#t-done").textContent=n;$("#t-saved").textContent=sv;$("#t-left").textContent=G.length-n;rings();
const nx=G.find(g=>!st.done[g.id]);$("#resume").textContent=nx?`Continue · ${nx.code} ${nx.title}`:"All complete · review any guide";$("#resume").dataset.c=nx?nx.code:"AG-001";
$$("nav.bottom button").forEach(b=>{const t=b.dataset.tab;b.setAttribute("aria-pressed",String(t=="saved"?f.status=="Bookmarked":t=="tracks"?f.tool!="All"&&f.status!="Bookmarked":t=="guides"?f.tool=="All"&&f.status!="Bookmarked":false))})}
$("#grid").onclick=e=>{const c=e.target.closest("[data-c]");if(c){dir="fwd";pushed=true;location.hash="guide-"+c.dataset.c}};
$("#resume").onclick=e=>{dir="fwd";pushed=true;location.hash="guide-"+e.currentTarget.dataset.c};
$$("[data-launch]").forEach(b=>b.onclick=()=>go(()=>{f.tool=b.dataset.launch;f.status="All";toList()}));
$("#q").oninput=e=>{f.q=e.target.value;render()};
/* drawer */
const dlg=$("#dlg");
function showGuide(g){const i=G.indexOf(g),d=!!st.done[g.id],m=!!st.mark[g.id];
dlg.innerHTML=`<div class="sheet"><span class="label">${g.code} · ${g.tool} · ${esc(g.category)}</span><h2>${esc(g.title)}</h2><p>${esc(g.outcome)}</p><p><b>Prerequisites:</b> ${g.prerequisites.map(esc).join(", ")}</p><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><pre><code>${esc(g.snippet)}</code></pre><p><b>Pro tip:</b> ${esc(g.proTip)}</p><div class="bar"><button id="cp">Copy snippet</button><button id="sh">Share link</button><button id="dn" aria-pressed="${d}">${d?"✓ Completed":"Mark complete"}</button><button id="bk" aria-pressed="${m}">${m?"★ Saved":"☆ Save"}</button><button id="pv" ${i?"":"disabled"}>← Prev</button><button id="nx" ${i<G.length-1?"":"disabled"}>Next →</button><button id="cl">Close</button></div></div>`;
$("#cp").onclick=()=>navigator.clipboard.writeText(g.snippet).then(()=>toast("Snippet copied"),()=>toast("Copy failed"));
$("#sh").onclick=async()=>{const url=location.href.split("#")[0]+"#guide-"+g.code;try{if(navigator.share){await navigator.share({title:`${g.code} · ${g.title}`,text:g.outcome,url});return}}catch(e){if(e&&e.name=="AbortError")return}try{await navigator.clipboard.writeText(url);toast("Link copied")}catch(e){toast(url)}};
$("#dn").onclick=()=>{st.done[g.id]?delete st.done[g.id]:st.done[g.id]=1;save();render();showGuide(g)};
$("#bk").onclick=()=>{st.mark[g.id]?delete st.mark[g.id]:st.mark[g.id]=1;save();render();showGuide(g)};
$("#pv").onclick=()=>{dir="back";location.replace("#guide-"+G[i-1].code)};$("#nx").onclick=()=>{dir="fwd";location.replace("#guide-"+G[i+1].code)};$("#cl").onclick=closeGuide}
function closeGuide(){if(dlg.open)vt(()=>dlg.close(),"back")}
function route(){const m=location.hash.match(/^#guide-(AG-\d+)/),g=m&&G.find(x=>x.code==m[1]);
if(!g){closeGuide();const t=location.hash.match(/^#tool-(.+)/);if(t)go(()=>{f.tool=decodeURIComponent(t[1]);f.status="All";toList()});return}
const d=dir;dir="fwd";vt(()=>{showGuide(g);if(!dlg.open)dlg.showModal()},d)}
dlg.oncancel=e=>{e.preventDefault();closeGuide()};dlg.onclick=e=>{if(e.target===dlg)closeGuide()};
dlg.onclose=()=>{if(location.hash.startsWith("#guide")){pushed?history.back():history.replaceState(null,"",location.pathname+location.search);pushed=false}};
addEventListener("hashchange",route);
/* theme */
let th=localStorage.getItem("aiguide-theme")||"system";
function applyTheme(){const d=th=="dark"||(th=="system"&&matchMedia("(prefers-color-scheme:dark)").matches);document.documentElement.dataset.theme=th=="contrast"?"contrast":d?"dark":"light";$("meta[name=theme-color]").content=th=="contrast"?"#000000":d?"#0a1048":"#0a1464";$("#theme").textContent="◐ "+th}
const setTheme=m=>{th=m;localStorage.setItem("aiguide-theme",m);applyTheme()};
$("#theme").onclick=()=>setTheme(modes[(modes.indexOf(th)+1)%modes.length]);matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>th=="system"&&applyTheme());applyTheme();
/* nav */
$$("nav.bottom button").forEach((b,i)=>b.onclick=()=>{const cur=$$("nav.bottom button").findIndex(x=>x.getAttribute("aria-pressed")=="true"),d=i>=cur?"fwd":"back",t=b.dataset.tab;
go(()=>{if(t=="guides"){f.tool="All";f.status="All";toList()}else if(t=="tracks")$("#launch").scrollIntoView();else if(t=="saved"){f.status="Bookmarked";toList()}else $("#prog").scrollIntoView()},d)});
/* command palette */
const cmd=$("#cmd"),ci=$("#cmd-in"),cl=$("#cmd-list");let items=[],ai=0;
const commands=()=>[{t:"Show all guides",k:"all reset clear",run:()=>go(()=>{f.tool="All";f.status="All";f.q="";$("#q").value="";toList()})},
...tools.slice(1).map(x=>({t:`Filter: ${x} guides`,k:`filter tool ${x}`,run:()=>go(()=>{f.tool=x;f.status="All";toList()})})),
{t:"Show saved guides",k:"saved bookmarks",run:()=>go(()=>{f.status="Bookmarked";toList()})},{t:"Show remaining guides",k:"remaining todo",run:()=>go(()=>{f.status="Remaining";toList()})},
...modes.map(m=>({t:`Theme: ${m=="contrast"?"high contrast":m}`,k:"theme appearance "+m,run:()=>setTheme(m)}))];
function results(q){q=q.trim().toLowerCase();const tk=q.split(/\s+/).filter(Boolean),all=[...commands().map(c=>({...c,kind:"cmd",h:(c.t+" "+c.k).toLowerCase()})),...G.map(g=>({kind:"guide",g,t:g.title,sub:`${g.code} · ${g.tool}`,h:`${g.code} ${g.title} ${g.tool} ${g.category}`.toLowerCase()}))];
if(!tk.length)return all.slice(0,14);return all.filter(x=>tk.every(k=>x.h.includes(k))).map(x=>({x,s:(x.h.startsWith(q)?0:x.h.includes(q)?1:2)+(x.kind=="cmd"?-.5:0)})).sort((a,b)=>a.s-b.s).slice(0,40).map(o=>o.x)}
function draw(){items=results(ci.value);ai=Math.min(ai,Math.max(items.length-1,0));cl.innerHTML=items.length?items.map((x,i)=>`<li role="option" id="o${i}" data-i="${i}" aria-selected="${i==ai}"><span>${esc(x.t)}</span><small>${x.kind=="cmd"?"Command":x.sub}</small></li>`).join(""):`<li role="option" aria-selected="false">No matches</li>`;ci.setAttribute("aria-activedescendant",items.length?"o"+ai:"")}
function mark(){$$("#cmd-list li").forEach((li,i)=>li.setAttribute("aria-selected",i==ai));ci.setAttribute("aria-activedescendant","o"+ai);const a=$("#o"+ai);if(a)a.scrollIntoView({block:"nearest"})}
function run(x){if(!x)return;cmd.close();if(x.kind=="cmd")x.run();else{dir="fwd";pushed=true;location.hash="guide-"+x.g.code}}
function openCmd(){if(cmd.open)return;ci.value="";ai=0;draw();cmd.showModal();ci.focus();$("#cmdk").setAttribute("aria-expanded","true")}
cmd.onclose=()=>$("#cmdk").setAttribute("aria-expanded","false");cmd.onclick=e=>{if(e.target===cmd)cmd.close()};
ci.oninput=()=>{ai=0;draw()};cl.onclick=e=>{const li=e.target.closest("[data-i]");if(li)run(items[+li.dataset.i])};
ci.onkeydown=e=>{if(e.key=="ArrowDown"){e.preventDefault();ai=Math.min(ai+1,items.length-1);mark()}else if(e.key=="ArrowUp"){e.preventDefault();ai=Math.max(ai-1,0);mark()}else if(e.key=="Enter"){e.preventDefault();run(items[ai])}};
$("#cmdk").onclick=openCmd;
addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()=="k"){e.preventDefault();cmd.open?cmd.close():openCmd();return}if(e.key=="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!dlg.open&&!cmd.open){e.preventDefault();$("#q").focus()}});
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
$("#rst").onclick=()=>{if(confirm("Reset all progress?")){st={done:{},mark:{}};save();render()}};
const ob=$("#onb");if(localStorage.getItem("aiguide-onb"))ob.hidden=true;$("#onx").onclick=()=>{ob.hidden=true;localStorage.setItem("aiguide-onb",1)};
const net=()=>$("#banner").hidden=navigator.onLine;addEventListener("online",net);addEventListener("offline",net);net();
let dp;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("#inst").hidden=false});$("#inst").onclick=()=>{dp.prompt();$("#inst").hidden=true};
if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").then(r=>r.addEventListener("updatefound",()=>{const w=r.installing;w.addEventListener("statechange",()=>{if(w.state=="installed"&&navigator.serviceWorker.controller){toast("Update ready, reloading");w.postMessage("SKIP_WAITING");setTimeout(()=>location.reload(),1200)}})}));
render();route()})();
