const Store=(()=>{
const KEY='prayer-tracker:v1',P=['fajr','dhuhr','asr','maghrib','isha'],ST=['done','makeup','missed'],DATE=/^\d{4}-\d{2}-\d{2}$/;
const def=()=>({logs:{},settings:{lang:'auto',theme:'dark',rule:'perf',reminder:false,rtime:'21:00',onboarded:false,since:'',missedUpTo:'',accent:'#C96F4F',hijri:{show:true,adj:0,ov:[]}}});
const AB=()=>window.AndroidBridge||null;
function load(){
  let raw=null;try{raw=localStorage.getItem(KEY)}catch(e){}
  if(!raw&&AB()&&AB().loadBackup){try{raw=AB().loadBackup()||null}catch(e){}}
  try{const d=JSON.parse(raw);if(d&&d.logs){d.settings={...def().settings,...d.settings};return d}}catch(e){}
  return def();
}
function save(d){const j=JSON.stringify(d);try{localStorage.setItem(KEY,j)}catch(e){}try{if(AB()&&AB().saveBackup)AB().saveBackup(j)}catch(e){}}
const pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromKey=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
// Hijri via Intl "islamic" calendar, Gregorian otherwise
const fmt=(d,o,hijri,loc)=>new Intl.DateTimeFormat(loc+(hijri?'-u-ca-islamic':''),o).format(d);
// rule: 'perf' = Performance only, 'both' = Performance + Makeup
function stats(d,from,to,rule){
  const per={},tot={done:0,makeup:0,missed:0,unlogged:0},today=new Date();today.setHours(0,0,0,0);const sn=d.settings.since?fromKey(d.settings.since):null;
  P.forEach(p=>per[p]={done:0,makeup:0,missed:0,unlogged:0});
  // every prayer slot up to today counts; slots with no status are "unlogged"
  for(let dt=new Date(from);dt<=to;dt.setDate(dt.getDate()+1)){
    const l=d.logs[key(dt)]||{},past=dt<=today&&(!sn||dt>=sn);
    for(const p of P){const s=l[p]||(past?'unlogged':null);if(s){per[p][s]++;tot[s]++}}
  }
  const pct=o=>{const n=o.done+o.makeup+o.missed+o.unlogged;return n?Math.round((o.done+(rule==='both'?o.makeup:0))/n*100):0};
  return{per,tot,pct:pct(tot),pp:P.map(p=>pct(per[p]))};
}
function download(name,text,type){if(AB()&&AB().saveFile){AB().saveFile(name,text,type);return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}
function exportAll(d,type){
  const day=key(new Date());
  if(type==='json')download(`prayer-tracker-${day}.json`,JSON.stringify({app:'prayer-tracker',version:1,logs:d.logs},null,2),'application/json');
  else{const rows=['date,'+P.join(',')];Object.keys(d.logs).sort().forEach(k=>rows.push([k,...P.map(p=>d.logs[k][p]||'')].join(',')));download(`prayer-tracker-${day}.csv`,rows.join('\n'),'text/csv')}
}
function parse(text){
  const logs={},t=String(text).replace(/^\uFEFF/,'').trim();
  try{
    if(t[0]==='{'){
      const j=JSON.parse(t);
      for(const k in j.logs||{}){const o={};P.forEach(p=>{if(ST.includes(j.logs[k][p]))o[p]=j.logs[k][p]});if(DATE.test(k)&&Object.keys(o).length)logs[k]=o}
    }else{ // CSV: detects , or ; separators and ignores a BOM
      const first=t.split(/\r?\n/)[0],sep=first.includes(';')&&!first.includes(',')?';':',';
      const[h,...rs]=t.split(/\r?\n/),cols=h.split(sep).map(s=>s.trim().toLowerCase());
      rs.forEach(r=>{const c=r.split(sep),o={};cols.forEach((p,i)=>{const v=(c[i]||'').trim().toLowerCase();if(P.includes(p)&&ST.includes(v))o[p]=v});const k=(c[0]||'').trim();if(DATE.test(k)&&Object.keys(o).length)logs[k]=o});
    }
  }catch(e){return null}
  return Object.keys(logs).length?logs:null;
}
// Smart merge: new days are added, complementary prayers are combined, only same-prayer differences are conflicts
function diff(d,inc){
  const r={add:[],merge:[],conf:[]};
  for(const k in inc){const m=d.logs[k];if(!m){r.add.push(k);continue}
    if(P.some(p=>m[p]&&inc[k][p]&&m[p]!==inc[k][p]))r.conf.push(k);
    else if(P.some(p=>!m[p]&&inc[k][p]))r.merge.push(k)}
  return r;
}
function apply(d,inc,r,useImported){
  r.add.forEach(k=>d.logs[k]=inc[k]);
  r.merge.forEach(k=>d.logs[k]={...inc[k],...d.logs[k]});
  r.conf.forEach(k=>d.logs[k]=useImported?{...d.logs[k],...inc[k]}:{...inc[k],...d.logs[k]});
  save(d);
}
// Daily 9 PM reminder; works while the app is open or running in the background
let timer;
function remind(on,body,title,hh=21,mm=0){
  clearTimeout(timer);
  if(!on||!('Notification'in window)||Notification.permission!=='granted')return;
  const n=new Date(),t=new Date(n);t.setHours(hh,mm,0,0);if(t<=n)t.setDate(t.getDate()+1);
  timer=setTimeout(()=>{const l=load().logs[key(new Date())]||{};if(P.some(p=>!l[p]))new Notification(title,{body});remind(on,body,title,hh,mm)},t-n);
}
return{PRAYERS:P,load,save,key,fromKey,fmt,stats,exportAll,parse,diff,apply,remind};
})();
