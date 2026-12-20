(()=>{
const S=Store,P=S.PRAYERS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T={
ar:{app:'متتبع الصلاة',home:'الرئيسية',stats:'الإحصائيات',settings:'الإعدادات',today:'اليوم',expand:'توسيع التقويم',prev:'السابق',next:'التالي',back:'رجوع',
 fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء',done:'أداء',makeup:'قضاء',missed:'تفويت',
 monthly:'شهري',annual:'سنوي',unlogged:'غير مسجلة',options:'خيارات',markAll:'تحديد الكل كأداء',clearDay:'مسح هذا اليوم',share:'مشاركة التطبيق',rate:'تقييم التطبيق',update:'التحقق من التحديثات',rateHelp:'اضغط على نجمة لتقييم التطبيق',rateThanks:'شكرًا لتقييمك! تم حفظه على جهازك',shareText:'تتبّع صلواتك اليومية مع متتبع الصلاة',copied:'تم نسخ الرابط',checking:'جارٍ التحقق…',upToDate:'أنت تستخدم أحدث إصدار',updAvail:'يتوفر إصدار جديد',updNow:'تحديث الآن',updErr:'تعذر التحقق من التحديثات',accent:'لون التطبيق',exportHelp:'اختر نوع الملف',role:'مصمم هويات بصرية ومواقع',ruleA:'الأداء فقط',ruleB:'الأداء + القضاء',prayers:'الصلوات',
 general:'عام',language:'اللغة',appearance:'المظهر',light:'فاتح',dark:'داكن',system:'النظام',
 tracking:'التتبع',rule:'طريقة حساب الالتزام',reminder:'تذكير نهاية اليوم',reminderHelp:'إشعار الساعة 9 مساءً إذا بقيت صلوات غير مسجلة',
 data:'البيانات',export:'تصدير البيانات',import:'استيراد البيانات',about:'حول',developer:'المطور',clear:'مسح كل البيانات',
 conflictTitle:'تعارض في البيانات',conflictBody:'يوجد {n} يومًا بحالات مختلفة عن بياناتك الحالية. ماذا تفضّل؟',useImported:'استخدام المستورد',keepMine:'الإبقاء على بياناتي',cancel:'إلغاء',
 clearTitle:'مسح كل البيانات؟',clearBody:'سيتم حذف كل السجلات من هذا الجهاز ولا يمكن التراجع.',del:'حذف',imported:'تم الاستيراد',invalid:'ملف غير صالح',permDenied:'لم يتم السماح بالإشعارات',
 reminderMsg:'لا تنسَ تسجيل صلواتك اليوم',devName:'أحمد خليل',bio:'مصمم هويات بصرية ومواقع شخصية. أحوّل الأفكار إلى حضور بصري واضح ومتناسق، وأبني هويات ومواقع تساعد المشاريع على الظهور باحترافية.',version:'الإصدار',close:'إغلاق',noData:'لا توجد بيانات'},
en:{app:'Prayer Tracker',home:'Home',stats:'Statistics',settings:'Settings',today:'Today',expand:'Expand calendar',prev:'Previous',next:'Next',back:'Back',
 fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha',done:'Performance',makeup:'Makeup',missed:'Missed',
 monthly:'Monthly',annual:'Annual',unlogged:'Unlogged',options:'Options',markAll:'Mark all as performed',clearDay:'Clear this day',share:'Share app',rate:'Rate app',update:'Check for updates',rateHelp:'Tap a star to rate the app',rateThanks:'Thanks for rating! Saved on your device',shareText:'Track your daily prayers with Prayer Tracker',copied:'Link copied',checking:'Checking…',upToDate:'You’re on the latest version',updAvail:'A new version is available',updNow:'Update now',updErr:'Couldn’t check for updates',accent:'App color',exportHelp:'Choose a file type',role:'Visual Identity & Web Designer',ruleA:'Performance only',ruleB:'Performance + Makeup',prayers:'Prayers',
 general:'General',language:'Language',appearance:'Appearance',light:'Light',dark:'Dark',system:'System',
 tracking:'Tracking',rule:'Compliance calculation',reminder:'End-of-day reminder',reminderHelp:'A 9 PM notification if prayers are still unlogged',
 data:'Data',export:'Export data',import:'Import data',about:'About',developer:'Developer',clear:'Clear all data',
 conflictTitle:'Data conflict',conflictBody:'{n} days have different statuses than your current data. What would you like to do?',useImported:'Use imported',keepMine:'Keep my data',cancel:'Cancel',
 clearTitle:'Clear all data?',clearBody:'All logs will be deleted from this device. This can’t be undone.',del:'Delete',imported:'Import complete',invalid:'Invalid file',permDenied:'Notifications are not allowed',
 reminderMsg:'Don’t forget to log today’s prayers',devName:'Ahmad Khalel',bio:'Visual identity and personal website designer. I turn ideas into a clear, consistent visual presence, with identities and sites that help projects look professional.',version:'Version',close:'Close',noData:'No data'}
};
const AB=window.AndroidBridge||null,LINKS={share:'',rate:'',update:''},VERSION='1.1.0',d=S.load(),set=d.settings,save=()=>{S.save(d);syncDay()};
let sel=new Date(),exp=false,mode='month',anchor=new Date(),view='home';sel.setHours(0,0,0,0);
const t=k=>T[set.lang][k]||k,L=()=>set.lang==='ar'?'ar-EG':'en',num=n=>n.toLocaleString(L());
const arm=()=>AB&&AB.setReminder?AB.setReminder(!!set.reminder,t('app'),t('reminderMsg'),21,0):S.remind(set.reminder,t('reminderMsg'),t('app'));
function syncDay(){if(AB&&AB.setDay){const k=S.key(new Date()),l=d.logs[k]||{};AB.setDay(k,P.every(p=>l[p]))}}

function icons(root=document){$$('[data-ic]',root).forEach(e=>{const[n,...c]=e.dataset.ic.split(' ');e.outerHTML=`<svg class="ic ${c.join(' ')}"><use href="#i-${n}"/></svg>`})}
const icon=(n,c='')=>`<svg class="ic ${c}"><use href="#i-${n}"/></svg>`;
function applyLang(){
  const h=document.documentElement;h.lang=set.lang;h.dir=set.lang==='ar'?'rtl':'ltr';
  document.title=set.lang==='ar'?'متتبع الصلاة | Prayer Tracker':'Prayer Tracker | متتبع الصلاة';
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
  const close=()=>{s.classList.remove('in');setTimeout(()=>s.remove(),180)};
  s.addEventListener('click',e=>{if(e.target===s||e.target.closest('[data-close]'))close()});
  return{el:s,close};
}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('in');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('in'),2200)}

