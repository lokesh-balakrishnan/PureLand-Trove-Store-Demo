const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], app=$('#app');
const P=id=>PRODUCTS.find(p=>p.id===id), rs=n=>'₹'+n.toLocaleString('en-IN');
const CATS={spices:'Spices',sweet:'Jaggery',rice:'Rice'};
const BLURB={'':'Spices, jaggery and rice from one farm brand.',spices:'Turmeric, ginger and chilli for everyday cooking.',sweet:'Sugarcane jaggery as cubes or powder.',rice:'Extra long grain basmati for daily meals and biryani.'};
const calm=matchMedia('(prefers-reduced-motion: reduce)'), reduce=calm.matches;
const anim=(el,frames,opt)=>{if(el&&!reduce)return el.animate(frames,opt)};
const bump=el=>anim(el,[{scale:1},{scale:1.25},{scale:1}],{duration:300});
let cart={}; try{cart=JSON.parse(localStorage.getItem('plm-cart'))||{}}catch(e){}
for(const k in cart) if(!P(k)||!(cart[k]>0)) delete cart[k];
let query='', sort='featured', fav='all', slide=0;

const price=p=>`<span class="price${p.was?' off':''}">${rs(p.price)}</span>${p.was?` <s>${rs(p.was)}</s>`:''}`;
const tag=p=>p.was?`<span class="tag red">-${Math.round((1-p.price/p.was)*100)}%</span>`:p.badge==='New'?'<span class="tag green">New</span>':p.badge?`<span class="tag dark">${p.badge}</span>`:'';
const card=p=>`<article class="card">${tag(p)}<div class="ph"><a href="#p-${p.id}" tabindex="-1" aria-hidden="true"><img src="img/${p.id}.jpg" alt="" loading="lazy"></a><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add +</button></div><a href="#p-${p.id}"><h3>${p.name}, ${p.weight}</h3></a><p>${price(p)}</p></article>`;
const comboSum=c=>{const full=c.items.reduce((s,i)=>s+P(i).price,0);return [full,full-Math.round(full*c.off/100)]};
const head=(t,extra='')=>`<div class="head"><h2>${t}</h2>${extra}</div>`;
const arrows=id=>`<div class="arrows"><button data-row="${id}" data-dir="-1" aria-label="Scroll left">‹</button><button data-row="${id}" data-dir="1" aria-label="Scroll right">›</button></div>`;

const SLIDES=[
 {img:'hero-rice',bg:'#f2a900',tag:'Now in the store',title:'Basmati for every occasion',cta:'Shop basmati',href:'p-basmati'},
 {img:'banner',bg:'#3a0f0a',light:1,tag:'Everyday spices',title:'Bright turmeric, straight from the farm',cta:'Shop turmeric',href:'p-turmeric'},
 {img:'hero-jaggery',bg:'#132a06',light:1,tag:'Sweet, simply',title:'Jaggery for festive cooking',cta:'Shop jaggery',href:'c-sweet'}];
const TILES=[['c-spices','turmeric','Spices','3 products','#f6ecd0'],['c-sweet','jaggery','Jaggery','Cubes and powder','#f3ddd0'],['c-rice','basmati','Rice','5 kg basmati','#dfe8da']];

const STAPLES=['Straight from farms','No added chemicals','100% natural','Sustainably farmed','Single ingredient'];
const TILE=[['raw-turmeric','Turmeric','turmeric'],['raw-basmati','Basmati','basmati'],['raw-chilli','Chilli flakes','chilli'],['raw-ginger','Ginger','ginger'],
 ['raw-jaggery','Jaggery cubes','jaggery'],['raw-jaggery-powder','Jaggery powder','jaggery-powder'],['cut-turmeric','Turmeric 250 g','turmeric'],['cut-chilli','Chilli 100 g','chilli'],
 ['cut-ginger','Ginger 200 g','ginger'],['cut-jaggery','Jaggery 1 kg','jaggery'],['cut-jaggery-powder','Powder 500 g','jaggery-powder'],['cut-basmati','Basmati 5 kg','basmati']];
