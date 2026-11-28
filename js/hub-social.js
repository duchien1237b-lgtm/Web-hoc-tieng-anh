/* ===================== Hollow Lingo v9: hub, social & rewards ===================== */
(function(){const SB=$('#stBody');if(!SB||SB._ub)return;const add=SB.addEventListener.bind(SB);SB._ub=[];SB.addEventListener=function(t,f,o){SB._ub.push([t,f,o]);add(t,f,o)};
  const clr=()=>{SB._ub.forEach(([t,f,o])=>SB.removeEventListener(t,f,o));SB._ub=[];SB.onclick=null};
  const _o=open;open=function(id){if(VIEWS[id])clr();return _o(id)};const _c=close;close=function(){_c();clr()}})();
Object.assign(IC,{
 users:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
 gift:'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
 ticket:'M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4zM13 5v2M13 11v2M13 17v2',
 wheel:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1',
 swords:'M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 6.5 14 2h3v3l-4.5 4.5M5 14l-2 2M7 17l-3 3',
 sofa:'M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2'
});
const WCOL={halloween:'#f0a35e',forest:'#8fd16a',angel:'#f3cf7a',hell:'#ff6a3d',space:'#8fb4ff'};
const WIC={halloween:'pumpkin',forest:'leaf',angel:'sun',hell:'flame',space:'planet'};
const WNAME=k=>(TPLS.find(t=>t.id===k)||{n:k}).n;
const ALLW=(()=>{const m=new Map();TPLS.forEach(T=>(TCFG[T.id].words||[]).forEach(w=>{if(/^[a-z]+$/.test(w.w)&&!m.has(w.w))m.set(w.w,{...w,wd:T.id})}));return[...m.values()].sort((a,c)=>a.w<c.w?-1:1)})();
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
function mkQ(w,pool,mode,R){R=R||Math.random;const others=pool.filter(x=>x.w!==w.w&&x.vi!==w.vi),ds=[];while(ds.length<3&&others.length)ds.push(others.splice(R()*others.length|0,1)[0]);
  const opts=[w,...ds];for(let i=opts.length-1;i>0;i--){const j=R()*(i+1)|0;[opts[i],opts[j]]=[opts[j],opts[i]]}const a=opts.indexOf(w),re=new RegExp('\\b'+w.w+'\\b','i');
  if(mode==='vi2en')return{q:`Từ nào nghĩa là <b>${esc(w.vi)}</b>?`,o:opts.map(x=>x.w),a,w};
  if(mode==='cloze'&&w.ex&&re.test(w.ex))return{q:`${esc(w.ex).replace(re,'<u>&nbsp;?&nbsp;</u>')}`,o:opts.map(x=>x.w),a,w};
  return{q:`<b>${w.w}</b> nghĩa là gì?`,o:opts.map(x=>esc(x.vi)),a,w}}
function seqQuiz(host,o){const qs=o.qs,time=o.time||10;let i=0,score=0,t0=0,raf=0,lock=false,dead=false;const res=[];
  host.innerHTML=`<div class="sq"><div class="sq-top"><span id="sqN"></span><div class="sq-bar"><i id="sqB"></i></div><span id="sqT" class="tnum"></span></div><div class="sq-q" id="sqQ"></div><div class="sq-o" id="sqO"></div></div>`;
  const show=()=>{if(dead)return;if(i>=qs.length){dead=true;o.onDone(score,res);return}const q=qs[i];$('#sqN',host).textContent=`${i+1}/${qs.length}`;$('#sqQ',host).innerHTML=`<span>${q.q}</span>`;
    $('#sqO',host).innerHTML=q.o.map((x,k)=>`<button class="opt" data-k="${k}">${x}</button>`).join('');t0=performance.now();lock=false;if(o.say&&q.w)speak(q.w.w);tick()};
  const tick=()=>{cancelAnimationFrame(raf);const f=()=>{if(dead||lock)return;const left=Math.max(0,time-(performance.now()-t0)/1000),B=$('#sqB',host),T=$('#sqT',host);if(B)B.style.width=left/time*100+'%';if(T)T.textContent=left.toFixed(1)+'s';if(left<=0){answer(-1);return}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  const answer=k=>{if(lock||dead)return;lock=true;cancelAnimationFrame(raf);const q=qs[i],ok=k===q.a,el=(performance.now()-t0)/1000;
    $$('#sqO .opt',host).forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('right');if(j===k&&!ok)x.classList.add('wrong')});
    if(ok)score++;res.push({ok,t:Math.min(time,el),w:q.w});sfx(ok?'ok':'bad');if(o.onStep)o.onStep(ok,el,q,i);i++;if(!dead)setTimeout(show,ok?600:1300)};
  host.addEventListener('click',e=>{const x=e.target.closest('#sqO .opt');if(x)answer(+x.dataset.k)});
  show();return{stop(){dead=true;cancelAnimationFrame(raf)}}}

/* ---------- rewards core ---------- */
const _ens9=ensureS;ensureS=function(){_ens9();S.coll=S.coll||{};S.collSet=S.collSet||{};S.freePacks=S.freePacks||0;S.room=S.room||{own:['moonwin','rug'],put:{window:'moonwin',floorC:'rug'}};S.bp=S.bp||{};S.camp=S.camp||{};S.boostUntil=S.boostUntil||0};
ensureS();
const _ax9=addXP;addXP=function(n,why){if(CUR&&S.boostUntil>Date.now()&&n>0){n=Math.round(n)*2;why=(why||'')+' · x2'}_ax9(n,why)};
const RW_TXT=r=>r.k==='candy'?`${r.n} kẹo`:r.k==='pack'?`${r.n} gói thẻ`:r.k==='boost'?`Bùa x2 XP ${r.m} phút`:r.k==='item'?(ITEMS[r.id]?ITEMS[r.id].vi:'Đồ trang trí'):r.k==='xp'?`${r.n} XP`:'';
const RW_IC=r=>({candy:'candy',pack:'cards',boost:'zap',item:'sofa',xp:'sparkle'})[r.k]||'gift';
function grant(r,why){if(!r)return;if(r.k==='candy'){S.candy+=r.n;S.candyTotal+=r.n}else if(r.k==='pack')S.freePacks+=r.n;else if(r.k==='boost')S.boostUntil=Math.max(Date.now(),S.boostUntil||0)+r.m*60e3;else if(r.k==='item'){if(!S.room.own.includes(r.id))S.room.own.push(r.id)}else if(r.k==='xp'){addXP(r.n,why||'Phần thưởng');return}save();renderExtra&&renderExtra();toast('Nhận: '+RW_TXT(r),why||'')}

/* ---------- 1) Duel: 2 players, one screen ---------- */
VIEWS.duel2={title:'Đấu 2 người',sub:'Hai người chung một màn hình, ai nhanh tay chọn đúng thì ghi điểm',ic:'swords',render(b){
  let names=['Người chơi 1','Người chơi 2'],goal=7,stack=innerWidth<760,sc=[0,0],q=null,lk=[0,0],busy=false,tm=0,qn=0;const pool=[...tplC().words.filter(w=>/^[a-z]+$/.test(w.w)),...ALLW];
  const setup=()=>{b.innerHTML=`<div class="stack" style="gap:16px;max-width:560px;margin:0 auto">
    <p class="muted">Đặt máy giữa hai người. Mỗi bên có bộ đáp án riêng. Ai chạm đúng trước được 1 điểm, chạm sai sẽ bị khóa tới câu sau. Ai đạt đủ điểm trước sẽ thắng.</p>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><label class="fl"><span>Người chơi 1</span><input class="field" id="d2a" maxlength="14" value="${esc(CUR?CUR.name:names[0])}"></label><label class="fl"><span>Người chơi 2</span><input class="field" id="d2b" maxlength="14" value="${esc(names[1])}"></label></div>
    <div class="row" style="gap:8px;flex-wrap:wrap"><span class="small muted">Điểm để thắng:</span>${[5,7,10].map(n=>`<button class="btn sm ${n===goal?'primary':''}" data-goal="${n}">${n}</button>`).join('')}</div>
    <label class="switch"><input type="checkbox" id="d2s" ${stack?'checked':''}>Ngồi đối diện (lật ngược nửa trên, hợp với điện thoại, máy tính bảng)</label>
    <button class="btn primary" id="d2go" style="align-self:flex-start">${icon('swords')}Vào trận</button></div>`;
    b.onclick=e=>{const g=e.target.closest('[data-goal]');if(g){goal=+g.dataset.goal;$$('[data-goal]',b).forEach(x=>x.classList.toggle('primary',x===g))}
      if(e.target.closest('#d2go')){names=[clean($('#d2a',b).value)||'Người chơi 1',clean($('#d2b',b).value)||'Người chơi 2'];stack=$('#d2s',b).checked;start()}}};
  const half=(p,top)=>`<div class="vp ${top?'top':''}" id="vp${p}" style="--pc:${p?'#ff7ab8':'#6fd3ff'}"><div class="vflash"></div><div class="vh"><span>${esc(names[p])}</span><span class="tnum" id="vs${p}">0</span></div><div class="pips">${'<i></i>'.repeat(goal)}</div><div class="vq" id="vq${p}">…</div><div class="vo" id="vo${p}"></div></div>`;
  function start(){sc=[0,0];qn=0;b.onclick=null;b.innerHTML=`<div class="vsw"><div class="vs ${stack?'vstk':''}">${stack?half(1,true)+half(0,false):half(0,false)+half(1,false)}</div><div class="vcount" id="vc"></div></div>`;
    b.onclick=e=>{const x=e.target.closest('.vo button');if(!x)return;tap(+x.dataset.p,+x.dataset.k)};
    let c=3;const C=$('#vc',b);const cd=()=>{if(!$('#vc',b))return;C.textContent=c||'Đấu!';tone(c?520:880,.2,'square',.05);if(c--<0){C.textContent='';next();return}tm=setTimeout(cd,700)};cd()}
  function next(){if(!$('#vp0',b))return;busy=false;lk=[0,0];qn++;const w=pick(pool,1)[0];q=mkQ(w,pool,qn%3===0?'vi2en':'en2vi');
    [0,1].forEach(p=>{const P=$('#vp'+p,b);P.classList.remove('lock');$('#vq'+p,b).innerHTML=qn%3===0?esc(w.vi):w.w;$('#vo'+p,b).innerHTML=q.o.map((o,k)=>`<button data-p="${p}" data-k="${k}">${o}</button>`).join('')})}
  function tap(p,k){if(busy||lk[p]||!q)return;const P=$('#vp'+p,b);
    if(k===q.a){busy=true;sc[p]++;sfx('ok');tone(p?740:620,.25,'triangle',.07);P.classList.add('hit');setTimeout(()=>P.classList.remove('hit'),60);
      [0,1].forEach(j=>{$$('#vo'+j+' button',b).forEach((x,i)=>{if(i===q.a)x.classList.add('right')})});$('#vs'+p,b).textContent=sc[p];$$('#vp'+p+' .pips i',b).forEach((x,i)=>x.classList.toggle('on',i<sc[p]));
      if(qn%3!==0)speak(q.w.w);
      if(sc[p]>=goal){P.classList.add('win');setTimeout(()=>finish(p),900)}else tm=setTimeout(next,1100)}
    else{lk[p]=1;sfx('bad');P.classList.add('lock');$$('#vo'+p+' button',b)[k].classList.add('wrong');if(lk[0]&&lk[1]){busy=true;[0,1].forEach(j=>$$('#vo'+j+' button',b)[q.a].classList.add('right'));tm=setTimeout(next,1400)}}}
  function finish(p){candyBurst();sfx('xp');b.onclick=null;
    b.innerHTML=`<div class="result"><h3>${esc(names[p])} thắng!</h3><div class="vsres"><div><div class=\"vsn ${p===0?'vw':''}\">${sc[0]}</div><b>${esc(names[0])}</b></div><div class="vsx">VS</div><div><div class=\"vsn ${p===1?'vw':''}\">${sc[1]}</div><b>${esc(names[1])}</b></div></div><p class="muted">${qn} câu đã chơi · cả hai cùng được ôn từ vựng</p>
     <div class="row center" style="margin-top:18px"><button class="btn primary" id="d2r">${icon('refresh')}Tái đấu</button><button class="btn" id="d2n">Đổi người chơi</button><button class="btn" data-close>Về trang chính</button></div></div>`;
    $('#d2r',b).onclick=start;$('#d2n',b).onclick=setup;addXP(15,'Đấu 2 người');gameDone('duel2')}
  setup();return()=>{clearTimeout(tm);b.onclick=null};
}};