function show(v){
  view=v;$$('.view').forEach(e=>e.classList.toggle('on',e.id===v));
  $$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.view===v));
  scrollTo(0,0);render();
}
function render(){({home:renderHome,stats:renderStats,settings:renderSettings})[view]()}

function renderHome(){renderCal();renderList()}
function renderCal(){
  const y=sel.getFullYear(),m=sel.getMonth(),f=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),w=Math.ceil((f.getDay()+n)/7),s0=new Date(y,m,1-f.getDay());
  const my={month:'long',year:'numeric'};
  let h=`<div class="chead"><button class="cib" data-nav="-1" aria-label="${t('prev')}">${icon('back','mirror')}</button><div class="ctitle"><b>${S.fmt(sel,my,0,L())}</b><span class="tag">${S.fmt(sel,my,1,L())}</span></div><button class="cib" data-nav="1" aria-label="${t('next')}">${icon('chevron','mirror')}</button></div>`;
  h+=`<div class="dow">${[...Array(7)].map((_,i)=>`<span>${S.fmt(new Date(2023,0,1+i),{weekday:'short'},0,L())}</span>`).join('')}</div>`;
  const tk=S.key(new Date()),sk=S.key(sel);
  for(let r=0;r<w;r++){
    let cells='',cur=false;
    for(let c=0;c<7;c++){
      const dt=new Date(s0.getFullYear(),s0.getMonth(),s0.getDate()+r*7+c),k=S.key(dt),l=d.logs[k]||{};
      if(k===sk)cur=true;
      cells+=`<button class="day${dt.getMonth()!==m?' o':''}${k===sk?' sel':''}${k===tk?' td':''}" data-k="${k}"><b>${S.fmt(dt,{day:'numeric'},0,L())}</b><i>${S.fmt(dt,{day:'numeric'},1,L())}</i><span class="dots">${P.map(p=>`<em class="${l[p]||''}"></em>`).join('')}</span></button>`;
    }
    h+=`<div class="wk${cur?' cur':''}"><div>${cells}</div></div>`;
  }
  const c=$('#cal');c.innerHTML=h;c.classList.toggle('exp',exp);
}
function renderList(){
  const l=d.logs[S.key(sel)]||{};
  $('#dlabel').textContent=S.fmt(sel,{weekday:'long',day:'numeric',month:'long'},0,L());
  $('#hlabel').textContent=S.fmt(sel,{day:'numeric',month:'long',year:'numeric'},1,L());
  $('#plist').innerHTML=P.map(p=>`<div class="row pr"><span class="pname">${t(p)}</span>${['done','makeup','missed'].map(s=>`<button class="pp${l[p]===s?' on':''}" data-p="${p}" data-s="${s}" aria-pressed="${l[p]===s}">${t(s)}</button>`).join('')}</div>`).join('');
}
function log(p,s){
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
  $('#slabel').textContent=mo?S.fmt(anchor,{month:'long',year:'numeric'},0,L()):S.fmt(anchor,{year:'numeric'},0,L());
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
  $('#v-theme').textContent=t(set.theme);$('#v-rule').textContent=t(set.rule==='perf'?'ruleA':'ruleB');$('#t-rem').checked=set.reminder;$('#ver').textContent=t('version')+' '+VERSION;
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
function devModal(){
  const soc=[['logo-ig','https://Instagram.com/TheAhmdKhalel','Instagram'],['logo-yt','https://YouTube.com/@TheAhmdKhalel','YouTube'],['logo-tg','https://t.me/AhmadKhalel','Telegram'],['logo-x','https://x.com/TheAhmdKhalel','X']];
  modal(`<div class="photo" role="img" aria-label="${t('devName')}"></div><div class="center"><h2>${t('devName')}</h2><span class="tag">${t('role')}</span></div><p class="muted c">${t('bio')}</p><div class="soc">${soc.map(([i,u,n])=>`<a class="cib" href="${u}" target="_blank" rel="noopener" aria-label="${n}">${icon(i)}</a>`).join('')}</div><a class="pill wide" href="https://AhmadKhalel.com" target="_blank" rel="noopener">AhmadKhalel.com</a><p class="muted c">${t('version')} ${VERSION}</p><button class="pill sec" data-close>${t('close')}</button>`);
}
function clearModal(){
  const m=modal(`<h2>${t('clearTitle')}</h2><p class="muted">${t('clearBody')}</p><div class="stack"><button class="pill bad" data-x>${t('del')}</button><button class="pill sec" data-close>${t('cancel')}</button></div>`);
  m.el.addEventListener('click',e=>{if(e.target.closest('[data-x]')){d.logs={};save();m.close();render()}});
}
$('#file').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  const inc=S.parse(await f.text(),f.name);if(!inc)return toast(t('invalid'));
  const r=S.diff(d,inc),done=u=>{S.apply(d,inc,r,u);render();toast(t('imported'))};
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
  if(b=q('[data-nav]')){const n=+b.dataset.nav;sel=exp?new Date(sel.getFullYear(),sel.getMonth()+n,1):new Date(sel.getFullYear(),sel.getMonth(),sel.getDate()+7*n);return renderHome()}
  if(b=q('[data-sn]')){const n=+b.dataset.sn,y=anchor.getFullYear(),m=anchor.getMonth();anchor=mode==='month'?new Date(y,m+n,1):new Date(y+n,0,1);return renderStats()}
  if(b=q('[data-mode]')){mode=b.dataset.mode;return renderStats()}
  if(b=q('[data-view]'))return show(b.dataset.view);
  if(b=q('[data-lang]')){set.lang=b.dataset.lang;save();applyLang();arm();return render()}
  if(b=q('.tile')){set.theme=b.dataset.th;save();applyTheme();$$('.tile').forEach(x=>x.classList.toggle('on',x.dataset.th===set.theme));return render()}
  if(b=q('[data-accent]'))return setAccent(b.dataset.accent);
  if(q('#btn-today')){sel=new Date();sel.setHours(0,0,0,0);return renderHome()}
  if(q('#btn-opts'))return optsMenu(q('#btn-opts'));
  if(q('#btn-exp')){exp=!exp;$('#cal').classList.toggle('exp',exp);$('#btn-exp').classList.toggle('exp',exp);return}
  if(b=q('[data-act]')){({appearance:themeModal,rule:ruleMenu,export:exportModal,share:shareApp,rate:rateModal,update:checkUpdate,import:()=>$('#file').click(),dev:devModal,clear:clearModal})[b.dataset.act]()}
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
  const has=!!d.logs[S.key(sel)];
  const m=modal(`<button class="mrow" data-m="all">${icon('checks')}<span>${t('markAll')}</span></button><div class="mdiv"></div><button class="mrow bad" data-m="clr"${has?'':' disabled'}>${icon('eraser')}<span>${t('clearDay')}</span></button>`,'pop');
  const dg=$('.dialog',m.el),r=btn.getBoundingClientRect();dg.style.top=(r.bottom+8)+'px';
  if(document.documentElement.dir==='rtl')dg.style.left=Math.max(8,r.left)+'px';else dg.style.right=Math.max(8,innerWidth-r.right)+'px';
  m.el.addEventListener('click',e=>{
    const b=e.target.closest('[data-m]');if(!b||b.disabled)return;const k=S.key(sel);
    if(b.dataset.m==='all')d.logs[k]=Object.fromEntries(P.map(p=>[p,'done']));else delete d.logs[k];
    save();m.close();renderHome();
  });
}
(()=>{const m=getComputedStyle(document.documentElement).getPropertyValue('--img-icon').match(/url\(["']?(.*?)["']?\)/);if(m){const l=document.createElement('link');l.rel='icon';l.href=m[1];document.head.append(l)}})();
window.handleBack=()=>{const s=$$('.scrim');if(s.length){s[s.length-1].click();return true}if(view!=='home'){show('home');return true}return false};
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if(AB&&!LINKS.update){const r=$('[data-act="update"]');if(r)r.remove()}
icons();applyLang();applyTheme();applyAccent();show('home');arm();
})();