const countdown=()=>`<section class="wrap save-on"><h2 class="mid">Farm-grown staples for<br>every Indian kitchen</h2>
 <ul class="ticks">${STAPLES.map(s=>`<li>${s}</li>`).join('')}</ul>
 <div class="deal"><div class="clock"><small>Countdown is on</small><h3>Save on kitchen bundles</h3><div id="timer" role="timer" aria-label="Sample offer countdown"></div><a class="pill white-btn" href="#offers">Shop the sale</a><em>Sample timer</em>
  <div class="stack"><img src="img/cut-turmeric.webp" alt=""><img src="img/cut-chilli.webp" alt=""></div></div>
 <div class="picktiles">${TILE.map(([f,n,id])=>`<a href="#p-${id}"><img src="img/${f}.webp" alt="" loading="lazy"><span>${n}</span></a>`).join('')}</div></div></section>`;
const INTRO=[['turmeric','Everyday spice','Turmeric','#dde4ea'],['chilli','For tadka','Chilli Flakes','#e6dbc6'],['ginger','For chai','Ginger Powder','#dae5dd'],['jaggery','Festive pick','Jaggery Cubes','#e2d4ce'],['jaggery-powder','Easy to use','Jaggery Powder','#e8e3d8'],['basmati','Just arrived','Basmati Rice','#dde4ea']];
const introducing=()=>`<section class="wrap intro-cards"><p class="eyebrow">We’re introducing</p><h2 class="mid">Spices, jaggery and rice,<br>farmed with care for your pantry</h2>
 <div class="slider"><button class="side prev" data-row="needs" data-dir="-1" aria-label="Scroll left">‹</button><div class="row needs" id="needs">${INTRO.map(([i,t,n,bg])=>`<a href="#p-${i}" style="background:${bg}"><small>${t}</small><img src="img/cut-${i}.webp" alt="" loading="lazy"><h3>${n}</h3><span class="pill">Shop now</span></a>`).join('')}</div><button class="side next" data-row="needs" data-dir="1" aria-label="Scroll right">›</button></div></section>`;
const bundles=()=>`<section class="wrap banners" id="bundles">${COMBOS.map((c,x)=>{const[f,n]=comboSum(c);return `<article class="banner b${x}"><div><small>${c.name}</small><h3>${x?'Jaggery cubes and powder, together':'Turmeric and chilli, together'}</h3><p><b>${rs(n)}</b> <s>${rs(f)}</s></p><button class="pill" data-combo="${c.id}">Add bundle</button></div><div class="pics">${c.items.map(i=>`<img src="img/cut-${i}.webp" alt="${P(i).name}" loading="lazy">`).join('')}</div><span class="roundel">Save<b>${c.off}%</b></span></article>`}).join('')}</section>`;
const FAQ=[['What goes into each pack?','Each spice pack holds one ingredient. Check the final pack label before relying on this.'],['How is delivery charged?','Sample terms: free above ₹499, otherwise ₹49.'],['How can I pay?','The demo checkout shows UPI and cash on delivery. No money is taken.'],['How should I store spices and jaggery?','Keep them in airtight containers, away from moisture and sunlight.']];
const faq=()=>`<section class="wrap faq"><div><h2>Discover more<br>in our FAQs</h2><p>Have another question? Get in touch with our team.</p><button class="pill" data-contact>Contact us</button></div><div>${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`;
const FEATS=[['turmeric','Single Ingredient','One ingredient in every spice pack.','c-spices'],['jaggery','From Our Farms','Grown with sustainable farming.','c-sweet'],['chilli','No Added Chemicals','As stated on every PureLand pack.','p-chilli'],['basmati','Free Delivery','On orders above ₹499 (sample).','shop']];
const features=()=>`<section class="wrap feats">${FEATS.map(([i,t,d,h])=>`<div><img src="img/raw-${i}.webp" alt="" loading="lazy"><h3>${t}</h3><p>${d}</p><a href="#${h}">Discover more ›</a></div>`).join('')}</section>`;

const favGrid=()=>PRODUCTS.filter(p=>fav==='all'||p.cat===fav).map(card).join('');

