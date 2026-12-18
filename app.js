{
// [name, supplier, rule]  rule: u unit, min, step, def (default qty), note, always, opts
const dayKeyOf=t=>{const d=new Date(t-4*3600e3);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let DAY=dayKeyOf(Date.now());
const dayDate=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12)};
const WEEKEND=[0,6].includes(dayDate(DAY).getDay());
const CATS=[
["Priority",[["Halal Ribeye Steak","COSTCO",{step:10,min:10,note:"Ordered 10 at a time"}],["Halal Chicken","MANNINGHAM POULTRY",{u:"kg",step:10,min:10,note:"Ordered in 10kg steps"}],["Sando Bread","LEEDS",{step:10,min:10,note:"Ordered in 10s"}],["LPG Tanks",""],["Oil Drums","",{opts:["ok","full"]}]],true],
["Dairy & oils",[["Whirl Butter","ADAMS",{min:3,note:"Minimum 3 at a time"}],["Double Cream","ADAMS",{u:"cases",min:2,note:"12 in a case · at least 2 cases per shift"}],["Beef Dripping","AMC",{def:5,note:"5 at a time, every week"}],["Ghee","ADAMS"],["Cheese","ADAMS",{min:2,note:"Minimum 2 at a time"}],["Extra Virgin Olive Oil","BOOKERS",{min:3,note:"Minimum 3 at a time"}],["Pomace Oil","ADAMS",{min:3,note:"Minimum 3 at a time"}],["Rapeseed Oil","ADAMS"]]],
["Frozen & produce",[["Frozen or Fresh Parsley","TESCO",{u:"packets",min:16,note:"Minimum 16 packets (1.6kg) a day"}],["Frozen Garlic","TESCO",{always:1,note:"Always needed"}],["Frozen Red Chilli","TESCO"],["Red Onion","TESCO"],["Frozen Red Onion","TESCO",{min:8,note:"Minimum 8 a day"}],["Frozen Mushrooms","TESCO",{min:8,note:"Minimum 8 a day"}],["Frozen Peppers (Mixed)","ADAMS"],["McCain SureCrisp 3/8mm","ADAMS",{min:WEEKEND?14:10,note:"Minimum 10 a day weekdays · 14 weekends"}],["Aviko Frozen Mashed Potatoes","ADAMS",{min:2,note:"Minimum 2 a day"}],["Tenderstem Broccoli","TESCO",{min:WEEKEND?30:25,note:"25 per shift weekdays · 30 weekends"}]]],
["Dry goods & seasoning",[["Dried Oregano","ADAMS"],["Ground Cumin","ADAMS"],["Paprika","ADAMS"],["MSG","ADAMS"],["Black Pepper","ADAMS"],["Brown Sugar","TESCO"],["Pink Salt","AL HALAL"],["Cape Herb Texan Steakhouse Rub (760g)","AMAZON"],["Dried Parsley (garnish)","ADAMS"],["Chip Spice","ADAMS"],["Penne Pasta","BOOKERS",{min:3,note:"Minimum 3 at a time"}],["Mayo","ADAMS"],["Pasta Sauce","WIGTONS LEEDS"],["Honey Chilli Sauce","BOOKERS"],["Cream of Mushroom (Campbell's)","TESCO"],["Chipotle Mayo Sauce","BOOKERS"],["Truffle Seasoning","BOOKERS"],["Knorr Beef Stock Halal Cubes","TESCO"],["Crispy Onions","ADAMS"],["Garlic Paste","ADAMS"],["Thyme","BOOKERS"],["Rosemary","BOOKERS"],["Garlic Granules","BOOKERS"]]],
["Packaging",[["9x9 Food Boxes","GOURAV",{min:2,note:"Minimum 2 at a time"}],["9x6 Food Boxes","GOURAV",{min:2,note:"Minimum 2 at a time"}],["Foil","GOURAV"],["Greaseproof Paper","ADAMS"],["Blue Roll","ADAMS"],["Black Bin Bags","ADAMS"],["2-ply Black Tissue","ADAMS"],["Wipes","DADIBHAIS"],["Sauce Tubs","ADAMS"],["Plastic Forks","ADAMS"],["Food Bags","GOURAV",{min:2,note:"Minimum 2 at a time"}],["Gloves","ADAMS"],["Till Roll","ADAMS"]]],
["Drinks",[["Still Water","ADAMS"],["ICE Tropical","ADAMS"],["ICE Strawberry","ADAMS"],["ICE Cola","ADAMS"],["ICE Orange","ADAMS"],["ICE Irn Bru","ADAMS"],["ICE Cola X","ADAMS"],["ICE Mango","ADAMS"],["ICE Mojito","ADAMS"],["ICE Mojito Pink","UNITED OR ADAMS"],["ICE Guava","ADAMS"],["ICE Lemon","ADAMS"],["ICE Electric","ADAMS"]]],
["Cleaning",[["Bleach","ADAMS"],["Sanitiser","DADIBHAIS"],["Degreaser","DADIBHAIS"],["Fairy Liquid","ADAMS"],["Sponges","ADAMS"],["Wire Pads","ADAMS"],["Cloths","ADAMS"],["Floor Gel","DADIBHAIS"],["Blow Torch","DADIBHAIS"]]]
];
const SUP={"ADAMS":"Adams","BOOKERS":"Bookers","TESCO":"Tesco","COSTCO":"Costco","MANNINGHAM POULTRY":"Manningham Poultry","AMC":"AMC","AL HALAL":"Al Halal","AMAZON":"Amazon","WIGTONS LEEDS":"Wigtons Leeds","LEEDS":"Leeds","GOURAV":"Gourav","DADIBHAIS":"Dadibhais","ICS OR AMC":"ICS or AMC","UNITED OR ADAMS":"United or Adams","":"No supplier set"};
const UNITS={"Halal Ribeye Steak":"packs","Sando Bread":"loaves","LPG Tanks":"tanks","Whirl Butter":"cases","Beef Dripping":"packs","Ghee":"tubs","Cheese":"bags","Extra Virgin Olive Oil":"bottles","Pomace Oil":"bottles","Rapeseed Oil":"bottles","Frozen Garlic":"bags","Frozen Red Chilli":"bags","Red Onion":"bags","Frozen Red Onion":"bags","Frozen Mushrooms":"bags","Frozen Peppers (Mixed)":"cases","McCain SureCrisp 3/8mm":"cases","Aviko Frozen Mashed Potatoes":"bags","Tenderstem Broccoli":"packs","Dried Oregano":"tubs","Ground Cumin":"tubs","Paprika":"tubs","MSG":"tubs","Black Pepper":"tubs","Brown Sugar":"bags","Pink Salt":"bags","Cape Herb Texan Steakhouse Rub (760g)":"bottles","Dried Parsley (garnish)":"tubs","Chip Spice":"tubs","Penne Pasta":"bags","Mayo":"tubs","Pasta Sauce":"tubs","Honey Chilli Sauce":"bottles","Cream of Mushroom (Campbell's)":"tins","Chipotle Mayo Sauce":"tubs","Truffle Seasoning":"tubs","Knorr Beef Stock Halal Cubes":"boxes","Crispy Onions":"bags","Garlic Paste":"tubs","Thyme":"tubs","Rosemary":"tubs","Garlic Granules":"tubs","9x9 Food Boxes":"cases","9x6 Food Boxes":"cases","Foil":"rolls","Greaseproof Paper":"rolls","Blue Roll":"packs","Black Bin Bags":"rolls","2-ply Black Tissue":"packs","Wipes":"packs","Sauce Tubs":"packs","Plastic Forks":"boxes","Food Bags":"packs","Gloves":"boxes","Till Roll":"boxes","Bleach":"bottles","Sanitiser":"bottles","Degreaser":"bottles","Fairy Liquid":"bottles","Sponges":"packs","Wire Pads":"packs","Cloths":"packs","Floor Gel":"bottles","Blow Torch":"gas cans"};
const ITEMS=[];CATS.forEach(([c,list,pri])=>list.forEach(([n,s,r])=>ITEMS.push({id:n.toLowerCase().replace(/[^a-z0-9]+/g,'-'),n,s,r:Object.assign({u:UNITS[n]||(c==='Drinks'?'cases':'packs')},r||{}),c,pri:!!pri})));
const BY=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const KEY='brazen-stock-v3',HKEY='brazen-history-v3';
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let st={marks:{},who:'',eos1:false,eos2:false,notes:'',tillCD:'',tillBZ:'',day:DAY},filter='all',q='',dbp=null;
const dayLabel=(o={weekday:'long',day:'numeric',month:'long'})=>dayDate(DAY).toLocaleDateString('en-GB',o);
const supName=it=>SUP[it.s]??it.s;
const minQ=it=>it.r.min||1, stepQ=it=>it.r.step||1, defQ=it=>it.r.def||it.r.min||it.r.step||1;
const grpUrl=v=>{const m=String(v||'').trim().match(/^https:\/\/chat\.whatsapp\.com\/([A-Za-z0-9]+)/);return m?'https://chat.whatsapp.com/'+m[1]:''};
const LBL={ok:'OK',low:'Low',out:'Out',full:'Full'};
const need=s=>s==='low'||s==='out'||s==='full';
const unitTxt=it=>it.r.u||'packs';
const one=u=>({loaves:'loaf',boxes:'box','gas cans':'gas can'}[u]||u.replace(/s$/,''));
const money=v=>{const t=String(v||'').replace(/[£,\s]/g,'');return /^\d+(\.\d{1,2})?$/.test(t)?Number(t).toFixed(2):''};
const tillOk=()=>!!(money(st.tillCD)&&money(st.tillBZ));
const fmtQ=(it,q)=>it.r.u==='kg'?q+'kg':q+' '+(Number(q)===1?one(it.r.u):it.r.u);

