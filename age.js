// 👥 التعامل حسب العمر: 0 طفل (12 وأقل) · 1 مراهق (13–17) · 2 كبير (18+)
const group=()=>age<=12?0:age<=17?1:2;
const AGE=[
{name:["ركن الأطفال 🧒","Kids corner 🧒"],
hello:["يا بطل! لو حاجة على النت خوفتك أو ضايقتك، قول لماما أو بابا على طول. انت مش هتتلام.","Hi champion! If something online scares or upsets you, tell mum or dad right away. You will not be blamed."],
start:[["video","شوف فيديو","Watch a video"],["game","العب","Play"],["learn","اتعلم","Learn"]],
tips:[["اسأل أهلك قبل تنزيل أي لعبة.","Ask family before installing a game."],["لا تقل اسم مدرستك لمن لا تعرفه.","Do not tell strangers your school."],["لا ترسل صورتك لأحد دون أهلك.","Do not send your photo without family."]],
lesson:["ببساطة: لا تصدق كل شيء، ولا تعط معلوماتك لغريب، واحكِ لأهلك.","Simply: do not believe everything, keep your details from strangers and tell your family."],
chat:["اعمل حاجة واحدة دلوقتي: نادي ماما أو بابا ووريهم الرسالة.","Do one thing now: call mum or dad and show them."]},
{name:["ركن الشباب 🎓","Teen corner 🎓"],
hello:["استخدم الذكاء الاصطناعي علشان تفهم مش علشان تنقل، وخد بالك من سمعتك الرقمية.","Use AI to understand, not to copy, and look after your digital reputation."],
start:[["quiz","اختبر نفسك","Test yourself"],["risks","المخاطر","Risks"],["tasks","مهامك","Your tasks"]],
tips:[["ما تنشره اليوم قد يُرى بعد سنوات.","What you post today may be seen years later."],["لا تستخدم الأداة في امتحان أو واجب دون إذن.","Do not use AI in exams or homework without permission."],["ادعم زميلك المتعرض للتنمر ولا تشارك فيه.","Support a bullied classmate; never join in."]],
lesson:["لك أنت: فكّر في أثر تصرفك على نفسك وزملائك، واطلب مساعدة شخص بالغ عند أي تهديد.","For you: think how your actions affect you and classmates, and get an adult’s help with any threat."],
chat:["ومتواجهش ده لوحدك: اختار شخص كبير بتثق فيه واحكيله النهارده.","Do not face this alone: tell a trusted adult today."]},
{name:["ركن أولياء الأمور والمعلمين 👨‍👩‍👧","Parents and teachers 👨‍👩‍👧"],
hello:["دورك مهم: استمع دون لوم، واتفق مع أبنائك على قواعد واضحة للإنترنت.","Your role matters: listen without blame and agree clear online rules with children."],
start:[["risks","تعرّف على المخاطر","Know the risks"],["safety","دليل الأمان","Safety guide"],["help","طلب مساعدة","Get help"]],
tips:[["لا تعاقب الطفل لأنه أبلغ عن مشكلة.","Never punish a child for reporting a problem."],["راجع أعمار التطبيقات وإعدادات الخصوصية معهم.","Check age limits and privacy settings together."],["كن قدوة في استخدام الهاتف.","Model healthy phone use."]],
lesson:["لولي الأمر والمعلم: ناقش هذا الموضوع بمثال من الحياة، واسأل الطفل ماذا يفعل لو حدث له.","For parents and teachers: discuss a real example and ask the child what they would do."],
chat:["لو المشكلة تخص طفلًا: طمّنه ولا تلمه، واحتفظ بالدليل، وأبلغ الجهة المختصة.","If it concerns a child: reassure without blame, keep proof and report it."]}];
const oldHome=views.home,oldTips=views.tips,oldReply=reply;
views.home=()=>{const A=AGE[group()];return `<div class="card"><h3>${t(A.name)}</h3><p>${t(A.hello)}</p>${A.start.map(s=>`<a class="btn" href="#${s[0]}">${s[1+L]}</a> `).join("")}</div>`+oldHome()};
views.tips=()=>{const A=AGE[group()];return `<div class="card"><h3>${t(A.name)}</h3>${A.tips.map(x=>`<p>⭐ ${x[L]}</p>`).join("")}</div>`+oldTips()};
reply=q=>{const r=oldReply(q);if(!R.some(x=>x[0].test(norm(q))))return r;const c=AGE[group()].chat;return[r[0]+" "+c[0],r[1]+" "+c[1]]};
const aged=render;render=()=>{aged();document.documentElement.style.fontSize=age&&group()===0?"115%":"";
 const f=$("main article [data-act=finish]");if(f&&age)f.insertAdjacentHTML("beforebegin",`<p><b>${t(AGE[group()].name)}:</b> ${t(AGE[group()].lesson)}</p>`)};
render();
