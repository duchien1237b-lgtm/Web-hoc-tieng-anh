/* ===================== Hollow Lingo v4: accounts ===================== */
Object.assign(IC,{
 shield:'M12 2l8 3v6c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V5z',
 user:'M20 21a8 8 0 0 0-16 0M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
 logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
 key:'M15 7a4 4 0 1 1-3.5 6L4 20.5V17h3v-3h3l1.5-1.5A4 4 0 0 1 15 7zM16 8h.01',
 megaphone:'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14',
 eyeoff:'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6',
 copy:'M9 9h11v11H9zM5 15H4V4h11v1'
});
const AK='hl-accounts',SK='hl-session',LEGACY='hollow-lingo-v1',DEF_ADMIN='admin123';
let ACC={users:[],log:[],ann:null,gw:[],legacyBy:null},CUR=null,AM='login';const LOCK={};
function loadAcc(){try{const v=JSON.parse(localStorage.getItem(AK)||'null');if(v&&Array.isArray(v.users))ACC=Object.assign(ACC,v)}catch(e){}}
function saveAcc(){try{localStorage.setItem(AK,JSON.stringify(ACC))}catch(e){}}
function isAdmin(){return !!(CUR&&CUR.role==='admin')}
const ukey=u=>LEGACY+':'+u;
function userState(u){if(CUR&&u===CUR.u)return S;try{return JSON.parse(localStorage.getItem(ukey(u))||'null')||{}}catch(e){return{}}}
function alog(m,u){ACC.log.unshift({t:Date.now(),u:u||(CUR&&CUR.u)||'',m});ACC.log=ACC.log.slice(0,300);saveAcc()}
const fmtT=t=>new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'});
const fmtD=t=>new Date(t).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
function mkSalt(){try{return[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return Math.random().toString(16).slice(2,18)}}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+':'+pw);
  try{if(window.crypto&&crypto.subtle){const d=await crypto.subtle.digest('SHA-256',data);return[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}
  let h1=0x811c9dc5,h2=7;for(const c of data){h1=Math.imul(h1^c,16777619);h2=(Math.imul(h2,31)+c)|0}return 'f'+(h1>>>0).toString(16)+(h2>>>0).toString(16)}
async function mkAccount(u,name,pw,role,extra){const salt=mkSalt();return Object.assign({u,name,role,salt,hash:await hashPw(pw,salt),created:Date.now(),last:0,locked:false},extra||{})}
function genTemp(){const a='abcdefghjkmnpqrstuvwxyz',d='23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.random()*a.length|0];s+='-';for(let i=0;i<4;i++)s+=d[Math.random()*d.length|0];return s}
function pwScore(p){let s=0;if(p.length>=6)s++;if(p.length>=10)s++;if(/[0-9]/.test(p)&&/[a-zA-Z]/.test(p))s++;if(/[^a-zA-Z0-9]/.test(p))s++;return p?Math.max(1,Math.min(3,s)):0}
const pwField=(id,ph,ac)=>`<div class="pw"><input class="field" id="${id}" type="password" placeholder="${ph||''}" autocomplete="${ac}"><button type="button" class="pw-eye" data-eye="${id}" aria-label="Hiện mật khẩu">${icon('eye')}</button></div>`;
function validName(n){n=clean(n);return n.length>=2&&n.length<=24?'':'Tên hiển thị cần từ 2 đến 24 ký tự.'}
function validUser(u){if(!/^[a-z0-9_]{3,20}$/.test(u))return 'Tên đăng nhập gồm 3–20 ký tự: chữ thường không dấu, số hoặc dấu gạch dưới.';if(ACC.users.some(x=>x.u===u))return `Tên đăng nhập "${u}" đã có người dùng.`;return ''}

/* ---------- per-user storage ---------- */
save=function(){if(!CUR)return;try{localStorage.setItem(ukey(CUR.u),JSON.stringify(S))}catch(e){}};
function syncGlobal(){for(let i=WORDS.length-1;i>=0;i--)if(WORDS[i].g&&!ACC.gw.some(m=>m.w===WORDS[i].w))WORDS.splice(i,1);ACC.gw.forEach(m=>{if(!WORDS.some(w=>w.w===m.w))WORDS.push({...m,g:true,ipa:m.ipa||''})})}
const _rh3=renderHome;
renderHome=function(){if(CUR&&S.name!==CUR.name)S.name=CUR.name;_rh3();renderAcctUI()};
function renderAcctUI(){
  const ap=$('#adminPill');if(ap)ap.hidden=!isAdmin();
  const fu=$('#footUser');if(fu)fu.innerHTML=CUR?`Đăng nhập: <b>${esc(CUR.name)}</b> (@${esc(CUR.u)}) · <button class="linkbtn" id="footOut">Đăng xuất</button>`:'';
  const an=$('#ann');if(!an)return;const A=ACC.ann;
  if(CUR&&A&&S.annSeen!==A.id){an.hidden=false;an.className='ann '+A.level;an.innerHTML=`${icon(A.level==='warn'?'bell':A.level==='event'?'sparkle':'megaphone')}<div class="tx">${esc(A.text)}<small>Thông báo từ quản trị viên · ${fmtT(A.t)}</small></div><button class="icon-btn" id="annX" aria-label="Ẩn thông báo">${icon('x')}</button>`}else an.hidden=true;
}
function enter(a){
  CUR=a;let st=null;try{st=JSON.parse(localStorage.getItem(ukey(a.u))||'null')}catch(e){}
  if(!st&&!ACC.legacyBy){try{st=JSON.parse(localStorage.getItem(LEGACY)||'null')}catch(e){}ACC.legacyBy=a.u;saveAcc()}
  S=Object.assign(DEF(),st||{});S.name=a.name;rollDay();ensureS();syncGlobal();save();
  hideAuth();renderHome();toast(`Chào ${a.name}!`,a.role==='admin'?'bạn đang dùng quyền quản trị':'chúc bạn học vui');checkAch();
}
function setSession(u,remember){try{localStorage.removeItem(SK);sessionStorage.removeItem(SK);(remember?localStorage:sessionStorage).setItem(SK,u)}catch(e){}}
function getSession(){try{return localStorage.getItem(SK)||sessionStorage.getItem(SK)}catch(e){return null}}
function logout(){if(!CUR)return;save();alog('Đăng xuất');try{localStorage.removeItem(SK);sessionStorage.removeItem(SK)}catch(e){}
  if(current)close();CUR=null;try{speechSynthesis.cancel()}catch(e){}showAuth('login','');}

/* ---------- auth screen ---------- */
function showAuth(mode,msg){let el=$('#auth');if(!el){document.body.insertAdjacentHTML('beforeend','<div class="auth" id="auth" role="dialog" aria-modal="true" aria-labelledby="auT"><div class="auth-card" id="auC"></div></div>');el=$('#auth');bindAuth()}
  el.hidden=false;document.body.classList.add('locked');paintAuth(mode,msg)}
function hideAuth(){const el=$('#auth');if(el)el.hidden=true;if(!current)document.body.classList.remove('locked')}
let PENDING=null;
function paintAuth(mode,msg){AM=mode;const C=$('#auC'),ghost=$('.brand svg')?$('.brand svg').outerHTML:'';
  const T={login:['Chào mừng trở lại','Đăng nhập để tiếp tục hành trình học tiếng Anh.','Đăng nhập'],register:['Tạo tài khoản mới','Mỗi tài khoản có tiến độ, chuỗi ngày và kẹo riêng.','Tạo tài khoản'],change:['Đặt mật khẩu mới','Quản trị viên đã đặt lại mật khẩu của bạn. Hãy chọn mật khẩu mới để tiếp tục.','Lưu và vào học']}[mode];
  let body='';
  if(mode==='login')body=`<label class="fl"><span>Tên đăng nhập</span><input class="field" id="auU" autocomplete="username" autocapitalize="off" spellcheck="false"></label>
    <div class="fl"><span>Mật khẩu</span>${pwField('auP','','current-password')}</div>
    <label class="switch"><input type="checkbox" id="auR" checked>Ghi nhớ đăng nhập trên máy này</label>`;
  else if(mode==='register')body=`<label class="fl"><span>Tên hiển thị</span><input class="field" id="auN" maxlength="24" autocomplete="nickname" placeholder="Ví dụ: Minh Anh"></label>
    <label class="fl"><span>Tên đăng nhập</span><input class="field" id="auU" maxlength="20" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="ví dụ: minhanh_23"><small>3–20 ký tự: chữ thường không dấu, số, dấu gạch dưới</small></label>
    <div class="fl"><span>Mật khẩu</span>${pwField('auP','Ít nhất 6 ký tự','new-password')}<div class="meter" id="auM"><i></i><i></i><i></i></div></div>
    <div class="fl"><span>Nhập lại mật khẩu</span>${pwField('auP2','','new-password')}</div>`;
  else body=`<div class="fl"><span>Mật khẩu mới</span>${pwField('auP','Ít nhất 6 ký tự','new-password')}<div class="meter" id="auM"><i></i><i></i><i></i></div></div><div class="fl"><span>Nhập lại mật khẩu mới</span>${pwField('auP2','','new-password')}</div>`;
  C.innerHTML=`<div class="auth-brand">${ghost}<b>Hollow Lingo</b></div>
   ${mode!=='change'?`<div class="tabs" role="tablist"><button type="button" role="tab" data-m="login" class="${mode==='login'?'on':''}" aria-selected="${mode==='login'}">Đăng nhập</button><button type="button" role="tab" data-m="register" class="${mode==='register'?'on':''}" aria-selected="${mode==='register'}">Đăng ký</button></div>`:''}
   <div><h2 id="auT">${T[0]}</h2><p class="muted small" style="margin-top:4px">${T[1]}</p></div>
   <form id="auF" class="stack" style="gap:12px" novalidate>${body}<p class="auth-err" id="auE" role="alert">${msg?esc(msg):''}</p><button class="btn primary auth-go" type="submit" id="auGo">${T[2]}</button></form>
   ${mode!=='change'?`<p class="auth-hint">${icon('shield')}<span>Bản demo: tài khoản quản trị mặc định là <b>admin</b> / <b>${DEF_ADMIN}</b>. Tài khoản và tiến độ được lưu trên trình duyệt này.</span></p>`:''}`;
  setTimeout(()=>{const f=$('#auC input.field');if(f)f.focus()},40);
}
function bindAuth(){const el=$('#auth');
  el.addEventListener('click',e=>{const t=e.target.closest('[data-m]');if(t)paintAuth(t.dataset.m,'')});
  el.addEventListener('input',e=>{if(e.target.id==='auP'&&$('#auM')){$('#auM').className='meter l'+pwScore(e.target.value)}if(e.target.id==='auU'&&AM==='register')e.target.value=e.target.value.toLowerCase().replace(/\s/g,'')});
  el.addEventListener('submit',async e=>{e.preventDefault();const go=$('#auGo'),E=$('#auE'),label=go.textContent;go.disabled=true;go.textContent='Đang xử lý...';E.textContent='';
    let err='';try{err=await({login:doLogin,register:doRegister,change:doChange})[AM]()}catch(x){err='Có lỗi xảy ra, hãy thử lại.'}
    if(err&&$('#auE')){$('#auE').textContent=err;const g=$('#auGo');if(g){g.disabled=false;g.textContent=label}const card=$('#auC');card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake')}});
}
async function doLogin(){const u=$('#auU').value.trim().toLowerCase(),pw=$('#auP').value,rem=$('#auR').checked,now=Date.now();
  if(!u||!pw)return 'Hãy nhập tên đăng nhập và mật khẩu.';
  const L=LOCK[u];if(L&&L.until>now)return `Bạn nhập sai quá nhiều lần. Thử lại sau ${Math.ceil((L.until-now)/1000)} giây.`;
  const a=ACC.users.find(x=>x.u===u);
  if(!a||await hashPw(pw,a.salt)!==a.hash){const l=LOCK[u]=LOCK[u]||{n:0,until:0};l.n++;if(l.n>=5){l.until=now+30000;l.n=0;return 'Sai 5 lần liên tiếp. Đăng nhập tạm khóa 30 giây.'}return `Sai tên đăng nhập hoặc mật khẩu. Còn ${5-l.n} lần thử.`}
  if(a.locked)return 'Tài khoản này đang bị khóa. Hãy liên hệ quản trị viên.';
  delete LOCK[u];a.last=now;saveAcc();alog('Đăng nhập',a.u);setSession(a.u,rem);
  if(a.mustChange){PENDING=a;paintAuth('change','');return ''}
  enter(a);return ''}
async function doRegister(){const name=clean($('#auN').value),u=$('#auU').value.trim().toLowerCase(),p=$('#auP').value,p2=$('#auP2').value;
  const e=validName(name)||validUser(u);if(e)return e;if(p.length<6)return 'Mật khẩu cần ít nhất 6 ký tự.';if(p!==p2)return 'Hai mật khẩu chưa khớp nhau.';
  const a=await mkAccount(u,name,p,'user',{last:Date.now()});ACC.users.push(a);saveAcc();alog('Đăng ký tài khoản mới',u);setSession(u,true);enter(a);return ''}
async function doChange(){const p=$('#auP').value,p2=$('#auP2').value,a=PENDING;if(!a)return 'Phiên đã hết hạn. Hãy đăng nhập lại.';
  if(p.length<6)return 'Mật khẩu cần ít nhất 6 ký tự.';if(p!==p2)return 'Hai mật khẩu chưa khớp nhau.';
  a.salt=mkSalt();a.hash=await hashPw(p,a.salt);a.mustChange=false;a.def=false;saveAcc();alog('Đặt mật khẩu mới sau khi được đặt lại',a.u);PENDING=null;enter(a);return ''}

/* ---------- account view ---------- */
VIEWS.account={title:'Tài khoản',sub:'Hồ sơ, mật khẩu và đăng xuất',ic:'user',render(b){
  if(!CUR){b.innerHTML='<p class="muted">Bạn chưa đăng nhập.</p>';return}
  const a=CUR;
  b.innerHTML=`<div class="stack" id="acW" style="max-width:640px">
   ${a.def?`<div class="ann warn">${icon('key')}<div class="tx">Bạn đang dùng mật khẩu quản trị mặc định. Hãy đổi mật khẩu ở bên dưới.</div></div>`:''}
   <div class="card prof"><span class="av big">${esc((a.name[0]||'?').toUpperCase())}</span><div style="min-width:0"><h3>${esc(a.name)}</h3><p class="muted small">@${esc(a.u)} · <span class="role ${a.role}">${a.role==='admin'?'Quản trị':'Học viên'}</span> · tham gia ${fmtD(a.created)}</p><p class="small" style="margin-top:4px">Cấp ${level()} · ${S.xp} XP · chuỗi ${S.streak} ngày · ${S.candy} kẹo</p></div></div>
   <div class="card"><div class="eyebrow">Tên hiển thị</div><form id="acN" class="row" style="margin-top:8px"><input class="field" id="acNv" maxlength="24" style="flex:1;min-width:180px" aria-label="Tên hiển thị"><button class="btn primary" type="submit">Lưu</button></form><p class="small" id="acNm" style="margin-top:6px"></p></div>
   <div class="card"><div class="eyebrow">Đổi mật khẩu</div><form id="acP" class="stack" style="margin-top:10px;gap:10px" novalidate>
     <div class="fl"><span>Mật khẩu hiện tại</span>${pwField('acP0','','current-password')}</div>
     <div class="fl"><span>Mật khẩu mới</span>${pwField('acP1','Ít nhất 6 ký tự','new-password')}</div>
     <div class="fl"><span>Nhập lại mật khẩu mới</span>${pwField('acP2','','new-password')}</div>
     <p class="small" id="acE" role="alert"></p><div><button class="btn primary" type="submit">${icon('key')}Đổi mật khẩu</button></div></form></div>
   <div class="row">${isAdmin()?`<button class="btn" data-open="admin">${icon('shield')}Bảng quản trị</button>`:''}<button class="btn warn" id="acOut">${icon('logout')}Đăng xuất</button></div></div>`;
  $('#acNv',b).value=a.name;
  $('#acN',b).onsubmit=e=>{e.preventDefault();const v=clean($('#acNv',b).value),err=validName(v),m=$('#acNm',b);if(err){m.className='small note-bad';m.textContent=err;return}
    a.name=v;S.name=v;saveAcc();save();renderHome();alog('Đổi tên hiển thị thành "'+v+'"');m.className='small note-ok';m.textContent='Đã lưu tên mới.'};
  $('#acP',b).onsubmit=async e=>{e.preventDefault();const E=$('#acE',b),p0=$('#acP0',b).value,p1=$('#acP1',b).value,p2=$('#acP2',b).value;E.className='small note-bad';
    if(await hashPw(p0,a.salt)!==a.hash){E.textContent='Mật khẩu hiện tại chưa đúng.';return}if(p1.length<6){E.textContent='Mật khẩu mới cần ít nhất 6 ký tự.';return}if(p1!==p2){E.textContent='Hai mật khẩu mới chưa khớp nhau.';return}
    a.salt=mkSalt();a.hash=await hashPw(p1,a.salt);a.def=false;saveAcc();alog('Đổi mật khẩu');E.className='small note-ok';E.textContent='Đã đổi mật khẩu.';['#acP0','#acP1','#acP2'].forEach(s=>$(s,b).value='');toast('Đã đổi mật khẩu','');if($('.ann.warn',b))$('.ann.warn',b).remove()};
  $('#acOut',b).onclick=logout;
}};

/* ---------- admin panel ---------- */
function ustats(a){const st=userState(a.u),xp=st.xp||0;return{xp,lv:Math.floor(xp/250)+1,streak:st.streak||0,known:Object.values(st.cards||{}).filter(c=>c.known).length,games:GAMES.filter(g=>(st.done||{})[g.v]).length,ach:Object.keys(st.ach||{}).length,candy:st.candy||0,hist:st.history||{},today:(st.history||{})[dayKey()]||0,my:(st.my||[]).length}}
const last7=()=>[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d});
const logRow=l=>`<div><span>${l.u?`<b>@${esc(l.u)}</b> `:''}${esc(l.m)}</span><time>${fmtT(l.t)}</time></div>`;
VIEWS.admin={title:'Bảng quản trị',sub:'Quản lý người dùng, nội dung và hoạt động',ic:'shield',adminOnly:true,render(b){
  if(!isAdmin()){b.innerHTML=`<div class="card"><b>Bạn không có quyền vào trang này.</b><p class="small muted" style="margin-top:4px">Chỉ tài khoản quản trị mới xem được bảng quản trị.</p></div>`;return}
  let tab='overview',q='',lq='',openU=null,conf=null,notice='',creating=false;
  b.innerHTML=`<div class="tabs" id="adT">${[['overview','Tổng quan'],['users','Người dùng'],['content','Nội dung'],['log','Nhật ký']].map(([k,n])=>`<button data-t="${k}">${n}</button>`).join('')}</div><div id="adB"></div>`;
  const B=$('#adB',b);
  $('#adT',b).onclick=e=>{const x=e.target.closest('[data-t]');if(x){tab=x.dataset.t;notice='';conf=null;creating=false;paint()}};
  const paint=()=>{if(!isAdmin()){b.innerHTML='<p class="muted">Bạn không còn quyền quản trị.</p>';return}$$('#adT button',b).forEach(x=>x.classList.toggle('on',x.dataset.t===tab));({overview,users,content,log})[tab]()};
  function overview(){const all=ACC.users.map(a=>({a,s:ustats(a)})),act=all.filter(x=>x.s.today>0).length,tot=all.reduce((n,x)=>n+x.s.xp,0),top=all.slice().sort((x,y)=>y.s.xp-x.s.xp).slice(0,5);
    const days=last7(),vals=days.map(d=>all.reduce((n,x)=>n+(x.s.hist[dayKey(d)]||0),0)),mx=Math.max(40,...vals);
    B.innerHTML=`${CUR.def?`<div class="ann warn" style="margin-bottom:16px">${icon('key')}<div class="tx">Bạn vẫn đang dùng mật khẩu mặc định <b>${DEF_ADMIN}</b>. <button class="linkbtn" data-open="account">Đổi mật khẩu ngay</button></div></div>`:''}
     <div class="tiles"><div class="card"><span>Người dùng</span><b>${all.length}</b></div><div class="card"><span>Học hôm nay</span><b>${act}</b></div><div class="card"><span>Tổng XP</span><b>${tot}</b></div><div class="card"><span>Quản trị viên</span><b>${ACC.users.filter(a=>a.role==='admin').length}</b></div><div class="card"><span>Từ kho chung</span><b>${ACC.gw.length}</b></div></div>
     <div class="adm-grid"><div><h3 class="adm-h">${icon('chart')}XP toàn hệ thống · 7 ngày</h3><div class="bars">${days.map((d,k)=>`<div class="b ${k===6?'today':''}"><em class="tnum">${vals[k]||''}</em><i style="height:${vals[k]/mx*80}%"></i><small>${k===6?'Hôm nay':['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]}</small></div>`).join('')}</div></div>
      <div><h3 class="adm-h">${icon('trophy')}Học viên nổi bật</h3><div class="rank">${top.map((x,k)=>`<div class="rk ${k<3?'top':''}"><span class="n">${k+1}</span><span>${esc(x.a.name)} <small class="muted">@${esc(x.a.u)}</small></span><b>${x.s.xp} XP</b></div>`).join('')}</div></div></div>
     <h3 class="adm-h" style="margin-top:24px">${icon('list')}Hoạt động gần đây</h3><div class="log">${ACC.log.slice(0,6).map(logRow).join('')||'<p class="muted">Chưa có hoạt động.</p>'}</div>`}
  function detail(a,s){const days=last7(),vals=days.map(d=>s.hist[dayKey(d)]||0),mx=Math.max(20,...vals);
    return `<div class="det-grid"><div class="kv"><b>${s.known}</b><span>Từ đã thuộc</span></div><div class="kv"><b>${s.games}/${GAMES.length}</b><span>Game đã chơi</span></div><div class="kv"><b>${s.ach}</b><span>Thành tựu</span></div><div class="kv"><b>${s.candy}</b><span>Kẹo</span></div><div class="kv"><b>${s.my}</b><span>Từ trong sổ</span></div><div class="kv"><b>${fmtD(a.created)}</b><span>Ngày tham gia</span></div><div class="row"><button class="btn sm" data-gift="${a.u}">${icon('candy')}Tặng 100 kẹo</button><button class="btn sm" data-gxp="${a.u}">${icon('zap')}Tặng 250 XP</button></div>
      <div><span class="small muted">XP 7 ngày</span><div class="mini-bars">${vals.map(v=>`<i style="height:${Math.max(3,v/mx*100)}%" title="${v} XP"></i>`).join('')}</div></div></div>`}
  function row(a){const s=ustats(a),me=a.u===CUR.u;
    return `<tr class="${openU===a.u?'open':''}"><td><button class="ulink" data-det="${a.u}" aria-expanded="${openU===a.u}"><span class="av">${esc((a.name[0]||'?').toUpperCase())}</span><span><b>${esc(a.name)}</b>${me?' <span class="tag">bạn</span>':''}<small>@${esc(a.u)}</small></span></button></td>
     <td><span class="role ${a.role}">${a.role==='admin'?'Quản trị':'Học viên'}</span></td><td class="tnum">Cấp ${s.lv} · ${s.xp}</td><td class="tnum">${s.streak}</td><td>${a.last?fmtT(a.last):'Chưa đăng nhập'}</td>
     <td><span class="st ${a.locked?'off':a.mustChange?'wait':'on'}">${a.locked?'Đã khóa':a.mustChange?'Chờ đổi mật khẩu':'Hoạt động'}</span></td>
     <td class="acts">${me?'<span class="small muted">Tài khoản của bạn</span>':conf===a.u?`<span class="small">Xóa @${esc(a.u)} và toàn bộ tiến độ?</span><button class="btn sm warn" data-delok="${a.u}">Xóa</button><button class="btn sm" data-cancel>Giữ lại</button>`:`<button class="btn sm" data-lock="${a.u}">${a.locked?'Mở khóa':'Khóa'}</button><button class="btn sm" data-reset="${a.u}">Đặt lại mật khẩu</button><button class="btn sm" data-role="${a.u}">${a.role==='admin'?'Gỡ quyền QT':'Cấp quyền QT'}</button><button class="icon-btn" data-del="${a.u}" aria-label="Xóa @${esc(a.u)}">${icon('trash')}</button>`}</td></tr>
     ${openU===a.u?`<tr class="det"><td colspan="7">${detail(a,s)}</td></tr>`:''}`}
  function users(){const list=ACC.users.filter(a=>!q||(a.u+' '+a.name).toLowerCase().includes(q.toLowerCase()));
    B.innerHTML=`${notice}<div class="row" style="justify-content:space-between;margin-bottom:12px"><input class="field" id="adQ" placeholder="Tìm theo tên hoặc tên đăng nhập" style="max-width:320px" aria-label="Tìm người dùng"><button class="btn primary" id="adNew">${icon('plus')}Tạo tài khoản</button></div>
     <div class="card" id="adC" style="margin-bottom:14px" ${creating?'':'hidden'}><div class="eyebrow">Tạo tài khoản mới</div><form class="nb-form" id="adF" style="margin-top:10px" novalidate>
      <input class="field" id="cfN" placeholder="Tên hiển thị" maxlength="24" aria-label="Tên hiển thị"><input class="field" id="cfU" placeholder="Tên đăng nhập" maxlength="20" autocapitalize="off" spellcheck="false" aria-label="Tên đăng nhập"><select class="field" id="cfR" aria-label="Vai trò"><option value="user">Học viên</option><option value="admin">Quản trị</option></select>
      <input class="field full" id="cfP" placeholder="Mật khẩu ban đầu (để trống sẽ tự tạo)" aria-label="Mật khẩu ban đầu">
      <div class="row full"><button class="btn primary" type="submit">Tạo</button><button class="btn" type="button" id="cfX">Hủy</button><span class="small" id="cfE"></span></div></form></div>
     <div class="tbl-wrap"><table class="adm"><thead><tr><th>Người dùng</th><th>Vai trò</th><th>Cấp · XP</th><th>Chuỗi</th><th>Lần cuối</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${list.map(row).join('')||'<tr><td colspan="7" class="muted">Không có người dùng phù hợp.</td></tr>'}</tbody></table></div>
     <p class="small muted" style="margin-top:10px">Bấm vào tên để xem chi tiết tiến độ. Khi đặt lại mật khẩu, người dùng phải đổi mật khẩu mới ở lần đăng nhập kế tiếp.</p>`;
    const qi=$('#adQ',b);qi.value=q;qi.oninput=()=>{q=qi.value;const p=qi.selectionStart;users();const n=$('#adQ',b);n.focus();try{n.setSelectionRange(p,p)}catch(e){}}}
  function content(){const A=ACC.ann;
    B.innerHTML=`<div class="stack"><div class="card"><h3 class="adm-h">${icon('megaphone')}Thông báo chung</h3><p class="small muted">Hiện trên trang chủ của mọi tài khoản cho tới khi họ bấm ẩn.</p>
      <textarea class="field" id="anT" style="min-height:96px;margin-top:10px" maxlength="240" placeholder="Ví dụ: Tối 31/10 có cuộc thi Midnight Rush, top 3 nhận 100 kẹo!" aria-label="Nội dung thông báo"></textarea>
      <div class="row" style="margin-top:10px"><select class="field" id="anL" style="width:auto" aria-label="Loại thông báo"><option value="info">Thông tin</option><option value="event">Sự kiện</option><option value="warn">Quan trọng</option></select><button class="btn primary" id="anGo">${icon('megaphone')}Đăng thông báo</button>${A?'<button class="btn" id="anDel">Gỡ thông báo</button>':''}<span class="small" id="anM"></span></div>
      ${A?`<p class="small muted" style="margin-top:8px">Đang hiển thị từ ${fmtT(A.t)} · đăng bởi @${esc(A.by)}</p>`:''}</div>
     <div class="card"><h3 class="adm-h">${icon('book')}Kho từ dùng chung · ${ACC.gw.length} từ</h3><p class="small muted">Từ thêm ở đây xuất hiện trong flashcard, ôn tập và minigame của mọi tài khoản.</p>
      <form class="nb-form" id="gwF" style="margin-top:10px" novalidate><input class="field" id="gwW" placeholder="Từ tiếng Anh" autocapitalize="off" spellcheck="false" aria-label="Từ tiếng Anh"><input class="field" id="gwV" placeholder="Nghĩa tiếng Việt" aria-label="Nghĩa tiếng Việt"><select class="field" id="gwP" aria-label="Loại từ"><option value="n">danh từ</option><option value="v">động từ</option><option value="adj">tính từ</option><option value="adv">trạng từ</option></select>
       <input class="field" id="gwI" placeholder="Phiên âm, vd /ˈɡəʊst/ (không bắt buộc)" aria-label="Phiên âm"><input class="field" id="gwE" placeholder="Câu ví dụ (không bắt buộc)" aria-label="Câu ví dụ" style="grid-column:span 2"><div class="row full"><button class="btn primary" type="submit">${icon('plus')}Thêm vào kho chung</button><span class="small" id="gwM"></span></div></form>
      <div class="dl" style="margin-top:14px">${ACC.gw.slice().reverse().map(w=>`<div class="di"><div class="main"><b>${esc(w.w)}</b> <span class="ipa">${esc(w.ipa)}</span> <span class="tag">${w.p}</span><p style="color:var(--fg)">${esc(w.vi)}</p>${w.ex?`<p>${esc(w.ex)}</p>`:''}</div><button class="icon-btn" data-gdel="${esc(w.w)}" aria-label="Xóa ${esc(w.w)}">${icon('trash')}</button></div>`).join('')||'<p class="muted small">Kho chung chưa có từ nào. Từ gốc của ứng dụng vẫn luôn có sẵn.</p>'}</div></div></div>`;
    if(A){$('#anT',b).value=A.text;$('#anL',b).value=A.level}}
  function log(){const L=ACC.log.filter(l=>!lq||(l.u+' '+l.m).toLowerCase().includes(lq.toLowerCase()));
    B.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:12px"><input class="field" id="lgQ" placeholder="Lọc theo người dùng hoặc nội dung" style="max-width:320px" aria-label="Lọc nhật ký"><span class="small muted">${ACC.log.length} sự kiện gần nhất</span></div><div class="log">${L.slice(0,120).map(logRow).join('')||'<p class="muted">Không có sự kiện phù hợp.</p>'}</div>`;
    const qi=$('#lgQ',b);qi.value=lq;qi.oninput=()=>{lq=qi.value;const p=qi.selectionStart;log();const n=$('#lgQ',b);n.focus();try{n.setSelectionRange(p,p)}catch(e){}}}
  const find=u=>ACC.users.find(x=>x.u===u);
  B.addEventListener('click',async e=>{const t=e.target;let x;
    if(x=t.closest('[data-det]')){openU=openU===x.dataset.det?null:x.dataset.det;users();return}
    if(t.closest('#adNew')){creating=true;users();$('#cfN',b).focus();return}
    if(t.closest('#cfX')){creating=false;users();return}
    if(x=t.closest('[data-lock]')){const a=find(x.dataset.lock);if(!a||a.u===CUR.u)return;a.locked=!a.locked;saveAcc();alog(`${a.locked?'Khóa':'Mở khóa'} tài khoản @${a.u}`);notice='';users();toast(a.locked?'Đã khóa tài khoản':'Đã mở khóa tài khoản','@'+a.u);return}
    if(x=t.closest('[data-role]')){const a=find(x.dataset.role);if(!a||a.u===CUR.u)return;if(a.role==='admin'&&ACC.users.filter(y=>y.role==='admin').length<=1)return;a.role=a.role==='admin'?'user':'admin';saveAcc();alog(`${a.role==='admin'?'Cấp':'Gỡ'} quyền quản trị cho @${a.u}`);users();return}
    if(x=t.closest('[data-reset]')){const a=find(x.dataset.reset);if(!a)return;const tmp=genTemp();a.salt=mkSalt();a.hash=await hashPw(tmp,a.salt);a.mustChange=true;saveAcc();alog(`Đặt lại mật khẩu cho @${a.u}`);
      notice=`<div class="tempw">${icon('key')}<span>Mật khẩu tạm của <b>@${esc(a.u)}</b>:</span><code id="tmpPw">${tmp}</code><button class="btn sm" data-copy="${tmp}">${icon('copy')}Sao chép</button><span class="small muted">Gửi cho người dùng. Họ sẽ phải đặt mật khẩu mới khi đăng nhập.</span></div>`;users();return}
    if(x=t.closest('[data-copy]')){const v=x.dataset.copy;try{await navigator.clipboard.writeText(v);toast('Đã sao chép mật khẩu tạm','')}catch(err){const c=$('#tmpPw',b);if(c){const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r)}toast('Hãy nhấn Ctrl C để sao chép','đã chọn sẵn mật khẩu')}return}
    if(x=t.closest('[data-del]')){conf=x.dataset.del;users();return}
    if(t.closest('[data-cancel]')){conf=null;users();return}
    if(x=t.closest('[data-delok]')){const u=x.dataset.delok;if(u===CUR.u)return;ACC.users=ACC.users.filter(y=>y.u!==u);try{localStorage.removeItem(ukey(u))}catch(err){}conf=null;if(openU===u)openU=null;saveAcc();alog(`Xóa tài khoản @${u}`);users();toast('Đã xóa tài khoản','@'+u);return}
    if(t.closest('#anGo')){const tx=clean($('#anT',b).value).slice(0,240);if(!tx){$('#anM',b).className='small note-bad';$('#anM',b).textContent='Hãy nhập nội dung thông báo.';return}ACC.ann={id:Date.now().toString(36),text:tx,level:$('#anL',b).value,t:Date.now(),by:CUR.u};saveAcc();alog('Đăng thông báo chung');renderAcctUI();content();toast('Đã đăng thông báo','mọi tài khoản sẽ thấy trên trang chủ');return}
    if(t.closest('#anDel')){ACC.ann=null;saveAcc();alog('Gỡ thông báo chung');renderAcctUI();content();return}
    if(x=t.closest('[data-gdel]')){const w=x.dataset.gdel;ACC.gw=ACC.gw.filter(y=>y.w!==w);syncGlobal();saveAcc();alog(`Xóa từ "${w}" khỏi kho chung`);content();return}
  });
  B.addEventListener('submit',async e=>{e.preventDefault();
    if(e.target.id==='adF'){const E=$('#cfE',b),name=clean($('#cfN',b).value),u=$('#cfU',b).value.trim().toLowerCase(),role=$('#cfR',b).value;let p=$('#cfP',b).value;E.className='small note-bad';
      const err=validName(name)||validUser(u);if(err){E.textContent=err;return}const auto=!p;if(auto)p=genTemp();if(p.length<6){E.textContent='Mật khẩu cần ít nhất 6 ký tự.';return}
      ACC.users.push(await mkAccount(u,name,p,role,{mustChange:true}));saveAcc();alog(`Tạo tài khoản @${u} (${role==='admin'?'quản trị':'học viên'})`);creating=false;
      notice=`<div class="tempw">${icon('key')}<span>Đã tạo <b>@${esc(u)}</b>. Mật khẩu ban đầu:</span><code id="tmpPw">${esc(p)}</code><button class="btn sm" data-copy="${esc(p)}">${icon('copy')}Sao chép</button><span class="small muted">Người dùng sẽ đổi mật khẩu ở lần đăng nhập đầu tiên.</span></div>`;users();return}
    if(e.target.id==='gwF'){const M=$('#gwM',b),w=clean($('#gwW',b).value).toLowerCase(),vi=clean($('#gwV',b).value);M.className='small note-bad';
      if(!/^[a-z]{2,20}$/.test(w)){M.textContent='Chỉ nhận một từ tiếng Anh viết liền, không dấu cách, không số.';return}if(WORDS.some(y=>y.w===w)||ACC.gw.some(y=>y.w===w)){M.textContent=`"${w}" đã có trong kho từ.`;return}if(!vi){M.textContent='Hãy nhập nghĩa tiếng Việt.';return}
      ACC.gw.push({w,vi,p:$('#gwP',b).value,ipa:clean($('#gwI',b).value),ex:clean($('#gwE',b).value)});syncGlobal();saveAcc();alog(`Thêm từ "${w}" vào kho chung`);content();toast('Đã thêm vào kho chung',w)}});
  paint();
}};

/* ---------- overrides ---------- */
VIEWS.ranks.sub='Xếp hạng theo XP của các tài khoản';
VIEWS.ranks.render=function(b){const rows=ACC.users.filter(a=>!a.locked).map(a=>{const st=userState(a.u);return{n:a.name,u:a.u,x:st.xp||0,s:st.streak||0,me:CUR&&a.u===CUR.u}}).sort((a,c)=>c.x-a.x);
  b.innerHTML=`<p class="small muted" style="margin-bottom:14px">Bảng xếp hạng của tất cả tài khoản đã đăng ký trên Hollow Lingo này.</p><div class="rank">${rows.map((r,k)=>`<div class="rk ${k<3?'top':''} ${r.me?'me':''}"><span class="n">${k+1}</span><span>${esc(r.n)}${r.me?' (bạn)':''} <small class="muted">@${esc(r.u)} · chuỗi ${r.s}</small></span><b>${r.x} XP</b></div>`).join('')}</div>
   ${rows.length<2?'<div class="card" style="margin-top:14px"><b>Chưa có đối thủ</b><p class="small muted" style="margin-top:4px">Rủ bạn bè đăng ký tài khoản để cùng thi đua XP mỗi tuần.</p></div>':''}`};
const _setR=VIEWS.settings.render;
VIEWS.settings.render=function(b){_setR(b);const n=$('#stN',b);if(n&&CUR){n.value=CUR.name;n.oninput=()=>{const v=clean(n.value);if(validName(v))return;CUR.name=v;S.name=v;saveAcc();save();renderHome()}}};
document.addEventListener('click',e=>{
  const ey=e.target.closest('[data-eye]');if(ey){const i=document.getElementById(ey.dataset.eye);if(i){const show=i.type==='password';i.type=show?'text':'password';ey.innerHTML=icon(show?'eyeoff':'eye');ey.setAttribute('aria-label',show?'Ẩn mật khẩu':'Hiện mật khẩu')}return}
  if(e.target.closest('#footOut')){logout();return}
  if(e.target.closest('#annX')&&ACC.ann){S.annSeen=ACC.ann.id;save();renderAcctUI()}
});
window.addEventListener('storage',e=>{if(e.key===AK){loadAcc();if(CUR){const a=ACC.users.find(x=>x.u===CUR.u);if(!a||a.locked){CUR=null;if(current)close();showAuth('login',a?'Tài khoản của bạn vừa bị khóa.':'Tài khoản của bạn đã bị xóa.');return}CUR=a;syncGlobal();renderAcctUI()}}});

/* ---------- boot ---------- */
(async function(){
  $('.top-icons').insertAdjacentHTML('afterbegin',`<button class="pill admin-pill" id="adminPill" data-open="admin" hidden>${icon('shield')}Quản trị</button>`);
  const av=$('#avatar');av.dataset.open='account';av.setAttribute('aria-label','Tài khoản của bạn');
  $('.sub').insertAdjacentHTML('afterend','<div class="ann" id="ann" hidden role="status"></div>');
  $('.foot').insertAdjacentHTML('beforeend','<span id="footUser"></span>');
  loadAcc();
  if(!ACC.users.some(a=>a.role==='admin')){ACC.users.unshift(await mkAccount('admin','Admin',DEF_ADMIN,'admin',{def:true}));saveAcc();alog('Khởi tạo tài khoản quản trị mặc định','admin')}
  const su=getSession(),a=su&&ACC.users.find(x=>x.u===su);
  if(a&&!a.locked&&!a.mustChange)enter(a);else showAuth('login','');
})();
