// كل نص على الصورة [عربي, English]
const NAV=[["home","الرئيسية","Home"],["learn","تعلّم","Learn"],["risks","المخاطر","Risks"],["use","المسؤولية","Responsibility"],["safety","الأمان","Safety"],["charter","الميثاق","Charter"],["quiz","الاختبارات","Quizzes"],["stats","النتائج","Results"],["qr","رمز QR","QR code"]];
// [أيقونة, [عنوان], [شرح]]
const CARDS={
learn:[
["🧠",["ما الذكاء الاصطناعي؟","What is AI?"],["برامج تتعلم الأنماط من بيانات كثيرة لتتعرف وتتنبأ وتولّد محتوى. لا تفهم كالإنسان وقد تخطئ بثقة.","Software that learns patterns from large amounts of data to recognise, predict and create. It does not understand like a person and can be confidently wrong."]],
["🏠",["في الحياة","In daily life"],["الخرائط، الترجمة، اقتراح الفيديوهات، المساعد الصوتي، وتصفية البريد المزعج.","Maps, translation, video suggestions, voice assistants and spam filters."]],
["📚",["في التعليم","In education"],["تبسيط الدروس، أسئلة للمراجعة، تدريب على اللغات، ودعم ذوي الإعاقة.","Simplifying lessons, practice questions, language practice and accessibility support."]]],
risks:[
["🎭",["التزييف العميق","Deepfakes"],["صور وأصوات ومقاطع مزيفة تبدو حقيقية. تحقّق من المصدر قبل التصديق.","Fake images, voices and videos that look real. Check the source before believing."]],
["🔓",["انتهاك الخصوصية","Privacy breaches"],["ما تكتبه أو ترفعه قد يُحفظ ويُستخدم. لا تشارك بياناتك أو صور غيرك.","What you type or upload may be stored and reused. Do not share your data or others’ photos."]],
["📰",["المعلومات المضللة","Misinformation"],["قد يختلق الذكاء الاصطناعي حقائق ومراجع. قارن بمصدرين موثوقين.","AI can invent facts and references. Compare with two trusted sources."]],
["🎣",["الاحتيال","Fraud"],["رسائل متقنة أو صوت مقلّد لقريب يطلب المال. اتصل به على رقمه المعروف.","Polished messages or a cloned relative’s voice asking for money. Call them on their known number."]]],
use:[
["✅",["مسؤول: المذاكرة","Responsible: studying"],["سارة تطلب شرح قانون فيزيائي ثم تحلّ المسائل بنفسها.","Sara asks for a physics law to be explained, then solves the problems herself."]],
["❌",["غير مسؤول: الغش","Irresponsible: cheating"],["طالب ينسخ بحثًا كاملًا ويقدمه باسمه دون قراءة.","A student copies a whole essay and submits it unread."]],
["✅",["مسؤول: الشفافية","Responsible: openness"],["طالبة تذكر أنها استعانت بالأداة وتراجع كل معلومة.","A student says she used the tool and checks every fact."]],
["❌",["غير مسؤول: الإيذاء","Irresponsible: harm"],["تركيب صورة مزيفة لزميل «للمزاح» ونشرها.","Making a fake picture of a classmate “as a joke” and posting it."]]]};
const LISTS={
safety:[["استخدم كلمة مرور قوية ومختلفة لكل حساب.","Use a strong, different password for each account."],["فعّل التحقق بخطوتين.","Turn on two-step verification."],["لا تشارك رقمك القومي أو عنوانك مع أدوات الذكاء الاصطناعي.","Never give AI tools your national ID or address."],["لا تشارك رمز التحقق مع أحد.","Never share a verification code."],["افحص الرابط قبل الضغط عليه.","Check a link before clicking it."],["تحقق من الأخبار من مصادر موثوقة.","Verify news with trusted sources."],["راجع أذونات التطبيقات وإعدادات الخصوصية.","Review app permissions and privacy settings."],["حدّث جهازك وتطبيقاتك.","Keep your device and apps updated."],["استأذن قبل رفع صورة أو صوت أي شخص.","Ask before uploading anyone’s photo or voice."],["أخبر شخصًا بالغًا تثق به عند التعرض لابتزاز أو إساءة.","Tell a trusted adult about blackmail or abuse."]],
charter:[["أكون صادقًا وأذكر استعانتي بالذكاء الاصطناعي.","I am honest and say when I use AI."],["أتعلم بعقلي ولا أجعل الأداة تفكر بدلًا عني.","I learn with my own mind and do not let the tool think for me."],["أحترم خصوصية الناس وكرامتهم.","I respect people’s privacy and dignity."],["أتحقق قبل أن أنشر.","I verify before I share."],["لا أصنع محتوى مزيفًا أو مؤذيًا.","I do not create fake or harmful content."],["ألتزم بقواعد مدرستي وأعمار استخدام الأدوات.","I follow school rules and the tools’ age limits."]]};
// سؤال: [[ar,en], [خيارات], رقم الصحيح, [التعليل]]
const YN=[["صح","True"],["خطأ","False"]],SAFE=[["آمن","Safe"],["غير آمن","Unsafe"]];
const QUIZZES=[
{id:"mcq",name:["اختيار من متعدد","Multiple choice"],q:[
[["ما التزييف العميق؟","What is a deepfake?"],[["برنامج حماية","Security software"],["محتوى مزيف واقعي يصنعه الذكاء الاصطناعي","Realistic fake content made with AI"],["محرك بحث","A search engine"]],1,["قد يقلّد الوجه أو الصوت.","It can imitate a face or voice."]],
[["وجدت معلومة من روبوت محادثة، ماذا تفعل؟","A chatbot gives you a fact. What do you do?"],[["أتحقق من مصادر موثوقة","Check trusted sources"],["أنشرها فورًا","Share it now"],["أصدقها لأنها مفصلة","Believe it because it is detailed"]],0,["التفصيل لا يعني الصحة.","Detail does not mean truth."]],
[["ما الذي لا يصح إدخاله في أداة ذكاء اصطناعي؟","What should you not type into an AI tool?"],[["سؤال علمي","A science question"],["كلمة موضوع تعبير","An essay topic"],["كلمة المرور","Your password"]],2,["كلمة المرور سرية دائمًا.","Passwords are always secret."]]]},
{id:"tf",name:["صح أم خطأ","True or false"],q:[
[["الذكاء الاصطناعي لا يخطئ أبدًا.","AI never makes mistakes."],YN,1,["يخطئ وقد يختلق.","It errs and can make things up."]],
[["التحقق بخطوتين يزيد أمان الحساب.","Two-step verification makes an account safer."],YN,0,["يضيف طبقة حماية.","It adds a layer of protection."]],
[["صوت قريبك في الهاتف دليل كافٍ على هويته.","Hearing a relative’s voice proves who is calling."],YN,1,["يمكن تقليد الأصوات.","Voices can be cloned."]]]},
{id:"case",name:["مواقف واقعية","Real situations"],q:[
[["رسالة تقول: ربحت جائزة، أرسل رمز التحقق.","A message: you won a prize, send your code."],SAFE,1,["هذا احتيال. لا ترد.","This is a scam. Do not reply."]],
[["تطلب من الأداة أسئلة تدريبية قبل الامتحان.","You ask a tool for practice questions before an exam."],SAFE,0,["استخدام يدعم التعلم.","This supports learning."]],
[["ترفع صورة زميلتك لتغييرها دون إذنها.","You upload a classmate’s photo to alter it without permission."],SAFE,1,["انتهاك للخصوصية.","It violates her privacy."]]]}];

