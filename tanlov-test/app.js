(function(){
const C=window.APP_CONFIG, API=window.API;
const $=(s,r=document)=>r.querySelector(s);
const app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L='ABCDE';
let ME=null, DATA=null, CATS=null, PROG=null;

$('#brandName').textContent=C.brand;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200)}
const IC={
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>'
};
(function(){const t=window.Telegram&&Telegram.WebApp;if(t&&t.initData){t.ready();t.expand();if(!localStorage.getItem('tt_theme'))document.documentElement.dataset.theme=t.colorScheme==='dark'?'dark':'light'}})();
const theme=()=>document.documentElement.dataset.theme||'light';
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('tt_theme',t)}catch(e){};const m=document.querySelector('meta[name=theme-color]');m&&(m.content=t==='dark'?'#0E1730':'#16244A');renderBar()}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),sp=document.createElement('span');sp.className='ripple';sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(sp);setTimeout(()=>sp.remove(),600)});
const ring=(pct,label,sub)=>`<div class="ring-wrap"><div class="ring" data-p="${Math.round(pct)}"></div><div class="label"><div><b data-count="${label}">${label}</b>${sub?`<small>${sub}</small>`:''}</div></div></div>`;
function animate(){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    app.querySelectorAll('.ring[data-p]').forEach(r=>r.style.setProperty('--p',r.dataset.p));
    app.querySelectorAll('[data-w]').forEach(el=>el.style.width=el.dataset.w);
    app.querySelectorAll('b[data-count]').forEach(el=>{const raw=el.dataset.count,m=raw.match(/^(\d+)(.*)$/);if(!m||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const end=+m[1],suf=m[2],t0=performance.now();
      const step=t=>{const k=Math.min(1,(t-t0)/900),v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
  }));
}
function paint(html,cls='enter'){app.className=cls;app.innerHTML=html;animate()}
const fmtDate=t=>t?new Date(t).toLocaleDateString('ru-RU'):'—';

/* ---------- data ---------- */
function loadData(){
  if(DATA) return Promise.resolve(DATA);
  return API.quiz().then(Q=>{
    {DATA=Q.data;CATS=Q.cats||[];DATA.forEach(p=>p.qs.forEach((q,i)=>{q.gid=p.id+':'+i;q.part=p}));CATS.forEach(c=>c.points.forEach(pt=>pt.gids.forEach(g=>{const q=byGid(g);if(q){q.cat=c;q.pt=pt}})));return DATA}
  });
}
const byGid=gid=>{const [p,i]=gid.split(':');const part=DATA.find(x=>x.id===p);return part&&part.qs[+i]};
function loadProg(){try{PROG=JSON.parse(localStorage.getItem(API.progressKey(ME.id)))||{}}catch(e){PROG={}}PROG.ans=PROG.ans||{};PROG.opt=PROG.opt||{shuffle:false}}
function saveProg(){localStorage.setItem(API.progressKey(ME.id),JSON.stringify(PROG))}
function gStats(gids){let ok=0,bad=0;gids.forEach(g=>{const a=PROG.ans[g];if(a===undefined)return;a===byGid(g).a?ok++:bad++});return {ok,bad,total:gids.length}}
function partStats(p){return gStats(p.qs.map(q=>q.gid))}
const AB={msi:'МСИ',mjt:'МЖтК',kon:'Конст',mk:'МК',ek:'ЕК',krim:'Крим',other:'Бошқа'};
const ab=c=>AB[c.id]||c.code||'•';
const catGids=c=>c.points.flatMap(p=>p.gids);

/* seeded option order */
function order(q){
  const n=q.o.length, idx=[...Array(n).keys()];
  if(!PROG.opt.shuffle) return idx;
  let h=0;for(const c of q.gid)h=(h*31+c.charCodeAt(0))>>>0;
  for(let i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;const j=h%(i+1);[idx[i],idx[j]]=[idx[j],idx[i]]}
  return idx;
}

/* ---------- top bar ---------- */
function renderBar(){
  const r=$('#barRight');
  const tb=`<button class="btn-ghost-dark icon-btn" id="themeBtn" aria-label="${theme()==='dark'?'Ёруғ мавзу':'Қоронғи мавзу'}" title="Мавзу">${theme()==='dark'?IC.sun:IC.moon}</button>`;
  if(!ME){r.innerHTML=tb;$('#themeBtn').onclick=()=>setTheme(theme()==='dark'?'light':'dark');return}
  r.innerHTML=tb+`<span class="who">${esc(ME.name)}</span><a class="btn-ghost-dark" href="#/account" style="text-decoration:none">Аккаунт</a><button class="btn-ghost-dark" id="outBtn">Чиқиш</button>`;
  $('#themeBtn').onclick=()=>setTheme(theme()==='dark'?'light':'dark');
  $('#outBtn').onclick=async()=>{await API.logout();ME=null;location.hash='#/';route()};
}

/* ---------- auth ---------- */
function viewAuth(mode='login'){
  const total='1 000+';
  app.className='enter';app.innerHTML=`
  <section class="auth">
    <div class="pitch">
      <h1>Юристлар учун<br>тестлар</h1>
      <p class="lead">${total} савол: жиноят ва жиноят-процессуал ҳуқуқ, фуқаролик, маъмурий ва меҳнат ҳуқуқи, криминалистика. Ҳар бир жавобдан кейин тўғри вариант ва қонун моддаси асосидаги изоҳ чиқади.</p>
      <ul>
        <li><span><b>Хато қилсангиз</b>, вариант қизил бўлади, тўғри жавоб яшил билан кўрсатилади.</span></li>
        <li><span><b>Натижалар сақланади</b>: хатолар устида алоҳида ишлаш мумкин.</span></li>
        <li><span><b>Обуна:</b> ${esc(C.price)} / ${esc(C.period)}. Бир аккаунт – битта қурилма.</span></li>
      </ul>
      <div class="sample">«Суд ушлаб турилган шахсга жарима тайинлашда ушлаб туришнинг бир кунини базавий ҳисоблаш миқдорининг қанча қисмига тенглаштиради?» — жавоби ва изоҳи платформа ичида.</div>
    </div>
    <div class="panel">
      <div class="tabs" role="tablist">
        <button role="tab" aria-selected="${mode==='login'}" data-m="login">Кириш</button>
        <button role="tab" aria-selected="${mode==='reg'}" data-m="reg">Рўйхатдан ўтиш</button><span class="glide"></span>
      </div>
      <form id="authForm" novalidate>
        ${mode==='reg'?`<div class="field"><label for="f-name">Исм-шариф</label><input id="f-name" autocomplete="name" required></div>`:''}
        <div class="field"><label for="f-login">Логин (телефон ёки ном)</label><input id="f-login" autocomplete="username" required></div>
        <div class="field"><label for="f-pass">Парол</label><input id="f-pass" type="password" autocomplete="${mode==='reg'?'new-password':'current-password'}" required></div>
        ${mode==='reg'?`<label class="check"><input type="checkbox" id="f-agree"><span><a href="#/offer" target="_blank">Оммавий оферта</a> ва <a href="#/rules" target="_blank">Фойдаланиш қоидалари</a> билан танишдим, уларга розиман</span></label>`:''}
        <p class="err" id="authErr"></p>
        <button class="btn" style="width:100%" type="submit">${mode==='reg'?'Аккаунт яратиш':'Кириш'}</button>
        <p class="muted" style="font-size:13px;margin:14px 0 0">Аккаунт биринчи кирилган қурилмага боғланади. Логинни бошқага бериб бўлмайди.</p>
      </form>
    </div>
  </section>`;
  glide(app.querySelector('.tabs'));
  app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>viewAuth(b.dataset.m));
  $('#authForm').onsubmit=async e=>{
    e.preventDefault(); const err=$('#authErr'); err.textContent='';
    try{
      const d={login:$('#f-login').value,password:$('#f-pass').value,name:$('#f-name')?.value,consent:!!$('#f-agree')?.checked};
      if(mode==='reg'&&!$('#f-agree').checked){err.textContent='Рўйхатдан ўтиш учун оферта ва қоидаларга розилик белгисини қўйинг.';return}
      if(mode!=='reg'){try{await API.adminLogin(d.login,d.password);location.hash='#/admin';return}catch(e){}}
      ME=mode==='reg'?await API.register(d):await API.login(d);
      ME=await API.me(); toast(mode==='reg'?'Аккаунт яратилди':'Хуш келибсиз'); route();
    }catch(x){err.textContent=x.message}
  };
}

