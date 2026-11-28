/* ===================== Hollow Lingo v7: world games ===================== */
const svgW=(vb,inner,st)=>`<svg viewBox="${vb}" aria-hidden="true"${st?` style="${st}"`:''}>${inner}</svg>`;
const WB=id=>TCFG[id].words.filter(w=>/^[a-z]+$/.test(w.w));
function gEnd(b,v,title,line,xp,why){result(b,title,line,v);if(xp>0)addXP(Math.round(xp),why);gameDone(v)}
const hs=(id,label,val,hot)=>`<span class="stat ${hot?'hot':''}">${label}<b id="${id}" class="tnum">${val}</b></span>`;
function introOver(host,title,desc,btn,onGo){const m=document.createElement('div');m.className='amsg';m.innerHTML=`<h3 class="spook">${title}</h3><p class="muted" style="max-width:50ch">${desc}</p><button class="btn primary">${icon('play')}${btn||'Bắt đầu'}</button>`;host.appendChild(m);m.querySelector('button').onclick=()=>{ensureAudio();m.remove();onGo()};return m}
function cvArena(A,onFrame){const C=document.createElement('canvas');A.prepend(C);const g=C.getContext('2d');let W=1,H=1,d=1,raf=0,last=0,dead=false;
  const size=()=>{W=Math.max(1,A.clientWidth);H=Math.max(1,A.clientHeight);d=Math.min(2,devicePixelRatio||1);C.width=W*d;C.height=H*d};const ro=new ResizeObserver(size);ro.observe(A);size();
  const f=ts=>{if(dead)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;g.setTransform(d,0,0,d,0,0);onFrame(g,W,H,dt,ts/1000);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);
  return{C,pos(e){const r=C.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]},get W(){return W},get H(){return H},stop(){dead=true;cancelAnimationFrame(raf);ro.disconnect()}}}
const tone=(f,dur,type,vol)=>{if(!HX.ok())return;const t0=AC.currentTime,o=AC.createOscillator(),g=HX.G();o.type=type||'triangle';o.frequency.value=f;HX.env(g,t0,.005,vol||.1,dur||.4);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+(dur||.4)+.05)};