function save(){st.day=DAY;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function load(){
  let r=null;
  try{r=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(r&&r.marks){if(r.day===DAY)st=Object.assign(st,r);else st.who=r.who||''}
}
const sOf=id=>(st.marks[id]||{}).s||'';

function qtyHtml(it){const m=st.marks[it.id]||{};return `<div class="qty" id="qw-${it.id}">Order <button data-id="${it.id}" data-d="-1" aria-label="Less">−</button><input id="q-${it.id}" data-id="${it.id}" inputmode="numeric" value="${esc(m.q??defQ(it))}" aria-label="Quantity to order of ${esc(it.n)}"><button data-id="${it.id}" data-d="1" aria-label="More">+</button> ${esc(unitTxt(it))}</div>`}
function row(it,k){
  const s=sOf(it.id);
  const rule=it.r.note?`<br><span class="rule${it.r.always?' always':''}">${esc(it.r.note)}</span>`:'';
  const b=x=>`<button data-id="${it.id}" data-s="${x}" aria-pressed="${s===x}">${LBL[x]}</button>`;
  const sup=it.pri&&it.s?esc(supName(it)):'';
  return `<div class="item ${s}" id="r-${it.id}" style="animation-delay:${Math.min(k,12)*25}ms"><div><h3>${esc(it.n)}</h3>${sup||rule?`<div class="meta">${sup}${sup?rule:rule.replace('<br>','')}</div>`:''}</div><div class="seg" role="group" aria-label="${esc(it.n)} status">${(it.r.opts||['ok','low','out']).map(b).join('')}</div>${(s==='low'||s==='out')?qtyHtml(it):''}</div>`;
}
function visible(it){
  const s=sOf(it.id);
  if(filter==='todo'&&s)return false;
  if(filter==='order'&&!need(s))return false;
  if(q&&!(it.n+' '+supName(it)+' '+it.c).toLowerCase().includes(q))return false;
  return true;
}
function render(){
  let k=0;
  const html=CATS.map(([c,,pri])=>{
    const its=ITEMS.filter(i=>i.c===c),vis=its.filter(visible);
    if(!vis.length)return '';
    let body;
    if(pri)body=vis.map(i=>row(i,k++)).join('');
    else{const g={};vis.forEach(i=>{const s=supName(i);(g[s]=g[s]||[]).push(i)});
      body=Object.keys(g).sort((a,b)=>a==='No supplier set'?1:b==='No supplier set'?-1:(g[b].length-g[a].length)||a.localeCompare(b)).map(s=>`<div class="subsup">${esc(s)}</div>`+g[s].map(i=>row(i,k++)).join('')).join('');}
    return `<section class="cat${pri?' pri':''}"><div class="cathd"><h2 class="tab">${esc(c)}</h2><small data-cat="${esc(c)}"></small></div>${body}</section>`;
  }).join('');
  $('list').innerHTML=html||'<p class="empty">Nothing here. Try another search or filter.</p>';
  summary(false);
}
function bump(el){if(calm||!el)return;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
function summary(anim=true){
  const done=ITEMS.filter(i=>sOf(i.id)).length,low=ITEMS.filter(i=>sOf(i.id)==='low').length,out=ITEMS.filter(i=>sOf(i.id)==='out'||sOf(i.id)==='full').length;
  [['sDone',done],['sLow',low],['sOut',out]].forEach(([id,v])=>{const el=$(id);if(el.textContent!==String(v)){el.textContent=v;if(anim)bump(el)}});
  $('sDoneL').textContent='of '+ITEMS.length;
  $('prog').style.width=(done/ITEMS.length*100)+'%';
  const fl=ITEMS.filter(i=>sOf(i.id)==='full').length;
  $('dockTxt').innerHTML=(low+out)?[out-fl?`<em>${out-fl} out</em>`:'',low?`<i>${low} low</i>`:'',fl?`<em>${fl} full</em>`:''].filter(Boolean).join(' · '):(done?'All good so far':'Start ticking items');
  document.querySelectorAll('[data-cat]').forEach(el=>{const its=ITEMS.filter(i=>i.c===el.dataset.cat);el.textContent=its.filter(i=>sOf(i.id)).length+' of '+its.length});
  const txt=buildText();
  const sg=grpUrl(contacts.STAFF),sgOk=!!sg;
  $('wa').href=sgOk?sg:'https://wa.me/?text='+encodeURIComponent(txt);$('wa').textContent=sgOk?'Copy & open stock chat':'Send on WhatsApp';$('wa').dataset.grp=sgOk?'1':'0';
  const t=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  const ok=tillOk();['wa','copy'].forEach(i=>$(i).setAttribute('aria-disabled',!ok));
  [['tillCD','mCD'],['tillBZ','mBZ']].forEach(([i,m])=>{const v=st[i];$(m).className='money'+(money(v)?' ok':(String(v||'').trim()?' bad':''))});
  if(ok)$('tillNeed').hidden=true;
  renderSup();
  $('bubble').innerHTML=esc(txt).replace(/\*([^*\n]+)\*/g,'<b>$1</b>').replace(/_([^_\n]+)_/g,'<i>$1</i>')+`<span class="tm">${t} ✓✓</span>`;
}
function line(i){const m=st.marks[i.id];if(m.s==='full')return `${i.n} – full`;return `${i.n} – ${fmtQ(i,m.q??defQ(i))}`}
function buildText(){
  const list=ITEMS.filter(i=>need(sOf(i.id)));
  const extra=(st.notes||'').split('\n').map(x=>x.trim()).filter(Boolean);
  const d=dayLabel({weekday:'short',day:'numeric',month:'short'});
  const parts=[`*Brazen stock order – ${d}*`];
  if(!list.length&&!extra.length){parts.push('Nothing to order.');if(tillOk())parts.push(`*TILL CHANGE*\nCheat Daze – £${money(st.tillCD)}\nBrazen – £${money(st.tillBZ)}`);return parts.join('\n\n')}
  const PRI=['sando-bread','lpg-tanks','oil-drums'];
  const pri=list.filter(i=>PRI.includes(i.id));
  if(pri.length)parts.push('*PRIORITY*\n'+pri.map(i=>line(i)+(i.s?` (${supName(i)})`:'')).join('\n'));
  const g={};list.filter(i=>!PRI.includes(i.id)).forEach(i=>{const k=supName(i);(g[k]=g[k]||[]).push(i)});
  const ORD=['Costco','Manningham Poultry','Tesco','Bookers','Adams'],rk=k=>{const i=ORD.indexOf(k);return i<0?(k==='No supplier set'?99:50):i};
  Object.keys(g).sort((a,b)=>rk(a)-rk(b)||g[b].length-g[a].length).forEach(k=>parts.push(`*${k.toUpperCase()}*\n`+g[k].map(line).join('\n')));
  if(extra.length)parts.push('*ALSO NEEDED*\n'+extra.join('\n'));
  if(tillOk())parts.push(`*TILL CHANGE*\nCheat Daze – £${money(st.tillCD)}\nBrazen – £${money(st.tillBZ)}`);
  return parts.join('\n\n');
}
function sparks(btn,s){
  if(calm||!btn)return;
  const r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const col=s==='out'||s==='full'?['#d4141c','#ff6a3d','#f2b92c']:s==='low'?['#f2b92c','#ffd66b','#bf8d4e']:['#ffebc7','#f2b92c'];
  for(let n=0;n<10;n++){
    const e=document.createElement('span');e.className='spark';
    const a=Math.PI*2*n/10+Math.random()*.5,d=22+Math.random()*26;
    e.style.cssText=`left:${cx-3}px;top:${cy-3}px;background:${col[n%col.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px`;
    document.body.appendChild(e);setTimeout(()=>e.remove(),600);
  }
  if(navigator.vibrate)try{navigator.vibrate(s==='out'?[18,30,18]:12)}catch(e){}
}
function patchRow(id){
  const it=BY[id],el=$('r-'+id);if(!el)return;const s=sOf(id);
  el.className='item '+s;el.style.animation='none';
  el.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));
  const qw=$('qw-'+id),nq=s==='low'||s==='out';
  if(nq&&!qw)el.insertAdjacentHTML('beforeend',qtyHtml(it));
  if(!nq&&qw)qw.remove();
  if(nq){const inp=$('q-'+id);if(inp&&document.activeElement!==inp)inp.value=st.marks[id].q}
}
function setMark(id,s,btn){
  const m=st.marks[id]||{},it=BY[id];
  const next=m.s===s?'':s;
  if(next)st.marks[id]=next==='full'?{s:next}:{s:next,q:m.q??defQ(it)};else delete st.marks[id];
  save();patchRow(id);
  if(next)sparks(btn,next);
  summary();writeItem(id);scheduleDay();
  const el=$('r-'+id);
  if(el&&!visible(it))setTimeout(()=>{if(!visible(it)){el.style.transition='opacity .25s,transform .25s';el.style.opacity='0';el.style.transform='translateX(30px)';setTimeout(render,260)}},450);
}
const qT={};
function setQty(id,v,anim){
  const m=st.marks[id],it=BY[id];if(!m)return;
  m.q=Math.max(minQ(it),Math.min(9999,v));save();
  const inp=$('q-'+id);if(inp&&document.activeElement!==inp)inp.value=m.q;
  if(anim&&inp&&!calm){inp.classList.remove('num-bump');void inp.offsetWidth;inp.classList.add('num-bump')}
  summary(false);
  if(!qT[id])pend[id]=(pend[id]||0)+1;clearTimeout(qT[id]);qT[id]=setTimeout(async()=>{qT[id]=null;await writeItem(id);pend[id]--;if(pend[id]<=0)delete pend[id]},400);scheduleDay();
}
$('list').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const id=b.dataset.id;
  if(b.dataset.s)setMark(id,b.dataset.s,b);
  else if(b.dataset.d){const m=st.marks[id];if(m)setQty(id,(parseInt(m.q,10)||minQ(BY[id]))+parseInt(b.dataset.d,10)*stepQ(BY[id]),true)}
});
$('list').addEventListener('input',e=>{const id=e.target.dataset.id;if(!id||!st.marks[id])return;const v=parseInt(e.target.value,10);if(!isNaN(v)){st.marks[id].q=Math.max(1,v);save();summary(false)}});
$('list').addEventListener('change',e=>{const id=e.target.dataset.id;if(id&&st.marks[id]){setQty(id,parseInt(e.target.value,10)||minQ(BY[id]),false);e.target.value=st.marks[id].q}});
$('q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;filter=b.dataset.f;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));render()});
$('checker').addEventListener('input',e=>{st.who=e.target.value.trim();save();summary(false)});
['tillCD','tillBZ'].forEach(k=>$(k).addEventListener('input',e=>{st[k]=e.target.value;save();summary(false);writeMeta();scheduleDay()}));
$('notesBox').addEventListener('input',e=>{st.notes=e.target.value;save();summary(false);writeMeta();scheduleDay()});
['eos1','eos2'].forEach(k=>$(k).addEventListener('change',e=>{st[k]=e.target.checked;save();summary(false);writeMeta(0);scheduleDay()}));

/* ---- shared stock day: everyone works on one check, resets at 4am ---- */
let unsub=[],pend={},metaT=null,dayT=null;
const setSync=t=>{$('sync').textContent=t};
async function writeItem(id){
  const db=await dbp;if(!db)return;
  const day=DAY,m=st.marks[id],ref=db.doc('days/'+day+'/items/'+id);
  pend[id]=(pend[id]||0)+1;
  try{if(m)await ref.set({s:m.s,q:m.q??0,by:st.who||'',at:Date.now()});else await ref.delete()}
  catch(e){}
  finally{pend[id]--;if(pend[id]<=0)delete pend[id]}
}
let metaPend=0;
function writeMeta(ms=600){
  clearTimeout(metaT);metaPend++;
  metaT=setTimeout(async()=>{
    const db=await dbp;
    if(db)try{await db.doc('days/'+DAY).set({notes:st.notes||'',eos1:!!st.eos1,eos2:!!st.eos2,tillCD:st.tillCD||'',tillBZ:st.tillBZ||'',at:Date.now()})}catch(e){}
    metaPend=0;
  },ms);
}
function checkDoc(day=DAY){
  const items={};Object.entries(st.marks).forEach(([id,m])=>{if(need(m.s)&&BY[id])items[id]=[m.s,m.s==='full'?0:(m.q??defQ(BY[id]))]});
  const list=Object.entries(items).map(([id,[s,q]])=>BY[id].n+' – '+(s==='full'?'full':s+' – '+fmtQ(BY[id],q)));
  return {day,at:dayDate(day).getTime(),notes:st.notes||'',items,list,checked:Object.keys(st.marks).length,eos:!!st.eos1,who:st.who||'',tillCD:money(st.tillCD),tillBZ:money(st.tillBZ),updated:Date.now()};
}
function localHist(){try{return JSON.parse(localStorage.getItem(HKEY)||'[]')}catch(e){return []}}
async function saveDay(doc=checkDoc()){
  try{const hs=localHist().filter(x=>x.id!==doc.day);hs.push({id:doc.day,...doc});localStorage.setItem(HKEY,JSON.stringify(hs.slice(-400)))}catch(e){}
  const db=await dbp;if(!db)return;
  try{await db.doc('checks/'+doc.day).set(doc)}catch(e){}
}
function scheduleDay(){clearTimeout(dayT);dayT=setTimeout(()=>saveDay(),4000)}
async function connect(){
  const db=await dbp;
  if(!db){setSync('Saving on this phone only.');return}
  unsub.forEach(f=>{try{f()}catch(e){}});unsub=[];
  const day=DAY;
  setSync('Connecting…');
  const u1=db.collection('days/'+day+'/items').onSnapshot(snap=>{
    if(day!==DAY)return;
    const seen=new Set();let ch=false;
    snap.docs.forEach(d=>{
      seen.add(d.id);if(pend[d.id]||qT[d.id]&&document.activeElement===$('q-'+d.id))return;
      const v=d.data();if(!BY[d.id]||!v||!LBL[v.s])return;
      const cur=st.marks[d.id];
      if(!cur||cur.s!==v.s||(v.s!=='full'&&cur.q!==v.q)){st.marks[d.id]=v.s==='full'?{s:'full'}:{s:v.s,q:Number(v.q)||defQ(BY[d.id])};patchRow(d.id);ch=true}
    });
    Object.keys(st.marks).forEach(id=>{if(!seen.has(id)&&!pend[id]&&!qT[id]){delete st.marks[id];patchRow(id);ch=true}});
    if(ch){save();summary()}
  });
  unsub.push(u1);
  const u2=db.doc('days/'+day).onSnapshot(s=>{
    if(day!==DAY||!s.exists||metaPend)return;const v=s.data()||{};
    if(document.activeElement!==$('notesBox')&&typeof v.notes==='string'&&v.notes!==st.notes){st.notes=v.notes;$('notesBox').value=v.notes}
    ['eos1','eos2'].forEach(k=>{if(typeof v[k]==='boolean'&&v[k]!==st[k]){st[k]=v[k];$(k).checked=v[k]}});
    ['tillCD','tillBZ'].forEach(k=>{if(typeof v[k]==='string'&&v[k]!==st[k]&&document.activeElement!==$(k)){st[k]=v[k];$(k).value=v[k]}});
    save();summary(false);
  });
  unsub.push(u2);
}
function rollover(){
  const k=dayKeyOf(Date.now());if(k===DAY)return;
  saveDay(checkDoc(DAY));
  DAY=k;st={marks:{},who:st.who,notes:'',eos1:false,eos2:false,tillCD:'',tillBZ:'',day:DAY};save();$('tillCD').value='';$('tillBZ').value='';
  $('notesBox').value='';$('eos1').checked=false;$('eos2').checked=false;$('today').textContent='Stock day: '+dayLabel();
  render();connect();
}
setInterval(rollover,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover()});

