/* VEYOMI: lapisan #kmk; laluan #/komik, #/komik/<slug>, #/komik/<slug>/<bab>, #/komik/genre/<g>, #/komik/@profil · v1: UI ungu, negara per jenis, profil XP */
(()=>{
const $=(s,r=document)=>r.querySelector(s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=encodeURIComponent;
const px=(p,q)=>'/api/proxy?t=ck&p='+enc(p)+(q?'&q='+enc(new URLSearchParams(q).toString()):'');
const J=async(p,q)=>{let er;for(let i=0;i<2;i++){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),24000);try{const r=await fetch(px(p,q),{signal:ac.signal});if(r.ok){const j=await r.json();clearTimeout(tm);return j}clearTimeout(tm);er=new Error(r.status);if(r.status!==502&&r.status!==503&&r.status!==429)break}catch(x){clearTimeout(tm);er=x;if(x&&x.name==='AbortError')break}await new Promise(k=>setTimeout(k,700))}throw er};
const IM=u=>u?'/api/img?u='+enc(u):'';
const WS=u=>u?'https://wsrv.nl/?url='+enc(u)+'&n=-1':'';
const cvr=(s,i)=>i||(CV[s]&&CV[s].i)||'';
const sg=l=>{try{return decodeURIComponent(String(l||'').replace(/\/+$/,'').split('/').pop())}catch(_){return ''}};
const cov=u=>{u=String(u||'').trim();if(!u||/lazy\.jpg|data:image|placeholder/i.test(u))return '';if(u.startsWith('//'))u='https:'+u;if(/^http:\/\//i.test(u))u='https://'+u.slice(7);
  try{const x=new URL(u);['resize','fit','w','h','width','height','quality','ssl'].forEach(k=>x.searchParams.delete(k));return x.href}catch(_){return u.replace(/\?.*$/,'')}};
const pick=it=>it.image||it.thumbnail||it.cover||it.poster||it.img||it.thumb||it.image_url||'';
const kind=v=>{v=String(v||'');return /manhwa/i.test(v)?'Manhwa':/manhua/i.test(v)?'Manhua':/manga/i.test(v)?'Manga':/komik|indonesia|lokal|local/i.test(v)?'Komik':''};
/* negara asal per jenis */
const CT={Manhwa:['','Korea'],Manhua:['','China'],Manga:['','Jepang'],Komik:['','Indonesia']};
const L=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(_){return d}};
const SYNK=/^kmk:(r:|pg$|bm$|lk$|days$|bs$|bx$|ms$|dc$|dl$|ac$|wr$|ml$)/;
const S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}if(SYNK.test(k))push()};
const TY=L('kmk:ty',{});
const tySet=(s,v)=>{if(!s||!v||TY[s]===v)return;TY[s]=v;const k=Object.keys(TY);if(k.length>800)delete TY[k[0]];S('kmk:ty',TY)};
/* v67: kemajuan baca — kmk:g:<slug> {bab:[%,kedudukan]}, kmk:pg {slug:{c,n,t,v,p,i,x,d}}, kmk:cv {slug:{t,i}} */
var CV=L('kmk:cv',{});let cvT=0;
const cvSet=(s,t,i)=>{if(!s||!i||(CV[s]&&CV[s].i===i))return;CV[s]={t:t||'',i};const k=Object.keys(CV);if(k.length>300)delete CV[k[0]];clearTimeout(cvT);cvT=setTimeout(()=>S('kmk:cv',CV),600)};
const PG=L('kmk:pg',{});
const pgSave=()=>{const k=Object.keys(PG);if(k.length>60){k.sort((a,b)=>PG[a].d-PG[b].d).slice(0,k.length-60).forEach(x=>delete PG[x])}S('kmk:pg',PG)};
const dayKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const streak=()=>{const set=new Set(L('kmk:days',[])),d=new Date();if(!set.has(dayKey(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}return n};
const markRead=(slug,seg)=>{const k='kmk:r:'+slug,a=L(k,[]);if(!a.includes(seg)){a.push(seg);S(k,a.slice(-3000));
  const dc=L('kmk:dc',{}),t0d=dayKey(new Date());dc[t0d]=(dc[t0d]||0)+1;Object.keys(dc).sort().slice(0,-60).forEach(k=>delete dc[k]);S('kmk:dc',dc);
  const ac=L('kmk:ac',{});ac[t0d]=(ac[t0d]||0)+1;Object.keys(ac).sort().slice(0,-800).forEach(k=>delete ac[k]);S('kmk:ac',ac);
  const wr=L('kmk:wr',{}),yy=t0d.slice(0,4),wy=wr[yy]||(wr[yy]={s:{}});wy.s[slug]=(wy.s[slug]||0)+1;S('kmk:wr',wr);
  const dd=L('kmk:days',[]),td=dayKey(new Date());if(!dd.includes(td)){dd.push(td);S('kmk:days',dd.slice(-400))}
  const n=streak();if(n>L('kmk:bs',0))S('kmk:bs',n)}};
/* profil: XP 10 per chapter selesai (>=96%), 100 XP per level */
const RK=[['Panel Rookie',1,50,''],['Page Explorer',51,150,''],['Chapter Hunter',151,300,''],['Manga Adventurer',301,500,''],['Arc Breaker',501,800,''],['Story Conqueror',801,1200,''],['Panel Master',1201,1800,''],['Manga Emperor',1801,2500,''],['Infinite Reader',2501,4000,''],['VEYOMI Immortal',4001,0,'']];
const rankIdx=n=>{let i=-1;RK.forEach((r,k)=>{if(n>=r[1])i=k});return i};
const ACH=[['👑','Developer',s=>s.dv],['📖','Baca Pertama',s=>s.ch>=1],['🔥','Streak 7 Hari',s=>s.st>=7],['⚡','Streak 30 Hari',s=>s.st>=30],['📚','50 Chapter',s=>s.ch>=50],['🌟','10 Komik',s=>s.cm>=10],['💎','100 Chapter',s=>s.ch>=100],['💜','Level 10',s=>s.lv>=10],['🗓️','Aktif 30 Hari',s=>s.d>=30],['🏆','500 Chapter',s=>s.ch>=500],['🌠','Story Conqueror',s=>s.ch>=801],['🐉','Legenda 2500',s=>s.ch>=2500]];
const stats=()=>{let ch=0,cm=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('kmk:r:')){const a=JSON.parse(localStorage.getItem(k));if(Array.isArray(a)&&a.length){ch+=a.length;cm++}}}}catch(_){}
  const xp=ch*10+L('kmk:bx',0);return {ch,cm,xp,lv:Math.floor(xp/100)+1,st:Math.max(L('kmk:bs',0),streak()),d:L('kmk:days',[]).length,dv:!!(AU&&AU.v)}};
