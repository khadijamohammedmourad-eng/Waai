// 🔒 دروس بالترتيب (وقت قراءة + سؤال فهم) + محتوى مختلف لكل عمر
const band=()=>age<=8?0:age<=12?1:2;
// لكل موضوع (بترتيب T) سؤالان: سؤال|Q|الصحيح|right|خطأ|wrong|خطأ|wrong
const LQ=[
["ماذا تفعل قبل نشر مقطع صادم؟|Before sharing a shocking clip?|أبحث عن المصدر الأصلي|Find the original source|أنشره بسرعة|Share it fast|أصدقه لأنه واضح|Trust it, it is clear","هل غياب العيوب يعني أن المقطع حقيقي؟|Does no visible flaw mean it is real?|لا|No|نعم دائمًا|Always|نعم إن كان قصيرًا|If it is short"],
["ماذا تفعل إذا هددك أحد؟|Someone threatens you. What now?|أحفظ الدليل وأخبر شخصًا بالغًا|Keep proof and tell an adult|أدفع له|Pay|أرد بتهديد|Threaten back","خطأ من يكون التنمر؟|Whose fault is bullying?|ليس خطأ الضحية|Not the victim’s|خطأ الضحية|The victim’s|لا أحد يتأثر|Nobody is affected"],
["أي كلمة مرور أفضل؟|Which password is best?|طويلة ومختلفة لكل حساب|Long, unique per account|واحدة لكل الحسابات|One for all|تاريخ الميلاد|Birthday","ماذا يفيد التحقق بخطوتين؟|What does two-step verification do?|قفل ثانٍ للحساب|A second lock|يسرّع الهاتف|Speeds the phone|يلغي كلمة المرور|Removes the password"],
["رسالة تستعجلك لتدفع، ماذا تفعل؟|A message rushes you to pay?|أتوقف وأسأل شخصًا بالغًا|Stop and ask an adult|أدفع سريعًا|Pay quickly|أضغط الرابط|Tap the link","ما أسلوب المحتال؟|How do scammers work?|يستغل الخوف أو الطمع|Fear or greed|ينتظر بصبر دون طلب|Waits, asks nothing|يطلب منك المذاكرة|Asks you to study"],
["ماذا تفعل قبل الكتابة للأداة؟|Before typing into AI?|أحذف بياناتي الشخصية|Remove personal data|أكتب عنواني|Add my address|أرفع صور أصدقائي|Upload friends’ photos","أي معلومة خاصة؟|Which is private?|عنوان البيت|Home address|اسم كوكب|A planet’s name|عاصمة دولة|A capital city"],
["لماذا نتحقق من كلام الأداة؟|Why check AI?|قد تخترع معلومة|It may invent facts|لأنها لا تخطئ|It never errs|لأنها بطيئة|It is slow","كيف تتحقق من خبر؟|How to check news?|أقارن بمصدر ثانٍ موثوق|Compare a second source|أعدّ الإعجابات|Count likes|أنشره وأنتظر|Share and wait"],
["أفضل استخدام للأداة في المذاكرة؟|Best study use?|تشرح لي ثم أحل بنفسي|Explain, then I solve|أنسخ الإجابة|Copy the answer|تحل الامتحان|Sit my exam","ما الأمانة في استخدام الأداة؟|What is honest use?|أذكر أني استعنت بها|Say I used it|أخفي ذلك|Hide it|أنسبها لزميلي|Credit a friend"],
["ما الذكاء الاصطناعي؟|What is AI?|أداة تتعلم من أمثلة وقد تخطئ|A tool that learns and can err|إنسان يشعر|A person with feelings|أداة لا تخطئ|Never wrong","من المسؤول عن القرار؟|Who is responsible?|أنا|I am|الأداة فقط|Only the tool|لا أحد|Nobody"]];
// للصغار: [شرح, سؤال, الصحيح, الخطأ] لكل موضوع بنفس الترتيب
const TINY=`ليست كل صورة حقيقية 🎭 اسأل ماما أو بابا.|Not every picture is real 🎭 Ask mum or dad.|صورة غريبة، ماذا أفعل؟|Odd picture?|أسأل أهلي|Ask family|أصدقها|Believe it
إذا ضايقك أحد 🛑 قل لأهلك. أنت لست المخطئ.|If someone upsets you 🛑 tell family. It is not your fault.|شخص يضايقني؟|Someone is mean?|أخبر أهلي|Tell family|أخبئ الأمر|Hide it
كلمة السر سر 🔐 لا يعرفها إلا أهلك.|A password is a secret 🔐 only family knows.|من يعرف كلمة السر؟|Who knows it?|أهلي|Family|كل أصدقائي|All friends
هدية على الشاشة؟ 🎁 لا تضغط وحدك.|A gift on screen? 🎁 Do not tap alone.|ظهرت هدية، ماذا أفعل؟|A gift pops up?|أنادي أهلي|Call family|أضغط|Tap it
بيتك واسمك ومدرستك أسرار 🏠|Your home, name and school are private 🏠|غريب يسأل أين بيتك؟|Stranger asks your address?|لا أقول|I do not say|أقول له|I tell him
ليس كل كلام صحيحًا 🔎|Not all words are true 🔎|هل الكمبيوتر يخطئ؟|Can computers be wrong?|نعم|Yes|لا أبدًا|Never
حاول وحدك أولًا ✏️ ثم اطلب المساعدة.|Try alone first ✏️ then ask.|واجبي، ماذا أفعل؟|My homework?|أحاول أولًا|Try first|أنسخ|Copy
الروبوت آلة 🤖 وليس إنسانًا.|A robot is a machine 🤖 not a person.|هل الروبوت إنسان؟|Is a robot a person?|لا|No|نعم|Yes`.split("\n").map(x=>x.split("|"));
const vid=(a,e,s)=>({name:[a,e],s});
const VSET=[[
vid("سر الأمان 🔐","The safety secret",[["🏠","عنوان بيتي سر.","My address is a secret."],["🔑","كلمة السر لأهلي فقط.","My password is for family."],["🙅","لا أكلم الغرباء.","I do not chat with strangers."],["👨‍👩‍👧","إذا خفت أنادي ماما أو بابا.","If scared, I call mum or dad."]]),
vid("الروبوت الصغير 🤖","The little robot",[["🤖","أنا روبوت، أنا آلة.","I am a robot, a machine."],["🙃","أحيانًا أخطئ.","Sometimes I am wrong."],["❤️","اسأل أهلك دائمًا.","Always ask your family."]])],
[vid("صديق من اللعبة","A friend from a game",[["🎮","لاعب لطيف يطلب صورتك.","A nice player asks for your photo."],["🤔","أنت لا تعرف من هو حقًا.","You do not really know who they are."],["🚫","لا ترسل شيئًا.","Send nothing."],["🗣️","أخبر أهلك واحظره.","Tell family and block."]]),
vid("هل الصورة حقيقية؟","Is the picture real?",[["🦁","صورة أسد في فصلك!","A lion in your classroom!"],["🔍","فكر: هل هذا ممكن؟","Think: is it possible?"],["✨","قد يصنعها الذكاء الاصطناعي.","AI may have made it."],["✋","لا تنشرها على أنها حقيقة.","Do not share it as fact."]])],[...VIDEOS]];
const g=(a,e,s)=>[a,e,!!s,s?"احذر وأخبر أهلك.":"هذا آمن.",s?"Careful: tell family.":"This is safe."];
const GSET=[[g("غريب يعطيك هدية في اللعبة ويطلب بيتك 🎁","A stranger offers a gift for your address 🎁",1),g("ماما تختار لك كرتونًا 📺","Mum picks a cartoon for you 📺",0),g("شخص يقول: لا تخبر أهلك 🤫","Someone says: do not tell your family 🤫",1),g("بابا يلتقط لك صورة 📸","Dad takes your photo 📸",0),g("زر يقول: اضغط وخذ لعبة مجانية 🧸","Tap for a free toy 🧸",1)],
[g("لاعب يطلب كلمة سرك ليعطيك نقاطًا.","A player asks for your password to give points.",1),g("معلمك يرسل واجبًا على منصة المدرسة.","Your teacher posts homework on the school platform.",0),g("رسالة: انشرها لعشرة وإلا حدث لك سوء.","Forward to ten or bad luck follows.",1),g("صديقك في الفصل يسأل عن موعد الدرس.","A classmate asks when the lesson is.",0),g("تطبيق مجهول يطلب صورك.","An unknown app wants your photos.",1),g("أمك تساعدك في تحديث اللعبة.","Mum helps you update a game.",0)],[...GAME]];
QUIZZES.push({id:"tiny",name:["اختبار الصغار 🧸","Little ones’ quiz 🧸"],q:[]});
BASE.push({all:tf(`
أقول كلمة سري للغريب 🔑|I tell a stranger my password 🔑|1
إذا خفت أنادي ماما 👩|If scared I call mum 👩|0
الروبوت إنسان 🤖|A robot is a person 🤖|1
أسأل أهلي قبل تنزيل لعبة 🎮|I ask before getting a game 🎮|0
أرسل صورتي لمن لا أعرفه 📸|I send my photo to strangers 📸|1
ليست كل صورة حقيقية 🎭|Not every picture is real 🎭|0
أضغط على كل زر يلمع ✨|I tap every shiny button ✨|1
عنوان بيتي سر 🏠|My address is a secret 🏠|0
أخبئ عن أهلي رسالة مخيفة 🙈|I hide a scary message 🙈|1
أكون لطيفًا على الإنترنت 💛|I am kind online 💛|0
الكمبيوتر لا يخطئ أبدًا 💻|Computers are never wrong 💻|1
أرتاح من الشاشة وألعب 🏃|I take screen breaks and play 🏃|0`),kid:[],teen:[]});
const quizView=views.quiz;
views.quiz=()=>run?quizView():head("quiz")+`<div class="grid">${QUIZZES.map((q,i)=>(band()===0)===(q.id==="tiny")?`<div class="card"><h3>${t(q.name)}</h3><button data-act="start" data-v="${i}">${tx("ابدأ الاختبار","Start quiz")}</button></div>`:"").join("")}</div>`;
let shown=null,L1={},tick=null;
const wait=()=>Math.max(0,Math.ceil(((age<=12?45:30)*1000-(Date.now()-L1.t))/1000));
function paint(){const b=$("#ready");if(!b){clearInterval(tick);return}const s=wait();b.disabled=s>0;b.textContent=s>0?tx(`اقرأ الدرس… ${s} ث`,`Read the lesson… ${s}s`):tx("أنهيت القراءة، اسألني","I finished, ask me")}
const older=render;
render=()=>{if(age&&band()!==shown){shown=band();VIDEOS.splice(0,VIDEOS.length,...VSET[shown]);GAME.splice(0,GAME.length,...GSET[shown]);stop();P.v=P.s=0;G={i:0,score:0,pick:null}}
 older();clearInterval(tick);const p=location.hash.slice(1);
 document.querySelectorAll("main [data-i]").forEach(c=>{const i=+c.dataset.i;if(i&&!C.done["L-"+p+"-"+(i-1)]){c.removeAttribute("data-i");c.style.opacity=.55;c.querySelector("button:last-child").outerHTML=`<p>🔒 ${tx("أنهِ الدرس السابق أولًا","Finish the previous lesson first")}</p>`}});
 const f=$("main article [data-act=finish]");if(!f){if(!open)L1={};return}
 const k="L-"+open.p+"-"+open.i,ti=T.findIndex(x=>x[1]===$("main article .art").textContent),a=$("main article");
 if(L1.k!==k)L1={k,t:Date.now(),n:0,ask:false,msg:false};
 if(band()===0){const title=a.querySelector("h3,p").outerHTML;a.innerHTML=`<div class="art">${T[ti][1]}</div>${title}<p style="font-size:1.4rem">${TINY[ti][L]}</p>`;a.append(f)}
 if(C.done[k]){f.insertAdjacentHTML("afterend",` <button data-act="back">${tx("الدرس التالي","Next lesson")}</button>`);f.disabled=true;return}
 if(L1.ask){const l=band()===0?TINY[ti].slice(2):LQ[ti][L1.n%2].split("|"),o=[];for(let j=2;j<l.length;j+=2)o.push([l[j+L],j===2]);if(L1.n%3)o.reverse();else o.push(o.shift());
  f.outerHTML=`<h3>❓ ${l[L]}</h3>${o.map(x=>`<button class="opt" data-act="answer" data-v="${+x[1]}">${x[0]}</button>`).join("")}`;return}
 f.outerHTML=`${L1.msg?`<p role="status"><b>${tx("ليست صحيحة، اقرأ مرة أخرى.","Not right, read again.")}</b></p>`:""}<button id="ready" class="primary" data-act="ready"></button>`;paint();tick=setInterval(paint,1000)};
document.addEventListener("click",e=>{const b=e.target.closest("button"),a=b?.dataset.act;
 if(a==="ready"&&!wait()){L1.ask=true;render()}
 if(a==="answer"){L1.ask=false;if(b.dataset.v==="1"){earn(L1.k,50);earn("lesson",0)}else{L1.n++;L1.t=Date.now();L1.msg=true}render()}
 if(a==="rename"){L1={};open=null}});
render();
