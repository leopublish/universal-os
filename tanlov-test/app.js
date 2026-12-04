(function(){
const C=window.APP_CONFIG, API=window.API;
const $=(s,r=document)=>r.querySelector(s);
const app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L='ABCD';
let ME=null, DATA=null, PROG=null;

$('#brandName').textContent=C.brand;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200)}
const fmtDate=t=>t?new Date(t).toLocaleDateString('ru-RU'):'—';

/* ---------- data ---------- */
function loadData(){
  if(DATA) return Promise.resolve(DATA);
  return new Promise((res,rej)=>{
    const s=document.createElement('script');s.src='data.js?v=2';
    s.onload=()=>{DATA=window.QUIZ_DATA;DATA.forEach(p=>p.qs.forEach((q,i)=>{q.gid=p.id+':'+i;q.part=p}));res(DATA)};
    s.onerror=()=>rej(new Error('Саволлар юкланмади. Интернетни текширинг.'));
    document.body.appendChild(s);
  });
}
const byGid=gid=>{const [p,i]=gid.split(':');const part=DATA.find(x=>x.id===p);return part&&part.qs[+i]};
function loadProg(){try{PROG=JSON.parse(localStorage.getItem(API.progressKey(ME.id)))||{}}catch(e){PROG={}}PROG.ans=PROG.ans||{};PROG.opt=PROG.opt||{shuffle:false}}
function saveProg(){localStorage.setItem(API.progressKey(ME.id),JSON.stringify(PROG))}
function partStats(p){let ok=0,bad=0;p.qs.forEach(q=>{const a=PROG.ans[q.gid];if(a===undefined)return;a===q.a?ok++:bad++});return {ok,bad,total:p.qs.length}}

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
  if(!ME){r.innerHTML='';return}
  r.innerHTML=`<span class="who">${esc(ME.name)}</span><a class="btn-ghost-dark" href="#/account" style="text-decoration:none">Аккаунт</a><button class="btn-ghost-dark" id="outBtn">Чиқиш</button>`;
  $('#outBtn').onclick=async()=>{await API.logout();ME=null;location.hash='#/';route()};
}

/* ---------- auth ---------- */
function viewAuth(mode='login'){
  const total='1 000+';
  app.innerHTML=`
  <section class="auth">
    <div class="pitch">
      <h1>Прокуратура танловига<br>тест орқали тайёрланинг</h1>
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
        <button role="tab" aria-selected="${mode==='reg'}" data-m="reg">Рўйхатдан ўтиш</button>
      </div>
      <form id="authForm" novalidate>
        ${mode==='reg'?`<div class="field"><label for="f-name">Исм-шариф</label><input id="f-name" autocomplete="name" required></div>`:''}
        <div class="field"><label for="f-login">Логин (телефон ёки ном)</label><input id="f-login" autocomplete="username" required></div>
        <div class="field"><label for="f-pass">Парол</label><input id="f-pass" type="password" autocomplete="${mode==='reg'?'new-password':'current-password'}" required></div>
        <p class="err" id="authErr"></p>
        <button class="btn" style="width:100%" type="submit">${mode==='reg'?'Аккаунт яратиш':'Кириш'}</button>
        <p class="muted" style="font-size:13px;margin:14px 0 0">Аккаунт биринчи кирилган қурилмага боғланади. Логинни бошқага бериб бўлмайди.</p>
      </form>
    </div>
  </section>`;
  app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>viewAuth(b.dataset.m));
  $('#authForm').onsubmit=async e=>{
    e.preventDefault(); const err=$('#authErr'); err.textContent='';
    try{
      const d={login:$('#f-login').value,password:$('#f-pass').value,name:$('#f-name')?.value};
      if(mode!=='reg'&&await isAdmin(d.login,d.password)){sessionStorage.setItem('tt_admin','1');location.hash='#/admin';return}
      ME=mode==='reg'?await API.register(d):await API.login(d);
      ME=await API.me(); toast(mode==='reg'?'Аккаунт яратилди':'Хуш келибсиз'); route();
    }catch(x){err.textContent=x.message}
  };
}