/* ================= FOREST ================= */
function plantSVG(st){const soil='<ellipse cx="50" cy="93" rx="36" ry="7" fill="#3b2a1a"/>';
  const A=['<ellipse cx="50" cy="87" rx="8" ry="5" fill="#a07a4a"/><path d="M50 82 q2 -6 6 -6" stroke="#8fd16a" stroke-width="2" fill="none"/>',
   '<path d="M50 92 Q48 80 50 70" stroke="#4f8a3a" stroke-width="4" fill="none"/><path d="M50 72 q-14 -10 -19 2 q12 5 19 -2z M50 72 q14 -10 19 2 q-12 5 -19 -2z" fill="#8fd16a"/>',
   '<rect x="47" y="52" width="6" height="40" rx="2" fill="#6b4a2a"/><circle cx="50" cy="46" r="17" fill="#6fbf5a"/><circle cx="38" cy="54" r="11" fill="#5aa84a"/><circle cx="62" cy="54" r="11" fill="#5aa84a"/>',
   '<rect x="45" y="44" width="10" height="48" rx="3" fill="#6b4a2a"/><circle cx="50" cy="32" r="25" fill="#4fa04a"/><circle cx="31" cy="44" r="16" fill="#3f8f3c"/><circle cx="69" cy="44" r="16" fill="#3f8f3c"/><circle cx="50" cy="18" r="14" fill="#5cb055"/>',
   '<rect x="45" y="44" width="10" height="48" rx="3" fill="#6b4a2a"/><circle cx="50" cy="32" r="25" fill="#4fa04a"/><circle cx="31" cy="44" r="16" fill="#3f8f3c"/><circle cx="69" cy="44" r="16" fill="#3f8f3c"/><circle cx="50" cy="18" r="14" fill="#5cb055"/>'+[[38,26],[60,22],[50,40],[28,46],[70,44],[44,12],[62,36]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?4:5}" fill="${i%2?'#ffb7d5':'#fff1f7'}"/>`).join('')+'<circle cx="40" cy="38" r="4" fill="#e5463c"/><circle cx="64" cy="50" r="4" fill="#e5463c"/>'];
  return svgW('0 0 100 100',soil+A[Math.min(4,st)],'overflow:visible')}
const WEED='<path d="M0 0 q-4 -10 -10 -12 q6 6 4 12z M0 0 q2 -14 0 -18 q4 8 2 18z M0 0 q6 -10 12 -10 q-6 4 -8 10z" fill="#6b7a2a"/>';
VIEWS.fgarden={title:'Khu vườn chữ',sub:'Trả lời đúng để tưới cây, sai thì cỏ dại mọc lên',ic:'leaf',world:'forest',render(b){
  const pool=WB('forest');let st=[0,0,0],weeds=0,cur=0,score=0,q=null,lock=false;
  b.innerHTML=`<div class="hud">${hs('fgS','Đã lớn','0/12')}${hs('fgW','Cỏ dại','0/3',1)}</div><div class="garden" id="fgG"></div>
   <div class="card" style="max-width:560px;margin:14px auto 0;text-align:center"><div class="clue"><small>Gieo từ tiếng Anh có nghĩa</small><b id="fgQ"></b></div>
   <div class="row center"><input class="field" id="fgI" style="max-width:260px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ tiếng Anh"><button class="btn primary" id="fgGo">${icon('check')}Tưới cây</button><button class="btn" id="fgH">${icon('volume')}Nghe gợi ý</button></div><p id="fgM" class="small" style="min-height:22px;margin-top:8px"></p></div>`;
  const paint=()=>{$('#fgG',b).innerHTML=st.map((s,i)=>`<div class="plot ${i===cur?'cur':''}" id="fgp${i}">${plantSVG(s)}<svg viewBox="-20 -20 40 22" style="position:absolute;bottom:34px;width:46px;left:${i%2?8:60}%" aria-hidden="true">${weeds>i?WEED:''}</svg><span class="tag">${['Hạt giống','Nảy mầm','Cây non','Cây lớn','Nở hoa'][s]}</span></div>`).join('');$('#fgS',b).textContent=`${score}/12`;$('#fgW',b).textContent=`${weeds}/3`};
  const ask=()=>{q=pick(pool,1)[0];lock=false;$('#fgQ',b).textContent=q.vi;const i=$('#fgI',b);i.value='';i.placeholder=q.w[0]+' _'.repeat(q.w.length-1);i.focus()};
  const go=()=>{if(lock)return;const v=norm($('#fgI',b).value);if(!v)return;lock=true;const M=$('#fgM',b);
    if(v===q.w){score++;st[cur]++;sfx('ok');tone(880,.3);M.innerHTML=`<span class="note-ok"><b>${q.w}</b> ${q.ipa}</span>`;paint();const p=$('#fgp'+cur,b);p.classList.add('water');
      if(st.every(s=>s>=4)){setTimeout(()=>gEnd(b,'fgarden','Khu vườn nở hoa!',`${score} cây lớn · ${weeds} cỏ dại`,20+score*3-weeds*3,'Khu vườn chữ'),900);return}
      do{cur=(cur+1)%3}while(st[cur]>=4);setTimeout(()=>{paint();ask()},900)}
    else{weeds++;sfx('bad');M.innerHTML=`<span class="note-bad">Đáp án: <b>${q.w}</b>. Cỏ dại mọc lên...</span>`;paint();if(weeds>=3){setTimeout(()=>gEnd(b,'fgarden','Cỏ dại đã phủ kín vườn',`${score}/12 lần tưới thành công`,score*3,'Khu vườn chữ'),1100);return}setTimeout(ask,1300)}};
  $('#fgGo',b).onclick=go;$('#fgI',b).onkeydown=e=>{if(e.key==='Enter')go()};$('#fgH',b).onclick=()=>speak(q.w);
  paint();ask();
}};
const FOX=svgW('0 0 40 40','<path d="M6 8 L14 18 L26 18 L34 8 L32 26 Q20 38 8 26Z" fill="#f0a35e"/><path d="M14 26 Q20 32 26 26 L20 34Z" fill="#fff"/><circle cx="15" cy="22" r="2" fill="#1a1208"/><circle cx="25" cy="22" r="2" fill="#1a1208"/><circle cx="20" cy="31" r="1.6" fill="#1a1208"/>');
const HUT=svgW('0 0 40 40','<path d="M4 20 L20 6 L36 20Z" fill="#a8322b"/><rect x="8" y="20" width="24" height="16" fill="#e8d4a8"/><rect x="17" y="26" width="7" height="10" fill="#6b4a2a"/><rect x="10" y="23" width="5" height="5" fill="#ffd36e"/>');
VIEWS.ftrail={title:'Dấu chân trong rừng',sub:'Đi theo từ đúng để dẫn cáo con về nhà',ic:'map',world:'forest',render(b){
  const N=5,pool=WB('forest');let pos=[4,0],vis=new Set(['4,0']),thorn=new Set(),lives=3,steps=0,turn=null;
  b.innerHTML=`<div class="hud">${hs('ftL','Quả mọng','●●●',1)}${hs('ftS','Bước','0')}</div><div class="clue"><small>Bước lên ô có từ nghĩa là</small><b id="ftQ"></b></div><div class="trail" id="ftB"></div><p class="small muted" style="text-align:center;margin-top:10px">Cáo con chỉ đi được tới ô kề bên. Chọn sai, ô đó mọc gai và bạn mất một quả mọng.</p>`;
  const key=(r,c)=>r+','+c,inb=(r,c)=>r>=0&&c>=0&&r<N&&c<N;
  function newTurn(){const[r,c]=pos,nb=[[r-1,c],[r,c+1],[r,c-1],[r+1,c]].filter(([a,d])=>inb(a,d)&&!vis.has(key(a,d))&&!thorn.has(key(a,d)));
    if(!nb.length){paint();setTimeout(()=>gEnd(b,'ftrail','Cáo con bị lạc',`Đi được ${steps} bước`,steps*3,'Dấu chân trong rừng'),700);return}
    const fwd=nb.filter(([a,d])=>a<r||d>c),ci=pick(fwd.length?fwd:nb,1)[0],w=pick(pool,1)[0],ds=pick(pool.filter(x=>x!==w),nb.length);
    turn={w,cells:{}};let k=0;nb.forEach(([a,d])=>{turn.cells[key(a,d)]=(a===ci[0]&&d===ci[1])?w:ds[k++]});$('#ftQ',b).textContent=w.vi;paint()}
  function paint(){let h='';for(let r=0;r<N;r++)for(let c=0;c<N;c++){const k=key(r,c),me=pos[0]===r&&pos[1]===c,goal=r===0&&c===N-1,o=turn&&turn.cells[k];
      h+=me?`<div class="tc path">${FOX}</div>`:o?`<button class="tc opt" data-k="${k}">${esc(o.w)}</button>`:goal?`<div class="tc">${HUT}</div>`:thorn.has(k)?`<div class="tc thorn">${icon('x')}</div>`:vis.has(k)?'<div class="tc path"></div>':'<div class="tc tree"></div>'}
    $('#ftB',b).innerHTML=h;$('#ftL',b).textContent='●'.repeat(lives)||'–';$('#ftS',b).textContent=steps}
  $('#ftB',b).addEventListener('click',e=>{const x=e.target.closest('[data-k]');if(!x||!turn)return;const k=x.dataset.k,w=turn.cells[k];
    if(w===turn.w){const[r,c]=k.split(',').map(Number);pos=[r,c];vis.add(k);steps++;sfx('ok');speak(w.w);turn=null;
      if(r===0&&c===N-1){paint();setTimeout(()=>gEnd(b,'ftrail','Cáo con đã về nhà!',`${steps} bước · còn ${lives} quả mọng`,20+steps*2+lives*5,'Dấu chân trong rừng'),600);return}newTurn()}
    else{thorn.add(k);lives--;sfx('bad');toast(`"${w.w}" nghĩa là ${w.vi}`,'ô này mọc gai');if(lives<=0){turn=null;paint();setTimeout(()=>gEnd(b,'ftrail','Hết quả mọng rồi',`Đi được ${steps} bước`,steps*3,'Dấu chân trong rừng'),700);return}newTurn()}});
  newTurn();
}};
VIEWS.fflies={title:'Đom đóm xếp chữ',sub:'Chạm vào đom đóm theo đúng thứ tự chữ cái',ic:'sparkle',world:'forest',render(b){
  const pool=WB('forest').filter(w=>w.w.length<=9);let flies=[],w=null,idx=0,score=0,run=false,end=0,flash=0,ar=null;
  b.innerHTML=`<div class="hud">${hs('ffS','Từ','0')}${hs('ffT','Thời gian','60s',1)}</div><div class="clue"><small>Ghép từ có nghĩa</small><b id="ffQ">…</b></div><div class="cv-arena" id="ffA"></div><div class="slots" id="ffSl"></div>`;
  const A=$('#ffA',b),R=rng32(5),trees=[...Array(9)].map(()=>[R(),.5+R()*.5]);
  function spawn(){w=pick(pool,1)[0];idx=0;const ex='abcdefghijklmnopqrstuvwxyz'.split('').filter(c=>!w.w.includes(c)),chars=[...w.w,...pick(ex,3)],W=ar.W,H=ar.H;
    flies=chars.map(ch=>({ch,x:40+Math.random()*(W-80),y:40+Math.random()*(H-80),vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40,p:Math.random()*6,used:false,red:0}));$('#ffQ',b).textContent=w.vi;slots()}
  const slots=()=>{$('#ffSl',b).innerHTML=w?w.w.split('').map((c,i)=>`<span class="slot">${i<idx?c:''}</span>`).join(''):''};
  ar=cvArena(A,(g,W,H,dt,t)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0b1f1a');gr.addColorStop(1,'#123326');g.fillStyle=gr;g.fillRect(0,0,W,H);
    trees.forEach(([x,s])=>pine(g,x*W,H+10,H*s,'#0a1912'));
    if(flash>0){flash-=dt;g.fillStyle=`rgba(216,245,176,${flash*.4})`;g.fillRect(0,0,W,H)}
    for(const f of flies){if(f.used)continue;f.x+=f.vx*dt+Math.sin(t+f.p)*.4;f.y+=f.vy*dt+Math.cos(t*1.3+f.p)*.4;if(f.x<24||f.x>W-24)f.vx*=-1;if(f.y<24||f.y>H-24)f.vy*=-1;f.x=Math.max(24,Math.min(W-24,f.x));f.y=Math.max(24,Math.min(H-24,f.y));
      const a=.6+.4*Math.sin(t*3+f.p);glowAt(g,f.x,f.y,30,f.red>0?`rgba(255,90,80,${.5})`:`rgba(220,255,120,${.35*a})`);if(f.red>0)f.red-=dt;disc(g,f.x,f.y,13,f.red>0?'#ff8a7a':'#f6ffc0');
      g.fillStyle='#173a1e';g.font='800 15px "Bricolage Grotesque",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(f.ch.toUpperCase(),f.x,f.y+1)}
    if(run){const left=Math.max(0,(end-performance.now())/1000);$('#ffT',b).textContent=Math.ceil(left)+'s';if(left<=0){run=false;gEnd(b,'fflies','Trời đã sáng!',`Ghép được ${score} từ`,score*6,'Đom đóm xếp chữ')}}});
  ar.C.addEventListener('pointerdown',e=>{if(!run)return;const[x,y]=ar.pos(e);const f=flies.filter(f=>!f.used&&Math.hypot(f.x-x,f.y-y)<28).sort((a,c)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(c.x-x,c.y-y))[0];if(!f)return;
    if(f.ch===w.w[idx]){f.used=true;idx++;tone(523+idx*60,.25);slots();if(idx>=w.w.length){score++;flash=.5;sfx('xp');speak(w.w);$('#ffS',b).textContent=score;setTimeout(()=>{if(run)spawn()},500)}}
    else{f.red=.5;sfx('bad');end-=2000}});
  introOver(A,'Đom đóm xếp chữ','Mỗi con đom đóm mang một chữ cái. Đọc nghĩa tiếng Việt, rồi chạm vào đom đóm theo đúng thứ tự để ghép thành từ tiếng Anh. Chạm sai bị trừ 2 giây.','Thả đom đóm',()=>{run=true;end=performance.now()+60000;spawn()});
  return()=>{run=false;ar.stop()};
}};
const OWLDEF={meadow:'a field of grass and wild flowers',stream:'a small, narrow river',moss:'a soft green plant that grows on stones and trees',mushroom:'a plant with a round top that grows in damp places',firefly:'a small flying insect that shines at night',owl:'a bird that hunts at night and says "hoot"',deer:'a fast animal; the male has antlers',blossom:'to produce flowers',canopy:'the top layer of leaves in a forest',trail:'a small path through a forest or hills',rustle:'to make a soft, dry sound like moving leaves',bark:'the hard outside layer of a tree',acorn:'the small nut of an oak tree',squirrel:'a small animal with a big tail that climbs trees',fern:'a green plant with long, feathery leaves and no flowers',breeze:'a light, gentle wind',dew:'small drops of water on grass early in the morning',cottage:'a small, cosy house in the countryside',enchanted:'under a magic spell',peaceful:'calm and quiet',wildlife:'animals and plants living in nature',explore:'to travel around a place to learn about it',shelter:'a place that protects you from rain or danger',glimmer:'to shine weakly and not steadily',nest:'the home a bird builds for its eggs',thunder:'the loud noise you hear after lightning'};
const OWL=svgW('0 0 120 140','<path d="M10 128h100" stroke="#5a3d2b" stroke-width="8" stroke-linecap="round"/><ellipse cx="60" cy="80" rx="38" ry="46" fill="#8a6a4a"/><ellipse cx="60" cy="92" rx="24" ry="30" fill="#c9a77a"/><path d="M26 44 L34 20 L46 40Z M94 44 L86 20 L74 40Z" fill="#8a6a4a"/><circle cx="45" cy="60" r="14" fill="#f4e6c4"/><circle cx="75" cy="60" r="14" fill="#f4e6c4"/><circle class="oe" cx="45" cy="60" r="7" fill="#1a1208"/><circle class="oe" cx="75" cy="60" r="7" fill="#1a1208"/><path d="M55 70 L60 80 L65 70Z" fill="#f0a35e"/><path d="M40 124 l-6 6M48 124 l0 7M72 124 l0 7M80 124 l6 6" stroke="#f0a35e" stroke-width="3" stroke-linecap="round"/>');
VIEWS.fowl={title:'Câu đố của cú mèo',sub:'Cú mèo đọc định nghĩa tiếng Anh, bạn đoán từ',ic:'bulb',world:'forest',render(b){
  const pool=WB('forest').filter(w=>OWLDEF[w.w]),qs=pick(pool,10);let i=0,score=0,feathers=0,hint=false;
  function show(){if(i>=qs.length){gEnd(b,'fowl','Cú mèo hài lòng!',`${score}/${qs.length} câu đúng`,score*4+6,'Câu đố của cú mèo');return}hint=false;const w=qs[i],o=shuffle([w,...pick(pool.filter(x=>x!==w),3)]);
    b.innerHTML=`<div class="hud">${hs('foI','Câu',`${i+1}/${qs.length}`)}${hs('foS','Đúng',score)}</div><div class="owl-stage">${OWL}<div class="bubble">"Hoo-hoo! What am I? I am <b>${OWLDEF[w.w]}</b>."<div class="row" style="margin-top:10px"><button class="btn sm" id="foSay">${icon('volume')}Nghe cú đọc</button><button class="btn sm" id="foHint">${icon('bulb')}Gợi ý tiếng Việt</button><span class="small muted" id="foHv"></span></div></div></div>
     <div class="opts" style="max-width:660px;margin:18px auto 0" id="foO">${o.map((x,k)=>`<button class="opt" data-k="${k}">${x.w}</button>`).join('')}</div><p id="foE" style="text-align:center;margin-top:12px;min-height:24px"></p>`;
    const read=()=>speak(`What am I? I am ${OWLDEF[w.w]}.`,.88);read();$('#foSay',b).onclick=read;$('#foHint',b).onclick=()=>{hint=true;$('#foHv',b).textContent=w.vi};
    $('#foO',b).onclick=e=>{const x=e.target.closest('[data-k]');if(!x||x.disabled)return;const ok=o[+x.dataset.k]===w;$$('#foO .opt',b).forEach((y,k)=>{y.disabled=true;if(o[k]===w)y.classList.add('right')});if(!ok)x.classList.add('wrong');
      if(ok){score++;tone(392,.35,'sine',.15);setTimeout(()=>tone(330,.4,'sine',.15),300)}else sfx('bad');$('#foE',b).innerHTML=`<b>${w.w}</b> ${w.ipa} · ${w.vi}`;i++;setTimeout(show,1500)}}
  show();
}};

/* ================= ANGEL ================= */
const ANGEL=svgW('0 0 60 70','<ellipse cx="30" cy="8" rx="11" ry="3.5" fill="none" stroke="#ffd36e" stroke-width="3"/><path d="M22 34 C8 24 0 32 2 44 C10 40 16 44 22 48Z M38 34 C52 24 60 32 58 44 C50 40 44 44 38 48Z" fill="#fff"/><path d="M30 18c-8 0-13 6-13 14v30l4-3 4 3 5-3 5 3 4-3 4 3V32c0-8-5-14-13-14z" fill="#fff6dc"/><circle cx="26" cy="32" r="2" fill="#1b1830"/><circle cx="34" cy="32" r="2" fill="#1b1830"/><path d="M27 38q3 2 6 0" stroke="#1b1830" stroke-width="1.5" fill="none"/>');
VIEWS.astairs={title:'Bậc thang lên trời',sub:'Trả lời nhanh để leo mây, chậm hoặc sai sẽ trượt xuống',ic:'sun',world:'angel',render(b){
  const TOP=15,pool=WB('angel'),SH=64;let step=0,q=null,t0=0,lim=9,lock=true,iv=0,qn=0,correct=0;
  const xs=[...Array(TOP+1)].map((_,i)=>i===0?50:i%2?30+Math.random()*12:58+Math.random()*12);
  b.innerHTML=`<div class="hud">${hs('asS','Bậc',`0/${TOP}`)}${hs('asC','Đúng','0')}</div><div class="sky-stairs" id="asK"><div class="st-col" id="asCol" style="height:${(TOP+2)*SH+60}px">${xs.map((x,i)=>i===TOP?`<div class="st-gate" style="left:${x}%;bottom:${i*SH+20}px">${svgW('0 0 100 90','<path d="M10 90 V40 Q50 -10 90 40 V90" fill="none" stroke="#ffd36e" stroke-width="6"/><path d="M22 90 V44 Q50 6 78 44 V90" fill="rgba(255,246,214,.6)"/><circle cx="50" cy="16" r="6" fill="#fff"/>')}</div>`:`<div class="st-step" id="as${i}" style="left:${x}%;bottom:${i*SH+20}px"><span>${i||''}</span></div>`).join('')}<div class="st-me" id="asMe">${ANGEL}</div></div></div>
   <div class="card" style="margin-top:12px"><div class="progress"><i id="asT"></i></div><div class="clue" style="margin-top:10px"><small id="asK2">Chọn nghĩa đúng</small><b id="asQ"></b></div><div class="opts" id="asO"></div></div>`;
  const K=$('#asK',b);
  function place(){const me=$('#asMe',b);me.style.left=xs[step]+'%';me.style.bottom=(step*SH+48)+'px';const vh=K.clientHeight,off=Math.max(0,step*SH+150-vh*.55);$('#asCol',b).style.transform=`translateY(${off}px)`;$('#asS',b).textContent=`${step}/${TOP}`}
  function ask(){const w=pick(pool,1)[0],rev=Math.random()<.5,o=shuffle([w,...pick(pool.filter(x=>x!==w),2)]);q={w,o,rev};lim=Math.max(5,9-qn*.2);qn++;
    $('#asK2',b).textContent=rev?'Từ tiếng Anh của':'Nghĩa của';$('#asQ',b).textContent=rev?w.vi:w.w;$('#asO',b).innerHTML=o.map((x,k)=>`<button class="opt" data-k="${k}">${esc(rev?x.w:x.vi)}</button>`).join('');t0=performance.now();lock=false}
  function ans(ok){if(lock)return;lock=true;const used=(performance.now()-t0)/1000;$$('#asO .opt',b).forEach((y,k)=>{y.disabled=true;if(q.o[k]===q.w)y.classList.add('right')});
    if(ok){correct++;const up=used<lim*.35?2:1;step=Math.min(TOP,step+up);tone(660+step*20,.3);if(up>1)toast('Cánh gió!','leo 2 bậc');}
    else{const s=$('#as'+step,b);if(s&&step>0)s.classList.add('gone');step=Math.max(0,step-1);sfx('bad');HX.whoosh()}
    $('#asC',b).textContent=correct;place();
    if(step>=TOP){clearInterval(iv);setTimeout(()=>gEnd(b,'astairs','Bạn đã tới cổng thiên đường!',`${correct} câu đúng · ${qn} câu hỏi`,25+correct*2,'Bậc thang lên trời'),900);return}
    if(qn>=30){clearInterval(iv);setTimeout(()=>gEnd(b,'astairs','Hết lượt leo',`Lên được bậc ${step}/${TOP}`,step*3,'Bậc thang lên trời'),900);return}
    setTimeout(()=>{$$('.st-step.gone',b).forEach(x=>x.classList.remove('gone'));ask()},900)}
  $('#asO',b).onclick=e=>{const x=e.target.closest('[data-k]');if(x&&!lock){const ok=q.o[+x.dataset.k]===q.w;if(!ok)x.classList.add('wrong');ans(ok)}};
  iv=setInterval(()=>{if(lock)return;const el=(performance.now()-t0)/1000;$('#asT',b).style.width=Math.max(0,100-el/lim*100)+'%';if(el>lim)ans(false)},80);
  place();introOver(K,'Bậc thang lên trời','Mỗi câu trả lời đúng đưa thiên thần lên một bậc mây. Trả lời thật nhanh để được cánh gió, leo 2 bậc. Sai hoặc hết giờ, bạn trượt xuống một bậc. Lên đủ 15 bậc để tới cổng trời.','Bay lên',ask);
  return()=>clearInterval(iv);
}};
VIEWS.achoir={title:'Dàn hợp xướng thiên thần',sub:'Nhấn đúng làn có từ cần tìm khi nốt chạm vạch sáng',ic:'music',world:'angel',render(b){
  const pool=WB('angel'),KEYS=['d','f','j','k'],FQ=[523,587,659,784];let row=null,score=0,combo=0,miss=0,run=false,end=0,speed=.24,judge=null,ar=null;
  b.innerHTML=`<div class="hud">${hs('acS','Điểm','0')}${hs('acC','Chuỗi','0',1)}${hs('acM','Trượt','0/6')}${hs('acT','Thời gian','60s')}</div><div class="clue"><small>Bắt nốt mang từ nghĩa là</small><b id="acQ">…</b></div><div class="cv-arena" id="acA"></div><p class="kbd" style="text-align:center">Chạm vào làn, hoặc dùng phím D F J K</p>`;
  const A=$('#acA',b);
  function spawn(){const w=pick(pool,1)[0],ds=pick(pool.filter(x=>x!==w),3),ci=Math.random()*4|0,words=[];let k=0;for(let i=0;i<4;i++)words.push(i===ci?w:ds[k++]);row={y:-30,words,ci,w,done:false};$('#acQ',b).textContent=w.vi}
  function hit(l){if(!run||!row||row.done)return;const H=ar.H,hy=H*.8,dist=Math.abs(row.y-hy);if(dist>H*.16){return}row.done=true;
    if(l===row.ci){const perf=dist<H*.05;combo++;score+=perf?3:2;score+=Math.floor(combo/5);tone(FQ[l],.35,'triangle',.14);tone(FQ[l]*1.5,.35,'sine',.06);judge={t:perf?'Hoàn hảo!':'Tốt',c:'#ffe08a',life:.8,l};speed=Math.min(.55,speed+.012)}
    else{combo=0;miss++;sfx('bad');judge={t:'Lạc nhịp',c:'#ff8a7a',life:.8,l};toast(`${row.w.w} = ${row.w.vi}`,'')}
    hud();setTimeout(()=>{if(run){row=null;spawn()}},380)}
  const hud=()=>{$('#acS',b).textContent=score;$('#acC',b).textContent=combo;$('#acM',b).textContent=`${miss}/6`;if(miss>=6)stop()};
  function stop(){if(!run)return;run=false;gEnd(b,'achoir','Bản thánh ca kết thúc',`${score} điểm · trượt ${miss} nốt`,Math.min(60,score*1.5),'Dàn hợp xướng thiên thần')}
  ar=cvArena(A,(g,W,H,dt,t)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a2658');gr.addColorStop(1,'#5b4b86');g.fillStyle=gr;g.fillRect(0,0,W,H);
    const lw=W/4,hy=H*.8;for(let i=0;i<4;i++){g.fillStyle=i%2?'rgba(255,240,194,.04)':'rgba(255,240,194,.08)';g.fillRect(i*lw,0,lw,H);g.fillStyle='rgba(255,240,194,.5)';g.font='700 13px "Bricolage Grotesque",sans-serif';g.textAlign='center';g.fillText(KEYS[i].toUpperCase(),i*lw+lw/2,H-12)}
    g.fillStyle=`rgba(255,224,138,${.5+.3*Math.sin(t*4)})`;g.fillRect(0,hy-2,W,4);glowAt(g,W/2,hy,W*.6,'rgba(255,224,138,.08)');
    if(run&&row){if(!row.done)row.y+=H*speed*dt;if(!row.done&&row.y>hy+H*.17){row.done=true;combo=0;miss++;sfx('bad');toast(`${row.w.w} = ${row.w.vi}`,'nốt đã trôi qua');hud();setTimeout(()=>{if(run){row=null;spawn()}},300)}
      row.words.forEach((w,i)=>{const x=i*lw+lw/2,y=row.y;if(row.done&&i!==row.ci)return;glowAt(g,x,y,46,'rgba(255,246,214,.35)');disc(g,x,y,30,row.done?'#ffe08a':'#fff6dc');g.fillStyle='#2a2458';g.font=`800 ${Math.min(16,lw/7)}px "Bricolage Grotesque",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(w.w,x,y)})}
    if(judge){judge.life-=dt;g.globalAlpha=Math.max(0,judge.life*1.5);g.fillStyle=judge.c;g.font='800 22px "Bricolage Grotesque",sans-serif';g.textAlign='center';g.fillText(judge.t,judge.l*lw+lw/2,hy-50-(.8-judge.life)*40);g.globalAlpha=1;if(judge.life<=0)judge=null}
    if(run){const left=Math.max(0,(end-performance.now())/1000);$('#acT',b).textContent=Math.ceil(left)+'s';if(left<=0)stop()}});
  ar.C.addEventListener('pointerdown',e=>{const[x]=ar.pos(e);hit(Math.min(3,Math.floor(x/(ar.W/4))))});
  const kh=e=>{const i=KEYS.indexOf(e.key.toLowerCase());if(i>=0&&$('#acA',b)){e.preventDefault();hit(i)}};document.addEventListener('keydown',kh);
  introOver(A,'Dàn hợp xướng thiên thần','Mỗi hàng có 4 nốt nhạc mang 4 từ tiếng Anh. Khi hàng nốt chạm vạch vàng, hãy nhấn đúng làn có từ mang nghĩa ở trên. Đúng nhịp thì được "Hoàn hảo". Trượt 6 nốt là hết bài.','Cất tiếng hát',()=>{run=true;end=performance.now()+60000;spawn()});
  return()=>{run=false;ar.stop();document.removeEventListener('keydown',kh)};
}};
VIEWS.ascale={title:'Cán cân thiện ác',sub:'Đặt mỗi từ lên đĩa Thiện hoặc đĩa Ác theo nghĩa của nó',ic:'scale',world:'angel',render(b){
  const deck=shuffle([...pick(WB('angel'),8).map(w=>({w,good:1})),...pick(WB('hell'),8).map(w=>({w,good:0}))]);let i=0,score=0,bal=0,lock=false,t0=0,iv=0;
  b.innerHTML=`<div class="hud">${hs('scI','Từ','1/16')}${hs('scS','Đúng','0')}</div><div class="scale-wrap">${svgW('0 0 400 220',`<path d="M200 60 V200 M150 205 h100" stroke="#c9a14a" stroke-width="8" stroke-linecap="round"/><g class="beam" id="scB"><path d="M60 60 H340" stroke="#e8c45a" stroke-width="8" stroke-linecap="round"/><path d="M60 60 L30 130 M60 60 L90 130 M340 60 L310 130 M340 60 L370 130" stroke="#e8c45a" stroke-width="2"/><path d="M20 130 Q60 162 100 130Z" fill="#fff1c7"/><path d="M300 130 Q340 162 380 130Z" fill="#7a2a2a"/></g><circle cx="200" cy="60" r="11" fill="#ffe08a"/>`,'width:100%;max-width:420px')}
   <div class="progress" style="max-width:320px;margin:0 auto"><i id="scT"></i></div><div class="vcard"><b id="scW"></b><span class="small muted" id="scV">&nbsp;</span></div>
   <div class="tbtns"><button class="yes" id="scG" style="color:var(--lime)">← Thiện</button><button class="no" id="scE">Ác →</button></div></div><p class="kbd" style="text-align:center;margin-top:10px">Phím ← Thiện · → Ác</p>`;
  function show(){if(i>=deck.length){clearInterval(iv);gEnd(b,'ascale','Cán cân đã cân bằng',`${score}/${deck.length} từ đúng`,score*3,'Cán cân thiện ác');return}lock=false;$('#scW',b).textContent=deck[i].w.w;$('#scV',b).innerHTML='&nbsp;';$('#scI',b).textContent=`${i+1}/${deck.length}`;t0=performance.now();speak(deck[i].w.w)}
  function ans(good){if(lock)return;lock=true;const d=deck[i],ok=good===!!d.good;bal+=good?-1:1;bal=Math.max(-4,Math.min(4,bal));$('#scB',b).style.transform=`rotate(${bal*3}deg)`;
    if(ok){score++;tone(good?784:220,.3,good?'sine':'sawtooth',.1)}else sfx('bad');$('#scS',b).textContent=score;$('#scV',b).innerHTML=`<span class="${ok?'note-ok':'note-bad'}">${d.w.vi} · ${d.good?'thiện':'ác'}</span>`;i++;setTimeout(show,1100)}
  $('#scG',b).onclick=()=>ans(true);$('#scE',b).onclick=()=>ans(false);
  const kh=e=>{if(!$('#scW',b))return;if(e.key==='ArrowLeft')ans(true);else if(e.key==='ArrowRight')ans(false)};document.addEventListener('keydown',kh);
  iv=setInterval(()=>{if(lock||!$('#scT',b))return;const el=(performance.now()-t0)/1000;$('#scT',b).style.width=Math.max(0,100-el/6*100)+'%';if(el>6){toast('Hết giờ','');lock=false;ans(!deck[i].good)}},80);
  show();return()=>{clearInterval(iv);document.removeEventListener('keydown',kh)};
}};
VIEWS.aletter={title:'Thư gửi thiên đường',sub:'Điền từ còn thiếu vào lá thư gửi thiên thần hộ mệnh',ic:'pen',world:'angel',render(b){
  const pool=WB('angel');let L=0,total=0;
  function letter(){if(L>=3){gEnd(b,'aletter','Thiên thần đã nhận thư',`${total}/15 chỗ trống điền đúng`,total*3,'Thư gửi thiên đường');return}
    const ws=pick(pool,5),dec=pick(pool.filter(x=>!ws.includes(x)),2),bank=shuffle([...ws,...dec]);let fill=Array(5).fill(null);
    const lines=ws.map((w,k)=>esc(w.ex).replace(new RegExp('\\b('+w.w+')(\\w*)','i'),(m,a,suf)=>`<button class="bl" data-b="${k}"></button>${suf}`));
    b.innerHTML=`<div class="hud">${hs('alL','Lá thư',`${L+1}/3`)}${hs('alS','Đúng',total)}</div><div class="parch"><p><i>Dear Guardian Angel,</i></p>${lines.map(l=>`<p>${l}</p>`).join('')}<p style="margin-top:8px"><i>With love,<br>${esc(S.name)}</i></p></div>
     <div class="bank2" id="alB">${bank.map((w,k)=>`<button data-w="${k}">${w.w}</button>`).join('')}</div><div class="row center"><button class="btn primary" id="alGo">${icon('send')}Gửi thư</button></div><p class="small muted" style="text-align:center;margin-top:8px">Chạm một từ để điền vào chỗ trống đầu tiên còn thiếu. Chạm vào chỗ đã điền để gỡ ra.</p>`;
    const paint=()=>{$$('.bl',b).forEach(x=>{const f=fill[+x.dataset.b];x.textContent=f!=null?bank[f].w:''});$$('#alB button',b).forEach(x=>x.disabled=fill.includes(+x.dataset.w))};
    $('#alB',b).onclick=e=>{const x=e.target.closest('[data-w]');if(!x||x.disabled)return;const k=fill.indexOf(null);if(k<0)return;fill[k]=+x.dataset.w;tone(700,.15);paint()};
    b.querySelector('.parch').onclick=e=>{const x=e.target.closest('.bl');if(x&&!x.classList.contains('ok')){fill[+x.dataset.b]=null;paint()}};
    $('#alGo',b).onclick=()=>{if(fill.includes(null)){toast('Lá thư còn chỗ trống','');return}let s=0;$$('.bl',b).forEach(x=>{const k=+x.dataset.b,ok=bank[fill[k]]===ws[k];x.classList.add(ok?'ok':'bad');if(!ok)x.textContent=`${bank[fill[k]].w} → ${ws[k].w}`;if(ok)s++});
      total+=s;sfx(s>=4?'xp':'bad');$('#alGo',b).disabled=true;$('#alB',b).insertAdjacentHTML('afterend',`<p style="text-align:center" class="${s>=4?'note-ok':'note-bad'}">${s}/5 chỗ đúng</p>`);L++;setTimeout(letter,2400)};
    paint()}
  letter();
}};

/* ================= HELL ================= */
VIEWS.hbridge={title:'Cầu qua sông dung nham',sub:'Gõ đúng từng chữ cái để đặt đá, dung nham đang dâng lên',ic:'flame',world:'hell',render(b){
  const words=pick(WB('hell').filter(w=>w.w.length<=8),6),total=words.reduce((n,w)=>n+w.w.length,0);let wi=0,done=0,pre='',lava=.1,run=false,walk=0,ar=null,shake=0;
  b.innerHTML=`<div class="hud">${hs('hbW','Từ',`1/${words.length}`)}${hs('hbL','Dung nham','10%',1)}</div><div class="clue"><small>Gõ từ có nghĩa</small><b id="hbQ">${words[0].vi}</b></div><div class="cv-arena" id="hbA"></div>
   <div class="row center"><input class="field" id="hbI" style="max-width:300px;text-align:center;letter-spacing:.2em" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gõ từ" disabled></div>`;
  const A=$('#hbA',b),inp=$('#hbI',b),R=rng32(9),emb=[...Array(40)].map(()=>[R(),R(),R()*6,.4+R()]);
  ar=cvArena(A,(g,W,H,dt,t)=>{if(shake>0){shake-=dt;g.translate((Math.random()-.5)*10,(Math.random()-.5)*10)}
    const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a0505');gr.addColorStop(1,'#5e130c');g.fillStyle=gr;g.fillRect(-10,-10,W+20,H+20);
    const by=H*.5,x0=W*.12,x1=W*.88,sw=(x1-x0)/total,placed=done+pre.length;
    g.fillStyle='#160404';g.fillRect(0,by,x0,H);g.fillRect(x1,by,W-x1,H);
    for(let k=0;k<placed;k++){const x=x0+k*sw;g.fillStyle=k%2?'#3a1610':'#2f120d';g.fillRect(x+1,by,sw-2,16);g.fillStyle='rgba(255,120,40,.6)';g.fillRect(x+sw*.3,by+14,sw*.4,2)}
    if(run){lava+=dt*.0075}const ly=H-(lava*H);
    const lg=g.createLinearGradient(0,ly,0,H);lg.addColorStop(0,'#ffb02e');lg.addColorStop(.3,'#ff5a1c');lg.addColorStop(1,'#8a1a06');g.fillStyle=lg;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,ly+Math.sin(x*.03+t*2)*5);g.lineTo(W,H);g.fill();glowAt(g,W/2,ly,W*.6,'rgba(255,110,30,.25)');
    for(const[bx,by2,p,v]of emb){const y=H-((by2*H+t*50*v)%H),x=bx*W+Math.sin(t*v+p)*20;disc(g,x,y,1.5,'rgba(255,170,60,.7)')}
    const target=x0+placed*sw;walk+=(target-walk)*Math.min(1,dt*4);const px=Math.max(x0*.5,walk),bob=Math.abs(Math.sin(t*10))*3;
    g.fillStyle='#f4e6d8';disc(g,px,by-34-bob,8,'#f4e6d8');g.fillRect(px-6,by-26-bob,12,16);g.strokeStyle='#f4e6d8';g.lineWidth=3;g.beginPath();g.moveTo(px-3,by-10-bob);g.lineTo(px-5,by);g.moveTo(px+3,by-10-bob);g.lineTo(px+5,by);g.stroke();
    $('#hbL',b).textContent=Math.round(lava*100)+'%';
    if(run&&ly<=by+18){run=false;inp.disabled=true;HX.growl();shake=.6;setTimeout(()=>gEnd(b,'hbridge','Dung nham đã nuốt cây cầu',`Qua được ${wi}/${words.length} từ`,wi*6,'Cầu qua sông dung nham'),900)}});
  inp.addEventListener('input',()=>{if(!run)return;const w=words[wi].w,v=inp.value.toLowerCase().replace(/[^a-z]/g,'');
    if(w.startsWith(v)){if(v.length>pre.length)tone(300+v.length*40,.12,'square',.05);pre=v;if(v===w){done+=w.length;pre='';inp.value='';wi++;sfx('ok');speak(w);
      if(wi>=words.length){run=false;inp.disabled=true;setTimeout(()=>gEnd(b,'hbridge','Bạn đã qua sông!',`Dung nham chỉ dâng tới ${Math.round(lava*100)}%`,30+words.length*4,'Cầu qua sông dung nham'),1200);return}
      $('#hbQ',b).textContent=words[wi].vi;$('#hbW',b).textContent=`${wi+1}/${words.length}`}}
    else{inp.value=pre;lava+=.05;shake=.25;sfx('bad');HX.burst&&HX.ok()&&HX.burst(AC.currentTime,.25,'lowpass',300,.7,.4)}});
  introOver(A,'Cầu qua sông dung nham','Mỗi chữ cái bạn gõ đúng là một phiến đá của cây cầu. Gõ sai, dung nham dâng nhanh hơn. Hoàn thành 6 từ để qua sông trước khi dung nham chạm tới chân cầu.','Bắt đầu xây cầu',()=>{run=true;inp.disabled=false;inp.focus();speak(words[0].w)});
  return()=>{run=false;ar.stop()};
}};
VIEWS.hchain={title:'Xiềng xích ký ức',sub:'Nhớ chuỗi từ quỷ đọc rồi chọn nghĩa đúng theo thứ tự',ic:'repeat',world:'hell',render(b){
  const pool=WB('hell');let len=3,lives=3,best=0,chain=[],k=0,phase='show',alive=true;
  b.innerHTML=`<div class="hud">${hs('hcL','Độ dài','3')}${hs('hcH','Mạng','♥♥♥',1)}${hs('hcB','Kỷ lục','0')}</div><p id="hcM" class="clue" style="min-height:44px"></p><div class="chain" id="hcC"></div><div class="opts" id="hcO" style="max-width:640px;margin:0 auto"></div><div class="row center" style="margin-top:14px"><button class="btn primary" id="hcGo">${icon('play')}Quỷ bắt đầu đọc</button></div>`;
  const hud=()=>{$('#hcL',b).textContent=len;$('#hcH',b).textContent='♥'.repeat(lives)||'–';$('#hcB',b).textContent=best};
  async function round(){$('#hcGo',b).hidden=true;chain=pick(pool,len);k=0;phase='show';$('#hcO',b).innerHTML='';$('#hcM',b).innerHTML='<small>Ghi nhớ thứ tự</small><b>Quỷ đang đọc xiềng xích...</b>';
    $('#hcC',b).innerHTML=chain.map((_,i)=>`<div class="link" id="hl${i}">?</div>`).join('');
    for(let i=0;i<chain.length;i++){if(!alive)return;const l=$('#hl'+i,b);l.textContent=chain[i].w;l.classList.add('lit');speak(chain[i].w,.85);HX.thump(.12);await wait(Math.max(900,1500-len*60));if(!alive)return;l.classList.remove('lit');l.textContent='?'}
    phase='ans';const opts=shuffle([...chain,...pick(pool.filter(x=>!chain.includes(x)),2)]);$('#hcM',b).innerHTML='<small>Chọn nghĩa theo đúng thứ tự</small><b>Mắt xích số 1</b>';
    $('#hcO',b).innerHTML=opts.map(w=>`<button class="opt" data-w="${w.w}">${esc(w.vi)}</button>`).join('')}
  $('#hcO',b).onclick=e=>{const x=e.target.closest('[data-w]');if(!x||phase!=='ans'||x.disabled)return;const l=$('#hl'+k,b);
    if(x.dataset.w===chain[k].w){x.disabled=true;x.classList.add('right');l.textContent=chain[k].w;l.classList.add('ok');tone(440+k*60,.2,'square',.06);k++;$('#hcM b',b).textContent=`Mắt xích số ${k+1}`;
      if(k>=chain.length){phase='wait';best=Math.max(best,len);len++;sfx('xp');$('#hcM',b).innerHTML='<b class="note-ok">Xiềng xích đã vỡ!</b>';hud();setTimeout(()=>{if(alive)round()},1300)}}
    else{phase='wait';lives--;sfx('bad');HX.growl();l.classList.add('broke');chain.forEach((w,i)=>{$('#hl'+i,b).textContent=w.w});$('#hcM',b).innerHTML=`<b class="note-bad">Sai thứ tự. Mắt xích ${k+1} là "${chain[k].w}" (${chain[k].vi})</b>`;hud();
      if(lives<=0){setTimeout(()=>gEnd(b,'hchain','Xiềng xích siết chặt',`Kỷ lục: chuỗi ${best} từ`,best*6,'Xiềng xích ký ức'),1600);return}setTimeout(()=>{if(alive)round()},2200)}};
  $('#hcGo',b).onclick=()=>{ensureAudio();round()};hud();$('#hcM',b).innerHTML='<small>Luật chơi</small><b>Nghe và nhớ chuỗi từ, rồi chọn nghĩa theo đúng thứ tự</b>';
  return()=>{alive=false};
}};
const FORGE=[['care','không cẩn thận','careless','-less'],['hope','đầy hy vọng','hopeful','-ful'],['kind','lòng tốt','kindness','-ness'],['happy','không vui','unhappy','un-'],['possible','không thể','impossible','im-'],['agree','sự đồng ý','agreement','-ment'],['danger','nguy hiểm','dangerous','-ous'],['teach','giáo viên','teacher','-er'],['dark','bóng tối','darkness','-ness'],['fear','không sợ hãi','fearless','-less'],['beauty','xinh đẹp','beautiful','-ful'],['honest','không trung thực','dishonest','dis-'],['quick','một cách nhanh chóng','quickly','-ly'],['power','mạnh mẽ','powerful','-ful'],['friend','tình bạn','friendship','-ship'],['move','sự di chuyển','movement','-ment'],['legal','bất hợp pháp','illegal','il-'],['read','có thể đọc được','readable','-able'],['use','vô dụng','useless','-less'],['fame','nổi tiếng','famous','-ous']];
const AFF=['un-','im-','dis-','il-','-ful','-less','-ness','-ment','-er','-ous','-ly','-ship','-able'];
VIEWS.hforge={title:'Lò rèn từ',sub:'Ghép tiền tố, hậu tố để rèn ra từ mới đúng nghĩa',ic:'hammer',world:'hell',render(b){
  const qs=pick(FORGE,12);let i=0,score=0;
  function show(){if(i>=qs.length){gEnd(b,'hforge','Lò rèn đã nguội',`${score}/${qs.length} từ rèn thành công`,score*4,'Lò rèn từ');return}const[root,vi,ans,af]=qs[i],opts=shuffle([af,...pick(AFF.filter(a=>a!==af),3)]);
    b.innerHTML=`<div class="hud">${hs('hfI','Phôi',`${i+1}/${qs.length}`)}${hs('hfS','Thành công',score)}</div><div class="anvil" id="hfA"><p class="small muted">Gốc từ</p><div class="root">${root}</div><p style="margin:8px 0 4px">Cần rèn thành từ nghĩa là <b style="color:var(--candle)">${vi}</b></p><div class="forged" id="hfF"></div>${svgW('0 0 200 50','<path d="M30 10 h140 l-20 16 h-100z" fill="#3a2a2a"/><rect x="80" y="26" width="40" height="14" fill="#2a1a1a"/><rect x="60" y="40" width="80" height="8" fill="#3a2a2a"/>','width:180px;margin:6px auto 0;display:block')}</div>
     <div class="opts" id="hfO" style="max-width:560px;margin:16px auto 0">${opts.map((a,k)=>`<button class="opt" data-k="${k}" style="text-align:center;font-family:var(--display);font-size:18px">${a}</button>`).join('')}</div>`;
    $('#hfO',b).onclick=e=>{const x=e.target.closest('[data-k]');if(!x||x.disabled)return;const ok=opts[+x.dataset.k]===af;$$('#hfO .opt',b).forEach((y,k)=>{y.disabled=true;if(opts[k]===af)y.classList.add('right')});if(!ok)x.classList.add('wrong');
      const A=$('#hfA',b);A.classList.remove('strike');void A.offsetWidth;A.classList.add('strike');$('#hfF',b).textContent=ans;HX.slam();if(ok){score++;setTimeout(()=>tone(1200,.3,'triangle',.08),120);speak(ans)}else sfx('bad');i++;setTimeout(show,1500)}}
  show();
}};
VIEWS.hrun={title:'Thoát khỏi địa ngục',sub:'Chạy qua cổng lửa mang từ đúng nghĩa',ic:'zap',world:'hell',render(b){
  const pool=WB('hell');let lane=1,py=0,gate=null,hearts=3,score=0,dist=0,speed=0,run=false,flash=0,ar=null,n=0;
  b.innerHTML=`<div class="hud">${hs('hrS','Cổng','0/20')}${hs('hrH','Mạng','♥♥♥',1)}${hs('hrD','Quãng đường','0m')}</div><div class="clue"><small>Chạy qua cổng có từ nghĩa là</small><b id="hrQ">…</b></div><div class="cv-arena" id="hrA"></div><div class="row center"><button class="btn" id="hrU">↑ Làn trên</button><button class="btn" id="hrDn">↓ Làn dưới</button></div>`;
  const A=$('#hrA',b),R=rng32(4),sp=[...Array(14)].map(()=>[R(),.1+R()*.25]);
  function spawn(){const w=pick(pool,1)[0],d=pick(pool.filter(x=>x!==w),1)[0],ci=Math.random()<.5?0:1;gate={x:ar.W+60,words:ci?[d,w]:[w,d],ci,w,passed:false};$('#hrQ',b).textContent=w.vi;n++}
  ar=cvArena(A,(g,W,H,dt,t)=>{const ly=[H*.4,H*.78],px=W*.18;
    const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a0505');gr.addColorStop(1,'#4a0d08');g.fillStyle=gr;g.fillRect(0,0,W,H);
    if(run){dist+=speed*dt;speed=Math.min(W*.6,speed+W*.004*dt)}
    sp.forEach(([x,h],i)=>{const xx=((x*W-dist*.3)%W+W)%W;g.fillStyle='#2a0807';g.beginPath();g.moveTo(xx-30,H*.6);g.lineTo(xx,H*.6-h*H);g.lineTo(xx+30,H*.6);g.fill()});
    ly.forEach((y,i)=>{g.fillStyle='#160404';g.fillRect(0,y,W,14);g.fillStyle='rgba(255,90,30,.5)';for(let k=0;k<12;k++){const xx=((k*W/12-dist)%W+W)%W;g.fillRect(xx,y+6,18,2)}});
    const lg=g.createLinearGradient(0,H*.9,0,H);lg.addColorStop(0,'#ff7a1c');lg.addColorStop(1,'#a3200a');g.fillStyle=lg;g.fillRect(0,H*.9,W,H*.1);
    if(gate){if(run)gate.x-=speed*dt;[0,1].forEach(l=>{const y=ly[l],x=gate.x;glowAt(g,x,y-40,70,'rgba(255,120,40,.35)');g.strokeStyle='#ff6a1c';g.lineWidth=6;g.beginPath();g.moveTo(x-34,y);g.lineTo(x-34,y-60);g.quadraticCurveTo(x,y-96,x+34,y-60);g.lineTo(x+34,y);g.stroke();
        g.fillStyle='#fff1e8';g.font='800 15px "Bricolage Grotesque",sans-serif';g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(gate.words[l].w).width;g.fillStyle='rgba(20,5,5,.75)';g.fillRect(x-tw/2-8,y-48,tw+16,24);g.fillStyle='#ffd2a1';g.fillText(gate.words[l].w,x,y-36)});
      if(!gate.passed&&gate.x<px){gate.passed=true;if(lane===gate.ci){score++;tone(660,.2);sfx('ok')}else{hearts--;flash=.4;HX.growl();toast(`${gate.w.w} = ${gate.w.vi}`,'')}
        $('#hrS',b).textContent=`${score}/20`;$('#hrH',b).textContent='♥'.repeat(Math.max(0,hearts))||'–';
        if(hearts<=0||n>=20){run=false;const win=hearts>0;setTimeout(()=>gEnd(b,'hrun',win?'Bạn đã thoát khỏi địa ngục!':'Bạn bị lửa thiêu',`${score}/20 cổng đúng · ${Math.round(dist/40)}m`,score*3+(win?15:0),'Thoát khỏi địa ngục'),700)}}
      if(gate.x<-60&&run)spawn()}
    const ty=ly[lane];py+=(ty-py)*Math.min(1,dt*12);const bob=run?Math.abs(Math.sin(t*14))*4:0;
    disc(g,px,py-36-bob,9,'#f4e6d8');g.fillStyle='#f4e6d8';g.fillRect(px-7,py-28-bob,14,16);g.strokeStyle='#f4e6d8';g.lineWidth=3.5;const ph=Math.sin(t*14);g.beginPath();g.moveTo(px-3,py-12-bob);g.lineTo(px-3+ph*7,py);g.moveTo(px+3,py-12-bob);g.lineTo(px+3-ph*7,py);g.stroke();
    if(flash>0){flash-=dt;g.fillStyle=`rgba(255,60,20,${flash})`;g.fillRect(0,0,W,H)}
    $('#hrD',b).textContent=Math.round(dist/40)+'m'});
  const set=l=>{lane=l;tone(l?330:500,.08,'square',.04)};
  ar.C.addEventListener('pointerdown',e=>{const[,y]=ar.pos(e);set(y<ar.H*.6?0:1)});$('#hrU',b).onclick=()=>set(0);$('#hrDn',b).onclick=()=>set(1);
  const kh=e=>{if(!$('#hrA',b))return;if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();set(0)}if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();set(1)}};document.addEventListener('keydown',kh);
  introOver(A,'Thoát khỏi địa ngục','Nhân vật tự chạy. Mỗi cổng lửa có hai lối, trên và dưới, mỗi lối mang một từ. Chuyển làn để chạy qua lối có từ đúng nghĩa. Qua 20 cổng để thoát.','Chạy!',()=>{py=ar.H*.78;speed=ar.W*.28;run=true;spawn()});
  return()=>{run=false;ar.stop();document.removeEventListener('keydown',kh)};
}};

/* ================= SPACE ================= */
VIEWS.sdefense={title:'Phòng thủ trạm vũ trụ',sub:'Bắn đúng thiên thạch mang từ cần tìm',ic:'target',world:'space',render(b){
  const pool=WB('space');let ast=[],target=null,shield=3,kills=0,run=false,spawnT=0,lasers=[],boom=[],ar=null;
  b.innerHTML=`<div class="hud">${hs('sdK','Hạ','0/20')}${hs('sdS','Khiên','▮▮▮',1)}</div><div class="clue"><small>Bắn thiên thạch mang từ nghĩa là</small><b id="sdQ">…</b></div><div class="cv-arena" id="sdA"></div>`;
  const A=$('#sdA',b),R=rng32(12),stars=[...Array(120)].map(()=>[R(),R(),R()*1.4]);
  const newTarget=()=>{target=ast.length?pick(ast,1)[0].w:null;$('#sdQ',b).textContent=target?target.vi:'…'};
  function spawn(){const used=new Set(ast.map(a=>a.w.w)),w=pick(pool.filter(x=>!used.has(x.w)),1)[0];if(!w)return;ast.push({w,x:40+Math.random()*(ar.W-80),y:-30,vy:ar.H*(.05+Math.random()*.03+kills*.002),r:26+Math.random()*8,rot:Math.random()*6,s:Math.random()*99|0});if(!target)newTarget()}
  ar=cvArena(A,(g,W,H,dt,t)=>{g.fillStyle='#03041a';g.fillRect(0,0,W,H);stars.forEach(([x,y,s])=>disc(g,x*W,((y*H+t*8*s)%H),s,'rgba(255,255,255,.7)'));
    const bx=W/2,byy=H-18;g.fillStyle='#2a3160';g.beginPath();g.ellipse(bx,H,W*.3,46,0,Math.PI,0);g.fill();glowAt(g,bx,H-10,W*.3,`rgba(127,214,255,${.1*shield})`);g.fillStyle='#8fb4ff';g.fillRect(bx-5,byy-26,10,26);
    if(run){spawnT-=dt;if(spawnT<=0&&ast.length<5){spawn();spawnT=Math.max(.8,1.8-kills*.04)}}
    for(const a of ast){if(run)a.y+=a.vy*dt;a.rot+=dt*.5;g.save();g.translate(a.x,a.y);g.rotate(a.rot);const gr=g.createRadialGradient(-a.r*.3,-a.r*.3,2,0,0,a.r);gr.addColorStop(0,'#b9a48c');gr.addColorStop(1,'#5a4a3a');g.fillStyle=gr;g.beginPath();for(let k=0;k<9;k++){const an=k/9*Math.PI*2,rr=a.r*(.82+((a.s*(k+3))%7)/30);g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}g.closePath();g.fill();disc(g,a.r*.3,-a.r*.2,a.r*.18,'rgba(60,45,35,.7)');g.restore();
      g.fillStyle='rgba(10,13,31,.75)';g.font='800 14px "Bricolage Grotesque",sans-serif';const tw=g.measureText(a.w.w).width;g.fillRect(a.x-tw/2-6,a.y+a.r+4,tw+12,20);g.fillStyle='#cfe3ff';g.textAlign='center';g.textBaseline='middle';g.fillText(a.w.w,a.x,a.y+a.r+14)}
    ast=ast.filter(a=>{if(a.y>H-50){shield--;boom.push({x:a.x,y:H-40,t:0,c:'255,120,80'});HX.slam();$('#sdS',b).textContent='▮'.repeat(Math.max(0,shield))||'–';if(target===a.w)target=null;if(shield<=0&&run){run=false;setTimeout(()=>gEnd(b,'sdefense','Trạm đã thất thủ',`Hạ ${kills} thiên thạch`,kills*3,'Phòng thủ trạm vũ trụ'),800)}return false}return true});
    if(!target&&run)newTarget();
    lasers=lasers.filter(l=>{l.t+=dt;g.strokeStyle=`rgba(${l.ok?'127,214,255':'255,120,120'},${1-l.t*5})`;g.lineWidth=4;g.beginPath();g.moveTo(bx,byy-26);g.lineTo(l.x,l.y);g.stroke();return l.t<.2});
    boom=boom.filter(o=>{o.t+=dt;for(let k=0;k<10;k++){const an=k/10*Math.PI*2,d=o.t*120;disc(g,o.x+Math.cos(an)*d,o.y+Math.sin(an)*d,3*(1-o.t),`rgba(${o.c},${1-o.t*1.6})`)}return o.t<.6})});
  ar.C.addEventListener('pointerdown',e=>{if(!run)return;const[x,y]=ar.pos(e);const a=ast.find(a=>Math.hypot(a.x-x,a.y-y)<a.r+14||(Math.abs(a.x-x)<50&&y>a.y&&y<a.y+a.r+28));if(!a)return;
    if(a.w===target){lasers.push({x:a.x,y:a.y,t:0,ok:1});boom.push({x:a.x,y:a.y,t:0,c:'255,211,110'});ast=ast.filter(z=>z!==a);kills++;tone(880,.15,'square',.06);speak(a.w.w);$('#sdK',b).textContent=`${kills}/20`;target=null;
      if(kills>=20){run=false;setTimeout(()=>gEnd(b,'sdefense','Trạm an toàn!',`Hạ 20 thiên thạch · còn ${shield} khiên`,30+shield*8,'Phòng thủ trạm vũ trụ'),700)}}
    else{lasers.push({x:a.x,y:a.y,t:0,ok:0});a.vy*=1.35;sfx('bad');toast(`"${a.w.w}" = ${a.w.vi}`,'bắn nhầm, thiên thạch lao nhanh hơn')}});
  introOver(A,'Phòng thủ trạm vũ trụ','Thiên thạch mang từ tiếng Anh đang rơi về trạm. Đọc nghĩa ở trên và chạm vào đúng thiên thạch để bắn hạ. Để lọt 3 viên là trạm thất thủ.','Kích hoạt tháp pháo',()=>{run=true;spawn();spawn()});
  return()=>{run=false;ar.stop()};
}};
VIEWS.sdecode={title:'Giải mã tín hiệu',sub:'Dùng bảng mã để dịch tín hiệu người ngoài hành tinh',ic:'keyboard',world:'space',render(b){
  const qs=pick(WB('space'),8);let i=0,score=0;const ab='abcdefghijklmnopqrstuvwxyz';
  function show(){if(i>=qs.length){gEnd(b,'sdecode','Đã giải mã toàn bộ tín hiệu',`${score}/${qs.length} tín hiệu`,score*5,'Giải mã tín hiệu');return}const w=qs[i],mirror=i>=4,sh=1+(i%4),enc=c=>mirror?ab[25-ab.indexOf(c)]:ab[(ab.indexOf(c)+sh)%26],E=w.w.split('').map(enc).join('');
    b.innerHTML=`<div class="hud">${hs('sdI','Tín hiệu',`${i+1}/${qs.length}`)}${hs('sdS2','Giải được',score)}</div><div class="radar"><p style="opacity:.75">${mirror?'MÃ GƯƠNG · A↔Z, B↔Y ...':`MÃ DỊCH CHUYỂN · mỗi chữ dịch +${sh}`}</p><div class="enc">${E.toUpperCase()}</div><p style="opacity:.8">Gợi ý nghĩa: ${esc(w.vi)}</p>
     <div class="abc">${ab.split('').map(c=>`<span class="o">${c}</span>`).join('')}${ab.split('').map(c=>`<span>${enc(c)}</span>`).join('')}</div><p style="font-size:12px;opacity:.65;margin-top:6px">Hàng trên: chữ gốc · hàng dưới: chữ đã mã hóa</p>
     <div class="row center" style="margin-top:14px"><input class="field" id="sdIn" style="max-width:280px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ đã giải mã"><button class="btn primary" id="sdGo">Giải mã</button></div><p id="sdM" style="min-height:22px;margin-top:10px"></p></div>`;
    const inp=$('#sdIn',b);inp.focus();let lock=false;const go=()=>{if(lock)return;lock=true;const ok=norm(inp.value)===w.w;if(ok){score++;sfx('ok');speak(w.w)}else sfx('bad');$('#sdM',b).innerHTML=ok?`ĐÃ GIẢI MÃ: <b style="color:#fff">${w.w.toUpperCase()}</b> ${w.ipa}`:`<span style="color:#ff8a7a">SAI MÃ. Đáp án: ${w.w.toUpperCase()}</span>`;i++;setTimeout(show,1700)};
    $('#sdGo',b).onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()}}
  show();
}};
VIEWS.sgravity={title:'Trọng lực từ loại',sub:'Đẩy mỗi từ về đúng hành tinh: danh từ, động từ hay tính từ',ic:'planet',world:'space',render(b){
  const all=Object.values(TCFG).flatMap(c=>c.words).filter(w=>['n','v','adj'].includes(w.p)&&/^[a-z]+$/.test(w.w));
  const bal=[...pick(all.filter(w=>w.p==='n'),7),...pick(all.filter(w=>w.p==='v'),7),...pick(all.filter(w=>w.p==='adj'),6)],deck=shuffle(bal);let i=0,score=0,lock=false,end=0,iv=0;
  const PL=[['n','Danh từ','radial-gradient(circle at 35% 35%,#ffd0a8,#c0598f 70%)'],['v','Động từ','radial-gradient(circle at 35% 35%,#c9f3ff,#3b8fd6 70%)'],['adj','Tính từ','radial-gradient(circle at 35% 35%,#e6ffc9,#4fa06a 70%)']];
  b.innerHTML=`<div class="hud">${hs('sgI','Từ',`1/${deck.length}`)}${hs('sgS','Đúng','0')}${hs('sgT','Thời gian','75s',1)}</div><div class="grav" id="sgG"><div class="capsule idle" id="sgC"></div><p class="small" id="sgV" style="position:absolute;top:36%;left:0;right:0;text-align:center;color:var(--muted)"></p><div class="planets">${PL.map(([p,n,bg],k)=>`<button class="pl" data-p="${p}"><i style="background:${bg}"></i>${n}<span class="kbd">${k+1}</span></button>`).join('')}</div></div>`;
  const C=$('#sgC',b);
  function show(){if(i>=deck.length){fin();return}lock=false;C.style.transition='none';C.style.left='50%';C.style.top='22%';C.style.opacity=1;C.style.transform='translate(-50%,-50%)';C.classList.add('idle');C.textContent=deck[i].w;$('#sgV',b).textContent='';$('#sgI',b).textContent=`${i+1}/${deck.length}`;void C.offsetWidth;C.style.transition=''}
  function fin(){clearInterval(iv);gEnd(b,'sgravity','Hệ mặt trời đã ổn định',`${score}/${deck.length} từ đúng hành tinh`,score*3,'Trọng lực từ loại')}
  function send(p){if(lock)return;lock=true;const w=deck[i],btn=$(`.pl[data-p="${p}"]`,b),G=$('#sgG',b).getBoundingClientRect(),r=btn.querySelector('i').getBoundingClientRect(),ok=w.p===p;
    C.classList.remove('idle');C.style.left=((r.left+r.width/2-G.left)/G.width*100)+'%';C.style.top=((r.top+r.height/2-G.top)/G.height*100)+'%';C.style.transform='translate(-50%,-50%) scale(.4)';C.style.opacity=.2;
    btn.classList.add(ok?'flash':'bad');setTimeout(()=>btn.classList.remove('flash','bad'),500);if(ok){score++;tone(p==='n'?440:p==='v'?554:659,.3)}else{sfx('bad');toast(`"${w.w}" là ${PL.find(x=>x[0]===w.p)[1].toLowerCase()}`,w.vi)}
    $('#sgS',b).textContent=score;$('#sgV',b).textContent=w.vi;i++;setTimeout(show,620)}
  $('#sgG',b).addEventListener('click',e=>{const x=e.target.closest('[data-p]');if(x)send(x.dataset.p)});
  const kh=e=>{if(!$('#sgG',b))return;const k=['1','2','3'].indexOf(e.key);if(k>=0)send(PL[k][0])};document.addEventListener('keydown',kh);
  end=performance.now()+75000;iv=setInterval(()=>{const left=Math.max(0,(end-performance.now())/1000);if(!$('#sgT',b))return;$('#sgT',b).textContent=Math.ceil(left)+'s';if(left<=0)fin()},250);
  show();return()=>{clearInterval(iv);document.removeEventListener('keydown',kh)};
}};
function makeGrid(words,N){for(let tries=0;tries<60;tries++){const g=Array(N*N).fill(''),placed=[];let ok=true;
  for(const w of words){let done=false;for(let k=0;k<300&&!done;k++){const[dr,dc]=pick([[0,1],[1,0],[1,1],[-1,1]],1)[0],r0=Math.random()*N|0,c0=Math.random()*N|0,re=r0+dr*(w.length-1),ce=c0+dc*(w.length-1);if(re<0||re>=N||ce<0||ce>=N)continue;
    let fit=true;for(let i=0;i<w.length;i++){const ch=g[(r0+dr*i)*N+c0+dc*i];if(ch&&ch!==w[i]){fit=false;break}}if(!fit)continue;const cells=[];for(let i=0;i<w.length;i++){const ix=(r0+dr*i)*N+c0+dc*i;g[ix]=w[i];cells.push(ix)}placed.push({w,cells});done=true}if(!done){ok=false;break}}
  if(ok){const ab='abcdefghijklmnopqrstuvwxyz';for(let i=0;i<g.length;i++)if(!g[i])g[i]=ab[Math.random()*26|0];return{g,placed}}}return null}
VIEWS.swords={title:'Bản đồ sao',sub:'Tìm các từ tiếng Anh ẩn trong bản đồ sao',ic:'grid',world:'space',render(b){
  const N=10,ws=pick(WB('space').filter(w=>w.w.length<=9),6),G=makeGrid(ws.map(w=>w.w),N);if(!G){b.innerHTML='<p class="muted">Không tạo được bản đồ, hãy mở lại.</p>';return}
  const found=new Set(),t0=Date.now();let sel=[],start=null,iv=0,hints=0;
  b.innerHTML=`<div class="hud">${hs('swF','Tìm thấy','0/6')}${hs('swT','Thời gian','0s')}<button class="btn sm" id="swH">${icon('bulb')}Gợi ý</button></div><div class="ws"><div class="wsg" id="swG">${G.g.map((c,i)=>`<span data-i="${i}">${c}</span>`).join('')}</div><div><p class="small muted" style="margin-bottom:8px">Kéo từ chữ đầu tới chữ cuối. Từ có thể nằm ngang, dọc hoặc chéo.</p><div class="wsl" id="swL"></div></div></div>`;
  const cells=$$('#swG span',b);
  const list=()=>{$('#swL',b).innerHTML=ws.map(w=>`<div class="${found.has(w.w)?'ok':''}">${found.has(w.w)?`${icon('check')} <b>${w.w}</b> · `:''}${esc(w.vi)} <span class="muted small">(${w.w.length})</span></div>`).join('');$('#swF',b).textContent=`${found.size}/6`};
  const line=(a,c)=>{const ra=a/N|0,ca=a%N,rc=c/N|0,cc=c%N,dr=Math.sign(rc-ra),dc=Math.sign(cc-ca),len=Math.max(Math.abs(rc-ra),Math.abs(cc-ca));if(!(ra===rc||ca===cc||Math.abs(rc-ra)===Math.abs(cc-ca)))return[a];const out=[];for(let i=0;i<=len;i++)out.push((ra+dr*i)*N+ca+dc*i);return out};
  const paint=()=>cells.forEach((c,i)=>c.classList.toggle('sel',sel.includes(i)));
  const G2=$('#swG',b);
  G2.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-i]');if(!c)return;start=+c.dataset.i;sel=[start];paint();try{G2.setPointerCapture(e.pointerId)}catch(err){}});
  G2.addEventListener('pointermove',e=>{if(start==null)return;const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest('#swG [data-i]');if(c){sel=line(start,+c.dataset.i);paint()}});
  G2.addEventListener('pointerup',()=>{if(start==null)return;const s=sel.map(i=>G.g[i]).join(''),p=G.placed.find(p=>!found.has(p.w)&&(p.w===s||p.w===[...s].reverse().join('')));
    if(p){found.add(p.w);p.cells.forEach(i=>cells[i].classList.add('f'));tone(660+found.size*80,.3);speak(p.w);list();if(found.size>=ws.length){clearInterval(iv);const sec=Math.round((Date.now()-t0)/1000);setTimeout(()=>gEnd(b,'swords','Đã vẽ xong chòm sao!',`${sec} giây · ${hints} gợi ý`,Math.max(15,45-Math.floor(sec/10)-hints*4),'Bản đồ sao'),700)}}
    else if(sel.length>1)sfx('bad');start=null;sel=[];paint()});
  $('#swH',b).onclick=()=>{const p=G.placed.find(p=>!found.has(p.w));if(!p)return;hints++;const c=cells[p.cells[0]];c.classList.remove('hint');void c.offsetWidth;c.classList.add('hint')};
  iv=setInterval(()=>{const e=$('#swT',b);if(e)e.textContent=Math.round((Date.now()-t0)/1000)+'s'},1000);list();return()=>clearInterval(iv);
}};
IC.music=IC.music||'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z';