function home(){return `
<div class="wrap lead">
 <aside class="topcats"><h2>Top categories</h2><div>${PRODUCTS.map(p=>`<a href="#p-${p.id}"><img src="img/${p.id}.jpg" alt=""><span>${p.name.replace(' Powder',' powder').replace('Red Chilli Flakes','Chilli flakes')}</span></a>`).join('')}</div></aside>
 <div class="heroside">
  <section class="hero" aria-roledescription="carousel" aria-label="Featured"><div class="slides">${SLIDES.map((s,i)=>`<div class="slide${s.light?' light':''}" style="--bg:${s.bg}"><img src="img/${s.img}.jpg" alt=""><div><small>${s.tag}</small><h${i?2:1}>${s.title}</h${i?2:1}><a class="pill" href="#${s.href}">${s.cta}</a></div></div>`).join('')}</div>
   <div class="dots">${SLIDES.map((_,i)=>`<button data-slide="${i}" aria-label="Show slide ${i+1}"></button>`).join('')}</div></section>
  <div class="tiles">${TILES.map(([h,i,n,s,bg])=>`<a href="#${h}" style="background:${bg}"><span><b>${n}</b><small>${s}</small></span><img src="img/${i}.jpg" alt=""></a>`).join('')}</div>
 </div>
</div>
<section class="wrap">${head('New arrivals',`<a href="#shop" class="more">Shop all ›</a>${arrows('arrivals')}`)}<div class="row" id="arrivals">${[...PRODUCTS].sort((a,b)=>(b.badge==='New')-(a.badge==='New')).map(card).join('')}</div></section>
${countdown()}
${introducing()}
<section class="wrap">${head('Customer favourites',`<div class="chips" role="group" aria-label="Filter favourites">${[['all','All'],...Object.entries(CATS)].map(([k,n])=>`<button data-fav="${k}" aria-pressed="${fav===k}">${n}</button>`).join('')}</div>`)}<div class="grid" id="favs">${favGrid()}</div></section>
${bundles()}
${faq()}
${features()}
<section class="wrap"><div class="cross"><div><h2>Also from PureLand: lease farmland</h2><p>Browse sample land listings by district, water and soil.</p></div><a class="btn" href="#land">Explore farmland</a></div></section>
<section class="wrap"><div class="news"><div><h2>Offers and harvest news</h2><p>Demo form: nothing is saved or sent.</p></div><form id="news"><input type="email" required placeholder="Your email address" aria-label="Email address"><button class="pill">Sign up</button></form></div></section>`}

