(()=>{
const S=Store,P=S.PRAYERS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T={
ar:{app:'متتبع الصلاة',home:'الرئيسية',stats:'الإحصائيات',settings:'الإعدادات',today:'اليوم',expand:'توسيع التقويم',prev:'السابق',next:'التالي',back:'رجوع',
 fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء',done:'أداء',makeup:'قضاء',missed:'تفويت',
 monthly:'شهري',annual:'سنوي',unlogged:'غير مسجلة',auto:'تلقائي',skip:'تخطي',start:'ابدأ',showWelcome:'عرض شاشة الترحيب',futureLocked:'لا يمكن تسجيل الأيام القادمة',notifOff:'الإشعارات غير مفعّلة، فعّلها لهذا التطبيق من الإعدادات',ntest:'اختبار الإشعار',
 ob:[['app','أهلاً بك في متتبع الصلاة','سجّل صلواتك الخمس يوميًا بهدوء وبساطة، وتابع التزامك مع الوقت.'],
 ['check','سجّل كل صلاة','لكل صلاة ثلاث حالات: أداء وقضاء وتفويت. اضغط على الحالة لتسجيلها، واضغط عليها مرة أخرى لإلغائها.'],
 ['today','تقويم بتاريخين','يعرض التقويم التاريخ الميلادي والهجري معًا، وتظهر تحت كل يوم خمس نقاط ملونة لحالة صلواتك. يمكنك ضبط التاريخ الهجري من الإعدادات.'],
 ['chart','إحصائيات واضحة','تابع التزامك شهريًا أو سنويًا بنسبة مئوية ورسم دائري وشريط لكل صلاة، مع خيار احتساب الأداء فقط أو الأداء والقضاء.'],
 ['bell','تذكير ذكي','يذكّرك التطبيق في الوقت الذي تختاره إن بقيت صلوات غير مسجلة، والصلوات التي لا تسجّلها حتى نهاية اليوم تُحسب تفويتًا تلقائيًا.'],
 ['user','احفظ بياناتك ومزامنتها','سجّل دخولك أو أنشئ حساباً لتبقى بياناتك محفوظة ومتزامنة بين أجهزتك. يمكنك التخطي والمتابعة دون حساب.']],hijri:'التاريخ الهجري',hijriShow:'إظهار التاريخ الهجري',hijriAdj:'تقديم أو تأخير (بالأيام)',hijriMonths:'بداية الشهر الهجري',hijriMonthsHelp:'حدّد تاريخ بداية الشهر الهجري بالميلادي. النهاية اختيارية، وإن تركتها فارغة يستمر الشهر 30 يومًا.',hijriStart:'تاريخ البداية',hijriEnd:'تاريخ النهاية (اختياري)',add:'إضافة',on:'مفعّل',off:'متوقف',report:'إبلاغ عن مشكلة أو اقتراح ميزة',reportHint:'اكتب مشكلتك أو فكرتك هنا…',sendMail:'إرسال عبر الإيميل',sendWa:'إرسال عبر واتساب',reportEmpty:'اكتب رسالتك أولاً',reportIntro:'مرحبًا، لدي ملاحظة على تطبيق متتبع الصلاة:',reminderTime:'وقت التذكير',pickMonth:'اختر الشهر',pickYear:'اختر السنة',save:'حفظ',devCta:'تحتاج موقعًا شخصيًا أو تطبيقًا؟ تواصل مع المطور',options:'خيارات',markAll:'تحديد الكل كأداء',clearDay:'مسح هذا اليوم',share:'مشاركة التطبيق',rate:'تقييم التطبيق',update:'التحقق من التحديثات',rateHelp:'اضغط على نجمة لتقييم التطبيق',rateThanks:'شكرًا لتقييمك! تم حفظه على جهازك',shareText:'تتبّع صلواتك اليومية مع متتبع الصلاة',copied:'تم نسخ الرابط',checking:'جارٍ التحقق…',upToDate:'أنت تستخدم أحدث إصدار',updAvail:'يتوفر إصدار جديد',updNow:'تحديث الآن',updErr:'تعذر التحقق من التحديثات',accent:'لون التطبيق',exportHelp:'اختر نوع الملف',role:'مصمم هويات بصرية ومواقع',ruleA:'الأداء فقط',ruleB:'الأداء + القضاء',prayers:'الصلوات',
 general:'عام',language:'اللغة',appearance:'المظهر',light:'فاتح',dark:'داكن',system:'النظام',
 tracking:'التتبع',rule:'طريقة حساب الالتزام',reminder:'تذكير نهاية اليوم',reminderHelp:'إشعار في الوقت الذي تختاره إذا بقيت صلوات غير مسجلة',
 data:'البيانات',export:'تصدير البيانات',import:'استيراد البيانات',about:'حول',developer:'المطور',clear:'مسح كل البيانات',
 conflictTitle:'تعارض في البيانات',conflictBody:'يوجد {n} يومًا بحالات مختلفة عن بياناتك الحالية. ماذا تفضّل؟',useImported:'استخدام المستورد',keepMine:'الإبقاء على بياناتي',cancel:'إلغاء',
 clearTitle:'مسح كل البيانات؟',clearBody:'سيتم حذف كل السجلات من هذا الجهاز ولا يمكن التراجع.',del:'حذف',imported:'تم الاستيراد',invalid:'ملف غير صالح',permDenied:'لم يتم السماح بالإشعارات',
 reminderMsg:'لا تنسَ تسجيل صلواتك اليوم',devName:'أحمد خليل',bio:'مصمم هويات بصرية ومواقع شخصية. أحوّل الأفكار إلى حضور بصري واضح ومتناسق، وأبني هويات ومواقع تساعد المشاريع على الظهور باحترافية.',version:'الإصدار',close:'إغلاق',noData:'لا توجد بيانات',account:'الحساب',accountRow:'تسجيل الدخول والمزامنة',accOn:'مسجّل',accOff:'وضع الضيف',accErr:'خطأ في المزامنة',accountHelp:'سجّل الدخول لمزامنة صلواتك بين أجهزتك. بياناتك تبقى على جهازك في كل الأحوال.',email:'البريد الإلكتروني',password:'كلمة المرور',signIn:'تسجيل الدخول',signUp:'إنشاء حساب',signOut:'تسجيل الخروج',syncNow:'مزامنة الآن',syncing:'جارٍ المزامنة…',authNeed:'أدخل بريداً صحيحاً وكلمة المرور',authErr:'تعذّر تنفيذ الطلب، تحقّق من البيانات والإنترنت',checkEmail:'أكّد بريدك الإلكتروني ثم سجّل الدخول',addPassword:'إضافة كلمة مرور',addPassBody:'حسابك مسجّل عبر Google. أضف كلمة مرور لتسجيل الدخول بالبريد أيضاً.',emailPending:'لم يكتمل تغيير البريد. فعّل إعداد Secure email change في Supabase ثم حاول مرة أخرى',passPh:'8 أحرف أو رموز على الأقل',newPassPh:'كلمة المرور الجديدة (8 أحرف أو رموز على الأقل)',qrSoon:'التسجيل عبر QR (يُفعَّل لاحقاً)',myAccount:'حسابي',gateBody:'أرسلنا رمزاً من 6 أرقام إلى بريدك. أدخله للمتابعة.',changeEmailBody:'أدخل البريد الجديد، وسنرسل رمز التأكيد إليه.',emailChanged:'تم تغيير البريد الإلكتروني',emailExists:'هذا البريد مسجّل بالفعل. أرسلنا رمزاً لاستعادة كلمة المرور',avatarTitle:'صورة الملف الشخصي',pickPhoto:'اختيار صورة',photoSaved:'تم حفظ الصورة',photoTooBig:'حجم الصورة يتجاوز 2 ميجابايت',otpBody:'أرسلنا رمز تأكيد من 6 أرقام إلى بريدك الإلكتروني. أدخله هنا لتفعيل حسابك.',codePh:'الرمز (6 أرقام)',verify:'تأكيد',resendCode:'إعادة إرسال الرمز',back:'رجوع',forgotTitle:'استعادة كلمة المرور',forgotBody:'أدخل بريدك الإلكتروني وسنرسل إليك رمزاً لتعيين كلمة مرور جديدة.',sendCode:'إرسال الرمز',codeSentTo:'أرسلنا الرمز إلى',savePass:'حفظ كلمة المرور',codeInvalid:'أدخل الرمز المكوّن من 6 أرقام',codeSent:'تم إرسال الرمز إلى بريدك',confirmFirst:'بريدك غير مؤكد بعد. أدخل الرمز المرسل إليك',signOutBody:'ستبقى بياناتك على الجهاز، ويمكنك الدخول مجدداً في أي وقت.',clearConfirmTitle:'تأكيد المسح',clearLocalConfirm:'سيتم حذف بيانات هذا الجهاز. لا يمكن التراجع.',clearAllConfirm:'سيتم حذف بياناتك من هذا الجهاز ومن السحابة نهائياً. لا يمكن التراجع.',clearOk:'مسح',newBadge:'جديد: إنشاء حساب',featureAccBody:'أنشئ حساباً أو سجّل دخولك لتبقى بياناتك محفوظة، وتتم مزامنتها بين أجهزتك.',age:'العمر',mosqueOpt:'المسجد (اختياري)',or:'أو',google:'المتابعة عبر Google',qrSignup:'التسجيل عبر QR',soon:'غير متاح حالياً',phoneInvalid:'رقم الهاتف غير صحيح',ageInvalid:'أدخل عمراً صحيحاً بين 5 و120',clearChoose:'اختر طريقة المسح',clearSignedNote:'أنت مسجّل: المسح من الجهاز وحده ستُستعاد بياناته من السحابة عند المزامنة التالية.',clearLocal:'مسح من الجهاز فقط',clearAll:'مسح من الجهاز والسحابة',cleared:'تم مسح البيانات',deleteAccount:'حذف الحساب',deleteAccountBody:'سيُحذف حسابك وكل بياناتك في السحابة نهائياً، ولا يمكن التراجع.',accountDeleted:'تم حذف الحساب',accSignUp:'إنشاء حساب',accSignIn:'تسجيل الدخول',login:'تسجيل',create:'إنشاء',passHint:'8 أحرف على الأقل',forgot:'نسيت كلمة المرور؟',confirmSent:'تم إرسال رسالة تأكيد إلى بريدك الإلكتروني عبر Supabase Auth. اضغط على Confirm email address في الرسالة، ثم ارجع إلى التطبيق للإكمال.',iConfirmed:'تأكدت، متابعة',resetSent:'أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك. افتحه ثم ارجع إلى التطبيق.',enterEmail:'أدخل بريدك الإلكتروني أولاً',invalidEmail:'البريد الإلكتروني غير صحيح',profileNeed:'المعلومات الشخصية مطلوبة، فنحتاجها إن أردت الانضمام إلى مسجد لاحقاً.',fullName:'الاسم الكامل',phone:'رقم الهاتف',city:'المدينة',cancel:'إلغاء',editProfile:'تعديل المعلومات الشخصية',changeEmail:'تغيير البريد الإلكتروني',changePass:'تغيير كلمة المرور',newEmail:'البريد الجديد',newPass:'كلمة المرور الجديدة (8 أحرف على الأقل)',newPassOk:'تم تغيير كلمة المرور',emailSent:'أرسلنا رسالة تأكيد إلى البريد الجديد',profSaved:'تم حفظ المعلومات',recoverTitle:'كلمة مرور جديدة',required:'جميع الحقول مطلوبة',passShort:'كلمة المرور 8 أحرف على الأقل',notConfirmed:'لم يتم تأكيد بريدك بعد. افتح الرسالة المرسلة إليك ثم حاول مجدداً',badLogin:'البريد أو كلمة المرور غير صحيحة',exists:'هذا البريد مسجّل بالفعل، سجّل الدخول بدلاً من إنشاء حساب',signedIn:'تم تسجيل الدخول',signedOut:'تم تسجيل الخروج، وبياناتك باقية على الجهاز'},
en:{app:'Prayer Tracker',home:'Home',stats:'Statistics',settings:'Settings',today:'Today',expand:'Expand calendar',prev:'Previous',next:'Next',back:'Back',
 fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha',done:'Performance',makeup:'Makeup',missed:'Missed',
 monthly:'Monthly',annual:'Annual',unlogged:'Unlogged',auto:'Auto',skip:'Skip',start:'Get started',showWelcome:'Show welcome screen',futureLocked:'Future days can’t be logged',notifOff:'Notifications are off. Turn them on for this app in Settings',ntest:'Test notification',
 ob:[['app','Welcome to Prayer Tracker','Log your five daily prayers calmly and simply, and follow your consistency over time.'],
 ['check','Log every prayer','Each prayer has three states: Performance, Makeup and Missed. Tap a state to log it, tap it again to undo.'],
 ['today','A calendar with two dates','See Gregorian and Hijri dates together, with five colored dots under each day showing your prayers. Adjust the Hijri date in Settings.'],
 ['chart','Clear statistics','Follow your consistency monthly or yearly with a percentage, a donut chart and a bar for each prayer, counting Performance only or Performance + Makeup.'],
 ['bell','Smart reminder','Get a reminder at the time you choose if prayers are still unlogged. Prayers you don’t log by the end of the day are marked Missed automatically.'],
 ['user','Keep your data safe','Sign in or create an account so your data stays saved and synced across your devices. You can skip and continue without one.']],hijri:'Hijri date',hijriShow:'Show Hijri date',hijriAdj:'Shift (days)',hijriMonths:'Hijri month start',hijriMonthsHelp:'Set the Gregorian date a Hijri month starts on. The end is optional; if empty the month lasts 30 days.',hijriStart:'Start date',hijriEnd:'End date (optional)',add:'Add',on:'On',off:'Off',report:'Report a problem or suggest a feature',reportHint:'Write your problem or idea here…',sendMail:'Send by email',sendWa:'Send via WhatsApp',reportEmpty:'Write your message first',reportIntro:'Hello, I have feedback about Prayer Tracker:',reminderTime:'Reminder time',pickMonth:'Choose month',pickYear:'Choose year',save:'Save',devCta:'Need a personal website or an app? Get in touch with the developer.',options:'Options',markAll:'Mark all as performed',clearDay:'Clear this day',share:'Share app',rate:'Rate app',update:'Check for updates',rateHelp:'Tap a star to rate the app',rateThanks:'Thanks for rating! Saved on your device',shareText:'Track your daily prayers with Prayer Tracker',copied:'Link copied',checking:'Checking…',upToDate:'You’re on the latest version',updAvail:'A new version is available',updNow:'Update now',updErr:'Couldn’t check for updates',accent:'App color',exportHelp:'Choose a file type',role:'Visual Identity & Web Designer',ruleA:'Performance only',ruleB:'Performance + Makeup',prayers:'Prayers',
 general:'General',language:'Language',appearance:'Appearance',light:'Light',dark:'Dark',system:'System',
 tracking:'Tracking',rule:'Compliance calculation',reminder:'End-of-day reminder',reminderHelp:'A notification at your chosen time if prayers are still unlogged',
 data:'Data',export:'Export data',import:'Import data',about:'About',developer:'Developer',clear:'Clear all data',
 conflictTitle:'Data conflict',conflictBody:'{n} days have different statuses than your current data. What would you like to do?',useImported:'Use imported',keepMine:'Keep my data',cancel:'Cancel',
 clearTitle:'Clear all data?',clearBody:'All logs will be deleted from this device. This can’t be undone.',del:'Delete',imported:'Import complete',invalid:'Invalid file',permDenied:'Notifications are not allowed',
 reminderMsg:'Don’t forget to log today’s prayers',devName:'Ahmad Khaleel',bio:'Visual identity and personal website designer. I turn ideas into a clear, consistent visual presence, with identities and sites that help projects look professional.',version:'Version',close:'Close',noData:'No data',account:'Account',accountRow:'Sign in and sync',accOn:'Signed in',accOff:'Guest mode',accErr:'Sync error',accountHelp:'Sign in to sync your prayers across your devices. Your data always stays on your device too.',email:'Email',password:'Password',signIn:'Sign in',signUp:'Create account',signOut:'Sign out',syncNow:'Sync now',syncing:'Syncing…',authNeed:'Enter a valid email and password',authErr:'Couldn’t complete that. Check your details and connection',checkEmail:'Confirm your email, then sign in',addPassword:'Add password',addPassBody:'Your account is linked to Google. Add a password to also sign in with email.',emailPending:'The email change is not complete. In Supabase turn off “Secure email change” and try again',passPh:'8 or more characters',newPassPh:'New password (8 or more characters)',qrSoon:'Sign up with QR (coming soon)',myAccount:'My account',gateBody:'We sent a 6-digit code to your email. Enter it to continue.',changeEmailBody:'Enter the new email and we will send a confirmation code to it.',emailChanged:'Email changed',emailExists:'This email is already registered. We sent you a code to reset your password',avatarTitle:'Profile photo',pickPhoto:'Choose photo',photoSaved:'Photo saved',photoTooBig:'Photo is larger than 2 MB',otpBody:'We sent a 6-digit confirmation code to your email. Enter it here to activate your account.',codePh:'Code (6 digits)',verify:'Confirm',resendCode:'Resend code',back:'Back',forgotTitle:'Reset password',forgotBody:'Enter your email and we will send you a code to set a new password.',sendCode:'Send code',codeSentTo:'We sent the code to',savePass:'Save password',codeInvalid:'Enter the 6-digit code',codeSent:'Code sent to your email',confirmFirst:'Your email isn’t confirmed yet. Enter the code we sent you',signOutBody:'Your data stays on this device, and you can sign in again anytime.',clearConfirmTitle:'Confirm clearing',clearLocalConfirm:'This deletes the data on this device. This can’t be undone.',clearAllConfirm:'This permanently deletes your data on this device and in the cloud. This can’t be undone.',clearOk:'Clear',newBadge:'New: create an account',featureAccBody:'Create an account or sign in to keep your data safe and synced across your devices.',age:'Age',mosqueOpt:'Mosque (optional)',or:'or',google:'Continue with Google',qrSignup:'Sign up with QR',soon:'Not available yet',phoneInvalid:'Invalid phone number',ageInvalid:'Enter an age between 5 and 120',clearChoose:'Choose how to clear',clearSignedNote:'You are signed in: clearing only this device will restore its data from the cloud on the next sync.',clearLocal:'Clear this device only',clearAll:'Clear device and cloud',cleared:'Data cleared',deleteAccount:'Delete account',deleteAccountBody:'Your account and all your data in the cloud will be permanently deleted. This can’t be undone.',accountDeleted:'Account deleted',accSignUp:'Create account',accSignIn:'Sign in',login:'Sign in',create:'Create',passHint:'At least 8 characters',forgot:'Forgot password?',confirmSent:'A confirmation email was sent to your address by Supabase Auth. Tap “Confirm email address” in the email, then come back to the app to finish.',iConfirmed:'I confirmed, continue',resetSent:'We sent a password reset link to your email. Open it, then come back to the app.',enterEmail:'Enter your email first',invalidEmail:'Invalid email address',profileNeed:'Personal information is required. We need it if you want to join a mosque later.',fullName:'Full name',phone:'Phone number',city:'City',cancel:'Cancel',editProfile:'Edit personal information',changeEmail:'Change email',changePass:'Change password',newEmail:'New email',newPass:'New password (at least 8 characters)',newPassOk:'Password changed',emailSent:'We sent a confirmation to the new email',profSaved:'Information saved',recoverTitle:'New password',required:'All fields are required',passShort:'Password must be at least 8 characters',notConfirmed:'Your email isn’t confirmed yet. Open the email we sent you, then try again',badLogin:'Wrong email or password',exists:'This email is already registered. Sign in instead',signedIn:'Signed in',signedOut:'Signed out. Your data is still on this device'}
};
const AB=window.AndroidBridge||null,LINKS={share:'',rate:'',update:''},MAIL='Ahmd_Khleel@proton.me',WA='963964682330',VERSION='3.4.0',d=S.load(),set=d.settings,save=()=>{S.save(d);syncDay();Cloud.schedule()};
let sel=new Date(),exp=false,mode='month',anchor=new Date(),view='home';sel.setHours(0,0,0,0);
const LG=()=>set.lang==='auto'?((navigator.language||'en').toLowerCase().startsWith('ar')?'ar':'en'):set.lang,t=k=>T[LG()][k]||k,L=()=>LG()==='ar'?'ar-EG':'en',num=n=>n.toLocaleString(L());
const addD=(dt,n)=>new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+n),hij=()=>set.hijri||(set.hijri={show:true,adj:0,ov:[]});
// Hijri date for a day: manual month starts win, then the day shift is applied to the Intl calendar
function H(dt){
  const h=hij(),k=S.key(dt),nf=new Intl.NumberFormat(L(),{useGrouping:false});
  const ov=(h.ov||[]).filter(o=>o.start<=k&&k<=(o.end||S.key(addD(S.fromKey(o.start),29)))).sort((a,b)=>a.start<b.start?1:-1)[0];
  if(ov){const n=nf.format(Math.round((S.fromKey(k)-S.fromKey(ov.start))/864e5)+1),my=S.fmt(addD(S.fromKey(ov.start),15),{month:'long',year:'numeric'},1,L());return{day:n,my,full:n+' '+my}}
  const x=addD(dt,h.adj||0);
  return{day:S.fmt(x,{day:'numeric'},1,L()),my:S.fmt(x,{month:'long',year:'numeric'},1,L()),full:S.fmt(x,{day:'numeric',month:'long',year:'numeric'},1,L())};
}
const mbarHTML=(a,b,w)=>{const nv=w==='cal'?'nav':'sn';return `<button class="cib" data-${nv}="-1" aria-label="${t('prev')}">${icon('back','mirror')}</button><button class="mrect" data-pick="${w}"><b>${a}</b>${b?`<span class="tag">${b}</span>`:''}</button><button class="cib" data-${nv}="1" aria-label="${t('next')}">${icon('chevron','mirror')}</button>`};
const arm=()=>{const[h,m]=(set.rtime||'21:00').split(':').map(Number);AB&&AB.setReminder?AB.setReminder(!!set.reminder,t('app'),t('reminderMsg'),h,m):S.remind(set.reminder,t('reminderMsg'),t('app'),h,m)};
function syncDay(){if(AB&&AB.setDay){const k=S.key(new Date()),l=d.logs[k]||{};AB.setDay(k,P.every(p=>l[p]))}}

function icons(root=document){$$('[data-ic]',root).forEach(e=>{const[n,...c]=e.dataset.ic.split(' ');e.outerHTML=`<svg class="ic ${c.join(' ')}"><use href="#i-${n}"/></svg>`})}
const icon=(n,c='')=>`<svg class="ic ${c}"><use href="#i-${n}"/></svg>`;
function applyLang(){
  const h=document.documentElement;h.lang=LG();h.dir=LG()==='ar'?'rtl':'ltr';
  document.title=LG()==='ar'?'متتبع الصلاة | Prayer Tracker':'Prayer Tracker | متتبع الصلاة';
  $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  $$('[data-i18n-aria]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.i18nAria)));
}
const mq=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){const th=set.theme==='system'?(mq.matches?'dark':'light'):set.theme;document.documentElement.dataset.theme=th;if(AB&&AB.setTheme)AB.setTheme(th)}
mq.addEventListener('change',applyTheme);
const applyAccent=()=>document.documentElement.style.setProperty('--accent-brand',set.accent);
function setAccent(c){set.accent=c;save();applyAccent();$$('.ac').forEach(x=>x.classList.toggle('on',(x.dataset.accent||'').toLowerCase()===c.toLowerCase()))}

function modal(html,cls=''){
  const s=document.createElement('div');s.className='scrim '+cls;s.innerHTML=`<div class="dialog" role="dialog" aria-modal="true">${html}</div>`;
  $('#overlay').append(s);requestAnimationFrame(()=>s.classList.add('in'));
  const close=()=>{s.classList.remove('in');setTimeout(()=>{s.remove();if(s._onClose)s._onClose()},180)};
  s.addEventListener('click',e=>{if(e.target===s||e.target.closest('[data-close]'))close()});
  return{el:s,close};
}
// A settings section opens as a window; its rows are moved in and returned to #stash when it closes
function openSheet(title,ids,before){
  const nodes=ids.map(id=>document.getElementById(id)).filter(Boolean);
  const m=modal(`<h2>${title}</h2><div class="sheetbody"></div><button class="pill sec" data-close>${t('close')}</button>`);
  const body=$('.sheetbody',m.el);nodes.forEach(n=>body.append(n));
  if(before)before();
  m.el._onClose=()=>{const st=document.getElementById('stash');if(st)nodes.forEach(n=>{if(n.parentNode===body)st.append(n)})};
  return m;
}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('in');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('in'),2200)}

