/* TestMaster2026: сервер билан ишлаш (Cloudflare Worker). Аккаунтлар ва чеклар умумий базада сақланади. */
(function(){
  const C=window.APP_CONFIG, BASE=C.apiBase.replace(/\/$/,'');
  const K_DEV='tt_device_id', K_SES='tm_session', K_ADM='tm_admin';
  const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
  function deviceId(){let d=localStorage.getItem(K_DEV);if(!d){d='DEV-'+uid().slice(0,8).toUpperCase();localStorage.setItem(K_DEV,d)}return d}
  function deviceLabel(){
    const ua=navigator.userAgent;
    const os=/Android/i.test(ua)?'Android':/iPhone|iPad/i.test(ua)?'iOS':/Windows/i.test(ua)?'Windows':/Mac/i.test(ua)?'macOS':/Linux/i.test(ua)?'Linux':'Қурилма';
    const br=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData?'Telegram':/Edg\//.test(ua)?'Edge':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'браузер';
    return os+' · '+br;
  }
  const TG=()=>window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData?Telegram.WebApp:null;
  async function call(path,body,token){
    const h={'X-Device':deviceId()}; if(body)h['Content-Type']='application/json';
    const t=token===undefined?localStorage.getItem(K_SES):token; if(t)h.Authorization='Bearer '+t;
    let r;
    try{r=await fetch(BASE+'/api/'+path,{method:body?'POST':'GET',headers:h,body:body?JSON.stringify(body):undefined})}
    catch(e){throw new Error('Сервер билан алоқа йўқ. Интернетни текширинг.')}
    const d=await r.json().catch(()=>({}));
    if(!r.ok){const e=new Error(d.error||'Хатолик юз берди.');e.code=d.code;e.status=r.status;throw e}
    return d;
  }
  const dev=()=>({deviceId:deviceId(),deviceLabel:deviceLabel()});
  const keep=d=>{if(d.token)localStorage.setItem(K_SES,d.token);return d.user};
  const API={
    deviceId,deviceLabel,inTelegram:()=>!!TG(),
    async register({login,name,password,consent}){return keep(await call('register',{login,name,password,consent,...dev()}))},
    async login({login,password}){return keep(await call('login',{login,password,...dev()}))},
    // Telegram ичида: initData орқали кириш. Янги фойдаланувчи бўлса {needConsent,name} қайтади
    async tgLogin(consent,name){const t=TG();if(!t)return null;const d=await call('tg',{initData:t.initData,consent,name,...dev()},null);if(d.needConsent)return d;return keep(d)},
    async me(){if(!localStorage.getItem(K_SES))return null;try{const d=await call('me');if(!d.user)localStorage.removeItem(K_SES);return d.user}catch(e){if(e.status===401)localStorage.removeItem(K_SES);throw e}},
    async logout(){try{await call('logout',{})}catch(e){}localStorage.removeItem(K_SES)},
    async uploadCheque(dataUrl){return (await call('cheque',{dataUrl})).user},
    async quiz(){return call('data')},
    // ---- админ ----
    async adminLogin(login,password){const d=await call('admin/login',{login,password},null);sessionStorage.setItem(K_ADM,d.token);return true},
    adminToken:()=>sessionStorage.getItem(K_ADM),
    adminLogout(){sessionStorage.removeItem(K_ADM)},
    async adminList(){return call('admin/users',null,sessionStorage.getItem(K_ADM))},
    async adminUpdate(id,patch){return call('admin/update',{id,...patch},sessionStorage.getItem(K_ADM))},
    chequeUrl:id=>BASE+'/api/admin/cheque/'+id+'?t='+encodeURIComponent(sessionStorage.getItem(K_ADM)||''),
    progressKey:id=>'tt_progress_'+id
  };
  window.API=API;
})();