// ➕ محتوى إضافي
CARDS.learn.push(
["✨",["الذكاء الاصطناعي التوليدي","Generative AI"],["نوع ينشئ نصوصًا وصورًا وأصواتًا من طلبك. جودة الطلب تؤثر في الناتج، لكنها لا تضمن صحته.","AI that creates text, images and audio from your request. A good prompt helps, but does not guarantee accuracy."]],
["⚙️",["كيف يتعلم؟","How does it learn?"],["يتدرب على أمثلة كثيرة ويستخرج منها أنماطًا. إذا كانت الأمثلة ناقصة أو منحازة ظهر ذلك في إجاباته.","It trains on many examples and finds patterns. Gaps or bias in the examples show up in its answers."]],
["✍️",["كيف أسأله جيدًا؟","How to ask well"],["حدّد صفك وهدفك، واطلب أمثلة وخطوات، ثم ناقش الإجابة وتحقق منها.","State your grade and goal, ask for examples and steps, then question and check the answer."]]);
CARDS.risks.push(
["⚖️",["التحيز","Bias"],["قد يعطي أحكامًا غير عادلة عن جنس أو بلد أو فئة. لا تعتبر رأيه محايدًا دائمًا.","It can be unfair about a gender, country or group. Do not assume it is neutral."]],
["🪫",["الاعتماد الزائد","Over-reliance"],["الاعتماد عليه في كل شيء يضعف التفكير والكتابة. حاول بنفسك أولًا.","Using it for everything weakens thinking and writing. Try on your own first."]],
["😢",["التنمر والابتزاز","Bullying and blackmail"],["قد تُستخدم صور مزيفة لإيذاء شخص أو تهديده. لا تدفع ولا ترد، واحتفظ بالدليل وأخبر أهلك فورًا.","Fake images may be used to hurt or threaten. Do not pay or reply; keep evidence and tell your family at once."]],
["💬",["التعلق بروبوتات المحادثة","Attachment to chatbots"],["روبوت المحادثة ليس صديقًا حقيقيًا ولا طبيبًا. في المشكلات المهمة تحدث مع شخص تثق به.","A chatbot is not a real friend or a doctor. For serious problems, talk to someone you trust."]],
["©️",["حقوق الملكية","Ownership rights"],["تقليد رسم فنان أو صوته دون إذن قد يضر بحقوقه.","Copying an artist’s style or voice without permission can harm their rights."]]);
CARDS.use.push(
["✅",["مسؤول: التحقق","Responsible: checking"],["قبل مشاركة خبر، يبحث أحمد عنه في مصدرين موثوقين.","Before sharing news, Ahmed looks for it in two trusted sources."]],
["❌",["غير مسؤول: نشر الشائعات","Irresponsible: spreading rumours"],["إرسال فيديو مفبرك إلى مجموعة الفصل دون التأكد منه.","Sending a fabricated video to the class group without checking it."]],
["✅",["مسؤول: حماية الخصوصية","Responsible: protecting privacy"],["منى تحذف الأسماء وأرقام الهواتف قبل أن تطلب تلخيص رسالة.","Mona removes names and phone numbers before asking for a summary."]],
["❌",["غير مسؤول: انتحال الشخصية","Irresponsible: impersonation"],["إنشاء حساب أو تسجيل صوتي باسم معلم أو زميل.","Creating an account or voice message in a teacher’s or classmate’s name."]],
["🤝",["مسؤوليتك","Your responsibility"],["أنت مسؤول عما تطلبه وما تنشره. اسأل: هل هو صحيح؟ هل يؤذي أحدًا؟ هل أذكر أنني استعنت بالأداة؟","You answer for what you ask and post. Ask: Is it true? Could it hurt someone? Should I say I used a tool?"]]);