/* ---------- world game lists ---------- */
const NEWG=[
 {v:'fgarden',ic:'leaf',t:'Word Garden',vn:'Khu vườn chữ',d:'Gõ đúng từ để tưới cây lớn lên và nở hoa. Sai là cỏ dại mọc.',nw:1},
 {v:'ftrail',ic:'map',t:'Fox Trail',vn:'Dấu chân trong rừng',d:'Dẫn cáo con qua bàn cờ rừng, mỗi bước chọn ô có từ đúng nghĩa.',nw:1},
 {v:'fflies',ic:'sparkle',t:'Firefly Spelling',vn:'Đom đóm xếp chữ',d:'Chạm vào đom đóm theo thứ tự chữ cái để ghép từ.',nw:1},
 {v:'fowl',ic:'bulb',t:"Owl's Riddles",vn:'Câu đố của cú mèo',d:'Cú mèo đọc định nghĩa tiếng Anh, bạn đoán đó là từ gì.',nw:1},
 {v:'astairs',ic:'sun',t:'Stairway',vn:'Bậc thang lên trời',d:'Trả lời nhanh để leo từng bậc mây tới cổng thiên đường.',nw:1},
 {v:'achoir',ic:'music',t:'Angel Choir',vn:'Dàn hợp xướng',d:'Trò chơi nhịp điệu: bắt đúng nốt nhạc mang từ cần tìm.',nw:1},
 {v:'ascale',ic:'scale',t:'Scales of Virtue',vn:'Cán cân thiện ác',d:'Đặt mỗi từ lên đĩa Thiện hoặc Ác theo nghĩa của nó.',nw:1},
 {v:'aletter',ic:'pen',t:'Heaven Letter',vn:'Thư gửi thiên đường',d:'Điền từ còn thiếu vào lá thư gửi thiên thần hộ mệnh.',nw:1},
 {v:'hbridge',ic:'flame',t:'Lava Bridge',vn:'Cầu qua dung nham',d:'Mỗi chữ cái gõ đúng là một phiến đá. Dung nham đang dâng.',nw:1,cls:'horror'},
 {v:'hchain',ic:'repeat',t:'Memory Chains',vn:'Xiềng xích ký ức',d:'Nhớ chuỗi từ quỷ đọc, rồi chọn nghĩa theo đúng thứ tự.',nw:1},
 {v:'hforge',ic:'hammer',t:'Word Forge',vn:'Lò rèn từ',d:'Ghép tiền tố, hậu tố để rèn ra từ mới đúng nghĩa.',nw:1},
 {v:'hrun',ic:'zap',t:'Hell Runner',vn:'Thoát khỏi địa ngục',d:'Chạy và chuyển làn qua cổng lửa mang từ đúng.',nw:1,cls:'horror'},
 {v:'sdefense',ic:'target',t:'Station Defense',vn:'Phòng thủ trạm',d:'Bắn hạ đúng thiên thạch mang từ cần tìm trước khi nó rơi xuống.',nw:1},
 {v:'sdecode',ic:'keyboard',t:'Signal Decoder',vn:'Giải mã tín hiệu',d:'Dùng bảng mã dịch chuyển và mã gương để đọc tín hiệu ngoài hành tinh.',nw:1},
 {v:'sgravity',ic:'planet',t:'Word Gravity',vn:'Trọng lực từ loại',d:'Đẩy từ về hành tinh danh từ, động từ hay tính từ.',nw:1},
 {v:'swords',ic:'grid',t:'Star Map',vn:'Bản đồ sao',d:'Tìm 6 từ ẩn trong bản đồ sao theo nghĩa tiếng Việt.',nw:1}
];
const ALLG={};GAMES.forEach(g=>ALLG[g.v]=g);Object.keys(ORIG_G).forEach(v=>{if(!ALLG[v]){}});NEWG.forEach(g=>ALLG[g.v]=g);
['corridor','haunted','ouija','call','ghost','hangman','memory','scramble','rush','smash','order','truth'].forEach(v=>{if(!ALLG[v]){const o=ORIG_G[v];if(o)ALLG[v]={v,...o}}});
const WG={halloween:['corridor','haunted','ouija','call','ghost','hangman','memory','scramble','rush','smash','order','truth','boss'],forest:['fgarden','ftrail','fflies','fowl','boss'],angel:['astairs','achoir','ascale','aletter','boss'],hell:['hbridge','hchain','hforge','hrun','boss'],space:['sdefense','sdecode','sgravity','swords','boss']};
Object.entries(WG).forEach(([w,l])=>l.forEach(v=>{if(v!=='boss'&&VIEWS[v])VIEWS[v].world=w}));
Object.values(TCFG).forEach(c=>{if(c.skins)c.skins={boss:c.skins.boss}});
['ghost','hangman','memory','scramble','rush','smash'].forEach(v=>{if(ORIG_V[v]){VIEWS[v].title=ORIG_V[v].title;VIEWS[v].sub=ORIG_V[v].sub}});
const _ap=applyTpl;applyTpl=function(id){const k=WG[id]?id:'halloween';GAMES.length=0;GAMES.push(...WG[k].map(v=>ALLG[v]).filter(Boolean));_ap(k)};
let ADMW=null,LOCKV=null;
const gameCard=g=>`<button class="stone ${g.cls||''}" data-open="${g.v}"><div class="seal">${icon(IC[g.ic]?g.ic:'sparkle')}</div><h3>${g.t}</h3><div class="vn">${g.vn}</div><p>${g.d}</p><div class="meta">${g.nw?`<span class="tag new">${g.cls?'Mới · kịch tính':'Mới'}</span>`:''}<span class="tag xp">XP theo điểm</span><span class="tag ok" data-done="${g.v}" hidden>Đã chơi</span></div></button>`;
const _rs=renderSections;
renderSections=function(){_rs();let tb=$('#gwTabs');if(!tb){$('#games').insertAdjacentHTML('beforebegin','<div class="gw-tabs" id="gwTabs"></div>');tb=$('#gwTabs')}
  const gp=$('#games').closest('.sec').querySelector('.sec-h p');
  if(!isAdmin()){tb.hidden=true;ADMW=null;if(gp)gp.textContent=`${GAMES.length} trò chơi riêng của thế giới ${TPLS.find(t=>t.id===APPLIED).n}. Đổi thế giới để mở bộ trò chơi khác.`;return}
  const view=ADMW||APPLIED;tb.hidden=false;tb.innerHTML=`<span class="tag ai">${icon('shield')} Admin xem game của:</span>`+TPLS.map(T=>`<button class="btn sm ${view===T.id?'primary':''}" data-admw="${T.id}">${T.n}</button>`).join('');
  if(view!==APPLIED)$('#games').innerHTML=WG[view].map(v=>ALLG[v]).filter(Boolean).map(gameCard).join('');
  if(gp)gp.textContent=`Đang xem ${WG[view].length} trò chơi của thế giới ${TPLS.find(t=>t.id===view).n}. Admin chơi được game của mọi thế giới.`;$$('[data-done]').forEach(e=>e.hidden=!S.done[e.dataset.done])};
