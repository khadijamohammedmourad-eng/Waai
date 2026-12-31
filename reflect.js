// ✍️ «ماذا استفدت؟» + دروس طويلة + 📈 اختبار قبلي وبعدي
// أول 6 دروس في «المخاطر»: [فقرات عربية، ملخص إنجليزي]
const LONG=[
["التزييف العميق محتوى يصنعه الذكاء الاصطناعي ليبدو حقيقيًا: وجه يتحرك بكلام لم يقله صاحبه، أو صوت يقلّد شخصًا تعرفه. يتعلم البرنامج من الصور والتسجيلات المنشورة، وكلما زادت سهل التقليد.|خطورته أنه يستغل ثقتنا في أعيننا وآذاننا. قد يُستخدم لتشويه سمعة طالب، أو لخداع أسرة بمكالمة، أو لنشر خبر كاذب على لسان مسؤول.|احمِ نفسك بالسؤال عن المصدر الأول للمقطع، والبحث عنه في جهات موثوقة، وتقليل ما تنشره للعامة. وإذا استُهدف زميلك فلا تُعد النشر، بل احفظ الرابط وأبلغ شخصًا بالغًا.","Deepfakes are AI-made faces or voices that look real. Find the original source, post less publicly, and never reshare a fake of a classmate."],
["الخصوصية هي حقك في أن تقرر من يعرف معلوماتك. اسمك الكامل وعنوانك ومدرستك وصورتك قطع صغيرة، وإذا اجتمعت عند غريب استطاع أن يتتبعك أو ينتحل شخصيتك.|تضيع الخصوصية غالبًا بخطوات عادية: مسابقة تطلب بياناتك، أو تطبيق يطلب الوصول إلى صورك وموقعك، أو سؤال تكتبه لأداة ذكاء اصطناعي وفيه تفاصيل أسرتك.|قبل أي إرسال اسأل: هل أقبل أن يقرأ هذا شخص لا أعرفه؟ احذف الأسماء والأرقام، وراجع أذونات التطبيقات، واستأذن قبل رفع صورة أي إنسان.","Privacy is your right to decide who knows your details. Remove names and numbers, check app permissions and ask before uploading anyone’s photo."],
["المعلومة المضللة خبر خاطئ أو ناقص يبدو مقنعًا. بعضها يُنشر بقصد الخداع، وبعضها يعيد الناس نشره بحسن نية. والذكاء الاصطناعي قد يخترع تاريخًا أو كتابًا ويقوله بثقة.|انتبه للعنوان الصادم، وعبارة «انشر قبل الحذف»، وغياب اسم المصدر أو التاريخ، والصورة القديمة المقدمة على أنها جديدة.|اتبع ثلاث خطوات: توقف، ثم ابحث عن المصدر الأصلي، ثم قارن بجهة موثوقة ثانية. وإن نشرت خطأ فاحذفه وصححه بوضوح.","Misinformation is false news that sounds convincing, and AI can invent facts. Pause, find the original source, compare, and correct your mistakes."],
["الاحتيال محاولة لأخذ مالك أو بياناتك بالخداع. قد يأتي برسالة عن جائزة، أو رابط يشبه موقعًا معروفًا، أو صوت يقلّد قريبًا يطلب تحويلًا عاجلًا.|يعتمد المحتال على الاستعجال والخوف والطمع، ويطلب منك السرية حتى لا تسأل أحدًا. والذكاء الاصطناعي جعل رسائله خالية من الأخطاء.|لا تضغط الرابط، ولا ترسل رمز التحقق، واتصل بالشخص على رقمه المعروف. وإن دفعت بالفعل فأخبر أهلك فورًا ليتصلوا بالبنك ويبلغوا الرقم 108.","Scams use urgency, fear and greed. Do not tap links or share codes, call people on known numbers, and report to 108."],
["التحيز أن يعطي النظام نتائج غير عادلة لفئة من الناس. السبب أنه يتعلم من بيانات صنعها البشر، فإذا كانت ناقصة أو فيها أحكام مسبقة كررها.|مثال: أداة تفترض أن المهندس رجل دائمًا، أو تفهم لهجة ولا تفهم أخرى، أو تميز الوجوه بدقة أقل لدى بعض الناس.|لا تعامل الإجابة على أنها رأي محايد. اسأل: من غاب عن هذه الصورة؟ واطلب وجهة نظر أخرى، وأبلغ عن الإجابات المسيئة.","Bias means unfair results learned from unbalanced data. Do not treat answers as neutral; ask who is missing."],
["الاعتماد الزائد أن تطلب من الأداة ما تستطيع فعله بنفسك. في البداية يوفر الوقت، ثم تجد أنك لا تبدأ فقرة ولا تحل مسألة دونها.|العقل مثل العضلة: يقوى بالمحاولة. والامتحان والمقابلة والمواقف اليومية لن تنتظر أن تسأل تطبيقًا.|ضع قاعدة: أحاول عشر دقائق أولًا، ثم أطلب تلميحًا لا حلًا، ثم أشرح ما فهمته بكلماتي. وخصص وقتًا يوميًا بلا أدوات.","Over-reliance weakens your skills. Try for ten minutes first, ask for a hint not a solution, then explain it yourself."]];
// فحص الإجابة (قواعد بسيطة وليس ذكاءً اصطناعيًا)
const words=s=>norm(s).split(/[^a-z\u0621-\u064A]+/).filter(w=>w.length>3).map(w=>w.replace(/^(و|ب|ل)?ال/,""));
function judge(ans,lesson){const all=ans.trim().split(/\s+/),w=words(ans),L2=new Set(words(lesson));
 if(all.length<8)return tx("إجابتك قصيرة، اكتب 8 كلمات على الأقل.","Too short: write at least 8 words.");
 if(new Set(all).size<all.length*.6)return tx("فيها تكرار كثير.","Too much repetition.");
 if(all.length>9&&norm(lesson).includes(norm(ans.trim())))return tx("هذا نسخ من الدرس، اكتبها بأسلوبك.","Copied from the lesson: use your own words.");
 if(new Set(w.filter(x=>L2.has(x))).size<2)return tx("إجابتك لا ترتبط بموضوع الدرس. اذكر فكرة تعلمتها منه.","Not linked to the lesson. Mention an idea you learned.");
 return ""}
