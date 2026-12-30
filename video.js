// 🎬 مقاطع متحركة: كل مشهد = [رسمة, عربي, English]
const VIDEOS=[
{name:["كيف تكشف التزييف العميق؟","How to spot a deepfake"],s:[["🎭","وصلك فيديو صادم لشخص معروف. هل تصدقه؟","A shocking video of a famous person arrives. Do you believe it?"],["👀","لاحظ حركة الشفاه والعينين وحواف الوجه.","Watch the lips, eyes and edges of the face."],["⚠️","قد لا تظهر أي عيوب، فالتزييف يتطور.","There may be no flaws: fakes keep improving."],["🔍","ابحث عن المصدر الأصلي وجهات الأخبار الموثوقة.","Look for the original source and trusted news."],["✋","إذا لم تتأكد، لا تنشر.","If you are not sure, do not share."]]},
{name:["مكالمة احتيالية","A scam call"],s:[["📞","صوت يشبه قريبك يقول: أرسل المال حالًا!","A voice like your relative says: send money now!"],["⏱️","الاستعجال والسرية علامتا خطر.","Urgency and secrecy are warning signs."],["📵","أنهِ المكالمة بهدوء.","Calmly hang up."],["☎️","اتصل بقريبك على رقمه المعروف.","Call your relative on the known number."],["👨‍👩‍👧","أخبر أسرتك واتفقوا على كلمة سر.","Tell your family and agree on a secret word."]]},
{name:["ذاكر بذكاء","Study smart"],s:[["📝","لديك واجب صعب.","You have hard homework."],["🤔","حاول أولًا بنفسك.","Try it yourself first."],["🤖","اطلب شرح الفكرة، لا الحل الجاهز.","Ask for the idea to be explained, not the answer."],["📚","قارن الشرح بكتابك.","Compare it with your textbook."],["🌟","اكتب بأسلوبك واذكر أنك استعنت بالأداة.","Write in your own words and say you used a tool."]]}];
const P={v:0,s:0,timer:null};
const stop=()=>{clearInterval(P.timer);P.timer=null};
NAV.splice(6,0,["video","الفيديوهات","Videos"]);
views.video=()=>{const V=VIDEOS[P.v],c=V.s[P.s];return head("video")+`<p>${VIDEOS.map((x,i)=>`<button class="${i===P.v?"primary":""}" data-act="vid" data-v="${i}">${t(x.name)}</button> `).join("")}</p><div class="screen"><div class="art" aria-hidden="true">${c[0]}</div><p aria-live="polite">${c[L+1]}</p></div><progress max="${V.s.length}" value="${P.s+1}"></progress><button class="primary" data-act="play">${P.timer?tx("⏸ إيقاف","⏸ Pause"):tx("▶ تشغيل","▶ Play")}</button> <button data-act="step">${tx("المشهد التالي","Next scene")}</button>`};
function step(){P.s=(P.s+1)%VIDEOS[P.v].s.length;if(!P.s)stop();render()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.act;
 if(a==="vid"){stop();P.v=+b.dataset.v;P.s=0;render()}
 if(a==="play"){if(P.timer)stop();else P.timer=setInterval(step,4000);render()}
 if(a==="step"){stop();step()}});
addEventListener("hashchange",stop);
render();