/* ---------- legal docs ---------- */
function viewDoc(k){
  const d=(window.LEGAL_DOCS||{})[k]; if(!d){location.hash='#/';return}
  paint(`<article class="doc panel">
    <nav class="crumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>${esc(d.title)}</span></nav>
    <h1>${esc(d.title)}</h1><p class="muted">${esc(d.sub)}</p>
    <div class="doc-body">${d.body}</div>
    <p class="muted" style="margin-top:28px">${k==='rules'?'<a href="#/offer">Оммавий офертани ўқиш</a>':'<a href="#/rules">Фойдаланиш қоидаларини ўқиш</a>'}</p>
  </article>`);
}

/* ---------- Telegram: биринчи кириш ---------- */
function viewTgConsent(name){
  app.className='enter';app.innerHTML=`
  <section class="panel" style="max-width:520px;margin:0 auto">
    <h1>TestMaster2026</h1>
    <p class="lead" style="font-size:16px">Юристлар учун тестлар. Аккаунт Telegram профилингизга ва шу қурилмага боғланади, парол керак эмас.</p>
    <form id="tgf" novalidate>
      <div class="field"><label for="tg-name">Исм-шариф</label><input id="tg-name" value="${esc(name||'')}" autocomplete="name"></div>
      <label class="check"><input type="checkbox" id="tg-agree"><span><a href="#/offer">Оммавий оферта</a> ва <a href="#/rules">Фойдаланиш қоидалари</a> билан танишдим, уларга розиман</span></label>
      <p class="err" id="tge"></p>
      <button class="btn" style="width:100%" type="submit">Давом этиш</button>
    </form>
  </section>`;
  $('#tgf').onsubmit=async e=>{e.preventDefault();const er=$('#tge');er.textContent='';
    if(!$('#tg-agree').checked){er.textContent='Давом этиш учун оферта ва қоидаларга розилик белгисини қўйинг.';return}
    if(!$('#tg-name').value.trim()){er.textContent='Исм-шарифингизни ёзинг.';return}
    try{ME=await API.tgLogin(true,$('#tg-name').value.trim());toast('Аккаунт яратилди');route()}catch(x){er.textContent=x.message}};
}