let ref="",why="",text="";
// قبلي/بعدي: سؤال|Q|الصحيح|right|خطأ|wrong
const PP=[`وصلك مقطع صادم؟|A shocking clip?|أتحقق من مصدره|Check the source|أنشره|Share it
رمز التحقق يُعطى لمن؟|Who gets your code?|لا أحد|Nobody|الدعم الفني|Support
أداة أعطتك معلومة؟|AI gives a fact?|أقارنها بمصدر موثوق|Compare a source|أنقلها مباشرة|Copy it
قبل رفع صورة صديق؟|Before uploading a friend’s photo?|أستأذنه|Ask him|أرفعها|Upload it
من يبتزك تعامله كيف؟|A blackmailer?|لا أدفع وأبلغ|Do not pay, report|أدفع ليسكت|Pay`,`صوت قريبك يطلب مالًا؟|A relative’s voice asks money?|أتصل برقمه المعروف|Call him back|أحول فورًا|Send it
أي كلمة مرور أقوى؟|Stronger password?|طويلة ومختلفة|Long and unique|اسمي وسنة ميلادي|Name and year
خبر يقول انشر قبل الحذف؟|“Share before deleted”?|أشك وأتحقق|Doubt and check|أنشره بسرعة|Share fast
ماذا لا تكتب لروبوت المحادثة؟|Never type to a chatbot?|عنواني|My address|سؤال علمي|A science question
وجدت صورة مفبركة لزميل؟|A fake of a classmate?|لا أنشرها وأخبر بالغًا|Do not share, tell an adult|أرسلها للمجموعة|Post it`].map(s=>s.split("\n").map(l=>l.split("|")));
let PR=store.get("waai-pp",{}),pi=null;
NAV.splice(NAV.findIndex(n=>n[0]==="help"),0,["measure","قياس التعلم","Progress"]);
const lessons=()=>Object.keys(C.done).filter(k=>k.startsWith("L-")).length;
views.measure=()=>{if(pi){const q=PP[pi.s][pi.i],o=[[q[2+L],1],[q[4+L],0]];if(pi.i%2)o.reverse();return head("measure")+`<h3>${pi.i+1}/5 · ${q[L]}</h3>${o.map(x=>`<button class="opt" data-act="pp" data-v="${x[1]}">${x[0]}</button>`).join("")}`}
 const b=PR[0],a=PR[1],row=(n,v)=>`<p>${n}: <b>${v??"—"}${v==null?"":"%"}</b><progress max="100" value="${v||0}"></progress></p>`;
 return head("measure")+row(tx("قبل الدروس","Before"),b)+row(tx("بعد الدروس","After"),a)+(b==null?`<button class="primary" data-act="ppstart" data-v="0">${tx("ابدأ الاختبار القبلي","Start the pre-test")}</button>`:a!=null?`<p>${tx("الفرق","Change")}: <b>${a-b>0?"+":""}${a-b}%</b></p>`:lessons()<3?`<p>${tx("أنهِ 3 دروس ليفتح الاختبار البعدي.","Finish 3 lessons to unlock the post-test.")} (${lessons()}/3)</p>`:`<button class="primary" data-act="ppstart" data-v="1">${tx("ابدأ الاختبار البعدي","Start the post-test")}</button>`)};
