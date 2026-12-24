// Farmland leasing screens. Loaded before app.js, which calls landView() for every #land route.
const inr=n=>'₹'+n.toLocaleString('en-IN');
const Parcel=id=>PARCELS.find(x=>x.id===id);
const isLand=h=>h==='land'||h.startsWith('land-');
const route=()=>location.hash.slice(1)||'home';
let saved=[]; try{saved=(JSON.parse(localStorage.getItem('pl-short'))||[]).filter(Parcel)}catch(e){}
const enquiries=[]; // kept for this visit only; no contact details are stored
const NOFILTER={district:'',acres:'',cmin:'',cmax:'',rate:'',water:'',soil:'',term:'',now:false,q:''};
let lf={...NOFILTER}, lsort='new';

const verified=p=>p.checks.every(Boolean)?'All 4 checks done':`${p.checks.filter(Boolean).length} of 4 checks done`;
const avail=p=>p.from==='now'?'Available now':'From '+p.from;
const heart=p=>`<button type="button" class="heart" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}" aria-label="Shortlist ${p.title}">${saved.includes(p.id)?'♥':'♡'}</button>`;
const lcard=p=>`<article class="lcard">${heart(p)}<a href="#land-p-${p.id}">
 <div class="shot"><img src="img/land-${p.id}-1.jpg" alt="Representative farmland photo for ${p.title}" loading="lazy"><span class="flag">Sample listing · representative photo</span></div>
 <div class="lbody"><h3>${p.title}</h3><small>${p.village}, ${p.district}</small>
 <p class="facts"><span>${p.acres} acres</span><span>${p.water}</span><span>${p.soil}</span></p>
 <p class="rate"><b>${inr(p.rate)}</b> / acre / year</p>
 <p class="meta"><span class="ok">✓ ${verified(p)}</span><span>${avail(p)}</span></p></div></a></article>`;
const opts=(list,val,any)=>`<option value="">${any}</option>`+list.map(x=>{const[v,n]=Array.isArray(x)?x:[x,x];return `<option value="${v}"${v===val?' selected':''}>${n}</option>`}).join('');
const ACRES=[['s','Under 3 acres'],['m','3 to 8 acres'],['l','Over 8 acres']];

const STEPS=[['Search','Filter by district, size, water and soil.'],['Enquire','Send your crop plan and lease term.'],['Visit','Walk the land with the owner and check water.'],['Lease','Sign a written agreement under your state’s rules.']];
const LFAQ=[['How long can I lease for?','Each listing shows its own minimum and maximum term. The samples here run from 1 to 15 years.'],
 ['Is leasing farmland legal everywhere?','No. Rules differ from state to state and some restrict it. Get local legal advice before signing or paying.'],
 ['Do I pay PureLand.Farm?','This demo takes no payments. How fees and lease money would work is still to be decided.'],
 ['Who checks the water?','A listing shows whether the water source was tested. Test it again yourself in the dry season.']];