function show(v){
  const acc=document.getElementById('acct');
  if(view==='profile'&&v!=='profile'){const st=document.getElementById('stash');if(st&&acc)st.append(acc)}
  if(v==='profile'){const slot=document.getElementById('profile-slot');if(slot&&acc)slot.append(acc)}
  view=v;$$('.view').forEach(e=>e.classList.toggle('on',e.id===v));
  $$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.view===(v==='prefs'||v==='profile'?'settings':v)));
  scrollTo(0,0);render();
}
function render(){({home:renderHome,stats:renderStats,settings:renderSettings,prefs:renderSettings,profile:renderAcc})[view]()}

function flash(){const m=$('.app');if(!m)return;m.classList.remove('swap');void m.offsetWidth;m.classList.add('swap')}
function renderHome(){renderCal();renderList()}
function renderCal(){
  const y=sel.getFullYear(),m=sel.getMonth(),f=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),w=Math.ceil((f.getDay()+n)/7),s0=new Date(y,m,1-f.getDay());
  const my={month:'long',year:'numeric'},hv=hij().show;
  $('#mbar').innerHTML=mbarHTML(S.fmt(sel,my,0,L()),hv?H(sel).my:'','cal');
  let h='';
  h+=`<div class="dow">${[...Array(7)].map((_,i)=>`<span>${S.fmt(new Date(2023,0,1+i),{weekday:'short'},0,L())}</span>`).join('')}</div>`;
  const tk=S.key(new Date()),sk=S.key(sel);
  for(let r=0;r<w;r++){
    let cells='',cur=false;
    for(let c=0;c<7;c++){
      const dt=new Date(s0.getFullYear(),s0.getMonth(),s0.getDate()+r*7+c),k=S.key(dt),l=d.logs[k]||{};
      if(k===sk)cur=true;
      cells+=`<button class="day${dt.getMonth()!==m?' o':''}${k===sk?' sel':''}${k===tk?' td':''}" data-k="${k}"><b>${S.fmt(dt,{day:'numeric'},0,L())}</b>${hv?`<i>${H(dt).day}</i>`:''}<span class="dots">${P.map(p=>`<em class="${l[p]||''}"></em>`).join('')}</span></button>`;
    }
    h+=`<div class="wk${cur?' cur':''}"><div>${cells}</div></div>`;
  }
  const c=$('#cal');c.innerHTML=h;c.classList.toggle('exp',exp);
}
function renderList(){
  const l=d.logs[S.key(sel)]||{},fut=isFut(sel);$('#fnote').hidden=!fut;
  $('#dlabel').textContent=S.fmt(sel,{weekday:'long',day:'numeric',month:'long'},0,L());
  const hl=$('#hlabel');hl.hidden=!hij().show;hl.textContent=H(sel).full;
  $('#plist').innerHTML=P.map(p=>`<div class="row pr"><span class="pname">${t(p)}</span>${['done','makeup','missed'].map(s=>`<button class="pp${l[p]===s?' on':''}" data-p="${p}" data-s="${s}" aria-pressed="${l[p]===s}"${fut?' disabled':''}>${t(s)}</button>`).join('')}</div>`).join('');
}
function log(p,s){
  if(isFut(sel))return toast(t('futureLocked'));
  const k=S.key(sel),l=d.logs[k]=d.logs[k]||{};
  if(l[p]===s)delete l[p];else l[p]=s;
  if(!Object.keys(l).length)delete d.logs[k];
  save();
  $$(`.pp[data-p="${p}"]`).forEach(b=>{const on=(d.logs[k]||{})[p]===b.dataset.s;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  renderCal();
}

function renderStats(){
  const y=anchor.getFullYear(),m=anchor.getMonth(),mo=mode==='month';
  const from=mo?new Date(y,m,1):new Date(y,0,1),to=mo?new Date(y,m+1,0):new Date(y,11,31);
  $('#smbar').innerHTML=mbarHTML(mo?S.fmt(anchor,{month:'long',year:'numeric'},0,L()):S.fmt(anchor,{year:'numeric'},0,L()),'','st');
  $$('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));
  const r=S.stats(d,from,to,set.rule),n=r.tot.done+r.tot.makeup+r.tot.missed+r.tot.unlogged,C=2*Math.PI*52;
  let off=0,arcs='';
  if(n)['done','makeup','missed','unlogged'].forEach(s=>{const len=r.tot[s]/n*C;if(len)arcs+=`<circle cx="70" cy="70" r="52" class="arc ${s}" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}"/>`;off+=len});
  $('#donut').innerHTML=`<svg viewBox="0 0 140 140" class="dsvg" role="img" aria-label="${num(r.pct)}%"><circle cx="70" cy="70" r="52" class="trk"/>${arcs}<text x="70" y="78" text-anchor="middle" class="pct">${num(r.pct)}%</text></svg><ul class="legend">${['done','makeup','missed','unlogged'].map(s=>`<li><u class="sw ${s}"></u>${t(s)}<b>${num(r.tot[s])}</b></li>`).join('')}</ul>`;
  $('#sub').textContent=t('prayers')+' · '+t(set.rule==='perf'?'ruleA':'ruleB');
  $('#bars').innerHTML=P.map((p,i)=>`<div class="row bar-row"><div class="bl"><span>${t(p)}</span><b>${num(r.pp[i])}%</b></div><div class="bar"><i style="width:${r.pp[i]}%"></i></div></div>`).join('');
}
function renderSettings(){
  $$('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===set.lang));
  $('#v-theme').textContent=t(set.theme);$('#v-rule').textContent=t(set.rule==='perf'?'ruleA':'ruleB');$('#t-rem').checked=set.reminder;$('#ver').textContent=t('version')+' '+VERSION;$('#v-hijri').textContent=t(hij().show?'on':'off');$('#v-acc').textContent=cst==='error'?t('accErr'):t(Cloud.account()?'accOn':'accOff');renderAcc();$('#v-rtime').textContent=set.rtime||'21:00';
}

function ruleMenu(){
  const m=modal(`<h2>${t('rule')}</h2><div class="group">${['perf','both'].map(r=>`<button class="row" data-r="${r}"><span class="grow">${t(r==='perf'?'ruleA':'ruleB')}</span>${set.rule===r?icon('check'):''}</button>`).join('')}</div><button class="pill sec" data-close>${t('close')}</button>`);
  m.el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){set.rule=b.dataset.r;save();m.close();render()}});
}
function themeModal(){
  const cols=['#C96F4F','#4A86E8','#3FAE8C','#8B6FE0','#D9638A','#D4A24C'],on=c=>set.accent.toLowerCase()===c.toLowerCase()?' on':'';
  const m=modal(`<h2>${t('appearance')}</h2><div class="tiles">${['light','dark','system'].map(x=>`<button class="tile${set.theme===x?' on':''}" data-th="${x}"><i class="pv ${x[0]}"></i><span>${t(x)}</span></button>`).join('')}</div><p class="muted">${t('accent')}</p><div class="sws">${cols.map(c=>`<button class="cib ac${on(c)}" data-accent="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<label class="cib ac custom"><input type="color" id="acc" value="${set.accent}"></label></div><button class="pill sec" data-close>${t('close')}</button>`);
  $('#acc',m.el).addEventListener('input',e=>setAccent(e.target.value));
}
function exportModal(){
  const m=modal(`<h2>${t('export')}</h2><p class="muted">${t('exportHelp')}</p><div class="group"><button class="row" data-ex="json">${icon('download')}<span class="grow">JSON</span></button><button class="row" data-ex="csv">${icon('download')}<span class="grow">CSV</span></button></div><button class="pill sec" data-close>${t('close')}</button>`);
  m.el.addEventListener('click',e=>{const b=e.target.closest('[data-ex]');if(b){S.exportAll(d,b.dataset.ex);m.close()}});
}
const todayD=()=>{const t=new Date();t.setHours(0,0,0,0);return t},isFut=dt=>dt>todayD();
// A day that has ended with unlogged prayers is recorded as Missed (runs once per finished day)
function autoMiss(){
  const today=todayD(),yk=S.key(addD(today,-1));let ch=false;
  if(!set.since){const ks=Object.keys(d.logs).sort();set.since=ks[0]&&ks[0]<S.key(today)?ks[0]:S.key(today)}
  for(let dt=set.missedUpTo?addD(S.fromKey(set.missedUpTo),1):S.fromKey(set.since);S.key(dt)<=yk;dt=addD(dt,1)){
    const l=d.logs[S.key(dt)]||(d.logs[S.key(dt)]={});P.forEach(p=>{if(!l[p]){l[p]='missed';ch=true}});
  }
  if(set.missedUpTo!==yk||ch){set.missedUpTo=yk;save()}
  return ch;
}
function midnight(){const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,5);setTimeout(()=>{autoMiss();render();midnight()},t-n)}
function closeWelcome(){const w=$('#welcome');if(w)w.remove();set.onboarded=true;set.seenAcct=true;save()}
function openAccount(mode){
  if(mode)accUI.mode=mode;accUI.sent=false;
  if(Cloud.account())return show('profile');
  accSheet=openSheet(t('account'),['acct'],renderAcc);
}
function accountButtons(){return `<div class="wacts"><button class="pill" data-w="up">${t('accSignUp')}</button><button class="pill sec" data-w="in">${t('accSignIn')}</button></div>`}
function welcome(force){
  if(set.onboarded&&!force)return;if($('#welcome'))return;
  const pages=T[LG()].ob;let i=0;const el=document.createElement('div');el.id='welcome';document.body.append(el);
  const draw=()=>{const[ic,ti,de]=pages[i],last=i===pages.length-1;
    el.innerHTML=`<button class="skip" data-w="skip">${t('skip')}</button><div class="wpage"><div class="wicon">${ic==='app'?'<span class="app-icon"></span>':icon(ic)}</div><h1>${ti}</h1><p>${de}</p></div><div class="wdots">${pages.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>${last?accountButtons():`<button class="pill wbtn" data-w="next">${t('next')}</button>`}`;
  };
  const go=n=>{if(n<0)return;if(n>=pages.length)return closeWelcome();i=n;draw()};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const k=b.dataset.w;
    if(k==='skip')return closeWelcome();
    if(k==='up'||k==='in'){closeWelcome();return openAccount(k)}
    go(i+1)});
  let x0=null;el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  el.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)<50)return;const rtl=document.documentElement.dir==='rtl';go(i+((dx<0)!==rtl?1:-1))},{passive:true});
  draw();
}
// shown once to users who already finished the intro before this version
function featureScreen(){
  if($('#welcome'))return;
  const el=document.createElement('div');el.id='welcome';document.body.append(el);
  el.innerHTML=`<button class="skip" data-w="skip">${t('skip')}</button><div class="wpage"><div class="wicon">${icon('user')}</div><h1>${t('newBadge')}</h1><p>${t('featureAccBody')}</p></div>${accountButtons()}`;
  el.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const k=b.dataset.w;closeWelcome();if(k==='up'||k==='in')openAccount(k)});
}
function pickModal(cur,withMonth,cb){
  let y=cur.getFullYear();const cm=cur.getMonth(),cy=y,yr=n=>S.fmt(new Date(n,5,1),{year:'numeric'},0,L());
  const draw=()=>{
    const head=`<div class="yp"><button class="cib" data-py="-1">${icon('back','mirror')}</button><b>${withMonth?yr(y):yr(y-5)+' – '+yr(y+6)}</b><button class="cib" data-py="1">${icon('chevron','mirror')}</button></div>`;
    const grid=withMonth?[...Array(12)].map((_,i)=>`<button data-pm="${i}" class="${y===cy&&i===cm?'on':''}">${S.fmt(new Date(2023,i,1),{month:'long'},0,L())}</button>`).join(''):[...Array(12)].map((_,i)=>`<button data-pv="${y-5+i}" class="${y-5+i===cy?'on':''}">${yr(y-5+i)}</button>`).join('');
    return `<h2>${t(withMonth?'pickMonth':'pickYear')}</h2>${head}<div class="mgrid">${grid}</div><button class="pill sec" data-close>${t('close')}</button>`;
  };
  const m=modal(draw()),dg=$('.dialog',m.el);
  m.el.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.py){y+=+b.dataset.py*(withMonth?1:12);dg.innerHTML=draw()}
    else if(b.dataset.pm!==undefined){m.close();cb(y,+b.dataset.pm)}
    else if(b.dataset.pv){m.close();cb(+b.dataset.pv,0)}
  });
}
function hijriModal(){
  const h=hij();
  const draw=()=>`<h2>${t('hijri')}</h2><label class="row"><span class="grow">${t('hijriShow')}</span><input type="checkbox" class="tg" id="hs"${h.show?' checked':''}></label><div class="row"><span class="grow">${t('hijriAdj')}</span><div class="step"><button class="cib" data-adj="-1">−</button><b>${num(h.adj||0)}</b><button class="cib" data-adj="1">+</button></div></div><p class="muted">${t('hijriMonths')}</p><p class="muted">${t('hijriMonthsHelp')}</p>${(h.ov||[]).length?`<div class="group">${h.ov.map((o,i)=>`<div class="row"><span class="grow">${o.start}${o.end?' → '+o.end:''}</span><button class="cib" data-delov="${i}" aria-label="${t('del')}">${icon('trash')}</button></div>`).join('')}</div>`:''}<label class="muted">${t('hijriStart')}</label><input type="date" id="os"><label class="muted">${t('hijriEnd')}</label><input type="date" id="oe"><button class="pill sec" data-addov>${t('add')}</button><button class="pill" data-close>${t('close')}</button>`;
  const m=modal(draw()),dg=$('.dialog',m.el),redo=()=>{save();dg.innerHTML=draw();render()};
  m.el.addEventListener('change',e=>{if(e.target.id==='hs'){h.show=e.target.checked;save();render()}});
  m.el.addEventListener('click',e=>{
    let b;
    if(b=e.target.closest('[data-adj]')){h.adj=Math.max(-2,Math.min(2,(h.adj||0)+ +b.dataset.adj));redo()}
    else if(b=e.target.closest('[data-delov]')){h.ov.splice(+b.dataset.delov,1);redo()}
    else if(e.target.closest('[data-addov]')){const s0=$('#os',m.el).value,e0=$('#oe',m.el).value;if(!s0)return toast(t('hijriStart'));h.ov=(h.ov||[]).filter(o=>o.start!==s0).concat({start:s0,end:e0&&e0>=s0?e0:''}).sort((a,b)=>a.start<b.start?-1:1);redo()}
  });
}
function timeModal(){
  const m=modal(`<h2>${t('reminderTime')}</h2><input type="time" id="tm" value="${set.rtime||'21:00'}"><button class="pill" data-x>${t('save')}</button><button class="pill sec" data-close>${t('close')}</button>`);
  m.el.addEventListener('click',e=>{if(e.target.closest('[data-x]')){const v=$('#tm',m.el).value;if(v){set.rtime=v;save();arm();m.close();render()}}});
}
function reportModal(){
  const m=modal(`<h2>${t('report')}</h2><textarea id="rp" placeholder="${t('reportHint')}"></textarea><div class="stack"><button class="pill mail" data-send="mail">${icon('mail')}<span>${t('sendMail')}</span></button><button class="pill sec mail" data-send="wa"><span>${t('sendWa')}</span></button><button class="pill sec" data-close>${t('close')}</button></div>`);
  m.el.addEventListener('click',e=>{
    const b=e.target.closest('[data-send]');if(!b)return;
    const v=$('#rp',m.el).value.trim();if(!v)return toast(t('reportEmpty'));
    const body=`${t('reportIntro')}\n\n${v}\n\n— ${t('app')} ${VERSION}`,mail=b.dataset.send==='mail';
    const url=mail?`mailto:${MAIL}?subject=${encodeURIComponent(t('app')+' — '+t('report'))}&body=${encodeURIComponent(body)}`:`https://wa.me/${WA}?text=${encodeURIComponent(body)}`;
    if(AB&&AB.openUrl)AB.openUrl(url);else if(mail)location.href=url;else window.open(url,'_blank');
  });
}
function devModal(){
  const U='Ahmd_Khleel',soc=[['logo-ig','https://instagram.com/'+U,'Instagram'],['logo-yt','https://youtube.com/@'+U,'YouTube'],['logo-tg','https://t.me/'+U,'Telegram'],['logo-x','https://x.com/'+U,'X']];
  modal(`<div class="photo" role="img" aria-label="${t('devName')}"></div><div class="center"><h2>${t('devName')}</h2><span class="tag">${t('role')}</span></div><p class="muted c">${t('bio')}</p><div class="center"><span class="handle">@${U}</span></div><div class="soc">${soc.map(([i,u,n])=>`<a class="cib" href="${u}" target="_blank" rel="noopener" aria-label="${n}">${icon(i)}</a>`).join('')}</div><a class="pill wide" href="https://AhmadKhalel.com" target="_blank" rel="noopener">AhmadKhalel.com</a><p class="muted c">${t('devCta')}</p><a class="pill sec mail" href="mailto:${MAIL}">${icon('mail')}<span>${MAIL}</span></a><button class="pill sec" data-close>${t('close')}</button>`);
}
let cst='out',accUI={mode:'up',sent:false,forgot:null,email:'',avatar:null};
const authMsg=err=>{const m=(err&&err.message)||'';return /not confirmed/i.test(m)?t('notConfirmed'):/invalid login/i.test(m)?t('badLogin'):/already (been )?registered/i.test(m)?t('exists'):t('authErr')+(m?': '+m:'')};
const emOK=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const CC=[['+963','سوريا'],['+966','السعودية'],['+971','الإمارات'],['+20','مصر'],['+962','الأردن'],['+961','لبنان'],['+964','العراق'],['+970','فلسطين'],['+968','عُمان'],['+974','قطر'],['+973','البحرين'],['+965','الكويت'],['+967','اليمن'],['+249','السودان'],['+218','ليبيا'],['+216','تونس'],['+213','الجزائر'],['+212','المغرب'],['+90','تركيا'],['+49','ألمانيا'],['+44','بريطانيا'],['+33','فرنسا'],['+1','أمريكا / كندا']];
const splitPhone=v=>{const c=CC.map(x=>x[0]).filter(x=>String(v||'').startsWith(x)).sort((x,y)=>y.length-x.length)[0]||'+963';return{cc:c,num:String(v||'').slice(c.length)}};
const GOOGLE_G='<svg class="gicon" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.4-.4-3.9z"/></svg>';
const topRow=()=>`<div class="shead"><button class="cib" data-acc="back" aria-label="${t('back')}"><i data-ic="back mirror"></i></button></div>`;
const accRow=(a,ic,label,val='',cls='')=>`<button class="row${cls?' '+cls:''}" data-acc="${a}"><i data-ic="${ic}"></i><span class="grow">${label}</span>${val?`<span class="val">${val}</span>`:''}<i data-ic="chevron mirror"></i></button>`;
function authFormHTML(){
  const up=accUI.mode==='up';
  return `<div class="group acc"><div class="seg auth-seg"><button data-acc-mode="up" class="${up?'on':''}">${t('accSignUp')}</button><button data-acc-mode="in" class="${up?'':'on'}">${t('accSignIn')}</button></div>`+
    `<label class="field"><span class="fl">${t('email')}</span><input type="email" id="a-em" placeholder="username@gmail.com" autocomplete="email" dir="ltr" value="${accUI.email||''}"></label>`+
    `<label class="field"><span class="fl">${t('password')}</span><input type="password" id="a-pw" placeholder="${t('passPh')}" autocomplete="${up?'new-password':'current-password'}" dir="ltr"></label>`+
    (up?`<p class="muted small">${t('passHint')}</p>`:`<button class="link" data-acc="forgot">${t('forgot')}</button>`)+
    `<button class="pill" data-acc="${up?'up':'in'}">${up?t('create'):t('login')}</button>`+
    `<div class="ordsep">${t('or')}</div>`+
    `<button class="pill sec gbtn" data-acc="google">${GOOGLE_G}<span>${t('google')}</span></button>`+
    `<button class="pill sec" data-acc="qrsoon" disabled>${t('qrSoon')}</button></div>`;
}
function otpHTML(){
  return `<div class="group acc">${topRow()}<p class="muted c">${t('otpBody')}</p><p class="c" dir="ltr"><b>${accUI.email}</b></p>`+
    `<input id="a-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="${t('codePh')}" dir="ltr" class="code">`+
    `<button class="pill" data-acc="verify">${t('verify')}</button><button class="link" data-acc="resend">${t('resendCode')}</button></div>`;
}
function forgotHTML(){
  const f=accUI.forgot;
  if(f.step===0)return `<div class="group acc">${topRow()}<h3 class="c">${t('forgotTitle')}</h3><p class="muted c">${t('forgotBody')}</p>`+
    `<label class="field"><span class="fl">${t('email')}</span><input type="email" id="a-em" placeholder="username@gmail.com" autocomplete="email" dir="ltr" value="${f.email||''}"></label>`+
    `<button class="pill" data-acc="sendcode">${t('sendCode')}</button></div>`;
  return `<div class="group acc">${topRow()}<p class="muted c">${t('codeSentTo')}</p><p class="c" dir="ltr"><b>${f.email}</b></p>`+
    `<input id="a-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="${t('codePh')}" dir="ltr" class="code">`+
    `<input type="password" id="a-npw" placeholder="${t('newPassPh')}" autocomplete="new-password" dir="ltr">`+
    `<button class="pill" data-acc="resetpw">${t('savePass')}</button><button class="link" data-acc="sendcode">${t('resendCode')}</button></div>`;
}
function accountHTML(){
  const em=Cloud.account();
  if(!em){
    if(accUI.forgot)return forgotHTML();
    if(accUI.sent)return otpHTML();
    return authFormHTML();
  }
  const ini=(em||'?').charAt(0).toUpperCase();
  const st=cst==='error'?t('accErr'):cst==='syncing'?t('syncing'):'';
  return `<div class="group"><button class="row avrow" data-acc="avatar"><span class="avatar">${accUI.avatar?`<img src="${accUI.avatar}" alt="">`:`<span>${ini}</span>`}</span><span class="grow"><b>${t('myAccount')}</b><small dir="ltr">${em}</small></span><i data-ic="chevron mirror"></i></button></div>`+
    `<div class="group">${accRow('cem','mail',t('changeEmail'))}${accRow('cpw','lock',accUI.pwd===false?t('addPassword'):t('changePass'))}</div>`+
    `<div class="group">${accRow('sync','refresh',t('syncNow'),st)}</div>`+
    `<div class="group">${accRow('out','logout',t('signOut'))}${accRow('del','trash',t('deleteAccount'),'','bad')}</div>`;
}
function renderAcc(){const el=$('#acct');if(!el)return;if(!Cloud.available){el.innerHTML='';return}el.innerHTML=accountHTML();icons(el)}
let accSheet=null;
const setBusy=(btn,on)=>{if(!btn||!btn.isConnected)return;if(on){btn.dataset.label=btn.innerHTML;btn.disabled=true;btn.classList.add('busy');btn.innerHTML='<span class="spin"></span>'}else{btn.disabled=false;btn.classList.remove('busy');btn.innerHTML=btn.dataset.label||btn.innerHTML}};
async function accRun(x,btn){setBusy(btn,true);try{await accAction(x)}finally{setBusy(btn,false)}}
async function loadAvatar(){try{accUI.avatar=await Cloud.avatarUrl();accUI.pwd=await Cloud.hasPassword();renderAcc()}catch(e){}}
function goProfile(){if(accSheet){accSheet.close();accSheet=null}show('profile');loadAvatar()}
// Code-confirmed actions: sends a 6-digit code to the account email, then runs onOk(code, dialog) when confirmed
function codeGate(title,sendFn,onOk,extra=''){
  const m=modal(`<div class="shead"><button class="cib" data-close aria-label="${t('back')}"><i data-ic="back mirror"></i></button></div><h2>${title}</h2><p class="muted c">${t('gateBody')}</p>${extra}`+
    `<input id="g-code" inputmode="numeric" maxlength="6" placeholder="${t('codePh')}" dir="ltr" class="code"><div class="stack"><button class="pill" data-x="ok">${t('verify')}</button><button class="link" data-x="resend">${t('resendCode')}</button></div>`);
  icons(m.el);
  (async()=>{try{await sendFn();toast(t('codeSent'))}catch(err){toast(authMsg(err))}})();
  m.el.addEventListener('click',async e=>{
    const b=e.target.closest('[data-x]');if(!b)return;
    if(b.dataset.x==='resend'){try{await sendFn();toast(t('codeSent'))}catch(err){toast(authMsg(err))}return}
    const c=$('#g-code',m.el).value.trim();
    if(!/^\d{6}$/.test(c))return toast(t('codeInvalid'));
    setBusy(b,true);
    try{await onOk(c,m.el);m.close()}catch(err){setBusy(b,false);toast(authMsg(err))}
  });
}
async function accAuthAction(x){
  const ev=($('#a-em')?$('#a-em').value:'').trim(),pv=$('#a-pw')?$('#a-pw').value:'';
  switch(x){
    case 'google':{
      const url=await Cloud.googleUrl();
      if(window.AndroidBridge&&AndroidBridge.openUrl)AndroidBridge.openUrl(url);else location.href=url;
      return true;
    }
    case 'up':{
      if(!emOK(ev))return toast(t('invalidEmail')),true;
      if(pv.length<8)return toast(t('passShort')),true;
      accUI.email=ev;
      try{
        const r=await Cloud.signUp(ev,pv);
        if(r.confirm){accUI.sent=true;renderAcc();return true}
        await Cloud.refresh();toast(t('signedIn'));goProfile();return true;
      }catch(err){
        const msg=(err&&err.message)||'';
        if(!/already/i.test(msg))throw err;
        // the email already has an account: sign in if the password matches, otherwise send a reset code
        try{await Cloud.signIn(ev,pv);await Cloud.refresh();toast(t('signedIn'));goProfile()}
        catch(e2){
          if(/not confirmed/i.test((e2&&e2.message)||'')){accUI.sent=true;renderAcc();return true}
          await Cloud.sendResetCode(ev);accUI.forgot={step:1,email:ev};renderAcc();toast(t('emailExists'));
        }
        return true;
      }
    }
    case 'in':{
      if(!emOK(ev)||!pv)return toast(t('authNeed')),true;
      accUI.email=ev;
      try{await Cloud.signIn(ev,pv)}
      catch(err){
        if(/not confirmed/i.test((err&&err.message)||'')){accUI.sent=true;renderAcc();toast(t('confirmFirst'));return true}
        throw err;
      }
      await Cloud.refresh();toast(t('signedIn'));goProfile();return true;
    }
    case 'verify':{
      const c=($('#a-code')?$('#a-code').value:'').trim();
      if(!/^\d{6}$/.test(c))return toast(t('codeInvalid')),true;
      await Cloud.verifySignup(accUI.email,c);
      accUI.sent=false;toast(t('signedIn'));goProfile();return true;
    }
    case 'resend':
      await Cloud.resendSignup(accUI.email);toast(t('codeSent'));return true;
    case 'back':
      accUI.sent=false;accUI.forgot=null;renderAcc();return true;
    case 'forgot':
      accUI.forgot={step:0,email:ev};renderAcc();return true;
    case 'sendcode':{
      const v=ev||(accUI.forgot&&accUI.forgot.email)||'';
      if(!emOK(v))return toast(t('enterEmail')),true;
      await Cloud.sendResetCode(v);
      accUI.forgot={step:1,email:v};toast(t('codeSent'));renderAcc();return true;
    }
    case 'resetpw':{
      const c=($('#a-code')?$('#a-code').value:'').trim(),np=$('#a-npw')?$('#a-npw').value:'';
      if(!/^\d{6}$/.test(c))return toast(t('codeInvalid')),true;
      if(np.length<8)return toast(t('passShort')),true;
      await Cloud.verifyRecovery(accUI.forgot.email,c);
      await Cloud.setPassword(np);
      accUI.forgot=null;toast(t('newPassOk'));goProfile();return true;
    }
  }
  return false;
}
async function accAction(x){
  if(await accAuthAction(x).catch(err=>{toast(authMsg(err));return true}))return;
  try{
    if(x==='avatar'){
      const m=modal(`<h2>${t('avatarTitle')}</h2><div class="avbig">${accUI.avatar?`<img src="${accUI.avatar}" alt="">`:`<span>${(Cloud.account()||'?').charAt(0).toUpperCase()}</span>`}</div><input type="file" id="av-file" accept="image/png,image/jpeg,image/webp" hidden><div class="stack"><button class="pill" data-x="pick">${t('pickPhoto')}</button><button class="pill sec" data-close>${t('cancel')}</button></div>`);
      m.el.addEventListener('click',async e=>{
        if(e.target.closest('[data-x="pick"]'))return $('#av-file',m.el).click();
      });
      $('#av-file',m.el).addEventListener('change',async e=>{
        const f=e.target.files&&e.target.files[0];if(!f)return;
        if(f.size>2*1024*1024)return toast(t('photoTooBig'));
        try{accUI.avatar=await Cloud.uploadAvatar(f);m.close();renderAcc();toast(t('photoSaved'))}catch(err){toast(authMsg(err))}
      });
      return;
    }
    if(x==='sync'){Cloud.run();return toast(t('syncing'))}
    if(x==='out'){
      const m=modal(`<h2>${t('signOut')}</h2><p class="muted">${t('signOutBody')}</p><div class="stack"><button class="pill bad" data-x>${t('signOut')}</button><button class="pill sec" data-close>${t('cancel')}</button></div>`);
      m.el.addEventListener('click',async e=>{
        const b=e.target.closest('[data-x]');if(!b)return;setBusy(b,true);
        try{await Cloud.signOut();m.close();accUI={mode:'in',sent:false,forgot:null,email:'',avatar:null};if(view==='profile')show('settings');else renderAcc();toast(t('signedOut'))}
        catch(err){setBusy(b,false);toast(authMsg(err))}
      });
      return;
    }
    if(x==='cem'){
      const m=modal(`<div class="shead"><button class="cib" data-close aria-label="${t('back')}"><i data-ic="back mirror"></i></button></div><h2>${t('changeEmail')}</h2><p class="muted c">${t('changeEmailBody')}</p><input type="email" id="ne" placeholder="username@gmail.com" dir="ltr"><div class="stack"><button class="pill" data-x>${t('sendCode')}</button></div>`);
      icons(m.el);
      m.el.addEventListener('click',async e=>{
        const b=e.target.closest('[data-x]');if(!b)return;
        const v=$('#ne',m.el).value.trim();if(!emOK(v))return toast(t('invalidEmail'));
        setBusy(b,true);
        try{await Cloud.changeEmail(v);m.close();
          codeGate(t('changeEmail'),async()=>{},async c=>{await Cloud.verifyEmailChange(v,c);await Cloud.refresh();if(Cloud.account()===v){toast(t('emailChanged'));renderAcc()}else{toast(t('emailPending'));renderAcc()}});
        }catch(err){setBusy(b,false);toast(authMsg(err))}
      });
      return;
    }
    if(x==='cpw'){
      const em=Cloud.account();const noPwd=accUI.pwd===false;
      codeGate(noPwd?t('addPassword'):t('changePass'),()=>Cloud.sendResetCode(em),async(c,el)=>{
        const np=$('#g-npw',el).value;if(np.length<8)throw new Error(t('passShort'));
        await Cloud.verifyRecovery(em,c);await Cloud.setPassword(np);toast(t('newPassOk'));
      },`${noPwd?`<p class="muted c">${t('addPassBody')}</p>`:''}<input type="password" id="g-npw" placeholder="${t('newPassPh')}" autocomplete="new-password" dir="ltr">`);
      return;
    }
    if(x==='del'){
      const em=Cloud.account();
      codeGate(t('deleteAccount'),()=>Cloud.sendResetCode(em),async c=>{
        await Cloud.verifyRecovery(em,c);await Cloud.deleteAccount();
        accUI={mode:'up',sent:false,forgot:null,email:'',avatar:null};
        if(view==='profile')show('settings');else renderAcc();toast(t('accountDeleted'));
      },`<p class="muted c">${t('deleteAccountBody')}</p>`);
      return;
    }
  }catch(err){toast(authMsg(err))}
}
function recoveryModal(){
  const m=modal(`<h2>${t('recoverTitle')}</h2><input type="password" id="np" placeholder="${t('newPass')}" autocomplete="new-password" dir="ltr"><div class="stack"><button class="pill" data-x>${t('save')}</button></div>`);
  m.el.addEventListener('click',async e=>{if(!e.target.closest('[data-x]'))return;const v=$('#np',m.el).value;if(v.length<8)return toast(t('passShort'));try{await Cloud.setPassword(v);m.close();toast(t('newPassOk'));renderAcc()}catch(err){toast(authMsg(err))}});
}
(()=>{const el=$('#acct');if(!el)return;
  el.addEventListener('click',e=>{
    const md=e.target.closest('[data-acc-mode]');if(md){accUI.mode=md.dataset.accMode;accUI.sent=false;return renderAcc()}
    const b=e.target.closest('[data-acc]');if(b&&!b.disabled)accRun(b.dataset.acc,b);
  });
})();
window.authLink=u=>Cloud.handleLink(u);
function clearModal(){
  const sig=!!Cloud.account();
  const m=modal(`<h2>${t('clearTitle')}</h2><p class="muted">${t('clearChoose')}</p>${sig?`<p class="muted">${t('clearSignedNote')}</p>`:''}<div class="stack"><button class="pill" data-x="dev">${t('clearLocal')}</button>${sig?`<button class="pill bad" data-x="all">${t('clearAll')}</button>`:''}<button class="pill sec" data-close>${t('cancel')}</button></div>`);
  m.el.addEventListener('click',e=>{
    const b=e.target.closest('[data-x]');if(!b)return;
    const scope=b.dataset.x;m.close();
    const c=modal(`<h2>${t('clearConfirmTitle')}</h2><p class="muted">${scope==='all'?t('clearAllConfirm'):t('clearLocalConfirm')}</p><div class="stack"><button class="pill bad" data-y>${t('clearOk')}</button><button class="pill sec" data-close>${t('cancel')}</button></div>`);
    c.el.addEventListener('click',async ev=>{
      if(!ev.target.closest('[data-y]'))return;
      try{
        if(scope==='all'&&Cloud.account())await Cloud.clearCloud();
        else if(Cloud.account())Cloud.resetLocal();
        d.logs={};S.save(d);syncDay();c.close();render();toast(t('cleared'));
      }catch(err){toast(authMsg(err))}
    });
  });
}
$('#file').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  const inc=S.parse(await f.text(),f.name);if(!inc)return toast(t('invalid'));
  const r=S.diff(d,inc),done=u=>{S.apply(d,inc,r,u);const mk=Object.keys(inc).sort()[0];if(mk&&(!set.since||mk<set.since)){set.since=mk;save()}render();toast(t('imported'))};
  if(!r.conf.length)return done(false);
  const m=modal(`<h2>${t('conflictTitle')}</h2><p class="muted">${t('conflictBody').replace('{n}',num(r.conf.length))}</p><div class="stack"><button class="pill" data-x="1">${t('useImported')}</button><button class="pill sec" data-x="0">${t('keepMine')}</button><button class="pill sec" data-close>${t('cancel')}</button></div>`);
  m.el.addEventListener('click',ev=>{const b=ev.target.closest('[data-x]');if(b){m.close();done(b.dataset.x==='1')}});
});
$('#t-rem').addEventListener('change',async e=>{
  if(AB&&AB.setReminder){set.reminder=e.target.checked;save();arm();return}
  if(e.target.checked){
    let p='denied';if('Notification'in window)p=Notification.permission==='granted'?'granted':await Notification.requestPermission();
    if(p!=='granted'){e.target.checked=false;set.reminder=false;save();return toast(t('permDenied'))}
  }
  set.reminder=e.target.checked;save();arm();
});