/* ---- reset today's check to 0 (asks first) ---- */
const rstOpen=o=>{$('rstBox').hidden=!o;$('rstBtn').hidden=o;$('rstBtn').setAttribute('aria-expanded',o)};
$('rstBtn').addEventListener('click',()=>{$('rstMsg').textContent='';rstOpen(true);$('rstNo').focus()});
$('rstNo').addEventListener('click',()=>{rstOpen(false);$('rstBtn').focus()});
$('rstYes').addEventListener('click',async()=>{
  const day=DAY;rstOpen(false);$('rstMsg').textContent='Resetting…';
  Object.keys(qT).forEach(k=>{clearTimeout(qT[k]);delete qT[k]});clearTimeout(dayT);clearTimeout(metaT);metaPend=0;
  st={marks:{},who:st.who,notes:'',eos1:false,eos2:false,tillCD:'',tillBZ:'',day};save();$('tillCD').value='';$('tillBZ').value='';
  $('notesBox').value='';$('eos1').checked=false;$('eos2').checked=false;render();
  try{localStorage.setItem(HKEY,JSON.stringify(localHist().filter(x=>x.id!==day)))}catch(e){}
  const db=await dbp;let ok=!db;
  if(db)ok=!!(await db.resetDay(day));
  $('rstMsg').textContent=ok?'Done. Everything is back to 0 for today.':'Reset on this phone, but the stock sheet could not be reached. Try again when you have signal.';
  setTimeout(()=>{$('rstMsg').textContent=''},6000);
});