/* ---------- account / payment ---------- */
function statusPill(s){
  const m={pending:['pending','Фаоллаштиришни кутмоқда'],active:['active','Фаол'],expired:['blocked','Муддати тугаган'],blocked:['blocked','Блокланган']}[s]||['','—'];
  return `<span class="pill ${m[0]}">${m[1]}</span>`;
}
function viewAccount(){
  const active=ME.status==='active';
  app.innerHTML=`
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
  $('#copyCard').onclick=()=>{navigator.clipboard?.writeText(C.cardNumber.replace(/\s/g,''));toast('Карта рақами нусхаланди')};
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

/* ---------- home ---------- */
function viewHome(){
  let ok=0,bad=0,total=0;DATA.forEach(p=>{const s=partStats(p);ok+=s.ok;bad+=s.bad;total+=s.total});
  const pct=ok+bad?Math.round(ok*100/(ok+bad)):0;
  app.innerHTML=`
  <div class="home-head">
    <div><h1>Салом, ${esc(ME.name.split(' ')[0])}</h1><p class="muted" style="margin:0">Бўлимни танланг. Ҳар бир файлдаги тестлар алоҳида бўлим.</p></div>
    <div class="overall">
      <div><b>${ok+bad}</b><span>${total} тадан ечилди</span></div>
      <div><b style="color:var(--ok)">${ok}</b><span>тўғри</span></div>
      <div><b style="color:var(--bad)">${bad}</b><span>хато</span></div>
      <div><b>${pct}%</b><span>аниқлик</span></div>
    </div>
  </div>
  <div class="parts">${DATA.map(p=>{const s=partStats(p);return `
    <a class="part" href="#/part/${p.id}">
      <div><h3>${esc(p.title)}</h3><div class="src">${esc(p.src)}</div></div>
      <div class="nums">${s.ok+s.bad}/${s.total} · <span style="color:var(--ok)">${s.ok}</span> / <span style="color:var(--bad)">${s.bad}</span></div>
      <div class="meter"><i class="g" style="width:${s.ok*100/s.total}%"></i><i class="r" style="width:${s.bad*100/s.total}%"></i></div>
    </a>`}).join('')}</div>
  <div class="tools">
    <a class="btn" href="#/mix">Аралаш 30 та савол</a>
    <a class="btn secondary" href="#/mistakes">Хатолар устида ишлаш (${bad})</a>
    <label class="btn secondary"><input type="checkbox" id="shuf" ${PROG.opt.shuffle?'checked':''}> Вариантларни аралаштириш</label>
  </div>`;
  $('#shuf').onchange=e=>{PROG.opt.shuffle=e.target.checked;saveProg();toast(e.target.checked?'Вариантлар аралаштирилади':'Вариантлар асл тартибда')};
}

/* ---------- quiz ---------- */
let S=null; // session {title,gids,i,back,kind}
function startSession(kind,arg){
  if(kind==='part'){const p=DATA.find(x=>x.id===arg);if(!p)return false;
    const gids=p.qs.map(q=>q.gid); const first=gids.findIndex(g=>PROG.ans[g]===undefined);
    S={kind,id:arg,title:p.title,gids,i:Math.max(0,first)};}
  else if(kind==='mix'){const all=DATA.flatMap(p=>p.qs);const un=all.filter(q=>PROG.ans[q.gid]===undefined);
    const pool=(un.length>=30?un:all).slice();for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
    S={kind,id:'mix',title:'Аралаш 30 та савол',gids:pool.slice(0,30).map(q=>q.gid),i:0,local:{}};}
  else if(kind==='mistakes'){const g=DATA.flatMap(p=>p.qs).filter(q=>PROG.ans[q.gid]!==undefined&&PROG.ans[q.gid]!==q.a).map(q=>q.gid);
    S={kind,id:'mistakes',title:'Хатолар устида ишлаш',gids:g,i:0,local:{}};}
  return true;
}
// mix & mistakes sessions keep their own answers so re-tries are possible
const chosen=gid=>S.local?S.local[gid]:PROG.ans[gid];
function choose(gid,k){if(S.local)S.local[gid]=k;PROG.ans[gid]=k;saveProg()}

function viewQuiz(){
  if(!S.gids.length){app.innerHTML=`<div class="panel"><h1>Хатолар йўқ</h1><p class="lead">Ҳозирча хато жавоблар йўқ. Аввал бирор бўлимни ечинг.</p><a class="btn" href="#/">Бўлимларга қайтиш</a></div>`;return}
  const gid=S.gids[S.i], q=byGid(gid), c=chosen(gid), answered=c!==undefined;
  let ok=0,bad=0;S.gids.forEach(g=>{const a=chosen(g);if(a===undefined)return;a===byGid(g).a?ok++:bad++});
  const ord=order(q);
  app.innerHTML=`
  <div class="quiz">
    <aside class="side">
      <div class="panel">
        <h2>${esc(S.title)}</h2>
        <div class="score-line">${ok+bad}/${S.gids.length} · тўғри ${ok} · хато ${bad}</div>
        <div class="grid" id="grid">${S.gids.map((g,n)=>{const a=chosen(g);const cls=a===undefined?'':(a===byGid(g).a?'ok':'bad');
          return `<button class="${cls}${n===S.i?' cur':''}" data-n="${n}" aria-label="Савол ${n+1}">${n+1}</button>`}).join('')}</div>
        <div class="legend"><span><i style="background:var(--ok)"></i>тўғри</span><span><i style="background:var(--bad)"></i>хато</span><span><i style="border:1px solid var(--line)"></i>ечилмаган</span></div>
      </div>
      <a class="btn secondary" href="#/">Бўлимлар рўйхати</a>
      <button class="btn secondary" id="finish">Якунлаш ва натижа</button>
      ${S.kind==='part'?`<button class="btn secondary small" id="reset">Бу бўлимни қайтадан бошлаш</button>`:''}
    </aside>
    <section class="panel">
      <div class="qhead"><span>Савол ${S.i+1} / ${S.gids.length}</span><span>${esc(q.part.title)}</span></div>
      <div class="progress"><i style="width:${(ok+bad)*100/S.gids.length}%"></i></div>
      ${q.s?`<span class="section-tag">${esc(q.s)}</span>`:''}
      <p class="qtext">${esc(q.q)}</p>
      <ul class="opts">${ord.map((k,pos)=>{
        let cls='',mark='';
        if(answered){ if(k===q.a){cls='ok';mark='✓'} else if(k===c){cls='bad';mark='✗'} else cls='dim'}
        return `<li><button class="opt ${cls}" data-k="${k}" ${answered?'disabled':''}><span class="k">${L[pos]}</span><span>${esc(q.o[k])}</span><span class="mark" aria-hidden="true">${mark}</span></button></li>`}).join('')}</ul>
      ${answered?verdict(q,c,ord):''}
      <div class="nav">
        <button class="btn secondary" id="prev" ${S.i===0?'disabled':''}>Олдинги</button>
        <button class="btn" id="next">${S.i===S.gids.length-1?'Натижани кўриш':'Кейинги савол'}</button>
      </div>
      <p class="hint">Клавиатура: 1–4 ёки A–D вариант танлайди, Enter ёки → кейинги савол, ← олдинги.</p>
    </section>
  </div>`;
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{choose(gid,+b.dataset.k);viewQuiz();$('.verdict')?.scrollIntoView({block:'nearest',behavior:'smooth'})});
  $('#grid').onclick=e=>{const b=e.target.closest('button');if(b){S.i=+b.dataset.n;viewQuiz()}};
  $('#prev').onclick=()=>{if(S.i>0){S.i--;viewQuiz()}};
  $('#next').onclick=next;
  $('#finish').onclick=()=>viewResult();
  const rs=$('#reset'); if(rs) rs.onclick=()=>{if(!confirm('Бу бўлимдаги жавоблар ўчирилади. Давом этасизми?'))return;S.gids.forEach(g=>delete PROG.ans[g]);saveProg();S.i=0;viewQuiz()};
  const cur=$('#grid .cur'); cur&&cur.scrollIntoView({block:'nearest'});
}
function verdict(q,c,ord){
  const good=c===q.a, pos=ord.indexOf(q.a);
  return `<div class="verdict ${good?'ok':'bad'} verdict-anim" role="status">
    <h3>${good?'Тўғри жавоб':'Нотўғри жавоб'}</h3>
    ${good?'':`<p class="right">Тўғри жавоб: ${L[pos]}) ${esc(q.o[q.a])}</p>`}
    <p>${esc(q.e)}</p></div>`;
}
function next(){ if(S.i<S.gids.length-1){S.i++;viewQuiz();window.scrollTo({top:0,behavior:'smooth'})} else viewResult() }
document.addEventListener('keydown',e=>{
  if(!S||!location.hash.match(/^#\/(part|mix|mistakes)/)||e.target.matches('input,textarea'))return;
  const map={'1':0,'2':1,'3':2,'4':3,a:0,b:1,c:2,d:3,'а':0,'в':1,'с':2};
  const k=e.key.toLowerCase();
  if(k in map){const btns=[...app.querySelectorAll('.opt')];const b=btns[map[k]];if(b&&!b.disabled)b.click()}
  else if(e.key==='Enter'||e.key==='ArrowRight'){if(app.querySelector('.verdict'))next()}
  else if(e.key==='ArrowLeft'){$('#prev')?.click()}
});

function viewResult(){
  const items=S.gids.map(g=>({g,q:byGid(g),c:chosen(g)}));
  const done=items.filter(x=>x.c!==undefined), ok=done.filter(x=>x.c===x.q.a).length, wrong=done.filter(x=>x.c!==x.q.a);
  const pct=done.length?Math.round(ok*100/done.length):0;
  app.innerHTML=`
  <div class="panel">
    <p class="muted" style="margin:0">${esc(S.title)}</p>
    <div class="result-big">${pct}%</div>
    <p class="lead">${done.length} та саволдан ${ok} тасига тўғри жавоб бердингиз. Ечилмаган: ${S.gids.length-done.length}.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" id="back">Тестга қайтиш</button>
      ${wrong.length?`<button class="btn secondary" id="redo">Хатоларни қайта ечиш (${wrong.length})</button>`:''}
      <a class="btn secondary" href="#/">Бўлимлар рўйхати</a>
    </div>
    ${wrong.length?`<h2 style="margin-top:28px">Хато жавоблар</h2><div class="wrong-list">${wrong.map(x=>`
      <div class="item"><p><b>${esc(x.q.q)}</b></p>
      <p style="color:var(--bad)">Сизнинг жавобингиз: ${esc(x.q.o[x.c])}</p>
      <p style="color:var(--ok)">Тўғри жавоб: ${esc(x.q.o[x.q.a])}</p>
      <p class="muted">${esc(x.q.e)}</p></div>`).join('')}</div>`:''}
  </div>`;
  $('#back').onclick=viewQuiz;
  const r=$('#redo'); if(r) r.onclick=()=>{S={kind:'mistakes',id:'redo',title:'Хатоларни қайта ечиш',gids:wrong.map(x=>x.g),i:0,local:{}};history.replaceState(null,'','#/mistakes');viewQuiz()};
}

/* ---------- admin ---------- */
async function isAdmin(l,p){
  const s='tt-admin:'+String(l).trim().toLowerCase()+':'+String(p).trim();
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===C.adminHash;
}
async function viewAdmin(){
  if(sessionStorage.getItem('tt_admin')!=='1'){
    app.innerHTML=`<div class="panel" style="max-width:420px"><h1>Админ панели</h1>
      <form id="af"><div class="field"><label for="al">Админ логини</label><input id="al" autocomplete="username" autocapitalize="off"></div>
      <div class="field"><label for="ap">Админ пароли</label><input id="ap" type="password" autocomplete="current-password"></div>
      <p class="err" id="ae"></p><button class="btn" type="submit">Кириш</button></form></div>`;
    $('#af').onsubmit=async e=>{e.preventDefault();
      if(await isAdmin($('#al').value,$('#ap').value)){sessionStorage.setItem('tt_admin','1');viewAdmin()}else $('#ae').textContent='Логин ёки парол нотўғри.'};
    return;
  }
  const users=await API.adminList();
  const days=parseInt(C.period)||1; const d=/ой/.test(C.period)?days*30:/йил/.test(C.period)?days*365:30;
  app.innerHTML=`
  <h1>Фойдаланувчилар</h1>
  <div class="notice">Демо режим: аккаунтлар фақат шу браузерда сақланади. Ҳақиқий ишга тушириш учун маълумотлар базасини (Supabase) улаш керак.</div>
  <div class="panel" style="overflow:auto">
  ${users.length?`<table><thead><tr><th>Фойдаланувчи</th><th>Ҳолат</th><th>Чек</th><th>Қурилма</th><th>Амаллар</th></tr></thead><tbody>
  ${users.map(u=>`<tr>
    <td><b>${esc(u.name)}</b><br><span class="muted">${esc(u.login)} · ${fmtDate(u.createdAt)}</span></td>
    <td>${statusPill(u.status)}${u.expiresAt?`<br><span class="muted">${fmtDate(u.expiresAt)} гача</span>`:''}</td>
    <td>${u.cheque?`<img class="thumb" src="${u.cheque}" alt="Чек" data-big="1"><br><span class="muted">${fmtDate(u.chequeAt)}</span>`:'<span class="muted">йўқ</span>'}</td>
    <td>${u.deviceId?esc(u.deviceLabel||'')+'<br><span class="muted">'+esc(u.deviceId)+'</span>':'<span class="muted">боғланмаган</span>'}</td>
    <td>
      <button class="btn small" data-a="act" data-id="${u.id}">Фаоллаштириш (${d} кун)</button>
      <button class="btn small secondary" data-a="unbind" data-id="${u.id}" ${u.deviceId?'':'disabled'}>Қурилмани узиш</button>
      ${u.status==='blocked'?`<button class="btn small secondary" data-a="unblock" data-id="${u.id}">Блокдан чиқариш</button>`:`<button class="btn small secondary" data-a="block" data-id="${u.id}">Блоклаш</button>`}
      <button class="btn small danger" data-a="del" data-id="${u.id}">Ўчириш</button>
    </td></tr>`).join('')}</tbody></table>`:'<p class="muted">Ҳали рўйхатдан ўтганлар йўқ.</p>'}
  </div>
  <p style="margin-top:16px"><button class="btn secondary" id="alo">Админдан чиқиш</button></p>`;
  $('#alo').onclick=()=>{sessionStorage.removeItem('tt_admin');viewAdmin()};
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
  if(h.startsWith('#/admin')){ME=await API.me();renderBar();return viewAdmin()}
  ME=await API.me(); renderBar();
  if(!ME){S=null;return viewAuth()}
  if(h.startsWith('#/account')||ME.status!=='active') return viewAccount();
  app.innerHTML='<p class="muted">Саволлар юкланмоқда…</p>';
  try{await loadData()}catch(e){app.innerHTML=`<p class="err">${esc(e.message)}</p>`;return}
  loadProg();
  const m=h.match(/^#\/(part|mix|mistakes)(?:\/([\w]+))?/);
  if(m){
    const keep=S&&S.kind===m[1]&&(m[1]!=='part'||S.id===m[2]);
    if(!keep&&!startSession(m[1],m[2])){location.hash='#/';return}
    return viewQuiz();
  }
  S=null; viewHome();
}
window.addEventListener('hashchange',route);
route();
})();