/* ---------- 2) Async challenges between accounts ---------- */
ACC.duels=ACC.duels||[];ACC.clans=ACC.clans||[];
const BOTS=[{u:'@boo',name:'Boo (dễ)',acc:.6,sp:5},{u:'@witch',name:'Phù thủy Hex (khó)',acc:.86,sp:3}];
const uName=u=>{const B=BOTS.find(x=>x.u===u);if(B)return B.name;const a=ACC.users.find(x=>x.u===u);return a?a.name:'@'+u};
const genSet=(seed,n)=>{const R=rng32(seed),used=new Set(),qs=[];while(qs.length<n){const w=ALLW[R()*ALLW.length|0];if(used.has(w.w))continue;used.add(w.w);qs.push(mkQ(w,ALLW,['en2vi','vi2en','cloze'][R()*3|0],R))}return qs};
const ptsOf=res=>res.reduce((s,r)=>s+(r.ok?100+Math.round(Math.max(0,8-r.t)*12):0),0);
const avOf=u=>{const st=userState(u);return avatarSVG(st&&st.avatar,40)};
VIEWS.chal={title:'Thách đấu',sub:'Gửi bộ 10 câu cho bạn bè hoặc bot, ai nhiều điểm hơn thắng',ic:'zap',render(b){
  let tab='inbox',qz=null;const me=CUR.u;
  const mine=()=>ACC.duels.filter(d=>d.from===me||d.to===me);
  const inbox=()=>ACC.duels.filter(d=>d.to===me&&d.ts==null);
  const winner=d=>d.ts==null?null:d.fs===d.ts?'draw':d.fs>d.ts?d.from:d.to;
  const paint=()=>{const ib=inbox(),hist=mine().filter(d=>d.ts!=null).slice(0,30),pend=mine().filter(d=>d.from===me&&d.ts==null);
    const others=ACC.users.filter(a=>a.u!==me&&!a.locked);
    b.innerHTML=`<div class="tabs" role="tablist">${[['inbox',`Hộp thư${ib.length?` (${ib.length})`:''}`],['new','Gửi thách đấu'],['hist','Lịch sử']].map(([k,t])=>`<button role="tab" data-tab="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div><div id="chB"></div>`;
    const B=$('#chB',b);
    if(tab==='inbox'){B.innerHTML=(ib.length?`<div class="plist">${ib.map(d=>`<div class="plr"><span class="av">${avOf(d.from)}</span><div><b>${esc(uName(d.from))} thách đấu bạn</b><small>${fmtT(d.t)} · đối thủ đạt ${d.fs} điểm</small></div><button class="btn sm primary" data-play="${d.id}">${icon('swords')}Nhận lời</button></div>`).join('')}</div>`:`<div class="card" style="text-align:center"><p class="muted">Chưa có lời thách đấu nào.</p></div>`)
       +(pend.length?`<h4 style="margin:18px 0 8px">Đang chờ đối thủ</h4><div class="plist">${pend.map(d=>`<div class="plr"><span class="av">${avOf(d.to)}</span><div><b>${esc(uName(d.to))}</b><small>Bạn đạt ${d.fs} điểm · gửi ${fmtT(d.t)}</small></div><span class="tag">Chờ</span></div>`).join('')}</div>`:'')}
    else if(tab==='new'){B.innerHTML=`<p class="muted" style="margin-bottom:12px">Bạn chơi trước 10 câu (8 giây mỗi câu, trả lời nhanh được thêm điểm). Đối thủ sẽ nhận đúng bộ câu đó khi đăng nhập trên máy này. Thắng được 40 kẹo.</p>
       <h4 style="margin-bottom:8px">Bot luyện tập</h4><div class="plist">${BOTS.map(x=>`<div class="plr"><span class="av">${icon('ghost')}</span><div><b>${x.name}</b><small>Trả lời ngay sau khi bạn chơi xong</small></div><button class="btn sm primary" data-to="${x.u}">Thách đấu</button></div>`).join('')}</div>
       <h4 style="margin:18px 0 8px">Người chơi trên máy này</h4>${others.length?`<div class="plist">${others.map(a=>`<div class="plr"><span class="av">${avOf(a.u)}</span><div><b>${esc(a.name)}</b><small>@${esc(a.u)} · cấp ${Math.floor((userState(a.u).xp||0)/LV)+1}</small></div><button class="btn sm" data-to="${a.u}">Thách đấu</button></div>`).join('')}</div>`:`<div class="card"><p class="muted small">Chưa có tài khoản nào khác. Bạn bè có thể đăng ký trên cùng máy này (Đăng xuất rồi chọn Đăng ký) để thách đấu nhau.</p></div>`}`}
    else{B.innerHTML=hist.length?`<div class="plist">${hist.map(d=>{const op=d.from===me?d.to:d.from,my=d.from===me?d.fs:d.ts,their=d.from===me?d.ts:d.fs,w=winner(d),won=w===me,claimed=d.from===me?d.fc:d.tc;
        return `<div class="plr ${won?'me':''}"><span class="av">${BOTS.some(x=>x.u===op)?icon('ghost'):avOf(op)}</span><div><b>${w==='draw'?'Hòa':won?'Thắng':'Thua'} · ${my} – ${their}</b><small>với ${esc(uName(op))} · ${fmtT(d.t)}</small></div>${won&&!claimed?`<button class="btn sm primary" data-claim="${d.id}">${icon('candy')}Nhận 40 kẹo</button>`:`<button class="btn sm" data-to="${op}">Đấu lại</button>`}</div>`}).join('')}</div>`:`<div class="card" style="text-align:center"><p class="muted">Chưa có trận nào kết thúc.</p></div>`}};
  function play(seed,label,onDone){b.innerHTML=`<div class="clue"><small>${esc(label)}</small><b>10 câu · 8 giây mỗi câu</b></div><div id="chQ"></div>`;qz=seqQuiz($('#chQ',b),{qs:genSet(seed,10),time:8,onDone:(s,res)=>onDone(ptsOf(res),s)})}
  function resultView(d){const me1=d.from===me,my=me1?d.fs:d.ts,th=me1?d.ts:d.fs,w=winner(d),op=me1?d.to:d.from;
    b.innerHTML=`<div class="result"><h3>${w==='draw'?'Hòa nhau!':w===me?'Bạn thắng!':'Bạn thua rồi'}</h3><div class="vsres"><div><div class=\"vsn ${w===me?'vw':''}\">${my}</div><b>Bạn</b></div><div class="vsx">VS</div><div><div class=\"vsn ${w===op?'vw':''}\">${th}</div><b>${esc(uName(op))}</b></div></div>
      <div class="row center" style="margin-top:18px"><button class="btn primary" data-back>Về thách đấu</button><button class="btn" data-close>Về trang chính</button></div></div>`;if(w===me){candyBurst();claim(d)}}
  function claim(d){if(d.from===me){if(d.fc)return;d.fc=1}else{if(d.tc)return;d.tc=1}saveAcc();grant({k:'candy',n:40},'Thắng thách đấu');S.flags.chalWin=1;save();checkAch()}
  b.addEventListener('click',e=>{let x;
    if(x=e.target.closest('[data-tab]')){tab=x.dataset.tab;paint();return}
    if(e.target.closest('[data-back]')){tab='hist';paint();return}
    if(x=e.target.closest('[data-claim]')){const d=ACC.duels.find(y=>y.id===x.dataset.claim);if(d){claim(d);paint()}return}
    if(x=e.target.closest('[data-to]')){const to=x.dataset.to,seed=(Math.random()*2**31)|0;
      play(seed,'Lượt của bạn · đối thủ: '+uName(to),pts=>{const d={id:'d'+Date.now().toString(36),from:me,to,seed,fs:pts,ts:null,t:Date.now()};
        const B=BOTS.find(y=>y.u===to);if(B){const R=rng32(seed^777);let s=0;for(let i=0;i<10;i++)if(R()<B.acc)s+=100+Math.round(Math.max(0,8-(B.sp+R()*3))*12);d.ts=s;ACC.duels.unshift(d);saveAcc();addXP(20,'Thách đấu '+B.name);resultView(d)}
        else{ACC.duels.unshift(d);ACC.duels=ACC.duels.slice(0,200);saveAcc();alog('Gửi thách đấu tới @'+to);addXP(20,'Gửi thách đấu');b.innerHTML=`<div class="result"><h3>Đã gửi thách đấu!</h3><p class="score">Bạn đạt ${pts} điểm</p><p class="muted">${esc(uName(to))} sẽ thấy lời thách đấu khi đăng nhập.</p><div class="row center" style="margin-top:18px"><button class="btn primary" data-back>Về thách đấu</button><button class="btn" data-close>Về trang chính</button></div></div>`}});return}
    if(x=e.target.closest('[data-play]')){const d=ACC.duels.find(y=>y.id===x.dataset.play);if(!d)return;play(d.seed,'Đáp lời '+uName(d.from),pts=>{d.ts=pts;saveAcc();addXP(20,'Đấu với '+uName(d.from));resultView(d)})}});
  paint();return()=>{if(qz)qz.stop()};
}};

