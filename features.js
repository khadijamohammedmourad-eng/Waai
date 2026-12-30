// ⭐ اسم المستخدم، اللعبة، عن المشروع، الشهادة، عداد الزوار
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let user=store.get("waai-name",""),draft="",count="",G={i:0,score:0,pick:null};
// [الرسالة, Message, احتيال؟, السبب, Reason]
const GAME=[
["ربحت هاتفًا! اضغط الرابط خلال 5 دقائق.","You won a phone! Tap the link within 5 minutes.",true,"جائزة لم تشارك فيها واستعجال.","A prize you never entered, plus urgency."],
["معلمك يعلن موعد الاختبار على منصة المدرسة الرسمية.","Your teacher posts the exam date on the official school platform.",false,"مصدر رسمي ولا يطلب بياناتك.","Official source, no data requested."],
["«أنا من الدعم الفني، أرسل رمز التحقق.»","“This is support. Send me your verification code.”",true,"لا يُطلب منك رمز التحقق.","Never give anyone your code."],
["صوت قريبك يطلب مالًا ويقول: لا تخبر أحدًا.","A relative’s voice asks for money and says: tell no one.",true,"السرية والمال علامتا خطر.","Secrecy and money are warning signs."],
["تطبيق المكتبة يذكرك بموعد إرجاع كتاب استعرته.","The library app reminds you to return a book you borrowed.",false,"متوقع ولا يطلب معلومات حساسة. افتح التطبيق بنفسك.","Expected and asks nothing sensitive. Open the app yourself."],
["فيديو لمشهور يعدك بمضاعفة أموالك.","A celebrity video promises to double your money.",true,"قد يكون تزييفًا عميقًا.","It may be a deepfake."]];
NAV.splice(6,0,["game","لعبة","Game"]);NAV.push(["about","عن المشروع","About"]);
views.game=()=>{if(G.i===GAME.length)return head("game")+`<h1>${G.score} / ${GAME.length}</h1><button class="primary" data-act="again">${tx("العب مرة أخرى","Play again")}</button>`;
 const g=GAME[G.i],done=G.pick!==null;
 return head("game")+`<h3>${tx("حقيقي ولا احتيال؟","Real or scam?")} (${G.i+1}/${GAME.length})</h3><div class="card"><p>📩 ${g[L]}</p></div>${[[false,tx("✅ حقيقي","✅ Real")],[true,tx("🚨 احتيال","🚨 Scam")]].map(o=>`<button class="opt ${done?(o[0]===g[2]?"ok":o[0]===G.pick?"no":""):""}" data-act="guess" data-v="${+o[0]}" ${done?"disabled":""}>${o[1]}</button>`).join("")}${done?`<p role="status"><b>${G.pick===g[2]?tx("أحسنت!","Well done!"):tx("ليست صحيحة.","Not quite.")}</b> ${g[3+L]}</p><button class="primary" data-act="gnext">${tx("التالي","Next")}</button>`:""}`};