/* ---------- account / payment ---------- */
function statusPill(s){
  const m={pending:['pending','Фаоллаштиришни кутмоқда'],active:['active','Фаол'],expired:['blocked','Муддати тугаган'],blocked:['blocked','Блокланган']}[s]||['','—'];
  return `<span class="pill ${m[0]}">${m[1]}</span>`;
}
function viewAccount(){
  const active=ME.status==='active';
  app.className='enter';app.innerHTML=`
  <h1>${active?'Аккаунт':'Аккаунтни фаоллаштиринг'}</h1>
  <div class="status-row">${statusPill(ME.status)}
    ${active?`<span class="muted">Обуна ${fmtDate(ME.expiresAt)} гача</span>`:''}
    <span class="muted">Қурилма: ${esc(ME.deviceLabel||'')} (${esc(ME.deviceId)})</span></div>
  ${active?`<p><a class="btn" href="#/">Тестларга ўтиш</a></p>`:''}
  <div class="pay">
    <div class="panel">
      <h2>1. Обуна тўловини қилинг</h2>
      <p class="muted" style="margin:0">Нархи: <b style="color:var(--ink)">${esc(C.price)}</b> / ${esc(C.period)}</p>
      <p class="card-num" id="cardNum">${esc(C.cardNumber)}</p>
      <p class="muted" style="margin:0 0 14px">${esc(C.cardHolder)}</p>
      <button class="btn secondary small" id="copyCard">Карта рақамини нусхалаш</button>
      <ol class="steps" style="margin-top:18px">
        <li>Click, Payme ёки банк иловаси орқали картага пул ўтказинг.</li>
        <li>Тўлов чекининг скриншотини ёнда юкланг.</li>
        <li>Админ чекни текшириб, аккаунтингизни фаоллаштиради.</li>
      </ol>
    </div>
    <div class="panel">
      <h2>2. Чекни юборинг</h2>
      <label class="drop" id="drop" tabindex="0">
        <input type="file" id="chequeFile" accept="image/*" hidden>
        <span id="dropText">${ME.hasCheque?'Чек юборилган. Янгисини юклаш учун шу ерни босинг.':'Чек расмини танланг ёки шу ерга ташланг'}</span>
        <img id="prev" alt="" hidden>
      </label>
      <p class="err" id="payErr"></p>
      <button class="btn" id="sendCheque" style="width:100%" disabled>Чекни юбориш</button>
      <p class="muted" style="font-size:14px;margin:14px 0 0">Ёки чекни Telegram орқали юборинг: <a href="https://t.me/${esc(C.telegram)}" target="_blank" rel="noopener">@${esc(C.telegram)}</a>. Хабарда логинингизни ёзинг: <b>${esc(ME.login)}</b></p>
    </div>
  </div>`;
  $('#copyCard').onclick=async()=>{const v=C.cardNumber.replace(/\s/g,'');let ok=false;
    try{await navigator.clipboard.writeText(v);ok=true}catch(e){}
    if(!ok){const t=document.createElement('textarea');t.value=v;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(e){}t.remove()}
    toast(ok?'Карта рақами нусхаланди':'Рақамни қўлда нусхаланг: '+C.cardNumber)};
  let dataUrl=null;
  const pick=async f=>{
    if(!f||!f.type.startsWith('image/')){$('#payErr').textContent='Расм файлини танланг (JPG, PNG).';return}
    $('#payErr').textContent='';
    dataUrl=await shrink(f); const img=$('#prev'); img.src=dataUrl; img.hidden=false;
    $('#dropText').textContent=f.name; $('#sendCheque').disabled=false;
  };
  $('#chequeFile').onchange=e=>pick(e.target.files[0]);
  const drop=$('#drop');
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};
  drop.ondragleave=()=>drop.classList.remove('over');
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');pick(e.dataTransfer.files[0])};
  drop.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#chequeFile').click()}};
  $('#sendCheque').onclick=async()=>{
    try{ME=await API.uploadCheque(dataUrl);ME=await API.me();toast('Чек юборилди. Фаоллаштиришни кутинг.');viewAccount()}
    catch(x){$('#payErr').textContent=x.message}
  };
}
function shrink(file){
  return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
    const m=1100,s=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');
    c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.75))};im.src=r.result};r.readAsDataURL(file)});
}