document.addEventListener('click',e=>{
  const q=s=>e.target.closest(s);let b;
  if(b=q('.pp'))return log(b.dataset.p,b.dataset.s);
  if(b=q('.day')){sel=S.fromKey(b.dataset.k);return renderHome()}
  if(b=q('[data-pick]')){
    if(b.dataset.pick==='cal')return pickModal(sel,true,(y,m)=>{sel=new Date(y,m,Math.min(sel.getDate(),new Date(y,m+1,0).getDate()));renderHome()});
    return pickModal(anchor,mode==='month',(y,m)=>{anchor=new Date(y,mode==='month'?m:0,1);renderStats()});
  }
  if(b=q('[data-nav]')){const n=+b.dataset.nav;sel=exp?new Date(sel.getFullYear(),sel.getMonth()+n,1):new Date(sel.getFullYear(),sel.getMonth(),sel.getDate()+7*n);return renderHome()}
  if(b=q('[data-sn]')){const n=+b.dataset.sn,y=anchor.getFullYear(),m=anchor.getMonth();anchor=mode==='month'?new Date(y,m+n,1):new Date(y+n,0,1);return renderStats()}
  if(b=q('[data-mode]')){mode=b.dataset.mode;return renderStats()}
  if(b=q('[data-view]'))return show(b.dataset.view);
  if(b=q('[data-lang]')){set.lang=b.dataset.lang;save();applyLang();arm();flash();return render()}
  if(b=q('.tile')){set.theme=b.dataset.th;save();applyTheme();flash();$$('.tile').forEach(x=>x.classList.toggle('on',x.dataset.th===set.theme));return render()}
  if(b=q('[data-accent]'))return setAccent(b.dataset.accent);
  if(q('#btn-today')){sel=new Date();sel.setHours(0,0,0,0);return renderHome()}
  if(q('#btn-opts'))return optsMenu(q('#btn-opts'));
  if(q('#btn-exp')){exp=!exp;$('#cal').classList.toggle('exp',exp);$('#btn-exp').classList.toggle('exp',exp);return}
  if(b=q('[data-act]')){({account:()=>openAccount(),appearance:themeModal,rule:ruleMenu,export:exportModal,share:shareApp,rate:rateModal,update:checkUpdate,import:()=>$('#file').click(),dev:devModal,hijri:hijriModal,rtime:timeModal,report:reportModal,ntest:()=>{if(AB&&AB.testNotify)AB.testNotify()},clear:clearModal})[b.dataset.act]()}
});