function listing(cat){
 let l=PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(p.name+' '+CATS[p.cat]).toLowerCase().includes(query));
 if(sort==='low')l.sort((a,b)=>a.price-b.price); if(sort==='high')l.sort((a,b)=>b.price-a.price);
 return `<div class="wrap"><p class="crumb"><a href="#home">Home</a> / ${cat?CATS[cat]:'All products'}</p>
 <div class="intro"><h1>${cat?CATS[cat]:'All products'}</h1><p>${BLURB[cat]}</p></div>
 <div class="tiles promo">${TILES.map(([h,i,n,s,bg])=>`<a href="#${h}" style="background:${bg}"><span><b>${n}</b><small>${s}</small></span><img src="img/${i}.jpg" alt=""></a>`).join('')}</div>
 <div class="toolbar"><div class="chips">${[['shop','','All'],['c-spices','spices','Spices'],['c-sweet','sweet','Jaggery'],['c-rice','rice','Rice']].map(([h,k,n])=>`<a href="#${h}" ${k===cat?'aria-current="page"':''}>${n}</a>`).join('')}</div>
 <label>Sort <select id="sort">${[['featured','Featured'],['low','Price: low to high'],['high','Price: high to low']].map(([v,n])=>`<option value="${v}"${v===sort?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <p class="found">${l.length} product${l.length===1?'':'s'}${query?` for “<span id="term"></span>” <button class="link" data-clear>Clear search</button>`:''}</p>
 ${l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<p class="empty">Nothing matches. Try “turmeric” or “rice”.</p>'}</div>`}

function product(p){
 const pair=COMBOS.find(c=>c.items.includes(p.id)), others=(pair?pair.items.filter(i=>i!==p.id):[]).concat(PRODUCTS.filter(x=>x.id!==p.id&&!(pair&&pair.items.includes(x.id))).map(x=>x.id)).slice(0,3);
 return `<div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#c-${p.cat}">${CATS[p.cat]}</a> / ${p.name}</p>
 <div class="pdp">
  <div class="gallery"><div class="thumbs">${[['Full pack','50% 50%',1],['Label close-up','50% 30%',2],['Contents close-up','50% 78%',2.2]].map(([n,pos,z],i)=>`<button data-view="${pos}" data-zoom="${z}" aria-label="${n}" aria-pressed="${!i}"><img src="img/${p.id}.jpg" alt="" style="object-position:${pos};transform:scale(${z});transform-origin:${pos}"></button>`).join('')}</div>
   <div class="main"><img id="mainimg" src="img/${p.id}.jpg" alt="${p.name} pack"></div></div>
  <div class="info">
   <h1>${p.name}, ${p.weight}</h1><p class="meta">PureLand.Farm · <a href="#c-${p.cat}">${CATS[p.cat]}</a></p>
   <p class="big">${price(p)}</p><small>${rs(Math.round(p.price/p.grams*1000))}/kg · sample price</small>
   <p>${p.desc}</p>
   <p class="lbl">How many packs</p><div class="packs" role="group" aria-label="Number of packs">${[1,2,3].map(n=>`<button data-pack="${n}" aria-pressed="${n===1}">${n} pack${n>1?'s':''}<small>${rs(p.price*n)}</small></button>`).join('')}</div>
   <div class="buy"><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><output id="qv">1</output><button data-q="1" aria-label="Increase">+</button></div><button class="pill soft" data-add="${p.id}" data-useq>Add to cart</button></div>
   <button class="pill wide" data-buy="${p.id}">Buy it now</button>
   <ul class="assure"><li>Free delivery above ₹499, otherwise ₹49</li><li>Pay by UPI or cash on delivery (demo)</li></ul>
   ${pair?`<div class="offer"><b>Save ${pair.off}% as a bundle</b><span>${pair.name}: ${pair.items.map(i=>P(i).name).join(' + ')}</span><button class="link" data-combo="${pair.id}">Add bundle</button></div>`:''}
   <h2 class="sm">Goes well with</h2><div class="match">${others.map(i=>`<div><a href="#p-${i}"><img src="img/${i}.jpg" alt=""><span><b>${P(i).name}</b>${rs(P(i).price)}</span></a><button data-add="${i}" aria-label="Add ${P(i).name}">+</button></div>`).join('')}</div>
  </div>
  <div class="acc"><details open><summary>About this product</summary><p>${p.desc} Store in an airtight container, away from moisture and sunlight.</p></details>
   <details><summary>Ingredients</summary><p>${p.cat==='sweet'?'Sugarcane jaggery.':p.cat==='rice'?'Basmati rice.':p.name+'.'} Confirm against the final pack label.</p></details>
   <details><summary>Delivery and returns</summary><p>Sample terms: free delivery above ₹499, otherwise ₹49. Return policy to be confirmed.</p></details></div>
 </div></div>
 <div class="stick"><span><b>${p.name}</b>${rs(p.price)} · ${p.weight}</span><button class="pill" data-add="${p.id}" data-useq>Add to cart</button></div>`}

function totals(){
 const sub=Object.entries(cart).reduce((s,[i,q])=>s+P(i).price*q,0);
 const save=COMBOS.reduce((s,c)=>{const n=Math.min(...c.items.map(i=>cart[i]||0)),[f,d]=comboSum(c);return s+n*(f-d)},0);
 const ship=!sub||sub-save>=FREE_SHIP?0:SHIP; return{sub,save,ship,total:sub-save+ship}}
const summary=t=>`<dl><dt>Subtotal</dt><dd>${rs(t.sub)}</dd>${t.save?`<dt class="save">Bundle discount</dt><dd class="save">−${rs(t.save)}</dd>`:''}<dt>Delivery</dt><dd>${t.ship?rs(t.ship):'Free'}</dd><dt class="total">Total</dt><dd class="total">${rs(t.total)}</dd></dl>`;

function checkout(){
 if(!Object.keys(cart).length)return `<div class="wrap empty box"><h1>Your cart is empty</h1><a class="pill" href="#shop">Start shopping</a></div>`;
 const f=(l,a)=>`<label>${l}<input required autocomplete="off" ${a}></label>`;
 return `<div class="wrap"><h1>Checkout</h1><p class="note">Demo only. Use made-up details. Nothing is sent or charged.</p><div class="pay"><form id="order">
 ${f('Full name','')}${f('Mobile number','type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" title="10 digits, starting 6 to 9"')}
 ${f('PIN code','inputmode="numeric" pattern="[1-9][0-9]{5}" maxlength="6" title="6 digits"')}${f('House, street and area','')}${f('City','')}${f('State','')}
 <fieldset><legend>Payment</legend><label><input type="radio" name="pay" checked> UPI</label><label><input type="radio" name="pay"> Cash on delivery</label></fieldset>
 <button class="pill wide">Place demo order</button></form>
 <div class="box"><h2>Order summary</h2>${Object.entries(cart).map(([i,q])=>`<p class="line"><img src="img/${i}.jpg" alt=""><span>${P(i).name} × ${q}</span><b>${rs(P(i).price*q)}</b></p>`).join('')}${summary(totals())}</div></div></div>`}

function drawCart(){
 const e=Object.entries(cart), t=totals(), after=t.sub-t.save, n=e.reduce((s,[,q])=>s+q,0);
 $$('.count').forEach(c=>{c.textContent=n;c.hidden=!n});
 $('#drawer').innerHTML=`<div class="dhead"><h2>Your cart (${n})</h2><button data-close aria-label="Close cart">✕</button></div>`+(e.length?
 `<div class="ship"><p>${after<FREE_SHIP?`Add <b>${rs(FREE_SHIP-after)}</b> for free delivery`:'You have free delivery'}</p><div class="meter"><i style="width:${Math.min(100,after/FREE_SHIP*100)}%"></i></div></div>
 <div class="items">${e.map(([i,q])=>`<div class="item"><img src="img/${i}.jpg" alt=""><div><b>${P(i).name}</b><small>${P(i).weight} · ${rs(P(i).price)}</small><div class="qty"><button data-c="${i}" data-d="-1" aria-label="Decrease">−</button><output>${q}</output><button data-c="${i}" data-d="1" aria-label="Increase">+</button></div></div><button class="link" data-c="${i}" data-d="0">Remove</button></div>`).join('')}</div>
 <div class="dfoot">${summary(t)}<a class="pill wide" href="#checkout" data-close>Checkout</a></div>`:`<div class="empty"><p>Your cart is empty.</p><a class="pill" href="#shop" data-close>Start shopping</a></div>`);
 try{localStorage.setItem('plm-cart',JSON.stringify(cart))}catch(_){}}
let opener;
function openCart(o){const d=$('#drawer'),was=d.classList.contains('open');if(o===was)return;
 d.classList.toggle('open',o);d.inert=!o;$('#shade').hidden=!o;document.body.style.overflow=o?'hidden':'';
 if(o){opener=document.activeElement;d.querySelector('[data-close]').focus()}else opener?.focus?.({preventScroll:true})}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2000)}