/* ---------- shared ---------- */
function glide(box){
  if(!box)return; const g=box.querySelector('.glide'), a=box.querySelector('[aria-selected=true]'); if(!g||!a)return;
  const place=()=>{g.style.left=a.offsetLeft+'px';g.style.width=a.offsetWidth+'px'};
  g.style.transition='none';place();requestAnimationFrame(()=>g.style.transition='');
}
function moveGlide(box,btn){const g=box.querySelector('.glide');box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b===btn));g.style.left=btn.offsetLeft+'px';g.style.width=btn.offsetWidth+'px'}
const meter=s=>`<div class="meter"><i class="g" style="width:0" data-w="${s.ok*100/s.total}%"></i><i class="r" style="width:0" data-w="${s.bad*100/s.total}%"></i></div>`;
const plural=(n,w)=>`${n} ${w}`;

/* ---------- home ---------- */
function viewHome(){
  const all=DATA.flatMap(p=>p.qs.map(q=>q.gid)); const st=gStats(all);
  const uniq=CATS.reduce((a,c)=>a+c.count,0);
  const done=st.ok+st.bad, pct=done?Math.round(st.ok*100/done):0;
  const tab=PROG.opt.tab||'cats';
  const last=PROG.last&&PROG.last.hash?PROG.last:null;
  paint(`
  <section class="hero">
    ${ring(pct,pct+'%','аниқлик')}
    <div><h1>Салом, ${esc(ME.name.split(' ')[0])}</h1><p>${uniq} та ноёб савол, ${CATS.length} та йўналиш. Пункт танланг ва бошланг.</p></div>
    <div class="stats">
      <div><b data-count="${done}">${done}</b><span>ечилди</span></div>
      <div><b data-count="${st.ok}" style="color:#7FE0AE">${st.ok}</b><span>тўғри</span></div>
      <div><b data-count="${st.bad}" style="color:#FF9D93">${st.bad}</b><span>хато</span></div>
    </div>
  </section>
  ${last?`<a class="resume" href="${esc(last.hash)}"><div><small>Давом эттириш</small><b>${esc(last.title)}</b> <span class="muted">· ${last.i+1}-савол</span></div><span class="go">${IC.arrow}</span></a>`:''}
  <div class="seg-row">
    <div class="seg" role="tablist" id="seg">
      <button role="tab" data-t="cats" aria-selected="${tab==='cats'}">Йўналишлар</button>
      <button role="tab" data-t="files" aria-selected="${tab==='files'}">Файллар бўйича</button>
      <button role="tab" data-t="quick" aria-selected="${tab==='quick'}">Тезкор машқ</button>
      <span class="glide"></span>
    </div>
    <label class="switch"><input type="checkbox" id="shuf" ${PROG.opt.shuffle?'checked':''}><i></i>Вариантларни аралаштириш</label>
  </div>
  <div id="tabBody"></div>`);
  const seg=$('#seg'); glide(seg);
  const body=$('#tabBody');
  const show=t=>{PROG.opt.tab=t;saveProg();body.innerHTML=tabHtml(t,st);body.className='enter';animate()};
  show(tab);
  seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{moveGlide(seg,b);show(b.dataset.t)});
  $('#shuf').onchange=e=>{PROG.opt.shuffle=e.target.checked;saveProg();toast(e.target.checked?'Вариантлар аралаштирилади':'Вариантлар асл тартибда')};
}
function tabHtml(t,st){
  if(t==='files') return `<div class="parts">${DATA.map(p=>{const s=partStats(p);return `
    <a class="part" href="#/part/${p.id}">
      <div><h3>${esc(p.title)}</h3><div class="src">${p.qs.length} та савол</div></div>
      <div class="nums">${s.ok+s.bad}/${s.total} · <span style="color:var(--ok)">${s.ok}</span> / <span style="color:var(--bad)">${s.bad}</span></div>
      ${meter(s)}
    </a>`}).join('')}</div>`;
  if(t==='quick') return `<div class="quick">
    <a class="qcard" href="#/mix"><b>Тасодифий 30 та савол</b><span>Барча йўналишлардан тасодифий, аввал ечилмаганлари.</span></a>
    <a class="qcard" href="#/mistakes"><b>Хатолар устида ишлаш</b><span>${st.bad} та хато жавобни қайта ечиш.</span></a>
  </div>`;
  return `<div class="cats">${CATS.map(c=>{const s=gStats(catGids(c));const p=s.total?(s.ok+s.bad)*100/s.total:0;
    return `<a class="cat" href="#/cat/${c.id}">
      ${ring(p,'',' ').replace('<b data-count=""></b>',`<b class="code" style="font-size:${ab(c).length<=3?15:ab(c).length===4?13:11}px">${esc(ab(c))}</b>`)}
      <h3>${esc(c.title)}</h3>
      <div class="meta">${c.count} савол · ${c.points.length} пункт · ${Math.round(p)}%</div>
      <div class="dots">${c.points.map(pt=>{const q=gStats(pt.gids);return `<i class="${q.bad?'has-bad':''}" title="${pt.n}-пункт"><b style="width:0" data-w="${(q.ok+q.bad)*100/q.total}%"></b></i>`}).join('')}</div>
    </a>`}).join('')}</div>`;
}

