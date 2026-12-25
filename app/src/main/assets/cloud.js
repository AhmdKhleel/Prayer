// Optional account sync with Supabase. Guest mode never touches the network.
// Local data stays the source of truth; signed-in changes are pushed through sync_prayer_logs (last write wins per cell).
const Cloud=(()=>{
const URL='https://muoaftmxukqvpdonfpai.supabase.co',KEY='sb_publishable_6a8R9SdiLhvEplixwO6J8g_E5QCtNX1';
const SNAP_KEY='prayer-tracker:synced',ACCT_KEY='prayer-tracker:acct',P=Store.PRAYERS;
const sb=(window.supabase&&window.supabase.createClient)?window.supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}):null;
const LINK='prayertracker://auth';
let email=null,uid=null,profile=null,hooks={state(){},getLogs(){return{}},setLogs(){},recovery(){}},timer=null,busy=false,again=false;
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
// Email code (OTP) flows: the 6-digit code comes from the Confirm signup / Reset password templates
async function verifySignup(e,code){
  const{error}=await sb.auth.verifyOtp({email:e,token:code,type:'signup'});
  if(error)throw error;
  await refresh();
}
async function resendSignup(e){
  const{error}=await sb.auth.resend({type:'signup',email:e});
  if(error)throw error;
}
async function sendResetCode(e){
  const{error}=await sb.auth.resetPasswordForEmail(e);
  if(error)throw error;
}
async function verifyRecovery(e,code){
  const{error}=await sb.auth.verifyOtp({email:e,token:code,type:'recovery'});
  if(error)throw error;
  await refresh();
}
// Google: Google blocks sign-in inside web views, so we get the URL and let the caller open it in the browser
async function googleUrl(){
  const redirectTo=location.protocol==='https:'&&location.hostname==='appassets.androidplatform.net'?LINK:location.origin+location.pathname;
  const{data,error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo,skipBrowserRedirect:true}});
  if(error)throw error;
  return data.url;
}
async function verifyEmailChange(e,code){
  const{error}=await sb.auth.verifyOtp({email:e,token:code,type:'email_change'});
  if(error)throw error;
  await refresh();
}
// Profile photo: private bucket, each user can only reach their own folder (see avatars policies)
async function avatarUrl(){
  if(!uid)return null;
  const{data,error}=await sb.storage.from('avatars').createSignedUrl(uid+'/avatar.jpg',3600);
  return error?null:data.signedUrl;
}
async function uploadAvatar(file){
  const{error}=await sb.storage.from('avatars').upload(uid+'/avatar.jpg',file,{upsert:true,contentType:file.type});
  if(error)throw error;
  return avatarUrl();
}
// true when the account can sign in with a password (Google-only accounts cannot until one is added)
async function hasPassword(){
  const{data}=await sb.auth.getUser();
  const ids=(data&&data.user&&data.user.identities)||[];
  return ids.some(i=>i.provider==='email');
}
async function resetPassword(e){
  const{error}=await sb.auth.resetPasswordForEmail(e);
  if(error)throw error;
}
async function setPassword(p){
  const{error}=await sb.auth.updateUser({password:p});
  if(error)throw error;
}
async function changeEmail(e){
  const{error}=await sb.auth.updateUser({email:e},{emailRedirectTo:LINK});
  if(error)throw error;
}
async function loadProfile(){
  profile={name:'',phone:'',age:'',mosque:''};
  if(!uid)return;
  const{data}=await sb.from('profiles').select('display_name,phone,age,mosque').eq('id',uid).maybeSingle();
  if(data)profile={name:data.display_name||'',phone:data.phone||'',age:data.age==null?'':String(data.age),mosque:data.mosque||''};
}
async function saveProfile(p){
  const row={id:uid,display_name:p.name,phone:p.phone,age:Number(p.age),mosque:p.mosque||null};
  const{error}=await sb.from('profiles').upsert(row);
  if(error)throw error;
  profile={name:p.name,phone:p.phone,age:String(p.age),mosque:p.mosque||''};
}
function profileComplete(){return !!(profile&&profile.name&&profile.phone&&profile.age)}
// Removes this account's prayer rows from the cloud (local data is handled by the app)
async function clearCloud(){
  const{error}=await sb.from('prayer_logs').delete().eq('user_id',uid);
  if(error)throw error;
  ls.set(SNAP_KEY,{});
}
// Forget this device's sync state so the next sync restores everything from the cloud
function resetLocal(){try{localStorage.removeItem(SNAP_KEY);localStorage.removeItem(ACCT_KEY)}catch(e){}}
// Deletes the account itself (server-side function; cascades to profile and prayer rows)
async function deleteAccount(){
  const{error}=await sb.rpc('delete_my_account');
  if(error)throw error;
  await sb.auth.signOut();
}
// Called by the native side when the app is opened from an email link (confirm / reset)
async function handleLink(url){
  const i=String(url).indexOf('#');if(i<0)return;
  const q=new URLSearchParams(String(url).slice(i+1));
  const at=q.get('access_token'),rt=q.get('refresh_token');
  if(!sb||!at||!rt)return;
  const{error}=await sb.auth.setSession({access_token:at,refresh_token:rt});
  if(error)return hooks.state('linkerr');
  if(q.get('type')==='recovery')hooks.recovery();
}
async function refresh(){
  const{data}=await sb.auth.getSession();
  if(data.session){email=data.session.user.email;uid=data.session.user.id;await loadProfile();hooks.state('in')}
  return!!email;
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
  sb.auth.onAuthStateChange(async(_e,s)=>{
    email=s&&s.user?s.user.email:null;uid=s&&s.user?s.user.id:null;
    if(email)await loadProfile();
    hooks.state(email?'in':'out');
    if(email)schedule();
  });
  const{data}=await sb.auth.getSession();
  email=data.session?data.session.user.email:null;uid=data.session?data.session.user.id:null;
  if(email)await loadProfile();
  hooks.state(email?'in':'out');
  if(email)schedule(500);
  window.addEventListener('online',()=>schedule(0));
}
return{start,schedule,run,signUp,signIn,verifySignup,verifyEmailChange,hasPassword,avatarUrl,uploadAvatar,resendSignup,sendResetCode,verifyRecovery,googleUrl,signOut,resetPassword,setPassword,changeEmail,saveProfile,profileComplete,profile:()=>profile,clearCloud,resetLocal,deleteAccount,handleLink,refresh,account:()=>email,available:!!sb};
})();