const blockSend=e=>{if(tillOk())return false;e.preventDefault();$('tillNeed').hidden=false;$('msg').textContent='';const el=money(st.tillCD)?$('tillBZ'):$('tillCD');$('till').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});setTimeout(()=>el.focus({preventScroll:true}),400);return true};
$('wa').addEventListener('click',e=>{if(blockSend(e))return;
  if($('wa').dataset.grp==='1'){try{navigator.clipboard.writeText(buildText()).then(()=>{$('msg').textContent='Message copied. In the stock chat, tap the message box and paste.'},()=>{$('msg').textContent='Copy was blocked. Use the Copy button, then paste in the chat.'})}catch(err){}}
  saveDay();
});
$('copy').addEventListener('click',async e=>{if(blockSend(e))return;
  try{await navigator.clipboard.writeText(buildText());$('msg').textContent='Copied. Paste it into the staff chat.'}
  catch(err){$('msg').textContent='Copy was blocked here. Use Send on WhatsApp instead.'}
  saveDay();
});

/* ---- direct supplier messages (Gourav, chicken) ---- */
const editing={};
const DIRECT=[{k:'GOURAV',title:'Gourav',hi:'Hi Gourav',btn:'Gourav'},{k:'MANNINGHAM POULTRY',title:'Chicken order',hi:'Hi',btn:'chicken supplier'},{k:'LEEDS',title:'Sando Bread order',hi:'Hi',btn:'Sando Bread'},{k:'LPG',ids:['lpg-tanks'],title:'LPG replacement',hi:'Hi',btn:'LPG',who:'LPG'},{k:'OIL',ids:['oil-drums'],title:'Oil drums collection',hi:'Hi',btn:'oil drums',who:'oil drum collection',ask:'Our oil drums are full, can you collect please:'}];
const DEFAULT_LINKS={LEEDS:'https://chat.whatsapp.com/C5hpk7BREj1JPg21Bdp7sh',LPG:'https://chat.whatsapp.com/HfpIZNt8tWdIJg2QkNjTqB',OIL:'https://chat.whatsapp.com/IbVKjccC6nkBFWKkM9sIoe'};
const forDirect=(d,i)=>d.ids?d.ids.includes(i.id):i.s===d.k;
const CKEY='brazen-contacts-v1';
let contacts={};try{contacts=JSON.parse(localStorage.getItem(CKEY)||'{}')}catch(e){}
const waNum=v=>{let d=String(v||'').replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);if(d.startsWith('0'))d='44'+d.slice(1);return d};
function supText(d,its){return `${d.hi}, it's Brazen 👋\n${d.ask||'Can we order please:'}\n`+its.map(i=>st.marks[i.id].s==='full'?`• ${i.n} – full`:`• ${i.n} – ${fmtQ(i,st.marks[i.id].q??defQ(i))}`).join('\n')+`\n\nThanks!`}
function renderSup(){
  const box=$('supMsgs');if(!box)return;
  const blocks=DIRECT.map(d=>{
    const its=ITEMS.filter(i=>forDirect(d,i)&&need(sOf(i.id)));
    if(!its.length)return '';
    const txt=supText(d,its),raw=String(contacts[d.k]||DEFAULT_LINKS[d.k]||'').trim(),gu=grpUrl(raw),grp=!!gu,n=grp?'':waNum(raw);
    const href=grp?gu:(n?'https://wa.me/'+n:'https://wa.me/')+'?text='+encodeURIComponent(txt);
    return `<div class="supmsg"><h3>${esc(d.title)}</h3><p class="lead">Separate message for ${esc(d.who||supName({s:d.k}))}.${grp?' The message is copied for you: paste it in the group.':''}</p><div class="chat"><div class="bubble">${esc(txt)}</div></div><div class="acts"><a class="btn wa sm" href="${esc(href)}" target="_blank" rel="noopener" data-sup="${esc(d.k)}" data-grp="${grp?1:0}">${grp?'Copy & open group for':'Send to'} ${esc(d.btn||d.title)}</a></div>${raw&&!editing[d.k]?`<button class="lk" data-edit="${esc(d.k)}">Change link</button>`:''}<div class="num"${raw&&!editing[d.k]?' hidden':''}><label for="n-${d.k.replace(/\W/g,'')}">WhatsApp number or group link</label><input id="n-${d.k.replace(/\W/g,'')}" data-k="${esc(d.k)}" inputmode="tel" placeholder="07… or chat.whatsapp.com/… link" value="${esc(raw)}"></div></div>`;
  }).join('');
  if(box.dataset.v!==blocks){
    const f=document.activeElement&&box.contains(document.activeElement)?document.activeElement.id:null;
    if(f)return;
    box.innerHTML=blocks;box.dataset.v=blocks;
  }
}
$('supMsgs').addEventListener('click',e=>{
  const ed=e.target.closest('[data-edit]');if(ed){editing[ed.dataset.edit]=1;$('supMsgs').dataset.v='';renderSup();return}
  const a=e.target.closest('[data-sup]');if(!a)return;
  if(a.dataset.grp==='1'){const d=DIRECT.find(x=>x.k===a.dataset.sup);const its=ITEMS.filter(i=>forDirect(d,i)&&need(sOf(i.id)));
    try{navigator.clipboard.writeText(supText(d,its)).then(()=>{$('msg').textContent='Message copied. In the group, tap the message box and paste.'},()=>{$('msg').textContent='Copy was blocked. Copy the message above by hand.'})}catch(err){}}
  saveDay();
});
let staffEdit=false;
function linkUI(){const has=!!String(contacts.STAFF||'').trim();$('numSTAFF').hidden=has&&!staffEdit;$('lkSTAFF').hidden=!has||staffEdit}
$('lkSTAFF').addEventListener('click',()=>{staffEdit=true;linkUI();$('n-STAFF').focus()});
$('n-STAFF').addEventListener('change',async e=>{
  contacts.STAFF=e.target.value.trim();try{localStorage.setItem(CKEY,JSON.stringify(contacts))}catch(err){}
  staffEdit=false;linkUI();summary(false);if(contacts.STAFF&&!grpUrl(contacts.STAFF))$('msg').textContent='That doesn\'t look like a WhatsApp group link. It should start https://chat.whatsapp.com/';
  const db=await dbp;if(db)try{await db.doc('settings/contacts').set(contacts)}catch(err){}
});
$('supMsgs').addEventListener('change',async e=>{
  const k=e.target.dataset.k;if(!k)return;
  contacts[k]=e.target.value.trim();delete editing[k];try{localStorage.setItem(CKEY,JSON.stringify(contacts))}catch(err){}
  $('supMsgs').dataset.v='';renderSup();
  const db=await dbp;if(db)try{await db.doc('settings/contacts').set(contacts)}catch(err){}
});
async function loadContacts(){
  const db=await dbp;if(!db)return;
  try{const s=await db.doc('settings/contacts').get();if(s.exists){contacts=Object.assign({},contacts,s.data());if(document.activeElement!==$('n-STAFF'))$('n-STAFF').value=contacts.STAFF||'';linkUI();summary(false);try{localStorage.setItem(CKEY,JSON.stringify(contacts))}catch(e){}$('supMsgs').dataset.v='';renderSup()}}catch(e){}
}

