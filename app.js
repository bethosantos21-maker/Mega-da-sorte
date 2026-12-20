const $=s=>document.querySelector(s);
const STORE="mega-da-virada-history-v1";
let current=[];
let history=JSON.parse(localStorage.getItem(STORE)||"[]");
function uniqueNumbers(text){return [...new Set((text.match(/\d+/g)||[]).map(Number).filter(n=>n>=1&&n<=60))]}
function saveHistory(){localStorage.setItem(STORE,JSON.stringify(history))}
function balls(nums){return `<div class="balls">${nums.map(n=>`<span class="ball">${String(n).padStart(2,"0")}</span>`).join("")}</div>`}
function renderGames(target,arr){if(!arr.length){target.className="games empty";target.textContent="Nenhum jogo por aqui ainda.";return}
 target.className="games";target.innerHTML=arr.map((g,i)=>`<article class="game"><div class="game-title"><span>Jogo ${i+1}</span><span>6 números</span></div>${balls(g)}</article>`).join("")}
function renderHistory(){const el=$("#lista-historico");if(!history.length){el.className="games empty";el.textContent="Você ainda não gerou nenhum jogo.";return}
 el.className="games";el.innerHTML=history.map((g,i)=>`<article class="game"><div class="game-title">Jogo ${i+1}</div>${balls(g)}</article>`).join("")}
function generate(){const fav=uniqueNumbers($("#favoritos").value);if(fav.length>6){alert("Escolha no máximo 6 números favoritos diferentes.");return}
 const count=Number($("#quantidade").value);current=Array.from({length:count},()=>{let a=[...fav];while(a.length<6){const n=1+Math.floor(Math.random()*60);if(!a.includes(n))a.push(n)}return a.sort((x,y)=>x-y)});
 history=[...current,...history].slice(0,100);saveHistory();renderGames($("#jogos"),current);renderHistory();$("#compartilhar").classList.remove("hidden")}
function switchTab(name){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===name));if(name==="historico")renderHistory()}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
$("#gerar").addEventListener("click",generate);
$("#limpar").addEventListener("click",()=>{if(confirm("Apagar todo o histórico salvo neste aparelho?")){history=[];saveHistory();renderHistory()}});
$("#compartilhar").addEventListener("click",async()=>{const txt=current.map((g,i)=>`Jogo ${i+1}: ${g.map(n=>String(n).padStart(2,"0")).join(" - ")}`).join("\n");if(navigator.share){try{await navigator.share({title:"Meus jogos – Mega da Sorte",text:txt})}catch(e){}}else{await navigator.clipboard.writeText(txt);alert("Jogos copiados para compartilhar.")}});
$("#conferir").addEventListener("click",()=>{const drawn=uniqueNumbers($("#resultado").value);const out=$("#conferencia");if(drawn.length!==6){out.innerHTML='<p class="hit">Informe exatamente 6 números diferentes, entre 01 e 60.</p>';return}
 if(!history.length){out.innerHTML="<p>Gere e salve jogos primeiro para conferir.</p>";return}
 out.innerHTML=`<div class="result-card"><strong>Resultado informado:</strong><p>${drawn.sort((a,b)=>a-b).map(n=>String(n).padStart(2,"0")).join(" · ")}</p></div>`+history.map((g,i)=>{const hits=g.filter(n=>drawn.includes(n));return `<div class="result-card"><strong>Jogo ${i+1} — ${hits.length} acerto(s)</strong><p>${g.map(n=>String(n).padStart(2,"0")).join(" · ")}</p><span class="hit">Acertos: ${hits.length?hits.map(n=>String(n).padStart(2,"0")).join(", "):"nenhum"}</span></div>`}).join("")});
renderHistory();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));