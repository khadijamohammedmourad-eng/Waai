const $=s=>document.querySelector(s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let L=store.get("waai-lang",0),run=null;
const t=p=>p[L], tx=(a,e)=>L?e:a;
const head=id=>`<h2>${t(NAV.find(n=>n[0]===id).slice(1))}</h2>`;
const cards=id=>head(id)+`<div class="grid">${CARDS[id].map(c=>`<article class="card"><div class="icon">${c[0]}</div><h3>${t(c[1])}</h3><p>${t(c[2])}</p></article>`).join("")}</div>`;
const list=id=>head(id)+`<div class="grid">${LISTS[id].map((x,i)=>`<div class="card"><b>${i+1}</b><p>${t(x)}</p></div>`).join("")}</div>`;
const views={
home:()=>`<section class="hero"><svg viewBox="0 0 200 160" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M100 30C90 10 58 12 55 36C32 36 24 62 40 76C24 92 36 120 60 118C64 142 92 146 100 128C108 146 136 142 140 118C164 120 176 92 160 76C176 62 168 36 145 36C142 12 110 10 100 30ZM100 30V128"/><path d="M55 36Q60 55 80 55M40 76H68L80 92M60 118Q60 102 80 108M145 36Q140 55 120 55M160 76H132L120 92M140 118Q140 102 120 108"/><g style="stroke:var(--sun)"><circle cx="80" cy="55" r="3"/><circle cx="80" cy="92" r="3"/><circle cx="80" cy="108" r="3"/><circle cx="120" cy="55" r="3"/><circle cx="120" cy="92" r="3"/><circle cx="120" cy="108" r="3"/></g></svg><h1>${tx("العقل الواعي","Al-Aql Al-Waai")}</h1><p>${tx("«استخدم الذكاء الاصطناعي بوعي، واحمِ مستقبلك بمسؤولية»","“Use AI mindfully, and protect your future responsibly.”")}</p><a class="btn primary" href="#learn">${tx("ابدأ التعلم","Start learning")}</a> <a class="btn" href="#quiz">${tx("اختبر وعيك","Test yourself")}</a></section>`,
learn:()=>cards("learn"),risks:()=>cards("risks"),use:()=>cards("use"),safety:()=>list("safety"),
charter:()=>list("charter")+`<p><button class="primary" data-act="pledge">${store.get("waai-pledge",false)?tx("✔ التزمت بالميثاق","✔ You pledged"):tx("ألتزم بالميثاق","I pledge")}</button></p>`,
quiz:()=>{if(!run)return head("quiz")+`<div class="grid">${QUIZZES.map((q,i)=>`<div class="card"><h3>${t(q.name)}</h3><button data-act="start" data-v="${i}">${tx("ابدأ الاختبار","Start quiz")}</button></div>`).join("")}</div>`;
 const Q=QUIZZES[run.k],n=Q.q.length;
 if(run.i===n)return `<h2>${t(Q.name)}</h2><h1>${run.score} / ${n}</h1><p>${run.score===n?tx("ممتاز! وعيك عالٍ 🌟","Excellent awareness! 🌟"):tx("راجع الدروس ثم حاول مجددًا.","Review the lessons and try again.")}</p><button class="primary" data-act="start" data-v="${run.k}">${tx("أعد المحاولة","Try again")}</button> <a class="btn" href="#stats">${tx("نتائجي","My results")}</a>`;
 const q=Q.q[run.i],done=run.pick!==null;
 return `<h2>${t(Q.name)}</h2><progress max="${n}" value="${run.i}"></progress><p>${run.i+1} / ${n}</p><h3>${t(q[0])}</h3>${q[1].map((o,j)=>`<button class="opt ${done?(j===q[2]?"ok":j===run.pick?"no":""):""}" data-act="pick" data-v="${j}" ${done?"disabled":""}>${done&&j===q[2]?"✔ ":done&&j===run.pick?"✘ ":""}${t(o)}</button>`).join("")}${done?`<p role="status"><b>${run.pick===q[2]?tx("إجابة صحيحة!","Correct!"):tx("إجابة خاطئة.","Not correct.")}</b> ${t(q[3])}</p><button class="primary" data-act="next">${run.i+1<n?tx("التالي","Next"):tx("اعرض النتيجة","Show score")}</button>`:""}`},
stats:()=>{const r=store.get("waai-results",[]);if(!r.length)return head("stats")+`<p>${tx("لا توجد نتائج بعد.","No results yet.")}</p><a class="btn" href="#quiz">${tx("ابدأ اختبارًا","Take a quiz")}</a>`;
 const avg=a=>Math.round(a.reduce((s,x)=>s+x.p,0)/a.length);
 return head("stats")+`<p>${tx("المحاولات","Attempts")}: <b>${r.length}</b> | ${tx("المتوسط","Average")}: <b>${avg(r)}%</b> | ${tx("الأفضل","Best")}: <b>${Math.max(...r.map(x=>x.p))}%</b></p>${QUIZZES.map(q=>{const a=r.filter(x=>x.id===q.id),v=a.length?avg(a):0;return `<p>${t(q.name)}: ${v}% (${a.length})<progress max="100" value="${v}"></progress></p>`}).join("")}<h3>${tx("آخر المحاولات","Recent attempts")}</h3>${r.slice(-5).reverse().map(x=>`<p>${t(QUIZZES.find(q=>q.id===x.id).name)}: ${x.p}% | ${new Date(x.d).toLocaleDateString(L?"en-GB":"ar-EG")}</p>`).join("")}<button data-act="clear">${tx("امسح نتائجي","Clear my results")}</button>`},
qr:()=>head("qr")+`<p>${tx("الصق رابط المنصة المنشورة ليظهر الرمز.","Paste the published link to get the code.")}</p><input id="url" aria-label="URL" placeholder="https://..."><div id="qr" hidden></div>`};
function qr(u){const b=$("#qr");b.innerHTML="";b.hidden=!/^https?:\/\/\S+$/.test(u);if(!b.hidden&&window.QRCode)new QRCode(b,{text:u,width:200,height:200})}
function render(){const id=views[location.hash.slice(1)]?location.hash.slice(1):"home";
 document.documentElement.lang=L?"en":"ar";document.documentElement.dir=L?"ltr":"rtl";
 $(".logo span").textContent=tx("العقل الواعي","Al-Aql Al-Waai");$("#lang").textContent=tx("English","العربية");
 $("nav").innerHTML=NAV.map(n=>`<a href="#${n[0]}" class="${n[0]===id?"on":""}">${t(n.slice(1))}</a>`).join("");
 $("main").innerHTML=views[id]();
 $("footer").textContent=`${tx("إعداد","Prepared by")}: ${t(CONFIG.student)}`;
 if(id==="qr"){const own=/^https?:/.test(location.protocol)&&!/claude|localhost|127\./.test(location.host)?location.href.split("#")[0]:"";const i=$("#url");i.value=store.get("waai-url","")||CONFIG.url||own;i.oninput=()=>{store.set("waai-url",i.value);qr(i.value)};qr(i.value)}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.act,v=+b.dataset.v;
 if(b.id==="lang"){L=L?0:1;store.set("waai-lang",L)}
 if(a==="start")run={k:v,i:0,score:0,pick:null};
 if(a==="pick"&&run.pick===null){run.pick=v;if(v===QUIZZES[run.k].q[run.i][2])run.score++}
 if(a==="next"){run.i++;run.pick=null;const Q=QUIZZES[run.k];if(run.i===Q.q.length)store.set("waai-results",[...store.get("waai-results",[]),{id:Q.id,p:Math.round(run.score/Q.q.length*100),d:Date.now()}])}
 if(a==="pledge")store.set("waai-pledge",true);
 if(a==="clear")store.set("waai-results",[]);
 render()});
addEventListener("hashchange",()=>{run=null;render();scrollTo(0,0)});render();