/* ---- weekly usage ---- */
const monday=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
async function allChecks(){
  const map=new Map();localHist().forEach(c=>map.set(c.id,c));
  const db=await dbp;
  if(db){
    try{
      const snap=await Promise.race([db.collection('checks').orderBy('at','desc').limit(500).get(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),15000))]);
      snap.docs.forEach(d=>{const v=d.data();if(v&&typeof v.at==='number')map.set(d.id,{id:d.id,...v})});
    }catch(e){}
  }
  return [...map.values()];
}
async function renderUsage(){
  $('usage').innerHTML='<p class="empty">Loading checks…</p>';
  const cs=await allChecks();
  const weeks=new Set(cs.map(c=>monday(c.at)));
  const nW=Math.max(1,weeks.size);
  $('kChecks').textContent=cs.length;$('kWeeks').textContent=weeks.size;$('kRuns').textContent=cs.length?(cs.length/nW).toFixed(1):'0';
  if(!cs.length){$('usage').innerHTML='<div class="nodata">No stock days saved yet. Each day\'s check is saved here automatically and again at 4am when it resets. After two or three weeks this page shows what you go through each week, so you can order in bulk.</div>';return}
  const tot={};
  cs.forEach(c=>Object.entries(c.items||{}).forEach(([id,v])=>{if(!BY[id])return;const t=tot[id]||(tot[id]={q:0,out:0,n:0,full:0});t.q+=Number(v[1])||0;t.n++;if(v[0]==='out')t.out++;if(v[0]==='full')t.full++}));
  const rows=Object.entries(tot).map(([id,t])=>({it:BY[id],per:t.q/nW,out:t.out,n:t.n,full:t.full,fpw:t.full/nW}));
  if(!rows.length){$('usage').innerHTML='<div class="nodata">Stock days are saved, but nothing was marked Low or Out yet.</div>';return}
  const g={};rows.forEach(r=>{const k=r.it.pri?'Priority':supName(r.it);(g[k]=g[k]||[]).push(r)});
  const keys=Object.keys(g).sort((a,b)=>a==='Priority'?-1:b==='Priority'?1:g[b].length-g[a].length);
  $('usage').innerHTML=(weeks.size<2?'<p class="nodata">Early estimate: less than two weeks of checks so far.</p>':'')+keys.map(k=>`<section class="sup"><div class="cathd"><h2 class="tab">${esc(k)}</h2></div>${g[k].sort((a,b)=>b.per-a.per).map(r=>{
    const isF=!!(r.it.r.opts&&r.it.r.opts.includes('full'));const v=isF?r.fpw:r.per;
    const per=v>=10?Math.round(v):Math.round(v*10)/10;
    const u=isF?'times full':(r.it.r.u==='kg'?'kg':per===1?one(r.it.r.u||'packs'):(r.it.r.u||''));
    return `<div class="urow"><h3>${esc(r.it.n)}</h3><div class="ubar"><i style="width:${Math.max(4,r.n/cs.length*100)}%"></i></div><b>${esc(per)}<small>${esc(u||'a week')}${u?' a week':''}</small></b><div class="meta">${isF?`Full on ${r.full} check${r.full>1?'s':''}`:`Ordered ${r.n} time${r.n>1?'s':''}`}${r.out?` · ran out ${r.out} time${r.out>1?'s':''}`:''}</div></div>`}).join('')}</section>`).join('');
}

/* ---- views ---- */
function route(){
  const u=location.hash==='#usage';
  $('viewCheck').hidden=u;$('viewUsage').hidden=!u;$('headCheck').hidden=u;$('dock').hidden=u;
  $('navCheck').setAttribute('aria-current',u?'false':'page');$('navUsage').setAttribute('aria-current',u?'page':'false');
  if(u)renderUsage();
}
addEventListener('hashchange',route);

load();
$('today').textContent='Stock day: '+dayLabel();$('checker').value=st.who||'';$('eos1').checked=!!st.eos1;$('eos2').checked=!!st.eos2;$('notesBox').value=st.notes||'';$('tillCD').value=st.tillCD||'';$('tillBZ').value=st.tillBZ||'';$('n-STAFF').value=contacts.STAFF||'';linkUI();
render();route();
const API=String(window.BRAZEN_API||'').trim();
dbp=Promise.resolve(API&&window.makeStockApi?window.makeStockApi(API):null);
loadContacts();connect();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