function add(i,n=1){cart[i]=Math.min(20,(cart[i]||0)+n)}
function setQty(n){n=Math.max(1,Math.min(20,n));$('#qv').textContent=n;$$('[data-pack]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pack===n))}

function paintSlide(){$$('[data-slide]').forEach((d,i)=>d.setAttribute('aria-current',i===slide))}
function go(i){const t=$('.slides');if(!t)return;slide=(i+SLIDES.length)%SLIDES.length;t.scrollTo({left:slide*t.clientWidth,behavior:reduce?'auto':'smooth'});paintSlide()}

function tick(){const e=$('#timer');if(!e)return;const n=new Date(),end=new Date(n);end.setDate(n.getDate()+(7-n.getDay())%7);end.setHours(23,59,59,0);
 const s=Math.max(0,(end-n)/1000|0);e.innerHTML=[s/86400|0,s/3600%24|0,s/60%60|0,s%60].map(v=>`<b>${String(v).padStart(2,'0')}</b>`).join('<i>:</i>')}

const io='IntersectionObserver'in window&&!reduce?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'}):null;
function render(scroll=true){
 const h=location.hash.slice(1)||'home', p=h.startsWith('p-')&&P(h.slice(2)), cat=h.startsWith('c-')&&CATS[h.slice(2)]?h.slice(2):'';
 app.innerHTML=isLand(h)?landView(h):p?product(p):cat||h==='shop'?listing(cat):h==='checkout'?checkout():h==='done'?`<div class="wrap empty box"><div class="tick">✓</div><h1>Demo order placed</h1><p>No payment was taken and nothing will be shipped.</p><a class="pill" href="#home">Back to home</a></div>`:home();
 if($('#term'))$('#term').textContent=query;
 landChrome();
 document.body.dataset.page=app.querySelector('.stick')?'product':h;
 $$('header nav a,.tabs a').forEach(a=>a.toggleAttribute('data-on',a.hash==='#'+h));
 slide=0;const t=$('.slides');if(t){paintSlide();t.addEventListener('scroll',()=>{const i=Math.round(t.scrollLeft/t.clientWidth);if(i!==slide){slide=i;paintSlide()}},{passive:true})}
 tick();
 if(scroll){scrollTo(0,0);if(h==='offers')$('#bundles').scrollIntoView();if(h==='land-how')$('#how').scrollIntoView();
  if(io&&h==='home')$$('#app>section').forEach(s=>{if(s.getBoundingClientRect().top>innerHeight){s.classList.add('rise');io.observe(s)}})}}

const ANN=['Free delivery on orders above ₹499','Save 10% on kitchen and jaggery bundles','Straight from our farms'];let ann=0;
function announce(d){if(mode==='land')return;ann=(ann+d+ANN.length)%ANN.length;$('#ann').textContent=ANN[ann]}
const clearSearch=()=>{query='';$('#q').value='';$('#scat').value=''};

document.addEventListener('click',ev=>{
 const b=ev.target.closest('button,a,#shade');if(!b)return;const d=b.dataset;
 if('ann'in d)announce(+d.ann);
 if('open'in d)openCart(true);
 if('close'in d)openCart(false);
 if('contact'in d)toast('Demo: the contact form is not connected yet');
 if('search'in d){scrollTo({top:0});$('#q').focus()}
 if('top'in d)scrollTo({top:0,behavior:reduce?'auto':'smooth'});
 if(b.matches('header nav a,.chips a,.tabs a,.tiles a')){clearSearch();if(b.hash===location.hash)render()}
 if(d.slide!==undefined)go(+d.slide);
 if(d.row){const r=$('#'+d.row);r.scrollBy({left:+d.dir*r.clientWidth*.8,behavior:reduce?'auto':'smooth'})}
 if(d.fav){fav=d.fav;$$('[data-fav]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#favs').innerHTML=favGrid()}
 if(d.view){const m=$('#mainimg');m.style.objectPosition=m.style.transformOrigin=d.view;m.style.transform=`scale(${d.zoom})`;$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(d.pack)setQty(+d.pack);
 if(d.q)setQty(+$('#qv').textContent+ +d.q);
 if(d.add){add(d.add,'useq'in d?+$('#qv').textContent:1);drawCart();toast(P(d.add).name+' added to cart')}
 if(d.buy){add(d.buy,+$('#qv').textContent);drawCart();location.hash='checkout'}
 if(d.combo){COMBOS.find(c=>c.id===d.combo).items.forEach(i=>add(i));drawCart();openCart(true)}
 if(d.c){const q=+d.d?cart[d.c]+ +d.d:0;q>0?cart[d.c]=Math.min(20,q):delete cart[d.c];drawCart();$('#drawer [data-close]').focus();if(location.hash==='#checkout')render(false)}
 if('clear'in d){clearSearch();render(false)}
});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;render(false)}});
document.addEventListener('submit',e=>{e.preventDefault();
 if(e.target.id==='search'&&!isLand(location.hash.slice(1))){query=$('#q').value.trim().toLowerCase();const c=$('#scat').value,h=c?'c-'+c:'shop';document.activeElement.blur();location.hash==='#'+h?render():location.hash=h}
 if(e.target.id==='news'){e.target.innerHTML='<p><b>Thanks.</b> This is a demo, so your email was not saved.</p>'}
 if(e.target.id==='order'){const b=e.target.querySelector('.pill');if(b.disabled)return;b.disabled=true;b.textContent='Placing order…';setTimeout(()=>{if(location.hash!=='#checkout')return;cart={};drawCart();location.hash='done'},900)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openCart(false)});
addEventListener('hashchange',()=>{openCart(false);render()});
addEventListener('resize',()=>{const t=$('.slides');t?.scrollTo({left:slide*t.clientWidth})});
setInterval(tick,1000);
if(!reduce)setInterval(()=>{const h=$('.hero');if(h&&!document.hidden&&!h.matches(':hover,:focus-within'))go(slide+1);announce(1)},6000);
drawCart();render();