const prior=render;
render=()=>{prior();const a=$("main article");if(!a||!a.querySelector(".art")||!open||band()===0)return;
 const l=location.hash==="#risks"&&LONG[open.i];
 if(l){let el=a.querySelectorAll("h3")[1];while(el&&!el.matches("button,[role=status]")&&!el.textContent.startsWith("❓")){const n=el.nextElementSibling;el.remove();el=n}
  const html=L?`<p>${l[1]}</p>`:l[0].split("|").map(x=>`<p>${x}</p>`).join("");el?el.insertAdjacentHTML("beforebegin",html):a.insertAdjacentHTML("beforeend",html)}
 const h=[...a.querySelectorAll("h3")].find(x=>x.textContent.startsWith("❓"));
 text=[...a.querySelectorAll("p:not([role]),h3")].map(x=>x.textContent).join(" ");
 if(!h)return;h.remove();a.querySelectorAll("[data-act=answer]").forEach(x=>x.remove());
 a.insertAdjacentHTML("beforeend",`<h3>✍️ ${tx("ماذا استفدت من هذا الدرس؟","What did you learn?")}</h3><textarea id="ref" rows="4" dir="auto">${esc(ref)}</textarea>${why?`<p role="status"><b>${why}</b></p>`:""}<button class="primary" data-act="reflect">${tx("أرسل","Send")}</button>`)};
document.addEventListener("input",e=>{if(e.target.id==="ref")ref=e.target.value});
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-i]"),a=b?.dataset.act;if(!b)return;
 if(b.dataset.i||a==="back"){ref=why="";render()}
 if(a==="reflect"){why=judge(ref,text);if(!why){earn(L1.k,50);earn("lesson",0);L1.ask=false;ref=""}render()}
 if(a==="ppstart"){pi={s:+b.dataset.v,i:0,n:0};render()}
 if(a==="pp"&&pi){pi.n+=+b.dataset.v;if(++pi.i===5){PR[pi.s]=pi.n*20;store.set("waai-pp",PR);pi=null}render()}
 if(a==="rename"){PR={};store.set("waai-pp",PR);pi=null;ref=why=""}});
// 🙈 إخفاء الدرس وقت السؤال
const shownAll=render;
render=()=>{shownAll();const a=$("main article"),q=a&&a.querySelector("#ref,[data-act=answer]");if(!q||!L1.ask)return;
 const title=a.querySelector("h3");
 [...a.children].forEach(el=>{el.hidden=!(el===title||el.matches(".art,textarea,[data-act=answer],[data-act=reflect],[role=status]")||/^(❓|✍️)/.test(el.textContent))});
 a.insertAdjacentHTML("beforeend",` <button data-act="reread">${tx("أعد قراءة الدرس","Read the lesson again")}</button>`)};
document.addEventListener("click",e=>{if(e.target.closest("button")?.dataset.act==="reread"){L1.ask=false;L1.t=Date.now();render()}});
render();