const landHome=()=>`
<section class="lhero"><img src="img/land-hero.jpg" alt=""><div class="lcopy"><h1>Farmland for lease</h1><p>Compare land by district, size, water and soil.</p>
 <form id="landfind"><label>District<select name="district">${opts(DISTRICTS,lf.district,'Any district')}</select></label><label>Size<select name="acres">${opts([...ACRES,['c','Custom size']],lf.acres,'Select size')}</select>
 <span class="cust"${lf.acres==='c'?'':' hidden'}><input type="number" name="cmin" min="0" step="0.5" inputmode="decimal" placeholder="Min acres" aria-label="Minimum acres" value="${lf.cmin}"><input type="number" name="cmax" min="0" step="0.5" inputmode="decimal" placeholder="Max acres" aria-label="Maximum acres" value="${lf.cmax}"></span></label>
 <button class="btn">Search land</button></form>
 <div class="lowner"><p>Own farmland? Lease it to farmers.</p><a class="btn" href="#land-owner">List your land</a></div></div></section>
<section class="wrap" id="how"><h2>How leasing works</h2><ol class="steps">${STEPS.map(([t,d],i)=>`<li><b>${i+1}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
<section class="wrap"><h2>Browse by district</h2><div class="districts">${DISTRICTS.map((d,i)=>{const l=PARCELS.filter(p=>p.district===d);return `<button type="button" data-district="${d}" style="background-image:url(img/land-${l[0].id}-1.jpg)"><span><b>${d}</b>${l.length} sample listings</span></button>`}).join('')}</div></section>
<section class="wrap"><div class="head"><h2>Featured land</h2><a href="#land-search">View all</a></div><div class="lgrid">${['l2','l6','l1'].map(i=>lcard(Parcel(i))).join('')}</div></section>
<section class="wrap"><div class="proof"><div><h2>What “verified” means</h2><p>Each listing shows which checks were done and which were not. In this demo, nothing has really been checked.</p></div>
 <ul>${CHECKS.map(c=>`<li><span aria-hidden="true">✓</span>${c}</li>`).join('')}<li class="no"><span aria-hidden="true">✕</span>Not covered: title guarantee, crop yield or future water</li></ul></div></section>