const FILES=['index.html','style.css','storage.js','app.js'];let loaded=null;
async function buildHash(fresh){const x=await Promise.all(FILES.map(f=>fetch(f,fresh?{cache:'no-store'}:{}).then(r=>{if(!r.ok)throw 0;return r.text()})));let h=0;for(const c of x.join(''))h=(h*31+c.charCodeAt(0))|0;return h}
buildHash(false).then(h=>loaded=h).catch(()=>{});
async function checkUpdate(){
  if(AB){if(LINKS.update&&AB.openUrl)AB.openUrl(LINKS.update);else toast(t('upToDate'));return}
  toast(t('checking'));
  try{
    const h=await buildHash(true);if(loaded===null||h===loaded)return toast(t('upToDate'));
    const m=modal(`<h2>${t('updAvail')}</h2><div class="stack"><button class="pill" data-x>${t('updNow')}</button><button class="pill sec" data-close>${t('cancel')}</button></div>`);
    m.el.addEventListener('click',e=>{if(e.target.closest('[data-x]'))location.reload()});
  }catch(e){toast(t('updErr'))}
}
async function shareApp(){
  if(AB&&AB.share)return AB.share(t('shareText')+(LINKS.share?'\n'+LINKS.share:''));
  const u={title:t('app'),text:t('shareText'),url:location.href.split('#')[0]};
  try{if(navigator.share)await navigator.share(u);else{await navigator.clipboard.writeText(u.url);toast(t('copied'))}}catch(e){}
}
function rateModal(){
  if(LINKS.rate)return AB&&AB.openUrl?AB.openUrl(LINKS.rate):window.open(LINKS.rate,'_blank');
  const draw=n=>[1,2,3,4,5].map(i=>`<button class="cib star${i<=n?' on':''}" data-star="${i}" aria-label="${i}">${icon('star')}</button>`).join('');
  const m=modal(`<h2>${t('rate')}</h2><p class="muted c" id="rmsg">${t('rateHelp')}</p><div class="soc" id="stars">${draw(set.rating||0)}</div><button class="pill sec" data-close>${t('close')}</button>`);
  m.el.addEventListener('click',e=>{const b=e.target.closest('[data-star]');if(!b)return;set.rating=+b.dataset.star;save();$('#stars',m.el).innerHTML=draw(set.rating);$('#rmsg',m.el).textContent=t('rateThanks')});
}
function optsMenu(btn){
  const has=!!d.logs[S.key(sel)],fut=isFut(sel);
  const m=modal(`<button class="mrow" data-m="all"${fut?' disabled':''}>${icon('checks')}<span>${t('markAll')}</span></button><div class="mdiv"></div><button class="mrow bad" data-m="clr"${has&&!fut?'':' disabled'}>${icon('eraser')}<span>${t('clearDay')}</span></button>`,'pop');
  const dg=$('.dialog',m.el),r=btn.getBoundingClientRect();dg.style.top=(r.bottom+8)+'px';
  if(document.documentElement.dir==='rtl')dg.style.left=Math.max(8,r.left)+'px';else dg.style.right=Math.max(8,innerWidth-r.right)+'px';
  m.el.addEventListener('click',e=>{
    const b=e.target.closest('[data-m]');if(!b||b.disabled)return;const k=S.key(sel);
    if(b.dataset.m==='all')d.logs[k]=Object.fromEntries(P.map(p=>[p,'done']));else delete d.logs[k];
    save();m.close();renderHome();
  });
}
(()=>{const m=getComputedStyle(document.documentElement).getPropertyValue('--img-icon').match(/url\(["']?(.*?)["']?\)/);if(m){const l=document.createElement('link');l.rel='icon';l.href=m[1];document.head.append(l)}})();
window.notifDenied=()=>{set.reminder=false;save();if(view==='settings')renderSettings();toast(t('notifOff'));if(AB&&AB.openNotifSettings)AB.openNotifSettings()};
window.handleBack=()=>{if($('#welcome')){closeWelcome();return true}const s=$$('.scrim');if(s.length){s[s.length-1].click();return true}if(view==='prefs'||view==='profile'){show('settings');return true}if(view!=='home'){show('home');return true}return false};
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if(AB&&!LINKS.update){const r=$('[data-act="update"]');if(r)r.remove()}
window.addEventListener('languagechange',()=>{if(set.lang==='auto'){applyLang();render()}});
Cloud.start({getLogs:()=>d.logs,setLogs:l=>{d.logs=l;S.save(d);syncDay();render()},recovery:()=>recoveryModal(),state:(s)=>{cst=s;if(s==='linkerr')toast(t('authErr'));if(s==='in'&&accSheet)return goProfile();if(view==='settings')renderSettings();if(view==='profile')renderAcc()}});
if(!set.v3){if(!set.accent||set.accent.toLowerCase()==='#c96f4f')set.accent='#3FAE8C';set.v3=true}
icons();applyLang();applyTheme();applyAccent();autoMiss();show('home');arm();midnight();welcome();if(set.onboarded&&!set.seenAcct)featureScreen();if($('#r-ntest'))$('#r-ntest').hidden=!AB;document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(autoMiss())render();Cloud.schedule(0)}});
})();