/* ---------- category ---------- */
function viewCat(cid){
  const c=CATS.find(x=>x.id===cid); if(!c){location.hash='#/';return}
  const s=gStats(catGids(c)); const p=(s.ok+s.bad)*100/s.total;
  paint(`
  <nav class="crumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>${esc(c.title)}</span></nav>
  <div class="cat-head">${ring(p,Math.round(p)+'%','')}<div><h1>${esc(c.title)}</h1><p class="muted" style="margin:0">${c.count} савол, ${c.points.length} пунктга бўлинган${c.code?' · '+esc(c.code)+' моддалари тартибида':''}. Тўғри: ${s.ok}, хато: ${s.bad}.</p></div></div>
  <div class="points">${c.points.map(pt=>{const q=gStats(pt.gids),d=q.ok+q.bad;
    const cls=d===q.total?'done':d?'started':'';
    return `<a class="point ${cls}" href="#/pt/${c.id}/${pt.n}">
      <span class="num">${pt.n}</span>
      <div><h3>${pt.n}-пункт${pt.label?' · '+esc(pt.label):''}</h3><div class="meta">${q.total} савол · ечилди ${d} · тўғри ${q.ok} · хато ${q.bad}</div></div>
      <span class="cta">${d===q.total?'Қайта кўриш':d?'Давом эттириш':'Бошлаш'}</span>
      ${meter(q)}
    </a>`}).join('')}</div>`);
}

/* ---------- quiz ---------- */
let S=null; // session {title,gids,i,kind,id}
function startSession(kind,arg,arg2){
  const firstOpen=g=>Math.max(0,g.findIndex(x=>PROG.ans[x]===undefined));
  if(kind==='part'){const p=DATA.find(x=>x.id===arg);if(!p)return false;
    const gids=p.qs.map(q=>q.gid); S={kind,id:arg,title:p.title,gids,i:firstOpen(gids)};}
  else if(kind==='pt'){const c=CATS.find(x=>x.id===arg);const pt=c&&c.points.find(x=>x.n===+arg2);if(!pt)return false;
    S={kind,id:arg+'/'+arg2,title:`${c.title} · ${pt.n}-пункт`,sub:pt.label,gids:pt.gids.slice(),i:firstOpen(pt.gids),cat:c,pt};}
  else if(kind==='mix'){const all=DATA.flatMap(p=>p.qs);const un=all.filter(q=>PROG.ans[q.gid]===undefined);
    const pool=(un.length>=30?un:all).slice();for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
    S={kind,id:'mix',title:'Тасодифий 30 та савол',gids:pool.slice(0,30).map(q=>q.gid),i:0,local:{}};}
  else if(kind==='mistakes'){const g=DATA.flatMap(p=>p.qs).filter(q=>PROG.ans[q.gid]!==undefined&&PROG.ans[q.gid]!==q.a).map(q=>q.gid);
    S={kind,id:'mistakes',title:'Хатолар устида ишлаш',gids:g,i:0,local:{}};}
  return true;
}
// mix & mistakes sessions keep their own answers so re-tries are possible
const chosen=gid=>S.local?S.local[gid]:PROG.ans[gid];
function choose(gid,k){if(S.local)S.local[gid]=k;PROG.ans[gid]=k;saveProg()}
function remember(){ if(S.kind==='part'||S.kind==='pt'){PROG.last={hash:location.hash,title:S.title,i:S.i};saveProg()} }

