// ❓ بنك الأسئلة: يختار 10 عشوائيًا حسب العمر ويقدّم غير المكرر أولًا + زر «أنهيت»
window.lessonDone=()=>open&&C.done["L-"+open.p+"-"+open.i];
document.addEventListener("click",e=>{if(e.target.closest("button")?.dataset.act==="finish"&&open){earn("L-"+open.p+"-"+open.i,50);earn("lesson",0);render()}});
// السطر: سؤال|Q|الصحيح|right|خطأ|wrong|خطأ|wrong
const mc=s=>s.trim().split("\n").map(l=>{const a=l.split("|");return[[a[0],a[1]],[[a[2],a[3]],[a[4],a[5]],[a[6],a[7]]],0,[a[2],a[3]]]});
// السطر: عبارة|Statement|0 صح أو 1 خطأ
const tf=s=>s.trim().split("\n").map(l=>{const a=l.split("|");return[[a[0],a[1]],YN,+a[2],+a[2]?["العبارة خاطئة.","The statement is false."]:["العبارة صحيحة.","The statement is true."]]});
const sc=s=>tf(s).map(q=>[q[0],SAFE,q[2],q[2]?["غير آمن.","Unsafe."]:["آمن.","Safe."]]);
const FILL={all:mc(`
أكمل: المقطع المزيف الذي يصنعه الذكاء الاصطناعي يسمى ......|Complete: a fake AI-made video is a ......|تزييفًا عميقًا|deepfake|جدار حماية|firewall|متصفحًا|browser
أكمل: لا تشارك رمز ...... مع أحد|Complete: never share your ...... code|التحقق|verification|البلد|country|البريدي|postal
أكمل: قبل نشر خبر يجب أن ...... منه|Complete: before sharing news you must ...... it|تتحقق|verify|تضحك|laugh at|تنسخ|copy
أكمل: رسائل سرقة البيانات تسمى ......|Complete: messages that steal data are ......|تصيدًا|phishing|تحديثًا|updates|تخزينًا|backups
أكمل: عند الابتزاز لا ...... للمبتز|Complete: if blackmailed, never ...... the blackmailer|تدفع|pay|تبلّغ عن|report|تحظر|block
أكمل: رقم مباحث الإنترنت في مصر ......|Complete: Egypt’s internet police number is ......|108|108|140|140|180|180
أكمل: كلمة المرور القوية تكون ......|Complete: a strong password is ......|طويلة ومختلفة|long and unique|اسمك|your name|تاريخ ميلادك|your birthday
أكمل: قبل تصوير زميلك يجب أن ......|Complete: before photographing a classmate you must ......|تستأذنه|ask him|تفاجئه|surprise him|تتجاهله|ignore him`),
kid:mc(`
أكمل: إذا أزعجني أحد على الإنترنت أخبر ......|Complete: if someone bothers me online I tell ......|أهلي|my family|الغريب|a stranger|لا أحد|nobody
أكمل: عنوان بيتي معلومة ......|Complete: my home address is ......|خاصة|private|عامة|public|للمزاح|a joke
أكمل: روبوت المحادثة ...... إنسانًا|Complete: a chatbot is ...... a person|ليس|not|دائمًا|always|أفضل من|better than
أكمل: أحل واجبي ...... أولًا|Complete: I try my homework ...... first|بنفسي|myself|بالنسخ|by copying|بالأداة|with AI
أكمل: لا أقبل صداقة ......|Complete: I do not accept requests from ......|الغرباء|strangers|أمي|my mum|معلمي|my teacher
أكمل: اللعبة التي تطلب كلمة مروري ......|Complete: a game asking for my password is ......|مريبة|suspicious|ممتعة|fun|آمنة|safe`),
teen:mc(`
أكمل: ظلم النموذج لفئة معينة يسمى ......|Complete: unfairness of a model to a group is ......|تحيزًا|bias|تشفيرًا|encryption|ضغطًا|compression
أكمل: اختلاق الأداة لمعلومة يسمى ......|Complete: a tool inventing facts is called ......|هلوسة|hallucination|مزامنة|syncing|أرشفة|archiving
أكمل: استغلال الثقة لسرقة المعلومات يسمى ...... اجتماعية|Complete: tricking trust to steal data is social ......|هندسة|engineering|خدمة|service|دراسة|study
أكمل: ما تتركه من أثر على الإنترنت هو ...... الرقمية|Complete: the trail you leave online is your digital ......|بصمتك|footprint|ساعتك|clock|شاشتك|screen
أكمل: نقل عمل غيرك ونسبته لك ......|Complete: presenting others’ work as yours is ......|سرقة أدبية|plagiarism|تعاون|teamwork|مراجعة|revision
أكمل: التحقق بخطوتين يضيف طبقة ......|Complete: two-step verification adds a layer of ......|حماية|protection|إعلانات|adverts|بطء|delay`)};
const WHY={all:mc(`
علّل: لا نصدق كل فيديو نراه|Why not believe every video?|لأنه قد يكون مزيفًا|It may be faked|لأنه قصير دائمًا|It is always short|لأنه ملون|It is in colour
علّل: نتحقق من إجابة الذكاء الاصطناعي|Why check AI answers?|لأنه قد يخطئ بثقة|It can be confidently wrong|لأنه بطيء|It is slow|لأنه لا يكتب|It cannot write
علّل: لا نشارك كلمة المرور|Why not share passwords?|لحماية الحساب من السرقة|To protect the account|لأنها طويلة|They are long|لأنها تُنسى|They are forgotten
علّل: نحفظ دليل الابتزاز|Why keep proof of blackmail?|ليساعد في البلاغ|It supports the report|لننشره|To post it|لنرد به|To answer back
علّل: نستأذن قبل نشر صورة أحد|Why ask before posting someone’s photo?|احترامًا لخصوصيته|To respect privacy|لتكبير الصورة|To enlarge it|لتوفير الإنترنت|To save data
علّل: الاعتماد الزائد على الأداة مضر|Why is over-reliance harmful?|لأنه يضعف التفكير|It weakens thinking|لأنه يشحن الهاتف|It charges the phone|لأنه يزيد الدرجات|It raises marks
علّل: نحدّث التطبيقات|Why update apps?|لسد الثغرات الأمنية|To fix security holes|لتغيير اللون فقط|Only to change colour|لحذف الأصدقاء|To delete friends
علّل: لا نعيد نشر الشائعة|Why not reshare rumours?|لأنها قد تؤذي الناس|They can hurt people|لأنها قديمة دائمًا|They are always old|لأنها قصيرة|They are short`),
kid:mc(`
علّل: لا أكلم الغرباء على الإنترنت|Why not chat with strangers?|قد يكذبون عن هويتهم|They may lie about who they are|لأنهم بعيدون|They are far|لأن الشاشة صغيرة|The screen is small
علّل: أخبر أهلي بما يخيفني|Why tell family what scares me?|ليحموني ويساعدوني|So they can protect me|ليأخذوا لعبتي|To take my toy|لأنام متأخرًا|To sleep late
علّل: لا أضغط على رابط الهدية|Why not tap a gift link?|قد يكون خدعة|It may be a trick|لأن الهدايا ثقيلة|Gifts are heavy|لأنه أزرق|It is blue
علّل: أقلل وقت الشاشة|Why limit screen time?|لصحتي ونومي|For health and sleep|ليزيد الإعلان|For more adverts|لتسخن البطارية|To heat the battery
علّل: لا أسخر من زميل|Why not mock a classmate?|لأن ذلك يؤذيه|It hurts them|لأنه طويل|They are tall|لأن المعلم مشغول|The teacher is busy
علّل: أذاكر بعقلي|Why study with my own mind?|لأتعلم وأتذكر|To learn and remember|لأكتب أقل|To write less|لأقفل الكتاب|To shut the book`),
teen:mc(`
علّل: تنحاز بعض النماذج|Why are some models biased?|لأن بيانات تدريبها غير متوازنة|Their training data is unbalanced|لأن لها مشاعر|They have feelings|لأن الشاشة كبيرة|Screens are large
علّل: الشبكة العامة خطرة للدفع|Why is public Wi-Fi risky for payments?|قد تُعترض البيانات|Data may be intercepted|لأنها مجانية دائمًا|It is always free|لأنها سريعة|It is fast
علّل: دفع المال للمبتز لا يحل المشكلة|Why does paying a blackmailer fail?|لأنه غالبًا يطلب المزيد|They usually ask for more|لأن البنك مغلق|Banks are closed|لأنه يحذف كل شيء|They delete everything
علّل: بصمتك الرقمية مهمة|Why does your digital footprint matter?|قد يراها غيرك لسنوات|Others may see it for years|لأنها تختفي فورًا|It vanishes at once|لأنها سرية دائمًا|It is always secret
علّل: ذكر الاستعانة بالأداة واجب|Why say you used AI?|للأمانة والشفافية|Honesty and openness|لإطالة البحث|To lengthen the essay|لإرضاء التطبيق|To please the app
علّل: كلمة مرور واحدة لكل الحسابات خطر|Why is one password everywhere risky?|اختراق حساب يفتح الباقي|One breach opens the rest|لأنها سهلة الكتابة فقط|It is just easy to type|لأنها تبطئ الهاتف|It slows the phone`)};
const EXTRA=[
{kid:mc(`
أين أحتفظ بكلمة مروري؟|Where should my password stay?|سرًا ومع أهلي|Secret, with family|في المنشورات|In posts|مع أصدقاء اللعبة|With gaming friends
ماذا أفعل إذا ظهرت صورة مخيفة؟|A scary picture appears. What now?|أغلقها وأخبر أهلي|Close it and tell family|أرسلها لأصدقائي|Send it to friends|أخفي الأمر|Hide it
أي معلومة يمكن مشاركتها؟|Which can be shared?|لوني المفضل|My favourite colour|عنوان بيتي|My address|رقم أبي|Dad’s number
من يساعدني في مشكلة على الإنترنت؟|Who helps with an online problem?|أهلي أو معلمي|Family or teacher|غريب|A stranger|صاحب المشكلة|The troublemaker`),
teen:mc(`
ما الهندسة الاجتماعية؟|What is social engineering?|خداع الناس لكشف معلومات|Tricking people into revealing data|بناء الجسور|Building bridges|تصميم التطبيقات|App design
أفضل رد على رسالة تهديد؟|Best response to a threat?|حفظ الدليل والإبلاغ|Save proof and report|التهديد المضاد|Threaten back|حذف كل شيء|Delete everything
كيف تكشف مصدر صورة؟|How to trace an image?|البحث العكسي عن الصور|Reverse image search|تكبيرها فقط|Just zoom|عدد الإعجابات|Count likes
ما فائدة مدير كلمات المرور؟|What does a password manager do?|يحفظ كلمات قوية مختلفة|Stores strong unique passwords|ينشرها|Publishes them|يلغي الأمان|Removes security`)},
{kid:tf(`
أشارك كلمة مروري مع صديقي المقرب.|I share my password with my best friend.|1
أستأذن أهلي قبل تنزيل لعبة.|I ask family before installing a game.|0
كل من يقول إنه طفل هو طفل.|Everyone who says they are a child is one.|1
أغلق الكاميرا حين لا أحتاجها.|I turn the camera off when not needed.|0
الروبوت يعرف كل شيء.|A robot knows everything.|1
أخبر أهلي إذا طلب غريب صورتي.|I tell family if a stranger asks for my photo.|0`),
teen:tf(`
وضع التصفح الخفي يجعلك مجهولًا تمامًا.|Incognito makes you fully anonymous.|1
البحث العكسي يساعد في كشف الصور المضللة.|Reverse search helps expose misleading images.|0
الحذف يضمن اختفاء المنشور للأبد.|Deleting guarantees a post is gone forever.|1
الأذونات الزائدة خطر على الخصوصية.|Excess permissions threaten privacy.|0
كثرة المشاركات دليل صحة الخبر.|Many shares prove news is true.|1
نشر صور مزيفة لشخص قد يعرضك للمساءلة.|Posting fake images can get you prosecuted.|0`)},
{kid:sc(`
لاعب لا تعرفه يطلب رقم هاتفك.|An unknown player asks for your number.|1
تري أمك رسالة غريبة.|You show mum a strange message.|0
تقول اسم مدرستك لغريب.|You tell a stranger your school.|1
تلعب لعبة اختارها أهلك لعمرك.|You play an age-suitable game chosen with family.|0`),
teen:sc(`
ترسل صورة بطاقتك لصفحة مسابقة.|You send your ID photo to a contest page.|1
تراجع الأجهزة المسجلة في حسابك.|You review signed-in devices.|0
تحمّل نسخة مقرصنة من تطبيق.|You download a pirated app.|1
تقرأ سياسة الخصوصية قبل التسجيل.|You read the privacy policy before signing up.|0`)}];
const BASE=QUIZZES.map((q,i)=>({all:q.q,...EXTRA[i]}));
QUIZZES.push({id:"fill",name:["أكمل","Complete"],q:FILL.all},{id:"why",name:["علّل","Explain why"],q:WHY.all});
BASE.push(FILL,WHY);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function draw(k){const B=BASE[k],pool=[...B.all,...(age<=12?B.kid:B.teen)],id=QUIZZES[k].id,S=store.get("waai-seen",{});
 let seen=S[id]||[];const fresh=mix(pool.filter(q=>!seen.includes(q[0][0]))),pick=[...fresh,...mix(pool.filter(q=>seen.includes(q[0][0])))].slice(0,10);
 seen=fresh.length<=10?pick.map(q=>q[0][0]):[...seen,...pick.map(q=>q[0][0])];S[id]=seen;store.set("waai-seen",S);
 QUIZZES[k].q=mix(pick).map(q=>{if(q[1]===YN||q[1]===SAFE)return q;const o=mix(q[1]);return[q[0],o,o.indexOf(q[1][q[2]]),q[3]]})}
const before=render;render=()=>{if(run&&!run.drawn){draw(run.k);run.drawn=true}before()};
render();