views.about=()=>head("about")+`<div class="grid">${[
["المشكلة","The problem","يستخدم كثير من الطلاب الذكاء الاصطناعي دون معرفة كافية بمخاطره.","Many students use AI without knowing enough about its risks."],
["الهدف","The goal","نشر الاستخدام الآمن والمسؤول والأخلاقي.","To spread safe, responsible and ethical use."],
["الفئة المستهدفة","Audience","الطلاب والشباب.","Students and young people."],
["الوسائل","How","دروس ومقاطع متحركة ولعبة واختبارات وميثاق.","Lessons, animations, a game, quizzes and a charter."]].map(x=>`<div class="card"><h3>${x[L]}</h3><p>${x[2+L]}</p></div>`).join("")}</div>`;
const SURVEY="https://docs.google.com/forms/d/e/1FAIpQLSczAwHBNPdnlf3wnFgy_M9Q1GbIpa-bCipkygSY_X1gQn5-2A/viewform";
let surveyed=store.get("waai-survey",false),opened=false;
document.addEventListener("click",e=>{if(e.target.closest("#survey")){opened=true;setTimeout(render,0)}});
const home=views.home,quiz=views.quiz;
views.home=()=>`<p>👋 ${tx("أهلًا","Welcome")} <b>${esc(user)}</b> <button data-act="rename">${tx("مستخدم جديد","New user")}</button></p>`+home()+(count?`<p class="hero">👥 ${tx("عدد الزيارات","Visitors")}: <b>${esc(count)}</b></p>`:"");
views.quiz=()=>{let h=quiz();if(run&&run.i===QUIZZES[run.k].q.length){if(!surveyed)return h+`<div class="cert"><h2>${tx("خطوة أخيرة للحصول على شهادتك","One last step for your certificate")}</h2><p>${tx("املأ الاستبيان ثم ارجع إلى هنا.","Fill in the survey, then come back here.")}</p><a id="survey" class="btn primary" href="${SURVEY}" target="_blank" rel="noopener">${tx("افتح الاستبيان","Open the survey")}</a> <button data-act="surveyed" ${opened?"":"disabled"}>${tx("أرسلت الاستبيان","I submitted it")}</button></div>`;const top=run.score>=8;h=`<div class="cert"><div class="art">🏅</div><h2>${top?tx("شهادة سفير الوعي الرقمي","Digital Awareness Ambassador"):tx("شهادة مشاركة","Certificate of Participation")}</h2><h1>${esc(user||tx("مستخدم واعٍ","Mindful user"))}</h1><p>${t(QUIZZES[run.k].name)}: ${run.score}/10</p><p>${tx("العقل الواعي","Al-Aql Al-Waai")} — ${new Date().toLocaleDateString(L?"en-GB":"ar-EG")}</p></div>`+h}return h};
// بوابة الدخول: الاسم والعمر (يُحفظان على الجهاز فقط)
let age=store.get("waai-age",0),ageDraft="";
const base=render;
render=()=>{base();const locked=!user||!age;$("nav").hidden=locked;if(!locked)return;
 $("main").innerHTML=`<div class="card"><h2>${tx("أهلًا بك في العقل الواعي","Welcome to Al-Aql Al-Waai")}</h2><label for="name">${tx("اسمك","Your name")}</label><input id="name" maxlength="40" dir="auto" value="${esc(draft)}"><label for="age">${tx("عمرك","Your age")}</label><input id="age" type="number" min="5" max="100" value="${esc(ageDraft)}"><p>${tx("بياناتك تبقى على جهازك ولا تُرسل لأحد.","Your details stay on your device and are not sent anywhere.")}</p><p id="err" role="alert"></p><button class="primary" data-act="enter">${tx("دخول","Enter")}</button></div>`};
document.addEventListener("input",e=>{if(e.target.id==="name")draft=e.target.value;if(e.target.id==="age")ageDraft=e.target.value});
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.act;
 if(a==="enter"){const n=+ageDraft;if(!draft.trim()||!(n>=5&&n<=100)){$("#err").textContent=tx("اكتب اسمك وعمرًا صحيحًا.","Enter your name and a valid age.");return}user=draft.trim();age=n;store.set("waai-name",user);store.set("waai-age",age)}
 if(a==="rename"){surveyed=opened=false;store.set("waai-survey",false);user=draft=ageDraft="";age=0;run=null;store.set("waai-name","");store.set("waai-age",0)}
 if(a==="surveyed"){surveyed=true;store.set("waai-survey",true)}
 if(a==="guess"&&G.pick===null){G.pick=b.dataset.v==="1";if(G.pick===GAME[G.i][2])G.score++}
 if(a==="gnext"){G.i++;G.pick=null}
 if(a==="again")G={i:0,score:0,pick:null};
 render()});
// عداد GoatCounter: يعمل بعد النشر إذا كتبت الرمز في config.js
if(CONFIG.goat){const s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";s.dataset.goatcounter=`https://${CONFIG.goat}.goatcounter.com/count`;document.body.append(s);
 fetch(`https://${CONFIG.goat}.goatcounter.com/counter/TOTAL.json`).then(r=>r.json()).then(d=>{count=d.count;if(!document.querySelector("#name"))render()}).catch(()=>{})}
render();