document.addEventListener('click',e=>{const x=e.target.closest('[data-admw]');if(x&&isAdmin()){ADMW=x.dataset.admw===APPLIED?null:x.dataset.admw;renderSections()}});
VIEWS.worldlock={title:'Trò chơi của thế giới khác',sub:'Đổi thế giới để chơi',ic:'globe',render(b){const v=LOCKV,w=Object.keys(WG).find(k=>WG[k].includes(v)),T=TPLS.find(t=>t.id===w)||TPLS[0],g=ALLG[v];
  b.innerHTML=`<div class="result"><h3 style="font-family:var(--display);font-weight:800">${g?g.vn:'Trò chơi'}</h3><p class="score">Trò này thuộc thế giới ${T.n}</p><p class="muted">Mỗi thế giới có bộ trò chơi riêng. ${tplOpen(T.id)?'Bạn đã mở thế giới này, hãy chuyển sang để chơi.':`Thế giới này mở ở cấp ${T.lv} hoặc đổi ${T.price} kẹo.`}</p><div class="row center" style="margin-top:16px"><button class="btn primary" data-open="themes">${icon('globe')}Mở mục Thế giới</button><button class="btn" data-close>Về trang chính</button></div></div>`}};
const _open=open;
open=function(id){const V=VIEWS[id];if(V&&V.world&&V.world!==APPLIED&&!isAdmin()){LOCKV=id;return _open('worldlock')}return _open(id)};

/* ---------- admin: full access & gifting ---------- */
document.addEventListener('click',e=>{const x=e.target.closest('[data-gift],[data-gxp]');if(!x||!isAdmin())return;const u=x.dataset.gift||x.dataset.gxp,isXp=!!x.dataset.gxp;
  const st=u===CUR.u?S:(()=>{try{return JSON.parse(localStorage.getItem(ukey(u))||'null')||{}}catch(err){return{}}})();
  if(isXp){st.xp=(st.xp||0)+250;const k=dayKey();st.history=st.history||{};st.history[k]=(st.history[k]||0)+250}else{st.candy=(st.candy||0)+100;st.candyTotal=(st.candyTotal||0)+100}
  if(u===CUR.u){save();renderHome();checkAch();checkTplUnlock()}else{try{localStorage.setItem(ukey(u),JSON.stringify(st))}catch(err){}}
  alog(`Tặng ${isXp?'250 XP':'100 kẹo'} cho @${u}`);toast(`Đã tặng ${isXp?'250 XP':'100 kẹo'}`,'@'+u)});

/* ---------- boot ---------- */
APPLIED=null;if(CUR)renderHome();else applyTpl('halloween');
