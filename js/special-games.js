/* ===================== Hollow Lingo v8: special games ===================== */
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+t*dx),py-(ay+t*dy))}
const winFlag=v=>{S.flags['win_'+v]=1;save()};

/* ---------- FOREST: Night Maze ---------- */
VIEWS.fmaze={title:'Mê cung rừng đêm',sub:'Nhặt chữ cái theo thứ tự trong mê cung tối và tránh con sói',ic:'map',world:'forest',render(b){
  const pool=WB('forest');let lvl=0,hearts=3,score=0,run=false,ar=null,M=null,dirHeld=null,inv=0,tt=0,howl=0;
  b.innerHTML=`<div class="hud">${hs('fmL','Màn','1/3')}${hs('fmH','Mạng','♥♥♥',1)}${hs('fmS','Điểm','0')}</div><div class="clue"><small id="fmK">Ghép từ có nghĩa</small><b id="fmQ">…</b></div><div class="cv-arena big-arena" id="fmA"></div><div class="slots" id="fmSl"></div>
   <div class="dpad" id="fmP"><button data-d="0,-1" aria-label="Lên">▲</button><button data-d="-1,0" aria-label="Trái">◀</button><button data-d="1,0" aria-label="Phải">▶</button><button data-d="0,1" aria-label="Xuống">▼</button></div><p class="kbd" style="text-align:center;margin-top:6px">Phím mũi tên hoặc W A S D để di chuyển</p>`;
  const A=$('#fmA',b);
  function gen(cw,ch){const W=cw*2+1,H=ch*2+1,g=new Uint8Array(W*H).fill(1),st=[[0,0]],seen=new Set(['0,0']);g[W+1]=0;
    while(st.length){const[x,y]=st[st.length-1],nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy,dx,dy]).filter(([a,c])=>a>=0&&c>=0&&a<cw&&c<ch&&!seen.has(a+','+c));
      if(!nb.length){st.pop();continue}const[a,c,dx,dy]=nb[Math.random()*nb.length|0];seen.add(a+','+c);g[(2*y+1+dy)*W+2*x+1+dx]=0;g[(2*c+1)*W+2*a+1]=0;st.push([a,c])}
    for(let k=0;k<cw*ch*.14;k++){const x=1+Math.random()*(W-2)|0,y=1+Math.random()*(H-2)|0;if(g[y*W+x]&&((!g[y*W+x-1]&&!g[y*W+x+1])||(!g[(y-1)*W+x]&&!g[(y+1)*W+x])))g[y*W+x]=0}return{g,W,H}}
  function bfs(sx,sy){const{g,W,H}=M,d=new Int16Array(W*H).fill(-1),q=[sy*W+sx];d[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i],x=c%W,y=c/W|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+dy)*W+x+dx;if(!g[n]&&d[n]<0){d[n]=d[c]+1;q.push(n)}}}return d}
  function level(){const[cw,ch]=[[7,5],[9,6],[11,7]][lvl],mz=gen(cw,ch);M={...mz,px:1,py:1,fx:1,fy:1,mv:0,seen:new Uint8Array(mz.W*mz.H),letters:[],exit:null,idx:0,wolf:null,wt:0};
    const w=pick(pool.filter(x=>x.w.length<=4+lvl*2&&x.w.length>=3),1)[0];M.w=w;const d=bfs(1,1),floor=[];for(let i=0;i<d.length;i++)if(d[i]>3)floor.push(i);
    const spots=shuffle(floor),ex='abcdefghijklmnopqrstuvwxyz'.split('').filter(c=>!w.w.includes(c));[...w.w,...pick(ex,2+lvl)].forEach((ch,k)=>{const c=spots[k];M.letters.push({ch,x:c%M.W,y:c/M.W|0,ph:Math.random()*6})});
    const far=floor.sort((a,c)=>d[c]-d[a])[0];M.wolf={x:far%M.W,y:far/M.W|0,fx:far%M.W,fy:far/M.W|0,last:-1,alert:0};
    buildLayer();$('#fmQ',b).textContent=w.vi;$('#fmK',b).textContent='Ghép từ có nghĩa';$('#fmL',b).textContent=`${lvl+1}/3`;slots();HX.growl();setTimeout(()=>tone(220,1.2,'sine',.08),200)}
  const slots=()=>{$('#fmSl',b).innerHTML=M.w.w.split('').map((c,i)=>`<span class="slot">${i<M.idx?c:''}</span>`).join('')};
  let layer=null,cs=1,ox=0,oy=0;
  function buildLayer(){const W=ar.W,H=ar.H;cs=Math.min(W/M.W,H/M.H);ox=(W-cs*M.W)/2;oy=(H-cs*M.H)/2;const L=mkL(W,H),g=L.g,R=rng32(lvl*7+3);g.fillStyle='#06100b';g.fillRect(0,0,W,H);
    for(let y=0;y<M.H;y++)for(let x=0;x<M.W;x++){const X=ox+x*cs,Y=oy+y*cs;if(M.g[y*M.W+x]){disc(g,X+cs/2,Y+cs/2,cs*.62,'#0c2418');disc(g,X+cs*.4,Y+cs*.4,cs*.38,'#14382a');disc(g,X+cs*.36,Y+cs*.34,cs*.14,'rgba(120,200,140,.18)')}
      else{g.fillStyle=(x+y)%2?'#1f3626':'#22392a';g.fillRect(X,Y,cs,cs);for(let k=0;k<3;k++)disc(g,X+R()*cs,Y+R()*cs,cs*.05,'rgba(140,200,110,.25)')}}layer=L.c}
  function step(dx,dy){if(!run||M.mv>0)return;const nx=M.px+dx,ny=M.py+dy;if(M.g[ny*M.W+nx])return;M.fx=M.px;M.fy=M.py;M.px=nx;M.py=ny;M.mv=1;if(Math.random()<.5)tone(110+Math.random()*30,.08,'triangle',.03);arrive()}
  function arrive(){const L=M.letters.find(l=>l.x===M.px&&l.y===M.py);if(L){M.letters=M.letters.filter(l=>l!==L);
      if(L.ch===M.w.w[M.idx]){M.idx++;score+=2;tone(500+M.idx*70,.3);slots();if(M.idx>=M.w.w.length){speak(M.w.w);sfx('xp');const d=bfs(M.px,M.py);let best=0,bi=0;for(let i=0;i<d.length;i++)if(d[i]>best){best=d[i];bi=i}M.exit={x:bi%M.W,y:bi/M.W|0};$('#fmK',b).textContent='Tìm cổng ánh sáng để thoát';$('#fmQ',b).textContent=M.w.w+' · '+M.w.vi;M.wolf.alert=1}}
      else{hurt(`Chữ "${L.ch.toUpperCase()}" không đúng thứ tự`);const d=bfs(M.px,M.py),fl=[];for(let i=0;i<d.length;i++)if(d[i]>4)fl.push(i);const c=pick(fl,1)[0];if(c!=null)M.letters.push({ch:L.ch,x:c%M.W,y:c/M.W|0,ph:0})}}
    if(M.exit&&M.exit.x===M.px&&M.exit.y===M.py){score+=10;lvl++;sfx('xp');candyBurst();if(lvl>=3){run=false;winFlag('fmaze');setTimeout(()=>gEnd(b,'fmaze','Bạn đã thoát khỏi rừng đêm!',`${score} điểm · còn ${hearts} mạng`,40+score+hearts*8,'Mê cung rừng đêm'),600)}else setTimeout(level,400)}
    $('#fmS',b).textContent=score}
  function hurt(msg){if(inv>0)return;hearts--;inv=1.6;sfx('bad');HX.growl();toast(msg,'mất một mạng');$('#fmH',b).textContent='♥'.repeat(Math.max(0,hearts))||'–';if(hearts<=0){run=false;setTimeout(()=>gEnd(b,'fmaze','Con sói đã bắt được bạn',`Qua ${lvl}/3 màn · ${score} điểm`,score,'Mê cung rừng đêm'),700)}}
  function wolfMove(){const W=M.wolf,d=bfs(M.px,M.py),here=W.y*M.W+W.x,dist=d[here];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>(W.y+dy)*M.W+W.x+dx).filter(n=>!M.g[n]);
    let n;if(W.alert||dist<=7+lvl){n=nb.sort((a,c)=>d[a]-d[c])[0]}else{const opts=nb.filter(x=>x!==W.last);n=pick(opts.length?opts:nb,1)[0]}
    W.last=here;W.fx=W.x;W.fy=W.y;W.x=n%M.W;W.y=n/M.W|0;W.mt=1;if(dist<=3)HX.thump(.12)}
  ar=cvArena(A,(g,W,H,dt,t)=>{tt=t;if(!M){g.fillStyle='#06100b';g.fillRect(0,0,W,H);return}if(!layer||Math.abs(cs-Math.min(W/M.W,H/M.H))>.5)buildLayer();
    if(run){if(inv>0)inv-=dt;if(M.mv>0)M.mv=Math.max(0,M.mv-dt/.13);else if(dirHeld)step(...dirHeld);
      M.wt-=dt;if(M.wt<=0){wolfMove();M.wt=Math.max(.24,.46-lvl*.06-(M.wolf.alert?.08:0))}if(M.wolf.mt>0)M.wolf.mt=Math.max(0,M.wolf.mt-dt/.3);
      if(M.wolf.x===M.px&&M.wolf.y===M.py&&inv<=0){hurt('Con sói đã vồ trúng bạn');if(run){M.px=M.fx=1;M.py=M.fy=1;M.mv=0}}}
    const k=1-M.mv,px=ox+(lerp(M.fx,M.px,k)+.5)*cs,py=oy+(lerp(M.fy,M.py,k)+.5)*cs;
    for(let y=Math.max(0,M.py-3);y<=Math.min(M.H-1,M.py+3);y++)for(let x=Math.max(0,M.px-3);x<=Math.min(M.W-1,M.px+3);x++)M.seen[y*M.W+x]=1;
    g.drawImage(layer,0,0,W,H);
    for(const l of M.letters){const X=ox+(l.x+.5)*cs,Y=oy+(l.y+.5)*cs+Math.sin(t*2+l.ph)*cs*.06;glowAt(g,X,Y,cs*.7,'rgba(180,255,150,.5)');disc(g,X,Y,cs*.3,'#d8f5b0');g.fillStyle='#173a1e';g.font=`800 ${cs*.4}px "Bricolage Grotesque",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(l.ch.toUpperCase(),X,Y+1)}
    if(M.exit){const X=ox+(M.exit.x+.5)*cs,Y=oy+(M.exit.y+.5)*cs;glowAt(g,X,Y,cs*1.6,`rgba(255,240,180,${.5+.2*Math.sin(t*3)})`);g.strokeStyle='#fff6d0';g.lineWidth=cs*.08;g.beginPath();g.ellipse(X,Y,cs*.32,cs*.42,0,0,7);g.stroke()}
    const wk=1-(M.wolf.mt||0),wx=ox+(lerp(M.wolf.fx,M.wolf.x,wk)+.5)*cs,wy=oy+(lerp(M.wolf.fy,M.wolf.y,wk)+.5)*cs;
    g.fillStyle='#2b2f36';g.beginPath();g.ellipse(wx,wy+cs*.05,cs*.36,cs*.26,0,0,7);g.fill();g.beginPath();g.moveTo(wx-cs*.24,wy-cs*.1);g.lineTo(wx-cs*.16,wy-cs*.42);g.lineTo(wx-cs*.04,wy-cs*.16);g.moveTo(wx+cs*.24,wy-cs*.1);g.lineTo(wx+cs*.16,wy-cs*.42);g.lineTo(wx+cs*.04,wy-cs*.16);g.fill();
    g.save();g.translate(px,py);if(inv>0&&Math.sin(t*30)>0)g.globalAlpha=.4;g.fillStyle='#f0a35e';g.beginPath();g.moveTo(-cs*.3,-cs*.3);g.lineTo(-cs*.1,-cs*.05);g.lineTo(cs*.1,-cs*.05);g.lineTo(cs*.3,-cs*.3);g.lineTo(cs*.26,cs*.14);g.quadraticCurveTo(0,cs*.42,-cs*.26,cs*.14);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-cs*.12,cs*.14);g.quadraticCurveTo(0,cs*.3,cs*.12,cs*.14);g.lineTo(0,cs*.34);g.fill();disc(g,-cs*.1,cs*.04,cs*.04,'#1a1208');disc(g,cs*.1,cs*.04,cs*.04,'#1a1208');g.restore();
    const R=cs*3.4,dg=g.createRadialGradient(px,py,R*.15,px,py,R);dg.addColorStop(0,'rgba(3,8,5,0)');dg.addColorStop(.6,'rgba(3,8,5,.45)');dg.addColorStop(1,'rgba(3,8,5,.86)');g.fillStyle=dg;g.fillRect(0,0,W,H);
    const lg=g.createRadialGradient(px,py,0,px,py,R*.8);lg.addColorStop(0,'rgba(255,214,120,.16)');lg.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=lg;g.fillRect(0,0,W,H);
    g.fillStyle='#000';for(let y=0;y<M.H;y++)for(let x=0;x<M.W;x++)if(!M.seen[y*M.W+x])g.fillRect(ox+x*cs-.5,oy+y*cs-.5,cs+1,cs+1);
    for(const l of M.letters){const X=ox+(l.x+.5)*cs,Y=oy+(l.y+.5)*cs;glowAt(g,X,Y,cs*.8,`rgba(180,255,150,${.12+.08*Math.sin(t*2+l.ph)})`)}
    if(M.exit)glowAt(g,ox+(M.exit.x+.5)*cs,oy+(M.exit.y+.5)*cs,cs*2.4,'rgba(255,240,180,.22)');
    const ea=.6+.4*Math.sin(t*3);[[-.12,-.06],[.12,-.06]].forEach(([dx,dy])=>{glowAt(g,wx+dx*cs,wy+dy*cs,cs*.3,`rgba(255,40,30,${.5*ea})`);disc(g,wx+dx*cs,wy+dy*cs,cs*.05,`rgba(255,80,60,${ea})`)});
    const wd=Math.hypot(wx-px,wy-py)/cs;if(run&&wd<3){g.fillStyle=`rgba(140,0,0,${(3-wd)/3*.25})`;g.fillRect(0,0,W,H)}
    if(oy>2){g.fillStyle='#000';g.fillRect(0,0,W,oy);g.fillRect(0,H-oy,W,oy)}if(ox>2){g.fillStyle='#000';g.fillRect(0,0,ox,H);g.fillRect(W-ox,0,ox,H)}});
  const KM={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
  const kd=e=>{if(!$('#fmA',b))return;const d=KM[e.key]||KM[e.key.toLowerCase()];if(d){e.preventDefault();dirHeld=d;step(...d)}},ku=e=>{const d=KM[e.key]||KM[e.key.toLowerCase()];if(d&&dirHeld&&dirHeld[0]===d[0]&&dirHeld[1]===d[1])dirHeld=null};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  $('#fmP',b).addEventListener('pointerdown',e=>{const x=e.target.closest('[data-d]');if(!x)return;e.preventDefault();dirHeld=x.dataset.d.split(',').map(Number);step(...dirHeld)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>$('#fmP',b).addEventListener(ev,()=>dirHeld=null));
  let sw=null;ar.C.addEventListener('pointerdown',e=>{sw=[e.clientX,e.clientY]});ar.C.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw[0],dy=e.clientY-sw[1];sw=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;Math.abs(dx)>Math.abs(dy)?step(Math.sign(dx),0):step(0,Math.sign(dy))});
  introOver(A,'Mê cung rừng đêm','Bạn là cáo con cầm đèn lồng giữa khu rừng tối. Hãy nhặt các viên đá chữ theo đúng thứ tự để ghép từ tiếng Anh, sau đó tìm cổng ánh sáng để thoát. Một con sói mắt đỏ đang lảng vảng. Nó sẽ đuổi theo khi bạn ở gần. Vượt qua 3 màn để chiến thắng.','Thắp đèn lồng',()=>{run=true;level()});
  return()=>{run=false;ar.stop();document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku)};
}};

/* ---------- ANGEL: Wings of Heaven ---------- */
VIEWS.aflight={title:'Đôi cánh thiên sứ',sub:'Vỗ cánh bay qua đúng cổng mây mang từ cần tìm',ic:'sun',world:'angel',render(b){
  const pool=WB('angel'),GOAL=20;let y=0,vy=0,gates=[],fe=[],sparks=[],halos=3,score=0,passed=0,combo=0,run=false,inv=0,speed=0,ar=null,flash=0,feathers=0,started=false;
  b.innerHTML=`<div class="hud">${hs('afG','Cổng',`0/${GOAL}`)}${hs('afH','Hào quang','◯◯◯',1)}${hs('afF','Lông vũ','0')}${hs('afC','Chuỗi','0')}</div><div class="clue"><small>Bay qua cổng có từ nghĩa là</small><b id="afQ">…</b></div><div class="cv-arena big-arena" id="afA"></div><p class="kbd" style="text-align:center">Chạm màn hình, bấm Space hoặc ↑ để vỗ cánh</p>`;
  const A=$('#afA',b),R=rng32(77),cl=[0,1,2].map(l=>[...Array(7)].map(()=>[R(),R(),.5+R()*.6]));
  const nextTarget=()=>{const g=gates.find(g=>!g.passed);$('#afQ',b).textContent=g?g.w.vi:'…'};
  function spawn(){const H=ar.H,w=pick(pool,1)[0],d=pick(pool.filter(x=>x!==w),1)[0],ci=Math.random()<.5?0:1,gh=Math.max(90,H*.24-passed*1.5),c0=H*(.22+Math.random()*.1),c1=H*(.66+Math.random()*.1);gates.push({x:ar.W+80,c:[c0,c1],gh,words:ci?[d,w]:[w,d],ci,w,passed:false});
    if(Math.random()<.8)fe.push({x:ar.W+80+ar.W*.28,y:H*(.2+Math.random()*.6),got:false});nextTarget()}
  function lose(msg){if(inv>0)return;halos--;inv=1.3;flash=.4;combo=0;sfx('bad');HX.crack();if(msg)toast(msg,'');$('#afH',b).textContent='◯'.repeat(Math.max(0,halos))||'–';$('#afC',b).textContent=0;if(halos<=0){run=false;setTimeout(()=>gEnd(b,'aflight','Đôi cánh đã mỏi',`Qua ${passed}/${GOAL} cổng · ${feathers} lông vũ`,score*2+feathers,'Đôi cánh thiên sứ'),800)}}
  const flap=()=>{if(!run)return;vy=-ar.H*.56;tone(880+Math.random()*80,.12,'sine',.05);for(let i=0;i<4;i++)sparks.push({x:ar.W*.25-10,y,vx:-60-Math.random()*60,vy:(Math.random()-.5)*60,l:.6})};
  ar=cvArena(A,(g,W,H,dt,t)=>{const px=W*.25;if(!started){y=H*.45}
    const sg=g.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#2a2658');sg.addColorStop(.55,'#8c6fa8');sg.addColorStop(1,'#f4c99a');g.fillStyle=sg;g.fillRect(0,0,W,H);glowAt(g,W*.8,H*.6,H*.7,'rgba(255,236,200,.45)');disc(g,W*.8,H*.6,H*.07,'#fff3dc');
    cl.forEach((lay,l)=>lay.forEach(c=>{const x=((c[0]*W*1.4-t*(12+l*22)*(run?1:.4))%(W*1.4)+W*1.4)%(W*1.4)-W*.2;cloud(g,x,H*(.25+c[1]*.6+l*.08),c[2]*H/900*(1+l*.5),`rgba(255,${235-l*10},${240-l*5},${.25+l*.2})`)}));
    if(run){vy+=H*1.65*dt;y+=vy*dt;speed=W*(.3+passed*.008);if(inv>0)inv-=dt;
      if(y<12){y=12;vy=0}if(y>H-14){y=H-30;vy=-H*.5;lose('Bạn chạm biển mây')}}
    for(const gt of gates){if(run)gt.x-=speed*dt;const cw=56,top0=gt.c[0]-gt.gh/2,bot0=gt.c[0]+gt.gh/2,top1=gt.c[1]-gt.gh/2,bot1=gt.c[1]+gt.gh/2;
      [[0,top0],[bot0,top1],[bot1,H]].forEach(([a,c])=>{for(let yy=a;yy<c;yy+=34)cloud(g,gt.x,yy+14,.36,'rgba(255,248,252,.95)')});
      gt.c.forEach((cy,k)=>{const ok=gt.passed&&k===gt.ci;g.strokeStyle=ok?'#9fe07a':'rgba(255,224,138,.95)';g.lineWidth=5;glowAt(g,gt.x,cy,gt.gh*.6,'rgba(255,224,138,.22)');g.beginPath();g.ellipse(gt.x,cy,cw*.55,gt.gh/2-4,0,0,7);g.stroke();
        g.font='800 16px "Bricolage Grotesque",sans-serif';const tw=g.measureText(gt.words[k].w).width;g.fillStyle='rgba(42,38,88,.82)';g.fillRect(gt.x-tw/2-8,cy-13,tw+16,26);g.fillStyle='#fff0c2';g.textAlign='center';g.textBaseline='middle';g.fillText(gt.words[k].w,gt.x,cy)});
      if(run&&!gt.passed&&Math.abs(gt.x-px)<cw*.5){const inG=k=>y>gt.c[k]-gt.gh/2+6&&y<gt.c[k]+gt.gh/2-6;if(!inG(0)&&!inG(1)){lose('Va vào tường mây');vy=-H*.3}}
      if(run&&!gt.passed&&gt.x<px){gt.passed=true;const k=Math.abs(y-gt.c[0])<Math.abs(y-gt.c[1])?0:1;
        if(k===gt.ci&&y>gt.c[k]-gt.gh/2&&y<gt.c[k]+gt.gh/2){passed++;combo++;score+=1+Math.floor(combo/3);tone(660+combo*30,.25);for(let i=0;i<14;i++){const an=i/14*Math.PI*2;sparks.push({x:px,y,vx:Math.cos(an)*140,vy:Math.sin(an)*140,l:.7})}speak(gt.w.w)}
        else{lose(`Sai cổng: ${gt.w.w} = ${gt.w.vi}`)}
        $('#afG',b).textContent=`${passed}/${GOAL}`;$('#afC',b).textContent=combo;nextTarget();
        if(passed>=GOAL&&run){run=false;winFlag('aflight');candyBurst();setTimeout(()=>gEnd(b,'aflight','Bạn đã bay tới thiên đường!',`${GOAL} cổng · ${feathers} lông vũ · còn ${halos} hào quang`,45+feathers*2+halos*6,'Đôi cánh thiên sứ'),800)}}}
    gates=gates.filter(gt=>gt.x>-80);if(run&&(!gates.length||gates[gates.length-1].x<W*.42))spawn();
    for(const f of fe){if(run)f.x-=speed*dt;if(f.got)continue;g.save();g.translate(f.x,f.y+Math.sin(t*3+f.x)*6);g.rotate(Math.sin(t*2)*.4);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(8,-3,1,12);g.quadraticCurveTo(-7,-2,0,-12);g.fill();g.restore();glowAt(g,f.x,f.y,22,'rgba(255,255,255,.3)');
      if(run&&Math.hypot(f.x-px,f.y-y)<26){f.got=true;feathers++;tone(1320,.12,'sine',.06);$('#afF',b).textContent=feathers}}
    fe=fe.filter(f=>f.x>-40&&!f.got);
    sparks=sparks.filter(s=>{s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;disc(g,s.x,s.y,2.2,`rgba(255,240,190,${Math.max(0,s.l)})`);return s.l>0});
    if(run&&Math.random()<.5)sparks.push({x:px-14,y:y+6,vx:-80,vy:20,l:.4});
    g.save();g.translate(px,y);g.rotate(Math.max(-.5,Math.min(.8,vy/(H*1.2))));if(inv>0&&Math.sin(t*28)>0)g.globalAlpha=.4;const wa=Math.sin(t*(run?18:6))*.6;
    [-1,1].forEach(s=>{g.save();g.scale(s,1);g.rotate(-wa*.6-.2);g.fillStyle='#fff';g.beginPath();g.moveTo(2,-4);g.bezierCurveTo(14,-26,34,-22,38,-8);g.bezierCurveTo(28,-10,26,0,18,2);g.bezierCurveTo(12,4,6,2,2,2);g.fill();g.restore()});
    g.fillStyle='#fff6dc';g.beginPath();g.ellipse(0,4,11,15,0,0,7);g.fill();disc(g,0,-14,9,'#fbe9d0');disc(g,-3,-15,1.4,'#2a2458');disc(g,3,-15,1.4,'#2a2458');g.strokeStyle='#ffd36e';g.lineWidth=2.5;g.beginPath();g.ellipse(0,-27,9,3,0,0,7);g.stroke();g.restore();
    glowAt(g,px,y-27,22,'rgba(255,224,138,.35)');
    if(flash>0){flash-=dt;g.fillStyle=`rgba(255,255,255,${flash})`;g.fillRect(0,0,W,H)}});
  ar.C.addEventListener('pointerdown',e=>{e.preventDefault();flap()});
  const kh=e=>{if(!$('#afA',b))return;if(e.code==='Space'||e.key==='ArrowUp'||e.key==='w'){e.preventDefault();flap()}};document.addEventListener('keydown',kh);
  introOver(A,'Đôi cánh thiên sứ','Chạm để vỗ cánh. Mỗi bức tường mây có hai cổng, mỗi cổng mang một từ tiếng Anh. Bay qua cổng có từ đúng nghĩa ở trên. Chạm tường mây, chạm biển mây hoặc qua nhầm cổng đều mất một vầng hào quang. Qua 20 cổng để tới thiên đường.','Cất cánh',()=>{started=true;run=true;y=ar.H*.45;vy=-ar.H*.3;spawn()});
  return()=>{run=false;ar.stop();document.removeEventListener('keydown',kh)};
}};

/* ---------- HELL: Soul Slash ---------- */
VIEWS.hslash={title:'Chém linh hồn',sub:'Vuốt để chém đầu lâu lửa mang đúng từ, tránh linh hồn vô tội',ic:'flame',world:'hell',render(b){
  const pool=WB('hell');let souls=[],halves=[],parts=[],trail=[],target=null,lives=3,score=0,combo=0,wave=0,run=false,end=0,waveT=0,ar=null,flash=0,slashing=false,last=null,best=0;
  b.innerHTML=`<div class="hud">${hs('hsS','Điểm','0')}${hs('hsC','Chuỗi','0')}${hs('hsL','Mạng','♥♥♥',1)}${hs('hsT','Thời gian','70s')}</div><div class="clue"><small>Chém đầu lâu mang từ nghĩa là</small><b id="hsQ">…</b></div><div class="cv-arena big-arena" id="hsA" style="cursor:crosshair"></div><p class="kbd" style="text-align:center">Giữ chuột hoặc ngón tay rồi vuốt qua đầu lâu. Đầu lâu đen mắt đỏ là bom quỷ, đừng chém.</p>`;
  const A=$('#hsA',b),R=rng32(13),emb=[...Array(50)].map(()=>[R(),R(),R()*6,.4+R()]);
  const setT=()=>{const c=souls.filter(s=>!s.bomb&&!s.cut&&s.vy<ar.H*.3);target=c.length?pick(c,1)[0].w:null;$('#hsQ',b).textContent=target?target.vi:'…'};
  function spawnWave(){wave++;const W=ar.W,H=ar.H,n=Math.min(5,2+Math.floor(wave/3)),w=pick(pool,1)[0],ds=pick(pool.filter(x=>x!==w),n-1),list=shuffle([w,...ds]);
    list.forEach((x,i)=>{const sx=W*(.15+.7*Math.random());souls.push({x:sx,y:H+40,vx:(W/2-sx)*(.25+Math.random()*.4),vy:-H*(1.18+Math.random()*.22),r:Math.max(28,W*.035),w:x,rot:0,cut:false,bomb:false,d:i*.22})});
    if(wave>2&&Math.random()<.45){const sx=W*(.2+.6*Math.random());souls.push({x:sx,y:H+40,vx:(W/2-sx)*.3,vy:-H*1.2,r:28,bomb:true,rot:0,cut:false,d:.3})}
    target=w;$('#hsQ',b).textContent=w.vi}
  function die(msg){lives--;combo=0;flash=.5;HX.growl();toast(msg,'');$('#hsL',b).textContent='♥'.repeat(Math.max(0,lives))||'–';$('#hsC',b).textContent=0;if(lives<=0)stop()}
  function stop(){if(!run)return;run=false;if(score>=40)winFlag('hslash');setTimeout(()=>gEnd(b,'hslash',score>=40?'Địa ngục khiếp sợ bạn!':'Lửa đã tắt',`${score} điểm · chuỗi dài nhất ${best}`,Math.min(70,score),'Chém linh hồn'),700)}
  function cut(s,ax,ay,bx,by){s.cut=true;const an=Math.atan2(by-ay,bx-ax);[-1,1].forEach(k=>halves.push({x:s.x,y:s.y,vx:s.vx+Math.cos(an+k*Math.PI/2)*120,vy:s.vy*.3-80,rot:0,vr:k*4,r:s.r,k,an,bomb:s.bomb,l:1.2}));
    for(let i=0;i<18;i++){const a=Math.random()*7;parts.push({x:s.x,y:s.y,vx:Math.cos(a)*220*Math.random(),vy:Math.sin(a)*220*Math.random(),l:.7,c:s.bomb?'200,200,200':'255,140,40'})}
    HX.whoosh();if(s.bomb){die('Bạn chém trúng bom quỷ');HX.slam();return}
    if(target&&s.w===target){combo++;best=Math.max(best,combo);score+=2+Math.floor(combo/2);tone(300+combo*40,.2,'sawtooth',.06);speak(s.w.w);$('#hsS',b).textContent=score;$('#hsC',b).textContent=combo;setT()}
    else{die(`Linh hồn vô tội: ${s.w.w} = ${s.w.vi}`);setT()}}
  ar=cvArena(A,(g,W,H,dt,t)=>{const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#160404');bg.addColorStop(.7,'#4a0d08');bg.addColorStop(1,'#a3311a');g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(const[x,yy,p,v]of emb){const ey=H-((yy*H+t*50*v)%H);disc(g,x*W+Math.sin(t*v+p)*20,ey,1.6,'rgba(255,160,60,.6)')}
    const lg=g.createLinearGradient(0,H*.88,0,H);lg.addColorStop(0,'#ffb02e');lg.addColorStop(1,'#c62a0a');g.fillStyle=lg;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,H*.9+Math.sin(x*.025+t*2)*6);g.lineTo(W,H);g.fill();glowAt(g,W/2,H,W*.7,'rgba(255,110,30,.3)');
    if(run){const left=Math.max(0,(end-performance.now())/1000);$('#hsT',b).textContent=Math.ceil(left)+'s';if(left<=0)stop();if(!souls.some(s=>!s.cut)){waveT-=dt;if(waveT<=0){spawnWave();waveT=.6}}}
    for(const s of souls){if(s.cut)continue;if(s.d>0){s.d-=dt;continue}s.vy+=H*1.15*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.rot+=dt;
      if(s.y>H+60&&s.vy>0){s.cut=true;if(!s.bomb&&target&&s.w===target&&run){die(`Để lọt: ${s.w.w} = ${s.w.vi}`)}if(!s.bomb)setT();continue}
      if(s.bomb){glowAt(g,s.x,s.y,s.r*1.8,'rgba(120,0,0,.4)');disc(g,s.x,s.y,s.r,'#141414');disc(g,s.x,s.y-2,s.r*.3,`rgba(255,40,30,${.7+.3*Math.sin(t*10)})`);g.strokeStyle='#ffb02e';g.lineWidth=3;g.beginPath();g.moveTo(s.x,s.y-s.r);g.quadraticCurveTo(s.x+10,s.y-s.r-14,s.x+4,s.y-s.r-22);g.stroke();disc(g,s.x+4,s.y-s.r-22,4+Math.random()*3,'#fff2b0');continue}
      for(let k=0;k<5;k++){const fy=s.y-s.r*.6-k*8,fx=s.x+Math.sin(t*12+k+s.x)*5;g.fillStyle=`rgba(255,${120+k*20},40,${.55-k*.09})`;g.beginPath();g.ellipse(fx,fy,s.r*(.8-k*.12),s.r*(.9-k*.1),0,0,7);g.fill()}
      glowAt(g,s.x,s.y,s.r*2,'rgba(255,110,30,.35)');g.fillStyle='#f1e6d6';g.beginPath();g.ellipse(s.x,s.y,s.r*.82,s.r*.9,0,0,7);g.fill();g.fillRect(s.x-s.r*.45,s.y+s.r*.5,s.r*.9,s.r*.35);
      disc(g,s.x-s.r*.32,s.y-s.r*.05,s.r*.22,'#1a0604');disc(g,s.x+s.r*.32,s.y-s.r*.05,s.r*.22,'#1a0604');disc(g,s.x-s.r*.32,s.y-s.r*.05,s.r*.07,'#ff7a2b');disc(g,s.x+s.r*.32,s.y-s.r*.05,s.r*.07,'#ff7a2b');
      g.fillStyle='#1a0604';g.beginPath();g.moveTo(s.x,s.y+s.r*.18);g.lineTo(s.x-s.r*.1,s.y+s.r*.36);g.lineTo(s.x+s.r*.1,s.y+s.r*.36);g.fill();for(let k=-2;k<=2;k++)g.fillRect(s.x+k*s.r*.17-1,s.y+s.r*.55,2,s.r*.3);
      g.font='800 15px "Bricolage Grotesque",sans-serif';const tw=g.measureText(s.w.w).width;g.fillStyle='rgba(20,5,5,.82)';g.fillRect(s.x-tw/2-7,s.y+s.r+6,tw+14,22);g.fillStyle='#ffd2a1';g.textAlign='center';g.textBaseline='middle';g.fillText(s.w.w,s.x,s.y+s.r+17)}
    souls=souls.filter(s=>!s.cut);
    halves=halves.filter(h=>{h.l-=dt;h.vy+=H*1.2*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=h.vr*dt;g.save();g.globalAlpha=Math.max(0,h.l);g.translate(h.x,h.y);g.rotate(h.rot);g.beginPath();g.arc(0,0,h.r*.85,h.an+(h.k<0?0:Math.PI),h.an+(h.k<0?Math.PI:Math.PI*2));g.closePath();g.fillStyle=h.bomb?'#222':'#f1e6d6';g.fill();g.restore();return h.l>0});
    parts=parts.filter(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;disc(g,p.x,p.y,2.5,`rgba(${p.c},${Math.max(0,p.l*1.4)})`);return p.l>0});
    const now=performance.now();trail=trail.filter(p=>now-p.t<160);if(trail.length>1){for(let i=1;i<trail.length;i++){const a=trail[i-1],c=trail[i],k=i/trail.length;g.strokeStyle=`rgba(255,${200+k*55|0},${120+k*120|0},${k})`;g.lineWidth=2+k*9;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y);g.lineTo(c.x,c.y);g.stroke()}}
    if(flash>0){flash-=dt;g.fillStyle=`rgba(200,0,0,${flash*.6})`;g.fillRect(0,0,W,H)}});
  ar.C.addEventListener('pointerdown',e=>{slashing=true;const[x,y]=ar.pos(e);last={x,y};trail=[{x,y,t:performance.now()}];try{ar.C.setPointerCapture(e.pointerId)}catch(err){}});
  ar.C.addEventListener('pointermove',e=>{if(!slashing||!run)return;const[x,y]=ar.pos(e);trail.push({x,y,t:performance.now()});if(last&&Math.hypot(x-last.x,y-last.y)>2){for(const s of souls){if(!s.cut&&s.d<=0&&segDist(s.x,s.y,last.x,last.y,x,y)<s.r)cut(s,last.x,last.y,x,y)}}last={x,y}});
  ['pointerup','pointercancel'].forEach(ev=>ar.C.addEventListener(ev,()=>{slashing=false;last=null}));
  introOver(A,'Chém linh hồn','Đầu lâu lửa bay lên từ sông dung nham, mỗi cái mang một từ tiếng Anh. Vuốt để chém đúng đầu lâu mang từ có nghĩa ở trên. Chém nhầm linh hồn vô tội, chém trúng bom quỷ hoặc để đầu lâu cần tìm rơi xuống đều mất mạng. Đạt 40 điểm trong 70 giây để thắng.','Rút kiếm',()=>{run=true;end=performance.now()+70000;spawnWave()});
  return()=>{run=false;ar.stop()};
}};

/* ---------- SPACE: Galaxy Fighter ---------- */
VIEWS.sshooter={title:'Chiến hạm ngân hà',sub:'Lái phi thuyền, chỉ bắn hạ phi thuyền địch mang từ cần tìm',ic:'target',world:'space',render(b){
  const pool=WB('space'),WAVES=8;let ship={x:0,tx:0},bul=[],eb=[],al=[],boss=null,pw=[],parts=[],target=null,wave=0,shields=3,score=0,run=false,fireT=0,triple=0,inv=0,ar=null,keys={},flash=0,ox=0,between=0;
  b.innerHTML=`<div class="hud">${hs('ssW','Đợt',`0/${WAVES}`)}${hs('ssS','Điểm','0')}${hs('ssH','Khiên','▮▮▮',1)}${hs('ssP','Vũ khí','Đơn')}</div><div class="clue"><small id="ssK">Bắn hạ phi thuyền mang từ nghĩa là</small><b id="ssQ">…</b></div><div class="cv-arena big-arena" id="ssA"></div><p class="kbd" style="text-align:center">Kéo ngang trên màn hình hoặc dùng ← → để lái. Tàu tự bắn.</p>`;
  const A=$('#ssA',b),R=rng32(55),stars=[0,1].map(l=>[...Array(70)].map(()=>[R(),R(),R()*1.3+.3]));
  const setT=()=>{if(boss){const c=boss.cores.filter(c=>c.hp>0);target=c.length?pick(c,1)[0].w:null}else{const a=al.filter(a=>a.alive);target=a.length?pick(a,1)[0].w:null}$('#ssQ',b).textContent=target?target.vi:'…'};
  function nextWave(){wave++;$('#ssW',b).textContent=`${wave}/${WAVES}`;al=[];boss=null;eb=[];
    if(wave===4||wave===8){const ws=pick(pool,3);boss={x:ar.W/2,y:-80,ty:ar.H*.2,hp:3,t:0,fire:2,cores:ws.map((w,i)=>({w,dx:(i-1)*.28,hp:1,ang:0}))};$('#ssK',b).textContent='TÀU MẸ! Bắn lõi năng lượng mang từ nghĩa là';HX.stinger()}
    else{const n=Math.min(7,4+Math.floor(wave/2)),ws=pick(pool,n);al=ws.map((w,i)=>({w,col:i%4,row:Math.floor(i/4),alive:true,ang:0,fl:0,y:-60}));$('#ssK',b).textContent='Bắn hạ phi thuyền mang từ nghĩa là'}setT()}
  const fireEnemy=(x,y,spread)=>{const dx=ship.x-x,dy=ar.H-50-y,d=Math.hypot(dx,dy)||1,sp=ar.H*.42;(spread?[-.25,0,.25]:[0]).forEach(a=>{const c=Math.cos(a),s=Math.sin(a),vx=dx/d*sp,vy=dy/d*sp;eb.push({x,y,vx:vx*c-vy*s,vy:vx*s+vy*c})});tone(180,.12,'square',.04)};
  const boom=(x,y,c,n)=>{for(let i=0;i<(n||22);i++){const a=Math.random()*7,v=Math.random()*240;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.8,c})}};
  function hitShip(){if(inv>0)return;shields--;inv=1.4;flash=.4;HX.slam();boom(ship.x,ar.H-50,'255,120,80',16);$('#ssH',b).textContent='▮'.repeat(Math.max(0,shields))||'–';if(shields<=0){run=false;setTimeout(()=>gEnd(b,'sshooter','Chiến hạm đã bị bắn hạ',`Tới đợt ${wave}/${WAVES} · ${score} điểm`,Math.round(score/2),'Chiến hạm ngân hà'),900)}}
  function kill(x,y,w){score+=10;boom(x,y,'255,211,110',30);tone(880,.18,'square',.05);speak(w.w);if(Math.random()<.3)pw.push({x,y,k:Math.random()<.55?'T':'S'});$('#ssS',b).textContent=score}
  ar=cvArena(A,(g,W,H,dt,t)=>{g.fillStyle='#02031a';g.fillRect(0,0,W,H);glowAt(g,W*.25,H*.3,W*.5,'rgba(160,80,220,.18)');glowAt(g,W*.8,H*.6,W*.4,'rgba(60,160,255,.12)');
    stars.forEach((lay,l)=>lay.forEach(([x,y,s])=>disc(g,x*W,((y*H+t*(30+l*60))%H),s*(l+1)*.6,`rgba(255,255,255,${.4+l*.3})`)));
    if(!ship.x){ship.x=ship.tx=W/2}const sy=H-50;
    if(run){if(keys.l)ship.tx-=W*.9*dt;if(keys.r)ship.tx+=W*.9*dt;ship.tx=Math.max(24,Math.min(W-24,ship.tx));ship.x+=(ship.tx-ship.x)*Math.min(1,dt*12);if(inv>0)inv-=dt;if(triple>0){triple-=dt;if(triple<=0)$('#ssP',b).textContent='Đơn'}
      fireT-=dt;if(fireT<=0){fireT=.22;(triple>0?[-.18,0,.18]:[0]).forEach(a=>bul.push({x:ship.x,y:sy-22,vx:Math.sin(a)*H*1.3,vy:-H*1.3}));tone(1400,.04,'square',.015)}
      if(!al.some(a=>a.alive)&&!boss){between-=dt;if(between<=0){if(wave>=WAVES){run=false;winFlag('sshooter');candyBurst();setTimeout(()=>gEnd(b,'sshooter','Bạn đã bảo vệ dải ngân hà!',`${score} điểm · còn ${shields} khiên`,50+Math.round(score/4)+shields*6,'Chiến hạm ngân hà'),700)}else nextWave();between=1.2}}}
    ox=Math.sin(t*.8)*W*.08;const cw=Math.min(130,W/4.6);
    for(const a of al){if(!a.alive)continue;const ax=W/2+(a.col-1.5)*cw+ox+(a.row%2?cw*.4:0),ty=H*.14+a.row*72+Math.min(60,(wave-1)*6);a.y+=(ty-a.y)*Math.min(1,dt*2);a.x=ax;
      if(run&&Math.random()<dt*(.12+wave*.03))fireEnemy(a.x,a.y+10);
      g.save();g.translate(a.x,a.y);const angry=a.ang>0;g.fillStyle=angry?'#ff6a6a':'#7fd6ff';g.beginPath();g.ellipse(0,0,30,11,0,0,7);g.fill();g.fillStyle=angry?'#ffd0d0':'#d7f3ff';g.beginPath();g.ellipse(0,-6,14,11,0,Math.PI,0);g.fill();
      for(let k=-2;k<=2;k++)disc(g,k*11,3,2.4,(Math.floor(t*6)+k)%2?'#ffd36e':'#fff');if(a.fl>0){a.fl-=dt;g.fillStyle=`rgba(255,80,80,${a.fl*2})`;g.beginPath();g.ellipse(0,0,34,15,0,0,7);g.fill()}g.restore();
      g.font='800 13px "Bricolage Grotesque",sans-serif';const tw=g.measureText(a.w.w).width;g.fillStyle='rgba(10,13,31,.8)';g.fillRect(a.x-tw/2-6,a.y+14,tw+12,19);g.fillStyle='#cfe3ff';g.textAlign='center';g.textBaseline='middle';g.fillText(a.w.w,a.x,a.y+24)}
    if(boss){boss.y+=(boss.ty-boss.y)*Math.min(1,dt*1.5);boss.x=W/2+Math.sin(t*.6)*W*.18;boss.t+=dt;if(run&&boss.t>boss.fire){boss.t=0;boss.fire=Math.max(1,2.2-wave*.1);fireEnemy(boss.x,boss.y+30,true)}
      const bw=Math.min(W*.42,300);glowAt(g,boss.x,boss.y,bw,'rgba(255,90,170,.18)');g.fillStyle='#3a2f6a';g.beginPath();g.ellipse(boss.x,boss.y,bw/2,42,0,0,7);g.fill();g.fillStyle='#6d4bb8';g.beginPath();g.ellipse(boss.x,boss.y-18,bw*.24,34,0,Math.PI,0);g.fill();
      boss.cores.forEach(c=>{const cx=boss.x+c.dx*bw,cy=boss.y+8;c.x=cx;c.y=cy;if(c.hp<=0){disc(g,cx,cy,12,'#222');return}glowAt(g,cx,cy,30,`rgba(255,${c.ang>0?80:200},120,.6)`);disc(g,cx,cy,13,c.ang>0?'#ff6a6a':'#ffd36e');if(c.ang>0)c.ang-=dt;
        g.font='800 13px "Bricolage Grotesque",sans-serif';const tw=g.measureText(c.w.w).width;g.fillStyle='rgba(10,13,31,.85)';g.fillRect(cx-tw/2-6,cy+22,tw+12,19);g.fillStyle='#ffe2f2';g.textAlign='center';g.textBaseline='middle';g.fillText(c.w.w,cx,cy+32)});
      g.fillStyle='rgba(255,255,255,.15)';g.fillRect(W*.3,10,W*.4,6);g.fillStyle='#ff8fd0';g.fillRect(W*.3,10,W*.4*boss.hp/3,6)}
    bul=bul.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;g.strokeStyle='#9fe8ff';g.lineWidth=3;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.02,p.y-p.vy*.02);g.stroke();
      for(const a of al){if(a.alive&&Math.abs(p.x-a.x)<30&&Math.abs(p.y-a.y)<16){if(a.w===target){a.alive=false;kill(a.x,a.y,a.w);setT()}else{a.fl=.35;a.ang++;boom(p.x,p.y,'255,120,120',5);if(a.ang>=3){a.ang=0;fireEnemy(a.x,a.y+10)}}return false}}
      if(boss)for(const c of boss.cores){if(c.hp>0&&c.x!=null&&Math.hypot(p.x-c.x,p.y-c.y)<18){if(c.w===target){c.hp=0;boss.hp--;kill(c.x,c.y,c.w);if(boss.hp<=0){boom(boss.x,boss.y,'255,143,208',80);HX.screech();score+=40;$('#ssS',b).textContent=score;boss=null;target=null;between=1.6}else setT()}else{c.ang=.6;if(Math.random()<.25)fireEnemy(c.x,c.y,true)}return false}}
      return p.y>-20});
    eb=eb.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;glowAt(g,p.x,p.y,10,'rgba(255,90,90,.6)');disc(g,p.x,p.y,4,'#ffb0b0');if(run&&Math.hypot(p.x-ship.x,p.y-sy)<18){hitShip();return false}return p.y<H+20&&p.x>-20&&p.x<W+20});
    pw=pw.filter(p=>{p.y+=H*.25*dt;g.fillStyle=p.k==='T'?'#ffd36e':'#7fd6ff';g.beginPath();g.ellipse(p.x,p.y,13,13,0,0,7);g.fill();g.fillStyle='#0a0d1f';g.font='800 13px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(p.k==='T'?'III':'+',p.x,p.y+1);
      if(Math.hypot(p.x-ship.x,p.y-sy)<26){if(p.k==='T'){triple=7;$('#ssP',b).textContent='Ba tia'}else{shields=Math.min(4,shields+1);$('#ssH',b).textContent='▮'.repeat(shields)}sfx('xp');return false}return p.y<H+20});
    parts=parts.filter(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;disc(g,p.x,p.y,2.4,`rgba(${p.c},${Math.max(0,p.l)})`);return p.l>0});
    g.save();g.translate(ship.x,sy);if(inv>0&&Math.sin(t*30)>0)g.globalAlpha=.35;const fl=8+Math.random()*8;g.fillStyle='rgba(255,170,80,.9)';g.beginPath();g.moveTo(-7,14);g.lineTo(0,14+fl);g.lineTo(7,14);g.fill();
    g.fillStyle='#d9dde8';g.beginPath();g.moveTo(0,-26);g.lineTo(20,14);g.lineTo(6,9);g.lineTo(-6,9);g.lineTo(-20,14);g.closePath();g.fill();g.fillStyle='#e05a6a';g.beginPath();g.moveTo(-20,14);g.lineTo(-28,18);g.lineTo(-12,4);g.fill();g.beginPath();g.moveTo(20,14);g.lineTo(28,18);g.lineTo(12,4);g.fill();
    const cg=g.createLinearGradient(0,-16,0,2);cg.addColorStop(0,'#bff3ff');cg.addColorStop(1,'#3b8fd6');g.fillStyle=cg;g.beginPath();g.ellipse(0,-6,5,10,0,0,7);g.fill();g.restore();if(triple>0)glowAt(g,ship.x,sy,40,'rgba(255,211,110,.25)');
    if(flash>0){flash-=dt;g.fillStyle=`rgba(255,80,80,${flash*.5})`;g.fillRect(0,0,W,H)}});
  ar.C.addEventListener('pointerdown',e=>{const[x]=ar.pos(e);ship.tx=x;try{ar.C.setPointerCapture(e.pointerId)}catch(err){}});
  ar.C.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType!=='mouse'){const[x]=ar.pos(e);ship.tx=x}else{const[x]=ar.pos(e);ship.tx=x}});
  const kd=e=>{if(!$('#ssA',b))return;if(e.key==='ArrowLeft'||e.key==='a'){keys.l=1;e.preventDefault()}if(e.key==='ArrowRight'||e.key==='d'){keys.r=1;e.preventDefault()}},ku=e=>{if(e.key==='ArrowLeft'||e.key==='a')keys.l=0;if(e.key==='ArrowRight'||e.key==='d')keys.r=0};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  introOver(A,'Chiến hạm ngân hà','Lái chiến hạm sang trái, phải. Tàu tự bắn liên tục. Chỉ phi thuyền địch mang từ đúng nghĩa mới bị hạ. Bắn nhầm làm chúng nổi giận và bắn trả. Đợt 4 và 8 có tàu mẹ với ba lõi năng lượng. Nhặt hộp vàng để có ba tia đạn, hộp xanh để thêm khiên. Vượt 8 đợt để chiến thắng.','Xuất kích',()=>{run=true;ship.x=ship.tx=ar.W/2;nextWave()});
  return()=>{run=false;ar.stop();document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku)};
}};

/* ---------- register specials ---------- */
const SPECIAL=[
 {v:'fmaze',w:'forest',ic:'map',t:'Night Maze',vn:'Mê cung rừng đêm',d:'Cầm đèn lồng khám phá mê cung tối, nhặt đá chữ để ghép từ, trốn con sói mắt đỏ và tìm cổng ánh sáng. 3 màn chơi.'},
 {v:'aflight',w:'angel',ic:'sun',t:'Wings of Heaven',vn:'Đôi cánh thiên sứ',d:'Vỗ cánh bay xuyên tường mây, lách qua đúng cổng mang từ cần tìm, nhặt lông vũ. 20 cổng tới thiên đường.'},
 {v:'hslash',w:'hell',ic:'flame',t:'Soul Slash',vn:'Chém linh hồn',d:'Vuốt kiếm chém đầu lâu lửa bay lên từ dung nham. Chém đúng từ, tránh linh hồn vô tội và bom quỷ.'},
 {v:'sshooter',w:'space',ic:'target',t:'Galaxy Fighter',vn:'Chiến hạm ngân hà',d:'Lái chiến hạm qua 8 đợt địch, chỉ bắn phi thuyền mang từ đúng. Hai trận tàu mẹ, vũ khí ba tia và khiên.'}
];
SPECIAL.forEach(s=>{ALLG[s.v]={v:s.v,ic:s.ic,t:s.t,vn:s.vn,d:s.d,nw:1,cls:'feat'};WG[s.w].unshift(s.v);VIEWS[s.v].world=s.w});
const _rs7=renderSections;renderSections=function(){_rs7();$$('#games .stone.feat .tag.new').forEach(t=>t.textContent='Đặc biệt')};
ACH.push(['legend','Huyền thoại bốn cõi','Thắng cả 4 trò chơi đặc biệt',()=>['fmaze','aflight','hslash','sshooter'].every(v=>S.flags['win_'+v]),'crown']);
APPLIED=null;if(CUR)renderHome();else applyTpl('halloween');