const tyBadge=t=>CT[t]?`<span class="kty ${t.toLowerCase()}">${t}</span>`:'';
const tyTag=t=>CT[t]?`<span class="kty">${t}</span>`:'';
/* v40: status Ongoing / Complete (disimpan di peranti) */
const ST={};try{Object.assign(ST,JSON.parse(localStorage.getItem('kmk:st')||'{}'))}catch(_){}
const stNorm=t=>{t=String(t==null?'':t).toLowerCase();return /tamat|complet|finish|selesai|\bend(ed)?\b|\bdone\b/.test(t)?'Complete':/on-?\s?going|berjalan|berlanjut|releas|publish|aktif|update/.test(t)?'Ongoing':''};
let stT=0;const stSet=(s,t)=>{const v=stNorm(t);if(!s||!v||ST[s]===v)return;ST[s]=v;const k=Object.keys(ST);if(k.length>800)delete ST[k[0]];clearTimeout(stT);stT=setTimeout(()=>{try{localStorage.setItem('kmk:st',JSON.stringify(ST))}catch(_){}},800)};
const stBadge=s=>ST[s]?`<span class="kst ${ST[s].toLowerCase()}">${ST[s]}</span>`:'';
const IC={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.8v14.4a1 1 0 0 0 1.5.86l12-7.2a1 1 0 0 0 0-1.72l-12-7.2A1 1 0 0 0 7 4.8z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M10 3l1.9 5.1L17 10l-5.1 1.9L10 17l-1.9-5.1L3 10l5.1-1.9z"/><path d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z"/></svg>'};
const norm=it=>{if(it.manga_id){const sl=it.manga_id,ty=shKind(it.format)||SHC[String(it.country||'').toUpperCase()]||'',im=cov(it.cover_portrait||it.cover||it.background_image);if(ty)tySet(sl,ty);stSet(sl,it.status);cvSet(sl,it.title,im);
  return {s:sl,y:ty,r:it.rating!=null?String(it.rating):'',w:it.views||'',t:it.title||'',at:it.alternative_title||'',g:(it.genres||[]).map(x=>x.slug),i:im,c:it.latest_chapter!=null?shNum(it.latest_chapter):'',a:it.latest_chapter_time?ago(Date.parse(it.latest_chapter_time)):''}}
 const lc=it.latestChapter&&it.latestChapter.title,ch=it.chapter||(lc&&(lc.match(/Chapter\s*[\d.]+/i)||[])[0])||'';
  const sl=it.slug||sg(it.detailUrl||it.link||it.href||it.url),ty=kind(it.type||it.tipe||it.comic_type||it.jenis||it.kind);if(ty)tySet(sl,ty);stSet(sl,it.status);cvSet(sl,it.title,cov(pick(it)));
  return {s:sl,y:ty,r:it.rating||it.score||'',w:it.views||it.view||'',t:it.title||'',i:cov(pick(it)),c:/unknown/i.test(ch)?'':ch,a:it.time_ago||(/^Update/.test(it.description||'')?it.description:'')}};
const items=d=>{const a=d&&(d.comics||d.results||(d.data&&(d.data.results||d.data)))||[];return (Array.isArray(a)?a:[]).filter(Boolean).map(norm).filter(x=>x&&x.s)};
/* v12: sumber Shinigami (id komik & chapter berupa UUID). Lewat /api/proxy yang sama: /comic/shinigami/... */
const UU=s=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s||'');
const hd=s=>String(s||'').replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\\([\[\]*<>_`()#!-])/g,'$1').replace(/\s*\n\s*\n\s*/g,'\n\n').trim();
const SH='/shinigami',shJ=(p,q)=>J(SH+p,q);
/* v22: sumber Maid. Id dalam app = 'md_'+slug. Lewat /api/proxy: /comic/maid/... */
const MD_='md_',isMd=s=>typeof s==='string'&&s.startsWith(MD_),mdSl=s=>s.slice(MD_.length),mdJ=(p,q)=>J('/maid'+p,q);
const mdAgo=t=>{t=String(t||'').trim();const m=t.match(/^(\d+)\s*(s|m|h|d|w|bln|mo|th|y)$/i);if(!m)return t;return m[1]+' '+({s:'detik',m:'menit',h:'jam',d:'hari',w:'minggu',bln:'bulan',mo:'bulan',th:'tahun',y:'tahun'}[m[2].toLowerCase()])+' lalu'};
const mdChap=t=>String(t||'').replace(/^Ch\.?\s*/i,'Chapter ');
const mdNorm=it=>{if(!it||!it.slug)return null;const sl=MD_+String(it.slug),im=cov(it.banner),lc=it.latest_chapter||{};stSet(sl,it.status);cvSet(sl,it.title,im);
  return {s:sl,y:'',r:it.rating!=null?String(it.rating):'',w:'',t:it.title||'',at:'',g:[],i:im,c:mdChap(lc.title),a:mdAgo(lc.time)}};
const mdItems=d=>{const a=d&&d.data;return (Array.isArray(a)?a:[]).map(mdNorm).filter(Boolean)};
const MDNC=new Set(),MDD=new Map();
async function mdCover(s,t){
  const c=cvr(s,'');if(c)return c;if(!t||MDNC.has(s))return '';
  try{const r=mdItems(await Promise.race([mdJ('/search',{title:t}),new Promise((_,j)=>setTimeout(()=>j(new Error('t')),5000))])),h=r.find(x=>x.s===s);if(h&&h.i)return h.i}catch(_){return ''}
  MDNC.add(s);return '';
}
async function mdDetail(s,fresh){
  if(!fresh&&MDD.has(s))return MDD.get(s);
  const r=await mdJ('/manga/'+mdSl(s)),m=r.data||{};if(!m.title)throw new Error('kosong');
  const gs=(m.genres||[]).map(g=>String(g)),gl=gs.map(g=>g.toLowerCase());
  if(gl.some(g=>/^shota/.test(g)))throw new Error('diblokir');
  const ty=kind(m.type);if(ty)tySet(s,ty);
  const im=cov(m.banner)||await mdCover(s,m.title);
  const d={title:m.title,image:im,title_indonesian:'',
    metadata:{type:ty||'',status:[m.status,m.rating?'★ '+m.rating:''].filter(Boolean).join(' · '),author:String(m.author||''),age_rating:gl.some(g=>/^(adult|smut|mature)$/.test(g))?'18+':''},
    genres:gs.map(name=>({name})),synopsis:m.description||'',
    chapters:(m.chapters||[]).filter(c=>c&&c.slug).map(c=>({slug:c.slug,chapter:c.title||c.slug,date:c.release_time||''}))};
  MDD.set(s,d);if(MDD.size>20)MDD.delete(MDD.keys().next().value);return d}
async function mdChapter(seg,slug){
  const r=await mdJ('/chapter/'+seg);if(!r||!Array.isArray(r.images)||!r.images.length)throw new Error('kosong');
  let d=MDD.get(slug);if(!d){try{d=await mdDetail(slug)}catch(_){}}
  const ch=(d&&d.chapters)||[],i=ch.findIndex(c=>c.slug===seg),full=String(r.title||''),nv=r.navigation||{};
  return {manga_title:(d&&d.title)||(CV[slug]||{}).t||full.replace(/\s*chapter.*$/i,''),
    chapter_title:i>=0?ch[i].chapter:((full.match(/chapter\s*[\d.]+/i)||[full])[0]),
    navigation:{previousChapter:nv.prev||(i>=0&&ch[i+1]?ch[i+1].slug:''),nextChapter:nv.next||(i>0?ch[i-1].slug:'')},images:r.images}}
const SHC={KR:'Manhwa',CN:'Manhua',JP:'Manga',ID:'Komik'};
const shKind=f=>kind(Array.isArray(f)?(f[0]&&f[0].name):f);
const shNum=n=>n==null||n===''?'':'Chapter '+n;
const shDate=t=>{try{return new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}catch(_){return ''}};
const mix=(...ls)=>{const seen=new Set(),out=[],mx=Math.max(0,...ls.map(l=>l.length));for(let i=0;i<mx;i++)for(const l of ls){const x=l[i];if(!x)continue;const k=String(x.t||'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')||x.s;if(seen.has(k))continue;seen.add(k);out.push(x)}return out};
const SHD=new Map();
async function shDetail(id){
  if(SHD.has(id))return SHD.get(id);
  const [dd,c1]=await Promise.all([shJ('/detail/'+id),shJ('/chapters/'+id,{page:1})]);
  const m=dd.data||{};if(!m.title)throw new Error('kosong');
  const tp=Math.min((c1.pagination&&c1.pagination.total_pages)||1,80);let rows=(c1.data||[]).slice();
  for(let p=2;p<=tp;p+=6){const ps=[];for(let k=p;k<p+6&&k<=tp;k++)ps.push(shJ('/chapters/'+id,{page:k}).then(r=>r.data||[]).catch(()=>[]));(await Promise.all(ps)).forEach(a=>rows.push(...a))}
  const seen=new Set();rows=rows.filter(r=>r&&r.chapter_id&&!seen.has(r.chapter_id)&&seen.add(r.chapter_id)).sort((a,b)=>b.chapter_number-a.chapter_number);
  const ty=shKind(m.format)||SHC[String(m.country||'').toUpperCase()]||'';if(ty)tySet(id,ty);
  const d={title:m.title,image:cov(m.cover_portrait||m.cover),title_indonesian:m.alternative_title&&m.alternative_title!=='Updating'?String(m.alternative_title).split(',')[0].trim():'',
    metadata:{type:ty,status:m.status,author:(m.authors||[]).map(x=>x.name).filter(n=>n&&n!=='Menyusul').join(', ')},
    genres:m.genres||[],synopsis:hd(m.description),
    chapters:rows.map(r=>({slug:r.chapter_id,chapter:shNum(r.chapter_number)+(r.chapter_title?' · '+r.chapter_title:''),date:shDate(r.release_date)}))};
  SHD.set(id,d);if(SHD.size>20)SHD.delete(SHD.keys().next().value);return d}
/* v23: sumber Mangakita (natsu). Id dalam app = 'mk_'+slug. Lewat /api/proxy: /comic/mangakita/... */
const MK_='mk_',isMk=s=>typeof s==='string'&&s.startsWith(MK_),mkSl=s=>s.slice(MK_.length),mkJ=(p,q)=>J('/mangakita'+p,q);
const mkNum=sl=>{const m=String(sl||'').match(/^chapter-(.+)\.(\d+)$/);return m?m[1]:''};
const mkChap=c=>{const t=String((c&&c.title)||'').trim();if(/\d/.test(t))return t;const n=mkNum(c&&c.slug);return n!==''?'Chapter '+n:''};
const mkSort=(a,b)=>{const x=parseFloat(mkNum(a.slug)),y=parseFloat(mkNum(b.slug));return (isNaN(y)?-1:y)-(isNaN(x)?-1:x)};
const mkAgo=t=>{const n=Date.parse(t);return isNaN(n)?'':ago(n)};
const mkNorm=it=>{if(!it||!it.slug||!it.title||/[?=\s]/.test(String(it.slug)))return null;
  const sl=MK_+it.slug,ty=kind(it.type),im=cov(it.image),rt=parseFloat(it.rating)>0?String(it.rating):'';
  if(ty)tySet(sl,ty);stSet(sl,it.status);cvSet(sl,it.title,im);
  const top=(it.chapters||[]).filter(c=>c&&c.slug).sort(mkSort)[0];
  return {s:sl,y:ty,r:rt,w:'',t:it.title,at:'',g:[],i:im,c:top?mkChap(top):(it.latestChapter?'Chapter '+it.latestChapter:''),a:top?mkAgo(top.time):''}};
const mkItems=d=>{if(!d)return [];const k=['mangaList','projects','results','popularToday'].find(x=>Array.isArray(d[x])),seen=new Set();
  return (k?d[k]:[]).map(mkNorm).filter(x=>x&&!seen.has(x.s)&&seen.add(x.s))};
const MKD=new Map();
async function mkDetail(s,fresh){
  if(!fresh&&MKD.has(s))return MKD.get(s);
  const r=await mkJ('/detail/'+enc(mkSl(s))),m=r.details||{};if(!m.title)throw new Error('kosong');
  const gs=(m.genres||[]).map(g=>String(g)).filter(Boolean);
  if(gs.some(g=>/^shota/i.test(g)))throw new Error('diblokir');
  const inf=m.info||{},ty=kind(inf.type)||(TY[s]&&TY[s]!=='-'?TY[s]:'');if(ty)tySet(s,ty);
  const seen=new Set(),rows=(m.chapters||[]).filter(c=>c&&c.slug&&!seen.has(c.slug)&&seen.add(c.slug)).sort(mkSort);
  const rt=parseFloat(m.rating)>0?'★ '+m.rating:'';
  const d={title:m.title,image:cov(m.image),title_indonesian:'',
    metadata:{type:ty,status:[inf.status,rt].filter(Boolean).join(' · '),author:'',age_rating:gs.some(g=>/^(adult|smut|mature)$/i.test(g))?'18+':''},
    genres:gs.map(name=>({name})),synopsis:hd(m.synopsis||m.alternative||''),
    chapters:rows.map(c=>({slug:c.slug,chapter:mkChap(c)||c.slug,date:isNaN(Date.parse(c.date))?'':shDate(c.date)}))};
  if(d.image)cvSet(s,m.title,d.image);
  MKD.set(s,d);if(MKD.size>20)MKD.delete(MKD.keys().next().value);return d}
async function mkChapter(seg,slug){
  const r=await mkJ('/chapter/'+enc(mkSl(slug)+'/'+seg));
  const im=(r&&Array.isArray(r.images)?r.images:[]).filter(u=>u&&!/natsu\.(one|tv)\/wp-content\/uploads/i.test(u));
  if(!im.length)throw new Error('kosong');
  let d=MKD.get(slug);if(!d){try{d=await mkDetail(slug)}catch(_){}}
  const ch=(d&&d.chapters)||[],i=ch.findIndex(c=>c.slug===seg),full=String(r.title||''),nv=r.navigation||{},ls=x=>x?String(x).split('/').pop():'';
  return {manga_title:(d&&d.title)||(CV[slug]||{}).t||full.replace(/\s*chapter.*$/i,''),
    chapter_title:i>=0?ch[i].chapter:((full.match(/chapter\s*[\d.]+/i)||[mkChap({slug:seg})])[0]),
    navigation:{previousChapter:ls(nv.prev)||(i>=0&&ch[i+1]?ch[i+1].slug:''),nextChapter:ls(nv.next)||(i>0?ch[i-1].slug:'')},images:im}}

/* v24: sumber Kiryuu. Id dalam app = 'ky_'+slug. Lewat /api/proxy: /comic/kiryuu/... */
const KY_='ky_',isKy=s=>typeof s==='string'&&s.startsWith(KY_),kySl=s=>s.slice(KY_.length),kyJ=(p,q)=>J('/kiryuu'+p,q);
const kyLine=t=>String(t||'').split('\n')[0].replace(/\s+/g,' ').trim();
const kyAgo=t=>{const m=String(t||'').match(/(\d+)\s*(second|minute|hour|day|week|month|year)s?\s+ago/i);return m?m[1]+' '+({second:'detik',minute:'menit',hour:'jam',day:'hari',week:'minggu',month:'bulan',year:'tahun'}[m[2].toLowerCase()])+' lalu':''};
const kyNorm=it=>{if(!it||!it.slug||!it.title||/[?=\s]/.test(String(it.slug))||/\(novel\)/i.test(it.title)||/-novel$/.test(it.slug))return null;
  const sl=KY_+it.slug,im=cov(it.imageSrc||it.image),rt=parseFloat(it.rating)>0?String(it.rating):'';
  stSet(sl,it.status);cvSet(sl,it.title,im);
  const c0=(it.chapters||[])[0],ch=it.latestChapter?kyLine(it.latestChapter):(c0?kyLine(c0.title):'');
  return {s:sl,y:(TY[sl]&&TY[sl]!=='-')?TY[sl]:'',r:rt,w:'',t:kyLine(it.title),at:'',g:[],i:im,c:ch,a:c0?kyAgo(c0.timeAgo):''}};
const kyItems=d=>{if(!d)return [];const k=['trending','latestUpdates','seriesList','results','data','list','komikList','mangaList'].find(x=>Array.isArray(d[x])),seen=new Set();
  return (k?d[k]:[]).map(kyNorm).filter(x=>x&&!seen.has(x.s)&&seen.add(x.s))};
const KYD=new Map();
async function kyDetail(s,fresh){
  if(!fresh&&KYD.has(s))return KYD.get(s);
  const m=await kyJ('/manga/'+enc(kySl(s)));if(!m||!m.title)throw new Error('kosong');
  const gs=(m.genres||[]).map(g=>String(g)).filter(Boolean);
  if(gs.some(g=>/^shota/i.test(g)))throw new Error('diblokir');
  const ty=kind(m.type)||(TY[s]&&TY[s]!=='-'?TY[s]:'');if(ty)tySet(s,ty);
  const seen=new Set(),sn=new Set(),rows=(m.chapters||[]).filter(c=>c&&c.slug&&!seen.has(c.slug)&&seen.add(c.slug)).sort(mkSort).filter(c=>{const n=mkNum(c.slug);if(n===''||!sn.has(n)){sn.add(n);return true}return false});
  const rt=parseFloat(m.rating)>0?'★ '+m.rating:'';
  const im=(m.imageSrc&&!/logo-kiryuu/i.test(m.imageSrc)?cov(m.imageSrc):'')||cvr(s,'');
  const d={title:kyLine(m.title),image:im,title_indonesian:'',
    metadata:{type:ty,status:[m.status,rt].filter(Boolean).join(' · '),author:'',age_rating:gs.some(g=>/^(adult|smut|mature)$/i.test(g))?'18+':''},
    genres:gs.map(name=>({name})),synopsis:hd(String(m.synopsis||'').split('[…]').pop()),
    chapters:rows.map(c=>({slug:c.slug,chapter:kyLine(c.title)||('Chapter '+mkNum(c.slug)),date:kyAgo(c.date||c.title)}))};
  if(im)cvSet(s,d.title,im);
  KYD.set(s,d);if(KYD.size>20)KYD.delete(KYD.keys().next().value);return d}
async function kyChapter(seg,slug){
  const cs=kySl(slug),base=seg.replace(/\.\d{4,}$/,'');let r=null,err=null;
  for(const t of [cs+'-'+base,cs+'-'+seg]){try{r=await kyJ('/chapter/'+enc(t));if(r&&Array.isArray(r.images)&&r.images.length)break;r=null}catch(e){err=e;r=null}}
  if(!r)throw err||new Error('kosong');
  let d=KYD.get(slug);if(!d){try{d=await kyDetail(slug)}catch(_){}}
  const ch=(d&&d.chapters)||[],i=ch.findIndex(c=>c.slug===seg),full=String(r.title||'').replace(/^Baca\s+/i,'').replace(/\s*Bahasa Indonesia\s*$/i,'');
  return {manga_title:(d&&d.title)||(CV[slug]||{}).t||full.replace(/\s*chapter.*$/i,''),
    chapter_title:i>=0?ch[i].chapter:((full.match(/chapter\s*[\d.]+/i)||['Chapter '+mkNum(seg)])[0]),
    navigation:{previousChapter:r.prevSlug||(i>=0&&ch[i+1]?ch[i+1].slug:''),nextChapter:r.nextSlug||(i>0?ch[i-1].slug:'')},images:r.images}}
const Jc=s=>isMd(s)?mdDetail(s):isMk(s)?mkDetail(s):isKy(s)?kyDetail(s):UU(s)?shDetail(s):J('/comic/'+s);
const newest=async s=>{if(isKy(s)){const c=((await kyDetail(s,true)).chapters||[])[0];return c?{slug:c.slug,chapter:c.chapter}:null}if(isMk(s)){const c=((await mkDetail(s,true)).chapters||[])[0];return c?{slug:c.slug,chapter:c.chapter}:null}if(isMd(s)){const c=(((await mdJ('/manga/'+mdSl(s))).data||{}).chapters||[])[0];return c?{slug:c.slug,chapter:c.title}:null}if(UU(s)){const c=((await shJ('/chapters/'+s,{page:1})).data||[])[0];return c?{slug:c.chapter_id,chapter:shNum(c.chapter_number)}:null}return ((await J('/comic/'+s)).chapters||[])[0]||null};
async function Jch(seg,slug){
  if(isMd(slug))return mdChapter(seg,slug);
  if(isMk(slug))return mkChapter(seg,slug);
  if(isKy(slug))return kyChapter(seg,slug);
  if(!UU(seg))return J('/chapter/'+seg);
  const r=(await shJ('/read/'+seg)).data||{};
  let mt=(CV[slug]||{}).t||(SHD.get(slug)||{}).title||'';
  if(!mt){try{mt=((await shJ('/detail/'+(r.manga_id||slug))).data||{}).title||''}catch(_){}}
  return {manga_title:mt,chapter_title:shNum(r.chapter_number)+(r.chapter_title?' · '+r.chapter_title:''),
    navigation:{previousChapter:(r.prev_chapter&&r.prev_chapter.chapter_id)||'',nextChapter:(r.next_chapter&&r.next_chapter.chapter_id)||''},images:r.images||[]}}
const css=`#kmk{--bg:#0a0b1a;--cd:#14162b;--c2:#1e2140;--pu:#6c63ff;--ac:#4da3ff;--pl:#b4b8ff;--tx:#f2f3ff;--mu:#9da1c4;--bd:#2a2d52;position:fixed;inset:0;z-index:9999;background:var(--bg);color:var(--tx);overflow:auto;display:none;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-overflow-scrolling:touch;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}
#kmk.on{display:block}:where(#kmk) a{color:inherit;text-decoration:none}#kmk [hidden]{display:none!important}#kmk button,#kmk input{font-family:inherit}#kmk button{cursor:pointer}
.vh{position:sticky;top:0;z-index:20;height:64px;padding:0 6%;display:flex;align-items:center;justify-content:space-between;background:rgba(10,11,26,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--bd)}
.vlogo{font-size:24px;font-weight:900;letter-spacing:3px;color:var(--pl)}
.vnav{display:flex;gap:24px}.vnav a{color:var(--mu);font-size:14px;font-weight:600}.vnav a:hover,.vnav a.on{color:#fff}
.vav{min-width:38px;height:38px;padding:0 14px;box-sizing:border-box;border-radius:19px;font-weight:700;background:var(--c2);border:1px solid var(--bd);display:grid;place-items:center;font-size:13px}
.vc{max-width:1450px;margin:0 auto;padding:26px 6% 20px}
.hero{min-height:240px;padding:44px;border-radius:20px;background:linear-gradient(110deg,#2b2a6b,#171027 70%);display:flex;flex-direction:column;justify-content:center;margin-bottom:16px}
.hero small{letter-spacing:3px;color:var(--pl);font-size:12px;font-weight:700}
.hero h1{font-size:42px;margin:14px 0;line-height:1.1;font-weight:800}
.hero p{color:#dcdff5;line-height:1.7;max-width:500px;margin:0;font-size:15px}
.btn{display:inline-block;background:var(--pu);color:#fff;padding:12px 20px;border-radius:9px;font-weight:700;margin-top:20px;width:max-content;font-size:14px}
.vlg{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}
.vlg span{display:inline-flex;gap:6px;align-items:center;padding:7px 12px;border-radius:20px;background:var(--cd);border:1px solid var(--bd);font-size:12px;color:var(--mu)}.vlg b{color:var(--tx);font-weight:700}
.vs{display:flex;gap:10px;margin-bottom:6px}
.kq{box-sizing:border-box;flex:1;min-width:0;height:48px;border-radius:12px;background:var(--cd);border:1px solid var(--bd);color:#fff;padding:0 16px;font-size:15px;outline:0}
.kq:focus{border-color:var(--pu);box-shadow:0 0 0 3px #6c63ff26}
.vs button{flex:none;min-width:48px;height:48px;border-radius:12px;border:1px solid var(--bd);background:var(--cd);color:#fff;font-size:13px;font-weight:700;padding:0 14px}
.kb{position:sticky;top:0;z-index:20;display:flex;gap:12px;align-items:center;padding:10px 14px;background:rgba(10,11,26,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--bd)}
.kb button{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--bd);background:var(--cd);color:#fff;font-size:22px;display:grid;place-items:center;padding:0}
.kb h1{margin:0;font-size:15px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kb .kpb{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--bd)}.kb .kpb i{display:block;height:100%;width:0;background:var(--pu);transition:width .15s}
.ks{margin:30px 0 0;scroll-margin-top:76px}.ks h2{font-size:21px;font-weight:800;margin:0 0 16px}
.kg{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;align-items:start}
.kr{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;align-items:flex-start;scroll-snap-type:x proximity;padding-bottom:4px}.kr::-webkit-scrollbar{display:none}
.kr .kc{flex:none;width:140px;scroll-snap-align:start}
.kc{display:block;min-width:0;position:relative;background:var(--cd);border:1px solid var(--bd);border-radius:12px;overflow:hidden;transition:transform .2s,border-color .2s}
.kc:hover{transform:translateY(-4px);border-color:var(--pu)}
.kc img,.kph{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:center top;display:block;background:var(--c2)}
.kph{display:grid;place-items:center;font-size:34px;font-weight:800;color:#5b608f;background:linear-gradient(135deg,#1e2140,#14162b)}
.kc b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12px;font-weight:700;margin:7px 7px 3px;line-height:1.3;min-height:2.6em}
.kc small{display:block;color:var(--mu);font-size:11px;margin:0 7px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kty{position:absolute;top:8px;left:8px;z-index:1;padding:3px 8px;border-radius:8px;font-size:11px;font-weight:800;line-height:1.3;color:#fff;background:var(--pu);box-shadow:0 2px 8px #0009;pointer-events:none}
.kst{position:absolute;top:34px;left:8px;z-index:1;padding:3px 8px;border-radius:8px;font-size:10px;font-weight:800;line-height:1.3;color:#fff;box-shadow:0 2px 8px #0009;pointer-events:none;letter-spacing:.2px}
.kst.ongoing{background:#16a34a}.kst.complete{background:#2563eb}
.kst.in{position:static;top:auto;left:auto;display:inline-block;padding:4px 11px;border-radius:14px;font-size:12px;box-shadow:none;margin-left:2px}
.kc.rc .kst{top:30px;left:8px}.kpt .kc.rc .kst{left:auto;right:8px}
#kt .kc .kst{top:38px;left:4px;font-size:9px;padding:2px 6px}
.btn .spn{border-color:#fff5;border-top-color:#fff}.lkb .spn{margin-right:6px}
.btn:disabled,.lkb:disabled{opacity:.75;cursor:wait}
.kty.manhwa,.kco.manhwa{background:#5b7cff}.kty.manhua,.kco.manhua{background:#f08a24}.kty.manga,.kco.manga{background:#e5484d}.kty.komik,.kco.komik{background:#1fa971}
.kpg{display:block;height:4px;background:var(--bd);overflow:hidden}.kpg u{display:block;height:100%;background:var(--pu);text-decoration:none}
.kx{position:absolute;top:6px;right:6px;z-index:2;width:26px;height:26px;border-radius:50%;border:0;background:#000b;color:#fff;font-size:18px;line-height:1;display:grid;place-items:center;padding:0}
.kz{display:flex;flex-wrap:wrap;gap:8px}.kch{padding:8px 15px;border-radius:20px;background:#1f2347;color:var(--pl);font-size:13px;font-weight:600;border:1px solid transparent}.kch:hover{border-color:var(--pu)}
.km2{display:block;text-align:center;margin:18px 0 0;padding:13px;border-radius:12px;background:var(--cd);border:1px solid var(--bd);font-size:14px;font-weight:700;color:var(--pl)}.km2:hover{border-color:var(--pu)}
.km{padding:30px 14px;text-align:center;color:var(--mu);font-size:14px}
.kd{max-width:900px;margin:0 auto;padding:18px 16px 50px}
.kh{display:flex;gap:18px}.kh img{width:130px;flex:none;aspect-ratio:3/4;object-fit:cover;border-radius:14px;box-shadow:0 8px 24px #0009;background:var(--c2)}
.kh h2{margin:0 0 6px;font-size:21px;line-height:1.25}.kh p{margin:4px 0;font-size:13px;color:var(--mu)}
.kco{display:inline-block;padding:4px 11px;border-radius:14px;font-size:12px;font-weight:700;color:#fff;background:var(--pu)}
.kt{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}.kt span{padding:5px 11px;border-radius:14px;background:#1f2347;color:var(--pl);font-size:12px}
.ky{font-size:14px;line-height:1.7;color:#d5d8f0;white-space:pre-line}
.kn{display:flex;gap:10px;margin:16px 0}.kn a{flex:1;text-align:center;padding:13px 8px;border-radius:12px;background:var(--pu);font-weight:700;font-size:14px;color:#fff}.kn a.g{background:var(--cd);border:1px solid var(--bd)}
.kd>h2{font-size:17px;margin:24px 0 10px}
.kcn{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 0;padding:13px 16px;border-radius:12px;background:linear-gradient(90deg,#5a4bf0,#6c63ff);font-weight:800;font-size:14px;color:#fff}.kcn small{font-size:12px;font-weight:700;opacity:.92;white-space:nowrap}
.kpr{height:5px;border-radius:3px;background:var(--bd);overflow:hidden;margin:14px 0 4px}.kpr i{display:block;height:100%;background:var(--pu);border-radius:3px}.kps{font-size:12px;color:var(--mu);margin:0 0 2px}
.kl a{display:flex;justify-content:space-between;padding:14px;margin-bottom:8px;border:1px solid var(--bd);border-radius:12px;background:var(--cd);font-size:14px;font-weight:600}.kl a:hover{background:var(--c2)}.kl a.rd{opacity:.45}.kl small{color:var(--mu)}
.kl a.pp{background:linear-gradient(90deg,#6c63ff30 var(--p),var(--cd) var(--p))}.kl .kpt{color:var(--pl);font-weight:800;margin-right:6px}.kl .kdn{color:#4cc38a;font-weight:800;margin-right:6px}
.kd .kq{width:100%;margin-bottom:10px;height:44px}
.ki img{display:block;width:100%;max-width:900px;margin:0 auto;min-height:260px;background:#0b0b0b}.ki img.ok{min-height:0}
.ktoast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(24px + env(safe-area-inset-bottom,0px));z-index:30;display:flex;gap:14px;align-items:center;padding:10px 14px;border-radius:14px;background:#14162bf2;border:1px solid var(--bd);font-size:13px;box-shadow:0 6px 24px #000a;max-width:92vw;white-space:nowrap}.ktoast a{color:var(--pl);font-weight:800}
.panel{background:var(--cd);border:1px solid var(--bd);padding:20px;border-radius:15px;margin-bottom:14px}
.ptop{display:flex;align-items:center;gap:18px}.avatar{width:65px;height:65px;border-radius:50%;background:#2a2d5c;display:grid;place-items:center;font-size:28px;flex:none}
.mut{color:var(--mu)}.xpr{display:flex;justify-content:space-between;margin-top:22px}.xp{color:var(--pl);font-size:13px;font-weight:700}
.pbar{height:10px;background:#3a2d1b;border-radius:20px;overflow:hidden;margin:13px 0}.pbar i{display:block;height:100%;background:var(--pu);border-radius:20px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.stat{background:var(--c2);padding:18px 8px;text-align:center;border-radius:12px}.stat strong{font-size:23px;display:block;margin-bottom:6px}.stat small{color:var(--mu);font-size:12px}
.lvr{display:flex;justify-content:space-between;padding:13px;border-bottom:1px solid var(--bd)}.lvr:last-child{border:0}.lvr span{color:var(--mu);font-size:13px}.lvr.me{background:#6c63ff1f;border-radius:10px}
.badges{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.ach{background:var(--c2);border-radius:12px;padding:20px 8px;text-align:center}.ach b{display:block;font-size:25px;margin-bottom:10px}.ach small{font-size:11px;color:var(--mu)}.ach.off{opacity:.35;filter:grayscale(1)}
.vbn{display:none}.vf{text-align:center;color:var(--mu);padding:30px;font-size:12px}
.rk-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.rk-h h2{margin:0 0 16px}.rk-h span{font-size:12px;color:var(--pl)}
.rk-d{color:var(--mu);font-size:13px;margin:-8px 0 18px}
.rk-tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-bottom:22px}.rk-tabs::-webkit-scrollbar{display:none}
.rk-tabs button{flex:none;background:#15172e;color:var(--mu);border:1px solid var(--bd);padding:10px 16px;border-radius:9px;white-space:nowrap;font-size:13px}.rk-tabs button.sel{background:var(--pu);border-color:var(--pu);color:#fff}
.podium{display:grid;grid-template-columns:repeat(3,1fr);align-items:end;gap:10px;margin:22px auto;max-width:760px}
.pd-i{text-align:center;min-width:0;display:block}.pd-i.first{order:2}.pd-i.second{order:1}.pd-i.third{order:3}
.pd-i img,.pd-i .kph{width:min(100%,115px);aspect-ratio:1;border-radius:50%;object-fit:cover;border:4px solid #8b7dff;margin:0 auto 10px;display:block;font-size:30px}
.pd-i.first img,.pd-i.first .kph{width:min(100%,145px);border-color:#ff9b43}.pd-i.second img,.pd-i.second .kph{border-color:#9baac2}.pd-i.third img,.pd-i.third .kph{border-color:#c58b53}
.pd-i h4{font-size:12px;line-height:1.4;overflow-wrap:anywhere;margin:0}.pd-i p{color:var(--mu);font-size:11px;margin:5px 0 0}.pd-n{display:block;font-size:19px;margin-bottom:7px}
.pd-b{margin-top:12px;border-radius:12px 12px 0 0;background:linear-gradient(#6d563b,#30213b);padding:17px 5px;color:#fff;font-size:12px}.pd-i.first .pd-b{padding:30px 5px;background:linear-gradient(#b78b3f,#483320)}
.rk-t{font-size:18px;margin:28px 0 14px}
.rk-e{display:flex;align-items:center;gap:13px;background:var(--cd);border:1px solid var(--bd);border-radius:12px;padding:12px;margin-bottom:10px}.rk-e:hover{border-color:var(--pu)}
.rk-e img,.rk-e .kph{width:55px;height:65px;aspect-ratio:auto;object-fit:cover;border-radius:8px;flex:none;font-size:20px}
.rk-n{width:32px;color:var(--pl);font-weight:700}.rk-i{flex:1;min-width:0}.rk-i h4{font-size:13px;margin:0;overflow-wrap:anywhere}.rk-i p{font-size:11px;color:var(--mu);margin:6px 0 0}.rk-v{color:var(--pl);font-size:12px;white-space:nowrap}
@media(max-width:900px){.kg{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:700px){.vh{height:58px;padding:0 5%}.vnav{display:none}.vc{padding:18px 5% 10px}.hero{padding:28px 22px;min-height:210px}.hero h1{font-size:30px}
.kg{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 8px}.kr .kc{width:104px}.kd{padding:14px 14px 40px}.kh img{width:108px}
.vbn{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:30;background:#0f1124;border-top:1px solid var(--bd);justify-content:space-around;padding:10px 5% calc(10px + env(safe-area-inset-bottom,0px))}
.vbn a{font-size:11px;color:var(--mu);text-align:center;line-height:1.5}.vbn a.on{color:var(--pl)}.vf{padding-bottom:90px}}.pr-e{display:flex;align-items:center;gap:15px;background:var(--cd);border:1px solid var(--bd);border-radius:12px;padding:15px;margin-bottom:10px}
.pr-e.cur{border-color:#8b7dff;background:#1d1f45}.pr-e.lock{opacity:.7}
.pr-m{font-size:18px;font-weight:800;color:var(--pl);width:40px;text-align:center;flex:none}.pr-i{flex:1;min-width:0}.pr-i h3{margin:0 0 6px;font-size:14px}.pr-i p{margin:0;font-size:12px;color:var(--mu)}
.pr-b{background:#2e3170;color:#d0d4ff;padding:6px 10px;border-radius:20px;font-size:10px;font-weight:700;white-space:nowrap;flex:none}
.xpr strong{color:var(--pl)}
.vr{display:flex;gap:8px}.vav{position:relative}.bdg{position:absolute;top:-4px;right:-4px;min-width:16px;height:16px;border-radius:8px;background:#e5484d;color:#fff;font-size:10px;font-weight:800;display:grid;place-items:center;padding:0 3px;box-sizing:border-box}
.act{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.lkb{padding:10px 16px;border-radius:12px;background:var(--cd);border:1px solid var(--bd);color:var(--tx);font-size:14px;font-weight:700}.lkb.on{border-color:var(--pu);color:var(--pl);background:#1d1f45}
.cm h2{font-size:17px;margin:24px 0 10px}.cmf{display:flex;gap:8px;align-items:flex-end}.cmf textarea{flex:1;min-width:0;box-sizing:border-box;border-radius:12px;background:var(--cd);border:1px solid var(--bd);color:#fff;padding:10px 12px;font-size:14px;resize:vertical;font-family:inherit;outline:0}.cmf textarea:focus{border-color:var(--pu)}.cmf button{flex:none;height:44px;padding:0 16px;border-radius:12px;border:0;background:var(--pu);color:#fff;font-weight:700}.cmf button:disabled{opacity:.5}
.cmi{padding:12px 14px;margin-top:10px;border:1px solid var(--bd);border-radius:12px;background:var(--cd)}.cmi b{font-size:13px}.cmi small{margin-left:8px;color:var(--mu);font-size:11px}.cmi p{margin:6px 0 0;font-size:14px;line-height:1.55;overflow-wrap:anywhere;white-space:pre-line}.rk-e.cur{border-color:#8b7dff;background:#1d1f45}
.vlogo{display:flex;align-items:center;gap:10px}.vlogo svg{display:block;flex:none}.vb{color:#ffc933;font-style:normal;font-weight:900;margin-left:5px;text-shadow:0 0 6px #ffb80088}
.spn{display:inline-block;width:16px;height:16px;border:2px solid var(--bd);border-top-color:var(--pu);border-radius:50%;animation:spn .8s linear infinite;vertical-align:-3px;margin-right:8px}@keyframes spn{to{transform:rotate(360deg)}}
.emp{text-align:center;padding:48px 20px}.emi{font-size:54px;margin-bottom:10px}.emp h3{margin:0 0 6px;font-size:17px}.emp p{color:var(--mu);font-size:13px;margin:0 auto;max-width:320px;line-height:1.6}.emp .btn{margin-top:18px}
.vf a{color:var(--pl)}.lkb{display:inline-block}select.lkb{background:var(--cd);color:var(--tx)}button.kch{font-size:13px;cursor:pointer}.kz{gap:6px}.kz .kch{padding:5px 11px;font-size:12px;font-weight:500}
.dlb{margin-left:8px;min-width:34px;height:28px;padding:0 9px;border-radius:14px;border:1px solid var(--bd);background:#191c38;color:var(--pl);font-size:12px;font-weight:800;vertical-align:middle}.dlb.st-done{color:#4cc38a;border-color:#4cc38a55}.dlb.st-downloading{background:var(--pu);color:#fff;border-color:var(--pu)}.dlb.st-failed{color:#ff6b6b;border-color:#ff6b6b66}.dlb.st-paused{color:#ffd24a}
.dlp{background:linear-gradient(135deg,#2b2a6b,#0f1124 70%);border-color:#4a4fa8;box-shadow:0 0 28px #6c63ff1f}.dlp h3{margin:0 0 12px;font-size:16px}
.dlbar{height:6px;border-radius:4px;background:#262a4d;overflow:hidden;margin:10px 0 6px}.dlbar i{display:block;height:100%;background:linear-gradient(90deg,#5a4bf0,#38bdf8);border-radius:4px;transition:width .2s}.dlbar.big{height:10px}
.dlg{background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:14px;margin-bottom:14px}.dlh{display:flex;align-items:center;gap:12px;margin-bottom:10px}.dlh img,.dlh .kph{width:46px;height:62px;border-radius:8px;object-fit:cover;flex:none;aspect-ratio:auto;font-size:18px}.dlh>div{flex:1;min-width:0}.dlh b{display:block;font-size:14px;overflow-wrap:anywhere}.dlh small{color:var(--mu);font-size:12px}
.dlr{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--bd)}.dli{flex:1;min-width:0}.dli b{font-size:13px}.dli small{color:var(--mu);font-size:11px;margin-left:8px}.dli .er{display:block;color:#ff8a8a;margin:4px 0 0}.dla{display:flex;gap:6px;flex:none}.dla .lkb{padding:8px 12px;font-size:13px}
.dst{display:inline-block;margin-top:5px;padding:3px 9px;border-radius:12px;font-size:11px;font-weight:800;background:#1f2347;color:var(--pl)}.dst.ok{background:#12372a;color:#4cc38a}.dst.up{background:#3d3fa0;color:#d0d4ff}.dst.pz{background:#3a2f10;color:#ffd24a}.dst.bad{background:#3d1519;color:#ff8a8a}
@media(max-width:700px){.dlr{flex-wrap:wrap}.dla{width:100%}.dla .lkb{flex:1}}.kch.on{background:var(--pu);color:#fff}.dls{display:grid;grid-template-columns:1fr 1fr;gap:10px}.dls label{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--mu);font-weight:700}.dls select{height:38px;border-radius:10px;border:1px solid var(--bd);background:#191c38;color:#f2f3ff;padding:0 8px;font-size:13px}.dsz{color:var(--mu)}.dsz2{font-style:normal;font-size:11px;color:var(--mu);margin-left:8px;vertical-align:middle}
.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.cal u{text-decoration:none;text-align:center;font-size:11px;color:var(--mu);padding-bottom:4px}.cal i{display:block}.cd{aspect-ratio:1;display:grid;place-items:center;border-radius:10px;background:var(--cd);font-size:13px;font-weight:600;color:var(--mu)}.cd.l1{background:#2e3480;color:#fff}.cd.l2{background:#4a52c8;color:#fff}.cd.l3{background:#5a4bf0;color:#fff}.cd.l4{background:#a9b4ff;color:#1a0f33}.cd.td{outline:2px solid var(--pl)}
.cnv{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.cnv button{width:40px;height:40px;border-radius:50%;border:1px solid var(--bd);background:var(--cd);color:#fff;font-size:20px}.cnv b{font-size:17px}
.wc{padding:26px 20px;border-radius:20px;margin:0 0 14px;text-align:center}.wc small{letter-spacing:3px;font-size:11px;font-weight:700;opacity:.85}.wc strong{display:block;font-size:44px;font-weight:900;margin:10px 0 6px;line-height:1.1}.wc p{margin:0;font-size:14px;opacity:.9}.w1{background:linear-gradient(135deg,#5a4bf0,#38bdf8)}.w2{background:linear-gradient(135deg,#8b5cf6,#3b82f6)}.w3{background:linear-gradient(135deg,#f59e0b,#ef4444)}.w4{background:linear-gradient(135deg,#10b981,#0ea5e9)}.w5{background:var(--cd);border:1px solid var(--bd);text-align:left}.w5 small{display:block;margin-bottom:12px;text-align:center}.w6{background:linear-gradient(135deg,#2b2a6b,#14162b);border:1px solid var(--pu)}
.mlc{position:fixed;inset:0;z-index:60;pointer-events:none}.cf{position:absolute;inset:0;overflow:hidden}.cf i{position:absolute;top:-16px;width:8px;height:14px;animation:cfl 2.6s ease-in forwards}@keyframes cfl{to{transform:translateY(105vh) rotate(540deg)}}
.mlb{pointer-events:auto;position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 22px;border-radius:16px;background:linear-gradient(135deg,#2b2a6b,#14162b);border:1px solid var(--pu);box-shadow:0 8px 30px #000a,0 0 24px #6c63ff55;text-align:center;max-width:88vw}.mlb b{font-size:17px}.mlb span{font-size:14px}.mlb small{color:var(--pl);font-weight:700}
.kc.cc,.kc.rc{background:none;border:0;border-radius:0;overflow:visible}
.kr .kc.cc,.kr .kc.rc{width:clamp(104px,29vw,150px)}
.cp{position:relative;border-radius:16px;overflow:hidden;background:var(--c2)}
.cp::after{content:"";position:absolute;left:0;right:0;bottom:0;height:55%;background:linear-gradient(transparent,rgba(5,6,16,.88));pointer-events:none}
.cov{position:absolute;left:12px;right:12px;bottom:14px;z-index:1;display:flex;flex-direction:column;gap:2px}
.cn{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:15px;font-weight:700;line-height:1.3;color:#fff;text-shadow:0 1px 4px #000a}
.cs{font-size:12px;color:#dfe2f5}
.cpl{position:absolute;top:8px;left:8px;z-index:2;width:30px;height:30px;border-radius:50%;background:var(--ac);color:#fff;display:grid;place-items:center;box-shadow:0 2px 8px #0008;pointer-events:none}
.cpl svg{width:14px;height:14px;margin-left:2px}
.kc.cc .kx{top:8px;right:8px;width:30px;height:30px;background:#e5333d;box-shadow:0 2px 8px #0008}
.kc.cc .kx svg{width:15px;height:15px}
.kc.cc .kty,.kc.rc .kty{background:var(--ac);text-transform:uppercase;letter-spacing:.3px;font-size:10px}
.kc.cc .kty{left:46px}
.kc.cc>b{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;min-height:0;margin:7px 2px 3px;font-size:12.5px;font-weight:600}
.clb{display:block;font-style:normal;font-size:13px;font-weight:600;color:var(--ac);margin:0 2px}
.kc.cc .kpg{position:absolute;left:0;right:0;bottom:0;z-index:2;height:3px;background:#ffffff33}
.kc.cc .kpg u{background:var(--ac)}
.rch{display:flex;align-items:center;gap:10px;font-size:24px}
.rch svg{width:30px;height:30px;color:var(--ac);flex:none}
.rtabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin:0 0 16px}
.rtabs::-webkit-scrollbar{display:none}
.rtabs button{flex:none;background:none;border:0;color:var(--mu);padding:11px 20px;border-radius:12px;font-size:15px;font-weight:600}
.rtabs button.sel{background:var(--ac);color:#fff}
@media(max-width:700px){.kq,.cmf textarea{font-size:16px}.cmf{flex-direction:column;align-items:stretch}.cmf button{width:100%}.act .lkb{flex:1;text-align:center}.vlogo{font-size:19px;letter-spacing:2px}.vbn a{font-size:10px}.podium{gap:6px}.kh h2{font-size:18px}}
.pf{border-radius:18px;overflow:hidden;background:var(--cd);border:1px solid var(--bd);margin-bottom:14px}
.pf-bn{position:relative;height:150px;background:linear-gradient(135deg,#2b2a6b,#4b4ad6 55%,#6c63ff);overflow:hidden}
.pf-bn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pf-bn:after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,9,22,.2),rgba(20,22,43,0) 40%,rgba(20,22,43,.9))}
.pf-ch{position:absolute;z-index:2;top:10px;display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:20px;background:rgba(8,9,22,.62);border:1px solid rgba(180,184,255,.35);color:var(--pl);font-size:12px;font-weight:700;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.pf-ch svg{width:13px;height:13px}
.pf-body{padding:0 16px 18px;position:relative}
.pf-top{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}
.pf-av{width:86px;height:86px;margin-top:-46px;border-radius:50%;padding:3px;background:linear-gradient(135deg,#b4b8ff,#5a4bf0);position:relative;z-index:3;box-shadow:0 0 18px rgba(108,99,255,.5);flex:none;box-sizing:border-box}
.pf-av>*{width:100%;height:100%;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:#2a2d5c;font-size:32px;font-weight:800;color:var(--pl);border:3px solid var(--cd);box-sizing:border-box}
.pf-btn{display:inline-flex;gap:6px;align-items:center;padding:9px 14px;border-radius:12px;border:1px solid #4b4ad6;background:rgba(108,99,255,.14);color:var(--pl);font:inherit;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none}
.pf-btn svg{width:15px;height:15px}
.pf-nm{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 2px}.pf-nm h2{margin:0;font-size:21px}
.pf-tg{display:inline-flex;align-items:center;padding:4px 10px;border-radius:20px;border:1px solid #4a4fa8;background:#191c38;color:var(--pl);font-size:12px;font-weight:600}
.pf-tg.dev{background:rgba(108,99,255,.22);border-color:#6c63ff;color:#fff}.pf-tg.lv{border-color:#6c63ff}
.pf-tgs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pf-lv{margin-top:18px}.pf-lr{display:flex;justify-content:space-between;font-size:12px;color:var(--mu)}.pf-lr b{color:var(--pl)}
.pf .pbar{margin:8px 0}.pf .pbar i{background:linear-gradient(90deg,#4b4ad6,#b4b8ff);transition:width .6s}
.pf-in{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.pf-in div{background:var(--c2);border:1px solid var(--bd);border-radius:12px;padding:12px}.pf-in small{display:block;color:var(--mu);font-size:11px;margin-bottom:3px}.pf-in b{font-size:14px}
.pf-sh{display:flex;align-items:center;gap:10px;color:var(--pl);font-size:11px;letter-spacing:2px;font-weight:700;margin:22px 0 12px}.pf-sh:before,.pf-sh:after{content:"";flex:1;height:1px;background:var(--bd)}
.pfm{position:fixed;inset:0;z-index:60;background:rgba(5,6,16,.72);display:flex;align-items:flex-end;justify-content:center}
.pfs{width:100%;max-width:520px;max-height:90%;overflow:auto;background:var(--cd);border:1px solid var(--bd);border-radius:20px 20px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box}
.pfs h3{margin:0 0 4px;font-size:18px}.pfs h4{margin:18px 0 8px;font-size:14px;color:var(--pl)}
.pfs .row{display:flex;gap:8px;flex-wrap:wrap}
.pfs input[type=url]{flex:1;min-width:0;padding:11px 12px;border-radius:10px;border:1px solid var(--bd);background:var(--c2);color:var(--tx);font-size:16px;font-family:inherit}
.pf-pv{border-radius:12px;overflow:hidden;background:var(--c2);border:1px solid var(--bd);margin-bottom:10px;display:grid;place-items:center;color:var(--mu);font-size:12px}
.pf-pv.av{width:72px;height:72px;border-radius:50%}.pf-pv.bn{height:90px}.pf-pv img{width:100%;height:100%;object-fit:cover;display:block}
.pf-msg{min-height:18px;margin-top:12px;font-size:12px;color:var(--pl)}.pf-msg.er{color:#ffb4c4}

/* gambar ikut saiz asli (tanpa crop) */
.kcv{aspect-ratio:auto!important;height:auto!important;object-fit:contain!important;object-position:center!important;min-height:140px}
.kg,.kr{align-items:flex-start}.kh img.kcv{align-self:flex-start;height:auto}.kc img.kcv{background:var(--c2)}
/* populer di atas + animasi leaderboard */
.kpt{margin-top:0;margin-bottom:6px}.kpt .kr{counter-reset:r}.kpt .kc.rc{counter-increment:r;animation:pin .5s cubic-bezier(.2,.8,.3,1) both}
.kpt .kc.rc:nth-child(2){animation-delay:.07s}.kpt .kc.rc:nth-child(3){animation-delay:.14s}.kpt .kc.rc:nth-child(4){animation-delay:.21s}.kpt .kc.rc:nth-child(n+5){animation-delay:.28s}
.kpt .kc.rc .cp::before{content:counter(r);position:absolute;left:8px;top:8px;z-index:3;min-width:28px;height:28px;padding:0 6px;box-sizing:border-box;border-radius:14px;background:linear-gradient(135deg,#5a4bf0,#4da3ff);color:#fff;font-weight:900;font-size:14px;display:grid;place-items:center;box-shadow:0 2px 8px #0009}
.kpt .kc.rc:first-child .cp::before{background:linear-gradient(135deg,#ffb800,#ffe27a);color:#3a2800}
.kpt .kc.rc .kty{left:auto;right:8px}
@keyframes pin{from{opacity:0;transform:translateX(24px) scale(.95)}to{opacity:1;transform:none}}
@keyframes rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes popin{from{opacity:0;transform:translateY(18px) scale(.7)}to{opacity:1;transform:none}}
@keyframes slidein{from{opacity:0;transform:translateX(-26px)}to{opacity:1;transform:none}}
@keyframes glow{0%,100%{box-shadow:0 0 10px #ffb80055}50%{box-shadow:0 0 30px #ffb800cc}}
@keyframes shine{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.pod-a .pd-i>img,.pod-a .pd-i>.kph{animation:popin .6s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:calc(var(--d,0ms) + 250ms)}
.pod-a .pd-i .pd-b{transform-origin:bottom;animation:rise .7s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0ms)}
.pod-a .pd-i h4,.pod-a .pd-i p{animation:popin .5s ease both;animation-delay:calc(var(--d,0ms) + 450ms)}
.pod-a .pd-n{animation:bob 2.4s ease-in-out infinite;animation-delay:calc(var(--d,0ms) + 900ms)}
.pod-a .pd-i.first>img,.pod-a .pd-i.first>.kph{animation:popin .6s cubic-bezier(.2,.9,.3,1.3) both,glow 2.2s ease-in-out 1s infinite;animation-delay:250ms,1s}
.pod-a .pd-i.first .pd-b{background:linear-gradient(110deg,#b78b3f 30%,#ffe27a 50%,#b78b3f 70%);background-size:200% 100%;animation:rise .7s cubic-bezier(.2,.8,.3,1) both,shine 3s linear 1s infinite;color:#2b1d00;font-weight:800}
.pod-a .pd-i.first .pd-n:before{content:"👑";display:block;font-size:22px}
.rk-a{animation:slidein .45s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0ms)}
@media(prefers-reduced-motion:reduce){.kpt .kc.rc,.pod-a *,.rk-a{animation:none!important}}
/* UI biru-ungu */
.btn,.kn a,.cmf button,.rk-tabs button.sel,.kch.on,.rtabs button.sel,.dlb.st-downloading{color:#ffffff}
.kcn{background:linear-gradient(90deg,#5a4bf0,#4da3ff);color:#ffffff}
.kty,.kc.cc .kty,.kc.rc .kty,.kco{color:#ffffff}.kty.manhwa,.kco.manhwa,.kty.manga,.kco.manga,.kty.komik,.kco.komik{color:#fff}
.vlogo{color:var(--pl)}.hero{background:linear-gradient(110deg,#2b2a6b,#17110a 70%)}
@media(max-width:700px){.vbn{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));border:0;border-radius:26px;background:linear-gradient(90deg,#5a4bf0,#4da3ff);padding:10px 14px;box-shadow:0 8px 24px #000a}
.vbn a{color:#e8eaff;font-weight:700}.vbn a.on{color:#fff;text-shadow:0 1px 2px #0005}.vf{padding-bottom:104px}}

/* === v32: UI beranda gaya KOMIKKU + semua kad sama saiz === */
.kc img.kcv{width:100%;aspect-ratio:3/4!important;height:auto!important;object-fit:cover!important;object-position:center top!important;min-height:0!important}

/* === v33: ukuran cover diperbaiki, cari di paling atas, kartu lanjutkan membaca === */
.kcv{min-height:0!important}
.kk-cc{width:84px;aspect-ratio:3/4;position:relative;background:var(--c2);flex:none}
.kk-cc img.kcv,.kk-cc .kph{width:100%;height:100%!important;aspect-ratio:3/4!important;object-fit:cover!important;object-position:center top!important;display:block;border-radius:12px}
.kk-cont{align-items:stretch}.kk-ci{align-self:center}
.kty.kk-ty{position:static;display:inline-block;margin:0 0 10px;font-size:12px;padding:4px 10px;pointer-events:auto}
.rk-e img.kcv,.rk-e .kph{width:55px;height:65px!important;aspect-ratio:auto!important;object-fit:cover!important;object-position:center top!important;border-radius:8px}
.pd-i img.kcv{width:min(100%,115px);height:auto!important;aspect-ratio:1!important;object-fit:cover!important;object-position:center top!important}
.pd-i.first img.kcv{width:min(100%,145px)}
.dlh img.kcv{width:46px;height:62px!important;aspect-ratio:auto!important;object-fit:cover!important}
.kh img.kcv{width:130px;height:auto!important;aspect-ratio:3/4!important;object-fit:cover!important;object-position:center top!important}
.kb .kch{flex:none;background:var(--pu);color:#fff;font-size:12px;font-weight:800;padding:5px 11px;border-radius:10px;white-space:nowrap}
.vlt{display:flex;flex-direction:column;line-height:1.1}.vlt small{font-size:10px;font-weight:600;letter-spacing:.6px;color:var(--mu);margin-top:3px;text-transform:none}
.vav.vbell{width:42px;height:42px;min-width:42px;padding:0;border:0;background:none;color:#fff;border-radius:50%}.vbell .bdg{top:4px;right:4px;min-width:10px;height:10px;font-size:0;padding:0;border-radius:50%}.vbell .bdg:not([hidden]){display:block}
.vpa{position:relative;display:flex;align-items:center;gap:4px;color:var(--mu);flex:none}
.vpi{width:42px;height:42px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:linear-gradient(135deg,#8b5cf6,#3b82f6);color:#fff;font-weight:800;font-size:17px;border:2px solid #8b7dff;box-shadow:0 0 12px #8b7dff66}
.vpi img{width:100%;height:100%;object-fit:cover;display:block}
.vpa.dev .vpi{border-color:#ffc933;box-shadow:0 0 12px #ffb80088}
.vcr{position:absolute;top:-13px;left:14px;font-style:normal;font-size:19px;line-height:1;color:#ffc933;text-shadow:0 0 8px #ffb800aa;transform:rotate(14deg);pointer-events:none}
.vtop .vh{height:66px}.vr{align-items:center;gap:4px}
.vlt{background:linear-gradient(90deg,#c084fc,#60a5fa);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.vlt small{-webkit-text-fill-color:var(--mu)}
.btn,.rtabs button.sel,.rk-tabs button.sel,.kb .kch{background:linear-gradient(90deg,#8b5cf6,#3b82f6)!important;border-color:transparent!important;color:#fff!important}
.vpa:not(.dev) .vpi{border-color:#7c8dff;box-shadow:0 0 12px #5b7cff66}
html,body{background-image:radial-gradient(60% 40% at 85% 0%,#4338ca33,transparent),radial-gradient(50% 35% at 0% 10%,#2563eb22,transparent);background-attachment:fixed}
/* === v39: profil gaya baru === */
.np-hero{position:relative;overflow:hidden;border-radius:25px;padding:14px 8px 18px;background:linear-gradient(180deg,rgba(8,10,65,.15),rgba(8,10,55,.6),#0b0d42),linear-gradient(135deg,#2b2a6b,#4b4ad6 55%,#6c63ff) center/cover;border:1px solid #3a3a8f}
.np-cover{height:110px;display:flex;justify-content:space-between;align-items:flex-start;padding:0 6px}
.np-ch{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:20px;background:rgba(8,9,35,.6);backdrop-filter:blur(8px);font-size:12px;font-weight:700}.np-ch svg{width:13px;height:13px}
.np-main{display:flex;align-items:center;gap:15px;padding:0 10px}
.np-aw{width:112px;height:112px;flex:none;position:relative}
.np-av{width:100%;height:100%;border-radius:50%;overflow:hidden;border:4px solid #9c64ff;box-shadow:0 0 20px #784bff;background:#2a2d5c;display:grid;place-items:center;font-size:40px;font-weight:800}
.np-av.dev{border-color:#ffc933;box-shadow:0 0 20px #ffb800aa}.np-av>*{width:100%;height:100%;object-fit:cover;display:grid;place-items:center}
.np-cr{position:absolute;top:-16px;right:6px;font-size:28px;transform:rotate(14deg);filter:drop-shadow(0 0 6px #ffb800aa)}
.np-cam{position:absolute;bottom:0;right:0;width:36px;height:36px;border-radius:50%;border:2px solid #fff;background:linear-gradient(135deg,#8b5cf6,#3b82f6);color:#fff;font-size:15px;padding:0;display:grid;place-items:center}
.np-inf{min-width:0}.np-inf h1{margin:0;font-size:22px;display:flex;align-items:center;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere}
.np-vf{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#38a9ff;font-size:12px}
.np-un{margin:4px 0 0;font-size:12px;color:#c3b8ff}
.np-lv{display:inline-block;margin:10px 6px 0 0;padding:6px 14px;border-radius:30px;font-size:12px;font-weight:700;background:linear-gradient(90deg,#923dff,#526eff)}.np-lv.dv{background:linear-gradient(90deg,#d99a00,#ffc933);color:#2a1b00}
.np-bio{margin:16px 10px 0;font-size:13px;color:#e3dcff}
.np-bd{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;text-align:center;margin:16px 6px 0}
.np-bd i,.np-ag i{display:block;font-style:normal;font-size:30px;filter:drop-shadow(0 0 8px #a75aff)}.np-bd p{font-size:10px;margin:6px 0 0;line-height:1.3}
.np-in{display:block;margin:16px 10px 0;text-align:center;padding:11px;border-radius:14px;font-weight:700;font-size:14px;background:linear-gradient(90deg,#8b5cf6,#3b82f6);color:#fff}
.np-st{display:grid;grid-template-columns:repeat(4,1fr);margin:16px 0;padding:16px 4px;border-radius:22px;background:linear-gradient(135deg,#22216d,#111b55);border:1px solid #7451ff}
.np-st div{text-align:center;border-right:1px solid #6154ae;min-width:0}.np-st div:last-child{border:0}
.np-st i{display:block;font-style:normal;font-size:20px}.np-st b{display:block;font-size:17px;margin-top:2px}.np-st small{font-size:10px;color:#c4baff}
.np-pn{background:linear-gradient(145deg,#211d68,#111440);border:1px solid #8159ff;border-radius:22px;padding:16px;margin-bottom:14px;box-shadow:0 0 15px #5230b522}
.np-pt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.np-pt h3{margin:0;font-size:15px}.np-pt span{font-size:12px;color:#c4baff}
.np-pt button{border:1px solid #9870ff;border-radius:30px;padding:8px 14px;background:linear-gradient(90deg,#783aff,#476bff);color:#fff;font-size:11px;font-weight:700}
.np-pn .pbar{margin:0 0 10px}.np-pn .pbar i{background:linear-gradient(90deg,#8b5cf6,#3b82f6)}
.np-ag{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 4px;text-align:center}.np-ag p{font-size:10px;margin:6px 0 0;line-height:1.3}.np-ag .off{opacity:.3;filter:grayscale(1)}
@media(max-width:380px){.np-aw{width:92px;height:92px}.np-inf h1{font-size:18px}}
.vtop .kq{padding-left:44px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238b7dff' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:14px center;background-size:20px}
.vtop .vs button.vfl{width:48px;min-width:48px;padding:0;display:grid;place-items:center;color:var(--pl)}
.vtop{position:sticky;top:0;z-index:30;background:#0a0b1af7;backdrop-filter:blur(12px);border-bottom:1px solid var(--bd)}
.vtop .vh{position:relative;border-bottom:0;background:none;backdrop-filter:none}
.vtop .vs{margin:0;padding:2px 6% 12px}
.vtop~.vc{padding-top:14px}.vtop~.vc .ks{scroll-margin-top:130px}
@media(max-width:700px){.kh img.kcv{width:108px}.vtop .vs{padding:2px 5% 10px}}
.kk-hero{position:relative;overflow:hidden;min-height:230px;border-radius:20px;padding:25px;margin-bottom:6px;display:flex;align-items:center;background:linear-gradient(110deg,#11132c,#4338ca 65%,#2f6bff)}
.kk-hc{position:relative;z-index:1;max-width:62%}
.kk-tr{color:#facc15;font-weight:700;margin-bottom:12px;font-size:14px}
.kk-hero h1{font-size:30px;line-height:1.15;margin:0 0 10px;font-weight:800;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.kk-g{margin:0;color:#ddd;font-size:13px}
.kk-btn{display:inline-block;margin-top:16px;padding:13px 22px;border-radius:30px;font-weight:700;font-size:14px;color:#fff;background:linear-gradient(90deg,#8b5cf6,#3b82f6)}
.kk-hi{position:absolute;right:20px;top:50%;transform:translateY(-50%) rotate(4deg);height:78%;aspect-ratio:3/4;object-fit:cover;border-radius:14px;box-shadow:0 10px 30px #000a;opacity:.95}
.kk-st{display:flex;justify-content:space-between;align-items:center;margin:0 0 15px}.kk-st h2{margin:0!important;font-size:20px}.kk-st a{color:#8fa2ff;font-size:13px;text-decoration:none}
#kp .rtabs{gap:10px;margin:0 0 16px}
#kp .rtabs button{background:#1d2032;border:1px solid #33364a;border-radius:30px;padding:12px 18px;font-size:14px;color:#fff;white-space:nowrap}
#kp .rtabs button.sel{background:#6d5ef0;border-color:#6d5ef0}
#kp .kr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;overflow:visible}
#kp .kr .kc.rc{width:auto}
.kk-cont{display:flex;align-items:center;gap:14px;background:#1b1e30;border-radius:16px;padding:12px}
.kk-cc{width:84px;flex:none;border-radius:12px;overflow:hidden}.kk-cc .kph{border-radius:12px}
.kk-ci{flex:1;min-width:0}.kk-ci h3{margin:0 0 8px;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kk-ci p{margin:0;color:#aaa;font-size:13px}.kk-pt{margin-top:7px!important}
.kk-pr{height:7px;background:#37394c;border-radius:10px;margin-top:12px;overflow:hidden}.kk-pr span{display:block;height:100%;background:linear-gradient(90deg,#8b5cf6,#3b82f6)}
#kt .kg{display:block}
#kt .kc{display:grid;grid-template-columns:75px 1fr;column-gap:13px;align-items:center;background:none;border:0;border-bottom:1px solid #24263a;border-radius:0;padding:12px 0;overflow:visible}
#kt .kc:hover{transform:none}
#kt .kc img.kcv,#kt .kc .kph{grid-row:1/3;width:75px;height:75px!important;aspect-ratio:1!important;border-radius:10px;font-size:28px}
#kt .kc .kty{top:16px;left:4px;font-size:9px;padding:2px 6px}
#kt .kc b{align-self:end;min-height:0;margin:0 0 4px;font-size:15px;-webkit-line-clamp:1}
#kt .kc small{align-self:start;margin:0;font-size:12px}
@media(min-width:700px){.kk-hero{min-height:300px;padding:40px}.kk-hero h1{font-size:40px}#kp .kr{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(min-width:1000px){#kp .kr{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:700px){
.vbn{left:0;right:0;bottom:0;border-radius:0;background:#151727;border-top:1px solid #303248;box-shadow:none;padding:10px 5% calc(10px + env(safe-area-inset-bottom,0px))}
.vbn a{color:#999bb3;font-weight:400;font-size:12px;text-shadow:none}.vbn a span{display:block;font-size:22px;line-height:1;margin-bottom:4px}
.vbn a.on{color:#8fa2ff;text-shadow:none}.vf{padding-bottom:90px}
.kk-hero{padding:22px}.kk-hero h1{font-size:26px}.kk-hi{right:14px;height:70%}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const root=document.createElement('div');root.id='kmk';document.body.appendChild(root);
/* v66: kad tanpa jenis -> tanya butiran sekali (satu-satu, hanya yang kelihatan), simpan selamanya */
{const wait=[],STN=new Set();let busy=0;
 const need=s=>(!ST[s]&&!STN.has(s))||(isMd(s)?!cvr(s,''):(!isMk(s)&&!TY[s]));
 const paint=(s,t)=>root.querySelectorAll('.kc[data-s]').forEach(a=>{if(a.dataset.s===s&&!a.querySelector('.kty'))a.insertAdjacentHTML('afterbegin',tyBadge(t))});
 const paintSt=s=>{if(!ST[s])return;root.querySelectorAll('.kc[data-s]').forEach(a=>{if(a.dataset.s===s&&!a.querySelector('.kst'))a.insertAdjacentHTML('afterbegin',stBadge(s))})};
 const fillCv=(s,u,t)=>root.querySelectorAll('.kc[data-s]').forEach(a=>{if(a.dataset.s!==s)return;const p=a.querySelector('.kph');if(!p)return;const im=document.createElement('img');im.className='kcv';im.decoding='async';im.referrerPolicy='no-referrer';im.alt=t||'';im.src=u;p.replaceWith(im)});
 const pump=async()=>{if(busy||!wait.length)return;busy=1;const s=wait.shift();
  try{if(isMd(s)){const a=[...root.querySelectorAll('.kc[data-s]')].find(x=>x.dataset.s===s),t=(CV[s]||{}).t||(a&&((a.querySelector('.cn')||a.querySelector('b')||{}).textContent))||'';
      if(!cvr(s,'')){const u=await mdCover(s,t);if(u)fillCv(s,u,t)}
      if(!ST[s]){const d=await mdDetail(s);stSet(s,d.metadata.status);paintSt(s)}}
   else if(isKy(s)){const d=await kyDetail(s);if(!TY[s]){const t=d.metadata.type;tySet(s,t||'-');paint(s,t)}stSet(s,d.metadata.status);paintSt(s)}
   else if(isMk(s)){const d=await mkDetail(s);stSet(s,d.metadata.status);paintSt(s)}
   else if(UU(s)){stSet(s,((await shJ('/detail/'+s)).data||{}).status);paintSt(s)}
   else{const d=await J('/comic/'+s),m=(d||{}).metadata||{};if(!TY[s]){const t=kind(m.type);tySet(s,t||'-');paint(s,t)}stSet(s,m.status);paintSt(s)}}catch(_){}
  STN.add(s);busy=0;setTimeout(pump,300)};
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const s=e.target.dataset.s;if(s&&!wait.includes(s)&&need(s)){wait.push(s);pump()}}),{rootMargin:'150px'});
  new MutationObserver(()=>root.querySelectorAll('.kc[data-s]:not([data-w])').forEach(a=>{a.dataset.w=1;if(need(a.dataset.s))io.observe(a)})).observe(root,{childList:true,subtree:true});
 }}
const ph=t=>`<div class="kph">${E(String(t||'?').trim().charAt(0).toUpperCase())}</div>`;
const card=x=>`<a class="kc" href="#/komik/${enc(x.s)}" data-k data-s="${E(x.s)}">${tyBadge(x.y||TY[x.s])}${stBadge(x.s)}${cvr(x.s,x.i)?`<img class="kcv" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${E(cvr(x.s,x.i))}" alt="${E(x.t)}">`:ph(x.t)}<b>${E(x.t)}</b><small>${E([x.c,x.a].filter(Boolean).join(' · '))}</small></a>`;
const GN='action,adventure,comedy,drama,ecchi,fantasy,harem,historical,horror,isekai,martial-arts,mecha,mystery,psychological,romance,school-life,sci-fi,seinen,shoujo,shounen,slice-of-life,sports,supernatural,thriller,gender-bender,yuri,shoujo-ai,tragedy,magic,one-shot,webtoons,smut'.split(',');
const gname=v=>v.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const ask18=m=>{if(sessionStorage.getItem('kmk18'))return 1;if(!confirm(m))return 0;sessionStorage.setItem('kmk18','1');return 1};
const bar=t=>`<div class="kb"><button data-kb aria-label="Kembali">‹</button><h1>${E(t)}</h1></div>`;
let tok=0,hc=null,hT=0;const pos={};
const msg=t=>`<div class="km">${/^(Memuat|Mencari|Memproses)/.test(t)?'<i class="spn"></i>':''}${E(t)}</div>`;

function pager(el,fn){
  const g=$('.kg',el),b=$('[data-more]',el);let pg=0,busy=0;
  const load=async()=>{if(busy)return;busy=1;b.textContent='Memuat…';
    try{const a=await fn(++pg);g.insertAdjacentHTML('beforeend',a.map(card).join(''));b.style.display=a.length<8?'none':'';b.textContent='Muat lagi';if(!a.length&&pg===1)el.remove()}catch(_){pg--;b.textContent='Gagal. Ketuk untuk coba lagi'}busy=0};
  b.addEventListener('click',e=>{e.preventDefault();load()});return load();
}
const sec=(h,id)=>`<div class="ks" id="${id}"><h2>${h}</h2><div class="kg"></div><a class="km2" href="#" data-more>Muat lagi</a></div>`;
const rcard=x=>`<a class="kc rc" href="#/komik/${enc(x.s)}" data-k data-s="${E(x.s)}"><div class="cp">${cvr(x.s,x.i)?`<img class="kcv" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${E(cvr(x.s,x.i))}" alt="${E(x.t)}">`:ph(x.t)}${tyTag(x.y||TY[x.s])}${stBadge(x.s)}<div class="cov"><span class="cn">${E(x.t)}</span><span class="cs">${E(x.c||'')}</span></div></div></a>`;
const ccard=([s,e])=>{const fin=e.p>=96,href=fin?(e.x?'#/komik/'+enc(s)+'/'+enc(e.x):'#/komik/'+enc(s)):'#/komik/'+enc(s)+'/'+enc(e.c),
  sub=fin?(e.x?'Selesai · lanjut berikutnya':'Selesai · sudah terbaru'):[e.n,e.p+'%'].filter(Boolean).join(' · ');
  return `<a class="kc cc" href="${href}" data-k data-s="${E(s)}"><div class="cp">${e.v?`<img class="kcv" loading="lazy" referrerpolicy="no-referrer" src="${E(e.v)}" alt="${E(e.t)}">`:ph(e.t)}<span class="cpl">${IC.play}</span>${tyTag(TY[s])}<button class="kx" data-x="${E(s)}" aria-label="Hapus dari riwayat">${IC.trash}</button><div class="cov"><span class="cn">${E(e.n||'Lanjutkan')}</span><span class="cs">${fin?'Selesai dibaca':'Dibaca '+e.p+'%'}</span></div><i class="kpg"><u style="width:${fin?100:e.p}%"></u></i></div><b>${E(e.t||s)}</b><em class="clb">${fin?(e.x?'Chapter Berikutnya':'Sudah Terbaru'):'Lanjutkan Baca'} →</em></a>`};
const tyk=s=>CT[TY[s]]?TY[s]:'';
const contRow=()=>{const a=Object.entries(PG).sort((x,y)=>y[1].d-x[1].d).slice(0,12);if(!a.length)return'';const [s0,e0]=a[0],fin=e0.p>=96,href=fin?(e0.x?'#/komik/'+enc(s0)+'/'+enc(e0.x):'#/komik/'+enc(s0)):'#/komik/'+enc(s0)+'/'+enc(e0.c),rest=a.slice(1);
  const top=`<a class="kk-cont" href="${href}" data-k><div class="kk-cc">${e0.v?`<img class="kcv" loading="lazy" referrerpolicy="no-referrer" src="${E(e0.v)}" alt="${E(e0.t)}">`:ph(e0.t)}</div><div class="kk-ci">${tyk(s0)?`<span class="kty kk-ty ${tyk(s0).toLowerCase()}">${tyk(s0)} · ${CT[tyk(s0)][1]}</span>`:`<h3>${E(e0.t||s0)}</h3>`}<p>▣ ${E(e0.n||'Lanjutkan')}</p><div class="kk-pr"><span style="width:${fin?100:e0.p}%"></span></div><p class="kk-pt">${fin?'Selesai dibaca':e0.p+'% selesai'}</p></div></a>`;
  return `<div class="ks" id="kcn"><div class="kk-st"><h2>Lanjutkan Membaca</h2><a href="#/komik/@pustaka" data-k>Lihat Semua →</a></div>${top}${rest.length?`<div class="kr" style="margin-top:14px">${rest.map(ccard).join('')}</div>`:''}</div>`};
const LG='<div class="vlg">'+Object.entries(CT).map(([k,v])=>`<span><b>${k}</b> ${v[1]}</span>`).join('')+'</div>';
const hdAv=()=>{const pf=pfGet(),nm=AU?AU.n:'',ini=nm?nm.charAt(0).toUpperCase():'?';return `<a class="vpa${AU&&AU.v?' dev':''}" href="#/komik/@profil" data-k aria-label="Profil">${AU&&AU.v?'<i class="vcr">♛</i>':''}<span class="vpi">${pf.a?`<img src="${E(pf.a)}" alt="" referrerpolicy="no-referrer">`:E(ini)}</span><svg class="vch" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></a>`};
const hdr=a=>`<header class="vh"><a class="vlogo" href="#/komik" data-k>${LOGO(32)}<span class="vlt">VEYOMI<small>Baca. Jelajah. Nikmati.</small></span></a><nav class="vnav"><a href="#/komik" data-k${a==='h'?' class="on"':''}>Home</a><a href="#" data-sc="kt">Terbaru</a><a href="#" data-sc="kgn">Genre</a><a href="#/komik/@pustaka" data-k${a==='l'?' class="on"':''}>Pustaka</a><a href="#/komik/@profil" data-k${a==='p'?' class="on"':''}>Profil</a></nav><div class="vr"><a class="vav vbell" href="#/komik/@notif" data-k aria-label="Notifikasi"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span class="bdg"${unread()?'':' hidden'}>${unread()>9?'9+':unread()}</span></a>${hdAv()}</div></header>`;
const bnav=a=>`<nav class="vbn"><a href="#/komik" data-k${a==='h'?' class="on"':''}><span>⌂</span>Home</a><a href="#" data-sc="kt"><span>✦</span>Terbaru</a><a href="#" data-sc="kgn"><span>▦</span>Genre</a><a href="#/komik/@pustaka" data-k${a==='l'?' class="on"':''}><span>♧</span>Pustaka</a><a href="#/komik/@profil" data-k${a==='p'?' class="on"':''}><span>♙</span>Profil</a></nav>`;
const foot='<div class="vf"><a href="#/komik/@about" data-k>Tentang</a> · <a href="#/komik/@terms" data-k>Ketentuan</a> · <a href="#/komik/@misi" data-k>Misi</a><br>© 2026 VEYOMI · Read Beyond Worlds</div>';
/* ranking: podium top-3 + senarai penuh, tab ikut jenis */
const RT=[['all','Semua'],['manhwa','Manhwa'],['manhua','Manhua'],['manga','Manga'],['komik','Komik']];
const fmtV=v=>{v=+v;return v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?(v/1e3).toFixed(1)+'K':String(v)};
const rkVal=x=>x.n!=null?x.n+' chapter':x.w?fmtV(x.w)+' views':x.r?'★ '+x.r:(x.c||'');
const tyl=x=>{const t=x.y||TY[x.s];return CT[t]?t:''};
const rkImg=x=>cvr(x.s,x.i)?`<img class="kcv" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${E(cvr(x.s,x.i))}" alt="${E(x.t)}">`:ph(x.t);
function rankHTML(a,type,empty){
  if(a==null)return msg('Memuat…');
  const f=a.filter(x=>type==='all'||String(x.y||TY[x.s]||'').toLowerCase()===type);
  if(!f.length)return msg(type==='all'?empty:'Belum ada data untuk jenis ini.');
  const pos=['first','second','third'],med=['1','2','3'];
  const pod=[1,0,2].map(i=>{const x=f[i];if(!x)return '';return `<a class="pd-i ${pos[i]}" style="--d:${i===0?0:i===1?160:320}ms" href="#/komik/${enc(x.s)}" data-k>`+`<span class="pd-n">${med[i]}</span>${rkImg(x)}<h4>${E(x.t)}</h4><p>${E(tyl(x)||x.c||'')}</p><div class="pd-b">${E(rkVal(x)||'#'+(i+1))}</div></a>`}).join('');
  const list=f.map((x,i)=>`<a class="rk-e rk-a" style="--d:${Math.min(i,12)*60}ms" href="#/komik/${enc(x.s)}" data-k><span class="rk-n">#${i+1}</span>${rkImg(x)}<div class="rk-i"><h4>${E(x.t)}</h4><p>${E([tyl(x),x.c].filter(Boolean).join(' · '))}</p></div><span class="rk-v">${E(rkVal(x))}</span></a>`).join('');
  return `<div class="podium pod-a">${pod}</div><h3 class="rk-t">Peringkat Lengkap</h3>${list}`;
}
const rkSec=(id,h,sub,desc)=>`<div class="ks" id="${id}"><div class="rk-h"><h2>${h}</h2><span>${sub}</span></div><p class="rk-d">${desc}</p><div class="rk-tabs">${RT.map((t,i)=>`<button data-rt="${t[0]}"${i?'':' class="sel"'}>${t[1]}</button>`).join('')}</div><div class="rk-b"></div></div>`;
const bindRank=(id,get,empty)=>{const el=$('#'+id,root),b=$('.rk-b',el);
  const redraw=()=>{const s=$('[data-rt].sel',el);b.innerHTML=rankHTML(get(),s?s.dataset.rt:'all',empty)};
  el.querySelectorAll('[data-rt]').forEach(btn=>btn.addEventListener('click',()=>{el.querySelectorAll('[data-rt]').forEach(x=>x.classList.remove('sel'));btn.classList.add('sel');redraw()}));
  redraw();return {redraw}};
const localTop=()=>{const a=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('kmk:r:')){const v=JSON.parse(localStorage.getItem(k));if(Array.isArray(v)&&v.length){const s=k.slice(6),c=CV[s]||{};a.push({s,t:c.t||s,i:c.i||'',y:TY[s]||'',c:'',n:v.length})}}}}catch(_){}return a.sort((x,y)=>y.n-x.n).slice(0,20)};
/* v5: sosial — bookmark, riwayat, suka, komentar, notifikasi, ranking chapter global (server: /api/social) */
const did=(()=>{let v=L('kmk:did','');if(!/^[a-f0-9]{24}$/.test(v)){v=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');S('kmk:did',v)}return v})();
const SJ=(a,q,b)=>fetch('/api/social?'+new URLSearchParams(Object.assign({a},/^(top|lbc|lbu)$/.test(a)?{}:{d:did},q)),b?{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:undefined).then(r=>{if(!r.ok){const e=new Error(r.status);e.st=r.status;throw e}return r.json()});
const BM=L('kmk:bm',{}),NT=L('kmk:nt',[]),LK=L('kmk:lk',{});let curBM=null,libTab='b',ckd=0;
const unread=()=>NT.filter(n=>!n.r).length+claimable().length;
const ago=t=>{const s=(Date.now()-t)/1e3|0;return s<60?'baru saja':s<3600?(s/60|0)+' mnt lalu':s<86400?(s/3600|0)+' jam lalu':(s/86400|0)+' hari lalu'};
const lkBtn=id=>`<button class="lkb${LK[id]?' on':''}" data-lk="${E(id)}"><span>${LK[id]?'Disukai':'Suka'}</span> <b>…</b></button>`;
const bmBtn=s=>`<button class="lkb${BM[s]?' on':''}" data-bm="${E(s)}">${BM[s]?'Tersimpan':'Simpan'}</button><select class="lkb" data-cat="${E(s)}"${BM[s]?'':' hidden'}>${CATS.map(c=>`<option${(BM[s]||{}).k===c?' selected':''}>${c}</option>`).join('')}</select>`;
const cmBox=k=>`<div class="cm" data-ck="${E(k)}"><h2>Komentar</h2><div class="cmf"><textarea maxlength="500" rows="2" placeholder="Tulis komentar…"></textarea><button data-cms>Kirim</button></div><div class="cml">${msg('Memuat…')}</div></div>`;
const cmItem=c=>`<div class="cmi"><b>${E(c.n)}${c.v?VB:''}</b><small>${ago(c.t)}</small><p>${E(c.x)}</p></div>`;
function bindSoc(el){
  const my=tok,ls=[...el.querySelectorAll('[data-lk]')];
  if(ls.length)SJ('stat',{ids:ls.map(b=>b.dataset.lk).join(',')}).then(r=>{if(my===tok)ls.forEach(b=>{$('b',b).textContent=(r.n&&r.n[b.dataset.lk])||0})}).catch(()=>ls.forEach(b=>{$('b',b).textContent=LK[b.dataset.lk]?1:0}));
  const box=$('.cm',el);if(!box)return;const lst=$('.cml',box);
  SJ('cm',{k:box.dataset.ck}).then(r=>{if(my===tok)lst.innerHTML=r.c.length?r.c.map(cmItem).join(''):msg('Belum ada komentar. Jadilah yang pertama!')}).catch(e=>{if(my===tok)lst.innerHTML=msg(e.st===503?'Komentar belum aktif di server ini.':'Gagal memuat komentar.')});
}
const act=e=>{
  const lk=e.target.closest('[data-lk]');
  if(lk){e.preventDefault();const id=lk.dataset.lk,on=!LK[id];if(on){LK[id]=1;const dl=L('kmk:dl',{}),t=dayKey(new Date());dl[t]=(dl[t]||0)+1;S('kmk:dl',dl)}else delete LK[id];S('kmk:lk',LK);
    const b=$('b',lk);b.textContent=Math.max(0,(+b.textContent||0)+(on?1:-1));lk.classList.toggle('on',on);$('span',lk).textContent=on?'Disukai':'Suka';
    SJ('like',{},{id,on}).then(r=>{if(r&&r.n!=null)b.textContent=r.n}).catch(()=>{});return true}
  const bm=e.target.closest('[data-bm]');
  if(bm){e.preventDefault();const s=bm.dataset.bm;if(BM[s])delete BM[s];else if(curBM&&curBM.s===s)BM[s]=Object.assign({},curBM,{d:Date.now(),k:CATS[2]});S('kmk:bm',BM);bm.classList.toggle('on',!!BM[s]);bm.textContent=BM[s]?'Tersimpan':'Simpan';const sel=bm.parentNode.querySelector('[data-cat]');if(sel){sel.hidden=!BM[s];sel.value=(BM[s]||{}).k||CATS[2]}return true}
  const xb=e.target.closest('[data-xb]');
  if(xb){e.preventDefault();delete BM[xb.dataset.xb];S('kmk:bm',BM);library();return true}
  const lt=e.target.closest('[data-lt]');if(lt&&/^[bhl]$/.test(lt.dataset.lt)){libTab=lt.dataset.lt;library();return true}
  if(e.target.closest('[data-clh]')){e.preventDefault();if(confirm('Hapus semua riwayat baca?')){for(const k in PG)delete PG[k];pgSave();library()}return true}
  const cs=e.target.closest('[data-cms]');
  if(cs){const box=cs.closest('.cm'),ta=$('textarea',box),x=ta.value.trim();if(!x||cs.disabled)return true;
    let n=AU?AU.n:L('kmk:nm','');if(!n){n=(prompt('Nama tampilan untuk komentar (maks 20 huruf):')||'').trim().slice(0,20);if(!n)return true;S('kmk:nm',n)}
    cs.disabled=true;
    SJ('cmadd',{},{k:box.dataset.ck,n,x,tk:AU&&AU.tk}).then(r=>{ta.value='';const l=$('.cml',box);if(l.querySelector('.km'))l.innerHTML='';l.insertAdjacentHTML('afterbegin',cmItem(r.c))}).catch(er=>alert(er.st===429?'Tunggu sebentar sebelum komentar lagi.':er.st===503?'Komentar belum aktif di server ini.':'Gagal mengirim komentar.')).finally(()=>{cs.disabled=false});return true}
  return false};
/* notifikasi: cek chapter baru komik yang di-bookmark (maks tiap 15 menit, 10 komik) */
async function chk(){
  if(ckd||Date.now()-L('kmk:ck',0)<9e5||!Object.keys(BM).length)return;ckd=1;S('kmk:ck',Date.now());
  try{for(const s of Object.keys(BM).slice(0,10)){try{const c=await newest(s);if(!c||!BM[s])continue;
    if(BM[s].l&&BM[s].l!==c.slug){NT.unshift({s,t:BM[s].t,c:c.chapter,g:c.slug,d:Date.now(),r:0});NT.splice(50)}
    BM[s].l=c.slug;BM[s].lc=c.chapter}catch(_){}}
  S('kmk:bm',BM);S('kmk:nt',NT);const n=unread();root.querySelectorAll('.bdg').forEach(b=>{b.textContent=n>9?'9+':n;b.hidden=!n})}finally{ckd=0}}
function library(){
  ++tok;root.scrollTop=0;
  const cat=b=>b.k||CATS[2],all=Object.values(BM).sort((x,y)=>(y.d||0)-(x.d||0)),hs=Object.entries(PG).sort((x,y)=>y[1].d-x[1].d),lk=Object.keys(LK).filter(k=>k[0]==='m').map(k=>k.slice(2));
  const bs=libCat==='all'?all:all.filter(b=>cat(b)===libCat),T=(v,t,n)=>`<button data-lt="${v}"${libTab===v?' class="sel"':''}>${t} (${n})</button>`;
  const tabs=`<div class="rk-tabs">${T('b','Koleksi',all.length)}${T('h','Riwayat',hs.length)}${T('l','Disukai',lk.length)}</div>`;
  const chips=`<div class="kz" style="margin-bottom:16px">${[['all','Semua',all.length],...CATS.map(c=>[c,c,all.filter(b=>cat(b)===c).length])].map(([v,n,c])=>`<button class="kch${libCat===v?' on':''}" data-lc="${E(v)}">${E(n)} · ${c}</button>`).join('')}</div>`;
  const body=libTab==='b'?(all.length?chips+(bs.length?`<div class="kg">${bs.map(x=>card({s:x.s,t:x.t,i:x.i,y:x.y,c:x.lc,a:''}).replace(/<\/a>$/,`<button class="kx" data-xb="${E(x.s)}" aria-label="Hapus dari koleksi">×</button></a>`)).join('')}</div>`:msg('Belum ada komik di kategori ini.')):empty('','Koleksi masih kosong','Simpan komik lalu atur kategorinya: Favorit, Sedang dibaca, Mau dibaca, atau Selesai.','#/komik','Jelajahi komik')):libTab==='h'?(hs.length?`<div class="kg">${hs.map(ccard).join('')}</div><a class="km2" href="#" data-clh>Hapus semua riwayat</a>`:empty('','Belum ada riwayat','Komik yang kamu baca akan muncul di sini.','#/komik','Mulai membaca')):(lk.length?`<div class="kg">${lk.map(s=>card({s,t:ttl(s),i:(CV[s]||{}).i||'',y:TY[s],c:'',a:''})).join('')}</div>`:empty('','Belum ada komik disukai','Ketuk Suka di halaman komik untuk mengumpulkannya di sini.','#/komik','Jelajahi komik'));
  root.innerHTML=hdr('l')+`<div class="vc"><div class="ks" style="margin-top:0"><h2>Perpustakaan Saya</h2><p class="rk-d" style="margin-top:-8px">${all.length} komik disimpan · ${stats().ch.toLocaleString()} chapter dibaca</p>${tabs}${body}</div></div>${foot}${bnav('l')}`;
}
function notif(){
  ++tok;root.scrollTop=0;const a=NT.map(x=>Object.assign({},x)),cl=claimable();NT.forEach(x=>x.r=1);S('kmk:nt',NT);
  const it=(ic,h,p,href,cur)=>`<a class="rk-e${cur?' cur':''}" href="${href}" data-k>${ic?`<span class="rk-n">${ic}</span>`:''}<div class="rk-i"><h4>${h}</h4><p>${p}</p></div></a>`;
  const rows=[...cl.map(m=>it('','Misi selesai: '+E(m[1]),'Ketuk untuk ambil +'+m[4]+' XP','#/komik/@misi',1)),...a.map(x=>it('🆕',E(x.t),E(x.c)+' sudah rilis · '+ago(x.d),'#/komik/'+enc(x.s)+'/'+enc(x.g),!x.r))];
  if(rows.length&&!AU)rows.push(it('','Masuk untuk sinkron progres','Simpan riwayat, bookmark, dan misi di akunmu','#/komik/@akun',0));
  root.innerHTML=hdr('n')+`<div class="vc"><div class="ks" style="margin-top:0"><h2>Pusat Notifikasi</h2>${rows.length?rows.join(''):empty('','Belum ada notifikasi','Chapter baru, misi, dan info akun akan terkumpul di sini. Bookmark komik untuk mulai.','#/komik','Jelajahi komik')}</div></div>${foot}${bnav('n')}`;
}
/* v6: akun, sinkron, misi, halaman statis */
const LOGO=n=>`<img src="/logo.png" alt="VEYOMI" style="display:block;height:${n}px;width:auto">`;
const VB='<i class="vb" title="Developer VEYOMI">✓</i>';
const empty=(ic,t,d,href,cta)=>`<div class="emp">${ic?`<div class="emi">${ic}</div>`:''}<h3>${t}</h3><p>${d}</p>${href?`<a class="btn" href="${href}" data-k>${cta}</a>`:''}</div>`;
let AU=L('kmk:au',null),auTab='l',pT=0,syT=0;
const AJ=(a,b)=>{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000);return fetch('/api/auth?a='+a,{method:'POST',signal:ac.signal,headers:Object.assign({'Content-Type':'application/json'},AU?{Authorization:'Bearer '+AU.tk}:{}),body:JSON.stringify(b||{})}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.err||('Error '+r.status));e.st=r.status;throw e}return j}).catch(x=>{if(x&&x.st)throw x;const e=new Error(x&&x.name==='AbortError'?'Server terlalu lambat membalas. Coba lagi.':'Tidak ada koneksi ke server. Periksa internet lalu coba lagi.');e.st=0;throw e}).finally(()=>clearTimeout(tm))};
const snap=()=>{const r={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('kmk:r:'))r[k.slice(6)]=L(k,[])}}catch(_){}return {r,pg:PG,bm:BM,lk:LK,dy:L('kmk:days',[]),bs:L('kmk:bs',0),bx:L('kmk:bx',0),ms:L('kmk:ms',{}),dc:L('kmk:dc',{}),dl:L('kmk:dl',{}),ac:L('kmk:ac',{}),wr:L('kmk:wr',{}),ml:L('kmk:ml',0)}};
const merge=d=>{if(!d)return;
  for(const s in d.r||{}){const a=L('kmk:r:'+s,[]),u=[...new Set([...a,...d.r[s]])];if(u.length!==a.length)S('kmk:r:'+s,u.slice(-3000))}
  for(const s in d.pg||{})if(!PG[s]||PG[s].d<d.pg[s].d)PG[s]=d.pg[s];pgSave();
  for(const s in d.bm||{})if(!BM[s])BM[s]=d.bm[s];S('kmk:bm',BM);Object.assign(LK,d.lk||{});S('kmk:lk',LK);
  S('kmk:days',[...new Set([...L('kmk:days',[]),...(d.dy||[])])].sort().slice(-400));S('kmk:bs',Math.max(L('kmk:bs',0),d.bs||0));S('kmk:bx',Math.max(L('kmk:bx',0),d.bx||0));S('kmk:ms',Object.assign({},d.ms,L('kmk:ms',{})));
  S('kmk:ml',Math.max(L('kmk:ml',0),d.ml||0));{const w=L('kmk:wr',{});for(const y in d.wr||{}){w[y]=w[y]||{s:{}};for(const x in d.wr[y].s)w[y].s[x]=Math.max(w[y].s[x]||0,d.wr[y].s[x])}S('kmk:wr',w)}
  for(const k of ['dc','dl','ac']){const a=L('kmk:'+k,{}),o=d[k]||{};for(const x in o)a[x]=Math.max(a[x]||0,o[x]);S('kmk:'+k,a)}};
const pushNow=()=>{const d=snap();if(JSON.stringify(d).length>4e5)d.pg={};return AJ('push',{d,lb:L('kmk:lbp',1)})};
const push=()=>{if(!AU)return;clearTimeout(syT);syT=setTimeout(()=>pushNow().catch(()=>{}),4000)};
async function pull(){if(!AU)return;try{merge((await AJ('pull')).d);await pushNow()}catch(e){if(e.st===401){AU=null;try{localStorage.removeItem('kmk:au')}catch(_){}}else throw e}}
const acCard=()=>`<a class="panel" href="#/komik/@akun" data-k style="display:flex;align-items:center;gap:14px"><span class="avatar">${AU?E(AU.n).charAt(0).toUpperCase():'?'}</span><div style="flex:1;min-width:0"><b>${AU?E(AU.n)+(AU.v?VB:''):'Masuk / Daftar'}</b><p class="mut" style="margin:4px 0 0;font-size:12px">${AU?(AU.v?'Akun Developer · ':'')+'Progres tersinkron':'Sinkronkan progres ke akun'}</p></div>›</a><div class="act" style="margin-top:0"><a class="lkb" href="#/komik/@misi" data-k>Misi</a><a class="lkb" href="#/komik/@notif" data-k>Notifikasi</a><a class="lkb" href="#/komik/@kalender" data-k>Kalender</a><a class="lkb" href="#/komik/@wrapped" data-k>Wrapped</a><a class="lkb" href="#/komik/@pustaka" data-k>Perpustakaan</a><a class="lkb" href="#/komik/@leaderboard" data-k>Leaderboard</a></div>`;
/* misi: [id,judul,ikon,target,XP,periode,progres] */
const wkDays=()=>{const a=[],d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));for(let i=0;i<7;i++){a.push(dayKey(d));d.setDate(d.getDate()+1)}return a};
const pk=p=>p==='d'?dayKey(new Date()):wkDays()[0];
const MS=[['d1','Baca 3 chapter hari ini','',3,30,'d',()=>L('kmk:dc',{})[dayKey(new Date())]||0],['d2','Beri 1 Suka hari ini','',1,10,'d',()=>L('kmk:dl',{})[dayKey(new Date())]||0],
['w1','Baca 15 chapter minggu ini','',15,150,'w',()=>{const o=L('kmk:dc',{});return wkDays().reduce((n,k)=>n+(o[k]||0),0)}],['w2','Aktif 5 hari minggu ini','',5,100,'w',()=>{const w=wkDays();return L('kmk:days',[]).filter(k=>w.includes(k)).length}]];
const claimable=()=>{const ms=L('kmk:ms',{});return MS.filter(m=>m[6]()>=m[3]&&!ms[m[0]+':'+pk(m[5])])};
function missions(){
  ++tok;root.scrollTop=0;const ms=L('kmk:ms',{});
  const row=m=>{const p=Math.min(m[6](),m[3]),got=ms[m[0]+':'+pk(m[5])],ok=p>=m[3];return `<div class="pr-e"><div class="pr-i"><h3>${m[1]}</h3><p>+${m[4]} XP · ${p}/${m[3]}</p><div class="kpr" style="margin:8px 0 0"><i style="width:${p/m[3]*100}%"></i></div></div>${got?'<span class="pr-b">DIAMBIL</span>':ok?`<button class="lkb on" data-ms="${m[0]}">Ambil</button>`:`<span class="pr-b">${p}/${m[3]}</span>`}</div>`};
  root.innerHTML=hdr('m')+`<div class="vc"><div class="ks" style="margin-top:0"><h2>Misi</h2><div class="panel"><b>Total XP: ${stats().xp.toLocaleString()}</b><p class="mut" style="margin:6px 0 0;font-size:12px">10 XP per chapter selesai + bonus misi. Misi harian reset tiap hari, mingguan tiap Senin.</p></div><h3 class="rk-t" style="margin-top:20px">Harian</h3>${MS.filter(m=>m[5]==='d').map(row).join('')}<h3 class="rk-t">Mingguan</h3>${MS.filter(m=>m[5]==='w').map(row).join('')}</div></div>${foot}${bnav('p')}`;
}
function account(){
  ++tok;root.scrollTop=0;
  const f='style="width:100%;margin-bottom:10px"',b=AU?`<div class="panel"><div class="ptop"><div class="avatar">${E(AU.n).charAt(0).toUpperCase()}</div><div style="flex:1;min-width:0"><h3 style="margin:0">${E(AU.n)}${AU.v?VB:''}</h3><p class="mut" style="margin:4px 0 0;font-size:12px">${AU.v?'Akun Developer · ':''}Progres tersinkron ke akun</p></div></div><div class="act"><button class="lkb" data-sync>Sinkron sekarang</button><button class="lkb" data-out>Keluar</button></div><p class="mut" id="sy" style="font-size:12px;margin:0"></p></div>`:`<div class="panel"><div class="rk-tabs"><button data-at="l"${auTab==='l'?' class="sel"':''}>Masuk</button><button data-at="r"${auTab==='r'?' class="sel"':''}>Daftar</button></div><input class="kq" id="ae" type="email" placeholder="Email" autocomplete="email" ${f}>${auTab==='r'?`<input class="kq" id="an" placeholder="Nama tampilan" maxlength="20" ${f}>`:''}<input class="kq" id="ap" type="password" placeholder="Kata sandi (min. 8 karakter)" autocomplete="${auTab==='r'?'new':'current'}-password" ${f}><button class="btn" style="width:100%;margin:0;border:0" data-auth>${auTab==='r'?'Daftar':'Masuk'}</button><p class="mut" id="sy" style="font-size:12px"></p></div>`;
  root.innerHTML=hdr('p')+`<div class="vc"><div class="ks" style="margin-top:0"><h2>Akun</h2>${b}<p class="mut" style="font-size:12px;line-height:1.6">Dengan akun, riwayat, bookmark, suka, dan misi tersinkron di semua peranti.</p></div></div>${foot}${bnav('p')}`;
}
const act2=e=>{
  if(e.target.closest('[data-dlcl]')){dlClean(1).then(r=>{alert(r.n?'Dihapus '+r.n+' unduhan lama ('+fmtB(r.bytes)+').':'Tiada unduhan lama untuk dihapus.');if(onDl())downloads(1)});return true}
  const dB=e.target.closest('[data-dl]');if(dB){e.preventDefault();dlTap(dB.dataset.dl,dB.dataset.sl);return true}
  const da=e.target.closest('[data-dlall]');if(da){e.preventDefault();dlAll(da.dataset.dlall);return true}
  const dp=e.target.closest('[data-dlp]');if(dp){const m=DL[dp.dataset.dlp];if(m)(m.st==='paused'||m.st==='failed')?dlResume(m.seg):dlPause(m.seg);return true}
  const dd=e.target.closest('[data-dld]');if(dd){if(confirm('Hapus unduhan ini dari peranti?'))dlDel(dd.dataset.dld);return true}
  const dk=e.target.closest('[data-dlk]');if(dk){if(confirm('Hapus semua unduhan komik ini?'))Object.values(DL).filter(m=>m.slug===dk.dataset.dlk).forEach(m=>dlDel(m.seg));return true}
  if(e.target.closest('[data-dlclear]')){if(confirm('Hapus SEMUA unduhan dari peranti?'))Object.keys(DL).forEach(k=>dlDel(k));return true}
  if(e.target.closest('[data-dlpa]')){Object.values(DL).forEach(m=>{if(m.st==='downloading'||m.st==='queued')dlPause(m.seg)});return true}
  if(e.target.closest('[data-dlra]')){Object.values(DL).forEach(m=>{if(m.st==='paused'||m.st==='failed')dlResume(m.seg)});return true}
  const lc=e.target.closest('[data-lc]');if(lc){libCat=lc.dataset.lc;library();return true}
  const cl=e.target.closest('[data-cal]');if(cl){calM[1]+=+cl.dataset.cal;if(calM[1]<0){calM[1]=11;calM[0]--}if(calM[1]>11){calM[1]=0;calM[0]++}calendar();return true}
  const yr=e.target.closest('[data-yr]');if(yr){wrapped(yr.dataset.yr);return true}
  const sh=e.target.closest('[data-share]');if(sh){const t=sh.dataset.share;if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>alert('Teks disalin!'));return true}
  if(e.target.closest('[data-mlx]')){const x=$('.mlc',root);if(x)x.remove();return true}
  const m=e.target.closest('[data-ms]');
  if(m){const d=MS.find(x=>x[0]===m.dataset.ms),k=d&&d[0]+':'+pk(d[5]),ms=L('kmk:ms',{});if(d&&d[6]()>=d[3]&&!ms[k]){ms[k]=1;S('kmk:ms',ms);S('kmk:bx',L('kmk:bx',0)+d[4]);missions()}return true}
  const at=e.target.closest('[data-at]');if(at){auTab=at.dataset.at;account();return true}
  const au=e.target.closest('[data-auth]');
  if(au){if(au.disabled)return true;const ae=$('#ae',root),ap=$('#ap',root),an=$('#an',root),sy=$('#sy',root),em=ae.value.trim(),pw=ap.value,reg=auTab==='r',lbl=reg?'Daftar':'Masuk';
    if(!/^\S+@\S+\.\S+$/.test(em)){sy.textContent='Isi email dengan benar.';ae.focus();return true}
    if(pw.length<8){sy.textContent='Kata sandi minimal 8 karakter.';ap.focus();return true}
    const ins=[ae,ap,an].filter(Boolean),lock=v=>{ins.forEach(x=>x.disabled=v);au.disabled=v;au.innerHTML=v?'<i class="spn"></i>'+(reg?'Mendaftar…':'Masuk…'):lbl;au.setAttribute('aria-busy',v?'true':'false')};
    lock(true);sy.textContent='Memproses…';
    AJ(reg?'reg':'login',{e:em,p:pw,n:an?an.value:''}).then(r=>{AU={tk:r.tk,n:r.n,v:r.v};S('kmk:au',AU);sy.textContent='Menyinkron progres…';return pull().catch(()=>{})}).then(()=>account()).catch(er=>{if(!au.isConnected)return;lock(false);sy.textContent=er.st===503?'Server akun belum aktif (Redis belum disambung).':er.st===401?'Email atau kata sandi salah.':er.message})
    return true}
  if(e.target.closest('[data-out]')){AJ('out').catch(()=>{});AU=null;try{localStorage.removeItem('kmk:au')}catch(_){}account();return true}
  if(e.target.closest('[data-sync]')){const sb=e.target.closest('[data-sync]'),sy=$('#sy',root);if(sb.disabled)return true;sb.disabled=true;sb.innerHTML='<i class="spn"></i>Menyinkron…';sy.textContent='';const done=()=>{sb.disabled=false;sb.textContent='Sinkron sekarang'};pull().then(()=>{done();sy.textContent='Tersinkron '+new Date().toLocaleTimeString()}).catch(er=>{done();sy.textContent=er.message});return true}
  return false};
root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&/^(ae|ap|an)$/.test(e.target.id)){e.preventDefault();const b=$('[data-auth]',root);if(b&&!b.disabled)b.click()}});
const doc=(h,body)=>{++tok;root.scrollTop=0;root.innerHTML=bar(h)+`<div class="kd"><div>${LOGO(64)}</div><h2 style="margin-top:14px;font-size:22px">${h}</h2>${body}</div>${foot}`};
const ABOUT=`<div class="ky">VEYOMI — Read Beyond Worlds — adalah situs baca komik online untuk manhwa, manhua, manga, dan komik. Kami ingin membaca terasa nyaman di layar telepon: cepat, ringan, dan bisa dipasang di layar utama seperti aplikasi.</div><h2>Yang bisa kamu lakukan</h2><div class="ky">• Menemukan komik berdasarkan jenis dan genre
• Menyimpan bookmark, melanjutkan bacaan, dan melihat riwayat
• Memberi suka dan berkomentar di komik atau chapter
• Mengumpulkan XP lewat misi harian dan mingguan, lalu naik pangkat
• Menyinkronkan progres membaca lewat akun</div><h2>Tentang konten</h2><div class="ky">VEYOMI tidak menyimpan file komik sendiri. Judul, gambar, dan chapter berasal dari sumber pihak ketiga dan hak ciptanya milik pemegang hak masing-masing.</div>`;
const TERMS=`<div class="ky">Dengan memakai VEYOMI, kamu menyetujui ketentuan berikut.</div><h2>1. Penggunaan</h2><div class="ky">Layanan disediakan untuk bacaan pribadi dan non-komersial. Sebagian komik berisi konten dewasa (17+/18+); kamu bertanggung jawab memastikan usiamu mencukupi. Dilarang mengganggu layanan, mengambil data secara massal, atau menyalahgunakan API.</div><h2>2. Akun</h2><div class="ky">Kamu bertanggung jawab menjaga kerahasiaan kata sandi. Kata sandi disimpan dalam bentuk hash, bukan teks asli. Kami dapat menutup akun yang melanggar ketentuan.</div><h2>3. Komentar</h2><div class="ky">Dilarang spam, ujaran kebencian, pelecehan, membocorkan data pribadi orang lain, atau konten yang melanggar hukum. Kami berhak menghapus komentar tanpa pemberitahuan.</div><h2>4. Hak cipta</h2><div class="ky">Konten komik dimiliki pemegang haknya. Pemegang hak yang ingin kontennya ditautkan atau ditampilkan ulang dapat menghubungi pengelola VEYOMI untuk permintaan penghapusan.</div><h2>5. Data</h2><div class="ky">Riwayat, bookmark, dan suka tersimpan di peranti kamu. Jika kamu membuat akun atau berkomentar, data terkait (email, nama tampilan, progres, komentar) disimpan di server kami agar fitur tersebut berfungsi.</div><h2>6. Tanpa jaminan</h2><div class="ky">Layanan diberikan apa adanya. Kami tidak menjamin layanan selalu tersedia atau bebas kesalahan, dan dapat mengubah ketentuan ini sewaktu-waktu.</div>`;
/* v7: kalender, koleksi, wrapped, milestone */
const CATS=['Favorit','Sedang dibaca','Mau dibaca','Selesai'];let libCat='all',calM=null;
const MON=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],WDN=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
const ttl=s=>(CV[s]||{}).t||(PG[s]||{}).t||s;
root.addEventListener('change',e=>{const ds=e.target.closest('[data-dls]');if(ds){const k=ds.dataset.dls,v=k==='q'?ds.value:parseInt(ds.value,10);dlSet(k,v);if(k==='conc'||k==='chs')dlPump();if(k==='age'&&v>0)dlClean();return}const c=e.target.closest('[data-cat]');if(c&&BM[c.dataset.cat]){BM[c.dataset.cat].k=c.value;S('kmk:bm',BM)}});
const wrapBanner=()=>{const n=new Date(),m=n.getMonth();return m===11||m===0?`<a class="kcn" href="#/komik/@wrapped" data-k style="margin:0 0 6px"><span>Veyomi Wrapped ${m?n.getFullYear():n.getFullYear()-1} sudah siap</span><small>Lihat ›</small></a>`:''};
function calendar(){
  ++tok;root.scrollTop=0;const n=new Date();if(!calM)calM=[n.getFullYear(),n.getMonth()];
  const [y,m]=calM,ac=L('kmk:ac',{}),dys=new Set(L('kmk:days',[])),off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),td=dayKey(n);let cells='',tot=0,act=0;
  for(let i=0;i<off;i++)cells+='<i></i>';
  for(let d=1;d<=dim;d++){const k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),c=ac[k]||(dys.has(k)?1:0);tot+=c;if(c)act++;cells+=`<b class="cd l${c?c>=10?4:c>=5?3:c>=2?2:1:0}${k===td?' td':''}" title="${c} chapter">${d}</b>`}
  root.innerHTML=hdr('p')+`<div class="vc"><div class="ks" style="margin-top:0"><h2>Kalender Membaca</h2><div class="cnv"><button data-cal="-1" aria-label="Bulan lalu">‹</button><b>${MON[m]} ${y}</b><button data-cal="1" aria-label="Bulan depan">›</button></div><div class="cal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<u>${x}</u>`).join('')}${cells}</div><div class="stats" style="margin-top:18px"><div class="stat"><strong>${act}</strong><small>Hari aktif</small></div><div class="stat"><strong>${tot}</strong><small>Chapter</small></div><div class="stat"><strong>${stats().st}</strong><small>Streak</small></div></div><p class="mut" style="font-size:12px;text-align:center;margin-top:14px">Warna makin terang = makin banyak chapter selesai dibaca hari itu.</p></div></div>${foot}${bnav('p')}`;
}
function wrapped(yr){
  ++tok;root.scrollTop=0;const now=new Date(),dy=now.getMonth()===0?now.getFullYear()-1:now.getFullYear(),y=String(yr||dy),ac=L('kmk:ac',{}),ks=new Set([...Object.keys(ac).filter(k=>k.startsWith(y)&&ac[k]),...L('kmk:days',[]).filter(k=>k.startsWith(y))]);
  const yrs=[...new Set([...Object.keys(ac).map(k=>k.slice(0,4)),String(dy)])].sort().reverse(),chips=yrs.length>1?`<div class="rk-tabs">${yrs.map(v=>`<button data-yr="${v}"${v===y?' class="sel"':''}>${v}</button>`).join('')}</div>`:'';
  let tot=0;const mo=Array(12).fill(0),wd=Array(7).fill(0);
  ks.forEach(k=>{const c=ac[k]||1,d=new Date(k+'T00:00:00');tot+=c;mo[d.getMonth()]+=c;wd[(d.getDay()+6)%7]+=c});
  if(!tot){root.innerHTML=bar('Veyomi Wrapped')+`<div class="kd">${chips}${empty('','Wrapped '+y+' belum tersedia','Baca beberapa chapter dulu, lalu statistik bacaanmu muncul di sini.','#/komik','Mulai membaca')}</div>${foot}`;return}
  let best=0,run=0,prev=null;[...ks].sort().forEach(k=>{const d=new Date(k+'T00:00:00');run=prev&&Math.round((d-prev)/864e5)===1?run+1:1;prev=d;best=Math.max(best,run)});
  const wr=(L('kmk:wr',{})[y]||{s:{}}).s,top=Object.entries(wr).sort((a,b)=>b[1]-a[1]).slice(0,5),ty={};
  for(const s in wr){const t=TY[s];if(CT[t])ty[t]=(ty[t]||0)+wr[s]}
  const ft=Object.entries(ty).sort((a,b)=>b[1]-a[1])[0],bm=mo.indexOf(Math.max(...mo)),bd=wd.indexOf(Math.max(...wd)),rk=RK[Math.max(rankIdx(stats().ch),0)];
  const txt=`Veyomi Wrapped ${y}: ${tot} chapter, ${ks.size} hari aktif, streak terbaik ${best} hari`+(top[0]?`, komik favorit ${ttl(top[0][0])}`:'')+'. #VEYOMI';
  const cd=(c,h,big,sm)=>`<div class="wc ${c}"><small>${h}</small><strong>${big}</strong><p>${sm}</p></div>`;
  root.innerHTML=bar('Veyomi Wrapped '+y)+`<div class="kd">${chips}`+cd('w1','TAHUN '+y,tot.toLocaleString(),'chapter selesai kamu baca')+cd('w2','KONSISTENSI',ks.size+' hari','aktif membaca · streak terbaik '+best+' hari')+cd('w3','WAKTU FAVORIT',MON[bm],'bulan tersibuk · paling rajin hari '+WDN[bd])+(ft?cd('w4','JENIS FAVORIT',ft[0],'dari '+CT[ft[0]][1]):'')+(top.length?`<div class="wc w5"><small>TOP KOMIK</small>${top.map((x,i)=>`<a class="rk-e" href="#/komik/${enc(x[0])}" data-k><span class="rk-n">#${i+1}</span><div class="rk-i"><h4>${E(ttl(x[0]))}</h4></div><span class="rk-v">${x[1]} ch</span></a>`).join('')}</div>`:'')+cd('w6','PANGKATMU',E(rk[0]),'Terus baca untuk naik pangkat')+`<div class="act"><button class="lkb on" data-share="${E(txt)}">Bagikan</button></div></div>${foot}`;
}
const MLS=[1,10,25,50,100,250,500,1000,2500,5000];
function milestone(){const n=stats().ch,done=L('kmk:ml',0),hit=MLS.filter(x=>x<=n&&x>done).pop();if(hit){S('kmk:ml',hit);celebrate(hit,n)}}
function celebrate(h,n){const o=$('.mlc',root);if(o)o.remove();const cl=['#6c63ff','#00e5ff','#ff2dff','#ffd24a','#4cc38a'],rk=RK[Math.max(rankIdx(n),0)];
  root.insertAdjacentHTML('beforeend',`<div class="mlc"><div class="cf">${Array.from({length:32},(_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${cl[i%5]};animation-delay:${(Math.random()*.9).toFixed(2)}s"></i>`).join('')}</div><div class="mlb" data-mlx><b>Milestone!</b><span>${h===1?'Chapter pertama selesai dibaca!':h.toLocaleString()+' chapter selesai dibaca!'}</span><small>${E(rk[0])}</small></div></div>`);
  setTimeout(()=>{const x=$('.mlc',root);if(x)x.remove()},6500)}
/* v8: unduhan offline (IndexedDB) — hanya komik yang diizinkan server (DL_ALLOW) */
let dlCfg=null,DLCTX=null,dlRun=0,dlUrls=[];const DL={};
const dlCfgP=Promise.resolve();/* unduhan dimatikan */
/* v9: tetapan unduhan — auto retry, had serentak, auto hapus cache lama, kualiti gambar */
const DLS0={conc:3,chs:1,retry:3,age:0,q:'asli'},DLS=Object.assign({},DLS0,L('kmk:dls',{}));
const dlSet=(k,v)=>{DLS[k]=v;S('kmk:dls',DLS)};
const QMAP={asli:null,tinggi:{w:1280,q:.85},sedang:{w:900,q:.7},jimat:{w:640,q:.5}};
const QNAME={asli:'Asli (tanpa mampat)',tinggi:'Tinggi',sedang:'Sederhana',jimat:'Jimat data'};
const sleep=(ms,sig)=>new Promise((ok,no)=>{const t=setTimeout(ok,ms);if(sig)sig.addEventListener('abort',()=>{clearTimeout(t);no(new DOMException('abort','AbortError'))},{once:true})});
/* semaphore global: hadkan jumlah gambar yang dimuat turun serentak merentas semua chapter */
let imgBusy=0;const imgQ=[];
const imgAcq=sig=>new Promise((ok,no)=>{const go=()=>{imgBusy++;ok()};if(imgBusy<DLS.conc)return go();const w={go,no};imgQ.push(w);if(sig)sig.addEventListener('abort',()=>{const i=imgQ.indexOf(w);if(i>=0){imgQ.splice(i,1);no(new DOMException('abort','AbortError'))}},{once:true})});
const imgRel=()=>{imgBusy=Math.max(0,imgBusy-1);while(imgQ.length&&imgBusy<DLS.conc)imgQ.shift().go()};
const retryable=e=>!(e&&(e.name==='AbortError'||e.name==='QuotaExceededError'||e.fatal));
/* mampat gambar di peranti (webp, fallback jpeg). Kembalikan asal jika gagal / tidak lebih kecil */
async function imgShrink(b){
  const o=QMAP[DLS.q];if(!o||!b||!/^image\/(jpe?g|png|webp)/i.test(b.type)||!window.createImageBitmap)return b;
  try{
    const bm=await createImageBitmap(b),sc=Math.min(1,o.w/bm.width),w=Math.max(1,Math.round(bm.width*sc)),h=Math.max(1,Math.round(bm.height*sc));
    if(w*h>16e6){bm.close&&bm.close();return b}
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(bm,0,0,w,h);bm.close&&bm.close();
    let r=await new Promise(ok=>cv.toBlob(ok,'image/webp',o.q));
    if(!r||r.type!=='image/webp')r=await new Promise(ok=>cv.toBlob(ok,'image/jpeg',o.q));
    cv.width=cv.height=0;
    return r&&r.size&&r.size<b.size&&/^image\/(webp|jpeg)$/.test(r.type)?r:b;
  }catch(_){return b}
}
const DLOK=s=>!!dlCfg&&(dlCfg.all||(dlCfg.list||[]).includes(s));
const idb=new Promise((ok,no)=>{try{const r=indexedDB.open('veyomi-dl',1);r.onupgradeneeded=()=>{r.result.createObjectStore('ch',{keyPath:'seg'});r.result.createObjectStore('img')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});idb.catch(()=>{});
const tx=async(st,mode,fn)=>{const d=await idb;return new Promise((ok,no)=>{const t=d.transaction(st,mode),r=fn(t);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})};
const dlSave=m=>{if(m.st==='deleted')return;const {ac,urls,_s,...r}=m;return tx('ch','readwrite',t=>t.objectStore('ch').put(r)).catch(()=>{})};
const imgPut=(seg,i,b)=>tx('img','readwrite',t=>t.objectStore('img').put(b,seg+'|'+i));
const imgAll=(seg,n)=>tx('img','readonly',t=>{const s=t.objectStore('img'),rs=[];for(let i=0;i<n;i++)rs.push(s.get(seg+'|'+i));return {get result(){return rs.map(r=>r.result)}}});
const dlReady=tx('ch','readonly',t=>t.objectStore('ch').getAll()).then(a=>{(a||[]).forEach(m=>{if(m.st==='downloading'||m.st==='queued'){m.st='paused';dlSave(m)}DL[m.seg]=m})}).catch(()=>{});
const dlWait=()=>Promise.race([dlReady,new Promise(r=>setTimeout(r,1200))]);
const fmtB=n=>n>=1e9?(n/1e9).toFixed(2)+' GB':n>=1e6?(n/1e6).toFixed(1)+' MB':n>=1e3?Math.round(n/1e3)+' KB':(n||0)+' B';
const dlPct=m=>m.n?Math.round(m.k/m.n*100):0;
const dlLabel=m=>!m?'Unduh':m.st==='done'?'Selesai':m.st==='downloading'?dlPct(m)+'%':m.st==='queued'?'Antri':m.st==='paused'?'Jeda '+dlPct(m)+'%':'Gagal';
const dlSz=seg=>{const m=DL[seg];return m&&m.size?`<em class="dsz2" data-sz="${E(seg)}">${fmtB(m.size)}</em>`:''};
const dlBtn=(slug,seg)=>DLOK(slug)?dlSz(seg)+`<button class="dlb st-${(DL[seg]||{}).st||'none'}" data-dl="${E(seg)}" data-sl="${E(slug)}" aria-label="Unduh chapter">${dlLabel(DL[seg])}</button>`:'';
const offBanner=()=>'';const _offOld=()=>navigator.onLine?'':'<a class="kcn" href="#/komik/@unduhan" data-k style="margin:0 0 6px"><span>Kamu sedang offline · Buka Unduhan</span><small>›</small></a>';
const dlErr=e=>e&&e.name==='QuotaExceededError'?'Penyimpanan penuh':String((e&&e.message)||e||'Gagal');
const onDl=()=>location.hash==='#/komik/@unduhan';
function dlPaint(seg){
  const m=DL[seg];
  root.querySelectorAll('[data-dl]').forEach(b=>{if(b.dataset.dl===seg){b.textContent=dlLabel(m);b.className='dlb st-'+(m?m.st:'none');const p=b.previousElementSibling,has=p&&p.dataset&&p.dataset.sz===seg;if(m&&m.size){if(has)p.textContent=fmtB(m.size);else b.insertAdjacentHTML('beforebegin',dlSz(seg))}else if(has)p.remove()}});
  if(!onDl())return;
  const r=[...root.querySelectorAll('[data-dr]')].find(x=>x.dataset.dr===seg);
  if(document.activeElement&&document.activeElement.matches&&document.activeElement.matches('[data-dls]'))return;
  if(!r||!m||r.dataset.st!==m.st){const y=root.scrollTop;downloads(1);root.scrollTop=y;return}
  const p=dlPct(m),b=$('.dlbar i',r),c=$('.dst.up',r);if(b)b.style.width=p+'%';if(c)c.textContent='Downloading '+p+'%';const z=$('.dsz',r);if(z)z.textContent=(m.size?''+fmtB(m.size):'')+(m.q&&m.q!=='asli'&&QNAME[m.q]?' · '+QNAME[m.q]:'')+(m.n?' · '+m.k+'/'+m.n+' gbr':'');
}
async function dlJob(m){
  const ac=m.ac=new AbortController();m.st='downloading';m.err='';dlSave(m);dlPaint(m.seg);
  try{
    /* chapter info: auto retry dengan backoff */
    let d=null,le=null;
    for(let t=0;t<=DLS.retry&&m.st==='downloading';t++){
      try{d=await Jch(m.seg,m.slug);break}catch(e){le=e;if(t>=DLS.retry||!retryable(e))break;await sleep(1000*2**t,ac.signal)}
    }
    if(m.st!=='downloading')throw 0;if(!d)throw le||new Error('Gagal ambil chapter');
    m.urls=(d.images||[]).filter(u=>!/promosi/i.test(u));m.nav=d.navigation||{};m.ct=d.chapter_title||m.t;m.mt=d.manga_title||m.mt;
    if(!m.urls.length)throw new Error('Chapter tidak punya gambar');
    if(m.n!==m.urls.length||m.q!==DLS.q&&!m.k){m.n=m.urls.length;m.have={};m.k=0;m.size=0}
    if(!m.k)m.q=DLS.q;
    m.k=Object.keys(m.have).length;
    const todo=[];for(let i=0;i<m.n;i++)if(!m.have[i])todo.push(i);let ix=0,fail=null;
    const w=async()=>{while(ix<todo.length&&m.st==='downloading'&&!fail){const i=todo[ix++];let ok=0,er=null;
      for(let t=0;t<=DLS.retry&&!ok&&m.st==='downloading';t++){
        try{
          await imgAcq(ac.signal);let b;
          try{
            const r=await fetch('/api/img?u='+enc(m.urls[i]),{signal:ac.signal});
            if(!r.ok){const x=new Error(r.status===403?'Tidak diizinkan':'HTTP '+r.status);x.fatal=r.status===403||r.status===404||r.status===414;throw x}
            b=await r.blob();
          }finally{imgRel()}
          if(m.st!=='downloading')return;
          b=await imgShrink(b);
          await imgPut(m.seg,i,b);m.have[i]=1;m.k++;m.size+=b.size;ok=1;m.retried=0;
        }catch(e){er=e;if(ac.signal.aborted||!retryable(e)||t>=DLS.retry)break;await sleep(Math.min(8000,700*2**t),ac.signal).catch(()=>{})}
      }
      if(ok){dlSave(m);dlPaint(m.seg)}else if(m.st==='downloading'){fail=er||new Error('Gagal');return}}};
    await Promise.all(Array.from({length:Math.min(DLS.conc,todo.length||1)},w));
    if(m.st==='downloading'){if(fail){m.st='failed';m.err=dlErr(fail);m.fatal=!retryable(fail)}else if(m.k>=m.n){m.st='done';m.d=Date.now();m.la=Date.now();m.retried=0}else{m.st='failed';m.err='Tidak lengkap'}}
  }catch(e){if(m.st==='downloading'){m.st='failed';m.err=dlErr(e);m.fatal=!retryable(e)}}
  delete m.ac;m.urls=null;await dlSave(m);dlPaint(m.seg);
  /* auto retry peringkat chapter: jadual semula selepas jeda (maks 2 kali, hanya ralat sementara) */
  if(m.st==='failed'&&!m.fatal&&(m.retried||0)<2&&navigator.onLine){
    m.retried=(m.retried||0)+1;const seg=m.seg,wait=5000*m.retried;
    setTimeout(()=>{const x=DL[seg];if(x&&x.st==='failed'&&!x.fatal&&navigator.onLine)dlResume(seg)},wait);
  }
}
async function dlPump(){
  /* jalankan sehingga DLS.chs chapter serentak */
  while(dlRun<DLS.chs){
    const m=Object.values(DL).find(x=>x.st==='queued');if(!m)break;
    m.st='downloading';dlRun++;
    dlJob(m).finally(()=>{dlRun--;dlPump()});
  }
}
function dlAdd(slug,seg){if(!DLOK(slug)||DL[seg])return;const c=DLCTX&&DLCTX.slug===slug?DLCTX:{},ch=(c.list||[]).find(x=>x.seg===seg)||{};
  DL[seg]={seg,slug,t:ch.name||seg,mt:c.title||slug,cv:c.cover||'',st:'queued',n:0,k:0,size:0,have:{},d:Date.now()};dlSave(DL[seg]);dlPaint(seg);
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}dlPump()}
function dlPause(seg){const m=DL[seg];if(!m||m.st==='done'||m.st==='paused')return;if(navigator.onLine)m.offp=0;m.st='paused';if(m.ac)m.ac.abort();dlSave(m);dlPaint(seg)}
function dlResume(seg){const m=DL[seg];if(!m||(m.st!=='paused'&&m.st!=='failed'))return;m.st='queued';m.err='';m.fatal=false;m.offp=0;dlSave(m);dlPaint(seg);dlPump()}
async function dlDel(seg){const m=DL[seg];if(!m)return;if(m.ac)m.ac.abort();m.st='deleted';delete DL[seg];
  try{const d=await idb;await new Promise((ok,no)=>{const t=d.transaction(['ch','img'],'readwrite');t.objectStore('ch').delete(seg);t.objectStore('img').delete(IDBKeyRange.bound(seg+'|',seg+'|\uffff'));t.oncomplete=ok;t.onerror=()=>no(t.error)})}catch(_){}dlPaint(seg)}
function dlTap(seg,slug){const m=DL[seg];if(!m)return dlAdd(slug,seg);
  if(m.st==='downloading'||m.st==='queued')return dlPause(seg);if(m.st==='paused'||m.st==='failed')return dlResume(seg);
  if(m.st==='done'&&confirm('Hapus unduhan chapter ini dari peranti?'))dlDel(seg)}
function dlAll(slug){const c=DLCTX;if(!c||c.slug!==slug||!DLOK(slug))return;const need=c.list.filter(x=>!DL[x.seg]),cap=(dlCfg&&dlCfg.max)||100,pick=need.slice(0,cap);
  if(!pick.length){alert('Semua chapter sudah ada di Unduhan.');return}
  if(confirm('Unduh '+pick.length+' chapter'+(need.length>cap?' (dibatasi '+cap+' per aksi, sisa '+(need.length-cap)+')':'')+'?'))pick.forEach(x=>dlAdd(slug,x.seg))}
async function dlLocal(seg){const m=DL[seg];if(!m||m.st!=='done')return null;try{const bl=await imgAll(seg,m.n);if(bl.length!==m.n||bl.some(b=>!b))return null;
  const urls=bl.map(b=>URL.createObjectURL(b));dlUrls=urls;m.la=Date.now();dlSave(m);return {urls,d:{navigation:m.nav||{},manga_title:m.mt,chapter_title:m.ct||m.t}}}catch(_){return null}}
const dlRev=()=>{dlUrls.forEach(u=>URL.revokeObjectURL(u));dlUrls=[]};

/* auto hapus cache/unduhan lama: ikut tarikh baca terakhir (atau tarikh unduh). Tidak sentuh yang sedang berjalan. */
async function dlClean(force){
  const days=DLS.age;let n=0,bytes=0;
  if(days>0||force){
    const lim=Date.now()-(days>0?days:DLS.age||30)*864e5;
    for(const m of Object.values(DL)){
      if(m.st==='downloading'||m.st==='queued')continue;
      if((m.la||m.d||0)<lim){bytes+=m.size||0;n++;await dlDel(m.seg)}
    }
  }
  /* gambar yatim (tiada rekod chapter) */
  try{
    const d=await idb,keys=await new Promise((ok,no)=>{const r=d.transaction('img','readonly').objectStore('img').getAllKeys();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
    const dead=keys.filter(k=>!DL[String(k).split('|')[0]]);
    if(dead.length)await new Promise(ok=>{const t=d.transaction('img','readwrite'),st=t.objectStore('img');dead.forEach(k=>st.delete(k));t.oncomplete=ok;t.onerror=ok});
  }catch(_){}
  return {n,bytes};
}
dlReady.then(()=>{if(DLS.age>0)dlClean()});
/* sambung semula auto bila internet pulih */
addEventListener('online',()=>{Object.values(DL).forEach(m=>{if((m.st==='failed'&&!m.fatal)||(m.st==='paused'&&m.offp)){m.offp=0;dlResume(m.seg)}});dlPump()});
addEventListener('offline',()=>Object.values(DL).forEach(m=>{if(m.st==='downloading'||m.st==='queued'){m.offp=1;dlPause(m.seg)}}));
const dlSetPanel=()=>`<div class="panel dlp" style="margin-top:12px"><h3>Tetapan Unduhan</h3><div class="dls">
<label>Kualiti gambar<select data-dls="q">${Object.keys(QNAME).map(k=>`<option value="${k}"${DLS.q===k?' selected':''}>${QNAME[k]}</option>`).join('')}</select></label>
<label>Gambar serentak<select data-dls="conc">${[1,2,3,4,6].map(n=>`<option value="${n}"${DLS.conc===n?' selected':''}>${n}</option>`).join('')}</select></label>
<label>Chapter serentak<select data-dls="chs">${[1,2,3].map(n=>`<option value="${n}"${DLS.chs===n?' selected':''}>${n}</option>`).join('')}</select></label>
<label>Cuba semula auto<select data-dls="retry">${[[0,'Mati'],[2,'2 kali'],[3,'3 kali'],[5,'5 kali']].map(([n,l])=>`<option value="${n}"${DLS.retry===n?' selected':''}>${l}</option>`).join('')}</select></label>
<label>Hapus auto yang lama<select data-dls="age">${[[0,'Mati'],[7,'> 7 hari'],[14,'> 14 hari'],[30,'> 30 hari'],[60,'> 60 hari'],[90,'> 90 hari']].map(([n,l])=>`<option value="${n}"${DLS.age===n?' selected':''}>${l}</option>`).join('')}</select></label>
</div><p class="mut" style="font-size:12px;line-height:1.6;margin:10px 0 0">Kualiti hanya terpakai pada unduhan baharu. Hapus auto berdasarkan tarikh terakhir chapter dibaca/diunduh.</p><div class="act"><button class="lkb" data-dlcl>Bersihkan sekarang</button></div></div>`;
function downloads(keep){
  if(!keep){++tok;root.scrollTop=0}
  const all=Object.values(DL),by={},cnt=x=>all.filter(m=>m.st===x).length,tot=all.reduce((n,m)=>n+(m.size||0),0);all.forEach(m=>(by[m.slug]=by[m.slug]||[]).push(m));
  const nc=m=>parseFloat(String(m.t||'').replace(/[^\d.]/g,''))||0,sum=`Unduhan VEYOMI: <b>${fmtB(tot)}</b> · ${cnt('done')} Downloaded · ${cnt('downloading')+cnt('queued')} Downloading · ${cnt('failed')} Failed`;
  const row=m=>{const p=dlPct(m),st=m.st,chip={done:'<span class="dst ok">Downloaded</span>',downloading:`<span class="dst up">Downloading ${p}%</span>`,queued:'<span class="dst">Antri</span>',paused:`<span class="dst pz">Dijeda ${p}%</span>`,failed:'<span class="dst bad">Failed</span>'}[st];
    return `<div class="dlr" data-dr="${E(m.seg)}" data-st="${st}"><div class="dli"><b>${E(m.t||m.seg)}</b><div>${chip}<small class="dsz">${m.size?''+fmtB(m.size):''}${m.q&&m.q!=='asli'&&QNAME[m.q]?' · '+QNAME[m.q]:''}${st!=='done'&&m.n?' · '+m.k+'/'+m.n+' gbr':''}</small></div>${st==='failed'?`<small class="er">${E(m.err||'Gagal')}</small>`:''}${st!=='done'?`<div class="dlbar"><i style="width:${p}%"></i></div>`:''}</div><div class="dla">${st==='done'?`<a class="lkb on" href="#/komik/${enc(m.slug)}/${enc(m.seg)}" data-k>Baca</a>`:''}${st==='downloading'||st==='queued'?`<button class="lkb" data-dlp="${E(m.seg)}">Jeda</button>`:st==='paused'||st==='failed'?`<button class="lkb" data-dlp="${E(m.seg)}">${st==='failed'?'↻ Coba lagi':'Lanjut'}</button>`:''}<button class="lkb" data-dld="${E(m.seg)}" aria-label="Hapus"></button></div></div>`};
  const grp=Object.entries(by).map(([s,a])=>{a.sort((x,y)=>nc(x)-nc(y));const f=a[0];return `<div class="dlg"><div class="dlh">${f.cv?`<img class="kcv" loading="lazy" referrerpolicy="no-referrer" src="${E(f.cv)}" alt="${E(f.mt)}">`:ph(f.mt)}<div><b>${E(f.mt)}</b><small>${a.length} chapter · ${fmtB(a.reduce((n,m)=>n+(m.size||0),0))}</small></div><button class="lkb" data-dlk="${E(s)}" aria-label="Hapus komik">Hapus</button></div>${a.map(row).join('')}</div>`}).join('');
  root.innerHTML=hdr('l')+`<div class="vc" data-dlpage><div class="ks" style="margin-top:0"><h2>Unduhan Saya</h2><div class="panel dlp"><h3>Storage Manager</h3><div class="dlbar big"><i id="dlqi" style="width:${tot?1:0}%"></i></div><p class="mut" id="dlqt" style="margin:0;font-size:13px;line-height:1.7">${sum}</p><div class="act"><button class="lkb" data-dlpa>Jeda semua</button><button class="lkb" data-dlra>Lanjutkan semua</button><button class="lkb" data-dlclear>Hapus semua</button></div></div>${dlSetPanel()}${all.length?grp:empty('','Belum ada unduhan','Buka komik yang diizinkan, lalu ketuk di samping chapter untuk membacanya tanpa internet.','#/komik','Jelajahi komik')}</div></div>${foot}${bnav('l')}`;
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(e=>{const q=$('#dlqt',root);if(!q||!e.quota)return;const i=$('#dlqi',root);if(i)i.style.width=Math.max(tot?1:0,tot/e.quota*100).toFixed(1)+'%';q.innerHTML=sum+`<br>Browser: ${fmtB(e.usage)} dari ${fmtB(e.quota)} dipakai`;if(navigator.storage.persisted)navigator.storage.persisted().then(p=>{if($('#dlqt',root)===q)q.innerHTML+=p?'<br>Penyimpanan permanen aktif':'<br>Browser bisa menghapus data jika storan penuh'})}).catch(()=>{});
}
let rl=null,popItems=null,gTop=null;
async function home(){
  const my=++tok;root.scrollTop=0;
  root.innerHTML=`<div class="vtop">`+hdr('h')+`<div class="vs"><input class="kq" id="kq" type="search" placeholder="Cari komik favoritmu…" enterkeyhint="search"><button data-rnd aria-label="Acak">Acak</button><button data-sc="kgn" class="vfl" aria-label="Genre"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h3M11 12h9M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg></button></div></div><div class="vc"><div id="kh0"><section class="kk-hero" id="khero"><div class="kk-hc"><div class="kk-tr">👑 TRENDING #1</div><h1>Memuat…</h1></div></section><div class="ks kpt" id="kpt" hidden><div class="kk-st"><h2 class="rch">🔥 Populer Minggu Ini</h2><a href="#" data-sc="kp">Lihat Semua →</a></div><div class="kr"></div></div>${LG}</div><div id="ksr" class="ks" hidden></div><div id="ko">${offBanner()}${contRow()}<div class="ks" id="ked" hidden><h2>Pilihan Editor</h2><div class="kr"></div></div><div class="ks" id="kp"><div class="kk-st"><h2 class="rch">${IC.spark}Rekomendasi</h2><a href="#" data-sc="kt">Update Terbaru →</a></div><div class="rtabs">${[['all','Semua'],['manhwa','Manhwa'],['manga','Manga'],['manhua','Manhua'],['komik','Komik']].map((t,i)=>`<button data-rf="${t[0]}"${i?'':' class="sel"'}>${t[1]}</button>`).join('')}</div><div class="kr"></div></div><a class="kcn" href="#/komik/@leaderboard" data-k style="margin-top:28px"><span>Leaderboard</span><small>Peringkat pembaca &amp; komik ›</small></a>${sec('🆕 Update Terbaru','kt')}<div class="ks" id="kgn"><div class="kz">${GN.map(v=>`<a class="kch" href="#/komik/genre/${v}" data-k>${gname(v)}</a>`).join('')}</div></div>${sec('Komik Berwarna','kw')}</div></div>${foot}${bnav('h')}`;
  const ko=$('#ko',root),sr=$('#ksr',root),h0=$('#kh0',root);
  function heroSet(x){const h=$('#khero',root);if(!h||!x)return;const c=cvr(x.s,x.i),t=x.y||TY[x.s]||'';h.innerHTML=`<div class="kk-hc"><div class="kk-tr">👑 TRENDING #1</div><h1>${E(x.t)}</h1><p class="kk-g">${E([t,x.c].filter(Boolean).join(' • '))}</p><a class="kk-btn" href="#/komik/${enc(x.s)}" data-k>▶ Baca Sekarang</a></div>${c?`<img class="kk-hi" referrerpolicy="no-referrer" decoding="async" src="${E(c)}" alt="${E(x.t)}">`:''}`}
  /* pencarian: tahan balapan permintaan, kesalahan jaringan, tombol × dan ketik langsung */
  const kq=$('#kq',root);let sq=0,lastQ='',dbt=0;
  const resetSearch=()=>{sq++;lastQ='';sr.hidden=true;sr.innerHTML='';ko.hidden=false;h0.hidden=false};
  const doSearch=async(force)=>{
    clearTimeout(dbt);const q=kq.value.replace(/\s+/g,' ').trim().slice(0,100);
    if(!q){resetSearch();return}
    if(q===lastQ&&!force)return;lastQ=q;const id=++sq;
    ko.hidden=true;h0.hidden=true;sr.hidden=false;sr.innerHTML=msg('Mencari…');
    const [r1,r2,r3,r4,r5]=await Promise.allSettled([J('/search',{q}).then(items),shJ('/list',{q,search:q,keyword:q}).then(items),mdJ('/search',{title:q,page:1}).then(mdItems).then(async a=>a.concat(await mdJ('/search',{title:q,page:2}).then(mdItems).catch(()=>[]))),mkJ('/search/'+enc(q)).then(mkItems),kyJ('/search/'+enc(q)).then(kyItems)]);
    if(id!==sq||my!==tok)return;
    if(r1.status==='rejected'&&r2.status==='rejected'&&r3.status==='rejected'&&r4.status==='rejected'&&r5.status==='rejected'){lastQ='';sr.innerHTML=msg('Gagal mencari, periksa koneksi lalu coba lagi.')+'<a class="km2" href="#" data-retry>Coba lagi</a>';return}
    const a0=r1.status==='fulfilled'?r1.value:[],b0=r2.status==='fulfilled'?r2.value:[],ql=q.toLowerCase();
    const norm2=t=>String(t||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim(),qn=norm2(q);
    const c0=(r3.status==='fulfilled'?r3.value:[]).filter(x=>{const tn=norm2(x.t);return qn.split(' ').every(w=>tn.includes(w))});
    const d0=(r4.status==='fulfilled'?r4.value:[]).filter(x=>{const tn=norm2(x.t);return qn.split(' ').every(w=>tn.includes(w))});
    const e0=(r5.status==='fulfilled'?r5.value:[]).filter(x=>{const tn=norm2(x.t);return qn.split(' ').every(w=>tn.includes(w))});
    let a=mix(a0,c0,d0,e0,b0.filter(x=>norm2(x.t+' '+(x.at||'')).includes(qn)||(x.t+' '+(x.at||'')).toLowerCase().includes(ql)));
    a.sort((x,y)=>(norm2(y.t).includes(qn)?1:0)-(norm2(x.t).includes(qn)?1:0));
    sr.innerHTML=a.length?`<p class="mut" style="margin:0 0 12px;font-size:13px">${a.length} hasil untuk "<b>${E(q)}</b>"</p><div class="kg">${a.map(card).join('')}</div>`:msg('Komik "'+q+'" tidak ditemukan. Coba judul lain atau ejaan berbeda.');
  };
  kq.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doSearch(true);kq.blur()}});
  kq.addEventListener('search',()=>doSearch(false));
  kq.addEventListener('input',()=>{clearTimeout(dbt);if(!kq.value.trim()){resetSearch();return}if(kq.value.trim().length>=2)dbt=setTimeout(()=>doSearch(false),500)});
  sr.addEventListener('click',e=>{if(e.target.closest('[data-retry]')){e.preventDefault();doSearch(true)}});
  $('[data-rnd]',root).addEventListener('click',async e=>{
    const b=e.currentTarget;b.textContent='…';
    try{rl=rl||items(await J('/unlimited'));if(rl.length)go('#/komik/'+enc(rl[Math.floor(Math.random()*rl.length)].s))}catch(_){}
    b.textContent='Acak';
  });
  {const tp=$('#kpt',root),sv0=L('kmk:pop',null);if(tp&&sv0&&sv0.a&&sv0.a.length){$('.kr',tp).innerHTML=sv0.a.slice(0,10).map(rcard).join('');tp.hidden=false;heroSet(sv0.a[0])}}
  const kp=$('#kp',root);let recA=[],recT='all';
  const recDraw=()=>{const r=$('.kr',kp);if(!r)return;const f=recA.filter(x=>recT==='all'||String(x.y||TY[x.s]||'').toLowerCase()===recT);r.innerHTML=f.length?f.map(rcard).join(''):'<p class="mut" style="padding:18px 0;margin:0">Belum ada komik untuk jenis ini.</p>';r.scrollLeft=0};
  $('.rtabs',kp).addEventListener('click',e=>{const b=e.target.closest('[data-rf]');if(!b)return;e.preventDefault();recT=b.dataset.rf;kp.querySelectorAll('[data-rf]').forEach(x=>x.classList.toggle('sel',x===b));recDraw()});
  const shP=shJ('/popular',{page:1}).then(items).catch(()=>[]);
  const mkP=mkJ('/home').then(mkItems).catch(()=>[]);
  const yP=kyJ('/home').then(d=>kyItems({trending:d.trending})).catch(()=>[]);
  const pop=Promise.all([J('/populer').then(items).catch(()=>[]),shP,mkP,yP]).then(([o,sp,mp,yp])=>{if(my!==tok)return;const a=mix(sp,o,mp,yp);if(a.length)S('kmk:pop',{t:Date.now(),a:a.slice(0,30)});
    const sv=L('kmk:pop',null),f=a.length?a:(sv&&sv.a)||[];popItems=f.slice(0,20);if(f.length)heroSet(f[0]);{const tp=$('#kpt',root);if(tp&&f.length){$('.kr',tp).innerHTML=f.slice(0,10).map(rcard).join('');tp.hidden=false}}if(f.length){recA=mix(o,sp,mp,yp).concat(f).filter((x,i,r)=>r.findIndex(y=>y.s===x.s)===i).slice(0,36);recDraw()}else{fetch(px('/populer')).then(r=>r.status).catch(()=>0).then(c=>{if(my!==tok||!kp.isConnected)return;const m=c===404?'Folder api tiada di deploy (404). Deploy semula dengan folder api.':c===200?'Server hidup tetapi tiada data diterima.':c?'Sumber komik membalas ralat '+c+'.':'Tiada sambungan ke server.';kp.innerHTML='<div style="padding:18px;margin:12px 0;border:1px solid #2a2d52;border-radius:14px;text-align:center"><b>Komik tidak dapat dimuat</b><p class="mut" style="margin:8px 0">'+m+'</p><button onclick="location.reload()" style="padding:8px 18px;border-radius:10px;border:0;background:#6c63ff;color:#fff;font-weight:700">Cuba semula</button></div>'})}});
  shJ('/slider').then(d=>items({data:d.data||[]})).then(a=>{const ed=$('#ked',root);if(my!==tok||!ed||!a.length)return;$('.kr',ed).innerHTML=a.map(card).join('');ed.hidden=false}).catch(()=>{});
  await Promise.all([pop,pager($('#kt',root),p=>Promise.all([J('/terbaru',{page:p}).then(items).catch(()=>[]),shJ('/latest',{page:p}).then(items).catch(()=>[]),mdJ('/latest',{page:p}).then(mdItems).catch(()=>p===1?mdJ('/api').then(mdItems).catch(()=>[]):[]),mkJ('/list',{order:'update',page:p}).then(mkItems).catch(()=>[]),p===1?kyJ('/home').then(d=>kyItems({latestUpdates:d.latestUpdates})).catch(()=>[]):Promise.resolve([])]).then(([a,b,c,d,e])=>mix(a,b,c,d,e))),pager($('#kw',root),p=>J(p>1?'/berwarna/'+p:'/berwarna').then(items))]);
}

/* v11: Leaderboard — Pembaca (XP) + Komik terfamous (global, tersimpan) */
let lbTab='p',popLB=null;
async function leaderboard(){
  const my=++tok;root.scrollTop=0;const me=stats(),ri=rankIdx(me.ch);
  const tabs=[['p','Komik Populer'],['u','Paling Banyak Baca']];
  const head=`<div class="ks" style="margin-top:0"><div class="rk-h"><h2>Leaderboard</h2><span>VEYOMI</span></div><p class="rk-d">Manhwa, manhua &amp; manga terpopuler, dan siapa yang paling banyak membaca chapter. Kamu: <b>${me.xp.toLocaleString()} XP</b> · ${me.ch.toLocaleString()} chapter${ri>=0?' · '+RK[ri][0]:''}</p><div class="rk-tabs">${tabs.map(t=>`<button data-lt="${t[0]}"${t[0]===lbTab?' class="sel"':''}>${t[1]}</button>`).join('')}</div><div id="lbb">${msg('Memuat…')}</div></div>`;
  root.innerHTML=hdr('h')+`<div class="vc">${head}</div>${foot}${bnav('h')}`;
  const box=$('#lbb',root);
  const users=async()=>{
    let r,why='';try{r=await SJ('lbu')}catch(e){r={c:[]};why=e.st===503?'Server ranking global belum aktif, jadi yang tampil hanya bacaanmu di perangkat ini.':'Gagal memuat ranking global. Yang tampil hanya bacaanmu di perangkat ini.'}
    let U=r.c.map(x=>({n:String(x.n||'Anonim'),xp:+x.xp||0,ch:+x.ch||0,v:x.v}));
    const mn=AU?AU.n:'Kamu';if(!U.some(x=>x.n===mn)&&me.ch>0)U.push({n:mn,xp:me.xp,ch:me.ch,v:AU&&AU.v?1:0});
    U.sort((p,q)=>q.ch-p.ch||q.xp-p.xp);
    if(!U.length)return (why?`<p class="mut" style="font-size:12px">${why}</p>`:'')+msg('Belum ada pembaca. Baca chapter sampai selesai supaya kamu muncul di sini.');
    const pos=['first','second','third'];
    const pod=[1,0,2].map(i=>{const x=U[i];if(!x)return '';return `<div class="pd-i ${pos[i]}" style="--d:${i===0?0:i===1?160:320}ms"><span class="pd-n">${i+1}</span>${ph(x.n)}<h4>${E(x.n)}${x.v?VB:''}</h4><p>${rankIdx(x.ch)>=0?E(RK[rankIdx(x.ch)][0]):''}</p><div class="pd-b"><span class="cu" data-n="${x.ch}">${x.ch.toLocaleString()}</span> chapter</div></div>`}).join('');
    const row=(x,i)=>{const mine=AU&&AU.n===x.n,k=rankIdx(x.ch);
      return `<div class="rk-e rk-a${mine?' cur':''}" style="--d:${Math.min(i,12)*60}ms"><span class="rk-n">#${i+4}</span>${ph(x.n)}<div class="rk-i"><h4>${E(x.n)}${x.v?VB:''}${mine?' (kamu)':''}</h4><p>${k>=0?RK[k][0]:''}</p></div><span class="rk-v"><span class="cu" data-n="${x.ch}">${x.ch.toLocaleString()}</span> chapter</span></div>`};
    const mi=U.findIndex(x=>AU&&AU.n===x.n);
    const opt=AU?`<p class="mut" style="font-size:12px;margin:14px 0 0">${L('kmk:lbp',1)?'Namamu tampil di leaderboard.':'Namamu disembunyikan.'} <a href="#" data-lbp style="color:var(--pl);text-decoration:underline">${L('kmk:lbp',1)?'Sembunyikan saya':'Tampilkan saya'}</a></p>`:`<p class="mut" style="font-size:12px;margin:14px 0 0"><a href="#/komik/@akun" data-k style="color:var(--pl);text-decoration:underline">Masuk / daftar</a> supaya XP-mu ikut masuk leaderboard.</p>`;
    return `<div class="podium pod-a">${pod}</div>${U.length>3?'<h3 class="rk-t">Peringkat Lengkap</h3>':''}${U.slice(3).map(row).join('')}${mi>=0&&mi<3?'<p class="mut" style="font-size:13px;margin:10px 0 0">Kamu ada di podium! 🎉</p>':''}`+opt};
  const comics=async()=>{
    let a=gTop;if(!a||a.length<1){try{const r=await SJ('lbc');a=gTop=r.c.map(x=>({s:x.s,t:x.t,i:x.i,y:x.y,n:x.n,c:''}));if(a.length)S('kmk:ctop',{t:Date.now(),a})}catch(_){const sv=L('kmk:ctop',null);a=sv&&sv.a||null}}
    if(!a||!a.length)a=localTop();
    return `<div class="rk-tabs" id="lbr">${RT.map((t,i)=>`<button data-rt="${t[0]}"${i?'':' class="sel"'}>${t[1]}</button>`).join('')}</div><div id="lbc">${rankHTML(a,'all','Belum ada data.')}</div>`};
  const chapters=async()=>{
    let r;try{r=await SJ('top')}catch(e){return e.st===503?msg('Ranking global belum aktif di server ini.'):msg('Gagal memuat ranking.')}
    return r.c.length?r.c.map((x,i)=>`<a class="rk-e" href="#/komik/${enc(x.s)}/${enc(x.g)}" data-k><span class="rk-n">#${i+1}</span>${rkImg({i:x.i,t:x.m})}<div class="rk-i"><h4>${E(x.m||x.s)}</h4><p>${E(x.t||x.g)}</p></div><span class="rk-v">${fmtV(x.n)} baca</span></a>`).join(''):msg('Belum ada data. Selesaikan chapter untuk memulai ranking.')};
  const popular=async()=>{
    let a=popLB;if(!a){const g=p=>p.then(x=>x).catch(()=>[]);
      const [A,B,C,D]=await Promise.all([g(J('/populer').then(items)),g(shJ('/popular',{page:1}).then(items)),g(mkJ('/home').then(mkItems)),g(kyJ('/home').then(d=>kyItems({trending:d.trending})))]);
      a=mix(A,B,C,D).slice(0,40).map(x=>({...x,y:x.y||TY[x.s]||''}));
      if(a.length){popLB=a;S('kmk:pop2',{t:Date.now(),a})}else{const sv=L('kmk:pop2',null)||L('kmk:pop',null);a=sv&&sv.a||[]}}
    return `<div class="rk-tabs" id="lbr">${RT.map((t,i)=>`<button data-rt="${t[0]}"${i?'':' class="sel"'}>${t[1]}</button>`).join('')}</div><div id="lbc">${rankHTML(a,'all','Data populer belum tersedia.')}</div>`};
  const draw=async t=>{lbTab=t;box.innerHTML=msg('Memuat…');const h=await(t==='u'?users():t==='c'?comics():t==='m'?chapters():popular());if(my!==tok)return;box.innerHTML=h;box.querySelectorAll('.cu').forEach(el=>{const n=+el.dataset.n||0,t0=performance.now(),D=1100;const f=t=>{const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e).toLocaleString();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
    if(t==='c'||t==='p'){const src=t==='c'?(gTop||localTop()):(popLB||(L('kmk:pop2',{}).a)||[]);const tb=$('#lbr',box);
      if(tb)tb.querySelectorAll('[data-rt]').forEach(b=>b.addEventListener('click',()=>{tb.querySelectorAll('[data-rt]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$('#lbc',box).innerHTML=rankHTML(src,b.dataset.rt,'Belum ada data.')}))}};
  root.querySelectorAll('[data-lt]').forEach(b=>b.addEventListener('click',()=>{root.querySelectorAll('[data-lt]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');draw(b.dataset.lt)}));
  root.addEventListener('click',function f(e){if(my!==tok){root.removeEventListener('click',f);return}const t=e.target.closest('[data-lbp]');if(!t)return;e.preventDefault();S('kmk:lbp',L('kmk:lbp',1)?0:1);pushNow().catch(()=>{});draw('u')});
  draw(lbTab);
}
async function genre(v){
  const my=++tok;
  if(/^shota/.test(v)){history.back();return}
  if(/^(ecchi|harem|smut|adult|mature|gore)$/.test(v)&&!ask18('Genre ini berisi konten dewasa (18+). Lanjut?')){history.back();return}
  root.innerHTML=bar(gname(v))+'<div class="vc">'+sec('','kg1').replace('<h2></h2>','')+'</div>';
  await pager($('#kg1',root),p=>Promise.all([J('/genre/'+v,{page:p}).then(items).catch(()=>[]),shJ('/list',{genre:v,page:p}).then(items).then(a=>a.filter(x=>!x.g||x.g.includes(v))).catch(()=>[]),mdJ('/genres/'+v,{page:p}).then(mdItems).catch(()=>[])]).then(([a,b,c])=>mix(a,b,c)));
}

/* ===== profil v15: gaya KonMik, ungu sahaja. Avatar & banner (galeri / URL, GIF boleh) disimpan di peranti: kmk:pf ===== */
const PFK='kmk:pf';
const pfGet=()=>{const o=L(PFK,{});return {a:typeof o.a==='string'?o.a:'',b:typeof o.b==='string'?o.b:''}};
const pfSave=o=>{try{localStorage.setItem(PFK,JSON.stringify(o));return true}catch(_){return false}};
const rdURL=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(new Error('Gagal membaca fail.'));r.readAsDataURL(f)});
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.referrerPolicy='no-referrer';i.onload=()=>ok(i);i.onerror=()=>no(new Error('Gambar tidak dapat dimuat.'));i.src=src});
/* galeri: GIF disimpan apa adanya (supaya tetap bergerak, ada had saiz); gambar lain dikecilkan & dipotong */
async function pfFile(f,kind){
  if(!f||!/^image\//.test(f.type))throw new Error('Pilih fail gambar.');
  if(f.type==='image/gif'){
    const mx=kind==='b'?1.5e6:5e5;
    if(f.size>mx)throw new Error('GIF terlalu besar untuk disimpan di peranti (maks '+(kind==='b'?'1.5':'0.5')+' MB). Guna URL untuk GIF yang besar.');
    return rdURL(f);
  }
  const im=await loadImg(await rdURL(f)),W=kind==='b'?1000:256,H=kind==='b'?420:256;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const x=c.getContext('2d'),sc=Math.max(W/im.width,H/im.height),w=im.width*sc,h=im.height*sc;
  x.drawImage(im,(W-w)/2,(H-h)/2,w,h);
  let o=c.toDataURL('image/webp',.82);if(!/^data:image\/webp/.test(o))o=c.toDataURL('image/jpeg',.82);
  return o;
}
const pfSince=()=>{let s=L('kmk:since','');
  if(!/^\d{4}-\d\d-\d\d$/.test(s)){const d=L('kmk:days',[]);s=d.length?d.slice().sort()[0]:dayKey(new Date());try{localStorage.setItem('kmk:since',JSON.stringify(s))}catch(_){}}
  return s};
const PI={fire:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-1.7.7-3 1.5-4 .3 1.2 1 1.9 1.7 2C10.2 7 11 4.5 12 2z"/></svg>',star:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h4L19.5 9.5a2.1 2.1 0 0 0-3-3L5 18z"/></svg>'};

function profile(openSheet){
  ++tok;root.scrollTop=0;
  const s=stats(),ix=rankIdx(s.ch),cur=RK[Math.max(ix,0)],nx=RK[ix+1],gotL=ACH.filter(a=>a[2](s)),got=gotL.length,pf=pfGet();
  const pct=ix<0?0:nx?Math.round((s.ch-cur[1])/(nx[1]-cur[1])*100):100;
  const nxt=nx?(nx[1]-s.ch).toLocaleString()+' chapter lagi untuk naik ke '+nx[0]:'Pangkat tertinggi tercapai!';
  const nm=AU?AU.n:'Tetamu',since=pfSince(),sd=new Date(since+'T00:00:00'),dd=Math.max(0,Math.floor((Date.now()-sd)/864e5));
  const age=dd>=30?Math.floor(dd/30)+' bln '+(dd%30)+' hr':dd+' hari';
  const joined=sd.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
  const avatar=pf.a?`<img src="${E(pf.a)}" alt="" referrerpolicy="no-referrer">`:`<div>${E(nm.charAt(0).toUpperCase())}</div>`;
  const banner=pf.b?`<img src="${E(pf.b)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:'';
  const dv=!!(AU&&AU.v),top5=gotL.slice(0,5);
  root.innerHTML=hdr('p')+`<div class="vc"><div class="np">
    <section class="np-hero"${pf.b?` style="background-image:linear-gradient(180deg,rgba(8,10,65,.15),rgba(8,10,55,.6),#0b0d42),url('${E(pf.b)}')"`:''}>
      <div class="np-cover"><span class="np-ch">${PI.fire}${s.st} Hari</span><span class="np-ch">${PI.star}${s.xp.toLocaleString()} XP</span></div>
      <div class="np-main">
        <div class="np-aw"><div class="np-av${dv?' dev':''}">${avatar}</div>${dv?'<span class="np-cr">👑</span>':''}<button class="np-cam" data-pfo aria-label="Ubah avatar">📷</button></div>
        <div class="np-inf"><h1>${E(nm)}${dv?'<span class="np-vf">✓</span>':''}</h1><p class="np-un">${AU?'@'+E(nm.toLowerCase().replace(/\s+/g,'')):'Belum masuk · progres tersimpan di peranti ini'}</p><span class="np-lv">⭐ Lv.${s.lv}</span>${dv?'<span class="np-lv dv">Developer</span>':''}</div>
      </div>
      <p class="np-bio">${ix<0?'Belum berpangkat':E(cur[0])} · Streak terbaik ${L('kmk:bs',0)} hari</p>
      <div class="np-bd">${top5.length?top5.map(a=>`<div><i>${a[0]}</i><p>${E(a[1])}</p></div>`).join(''):'<p class="mut" style="grid-column:1/-1;font-size:12px;margin:0">Baca chapter pertamamu untuk membuka lencana.</p>'}</div>
      ${AU?'':'<a class="np-in" href="#/komik/@akun" data-k>Masuk / Daftar</a>'}
    </section>
    <section class="np-st"><div><i>📖</i><b>${s.cm.toLocaleString()}</b><small>Komik Dibaca</small></div><div><i>📚</i><b>${s.ch.toLocaleString()}</b><small>Chapter Dibaca</small></div><div><i>🔥</i><b>${s.st}</b><small>Hari Streak</small></div><div><i>🗓️</i><b>${s.d}</b><small>Hari Aktif</small></div></section>
    <section class="np-pn"><div class="np-pt"><h3>${ix<0?'Belum berpangkat':E(cur[0])}</h3><span>${nx?pct+'% → '+E(nx[0]):'Maks'}</span></div><div class="pbar"><i style="width:${pct}%"></i></div><p class="mut" style="font-size:12px;margin:0;text-align:center">${E(nxt)}</p><div class="pf-in"><div><small>Bergabung</small><b>${E(joined)}</b></div><div><small>Umur Akun</small><b>${E(age)}</b></div></div></section>
    <section class="np-pn"><div class="np-pt"><h3>▶ Avatar &amp; Banner (GIF / URL)</h3><button data-pfo>✎ Kelola</button></div><p class="mut" style="font-size:12px;margin:0">Pasang avatar dan banner dari galeri atau URL. Banner GIF disokong.</p></section>
    <section class="np-pn"><div class="np-pt"><h3>🏅 Lencana Saya</h3><span>${got}/${ACH.length}</span></div><div class="np-ag">${ACH.map(a=>{const on=a[2](s);return `<div class="${on?'':'off'}"><i>${a[0]}</i><p>${E(a[1])}</p></div>`}).join('')}</div></section>
    </div>
    <div class="act" style="margin-top:0;margin-bottom:14px"><a class="lkb" href="#/komik/@akun" data-k>Akun</a><a class="lkb" href="#/komik/@misi" data-k>Misi</a><a class="lkb" href="#/komik/@notif" data-k>Notifikasi</a><a class="lkb" href="#/komik/@kalender" data-k>Kalender</a><a class="lkb" href="#/komik/@wrapped" data-k>Wrapped</a><a class="lkb" href="#/komik/@pustaka" data-k>Perpustakaan</a><a class="lkb" href="#/komik/@leaderboard" data-k>Leaderboard</a></div>
    <div class="ks"><h2>Semua Pangkat</h2>${RK.map((r,i)=>{const on=i===ix,un=i<=ix;return `<div class="pr-e${on?' cur':''}${un?'':' lock'}"><span class="pr-m">${i+1}</span><div class="pr-i"><h3>${E(r[0])}</h3><p>${r[1].toLocaleString()} – ${r[2]?r[2].toLocaleString():'∞'} chapter</p></div><span class="pr-b">${on?'SEKARANG':un?'TERBUKA':'TERKUNCI'}</span></div>`}).join('')}</div>
    <p class="mut" style="font-size:12px;text-align:center;margin-top:24px;line-height:1.6">Pangkat dihitung dari jumlah chapter unik yang selesai dibaca (≥96%). XP = 10 per chapter + bonus misi, 100 XP per level. Avatar & banner tersimpan di peranti ini.</p></div>${foot}${bnav('p')}`;

  /* ---- Kelola Profil: avatar & banner ---- */
  const sheet=()=>{
    const p=pfGet(),pv=(k)=>p[k]?`<img src="${E(p[k])}" alt="" referrerpolicy="no-referrer">`:'<span>Belum ada</span>';
    root.insertAdjacentHTML('beforeend',`<div class="pfm" data-pfm><div class="pfs">
      <h3>Kelola Profil</h3><p class="mut" style="margin:0;font-size:12px">Pasang avatar & banner dari galeri atau URL. Banner GIF disokong.</p>
      <h4>Avatar</h4><div class="pf-pv av">${pv('a')}</div>
      <div class="row"><button class="pf-btn" data-pfg="a">Pilih dari galeri</button><button class="pf-btn" data-pfd="a">Buang</button></div>
      <div class="row" style="margin-top:8px"><input type="url" data-pfi="a" placeholder="https://…/avatar.png" inputmode="url" autocapitalize="off" autocomplete="off"><button class="pf-btn" data-pfu="a">Pasang</button></div>
      <h4>Banner (boleh GIF)</h4><div class="pf-pv bn">${pv('b')}</div>
      <div class="row"><button class="pf-btn" data-pfg="b">Pilih dari galeri</button><button class="pf-btn" data-pfd="b">Buang</button></div>
      <div class="row" style="margin-top:8px"><input type="url" data-pfi="b" placeholder="https://…/banner.gif" inputmode="url" autocapitalize="off" autocomplete="off"><button class="pf-btn" data-pfu="b">Pasang</button></div>
      <div class="pf-msg" data-pfmsg></div>
      <input type="file" accept="image/*" data-pff hidden>
      <div class="row" style="margin-top:14px"><button class="pf-btn" data-pfx style="flex:1;justify-content:center">Selesai</button></div>
    </div></div>`);
    const m=$('[data-pfm]',root),msg=(t,er)=>{const e=$('[data-pfmsg]',m);e.textContent=t;e.className='pf-msg'+(er?' er':'')},fi=$('[data-pff]',m);
    let tgt='a';
    const apply=(k,v)=>{const o=pfGet();o[k]=v;if(!pfSave(o)){msg('Ruang simpanan peranti penuh. Cuba gambar yang lebih kecil atau guna URL.',1);return false}return true};
    const done=()=>{m.remove();profile(true)};
    m.addEventListener('click',async e=>{
      if(e.target===m||e.target.closest('[data-pfx]')){m.remove();return}
      const g=e.target.closest('[data-pfg]');if(g){tgt=g.dataset.pfg;fi.value='';fi.click();return}
      const d=e.target.closest('[data-pfd]');if(d){if(apply(d.dataset.pfd,''))done();return}
      const u=e.target.closest('[data-pfu]');if(u){
        const k=u.dataset.pfu,v=($('[data-pfi="'+k+'"]',m).value||'').trim();
        if(!/^https?:\/\/[^\s"'<>]{4,1000}$/i.test(v)){msg('Masukkan URL yang bermula dengan http:// atau https://',1);return}
        msg('Memeriksa gambar…');
        try{await loadImg(v)}catch(_){msg('URL ini tidak dapat dimuat sebagai gambar. Pastikan pautan terus ke fail gambar/GIF.',1);return}
        if(apply(k,v))done();
      }
    });
    fi.addEventListener('change',async()=>{
      const f=fi.files&&fi.files[0];if(!f)return;msg('Memproses gambar…');
      try{const v=await pfFile(f,tgt);if(apply(tgt,v))done()}catch(er){msg(er.message||'Gagal memproses gambar.',1)}
    });
  };
  root.querySelectorAll('[data-pfo]').forEach(ob=>ob.addEventListener('click',sheet));
  if(openSheet===true)sheet();
}

async function detail(slug){
  const my=++tok;root.innerHTML=bar('Komik')+msg('Memuat…');
  try{
    const d=await Jc(slug);if(my!==tok)return;await dlWait();if(my!==tok)return;
    const m=d.metadata||{};tySet(slug,kind(m.type));stSet(slug,m.status);const stv=stNorm(m.status);const ch=d.chapters||[],age=String(m.age_rating||'');
    if(/(^|\D)(17|18|21)/.test(age)&&!ask18('Komik ini berating '+age+'. Lanjut?')){history.back();return}
    const rd=new Set(L('kmk:r:'+slug,[])),first=ch[ch.length-1],last=ch[0];
    const href=c=>'#/komik/'+enc(slug)+'/'+enc(c.slug);
    cvSet(slug,d.title,cov(d.image));if(PG[slug]){PG[slug].t=d.title||PG[slug].t;if(d.image)PG[slug].v=cov(d.image)||PG[slug].v;pgSave()}
    curBM={s:slug,t:d.title||slug,i:cov(d.image),y:kind(m.type),l:last&&last.slug,lc:last&&last.chapter};if(BM[slug]&&last){BM[slug].l=last.slug;BM[slug].lc=last.chapter;S('kmk:bm',BM)}
    DLCTX={slug,title:d.title||slug,cover:cov(d.image),list:ch.slice().reverse().map(c=>({seg:c.slug,name:c.chapter}))};
    const gm=L('kmk:g:'+slug,{}),pe=PG[slug],doneN=ch.filter(c=>rd.has(c.slug)).length;
    const prog=ch.length&&(doneN||pe)?`<div class="kpr"><i style="width:${Math.round(doneN/ch.length*100)}%"></i></div><p class="kps">Dibaca ${doneN} / ${ch.length} chapter</p>`:'';
    let cbtn='';
    if(pe){const ix=ch.findIndex(c=>c.slug===pe.c);
      if(pe.p<96&&ix>=0)cbtn=`<a class="kcn" href="${href(ch[ix])}" data-k><span>Lanjutkan · ${E(ch[ix].chapter)}</span><small>${pe.p}%</small></a>`;
      else if(pe.p>=96&&ix>0)cbtn=`<a class="kcn" href="${href(ch[ix-1])}" data-k><span>Lanjut · ${E(ch[ix-1].chapter)}</span><small>berikutnya</small></a>`}
    root.innerHTML=bar(d.title)+`<div class="kd"><div class="kh">${cov(d.image)||cvr(slug,'')?`<img class="kcv" decoding="async" referrerpolicy="no-referrer" src="${E(cov(d.image)||cvr(slug,''))}" alt="${E(d.title)}">`:ph(d.title)}<div><h2>${E(d.title)}</h2>${d.title_indonesian?`<p>${E(d.title_indonesian)}</p>`:''}${kind(m.type)||stv?`<p>${kind(m.type)?`<span class="kco ${kind(m.type).toLowerCase()}">${kind(m.type)} · ${CT[kind(m.type)][1]}</span>`:''}${stv?` <span class="kst in ${stv.toLowerCase()}">${stv==='Ongoing'?'● ':'✓ '}${stv}</span>`:''}</p>`:''}<p>${[kind(m.type)?'':m.type,m.status,m.author].filter(Boolean).map(E).join(' · ')}</p>${m.age_rating?`<p>Rating ${E(m.age_rating)}</p>`:''}</div></div>${prog}<div class="kt">${(d.genres||[]).map(g=>`<span>${E(g.name)}</span>`).join('')}</div><div class="ky">${E(d.synopsis)}</div><div class="act">${bmBtn(slug)}${lkBtn('m:'+slug)}</div>${cbtn}${ch.length?`<div class="kn"><a href="${href(first)}" data-k>Mulai baca</a><a class="g" href="${href(last)}" data-k>${E(last.chapter)}</a></div>`:''}<h2>Daftar Chapter (${ch.length})</h2>${ch.length?(DLOK(slug)?`<div class="act"><button class="lkb on" data-dlall="${E(slug)}">Unduh semua</button><a class="lkb" href="#/komik/@unduhan" data-k>Unduhan saya</a></div>`:(dlCfg?'<p class="mut" style="font-size:12px;margin:0 0 10px">Unduhan offline tidak tersedia untuk komik ini.</p>':'')):''}<input class="kq" id="kf" placeholder="Cari nomor chapter…" style="width:100%;margin-bottom:6px"><div class="kl" id="kl"></div>${cmBox('m:'+slug)}</div>`;bindSoc(root);
    const draw=(f,all)=>{
      const a=f?ch.filter(c=>c.chapter.toLowerCase().includes(f)):ch,v=all||f?a:a.slice(0,60);
      $('#kl',root).innerHTML=v.map(c=>{const g=gm[c.slug],fin=rd.has(c.slug),pp=!fin&&g&&g[0]>0&&g[0]<96?g[0]:0;return `<a class="${fin?'rd':pp?'pp':''}"${pp?` style="--p:${pp}%"`:''} href="${href(c)}" data-k><span>${E(c.chapter)}</span><small>${fin?'<b class="kdn">✓</b>':''}${pp?`<b class="kpt">${pp}%</b>`:''}${E(c.date)}${dlBtn(slug,c.slug)}</small></a>`}).join('')+(!all&&!f&&a.length>60?`<a href="#" data-all>Tampilkan semua (${a.length})</a>`:'')||msg('Chapter tidak ditemukan.');
    };
    draw('');
    $('#kf',root).addEventListener('input',e=>draw(e.target.value.trim().toLowerCase()));
    $('#kl',root).addEventListener('click',e=>{if(e.target.closest('[data-all]')){e.preventDefault();e.stopPropagation();draw('',1)}});
  }catch(e){console.error('detail',slug,e);if(my===tok){const w=String((e&&e.message)||''),why=w==='diblokir'?'Konten ini tidak tersedia.':w==='kosong'?'Sumber tidak memberi data untuk komik ini.':(e&&e.name==='AbortError')?'Server terlalu lambat membalas.':/^(4|5)\d\d$/.test(w)?'Sumber membalas ralat '+w+'.':navigator.onLine===false?'Tidak ada koneksi internet.':'Terjadi kesalahan saat menampilkan data.';
    root.innerHTML=bar('Komik')+msg('Gagal memuat komik. '+why)+(w==='diblokir'?'':'<a class="km2" href="#" data-rd>Coba lagi</a>');const rb=$('[data-rd]',root);if(rb)rb.addEventListener('click',ev=>{ev.preventDefault();detail(slug)})}}
}

/* v67: jejak kemajuan baca (peratus ikut gambar yang sudah dilepasi) */
let cur=null;
const measure=()=>{const c=cur;if(!c||!c.ready||!c.imgs.length)return;
  const line=innerHeight*.7,n=c.imgs.length;let idx=0,fr=0;
  for(let i=0;i<n;i++){const r=c.imgs[i].getBoundingClientRect();if(r.top<line){idx=i;fr=Math.max(0,Math.min(1,(line-r.top)/(r.height||1)))}else break}
  const sc=root.scrollTop,end=sc>50&&sc+root.clientHeight>=root.scrollHeight-80;
  c.pos=idx+fr;c.pct=end?100:Math.min(99,Math.round(c.pos/n*100));
  if(c.bar)c.bar.style.width=c.pct+'%'};
const persist=()=>{const c=cur;if(!c||!c.ready||(c.pos<=0.02&&!c.pct))return;
  const g=L('kmk:g:'+c.slug,{});g[c.seg]=[c.pct,+c.pos.toFixed(2)];const k=Object.keys(g);if(k.length>400)delete g[k[0]];S('kmk:g:'+c.slug,g);
  PG[c.slug]={c:c.seg,n:c.title,t:c.mt||(CV[c.slug]||{}).t||'',v:c.cov,p:c.pct,i:+c.pos.toFixed(2),x:c.next,d:Date.now()};pgSave();
  if(c.pct>=96&&!c.done){c.done=true;const first=!L('kmk:r:'+c.slug,[]).includes(c.seg);markRead(c.slug,c.seg);if(first)SJ('read',{},{s:c.slug,g:c.seg,t:c.title,m:c.mt,i:c.cov,y:TY[c.slug]||''}).catch(()=>{});milestone()}};
const flush=()=>{if(cur&&cur.ready){measure();persist()}};
let sT=0,sR=0;
root.addEventListener('scroll',()=>{if(!cur||sR)return;sR=requestAnimationFrame(()=>{sR=0;measure();clearTimeout(sT);sT=setTimeout(persist,500)})},{passive:true});
['touchstart','wheel','mousedown'].forEach(ev=>root.addEventListener(ev,()=>{if(cur)cur.moved=true},{passive:true}));
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
async function reader(slug,seg){
  const my=++tok;root.innerHTML=bar('Memuat…');
  try{
    await dlWait();dlRev();const loc=await dlLocal(seg);const d=loc?loc.d:await Jch(seg,slug);if(my!==tok)return;
    const nv=d.navigation||{},px2=d.imagesproxy||[];
    const ims=loc?loc.urls.map(u=>({u,p:''})):(d.images||[]).map((u,i)=>({u,p:px2[i]||''})).filter(x=>!/promosi/i.test(x.u));
    const lk=(s,c,t)=>s?`<a class="${c}" href="#/komik/${enc(slug)}/${enc(s)}" data-k>${t}</a>`:'';
    const nav=`<div class="kn">${lk(nv.previousChapter,'g','‹ Sebelumnya')}<a class="g" href="#/komik/${enc(slug)}" data-k>Daftar</a>${lk(nv.nextChapter,'','Berikutnya ›')}</div>`;
    const sv=L('kmk:g:'+slug,{})[seg],t0=sv&&sv[0]>0&&sv[0]<96?+sv[1]||0:0;
    const ct0=String(d.chapter_title||'').trim(),cm=ct0.match(/chapter\s*[\d.]+/i)||ct0.match(/^[\d.]+/),chl=cm?(/^[\d.]+$/.test(cm[0])?'Chapter '+cm[0]:cm[0].replace(/chapter\s*/i,'Chapter ')):ct0.slice(0,22);
    root.innerHTML=`<div class="kb"><button data-kb aria-label="Kembali">‹</button><h1>${E(d.manga_title||'')}</h1>${chl?`<span class="kch">${E(chl)}</span>`:''}<div class="kpb"><i></i></div></div>`+`<div class="ki">${ims.map((x,i)=>`<img loading="${i<3||i<=Math.floor(t0)+1?'eager':'lazy'}" referrerpolicy="no-referrer" src="${E(x.u)}" data-o="${E(x.u)}" data-p="${E(x.p)}" alt="">`).join('')}</div><div class="kd">${nav}<div class="act">${lkBtn('c:'+seg)}</div>${cmBox('c:'+seg)}</div>`;
    (root.classList.contains('emb')?scrollTo(0,0):root.scrollTop=0);
    const me=cur={slug,seg,imgs:[...root.querySelectorAll('.ki img')],title:d.chapter_title||'',mt:d.manga_title||'',cov:(CV[slug]||{}).i||'',next:nv.nextChapter||'',bar:$('.kpb i',root),ready:false,moved:false,done:false,pos:t0,pct:sv&&t0?sv[0]:0};
    if(t0>0.02){
      const al=()=>{if(cur!==me||me.moved)return;const k=Math.floor(t0),im=me.imgs[k];if(!im)return;const r=im.getBoundingClientRect();root.scrollTop+=r.top+(t0-k)*r.height-innerHeight*.7};
      al();me.imgs.slice(0,Math.floor(t0)+1).forEach(im=>im.addEventListener('load',al));
      root.insertAdjacentHTML('beforeend',`<div class="ktoast"><span>Dilanjutkan dari ${me.pct}%</span><a href="#" data-top>Dari awal</a></div>`);
      setTimeout(()=>{const t=$('.ktoast',root);if(t)t.remove()},5000);
    }
    bindSoc(root);if(me.bar)me.bar.style.width=me.pct+'%';
    setTimeout(()=>{if(cur===me)me.ready=true},500);
  }catch(_){if(my===tok)root.innerHTML=bar('Komik')+msg('Gagal memuat chapter. Coba lagi nanti.')}
}

// gambar: asal -> proksi API -> /api/img
root.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;
  if(i.classList.contains('kcv')){const o=i.dataset.o||(i.dataset.o=i.getAttribute('src')),st=+i.dataset.t||0;i.dataset.t=st+1;
    const chain=[IM(o),WS(o)];if(chain[st]){i.src=chain[st]}else i.outerHTML=ph(i.alt);return}
  if(!i.dataset.o)return;const st=+i.dataset.s||0;i.dataset.s=st+1;const f=[i.dataset.p,IM(i.dataset.o),WS(i.dataset.o),IM(i.dataset.o)+'&r='+Date.now()].filter(Boolean);if(f[st])i.src=f[st]},true);
root.addEventListener('load',e=>{if(e.target.tagName==='IMG')e.target.classList.add('ok')},true);

function show(){
  flush();cur=null;
  if(!/^#\/komik(\/|$)/.test(location.hash))history.replaceState(null,'','#/komik');
  const h=location.hash;
  root.classList.add('on');
  const [,,a,b]=h.split('/').map(x=>{try{return decodeURIComponent(x)}catch(_){return x}});
  chk();if(AU&&Date.now()-pT>6e5){pT=Date.now();pull().catch(()=>{})}
  Promise.resolve(a==='@profil'?profile():a==='@pustaka'?library():a==='@notif'?notif():a==='@misi'?missions():a==='@kalender'?(calM=null,calendar()):a==='@wrapped'?wrapped(b):a==='@leaderboard'?leaderboard():a==='@akun'?account():a==='@about'?doc('Tentang VEYOMI',ABOUT):a==='@terms'?doc('Syarat & Ketentuan',TERMS):a==='genre'&&b?genre(b):a?(b?reader(a,b):detail(a)):home()).then(()=>{const sp=document.getElementById('spl');if(sp){sp.classList.add('out');setTimeout(()=>sp.remove(),400)}if(pos[h]!=null){if(cur)cur.moved=true;root.scrollTop=pos[h]}});
}
const go=h=>{if(h===location.hash){show();return}pos[location.hash]=root.scrollTop;history.pushState({k:1},'',h);show()};
root.addEventListener('click',e=>{if(act(e)||act2(e))return;
  const dx=e.target.closest('[data-x]');if(dx){e.preventDefault();e.stopPropagation();delete PG[dx.dataset.x];pgSave();const row=dx.closest('#kcn');dx.closest('.kc').remove();if(row&&!row.querySelector('.kc,.kk-cont'))row.remove();return}
  const tp=e.target.closest('[data-top]');if(tp){e.preventDefault();if(cur){cur.moved=true;cur.pos=0;cur.pct=0;if(cur.bar)cur.bar.style.width='0%'}root.scrollTop=0;const t=tp.closest('.ktoast');if(t)t.remove();return}
  const sc=e.target.closest('[data-sc]');if(sc){e.preventDefault();const id=sc.dataset.sc,el=$('#'+id,root);
    if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
    else{delete pos['#/komik'];go('#/komik');setTimeout(()=>{const x=$('#'+id,root);if(x)x.scrollIntoView({block:'start'})},80)}
    return}
  const a=e.target.closest('a[data-k]');if(a){e.preventDefault();go(a.getAttribute('href'));return}
  if(e.target.closest('[data-kb]')){if(history.state&&history.state.k)history.back();else location.hash='#/komik'}
});
addEventListener('hashchange',show);
show();
})();
