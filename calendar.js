// Reads an iCloud calendar feed and lists what happens on each day, in Manila time.
const CAL=(()=>{
const DAY=864e5,HOME="Asia/Manila",fmt={};
const offset=(tz,t)=>{const f=fmt[tz]??=(()=>{try{return new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})}catch(e){return null}})();if(!f)return offset(HOME,t);const p=Object.fromEntries(f.formatToParts(t).map(x=>[x.type,+x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(t/1e3)*1e3};
const toUTC=(wall,tz)=>{let u=wall-offset(tz,wall);return wall-offset(tz,u)};
const text=s=>s.replace(/\\n/gi," ").replace(/\\([,;\\])/g,"$1").trim();
function stamp(params,v){const m=v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/);if(!m)return null;return{wall:Date.UTC(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)),all:!m[4],tz:m[7]?"UTC":(params.match(/TZID="?([^";:]+)/)||[])[1]||HOME}}
const span=s=>{const m=s.match(/P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?/)||[];return((+m[1]||0)*7+(+m[2]||0))*DAY+(+m[3]||0)*36e5+(+m[4]||0)*6e4};
function parse(src){return(src.match(/BEGIN:VEVENT[\s\S]*?END:VEVENT/g)||[]).map(b=>{const e={ex:[]};let end,dur;for(const line of b.split("\n")){const m=line.match(/^([A-Z-]+)((?:;(?:[^":]|"[^"]*")*)?):(.*)$/);if(!m)continue;const[,k,p,v]=m;
 if(k==="UID")e.uid=v;if(k==="SUMMARY")e.title=text(v);if(k==="LOCATION")e.place=text(v);if(k==="STATUS")e.off=v.trim()==="CANCELLED";if(k==="DTSTART")e.s=stamp(p,v);if(k==="DTEND")end=stamp(p,v);if(k==="DURATION")dur=span(v);if(k==="RECURRENCE-ID")e.rid=stamp(p,v);if(k==="RRULE")e.r=Object.fromEntries(v.trim().split(";").map(x=>x.split("=")));if(k==="EXDATE")for(const d of v.split(","))e.ex.push(stamp(p,d))}
 if(!e.s)return null;e.len=end?(e.s.all?end.wall-e.s.wall:toUTC(end.wall,end.tz)-toUTC(e.s.wall,e.s.tz)):dur??(e.s.all?DAY:0);return e}).filter(Boolean)}
const inst=s=>s.all?s.wall:toUTC(s.wall,s.tz),WD=["SU","MO","TU","WE","TH","FR","SA"];
function starts(e,to){if(!e.r)return[e.s.wall];
 const r=e.r,n=Math.max(1,+r.INTERVAL||1),max=+r.COUNT||1e9,u=r.UNTIL&&stamp("",r.UNTIL),until=u?(u.all?u.wall+DAY-1:u.wall):Infinity,S=new Date(e.s.wall),time=e.s.wall%DAY,d0=e.s.wall-time,out=[];
 const by=(r.BYDAY||"").split(",").filter(Boolean).map(x=>({o:parseInt(x)||0,d:WD.indexOf(x.slice(-2))})),md=(r.BYMONTHDAY||"").split(",").filter(Boolean).map(Number),bm=(r.BYMONTH||"").split(",").filter(Boolean).map(Number),pos=(r.BYSETPOS||"").split(",").filter(Boolean).map(Number);
 const month=(y,m)=>{const L=new Date(Date.UTC(y,m+1,0)).getUTCDate();let days=[];if(by.length){for(const b of by){const a=[];for(let d=1;d<=L;d++)if(new Date(Date.UTC(y,m,d)).getUTCDay()===b.d)a.push(d);days.push(...(b.o?[a[b.o>0?b.o-1:a.length+b.o]].filter(Boolean):a))}if(md.length)days=days.filter(d=>md.includes(d))}else days=(md.length?md.map(d=>d<0?L+1+d:d):[S.getUTCDate()]).filter(d=>d>=1&&d<=L);days=[...new Set(days)].sort((a,b)=>a-b);if(pos.length)days=pos.map(p=>days[p>0?p-1:days.length+p]).filter(Boolean);return days.map(d=>Date.UTC(y,m,d))};
 let c=0;for(let i=0;i<20000;i++){let days,first;
  if(r.FREQ==="DAILY"){first=d0+i*n*DAY;days=by.length&&!by.some(b=>b.d===new Date(first).getUTCDay())?[]:[first]}
  else if(r.FREQ==="WEEKLY"){const mon=d0-((S.getUTCDay()+6)%7)*DAY;first=mon+i*n*7*DAY;days=(by.length?by.map(b=>b.d):[S.getUTCDay()]).map(d=>first+((d+6)%7)*DAY).sort((a,b)=>a-b)}
  else if(r.FREQ==="MONTHLY"){const m=S.getUTCMonth()+i*n;first=Date.UTC(S.getUTCFullYear(),m,1);const f=new Date(first);days=month(f.getUTCFullYear(),f.getUTCMonth())}
  else if(r.FREQ==="YEARLY"){const y=S.getUTCFullYear()+i*n;first=Date.UTC(y,0,1);days=(bm.length?bm.map(m=>m-1):[S.getUTCMonth()]).flatMap(m=>month(y,m))}
  else return[e.s.wall];
  if(first>to)break;
  for(const d of days){const w=d+time;if(w<e.s.wall)continue;if((until===Infinity?0:(u.tz==="UTC"&&!u.all&&!e.s.all?toUTC(w,e.s.tz):w))>until||++c>max)return out;out.push(w)}}
 return out}
function list(src,from,to){const A=Date.parse(from+"T00:00:00Z"),B=Date.parse(to+"T00:00:00Z")+DAY,E=parse(src),moved=new Set(E.filter(e=>e.rid).map(e=>e.uid+"|"+inst(e.rid))),out=[];
 for(const e of E){if(e.off)continue;const ex=new Set(e.ex.filter(Boolean).map(inst));
  for(const w of e.rid?[e.s.wall]:starts(e,B+DAY)){const s={...e.s,wall:w},t=inst(s);if(!e.rid&&(ex.has(t)||moved.has(e.uid+"|"+t)))continue;
   const a=s.all?w:t+offset(HOME,t),z=s.all?w+Math.max(e.len,DAY)-1:a+e.len;if(z<A||a>=B)continue;
   const day=x=>new Date(x).toISOString().slice(0,10);out.push({title:e.title||"Untitled",place:/^https?:/i.test(e.place||"")?"":(e.place||"").split(/\s{2,}|\n/)[0],all:s.all,start:a,end:z,day:day(a),last:day(z>a?z-1:z)})}}
 return out.sort((a,b)=>a.start-b.start||a.title.localeCompare(b.title))}
return{list}})();
