const PROJECT='https://fscusstgmlnzimnmqehe.supabase.co', PUBLISHABLE='sb_publishable__JXLYr0sVl1hnvQcWZvepA_IfzfbTLC';
// One private group per Durable Object. No workbook fields are accepted.
const idPattern=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const fail=status=>new Response(null,{status});
export async function forest(request,env){
 if(request.method!=='POST'||!request.headers.get('Content-Type')?.startsWith('application/json'))return fail(405);
 const auth=request.headers.get('Authorization');
 if(!auth?.startsWith('Bearer ')||Number(request.headers.get('Content-Length'))>600)return fail(400);
 try{
  let {action,code,lessons,checks}=await request.json();
  if(!['read','create','join','leave'].includes(action))return fail(400);
  if(action==='create')code=crypto.randomUUID();
  if(typeof code!=='string'||!idPattern.test(code)||!Number.isInteger(lessons)||lessons<0||lessons>8||!Number.isInteger(checks)||checks<0||checks>213)return fail(400);
  const verified=await fetch(PROJECT+'/auth/v1/user',{headers:{apikey:PUBLISHABLE,Authorization:auth},redirect:'error'});
  if(!verified.ok)return fail(401);
  const {id}=await verified.json();if(!id)return fail(401);
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code+':'+id));
  const member=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
  const group=env.FFB_FOREST.get(env.FFB_FOREST.idFromName(code));
  return await group.fetch('https://forest.internal/',{method:'POST',body:JSON.stringify({action,member,lessons,checks,code})});
 }catch{return fail(503)}
}
export class StewardshipForest{
 constructor(ctx){this.sql=ctx.storage.sql;this.sql.exec('CREATE TABLE IF NOT EXISTS members (member TEXT PRIMARY KEY, lessons INTEGER, checks INTEGER)')}
 async fetch(request){
  const {action,member,lessons,checks,code}=await request.json();
  const sql=this.sql,exists=sql.exec('SELECT 1 FROM members LIMIT 1').toArray().length;
  if(action!=='create'&&!exists)return fail(404);
  if(action==='read'||action==='leave'){
   if(!sql.exec('SELECT 1 FROM members WHERE member=?',member).toArray().length)return fail(403);
   if(action==='leave'){
    sql.exec('DELETE FROM members WHERE member=?',member);
    return Response.json({left:true})
   }
  }else sql.exec('INSERT OR REPLACE INTO members VALUES(?,?,?)',member,lessons,checks);
  const stats=sql.exec('SELECT COUNT(*) members,SUM(lessons) lessons,SUM(checks) checks FROM members').one();
  return Response.json({code,...(stats.members<3?{members:stats.members}:stats)},{headers:{'Cache-Control':'no-store'}})
 }
}