// ➕ الدفعة الثانية: الصف = [عنوان, Title, شرح, Text]
const add=(k,i,r)=>r.forEach(x=>CARDS[k].push([i,[x[0],x[1]],[x[2],x[3]]]));
add("learn","💡",[
["تعلم الآلة","Machine learning","الحاسوب يتحسن من البيانات بدل كتابة كل قاعدة له.","A computer improves from data instead of being given every rule."],
["البيانات","Data","هي وقود النماذج، وجودتها تؤثر في النتائج.","Data fuels models, and its quality shapes results."],
["الهلوسة","Hallucination","إجابة مختلقة تبدو مقنعة.","A made-up answer that sounds convincing."],
["الرؤية الحاسوبية","Computer vision","تمكّن الأجهزة من تمييز ما في الصور.","Lets devices recognise what is in images."],
["في الصحة","In health","يساعد الأطباء في فحص صور الأشعة، والقرار يبقى للطبيب.","Helps doctors review scans; the doctor still decides."],
["في الزراعة","In farming","يساعد في اكتشاف أمراض النبات وتنظيم الري.","Helps spot plant disease and plan watering."]]);
add("risks","⚠️",[
["المواقع المزيفة","Fake websites","تقلّد مواقع معروفة لسرقة كلمات المرور.","They copy known sites to steal passwords."],
["التطبيقات المزيفة","Fake apps","تطبيقات تدّعي أنها ذكاء اصطناعي وتسرق البيانات.","Apps posing as AI tools that steal data."],
["تقليد الصوت","Voice cloning","قد يكفي تسجيل قصير لتقليد صوتك.","A short recording may be enough to copy your voice."],
["الحسابات الوهمية","Fake profiles","شخصيات مصنوعة تحاول كسب ثقتك.","Invented people trying to win your trust."],
["المحتوى غير المناسب","Harmful content","قد تظهر إجابات لا تناسب عمرك. أبلغ عنها.","Some answers may not suit your age. Report them."],
["النصائح الخاطئة","Bad advice","لا تعتمد عليه وحده في أمر صحي أو قانوني.","Do not rely on it alone for health or legal matters."]]);
add("use","🔎",[
["اسأل قبل الاستخدام","Ask first","هل يسمح المعلم باستخدام الأداة في هذا الواجب؟","Does the teacher allow this tool for this task?"],
["راجع بعقلك","Review it","الصواب أن تصحح الأخطاء، والخطأ أن تنسخ دون فهم.","Do fix mistakes; do not copy without understanding."],
["في الامتحان","In exams","استخدامه دون إذن غش.","Using it without permission is cheating."],
["مع الأصدقاء","With friends","لا تصنع صورة أو صوتًا لأحد دون موافقته.","Make no picture or voice of anyone without consent."],
["عند الخطأ","After a mistake","إذا نشرت معلومة خاطئة فاحذفها وصححها.","If you shared something false, delete and correct it."],
["ساعد غيرك","Help others","علّم أسرتك كيف تكشف الرسائل المزيفة.","Teach your family to spot fake messages."]]);
LISTS.safety.push(["اقفل شاشة جهازك.","Lock your screen."],["لا تثبّت تطبيقات من مصادر مجهولة.","Do not install apps from unknown sources."],["سجّل الخروج من الأجهزة المشتركة.","Log out on shared devices."],["لا تدخل بيانات مهمة على شبكة عامة.","Avoid sensitive data on public Wi-Fi."],["انسخ ملفاتك احتياطيًا.","Back up your files."],["اتفق مع أسرتك على كلمة سر للطوارئ.","Agree on a family emergency word."],["احظر الحسابات المسيئة وأبلغ عنها.","Block and report abusive accounts."],["لا تقبل صداقة الغرباء.","Do not accept strangers’ requests."],["أوقف الكاميرا والميكروفون عند عدم الحاجة.","Turn off camera and microphone when not needed."],["فكّر قبل أن تنشر.","Think before you post."]);
LISTS.charter.push(["أنسب الأعمال لأصحابها.","I credit people for their work."],["لا أستخدم التقنية للتنمر.","I never use technology to bully."],["أعترف بخطئي وأصححه.","I admit and correct my mistakes."],["أنشر الوعي بين من حولي.","I spread awareness around me."]);
const more=(n,opts,r)=>r.forEach(x=>QUIZZES[n].q.push([[x[0],x[1]],opts||x[4],x[2],x[3]]));
const o=(...a)=>a;
[["ما الهلوسة؟","What is a hallucination?",1,["معلومة مختلقة.","Made-up information."],o(["عطل في الشاشة","A screen fault"],["إجابة مختلقة تبدو صحيحة","A false answer that looks right"],["فيروس","A virus"])],
["أفضل كلمة مرور؟","Which password is best?",2,["طويلة وغير متوقعة.","Long and unpredictable."],o(["123456","123456"],["اسمك","Your name"],["عبارة طويلة برموز","A long phrase with symbols"])],
["صوت قريب يطلب مالًا بسرعة، ماذا تفعل؟","A relative’s voice urgently asks for money. What now?",0,["تأكد أولًا.","Verify first."],o(["أتصل برقمه المعروف","Call the known number"],["أحول المال","Send money"],["أرسل بياناتي","Send my details"])],
["ما سبب التحيز غالبًا؟","What often causes bias?",1,["يتعلم من بياناته.","It learns from its data."],o(["لون الجهاز","Device colour"],["بيانات تدريب غير متوازنة","Unbalanced training data"],["سرعة الإنترنت","Internet speed"])],
["أي استخدام يدعم التعلم؟","Which use supports learning?",2,["الفهم هو الهدف.","Understanding is the goal."],o(["نسخ الواجب","Copying homework"],["الغش","Cheating"],["طلب شرح ثم الحل بنفسي","Asking for help, then solving"])],
["ماذا تفعل قبل رفع صورة صديق؟","Before uploading a friend’s photo?",0,["الموافقة ضرورية.","Consent is essential."],o(["أستأذنه","Ask permission"],["لا شيء","Nothing"],["أعدلها أولًا","Edit it first"])],
["عند التعرض للابتزاز؟","If someone blackmails you?",1,["لا تواجه الأمر وحدك.","Do not face it alone."],o(["أدفع","Pay"],["أخبر شخصًا بالغًا أثق به","Tell a trusted adult"],["أخفي الأمر","Hide it"])]
].forEach(x=>more(0,null,[x]));
more(1,YN,[["كل صورة واقعية هي صورة حقيقية.","Every realistic picture is real.",1,["قد تكون مولدة.","It may be generated."]],["يجب مراجعة أذونات التطبيقات.","App permissions should be reviewed.",0,["لحماية الخصوصية.","It protects privacy."]],["يمكن إعطاء رمز التحقق لصديق.","It is fine to give a friend your code.",1,["الرمز سري.","Codes are secret."]],["قد يختلق الذكاء الاصطناعي مراجع.","AI can invent references.",0,["تحقق منها.","Check them."]],["روبوت المحادثة بديل عن الطبيب.","A chatbot replaces a doctor.",1,["استشر مختصًا.","See a professional."]],["ذكر استخدام الأداة من الأمانة.","Saying you used a tool is honest.",0,["الشفافية مهمة.","Openness matters."]],["الشبكة العامة آمنة دائمًا.","Public Wi-Fi is always safe.",1,["قد يُتجسس عليها.","It can be spied on."]]]);
more(2,SAFE,[["تضغط رابطًا من رقم مجهول.","You tap a link from an unknown number.",1,["قد يكون تصيدًا.","It may be phishing."]],["تحذف البيانات الشخصية قبل طلب المساعدة.","You remove personal data before asking for help.",0,["تحمي الخصوصية.","It protects privacy."]],["تنشر خبرًا صادمًا دون تحقق.","You post shocking news unchecked.",1,["قد يكون مضللًا.","It may be false."]],["تفعّل التحقق بخطوتين.","You turn on two-step verification.",0,["حماية أقوى.","Stronger protection."]],["تعطي تطبيقًا مجهولًا إذن الوصول لصورك.","You give an unknown app access to your photos.",1,["خطر على خصوصيتك.","A privacy risk."]],["تقارن الإجابة بكتاب المدرسة.","You compare an answer with your textbook.",0,["تحقق جيد.","Good checking."]],["تخبر روبوتًا بعنوان منزلك.","You tell a chatbot your home address.",1,["لا تشارك العنوان.","Keep your address private."]]]);
