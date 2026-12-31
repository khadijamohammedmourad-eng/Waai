// 📖 الدروس + 🆘 طلب المساعدة (مساعد بردود جاهزة، لا يُرسل أو يحفظ الرسائل)
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u0652]/g,"");
// الدرس: [كلمات, رسومات, [ما المشكلة], [ماذا تفعل], [كيف تساعد زميلك]]
const T=[
[/تزييف|صور|صوت|فيديو|مزيف/,"🎭📱🔍",["قد تُصنع صور وأصوات تبدو حقيقية وليست كذلك. مثال: مقطع لزميل يقول كلامًا لم يقله.","Images and voices can look real but be fake, such as a clip of a classmate saying words they never said."],["لا تصدق ولا تنشر قبل التأكد من المصدر الأصلي. استأذن قبل استخدام صورة أي شخص.","Do not believe or share until you find the original source. Ask before using anyone’s picture."]],
[/تنمر|ابتزاز|ايذاء|مسيئ|احظر|غرباء/,"🛑🤝💙",["الإساءة أو التهديد عبر الإنترنت ليس مزاحًا، وقد يكون جريمة. والخطأ ليس خطأ الضحية.","Online abuse or threats are not jokes and may be crimes. It is not the victim’s fault."],["لا ترد ولا تدفع، احتفظ بالدليل، احظر وأبلغ، وأخبر شخصًا بالغًا.","Do not reply or pay, keep evidence, block, report and tell an adult."]],
[/كلمه|مرور|تحقق بخطوتين|رمز|شاشه|اخرج|الخروج|شبكه|تطبيق|مواقع|حدث|احتياط|كاميرا/,"🔐💻🛡️",["الحسابات والأجهزة الضعيفة تسهّل سرقة صورك ورسائلك.","Weak accounts and devices make it easy to steal your photos and messages."],["استخدم كلمة مرور طويلة مختلفة، وفعّل التحقق بخطوتين، وحدّث جهازك.","Use long different passwords, two-step verification and updates."]],
[/احتيال|مال|رابط|جائزه|وهمي|شخصيه/,"🎣📩⚠️",["المحتال يستعجلك أو يغريك بجائزة ليأخذ مالك أو بياناتك.","Scammers rush you or tempt you with prizes to take money or data."],["لا تضغط الروابط ولا ترسل رموزًا. تأكد من الشخص بطريقة أخرى.","Do not tap links or send codes. Confirm identity another way."]],
[/خصوصيه|بيانات|رقم|عنوان|استاذن|موافق/,"🔒🪪🙈",["بياناتك وصورك قد تُحفظ أو تُنشر بعد إرسالها.","Your data and photos may be stored or shared once sent."],["احذف الأسماء والأرقام قبل الكتابة، وراجع إعدادات الخصوصية.","Remove names and numbers first and check privacy settings."]],
[/خبر|مضلل|اشاع|مصدر|اتحقق|التحقق|تحيز|خاطئ|خاطئه|هلوس|انشر/,"📰🔎✅",["ليس كل ما تقرأه أو يقوله الذكاء الاصطناعي صحيحًا، وقد يكون منحازًا.","Not everything you read or AI says is true, and it can be biased."],["اسأل: من قال؟ متى؟ وقارن بمصدرين موثوقين.","Ask who said it and when, then compare two trusted sources."]],
[/مذاكر|دراس|تعليم|غش|امتحان|اتعلم|صادق|امانه|استعان|اعتماد|مدرس|حقوق|اصحاب/,"📚✍️🌟",["الأداة تساعدك على الفهم، لكن نسخ الإجابة يضيّع تعلمك وقد يكون غشًا.","The tool can help you understand, but copying wastes learning and may be cheating."],["حاول أولًا، اطلب شرحًا، اكتب بأسلوبك، واذكر أنك استعنت بالأداة.","Try first, ask for explanations, write your own words and say you used it."]],
[/./,"🤖🧠💡",["الذكاء الاصطناعي أداة تتعلم من البيانات. مفيدة جدًا لكنها تخطئ.","AI is a tool that learns from data. It is very useful but makes mistakes."],["استخدمه بوعي: اسأل بوضوح، وراجع الإجابة، واحمِ بياناتك.","Use it mindfully: ask clearly, check answers and protect your data."]]];
const PEER=["اسمعه بهدوء دون لوم، لا تنشر ما حدث له، ساعده في حفظ الدليل، واذهبا معًا إلى شخص بالغ تثقان به.","Listen without blame, keep it private, help save evidence and go together to a trusted adult."];
let open=null;
// الأرقام: [رقم, الوصف]
const NUMS=[["108","مباحث الإنترنت (مكافحة جرائم المعلومات)","Internet crime police"],["16000","خط نجدة الطفل (لمن هم دون 18)","Child helpline (under 18)"],["122","شرطة النجدة","Police emergency"],["123","الإسعاف","Ambulance"]];
const contacts=()=>`<div class="card">${NUMS.map(n=>`<p>📞 <a href="tel:${n[0]}"><b>${n[0]}</b></a> ${n[1+L]}</p>`).join("")}<p>💬 ${tx("واتساب نجدة الطفل","Child helpline WhatsApp")}: <b dir="ltr">01102121600</b></p><p>📍 ${tx("في سوهاج: وحدة مباحث الإنترنت بمديرية أمن سوهاج، أو أقرب قسم شرطة، ومعك ولي أمرك.","In Sohag: the internet crime unit at Sohag Security Directorate, or the nearest police station, with a parent.")}</p></div>`;
const R=[
[/انتحر|انتحار|اموت|اذي نفسي|اقتل نفسي|مش عايز اعيش|مش عايزه اعيش|انهي حياتي|suicid|kill myself|hurt myself|want to die/,["أنا آسف أنك تتألم هكذا، وسلامتك أهم من أي شيء. لا تبقَ وحدك الآن: اذهب فورًا إلى أحد أهلك أو شخص بالغ وقل له: «أنا في خطر ومحتاجك». اتصل بالإسعاف 123، أو بنجدة الطفل 16000.","I am sorry you are in this much pain, and your safety matters most. Do not stay alone: go to a family member or adult now and say “I am not safe and I need you”. Call ambulance 123 or the child helpline 16000."]],
[/هدد|تهديد|بيهدد|ابتز|ابتزاز|فضيح|صوري|threat|blackmail/,["أنت لست المذنب. ١) لا تدفع ولا ترسل أي صور أخرى. ٢) لا تتفاوض ولا ترد. ٣) صوّر الرسائل واسم الحساب ورابطه قبل الحظر. ٤) أخبر ولي أمرك الآن. ٥) اتصلوا بمباحث الإنترنت 108. وإن كان هناك خطر مباشر فاتصلوا بـ 122.","It is not your fault. 1) Do not pay or send more images. 2) Do not negotiate or reply. 3) Screenshot messages and the account link, then block. 4) Tell a parent now. 5) Call internet police 108. If in immediate danger call 122."]],
[/اختراق|هكر|اتهكر|سرق حساب|حسابي|الباسورد|hack/,["غيّر كلمة المرور من جهاز آمن، وسجّل الخروج من كل الأجهزة، وفعّل التحقق بخطوتين، ونبّه أصدقاءك. وإن استُخدم الحساب في ابتزاز أو نصب فاتصل بـ 108.","Change your password on a safe device, sign out everywhere, turn on two-step verification and warn friends. If it is used for blackmail or fraud, call 108."]],
[/نصب|احتيال|فلوس|تحويل|رابط|scam|money/,["لا ترسل المزيد. أخبر ولي أمرك، واتصلوا بالبنك أو خدمة المحفظة فورًا، واحتفظوا بالإيصالات، وأبلغوا 108.","Send nothing more. Tell a parent, contact the bank or wallet service at once, keep receipts and report to 108."]],
[/تزييف|مفبرك|متركب|فيديو|صوره|fake/,["احتفظ بنسخة من الدليل والرابط دون إعادة نشره، وأبلغ المنصة لحذفه، وأخبر ولي أمرك، وأبلغوا 108.","Keep the link and proof without resharing, report it to the platform, tell a parent and report to 108."]],
[/تنمر|بيضايق|شتيم|سخريه|bully/,["ما يحدث ليس ذنبك. لا ترد، احفظ الدليل، احظر وأبلغ، وأخبر معلمك أو الأخصائي الاجتماعي أو أهلك.","This is not your fault. Do not reply, save proof, block and report, and tell a teacher, counsellor or family."]]];
let reply=q=>{const n=norm(q),r=R.find(x=>x[0].test(n));return r?r[1]:["أنا مساعد بردود جاهزة وقد لا أفهم كل شيء. هل هو تهديد، اختراق، نصب، صورة مزيفة أم تنمر؟ وتحدث مع شخص بالغ تثق به، وعند الخطر اتصل بالأرقام أدناه.","I only have ready answers and may not understand. Is it a threat, hacking, a scam, a fake image or bullying? Talk to a trusted adult, and in danger call the numbers below."]};
let chat=[];
NAV.push(["help","طلب مساعدة","Get help"]);
views.help=()=>head("help")+`<p>${tx("للطلاب والمعلمين وأولياء الأمور. هذا المساعد برنامج بردود جاهزة وليس إنسانًا، ورسالتك لا تصل إلى أي شخص. عند الخطر اتصل مباشرة.","For students, teachers and parents. This is an automated helper, not a person, and nobody receives your message. In danger, call directly.")}</p>${chat.map(q=>`<p class="me">${esc(q)}</p><p class="bot" role="status">🤖 ${reply(q)[L]}</p>`).join("")}<input id="msg" dir="auto" maxlength="300" aria-label="message" value="${esc(msg)}" placeholder="${tx("اكتب مشكلتك هنا","Describe your problem")}"><button class="primary" data-act="send">${tx("إرسال","Send")}</button>${contacts()}`;
const gated=render;
render=()=>{gated();const p=location.hash.slice(1);
 if(p==="help"){$("main").innerHTML=views.help();return}
 if($("nav").hidden)return;
 if(!["learn","risks","use","safety","charter"].includes(p))return;
 const cs=[...document.querySelectorAll("main .grid .card")];
 if(open&&open.p===p){const c=cs[open.i].cloneNode(true),n=norm(c.textContent),ar=CARDS[p]?CARDS[p][open.i].slice(1).map(x=>x[0]).join(" "):LISTS[p][open.i][0],d=T.find(x=>x[0].test(norm(ar)));
  $("main").innerHTML=`<button data-act="back">${tx("رجوع","Back")}</button><article class="card"><div class="art">${d[1]}</div>${c.innerHTML}<h3>📖 ${tx("الدرس","Lesson")}</h3><p>${d[2][L]}</p>${((window.MORE||[])[T.indexOf(d)]||[]).map(x=>`<p>${x[L]}</p>`).join("")}<h3>✅ ${tx("ماذا تفعل؟","What to do")}</h3><p>${d[3][L]}</p><h3>🤝 ${tx("كيف تساعد زميلك؟","How to help a classmate")}</h3><p>${PEER[L]}</p><button class="primary" data-act="finish">${window.lessonDone&&lessonDone()?tx("✔ أنهيت هذا الدرس","✔ Lesson finished"):tx("أنهيت +50 🪙","I finished +50 🪙")}</button></article>`;return}
 cs.forEach((c,i)=>{c.dataset.i=i;c.insertAdjacentHTML("beforeend",`<button>📖 ${tx("اقرأ الدرس","Read lesson")}</button>`)})};
let msg="";
document.addEventListener("input",e=>{if(e.target.id==="msg")msg=e.target.value});
const send=()=>{if(msg.trim()){chat=[...chat,msg.trim()].slice(-5);msg="";render()}};
document.addEventListener("click",e=>{const c=e.target.closest("[data-i]"),a=e.target.closest("button")?.dataset.act;
 if(c){open={p:location.hash.slice(1),i:+c.dataset.i};render();scrollTo(0,0)}
 if(a==="back"){open=null;render()}
 if(a==="send")send()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="msg")send()});
addEventListener("hashchange",()=>{open=null;render()});
render();