/* ---------- 3) Weekly leaderboard (real accounts) ---------- */
const clanOf=u=>ACC.clans.find(c=>c.members.includes(u));
const weekXpOf=u=>{const st=userState(u);return st.week&&st.week.id===weekId()?st.week.xp:0};
const nextMon=()=>{const d=new Date(weekId());d.setDate(d.getDate()+7);return d.getTime()};
const cdTxt=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return d?`${d} ngày ${h} giờ`:`${h} giờ ${m} phút`};
VIEWS.ranks={title:'Bảng xếp hạng',sub:'Giải đấu tuần giữa các tài khoản trên máy này',ic:'trophy',render(b){
  let tab='week';
  const paint=()=>{let rows;
    if(tab==='clan')rows=ACC.clans.map(c=>({n:c.name,x:c.members.reduce((s,u)=>s+weekXpOf(u),0),sub:`${c.members.length} thành viên`,clan:c,me:c.members.includes(CUR.u)}));
    else{rows=ACC.users.filter(a=>!a.locked).map(a=>{const st=userState(a.u),c=clanOf(a.u);return{n:a.name,u:a.u,x:tab==='week'?weekXpOf(a.u):(st.xp||0),sub:`@${a.u}${c?' · '+c.name:''}`,av:avatarSVG(st.avatar,56),me:a.u===CUR.u}});
      if(rows.length<5)LEAD.slice(0,6-rows.length).forEach(([n,x])=>rows.push({n,x:tab==='week'?Math.round(x/7):x,sub:'học viên mẫu',demo:1,av:avatarSVG({col:hash(n)%6,hat:['witch','none','crown'][hash(n)%3]},56)}))}
    rows.sort((a,c)=>c.x-a.x);const M=['#c9ccd1','#f6cf45','#c08457'],top=[rows[1],rows[0],rows[2]];
    b.innerHTML=`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px"><div class="tabs" style="margin:0">${[['week','Tuần này'],['all','Mọi thời đại'],['clan','Bang hội']].map(([k,t])=>`<button data-tab="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div>${tab!=='all'?`<span class="tag">${icon('timer')}Làm mới sau <b class="cdown" id="rkCd">${cdTxt(nextMon()-Date.now())}</b></span>`:''}</div>
     ${rows.length?`<div class="podium">${top.map((r,i)=>r?`<div class="pd" style="--mc:${M[i]}"><div class="av">${r.clan?`<span class="emb sm" style="--cc:${r.clan.col}">${icon(r.clan.ic)}</span>`:r.av||''}</div><b>${esc(r.n)}</b><small>${r.x} XP</small><div class="blk" style="height:${[78,104,60][i]}px">${[2,1,3][i]}</div></div>`:'<div></div>').join('')}</div>`:''}
     <div class="rank">${rows.map((r,k)=>`<div class="rk ${k<3?'top':''} ${r.me?'me':''}" style="${r.demo?'opacity:.6':''}"><span class="n">${k+1}</span><span>${esc(r.n)}<small class="muted" style="display:block;font-size:12px">${esc(r.sub)}</small></span><b>${r.x} XP</b></div>`).join('')||'<p class="muted">Chưa có bang hội nào. Hãy lập bang trong mục Bang hội.</p>'}</div>
     <p class="small muted" style="margin-top:12px">${tab==='week'?'XP tuần tính từ thứ Hai. Hạng giải đấu của bạn: <b>'+tierOf(S.week.xp)[1]+'</b>.':''} Dòng mờ là học viên mẫu, chỉ hiện khi máy có ít tài khoản.</p>`};
  b.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){tab=t.dataset.tab;paint()}});
  ensureWeek();paint();const iv=setInterval(()=>{const c=$('#rkCd',b);if(c)c.textContent=cdTxt(nextMon()-Date.now())},30000);return()=>clearInterval(iv);
}};

/* ---------- 4) Clans ---------- */
const CL_IC=['ghost','leaf','sun','flame','planet','crown','sword','moon','zap','heart','eye','wand'],CL_COL=['#f0a35e','#8fd16a','#f3cf7a','#ff6a3d','#8fb4ff','#ff8fd0','#c47bff','#7fe0d0'];
const CHEST=[[300,30],[1000,80],[2500,150]];
VIEWS.clan={title:'Bang hội',sub:'Lập hội cùng bạn bè, góp XP tuần để mở rương chung',ic:'users',render(b){
  let form={ic:'ghost',col:CL_COL[0]};const me=CUR.u;
  const paint=()=>{const c=clanOf(me);ensureWeek();
    if(!c){b.innerHTML=`<div class="grid" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px;align-items:start" id="clG">
      <div><h4 style="margin-bottom:10px">Các bang hội</h4>${ACC.clans.length?`<div class="plist">${ACC.clans.map(k=>`<div class="plr"><span class="emb sm" style="--cc:${k.col}">${icon(k.ic)}</span><div><b>${esc(k.name)}</b><small>${k.members.length}/10 thành viên · ${k.members.reduce((s,u)=>s+weekXpOf(u),0)} XP tuần${k.motto?' · “'+esc(k.motto)+'”':''}</small></div><div class="row" style="gap:6px">${k.members.length<10?`<button class="btn sm primary" data-join="${k.id}">Gia nhập</button>`:'<span class="tag">Đầy</span>'}${isAdmin()?`<button class="btn sm" data-del="${k.id}" aria-label="Xóa bang">${icon('trash')}</button>`:''}</div></div>`).join('')}</div>`:'<div class="card"><p class="muted">Chưa có bang hội nào. Hãy là người đầu tiên lập bang!</p></div>'}</div>
      <div class="card stack" style="gap:12px"><h4>Lập bang hội mới</h4><label class="fl"><span>Tên bang</span><input class="field" id="clN" maxlength="20" placeholder="Ví dụ: Hội Bí Ngô"></label><label class="fl"><span>Khẩu hiệu</span><input class="field" id="clM" maxlength="40" placeholder="Học mỗi ngày, sợ gì ma"></label>
       <div><span class="small muted">Biểu tượng</span><div class="pickrow" style="margin-top:6px">${CL_IC.map(i=>`<button data-ic="${i}" class="${form.ic===i?'on':''}" aria-label="${i}">${icon(i)}</button>`).join('')}</div></div>
       <div><span class="small muted">Màu</span><div class="pickrow" style="margin-top:6px">${CL_COL.map(c=>`<button data-col="${c}" class="${form.col===c?'on':''}" style="background:${c}" aria-label="màu"></button>`).join('')}</div></div>
       <p class="auth-err" id="clE"></p><button class="btn primary" id="clGo">${icon('plus')}Lập bang · ${isAdmin()?'miễn phí (admin)':'50 kẹo'}</button></div></div>`;
      if(innerWidth<760)$('#clG',b).style.gridTemplateColumns='1fr';return}
    const wx=c.members.reduce((s,u)=>s+weekXpOf(u),0),tot=c.members.reduce((s,u)=>s+(userState(u).xp||0),0),lv=Math.floor(Math.sqrt(tot/400))+1;S.clanCl=S.clanCl&&S.clanCl.w===weekId()?S.clanCl:{w:weekId(),c:{}};
    b.innerHTML=`<div class="clanb" style="--cc:${c.col}"><span class="emb">${icon(c.ic)}</span><div style="flex:1;min-width:180px"><span class="eyebrow">Bang hội · cấp ${lv}</span><h3 style="font-size:28px;font-family:var(--display)">${esc(c.name)}</h3><p class="muted">${c.motto?'“'+esc(c.motto)+'”':''}</p></div><div style="text-align:right"><div class="big-n tnum" style="font-size:30px">${wx}</div><small class="muted">XP tuần của cả bang</small></div></div>
      <h4>Rương bang hội tuần này</h4><div class="chest">${CHEST.map(([need,cd],i)=>{const ok=wx>=need,got=S.clanCl.c[i];return `<div class="card ${ok?'ok':''}">${icon('gift')}<b>${need} XP</b><small class="muted">${cd} kẹo mỗi người</small>${got?'<span class="tag ok">Đã nhận</span>':ok?`<button class="btn sm primary" data-chest="${i}">Mở rương</button>`:`<div class="xpbar" style="width:100%"><i style="width:${Math.min(100,wx/need*100)}%"></i></div>`}</div>`}).join('')}</div>
      <div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start" id="clG"><div><h4 style="margin-bottom:8px">Thành viên (${c.members.length}/10)</h4><div class="plist">${[...c.members].sort((a,d)=>weekXpOf(d)-weekXpOf(a)).map(u=>`<div class="plr ${u===me?'me':''}"><span class="av">${avOf(u)}</span><div><b>${esc(uName(u))}${u===c.owner?' 👑':''}</b><small>@${esc(u)}</small></div><b class="tnum">${weekXpOf(u)} XP</b></div>`).join('')}</div></div>
      <div><h4 style="margin-bottom:8px">Bảng tin bang</h4><div class="wall" id="clW">${(c.wall||[]).map(m=>`<div><time>${fmtT(m.t)}</time><b>${esc(uName(m.u))}:</b> ${esc(m.m)}</div>`).join('')||'<div class="muted">Chưa có lời nhắn. Hãy chào cả bang!</div>'}</div>
       <form id="clF" class="row" style="gap:8px;margin-top:8px;flex-wrap:nowrap"><input class="field" id="clT" maxlength="120" placeholder="Nhắn cho cả bang (tiếng Anh càng tốt!)"><button class="btn primary" aria-label="Gửi">${icon('send')}</button></form></div></div>
      <div class="row" style="gap:8px;margin-top:18px"><button class="btn" id="clL">${icon('logout')}Rời bang</button>${isAdmin()?`<button class="btn" data-del="${c.id}">${icon('trash')}Xóa bang (admin)</button>`:''}</div>`;
    if(innerWidth<760)$('#clG',b).style.gridTemplateColumns='1fr'};
  b.addEventListener('click',e=>{let x;
    if(x=e.target.closest('[data-ic]')){form.ic=x.dataset.ic;$$('[data-ic]',b).forEach(y=>y.classList.toggle('on',y===x));return}
    if(x=e.target.closest('[data-col]')){form.col=x.dataset.col;$$('[data-col]',b).forEach(y=>y.classList.toggle('on',y===x));return}
    if(e.target.closest('#clGo')){const n=clean($('#clN',b).value).slice(0,20),E=$('#clE',b);if(n.length<3){E.textContent='Tên bang cần ít nhất 3 ký tự.';return}if(ACC.clans.some(k=>k.name.toLowerCase()===n.toLowerCase())){E.textContent='Tên bang này đã có người dùng.';return}
      if(!isAdmin()){if(S.candy<50){E.textContent='Bạn cần 50 kẹo để lập bang.';return}S.candy-=50}
      ACC.clans.push({id:'c'+Date.now().toString(36),name:n,motto:clean($('#clM',b).value).slice(0,40),ic:form.ic,col:form.col,owner:me,members:[me],wall:[],t:Date.now()});saveAcc();alog('Lập bang '+n);S.flags.clan=1;save();checkAch();candyBurst();toast('Đã lập bang '+n,'mời bạn bè cùng gia nhập');paint();return}
    if(x=e.target.closest('[data-join]')){const k=ACC.clans.find(y=>y.id===x.dataset.join);if(k&&k.members.length<10){k.members.push(me);saveAcc();alog('Gia nhập bang '+k.name);S.flags.clan=1;save();checkAch();toast('Chào mừng tới '+k.name,'');sfx('xp');paint()}return}
    if(x=e.target.closest('[data-del]')){ACC.clans=ACC.clans.filter(y=>y.id!==x.dataset.del);saveAcc();alog('Admin xóa một bang hội');toast('Đã xóa bang','');paint();return}
    if(x=e.target.closest('[data-chest]')){const i=+x.dataset.chest;S.clanCl.c[i]=1;grant({k:'candy',n:CHEST[i][1]},'Rương bang hội');candyBurst();paint();return}
    if(e.target.closest('#clL')){const c=clanOf(me);if(!c)return;if(x=$('#clL',b),x.dataset.sure!=='1'){x.dataset.sure='1';x.innerHTML=icon('logout')+'Bấm lần nữa để rời';return}
      c.members=c.members.filter(u=>u!==me);if(!c.members.length)ACC.clans=ACC.clans.filter(y=>y!==c);else if(c.owner===me)c.owner=c.members[0];saveAcc();alog('Rời bang '+c.name);paint()}});
  b.addEventListener('submit',e=>{e.preventDefault();const c=clanOf(me),t=clean($('#clT',b).value).slice(0,120);if(!c||!t)return;c.wall=[{u:me,t:Date.now(),m:t},...(c.wall||[])].slice(0,30);saveAcc();paint()});
  paint();
}};

/* ---------- 5) Word card collection ---------- */
const RAR={C:['Thường','#9aa0a6',2],R:['Hiếm','#59a8ff',5],E:['Sử thi','#c47bff',12],L:['Huyền thoại','#ffcf4a',30]};
const rarOf=w=>{const h=hash(w.w)%100;return h<5?'L':h<17?'E':h<42?'R':'C'};
const CARDS=ALLW.map(w=>({...w,r:rarOf(w)}));
function cardHTML(c,opts){opts=opts||{};const n=S.coll[c.w]||0;
  return `<div class="wcard ${c.r}" style="--wc:${WCOL[c.wd]}" data-card="${c.w}"><div class="in">${opts.nw?'<span class="nw">MỚI</span>':''}<span class="gem">${RAR[c.r][0].toUpperCase()}</span><span class="wi">${icon(WIC[c.wd])}</span><span class="ww">${c.w}</span><span class="wp">${esc(c.ipa||'')}</span><span class="wv">${esc(c.vi)}</span>${n>1&&!opts.nc?`<span class="cnt">x${n}</span>`:''}</div></div>`}
function drawPack(){const roll=()=>{const x=Math.random();return x<.03?'L':x<.13?'E':x<.4?'R':'C'},out=[];for(let i=0;i<5;i++){let r=roll();if(i===4&&out.every(c=>c.r==='C')&&r==='C')r='R';const L=CARDS.filter(c=>c.r===r);out.push(L[Math.random()*L.length|0])}return out}
VIEWS.cards={title:'Bộ sưu tập thẻ',sub:'Mở gói thẻ từ vựng, sưu tầm đủ bộ của 5 thế giới',ic:'cards',render(b){
  let tab='all',sel=null;
  const paint=()=>{const own=CARDS.filter(c=>S.coll[c.w]).length,list=tab==='all'?CARDS:CARDS.filter(c=>c.wd===tab);
    const setOf=k=>{const L=CARDS.filter(c=>c.wd===k);return[L.filter(c=>S.coll[c.w]).length,L.length]};
    b.innerHTML=`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px"><div><div class="big-n tnum" style="font-size:30px">${own}<small style="font-size:15px;color:var(--muted)"> / ${CARDS.length} thẻ</small></div><div class="xpbar" style="width:220px"><i style="width:${own/CARDS.length*100}%"></i></div></div>
      <div class="row" style="gap:8px;flex-wrap:wrap">${S.freePacks?`<button class="btn primary" data-pack="free">${icon('gift')}Mở gói miễn phí (${S.freePacks})</button>`:''}<button class="btn ${S.freePacks?'':'primary'}" data-pack="buy" ${S.candy>=30||isAdmin()?'':'disabled'}>${icon('cards')}Mua gói 5 thẻ · ${isAdmin()?'miễn phí':'30 kẹo'}</button></div></div>
      <div class="wbar">${['all',...TPLS.map(t=>t.id)].map(k=>{const s=k==='all'?null:setOf(k);return `<button data-wt="${k}" class="${tab===k?'on':''}">${k==='all'?'Tất cả':WNAME(k)+` ${s[0]}/${s[1]}`}</button>`}).join('')}</div>
      ${tab!=='all'?(()=>{const[a,n]=setOf(tab),done=a>=n,got=S.collSet[tab];return `<div class="card row" style="justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap"><span>${icon('trophy')} Sưu tầm đủ ${n} thẻ ${WNAME(tab)} để nhận <b>120 kẹo</b> và 1 gói thẻ.</span>${got?'<span class="tag ok">Đã nhận</span>':done?`<button class="btn sm primary" data-set="${tab}">Nhận thưởng bộ</button>`:`<span class="tag">${a}/${n}</span>`}</div>`})():''}
      <div id="cdD"></div>
      <div class="album">${list.map(c=>S.coll[c.w]?cardHTML(c):`<div class="wcard no ${c.r}" style="--rc:${RAR[c.r][1]}"><div class="in">?</div></div>`).join('')}</div>
      <p class="small muted" style="margin-top:12px">Độ hiếm: ${Object.values(RAR).map(r=>`<b style="color:${r[1]}">${r[0]}</b>`).join(' · ')}. Thẻ trùng tự đổi thành kẹo. Chạm vào thẻ để nghe phát âm.</p>`;
    if(sel)detail(sel)};
  function detail(w){const c=CARDS.find(x=>x.w===w);if(!c)return;sel=w;const D=$('#cdD',b);D.innerHTML=`<div class="cdet">${cardHTML(c)}<div class="stack" style="gap:8px"><span class="tag" style="align-self:flex-start;color:${RAR[c.r][1]}">${RAR[c.r][0]} · ${WNAME(c.wd)}</span><h3 style="font-size:30px;font-family:var(--display)">${c.w} <small class="muted" style="font-size:15px">${esc(c.ipa||'')} · ${esc(c.p||'')}</small></h3><p style="font-size:18px;font-weight:700">${esc(c.vi)}</p><p class="muted" style="font-style:italic">${esc(c.ex||'')}</p><div class="row" style="gap:8px"><button class="btn sm" data-say="${c.w}">${icon('volume')}Nghe</button><span class="tag">Sở hữu x${S.coll[c.w]}</span></div></div></div>`;speak(c.w)}
  function openPack(free){if(free){if(!S.freePacks)return;S.freePacks--}else if(!isAdmin()){if(S.candy<30)return;S.candy-=30}
    const P=drawPack(),fresh=P.map(c=>!S.coll[c.w]);let refund=0;P.forEach((c,i)=>{if(!fresh[i]&&S.coll[c.w])refund+=RAR[c.r][2];S.coll[c.w]=(S.coll[c.w]||0)+1});
    S.candy+=refund;S.candyTotal+=refund;save();renderExtra();checkAch();sfx('xp');
    b.innerHTML=`<div class="clue"><small>Chạm từng thẻ để lật</small><b>Gói thẻ từ vựng</b></div><div class="packrow">${P.map((c,i)=>`<div class="flipw" data-flip="${i}"><div class="fl"><div class="fb">${icon('sparkle')}</div><div class="ff">${cardHTML(c,{nw:fresh[i],nc:1})}</div></div></div>`).join('')}</div>
      <p class="muted center" style="text-align:center">${refund?`Thẻ trùng đổi được <b>${refund} kẹo</b>.`:'&nbsp;'}</p><div class="row center" style="gap:8px;margin-top:12px"><button class="btn" id="pkAll">Lật tất cả</button><button class="btn primary" id="pkBack">Về bộ sưu tập</button></div>`;
    const flip=el=>{if(el.classList.contains('on'))return;el.classList.add('on');const c=P[+el.dataset.flip];tone({C:520,R:660,E:820,L:1040}[c.r],.25,'triangle',.06);if(c.r==='E'||c.r==='L'){candyBurst();HX.stinger&&c.r==='L'&&tone(1320,.6,'sine',.06)}setTimeout(()=>speak(c.w),250)};
    $$('.flipw',b).forEach(el=>el.onclick=()=>flip(el));$('#pkAll',b).onclick=()=>$$('.flipw',b).forEach((el,i)=>setTimeout(()=>flip(el),i*220));$('#pkBack',b).onclick=()=>{sel=null;paint()}}
  b.addEventListener('click',e=>{let x;if(x=e.target.closest('[data-pack]')){openPack(x.dataset.pack==='free');return}if(x=e.target.closest('[data-wt]')){tab=x.dataset.wt;sel=null;paint();return}
    if(x=e.target.closest('[data-set]')){S.collSet[x.dataset.set]=1;grant({k:'candy',n:120},'Đủ bộ thẻ '+WNAME(x.dataset.set));S.freePacks++;save();candyBurst();paint();return}
    if(x=e.target.closest('[data-say]')){speak(x.dataset.say);return}
    if(x=e.target.closest('.album [data-card]')){detail(x.dataset.card);$('#cdD',b).scrollIntoView({behavior:'smooth',block:'nearest'})}});
  paint();
}};

/* ---------- 6) Lucky wheel ---------- */
const WHEEL=[{k:'candy',n:10,c:'#5b4b86',w:22},{k:'xp',n:30,c:'#2f5a32',w:16},{k:'candy',n:25,c:'#a3311a',w:18},{k:'pack',n:1,c:'#26305e',w:10},{k:'boost',m:15,c:'#8a5a12',w:10},{k:'none',c:'#2a2a33',w:9},{k:'candy',n:100,c:'#b8860b',w:4},{k:'card',c:'#5a1d14',w:11}];
VIEWS.wheel={title:'Vòng quay may mắn',sub:'Mỗi ngày một lượt quay miễn phí',ic:'wheel',render(b){
  let ang=0,spinning=false,raf=0;const N=WHEEL.length,seg=360/N;
  const lab=s=>s.k==='none'?'Hụt':s.k==='card'?'1 thẻ':s.k==='boost'?'x2 XP':RW_TXT(s).replace(' gói thẻ',' gói').replace(' kẹo','🍬');
  const free=()=>S.wheelDay!==dayKey();
  const svg=()=>{let s='';WHEEL.forEach((x,i)=>{const a0=(i*seg-90)*Math.PI/180,a1=((i+1)*seg-90)*Math.PI/180,r=100;s+=`<path d="M0 0L${(Math.cos(a0)*r).toFixed(2)} ${(Math.sin(a0)*r).toFixed(2)}A${r} ${r} 0 0 1 ${(Math.cos(a1)*r).toFixed(2)} ${(Math.sin(a1)*r).toFixed(2)}Z" fill="${x.c}" stroke="rgba(255,255,255,.25)" stroke-width=".8"/>`;
      const am=(i+.5)*seg;s+=`<g transform="rotate(${am}) translate(0 -66)"><text text-anchor="middle" dominant-baseline="middle" font-size="10" font-weight="800" fill="#fff" font-family="Bricolage Grotesque,sans-serif">${lab(x)}</text></g>`});
    for(let i=0;i<N*2;i++){const a=(i*seg/2-90)*Math.PI/180;s+=`<circle cx="${(Math.cos(a)*96).toFixed(2)}" cy="${(Math.sin(a)*96).toFixed(2)}" r="2" style="fill:${i%2?'#fff':'var(--candle)'}"/>`}
    return `<svg class="wh" viewBox="-104 -104 208 208"><circle r="103" style="fill:var(--ink);stroke:var(--candle)" stroke-width="3"/><g id="whG">${s}</g></svg>`};
  const paint=()=>{const bo=S.boostUntil>Date.now();b.innerHTML=`${bo?`<div class="boostb">${icon('zap')}Bùa x2 XP đang hoạt động · còn <span class="cdown" id="whB">${Math.ceil((S.boostUntil-Date.now())/6e4)} phút</span></div>`:''}
    <div class="whw"><div class="ptr"></div>${svg()}<button class="hubb" id="whGo" ${!free()&&S.candy<15&&!isAdmin()?'disabled':''}>${free()||isAdmin()?'QUAY':'15🍬'}</button></div>
    <p style="text-align:center" class="muted" id="whM">${free()?'Bạn có 1 lượt quay miễn phí hôm nay!':isAdmin()?'Admin quay không giới hạn.':'Đã dùng lượt miễn phí. Quay thêm với 15 kẹo, hoặc quay lại vào ngày mai.'}</p>
    <div class="row center" style="gap:6px;flex-wrap:wrap;margin-top:10px">${WHEEL.filter(x=>x.k!=='none').map(x=>`<span class="tag" style="border-color:${x.c}">${icon(RW_IC(x.k==='card'?{k:'pack'}:x))}${x.k==='card'?'1 thẻ ngẫu nhiên':RW_TXT(x)}</span>`).join('')}</div>`;
    $('#whG',b).style.transform=`rotate(${ang}deg)`};
  function spin(){if(spinning)return;const f=free();if(!f&&!isAdmin()){if(S.candy<15)return;S.candy-=15}if(f)S.wheelDay=dayKey();save();renderExtra();spinning=true;$('#whGo',b).disabled=true;
    const tot=WHEEL.reduce((s,x)=>s+x.w,0);let r=Math.random()*tot,idx=0;for(;idx<N;idx++){r-=WHEEL[idx].w;if(r<0)break}idx=Math.min(idx,N-1);
    const start=ang,target=start+360*6+((360-((idx+.5)*seg+(Math.random()-.5)*seg*.7))-(start%360)+360)%360,dur=5200,t0=performance.now();let lastSeg=Math.floor(start/seg);
    const G=$('#whG',b);const step=now=>{const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,4);ang=start+(target-start)*e;if(G)G.style.transform=`rotate(${ang}deg)`;const sg=Math.floor(ang/seg);if(sg!==lastSeg){lastSeg=sg;tone(900,.03,'square',.03)}
      if(k<1){raf=requestAnimationFrame(step);return}spinning=false;const P=WHEEL[idx];
      if(P.k==='none'){sfx('bad');toast('Hụt mất rồi','ngày mai thử lại nhé')}else if(P.k==='card'){const c=drawPack()[0];S.coll[c.w]=(S.coll[c.w]||0)+1;save();toast('Nhận thẻ: '+c.w,RAR[c.r][0]+' · '+c.vi);speak(c.w);candyBurst()}else{grant(P,'Vòng quay may mắn');candyBurst()}
      checkAch();setTimeout(paint,900)};raf=requestAnimationFrame(step)}
  b.addEventListener('click',e=>{if(e.target.closest('#whGo'))spin()});
  paint();return()=>cancelAnimationFrame(raf);
}};

/* ---------- 7) Season pass ---------- */
const BP_TIERS=30,BP_STEP=80;
const BP_FREE=[...Array(BP_TIERS)].map((_,i)=>{const t=i+1;return t===20?{k:'item',id:'crystal'}:t%10===0?{k:'pack',n:2}:t%5===0?{k:'pack',n:1}:t%3===0?{k:'boost',m:15}:{k:'candy',n:10+Math.floor(t/4)*5}});
const BP_PREM=[...Array(BP_TIERS)].map((_,i)=>{const t=i+1;return t===10?{k:'item',id:'stained'}:t===30?{k:'item',id:'throne'}:t%4===0?{k:'pack',n:2}:t%5===0?{k:'boost',m:30}:{k:'candy',n:25+t*2}});
const seasonId=()=>dayKey().slice(0,7);
const seasonXp=()=>{const p=seasonId();return Object.entries(S.history||{}).reduce((s,[k,v])=>k.startsWith(p)?s+v:s,0)};
const bpState=()=>{if(!S.bp||S.bp.id!==seasonId())S.bp={id:seasonId(),prem:false,f:{},p:{}};return S.bp};
const bpClaimable=()=>{if(!CUR)return 0;const B=bpState(),t=Math.min(BP_TIERS,Math.floor(seasonXp()/BP_STEP));let n=0;for(let i=1;i<=t;i++){if(!B.f[i])n++;if(B.prem&&!B.p[i])n++}return n};
VIEWS.bpass={title:'Thẻ mùa',sub:'Học để leo 30 bậc, mỗi bậc một phần thưởng. Làm mới mỗi tháng.',ic:'ticket',render(b){
  const MN=['Mùa Băng Giá','Mùa Hoa Đào','Mùa Gió Xuân','Mùa Mưa Phùn','Mùa Hoa Phượng','Mùa Nắng Hạ','Mùa Sao Băng','Mùa Đom Đóm','Mùa Trăng Rằm','Mùa Bóng Đêm','Mùa Lá Vàng','Mùa Tuyết Rơi'];
  const paint=()=>{const B=bpState(),xp=seasonXp(),tier=Math.min(BP_TIERS,Math.floor(xp/BP_STEP)),into=xp%BP_STEP,m=new Date().getMonth(),end=new Date(new Date().getFullYear(),m+1,1).getTime();
    const cell=(r,t,prem)=>{const reach=t<=tier,got=prem?B.p[t]:B.f[t],lk=prem&&!B.prem;return `<div class="rw ${prem?'pm':''} ${got?'got':''} ${(!reach||lk)&&!got?'lk':''}">${icon(lk?'lock':RW_IC(r))}<span>${RW_TXT(r)}</span>${r.k==='item'?'<span class="ex">Độc quyền</span>':''}${reach&&!got&&!lk?`<button class="btn sm primary" data-cl="${prem?'p':'f'}${t}">Nhận</button>`:''}</div>`};
    b.innerHTML=`<div class="bph"><div class="tierbig">${tier}</div><div style="flex:1;min-width:200px"><span class="eyebrow">Tháng ${m+1} · còn ${cdTxt(end-Date.now())}</span><h3 style="font-size:26px;font-family:var(--display)">${MN[m]}</h3>
      <div class="xpbar"><i style="width:${tier>=BP_TIERS?100:into/BP_STEP*100}%"></i></div><small class="muted">${tier>=BP_TIERS?'Bạn đã đạt bậc tối đa!':`${into}/${BP_STEP} XP tới bậc ${tier+1} · tổng ${xp} XP trong tháng`}</small></div>
      <div class="stack" style="gap:8px">${B.prem?'<span class="tag ok">'+icon('ticket')+'Đã có Vé vàng</span>':`<button class="btn primary" id="bpBuy" ${S.candy>=250||isAdmin()?'':'disabled'}>${icon('ticket')}Mở Vé vàng · ${isAdmin()?'miễn phí':'250 kẹo'}</button>`}${bpClaimable()?`<button class="btn" id="bpAll">${icon('gift')}Nhận tất cả (${bpClaimable()})</button>`:''}</div></div>
      <div class="lanes"><div class="lb"><span>.</span><span>Miễn phí</span><span>Vé vàng</span></div><div class="track" id="bpT">${BP_FREE.map((r,i)=>`<div class="tcol ${i+1<=tier?'reach':''}"><div class="tn">Bậc ${i+1}</div>${cell(r,i+1,false)}${cell(BP_PREM[i],i+1,true)}</div>`).join('')}</div></div>
      <p class="small muted">Mọi XP bạn kiếm trong tháng đều tính vào thẻ mùa. Vé vàng mở hàng thưởng thứ hai, có ngai vàng và cửa sổ kính màu độc quyền cho phòng riêng.</p>`;
    const T=$('#bpT',b);T.scrollLeft=Math.max(0,(tier-2)*124)};
  const claim=(lane,t)=>{const B=bpState(),r=(lane==='p'?BP_PREM:BP_FREE)[t-1];if(lane==='p'?B.p[t]:B.f[t])return;(lane==='p'?B.p:B.f)[t]=1;grant(r,'Thẻ mùa · bậc '+t)};
  b.addEventListener('click',e=>{let x;if(x=e.target.closest('[data-cl]')){const s=x.dataset.cl;claim(s[0],+s.slice(1));sfx('xp');paint();return}
    if(e.target.closest('#bpBuy')){if(!isAdmin()){if(S.candy<250)return;S.candy-=250}bpState().prem=true;save();candyBurst();toast('Đã mở Vé vàng','hàng thưởng thứ hai đã mở');paint();return}
    if(e.target.closest('#bpAll')){const B=bpState(),t=Math.min(BP_TIERS,Math.floor(seasonXp()/BP_STEP));for(let i=1;i<=t;i++){if(!B.f[i])claim('f',i);if(B.prem&&!B.p[i])claim('p',i)}candyBurst();paint()}});
  paint();
}};

/* ---------- 8) My room ---------- */
const SLOTS={ceil:'Trần nhà',window:'Cửa sổ',wallL:'Tường trái',wallR:'Tường phải',floorL:'Sàn trái',floorC:'Giữa phòng',floorR:'Sàn phải'};
const ITEMS={
 moonwin:{en:'window',vi:'cửa sổ trăng',s:'window',p:0,g:'<rect x="160" y="40" width="80" height="84" rx="38" fill="#0b1030" stroke="#5a4636" stroke-width="6"/><circle cx="214" cy="66" r="12" fill="#fff3c4"/><circle cx="208" cy="62" r="11" fill="#0b1030"/><path d="M200 40v84M160 84h80" stroke="#5a4636" stroke-width="4"/><circle cx="178" cy="60" r="1.5" fill="#fff"/><circle cx="226" cy="100" r="1.5" fill="#fff"/>'},
 stained:{en:'stained glass',vi:'kính màu',s:'window',p:-1,ex:'Thẻ mùa',g:'<rect x="160" y="40" width="80" height="84" rx="38" fill="#2a1840" stroke="#c9a14a" stroke-width="6"/><path d="M200 44l20 26-20 26-20-26z" fill="#e05a6a" opacity=".9"/><path d="M168 84h64v34h-64z" fill="#4a7ad8" opacity=".85"/><circle cx="200" cy="70" r="8" fill="#ffd36e"/><path d="M200 40v84M160 84h80M174 50l52 68M226 50l-52 68" stroke="#c9a14a" stroke-width="2.5"/>'},
 lamp:{en:'lamp',vi:'đèn trần',s:'ceil',p:30,g:'<path d="M200 0v34" stroke="#888" stroke-width="2"/><path d="M182 52l8-18h20l8 18z" fill="#e8c26a"/><ellipse cx="200" cy="56" rx="22" ry="5" fill="#fff3c4" opacity=".6"/><path d="M178 56l-40 110h124l-40-110z" fill="#fff3c4" opacity=".08"/>'},
 lantern:{en:'lantern',vi:'đèn lồng',s:'ceil',p:40,g:'<path d="M200 0v24" stroke="#5a4636" stroke-width="2"/><rect x="188" y="24" width="24" height="6" rx="2" fill="#5a4636"/><path d="M186 30h28l-3 36h-22z" fill="#ffb347"/><circle cx="200" cy="48" r="7" fill="#fff3c4"/><rect x="190" y="66" width="20" height="5" fill="#5a4636"/><circle cx="200" cy="48" r="26" fill="#ffb347" opacity=".18"/>'},
 chandelier:{en:'chandelier',vi:'đèn chùm',s:'ceil',p:120,g:'<path d="M200 0v20" stroke="#c9a14a" stroke-width="2"/><path d="M160 34q40 24 80 0" stroke="#c9a14a" stroke-width="4" fill="none"/><path d="M200 20v28" stroke="#c9a14a" stroke-width="3"/>'+[160,180,200,220,240].map((x,i)=>`<rect x="${x-3}" y="${[28,38,44,38,28][i]}" width="6" height="12" fill="#fff8e7"/><path d="M${x} ${[22,32,38,32,22][i]}q4 4 0 7q-4-3 0-7z" fill="#ffcf4a"/><circle cx="${x}" cy="${[25,35,41,35,25][i]}" r="9" fill="#ffcf4a" opacity=".2"/>`).join('')+'<path d="M186 50l14 14 14-14" stroke="#9fd6ff" stroke-width="2" fill="none"/>'},
 planets:{en:'mobile',vi:'mô hình hành tinh',s:'ceil',p:-1,ex:'Chiến dịch',g:'<path d="M150 6h100M170 6v30M200 6v46M232 6v24" stroke="#aaa" stroke-width="1.5"/><circle cx="170" cy="44" r="10" fill="#e07a4a"/><circle cx="200" cy="62" r="13" fill="#8fb4ff"/><ellipse cx="200" cy="62" rx="22" ry="5" fill="none" stroke="#ffd36e" stroke-width="2"/><circle cx="232" cy="38" r="8" fill="#c47bff"/>'},
 painting:{en:'painting',vi:'bức tranh',s:'wallL',p:40,g:'<rect x="40" y="44" width="78" height="62" fill="#c9a14a"/><rect x="46" y="50" width="66" height="50" fill="#2e4a6a"/><path d="M46 100l22-24 14 14 12-10 18 20z" fill="#3c7a3a"/><circle cx="96" cy="62" r="7" fill="#ffd36e"/>'},
 mirror:{en:'mirror',vi:'gương',s:'wallL',p:60,g:'<ellipse cx="80" cy="84" rx="30" ry="42" fill="#c9a14a"/><ellipse cx="80" cy="84" rx="24" ry="36" fill="#bcd6e6"/><path d="M66 64l14-10M64 80l26-20" stroke="#fff" stroke-width="3" opacity=".6"/>'},
 map:{en:'map',vi:'bản đồ',s:'wallL',p:50,g:'<path d="M40 50l26-6 26 6 26-6v58l-26 6-26-6-26 6z" fill="#e8d6a8"/><path d="M66 44v58M92 50v58" stroke="#b89a5a" stroke-width="1.5"/><path d="M48 64q14 10 24 0t30 10" stroke="#a3311a" stroke-width="2" fill="none" stroke-dasharray="3 3"/><path d="M100 76l6 6m0-6l-6 6" stroke="#a3311a" stroke-width="2.5"/>'},
 wings:{en:'wings',vi:'đôi cánh',s:'wallL',p:-1,ex:'Chiến dịch',g:'<path d="M78 80c-10-26-34-34-44-26 6 4 2 12 10 14-6 4 0 12 8 10-4 6 4 10 12 6 6 0 12-2 14-4z" fill="#fff8e7"/><path d="M82 80c10-26 34-34 44-26-6 4-2 12-10 14 6 4 0 12-8 10 4 6-4 10-12 6-6 0-12-2-14-4z" fill="#fff8e7"/><ellipse cx="80" cy="56" rx="10" ry="3" fill="none" stroke="#ffd36e" stroke-width="2.5"/>'},
 clock:{en:'clock',vi:'đồng hồ',s:'wallR',p:40,g:'<circle cx="320" cy="76" r="26" fill="#5a4636"/><circle cx="320" cy="76" r="21" fill="#fff8e7"/><path d="M320 76v-13M320 76l9 6" stroke="#1a1208" stroke-width="2.5" stroke-linecap="round"/>'},
 shelf:{en:'bookshelf',vi:'kệ sách',s:'wallR',p:70,g:'<rect x="282" y="58" width="84" height="6" fill="#5a4636"/><rect x="282" y="104" width="84" height="6" fill="#5a4636"/>'+[['#a3311a',288,30],['#2f5a32',298,26],['#26305e',308,32],['#c9a14a',320,24]].map(([c,x,h])=>`<rect x="${x}" y="${58-h}" width="9" height="${h}" fill="${c}"/>`).join('')+'<circle cx="350" cy="46" r="10" fill="#8fd16a"/><rect x="345" y="50" width="10" height="8" fill="#a8632a"/>'+[['#5b4b86',290,28],['#e05a6a',301,22],['#59a8ff',312,30]].map(([c,x,h])=>`<rect x="${x}" y="${104-h}" width="10" height="${h}" fill="${c}"/>`).join('')},
 guitar:{en:'guitar',vi:'đàn ghi-ta',s:'wallR',p:90,g:'<rect x="316" y="30" width="7" height="56" fill="#5a4636"/><ellipse cx="320" cy="96" rx="20" ry="16" fill="#c8742a"/><ellipse cx="320" cy="118" rx="25" ry="20" fill="#c8742a"/><circle cx="320" cy="104" r="6" fill="#2a1208"/><rect x="314" y="24" width="12" height="10" rx="2" fill="#2a1208"/>'},
 bed:{en:'bed',vi:'giường',s:'floorL',p:80,g:'<rect x="18" y="196" width="112" height="34" rx="6" fill="#6a4a8a"/><rect x="18" y="178" width="14" height="60" rx="4" fill="#5a4636"/><rect x="24" y="186" width="30" height="16" rx="7" fill="#fff8e7"/><rect x="50" y="192" width="80" height="16" rx="6" fill="#8f6cf0"/><rect x="22" y="230" width="6" height="12" fill="#5a4636"/><rect x="120" y="230" width="6" height="12" fill="#5a4636"/>'},
 plant:{en:'plant',vi:'chậu cây',s:'floorL',p:30,g:'<path d="M54 236h32l-4-30h-24z" fill="#c8742a"/><path d="M70 206c-20-10-26-36-14-44 4 16 14 26 14 44zM70 206c18-14 18-40 6-46-2 18-8 28-6 46zM70 206c-2-22 6-40 0-58-8 18-6 36 0 58z" fill="#3c7a3a"/>'},
 cauldron:{en:'cauldron',vi:'vạc phép',s:'floorL',p:-1,ex:'Chiến dịch',g:'<ellipse cx="72" cy="214" rx="40" ry="26" fill="#1c1c22"/><ellipse cx="72" cy="192" rx="38" ry="8" fill="#6fe07a"/><circle cx="60" cy="184" r="5" fill="#9fffa8"/><circle cx="82" cy="178" r="4" fill="#9fffa8"/><path d="M40 238l-6 8M104 238l6 8" stroke="#1c1c22" stroke-width="5"/><ellipse cx="72" cy="186" rx="44" ry="20" fill="#6fe07a" opacity=".12"/>'},
 rug:{en:'rug',vi:'thảm',s:'floorC',p:0,g:'<ellipse cx="200" cy="232" rx="90" ry="18" fill="#7a2a3a"/><ellipse cx="200" cy="232" rx="72" ry="12" fill="none" stroke="#e8c26a" stroke-width="2" stroke-dasharray="6 4"/>'},
 table:{en:'table',vi:'cái bàn',s:'floorC',p:50,g:'<ellipse cx="200" cy="232" rx="80" ry="15" fill="#7a2a3a" opacity=".8"/><rect x="160" y="196" width="80" height="8" rx="3" fill="#8a5a32"/><rect x="168" y="204" width="6" height="32" fill="#6a4226"/><rect x="226" y="204" width="6" height="32" fill="#6a4226"/><rect x="180" y="184" width="16" height="12" rx="2" fill="#fff8e7"/><path d="M212 196v-14l8-6" stroke="#e8c26a" stroke-width="3" fill="none"/><circle cx="220" cy="176" r="4" fill="#ffd36e"/>'},
 crystal:{en:'crystal ball',vi:'quả cầu pha lê',s:'floorC',p:-1,ex:'Thẻ mùa',g:'<ellipse cx="200" cy="234" rx="70" ry="14" fill="#2a2458" opacity=".8"/><path d="M180 236l6-16h28l6 16z" fill="#c9a14a"/><circle cx="200" cy="200" r="24" fill="#9fd6ff" opacity=".75"/><circle cx="192" cy="192" r="7" fill="#fff" opacity=".7"/><circle cx="200" cy="200" r="40" fill="#c47bff" opacity=".18"/>'},
 piano:{en:'piano',vi:'đàn piano',s:'floorC',p:150,g:'<rect x="150" y="172" width="100" height="56" rx="6" fill="#151519"/><rect x="156" y="198" width="88" height="12" fill="#fff8e7"/>'+[...Array(7)].map((_,i)=>`<rect x="${164+i*12}" y="198" width="5" height="7" fill="#151519"/>`).join('')+'<rect x="156" y="228" width="6" height="14" fill="#151519"/><rect x="238" y="228" width="6" height="14" fill="#151519"/><rect x="186" y="178" width="28" height="14" fill="#fff8e7" opacity=".85"/>'},
 wardrobe:{en:'wardrobe',vi:'tủ quần áo',s:'floorR',p:80,g:'<rect x="292" y="120" width="84" height="120" rx="4" fill="#6a4226"/><path d="M334 124v112" stroke="#3a2412" stroke-width="2"/><circle cx="328" cy="180" r="3" fill="#e8c26a"/><circle cx="340" cy="180" r="3" fill="#e8c26a"/><rect x="288" y="114" width="92" height="8" rx="2" fill="#5a3a1e"/>'},
 telescope:{en:'telescope',vi:'kính thiên văn',s:'floorR',p:120,g:'<path d="M330 186l-22 54M330 186l22 54M330 186v54" stroke="#888" stroke-width="3"/><rect x="300" y="160" width="74" height="18" rx="8" transform="rotate(-28 337 169)" fill="#3b5bb8"/><rect x="360" y="138" width="12" height="24" rx="3" transform="rotate(-28 366 150)" fill="#ffd36e"/>'},
 throne:{en:'throne',vi:'ngai vàng',s:'floorR',p:-1,ex:'Vé vàng',g:'<path d="M300 240v-90l14-20 10 18 10-24 10 24 10-18 14 20v90z" fill="#c9a14a"/><rect x="304" y="180" width="64" height="40" rx="6" fill="#a3311a"/><rect x="296" y="210" width="80" height="12" rx="4" fill="#e8c26a"/><circle cx="336" cy="150" r="5" fill="#e05a6a"/>'},
 mushroom:{en:'mushroom',vi:'nấm phát sáng',s:'floorR',p:-1,ex:'Chiến dịch',g:'<path d="M326 240c-4-30 0-50 4-60h16c4 10 8 30 4 60z" fill="#f4ecd8"/><path d="M290 190c0-40 96-40 96 0z" fill="#e05a6a"/><circle cx="314" cy="174" r="7" fill="#fff"/><circle cx="346" cy="166" r="9" fill="#fff"/><circle cx="366" cy="182" r="5" fill="#fff"/><ellipse cx="338" cy="186" rx="60" ry="40" fill="#ff9aa8" opacity=".14"/>'},
 lavalamp:{en:'lava lamp',vi:'đèn dung nham',s:'floorR',p:-1,ex:'Chiến dịch',g:'<path d="M326 240h24l-4-18h-16z" fill="#555"/><path d="M330 222l-6-62h28l-6 62z" fill="#ff8a4c" opacity=".85"/><circle cx="336" cy="200" r="6" fill="#ffd36e"/><circle cx="342" cy="178" r="5" fill="#ffd36e"/><path d="M322 160h32l-4-12h-24z" fill="#555"/><ellipse cx="338" cy="196" rx="34" ry="44" fill="#ff6a3d" opacity=".14"/>'}
};
function roomSVG(){const P=S.room.put,g=k=>P[k]&&ITEMS[P[k]]?`<g data-item="${P[k]}">${ITEMS[P[k]].g}</g>`:'';
  return `<svg class="rm" viewBox="0 0 400 260" role="img" aria-label="Phòng của bạn"><defs><linearGradient id="rmW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ink-3)"/><stop offset="1" style="stop-color:var(--ink-4)"/></linearGradient></defs>
   <rect width="400" height="172" fill="url(#rmW)"/>${[...Array(9)].map((_,i)=>`<path d="M${22+i*46} 0v172" style="stroke:var(--line)" stroke-width="1"/>`).join('')}
   <rect y="168" width="400" height="92" style="fill:var(--moss)"/>${[...Array(6)].map((_,i)=>`<path d="M0 ${180+i*14}H400" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>`).join('')}<rect y="164" width="400" height="8" fill="rgba(0,0,0,.3)"/>
   ${['window','wallL','wallR','floorC','floorL','floorR','ceil'].map(g).join('')}</svg>`}
VIEWS.room={title:'Phòng của tôi',sub:'Trang trí phòng bằng kẹo. Chạm vào đồ vật để nghe tên tiếng Anh.',ic:'sofa',render(b){
  let tab='floorC';
  const paint=()=>{const P=S.room.put;
    b.innerHTML=`<div class="room" id="rmB">${roomSVG()}<div class="rav">${avatarSVG(S.avatar,90)}</div><div class="rpet">${petSVG(80,petMood(),petLv())}</div><div class="rlab" id="rmL"></div></div>
      <div class="wbar" style="margin-top:14px">${Object.entries(SLOTS).map(([k,t])=>`<button data-sl="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div>
      <div class="ishop">${Object.entries(ITEMS).filter(([,it])=>it.s===tab).map(([id,it])=>{const own=S.room.own.includes(id),on=P[it.s]===id;
        return `<div class="it ${on?'on':''}"><svg viewBox="${{ceil:'130 0 140 80',window:'150 34 100 96',wallL:'26 30 108 90',wallR:'270 20 110 120',floorL:'10 140 130 110',floorC:'120 160 160 90',floorR:'280 100 110 145'}[it.s]}">${it.g}</svg><b>${it.en}</b><small>${it.vi}</small>${it.ex?`<span class="ex">${it.ex}</span>`:''}
          ${on?`<button class="btn sm" data-off="${it.s}">Cất đi</button>`:own?`<button class="btn sm primary" data-put="${id}">Đặt vào phòng</button>`:it.p>0?`<button class="btn sm ${S.candy>=it.p||isAdmin()?'primary':''}" data-buy="${id}" ${S.candy>=it.p||isAdmin()?'':'disabled'}>${icon('candy')}${isAdmin()?'Lấy (admin)':it.p+' kẹo'}</button>`:`<span class="tag">${icon('lock')}Nhận từ ${it.ex||'sự kiện'}</span>`}</div>`}).join('')}</div>`};
  let lt=0;
  b.addEventListener('click',e=>{let x;
    if(x=e.target.closest('[data-item]')){const it=ITEMS[x.dataset.item],L=$('#rmL',b);L.innerHTML=`<b>${it.en}</b> · ${it.vi}`;L.classList.add('on');speak(it.en);clearTimeout(lt);lt=setTimeout(()=>L.classList.remove('on'),2200);return}
    if(x=e.target.closest('[data-sl]')){tab=x.dataset.sl;paint();return}
    if(x=e.target.closest('[data-buy]')){const it=ITEMS[x.dataset.buy];if(!isAdmin()){if(S.candy<it.p)return;S.candy-=it.p}S.room.own.push(x.dataset.buy);S.room.put[it.s]=x.dataset.buy;save();renderExtra();sfx('xp');toast('Đã mua '+it.vi,it.en);speak(it.en);paint();return}
    if(x=e.target.closest('[data-put]')){const it=ITEMS[x.dataset.put];S.room.put[it.s]=x.dataset.put;save();speak(it.en);paint();return}
    if(x=e.target.closest('[data-off]')){delete S.room.put[x.dataset.off];save();paint()}});
  paint();return()=>clearTimeout(lt);
}};

/* ---------- hub on home ---------- */
(function(){const gs=$('#games').closest('.sec');gs.insertAdjacentHTML('beforebegin',`<div class="sec" id="hubSec"><div class="sec-h"><div><div class="eyebrow">Sảnh phiêu lưu · mới</div><h2>Phiêu lưu, đối kháng và phần thưởng</h2></div><p>Đi chiến dịch qua 5 cõi, thách đấu bạn bè, lập bang hội, sưu tầm thẻ từ vựng và trang trí căn phòng của riêng bạn.</p></div><div class="hub" id="hub"></div></div>`)})();
function renderHub(){const H=$('#hub');if(!H||!CUR)return;ensureS();ensureWeek();
  const camp=typeof campProgress==='function'?campProgress():{ch:0,done:0,total:25,stars:0},ib=ACC.duels.filter(d=>d.to===CUR.u&&d.ts==null).length,c=clanOf(CUR.u),bpc=bpClaimable(),own=CARDS.filter(x=>S.coll[x.w]).length;
  const rk=(()=>{const L=ACC.users.filter(a=>!a.locked).map(a=>({u:a.u,x:weekXpOf(a.u)})).sort((a,d)=>d.x-a.x);return L.findIndex(r=>r.u===CUR.u)+1})();
  const T=[['duel2','swords','Đấu 2 người','Hai người chung màn hình, ai nhanh tay hơn thắng.','#6fd3ff','Chơi ngay',0],
    ['chal','zap','Thách đấu','Gửi bộ câu hỏi cho bạn bè hoặc bot.','#ff8fd0',ib?`${ib} lời mời đang chờ`:'Gửi lời thách đấu',ib],
    ['clan','users','Bang hội','Lập hội, góp XP tuần, mở rương chung.','#f3cf7a',c?c.name:'Chưa có bang',0],
    ['ranks','trophy','Xếp hạng tuần','Đua XP với các tài khoản khác.','#ffcf4a',`Hạng #${rk||'-'} tuần này`,0],
    ['cards','cards','Thẻ từ vựng','Mở gói, sưu tầm thẻ hiếm và huyền thoại.','#c47bff',`${own}/${CARDS.length} thẻ${S.freePacks?` · ${S.freePacks} gói chờ mở`:''}`,S.freePacks],
    ['wheel','wheel','Vòng quay','Một lượt miễn phí mỗi ngày.','#ff6a3d',S.wheelDay!==dayKey()?'Có lượt quay miễn phí!':'Quay lại vào ngày mai',S.wheelDay!==dayKey()?1:0],
    ['bpass','ticket','Thẻ mùa','30 bậc thưởng, làm mới mỗi tháng.','#8fd16a',`Bậc ${Math.min(BP_TIERS,Math.floor(seasonXp()/BP_STEP))}/${BP_TIERS}`,bpc],
    ['room','sofa','Phòng của tôi','Trang trí phòng, chạm đồ vật để học từ.','#8fb4ff',`${S.room.own.length} món đồ`,0]];
  H.innerHTML=`<button class="ht big" data-open="camp" id="hubCamp"><div class="ov"><span class="eyebrow" style="color:var(--candle)">Chiến dịch cốt truyện</span><h3>Cuốn Từ Điển Linh Hồn</h3><p>Năm mảnh từ điển rơi vào năm cõi. Gặp nhân vật, vượt thử thách và đánh bại trùm cuối mỗi chương.</p><div class="chdots">${[0,1,2,3,4].map(i=>`<i class="${i<camp.ch?'on':''}"></i>`).join('')}</div><span class="hs" style="color:var(--candle)">${camp.done}/${camp.total} chặng · ${camp.stars} sao</span></div></button>`
   +T.map(([v,i,t,d,col,st,badge])=>`<button class="ht" data-open="${v}" style="--hc:${col}">${badge?`<span class="hb">${badge}</span>`:''}<span class="hi">${icon(i)}</span><h3>${t}</h3><p>${d}</p><span class="hs">${esc(st)}</span></button>`).join('');
  try{const cv=thumb(typeof campCur==='function'?campCur():'halloween',640,420);$('#hubCamp').prepend(cv)}catch(e){}}
const _rh9=renderHome;renderHome=function(){_rh9();try{renderHub()}catch(e){}};
ACH.push(['collector','Nhà sưu tầm','Sở hữu 40 thẻ từ vựng',()=>Object.keys(S.coll||{}).length>=40,'cards'],['duelist','Tay đấu cừ khôi','Thắng một lời thách đấu',()=>!!S.flags.chalWin,'zap'],['clanmate','Có hội có thuyền','Gia nhập hoặc lập một bang hội',()=>!!S.flags.clan,'users']);