function viewQuiz(dir,justK){
  if(!S.gids.length){paint(`<div class="panel"><h1>Хатолар йўқ</h1><p class="lead">Ҳозирча хато жавоблар йўқ. Аввал бирор пунктни ечинг.</p><a class="btn" href="#/">Бош саҳифага қайтиш</a></div>`);return}
  const gid=S.gids[S.i], q=byGid(gid), c=chosen(gid), answered=c!==undefined;
  let ok=0,bad=0;S.gids.forEach(g=>{const a=chosen(g);if(a===undefined)return;a===byGid(g).a?ok++:bad++});
  const ord=order(q); remember();
  const back=S.kind==='pt'?`#/cat/${S.cat.id}`:'#/';
  const tag=S.kind==='pt'?(q.part.title):(q.cat?q.cat.title:q.part.title);
  const html=`
  <div class="quiz">
    <aside class="side">
      <div class="panel">
        <h2>${esc(S.title)}</h2>
        ${S.sub?`<div class="muted" style="font-size:13px;margin-bottom:6px">${esc(S.sub)}</div>`:''}
        <div class="score-line">${ok+bad}/${S.gids.length} · тўғри ${ok} · хато ${bad}</div>
        <div class="grid" id="grid">${S.gids.map((g,n)=>{const a=chosen(g);const cls=a===undefined?'':(a===byGid(g).a?'ok':'bad');
          return `<button class="${cls}${n===S.i?' cur':''}" data-n="${n}" aria-label="Савол ${n+1}">${n+1}</button>`}).join('')}</div>
        <div class="legend"><span><i style="background:var(--ok)"></i>тўғри</span><span><i style="background:var(--bad)"></i>хато</span><span><i style="border:1px solid var(--line-2)"></i>ечилмаган</span></div>
      </div>
      <a class="btn secondary" href="${back}">${S.kind==='pt'?'Пунктлар рўйхати':'Бош саҳифа'}</a>
      <button class="btn secondary" id="finish">Якунлаш ва натижа</button>
      ${S.kind==='part'||S.kind==='pt'?`<button class="btn secondary small" id="reset">Қайтадан бошлаш</button>`:''}
    </aside>
    <section class="panel qcardx">
      <div class="qhead"><span>Савол ${S.i+1} / ${S.gids.length}</span><span class="tag">${esc(tag)}</span></div>
      <div class="progress"><i style="width:${(ok+bad)*100/S.gids.length}%"></i></div>
      <div class="qbody ${dir==='back'?'back':''}" ${dir?'':'style="animation:none"'}>
      <p class="qtext">${esc(q.q)}</p>
      <ul class="opts" ${dir?'':'data-still'}>${ord.map((k,pos)=>{
        let cls='',mark='';
        if(answered){ if(k===q.a){cls='ok';mark=IC.check} else if(k===c){cls='bad';mark=IC.cross} else cls='dim'}
        if(justK!==undefined&&(k===justK||k===q.a))cls+=' just';
        return `<li><button class="opt ${cls}" data-k="${k}" ${answered?'disabled':''}><span class="k">${L[pos]}</span><span>${esc(q.o[k])}</span><span class="mark" aria-hidden="true">${mark}</span></button></li>`}).join('')}</ul>
      ${answered?verdict(q,c,ord):''}
      </div>
      <div class="nav">
        <button class="btn secondary" id="prev" ${S.i===0?'disabled':''}>Олдинги</button>
        <button class="btn" id="next">${S.i===S.gids.length-1?'Натижани кўриш':'Кейинги савол'} ${IC.arrow}</button>
      </div>
      <p class="hint"><kbd>1</kbd>–<kbd>4</kbd> вариант, <kbd>Enter</kbd> кейинги савол, <kbd>←</kbd> олдинги.</p>
    </section>
  </div>`;
  app.className=''; app.innerHTML=html;
  if(!dir) app.querySelectorAll('.opts li').forEach(li=>li.style.animation='none');
  const v=app.querySelector('.verdict');
  if(v){ if(justK!==undefined){requestAnimationFrame(()=>requestAnimationFrame(()=>{v.classList.add('open');setTimeout(()=>v.scrollIntoView({block:'nearest',behavior:'smooth'}),250)}))} else v.classList.add('open') }
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;choose(gid,k);viewQuiz(null,k)});
  $('#grid').onclick=e=>{const b=e.target.closest('button');if(b){const n=+b.dataset.n;const d=n<S.i?'back':'fwd';S.i=n;viewQuiz(d)}};
  $('#prev').onclick=()=>{if(S.i>0){S.i--;viewQuiz('back')}};
  $('#next').onclick=next;
  $('#finish').onclick=()=>viewResult();
  const rs=$('#reset'); if(rs) rs.onclick=()=>{if(!confirm('Бу ердаги жавоблар ўчирилади. Давом этасизми?'))return;S.gids.forEach(g=>delete PROG.ans[g]);saveProg();S.i=0;viewQuiz('fwd')};
  const cur=$('#grid .cur'); cur&&cur.scrollIntoView({block:'nearest'});
}
function verdict(q,c,ord){
  const good=c===q.a, pos=ord.indexOf(q.a);
  return `<div class="verdict ${good?'ok':'bad'}" role="status"><div><div class="inner">
    <span class="ico">${good?IC.check:IC.cross}</span>
    <h3>${good?'Тўғри жавоб':'Нотўғри жавоб'}</h3>
    ${good?'':`<p class="right">Тўғри жавоб: ${L[pos]}) ${esc(q.o[q.a])}</p>`}
    <p class="law">${esc(q.e)}</p></div></div></div>`;
}
function next(){ if(S.i<S.gids.length-1){S.i++;viewQuiz('fwd');window.scrollTo({top:0,behavior:'smooth'})} else viewResult() }
document.addEventListener('keydown',e=>{
  if(!S||!location.hash.match(/^#\/(part|pt|mix|mistakes)/)||e.target.matches('input,textarea'))return;
  const map={'1':0,'2':1,'3':2,'4':3,'5':4,a:0,b:1,c:2,d:3,e:4,'а':0,'в':1,'с':2};
  const k=e.key.toLowerCase();
  if(k in map){const btns=[...app.querySelectorAll('.opt')];const b=btns[map[k]];if(b&&!b.disabled)b.click()}
  else if(e.key==='Enter'||e.key==='ArrowRight'){if(app.querySelector('.verdict'))next()}
  else if(e.key==='ArrowLeft'){$('#prev')?.click()}
});

function viewResult(){
  const items=S.gids.map(g=>({g,q:byGid(g),c:chosen(g)}));
  const done=items.filter(x=>x.c!==undefined), ok=done.filter(x=>x.c===x.q.a).length, wrong=done.filter(x=>x.c!==x.q.a);
  const pct=done.length?Math.round(ok*100/done.length):0;
  const nextPt=S.kind==='pt'?S.cat.points.find(p=>p.n===S.pt.n+1):null;
  paint(`
  <div class="panel">
    <div class="result">
      ${ring(pct,pct+'%','натижа')}
      <div>
        <p class="muted" style="margin:0">${esc(S.title)}</p>
        <h1 style="margin:4px 0 8px">${pct>=86?'Аъло натижа':pct>=70?'Яхши натижа':pct>=50?'Ўртача натижа':'Яна машқ қилинг'}</h1>
        <p class="lead" style="margin-bottom:16px">${done.length} та саволдан ${ok} тасига тўғри жавоб бердингиз. Ечилмаган: ${S.gids.length-done.length}.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${nextPt?`<a class="btn" href="#/pt/${S.cat.id}/${nextPt.n}">Кейинги пункт ${IC.arrow}</a>`:''}
          ${wrong.length?`<button class="btn ${nextPt?'secondary':''}" id="redo">Хатоларни қайта ечиш (${wrong.length})</button>`:''}
          <button class="btn secondary" id="back">Тестга қайтиш</button>
        </div>
      </div>
    </div>
    ${wrong.length?`<h2 style="margin-top:28px">Хато жавоблар</h2><div class="wrong-list">${wrong.map(x=>`
      <div class="item"><p><b>${esc(x.q.q)}</b></p>
      <p style="color:var(--bad)">Сизнинг жавобингиз: ${esc(x.q.o[x.c])}</p>
      <p style="color:var(--ok)">Тўғри жавоб: ${esc(x.q.o[x.q.a])}</p>
      <p class="muted">${esc(x.q.e)}</p></div>`).join('')}</div>`:''}
  </div>`);
  $('#back').onclick=()=>viewQuiz('back');
  const r=$('#redo'); if(r) r.onclick=()=>{S={kind:'mistakes',id:'redo',title:'Хатоларни қайта ечиш',gids:wrong.map(x=>x.g),i:0,local:{}};history.replaceState(null,'','#/mistakes');viewQuiz('fwd')};
}

/* ---------- admin ---------- */
async function viewAdmin(){
  if(!API.adminToken()){
    app.innerHTML=`<div class="panel" style="max-width:420px"><h1>Админ панели</h1>
      <form id="af"><div class="field"><label for="al">Админ логини</label><input id="al" autocomplete="username" autocapitalize="off"></div>
      <div class="field"><label for="ap">Админ пароли</label><input id="ap" type="password" autocomplete="current-password"></div>
      <p class="err" id="ae"></p><button class="btn" type="submit">Кириш</button></form></div>`;
    $('#af').onsubmit=async e=>{e.preventDefault();
      try{await API.adminLogin($('#al').value,$('#ap').value);viewAdmin()}catch(x){$('#ae').textContent=x.message}};
    return;
  }
  let users;try{users=await API.adminList()}catch(x){if(x.status===401){API.adminLogout();return viewAdmin()}app.innerHTML=`<p class="err">${esc(x.message)}</p>`;return}
  const days=parseInt(C.period)||1; const d=/ой/.test(C.period)?days*30:/йил/.test(C.period)?days*365:30;
  app.innerHTML=`
  <h1>Фойдаланувчилар</h1>
  <div class="notice">Жами: ${users.length} · фаол: ${users.filter(u=>u.status==='active').length} · кутмоқда: ${users.filter(u=>u.status==='pending').length}. Янги чеклар ботга ҳам келади, у ердан бир тугма билан фаоллаштириш мумкин.</div>
  <div class="panel" style="overflow:auto">
  ${users.length?`<table><thead><tr><th>Фойдаланувчи</th><th>Ҳолат</th><th>Чек</th><th>Қурилма</th><th>Амаллар</th></tr></thead><tbody>
  ${users.map(u=>`<tr>
    <td><b>${esc(u.name)}</b><br><span class="muted">${esc(u.login)}${u.telegram?' · Telegram':''} · ${fmtDate(u.createdAt)}</span></td>
    <td>${statusPill(u.status)}${u.expiresAt?`<br><span class="muted">${fmtDate(u.expiresAt)} гача</span>`:''}</td>
    <td>${u.hasCheque?`<img class="thumb" src="${API.chequeUrl(u.id)}" alt="Чек" data-big="1" loading="lazy"><br><span class="muted">${fmtDate(u.chequeAt)}</span>`:'<span class="muted">йўқ</span>'}</td>
    <td>${u.deviceId?esc(u.deviceLabel||'')+'<br><span class="muted">'+esc(u.deviceId)+'</span>':'<span class="muted">боғланмаган</span>'}</td>
    <td>
      <button class="btn small" data-a="act" data-id="${u.id}">Фаоллаштириш (${d} кун)</button>
      <button class="btn small secondary" data-a="unbind" data-id="${u.id}" ${u.deviceId?'':'disabled'}>Қурилмани узиш</button>
      ${u.status==='blocked'?`<button class="btn small secondary" data-a="unblock" data-id="${u.id}">Блокдан чиқариш</button>`:`<button class="btn small secondary" data-a="block" data-id="${u.id}">Блоклаш</button>`}
      <button class="btn small danger" data-a="del" data-id="${u.id}">Ўчириш</button>
    </td></tr>`).join('')}</tbody></table>`:'<p class="muted">Ҳали рўйхатдан ўтганлар йўқ.</p>'}
  </div>
  <p style="margin-top:16px"><button class="btn secondary" id="alo">Админдан чиқиш</button></p>`;
  $('#alo').onclick=()=>{API.adminLogout();viewAdmin()};
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.id,a=b.dataset.a;
    if(a==='del'&&!confirm('Фойдаланувчи ўчирилсинми?'))return;
    await API.adminUpdate(id,a==='act'?{activateDays:d}:a==='unbind'?{unbind:true}:a==='block'?{status:'blocked'}:a==='unblock'?{status:'pending'}:{remove:true});
    toast('Сақланди');viewAdmin();
  });
  app.querySelectorAll('img[data-big]').forEach(im=>im.onclick=()=>{
    const m=document.createElement('div');m.className='modal';m.innerHTML=`<img src="${im.src}" alt="Чек">`;m.onclick=()=>m.remove();document.body.appendChild(m)});
}