<section class="wrap"><div class="owner-band"><div><h2>Own land that is lying idle?</h2><p>Listing your land will arrive in the next phase of this demo.</p></div><span class="soon">Coming next</span></div></section>
<section class="wrap"><h2>Questions before you lease</h2><div class="lfaq">${LFAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="wrap"><div class="cross shop-x"><div><h2>Also from PureLand: the farm store</h2><p>Spices, jaggery and basmati rice for your kitchen.</p></div><a class="btn" href="#home">Visit the store</a></div></section>`;

function matches(){
 const l=PARCELS.filter(p=>(!lf.district||p.district===lf.district)&&(!lf.acres||(lf.acres==='s'?p.acres<3:lf.acres==='m'?p.acres>=3&&p.acres<=8:lf.acres==='c'?(lf.cmin===''||p.acres>=+lf.cmin)&&(lf.cmax===''||p.acres<=+lf.cmax):p.acres>8))
  &&(!lf.rate||p.rate<=+lf.rate)&&(!lf.water||p.water===lf.water)&&(!lf.soil||p.soil===lf.soil)&&(!lf.term||p.min<=+lf.term)&&(!lf.now||p.from==='now')
  &&[p.title,p.district,p.village,p.soil,p.water].join(' ').toLowerCase().includes(lf.q));
 return l.sort(lsort==='low'?(a,b)=>a.rate-b.rate:lsort==='big'?(a,b)=>b.acres-a.acres:(a,b)=>b.added-a.added)}
const active=()=>Object.entries(lf).filter(([k,v])=>v&&k!=='q'&&k!=='cmin'&&k!=='cmax').length;
function results(){const l=matches();return `<p class="found" role="status">${l.length} sample ${l.length===1?'listing':'listings'}${lf.q?` for “${lf.q.replace(/[<>&"]/g,'')}”`:''}</p>
 ${l.length?`<div class="lgrid">${l.map(lcard).join('')}</div>`:'<div class="empty"><p>No land matches these filters.</p><button type="button" class="btn line" data-reset>Clear filters</button></div>'}`}
const sel=(label,key,html)=>`<label>${label}<select data-f="${key}">${html}</select></label>`;
const landSearch=()=>`<div class="wrap"><h1 class="ptitle">Find land</h1><div class="lsearch">
 <details class="lfilters"${innerWidth>800?' open':''}><summary>Filters <b id="fcount">${active()||''}</b></summary><div>
 ${sel('District','district',opts(DISTRICTS,lf.district,'Any'))}${sel('Size','acres',opts([...ACRES,...(lf.acres==='c'?[['c','Custom: '+(lf.cmin||'0')+' to '+(lf.cmax||'any')+' acres']]:[])],lf.acres,'Any'))}
 ${sel('Rate per acre a year','rate',opts([['10000','Up to ₹10,000'],['15000','Up to ₹15,000'],['25000','Up to ₹25,000']],lf.rate,'Any'))}
 ${sel('Water source','water',opts([...new Set(PARCELS.map(p=>p.water))],lf.water,'Any'))}${sel('Soil','soil',opts([...new Set(PARCELS.map(p=>p.soil))],lf.soil,'Any'))}
 ${sel('I can commit to','term',opts([['1','1 year'],['2','2 years'],['3','3 years'],['5','5 years or more']],lf.term,'Any term'))}
 <label class="chk"><input type="checkbox" data-f="now"${lf.now?' checked':''}> Available now</label>
 <button type="button" class="btn line" data-reset>Clear filters</button></div></details>
 <div><label class="sort">Sort by <select id="lsort">${[['new','Newest'],['low','Rate: low to high'],['big','Size: large to small']].map(([v,n])=>`<option value="${v}"${v===lsort?' selected':''}>${n}</option>`).join('')}</select></label><div id="results">${results()}</div></div></div></div>`;

const dl=rows=>`<dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const VIEWS=[['1','Full view'],['2','Closer'],['3','Detail']];
const landDetail=p=>`<div class="wrap"><p class="crumb"><a href="#land">Farmland</a> › <a href="#land-search">Find land</a> › ${p.title}</p>
 <div class="lgallery"><div class="shot"><img id="gmain" src="img/land-${p.id}-1.jpg" alt="Representative photo: full view"><span class="flag">Sample listing · representative photo</span></div>
  <div class="lthumbs">${VIEWS.map(([v,n],i)=>`<button type="button" data-view="${v}" data-id="${p.id}" aria-pressed="${!i}"><img src="img/land-${p.id}-${v}.jpg" alt=""><span>${n}</span></button>`).join('')}</div></div>
 <div class="ltitle"><div><h1>${p.title}</h1><small>${p.village}, ${p.district} · ${avail(p)}</small></div>${heart(p)}</div>
 <div class="keys"><div><b>${p.acres}</b>acres</div><div><b>${inr(p.rate)}</b>per acre a year</div><div><b>${p.min} yr</b>minimum term</div><div><b>${p.water}</b>water source</div></div>
 <div class="ldetail"><div>
  <section><h2>Water and power</h2>${dl([['Source',p.water],['Details',p.yieldNote],['Power',p.power]])}</section>
  <section><h2>Land details</h2>${dl([['Soil',p.soil],['Slope',p.slope],['Access',p.road],['Fencing',p.fence],['Storage',p.store]])}</section>
  <section><h2>Crop history</h2><table><tbody>${p.crops.map(([y,c])=>`<tr><th scope="row">${y}</th><td>${c}</td></tr>`).join('')}</tbody></table></section>
  <section><h2>Lease terms</h2>${dl([['Rate',inr(p.rate)+' per acre per year'],['Deposit',p.deposit+' months of rent, refundable (sample)'],['Term',`${p.min} to ${p.max} years`],['Available',p.from==='now'?'Now':p.from]])}</section>
  <section><h2>Verification</h2><p class="hint">Sample statuses to show the layout. No real checks were made.</p><ul class="checks">${CHECKS.map((c,i)=>`<li class="${p.checks[i]?'':'no'}"><span aria-hidden="true">${p.checks[i]?'✓':'–'}</span><div>${c}<small>${p.checks[i]?'Done, sample date '+(8+i*3)+' Dec 2026':'Not checked'}</small></div></li>`).join('')}</ul></section>
  <section><h2>Location</h2><div class="map" role="img" aria-label="Approximate location illustration"><i style="left:${p.x}%;top:${p.y}%"></i><span>Approximate area · not a real map</span></div><p class="hint">The exact survey number and location are shared after the owner accepts an enquiry.</p></section>
 </div>
 <aside><div class="owner-card"><b>Owner ${p.owner} (sample)</b><small>Phone hidden until your enquiry is accepted</small></div>
  <div id="enquire"><h2>Enquire about this land</h2><form id="enq" data-id="${p.id}">
  <label>Your name<input name="who" required autocomplete="off"></label><label>Phone<input required inputmode="numeric" pattern="[0-9]{10}" title="10 digits" autocomplete="off"></label>
  <div class="pair2"><label>Acres wanted<input name="acres" type="number" min="1" max="${p.acres}" step="0.5" value="${p.acres}" required></label><label>Years<input name="years" type="number" min="${p.min}" max="${p.max}" value="${p.min}" required></label></div>
  <label>What will you grow?<input name="crop" required></label><label>Preferred visit date (optional)<input type="date" name="visit"></label>
  <p class="est" id="est" aria-live="polite"></p><label class="chk"><input type="checkbox" required> Share my details with the owner</label>
  <button class="btn wide">Send enquiry</button><small>Demo only. Use made-up details. Nothing is sent.</small></form></div></aside></div>
 <p class="disclaimer">Leasing rules differ by state, and some states restrict farmland leases. This sample listing is not an offer and is not legal advice.</p>
 <div class="stick"><span><b>${inr(p.rate)} per acre a year</b>${p.acres} acres · ${p.district}</span><button type="button" class="btn" data-goenq>Enquire</button></div>
 <section><h2>Similar land</h2><div class="lgrid">${PARCELS.filter(x=>x.id!==p.id).sort((a,b)=>(b.district===p.district)-(a.district===p.district)||Math.abs(a.rate-p.rate)-Math.abs(b.rate-p.rate)).slice(0,3).map(lcard).join('')}</div></section></div>`;

const landShortlist=()=>`<div class="wrap"><h1 class="ptitle">Shortlist</h1>${saved.length?`<div class="lgrid">${saved.map(i=>lcard(Parcel(i))).join('')}</div>`:'<div class="empty"><p>No land shortlisted yet. Tap ♡ on a listing to save it.</p><a class="btn" href="#land-search">Find land</a></div>'}
 <section id="sent"><h2>Enquiries sent</h2>${enquiries.length?enquiries.map(e=>`<a class="sent" href="#land-p-${e.id}"><b>${Parcel(e.id).title}</b><small>${e.acres} acres · ${e.years} years · demo, not sent</small></a>`).join(''):'<p class="hint">Enquiries you send in this demo appear here until you reload.</p>'}</section></div>`;

function landView(h){
 if(h==='land-search')return landSearch();
 if(h==='land-shortlist')return landShortlist();
 const p=h.startsWith('land-p-')&&Parcel(h.slice(7));
 return p?landDetail(p):landHome()}

function estimate(){const f=document.querySelector('#enq');if(!f)return;const p=Parcel(f.dataset.id), a=+f.elements.acres.value||0, year=a*p.rate;
 f.querySelector('#est').innerHTML=a>0&&a<=p.acres?`About <b>${inr(Math.round(year))}</b> a year, plus <b>${inr(Math.round(year*p.deposit/12))}</b> deposit`:`Enter up to ${p.acres} acres`}

// Everything that differs between Shop and Farmland outside the page body
let mode='';
function setMode(h){
 const next=isLand(h)?'land':'shop', $=s=>document.querySelector(s);
 document.querySelectorAll('[data-mode-link]').forEach(a=>a.toggleAttribute('data-on',a.dataset.modeLink===next));
 document.querySelectorAll('.savecount').forEach(c=>{c.textContent=saved.length;c.hidden=!saved.length});
 if(next===mode)return; mode=next; const land=next==='land';
 document.body.dataset.mode=next;
 $('.logo').href=land?'#land':'#home';
 $('#scat').innerHTML=land?opts(DISTRICTS,'','All'):'<option value="">All</option><option value="spices">Spices</option><option value="sweet">Jaggery</option><option value="rice">Rice</option>';
 $('#q').value=''; $('#q').placeholder=land?'Soil, water or village':'What are you looking for?';
 $('#q').setAttribute('aria-label',land?'Search farmland':'Search products');
 $('.demo-strip').textContent=land?'Demo · sample listings · nothing is verified or sent':'Demo store · sample prices · no real orders';
 $('#ann').textContent=land?'Lease farmland by district, water and soil':'Free delivery on orders above ₹499';
}
function landChrome(){
 setMode(route()); estimate(); const d=document.querySelector('#enq [name=visit]'); if(d){const n=new Date();d.min=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
}
function toggleSave(id){
 saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];
 try{localStorage.setItem('pl-short',JSON.stringify(saved))}catch(e){}
 const on=saved.includes(id);
 document.querySelectorAll(`[data-save="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡';if(on)bump(b)});
 setMode(route()); toast(on?'Added to shortlist':'Removed from shortlist');
 if(route()==='land-shortlist')render(false);
}
const refresh=()=>{document.querySelector('#results').innerHTML=results();document.querySelector('#fcount').textContent=active()||''};

document.addEventListener('click',e=>{
 const b=e.target.closest('button,a'); if(!b)return; const d=b.dataset;
 if(d.save)toggleSave(d.save);
 if(d.district){lf={...NOFILTER,district:d.district};location.hash='land-search'}
 if('reset' in d){lf={...NOFILTER};document.querySelector('#q').value='';document.querySelector('#scat').value='';render(false)}
 if(d.view){const m=document.querySelector('#gmain');m.src=`img/land-${d.id}-${d.view}.jpg`;m.alt=`Representative photo: ${b.textContent.trim()}`;
  document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b));anim(m,[{opacity:.3},{opacity:1}],{duration:300})}
 if('goenq' in d){document.querySelector('#enquire').scrollIntoView({behavior:calm.matches?'auto':'smooth'});document.querySelector('#enq [name=who]').focus({preventScroll:true})}
 // header search and filters start fresh when someone uses the menu
 if(b.matches('[data-land-nav="search"]')){lf={...NOFILTER};document.querySelector('#q').value='';if(b.hash===location.hash)render()}
 if(b.hash==='#land-how'&&location.hash==='#land-how')render();
});
document.addEventListener('change',e=>{const k=e.target.dataset.f;
 if(e.target.form&&e.target.form.id==='landfind'&&e.target.name==='acres')e.target.form.querySelector('.cust').hidden=e.target.value!=='c';
 if(k){lf[k]=k==='now'?e.target.checked:e.target.value;refresh()}
 if(e.target.id==='lsort'){lsort=e.target.value;refresh()}});
document.addEventListener('input',e=>{if(e.target.closest('#enq'))estimate()});
document.addEventListener('submit',e=>{const f=e.target;
 if(f.id==='search'&&isLand(route())){lf={...NOFILTER,q:document.querySelector('#q').value.trim().toLowerCase(),district:document.querySelector('#scat').value};location.hash==='#land-search'?render():location.hash='land-search'}
 if(f.id==='landfind'){lf={...NOFILTER,district:f.elements.district.value,acres:f.elements.acres.value};
  if(lf.acres==='c'){lf.cmin=f.elements.cmin.value;lf.cmax=f.elements.cmax.value}
  location.hash='land-search'}
 if(f.id==='enq'){const id=f.dataset.id;enquiries.push({id,acres:f.elements.acres.value,years:f.elements.years.value});
  f.parentElement.innerHTML=`<div class="done-box" role="status" tabindex="-1"><h2>✓ Enquiry preview complete</h2><p>In a live platform the owner would now reply. Nothing was sent.</p><a class="btn" href="#land-shortlist">View my enquiries</a><a class="btn line" href="#land-search">Keep looking</a></div>`;
  const box=document.querySelector('.done-box');box.focus({preventScroll:true});box.scrollIntoView({block:'center'})}});
