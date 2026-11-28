// Supabase REST: public key only. Access controlled by database RLS.
const configKey='rision-cloud-config', sessionKey='rision-cloud-session';
export function config(){return {url:'https://iwlhxwxwclbqqbpnubgr.supabase.co',key:'sb_publishable_HY-lV1VGYqvJGpWI4y7dJg_ShNwlS7_'}}
export function userId(){return session()?.user?.id||null}
function session(){try{return JSON.parse(localStorage.getItem(sessionKey))||null}catch{return null}}
async function request(path,method='GET',body,token,extra={}){const c=config();if(!c.url)throw Error('Configure o Supabase primeiro.');const r=await fetch(c.url+path,{method,headers:{apikey:c.key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...extra},...(body===undefined?{}:{body:JSON.stringify(body)})});const raw=await r.text();let v;try{v=JSON.parse(raw)}catch{v=raw}if(!r.ok)throw Error(v?.msg||v?.message||v?.error_description||`HTTP ${r.status}`);return v}
export async function login(email,password){const s=await request('/auth/v1/token?grant_type=password','POST',{email,password});localStorage.setItem(sessionKey,JSON.stringify({...s,expires_at:Date.now()+s.expires_in*1000}));return s.user}
export function logout(){localStorage.removeItem(sessionKey)}
export function connected(){return !!session()}
async function token(){let s=session();if(!s)throw Error('Faça login.');if(s.expires_at<Date.now()+60000){s=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:s.refresh_token});localStorage.setItem(sessionKey,JSON.stringify({...s,expires_at:Date.now()+s.expires_in*1000}))}return s.access_token}
export async function pull(){const rows=await request('/rest/v1/rision_workspace?id=eq.1&select=payload,revision','GET',undefined,await token());if(!rows.length)throw Error('Workspace indisponível. Confira suas permissões.');return rows[0]}
export async function push(payload,revision){const rows=await request('/rest/v1/rision_workspace?id=eq.1&revision=eq.'+Number(revision),'PATCH',{payload,revision:Number(revision)+1},await token(),{Prefer:'return=representation'});if(!rows.length)throw Object.assign(Error('Outra sessão alterou os dados. Exporte seu backup antes de recarregar.'),{conflict:true});return rows[0]}
