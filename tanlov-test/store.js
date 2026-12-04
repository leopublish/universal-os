/* Демо "сервер": маълумотлар браузернинг localStorage хотирасида сақланади.
   Ҳақиқий ишга туширишда шу файлдаги функциялар Supabase/Firebase чақирувлари билан алмаштирилади,
   app.js эса ўзгармайди. Барча функциялар Promise қайтаради. */
(function(){
  const K_DB='tt_db_v1', K_DEV='tt_device_id', K_SES='tt_session';
  const load=()=>{try{return JSON.parse(localStorage.getItem(K_DB))||{users:[]}}catch(e){return {users:[]}}};
  const save=db=>{try{localStorage.setItem(K_DB,JSON.stringify(db))}catch(e){throw new Error('Хотира тўлиб қолди: чек расмини кичикроқ қилиб юкланг.')}};
  const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
  function deviceId(){
    let d=localStorage.getItem(K_DEV);
    if(!d){d='DEV-'+uid().slice(0,8).toUpperCase();localStorage.setItem(K_DEV,d)}
    return d;
  }
  function deviceLabel(){
    const ua=navigator.userAgent;
    const os=/Android/i.test(ua)?'Android':/iPhone|iPad/i.test(ua)?'iOS':/Windows/i.test(ua)?'Windows':/Mac/i.test(ua)?'macOS':/Linux/i.test(ua)?'Linux':'Қурилма';
    const br=/Edg\//.test(ua)?'Edge':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'браузер';
    return os+' · '+br;
  }
  async function hash(s){
    const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('tt-salt:'+s));
    return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  }
  const pub=u=>u&&({id:u.id,login:u.login,name:u.name,status:u.status,expiresAt:u.expiresAt,hasCheque:!!u.cheque,chequeAt:u.chequeAt,deviceId:u.deviceId,deviceLabel:u.deviceLabel});
  function effectiveStatus(u){
    if(u.status==='active'&&u.expiresAt&&Date.now()>u.expiresAt) return 'expired';
    return u.status;
  }
  const API={
    deviceId, deviceLabel,
    async register({login,name,password}){
      login=(login||'').trim().toLowerCase();
      if(login.length<3) throw new Error('Логин камида 3 белгидан иборат бўлсин.');
      if((password||'').length<6) throw new Error('Парол камида 6 белгидан иборат бўлсин.');
      if(!(name||'').trim()) throw new Error('Исм-шарифингизни ёзинг.');
      const db=load();
      if(db.users.some(u=>u.login===login)) throw new Error('Бу логин банд. Бошқасини танланг ёки киринг.');
      const u={id:uid(),login,name:name.trim(),pass:await hash(password),status:'pending',createdAt:Date.now(),
        deviceId:deviceId(),deviceLabel:deviceLabel(),cheque:null,chequeAt:null,expiresAt:null};
      db.users.push(u);save(db);
      localStorage.setItem(K_SES,u.id);
      return pub(u);
    },
    async login({login,password}){
      login=(login||'').trim().toLowerCase();
      const db=load(); const u=db.users.find(x=>x.login===login);
      if(!u||u.pass!==await hash(password||'')) throw new Error('Логин ёки парол нотўғри.');
      if(u.status==='blocked') throw new Error('Аккаунт блокланган. Админ билан боғланинг.');
      const me=deviceId();
      if(u.deviceId&&u.deviceId!==me){
        const e=new Error('Бу аккаунт бошқа қурилмага боғланган ('+(u.deviceLabel||u.deviceId)+'). Бир аккаунт фақат битта қурилмада ишлайди. Қурилмани алмаштириш учун админга мурожаат қилинг.');
        e.code='DEVICE';throw e;
      }
      if(!u.deviceId){u.deviceId=me;u.deviceLabel=deviceLabel();save(db)}
      localStorage.setItem(K_SES,u.id);
      return pub(u);
    },
    async me(){
      const id=localStorage.getItem(K_SES); if(!id) return null;
      const u=load().users.find(x=>x.id===id);
      if(!u||u.deviceId!==deviceId()||u.status==='blocked'){localStorage.removeItem(K_SES);return null}
      const p=pub(u); p.status=effectiveStatus(u); return p;
    },
    async logout(){localStorage.removeItem(K_SES)},
    async uploadCheque(dataUrl){
      const id=localStorage.getItem(K_SES); const db=load(); const u=db.users.find(x=>x.id===id);
      if(!u) throw new Error('Аввал аккаунтга киринг.');
      u.cheque=dataUrl;u.chequeAt=Date.now(); if(u.status!=='active') u.status='pending';
      save(db); return pub(u);
    },
    // ---- админ ----
    async adminList(){return load().users.map(u=>Object.assign(pub(u),{cheque:u.cheque,createdAt:u.createdAt,status:effectiveStatus(u)})).sort((a,b)=>(b.chequeAt||b.createdAt)-(a.chequeAt||a.createdAt))},
    async adminUpdate(id,patch){
      const db=load(); const u=db.users.find(x=>x.id===id); if(!u) throw new Error('Фойдаланувчи топилмади.');
      if(patch.activateDays){u.status='active';u.expiresAt=Date.now()+patch.activateDays*864e5}
      if(patch.status) u.status=patch.status;
      if(patch.unbind){u.deviceId=null;u.deviceLabel=null}
      if(patch.remove){db.users=db.users.filter(x=>x.id!==id)}
      save(db);
    },
    // ---- натижалар (ҳар фойдаланувчига алоҳида) ----
    progressKey:id=>'tt_progress_'+id
  };
  window.API=API;
})();
