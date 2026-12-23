// Optional account sync with Supabase. Guest mode never touches the network.
// Local data stays the source of truth; signed-in changes are pushed through sync_prayer_logs (last write wins per cell).
const Cloud=(()=>{
const URL='https://muoaftmxukqvpdonfpai.supabase.co',KEY='sb_publishable_6a8R9SdiLhvEplixwO6J8g_E5QCtNX1';
const SNAP_KEY='prayer-tracker:synced',ACCT_KEY='prayer-tracker:acct',P=Store.PRAYERS;
const sb=(window.supabase&&window.supabase.createClient)?window.supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}):null;
let email=null,hooks={state(){},getLogs(){return{}},setLogs(){}},timer=null,busy=false,again=false;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const clone=o=>JSON.parse(JSON.stringify(o||{}));
// flatten {date:{prayer:status}} into "date|prayer" -> status
const cells=logs=>{const m=new Map();for(const k in logs)for(const p of P)if(logs[k]&&logs[k][p])m.set(k+'|'+p,logs[k][p]);return m};
// rows for every cell that differs from the last synced snapshot; removed cells become tombstones
function changes(cur,snap){
  const a=cells(cur),b=cells(snap),now=new Date().toISOString(),rows=[];
  for(const c of new Set([...a.keys(),...b.keys()])){
    if(a.get(c)===b.get(c))continue;
    const[k,p]=c.split('|');
    rows.push({log_date:k,prayer:p,status:a.get(c)||b.get(c),auto:false,client_updated_at:now,deleted_at:a.has(c)?null:now});
  }
  return rows;
}
async function fetchAll(){
  const out=[];
  for(let from=0;;from+=1000){
    const{data,error}=await sb.from('prayer_logs').select('log_date,prayer,status,deleted_at').order('log_date').order('prayer').range(from,from+999);
    if(error)throw error;
    out.push(...data);
    if(data.length<1000)break;
  }
  return out;
}
function fromRows(rows){
  const logs={};
  for(const r of rows){if(r.deleted_at)continue;(logs[r.log_date]||(logs[r.log_date]={}))[r.prayer]=r.status}
  return logs;
}
async function run(){
  if(!sb||!email)return;
  if(busy){again=true;return}
  busy=true;hooks.state('syncing');
  try{
    // First sync of this account on this device: keep local days and add cloud days that are missing locally.
    if(ls.get(ACCT_KEY)!==email){
      const local=hooks.getLogs(),cloud=fromRows(await fetchAll());
      for(const k in cloud){const l=local[k]||(local[k]={});for(const p of P)if(cloud[k][p]&&!l[p])l[p]=cloud[k][p]}
      for(const k in local)if(!Object.keys(local[k]).length)delete local[k];
      hooks.setLogs(local);
      ls.set(SNAP_KEY,{});ls.set(ACCT_KEY,email);
    }
    const sentJson=JSON.stringify(hooks.getLogs()),sent=JSON.parse(sentJson);
    const rows=changes(sent,ls.get(SNAP_KEY)||{});
    for(let i=0;i<rows.length;i+=500){
      const{error}=await sb.rpc('sync_prayer_logs',{p_rows:rows.slice(i,i+500)});
      if(error)throw error;
    }
    ls.set(SNAP_KEY,sent);
    // If the user changed something while we were sending, leave the pull for the next run so nothing is overwritten.
    if(JSON.stringify(hooks.getLogs())!==sentJson){again=true;hooks.state('synced',new Date());return}
    const cloud=fromRows(await fetchAll());
    hooks.setLogs(cloud);
    ls.set(SNAP_KEY,clone(cloud));
    hooks.state('synced',new Date());
  }catch(e){
    hooks.state('error');
  }finally{
    busy=false;
    if(again){again=false;schedule(0)}
  }
}
function schedule(ms=2000){
  if(!sb||!email)return;
  clearTimeout(timer);timer=setTimeout(run,ms);
}
async function signUp(e,p){
  const{data,error}=await sb.auth.signUp({email:e,password:p});
  if(error)throw error;
  return{confirm:!data.session};
}
async function signIn(e,p){
  const{error}=await sb.auth.signInWithPassword({email:e,password:p});
  if(error)throw error;
}
async function signOut(){
  await sb.auth.signOut();
}
async function start(h){
  hooks=Object.assign(hooks,h);
  if(!sb){hooks.state('out');return}
  sb.auth.onAuthStateChange((_e,s)=>{
    email=s&&s.user?s.user.email:null;
    hooks.state(email?'in':'out');
    if(email)schedule();
  });
  const{data}=await sb.auth.getSession();
  email=data.session?data.session.user.email:null;
  hooks.state(email?'in':'out');
  if(email)schedule(500);
  window.addEventListener('online',()=>schedule(0));
}
return{start,schedule,run,signUp,signIn,signOut,account:()=>email,available:!!sb};
})();