/* ---------- router ---------- */
async function route(){
  const h=location.hash||'#/';
  window.scrollTo(0,0);
  if(h.startsWith('#/rules')||h.startsWith('#/offer')){ME=await API.me().catch(()=>null);renderBar();return viewDoc(h.slice(2,7)==='rules'?'rules':'offer')}
  if(h.startsWith('#/admin')){ME=await API.me().catch(()=>null);renderBar();return viewAdmin()}
  try{ME=await API.me()}catch(x){ME=null;if(x.status!==401){renderBar();app.innerHTML=`<div class="panel"><p class="err">${esc(x.message)}</p><button class="btn" onclick="route()">Қайта уриниш</button></div>`;return}}
  if(!ME&&API.inTelegram()){
    try{const r=await API.tgLogin(false);if(r&&r.needConsent){renderBar();return viewTgConsent(r.name)}ME=r}
    catch(x){renderBar();app.innerHTML=`<div class="panel" style="max-width:560px"><h1>Кириб бўлмади</h1><p class="lead" style="font-size:16px">${esc(x.message)}</p></div>`;return}
  }
  renderBar();
  if(!ME){S=null;return viewAuth()}
  if(h.startsWith('#/account')||ME.status!=='active') return viewAccount();
  const tl=$('#topline'); tl.style.opacity=1; tl.style.width='35%';
  if(!DATA) app.innerHTML='<p class="muted">Саволлар юкланмоқда…</p>';
  try{await loadData()}catch(e){app.innerHTML=`<p class="err">${esc(e.message)}</p>`;return}
  tl.style.width='100%'; setTimeout(()=>{tl.style.opacity=0;setTimeout(()=>tl.style.width=0,300)},250);
  loadProg();
  let m=h.match(/^#\/cat\/(\w+)/); if(m){S=null;return viewCat(m[1])}
  m=h.match(/^#\/(part|pt|mix|mistakes)(?:\/(\w+))?(?:\/(\d+))?/);
  if(m){
    const id=m[1]==='pt'?m[2]+'/'+m[3]:m[2];
    const keep=S&&S.kind===m[1]&&(m[1]==='mix'||m[1]==='mistakes'||S.id===id);
    if(!keep&&!startSession(m[1],m[2],m[3])){location.hash='#/';return}
    return viewQuiz('fwd');
  }
  S=null; viewHome();
}
window.addEventListener('hashchange',()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(()=>route());else route()});
route();
})();
