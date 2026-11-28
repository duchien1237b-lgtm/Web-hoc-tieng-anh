/* ===================== Hollow Lingo v3 ===================== */
Object.assign(IC,{
 chat:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
 house:'M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M10 21v-6h4v6',
 medal:'M7 2h10l-3 7h-4zM12 22a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 13.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z',
 candy:'M9 9l6 6M7.5 7.5a4.95 4.95 0 1 0 7 7 4.95 4.95 0 0 0-7-7zM7.5 7.5 3 3M3 3v4M3 3h4M16.5 16.5 21 21M21 21v-4M21 21h-4',
 bag:'M6 7h12l1 14H5zM9 7a3 3 0 0 1 6 0',
 moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
 hammer:'M14 12 5.5 20.5a2.1 2.1 0 0 1-3-3L11 9M16 3l5 5-3 3-5-5zM13 6l-2 3 4 4 3-2',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
 scale:'M12 3v18M6 21h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
 scroll:'M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4M19 17V5a2 2 0 0 0-2-2H4',
 bookmark:'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',
 command:'M18 3a3 3 0 0 0-3 3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 0 0 0-6z',
 wand:'M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5',
 plus:'M12 5v14M5 12h14',
 trash:'M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15',
 lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
 send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',
 stop:'M6 6h12v12H6z'
});

/* ---------- helpers ---------- */
const lerp=(a,c,k)=>a+(c-a)*k;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s==null?'':s).replace(/[<>&"`]/g,'').replace(/\s+/g,' ').trim().slice(0,160);
const known=()=>Object.values(S.cards).filter(c=>c.known).length;
function rng32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let GL=null;
function hideGloss(){if(GL){GL.remove();GL=null}}
function showGloss(el,html){hideGloss();GL=document.createElement('div');GL.className='gloss';GL.innerHTML=html;document.body.appendChild(GL);const r=el.getBoundingClientRect();GL.style.left=Math.max(12,Math.min(innerWidth-GL.offsetWidth-12,r.left))+'px';GL.style.top=(r.bottom+8)+'px'}
function whisperTTS(txt){if(!canSpeak())return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-US';if(voice)u.voice=voice;u.rate=.5;u.pitch=.1;u.volume=.9;speechSynthesis.speak(u)}catch(e){}}

/* ---------- state upgrades ---------- */
function syncMy(){
  for(let i=WORDS.length-1;i>=0;i--)if(WORDS[i].my&&!S.my.some(m=>m.w===WORDS[i].w))WORDS.splice(i,1);
  S.my.forEach(m=>{if(!WORDS.some(w=>w.w===m.w))WORDS.push({...m,my:true,ipa:m.ipa||''})});
}
function ensureS(){
  S.srs=S.srs||{};S.my=S.my||[];S.candy=S.candy||0;S.candyTotal=S.candyTotal||0;S.ach=S.ach||{};
  S.owned=S.owned||[];S.skin=S.skin||'moss';S.flags=S.flags||{};S.endings=S.endings||{};
  S.stats=Object.assign({scares:0,chats:0},S.stats||{});
  syncMy();
}
ensureS();

/* ---------- audio kit ---------- */
const HX={buf:null,_b:null,_d:null,_m:0,
 ok(){try{ensureAudio()}catch(e){}return !!AC},
 nb(){if(!this.buf){const n=AC.sampleRate*2|0,bf=AC.createBuffer(1,n,AC.sampleRate),d=bf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.buf=bf}return this.buf},
 src(loop){const s=AC.createBufferSource();s.buffer=this.nb();s.loop=!!loop;return s},
 G(v){const g=AC.createGain();g.gain.value=v||0;return g},
 F(type,f,q){const x=AC.createBiquadFilter();x.type=type;x.frequency.value=f;if(q!=null)x.Q.value=q;return x},
 env(g,t0,a,p,d){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(p,t0+a);g.gain.exponentialRampToValueAtTime(.0001,t0+a+d)},
 burst(t0,dur,type,f,q,p){const s=this.src(),g=this.G(),x=this.F(type,f,q);x.frequency.setValueAtTime(f,t0);this.env(g,t0,.002,p,dur);s.connect(x).connect(g).connect(AC.destination);s.start(t0,Math.random()*1.5);s.stop(t0+dur+.05);return x},
 thump(v){if(!this.ok())return;v=v||.25;const t0=AC.currentTime;[0,.17].forEach((d,i)=>{const o=AC.createOscillator(),g=this.G();o.frequency.setValueAtTime(72,t0+d);o.frequency.exponentialRampToValueAtTime(38,t0+d+.15);this.env(g,t0+d,.01,i?v*.6:v,.2);o.connect(g).connect(AC.destination);o.start(t0+d);o.stop(t0+d+.25)})},
 growl(){if(!this.ok())return;const t0=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),f=this.F('lowpass',420),g=this.G();o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(95,t0);o.frequency.exponentialRampToValueAtTime(40,t0+.7);o2.frequency.setValueAtTime(47,t0);o2.frequency.exponentialRampToValueAtTime(30,t0+.7);this.env(g,t0,.05,.16,.75);o.connect(f);o2.connect(f);f.connect(g).connect(AC.destination);o.start(t0);o2.start(t0);o.stop(t0+.85);o2.stop(t0+.85)},
 screech(){if(!this.ok())return;const t0=AC.currentTime;const x=this.burst(t0,1.1,'bandpass',800,2,.4);x.frequency.exponentialRampToValueAtTime(2800,t0+.25);
   [310,327,463,690].forEach(f=>{const o=AC.createOscillator(),g=this.G();o.type='sawtooth';o.frequency.setValueAtTime(f,t0);o.frequency.linearRampToValueAtTime(f*1.7,t0+.45);this.env(g,t0,.015,.06,.95);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+1.1)});
   const o=AC.createOscillator(),g=this.G();o.frequency.setValueAtTime(60,t0);o.frequency.exponentialRampToValueAtTime(30,t0+.6);this.env(g,t0,.005,.5,.6);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.7)},
 stinger(){if(!this.ok())return;const t0=AC.currentTime;[523,554,740,784,1046].forEach((f,i)=>{const o=AC.createOscillator(),g=this.G();o.type=i%2?'sawtooth':'square';o.frequency.value=f*(1+Math.random()*.012);this.env(g,t0,.005,.032,1.1);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+1.2)});this.burst(t0,.35,'highpass',1500,.7,.25)},
 creak(){if(!this.ok())return;const t0=AC.currentTime,o=AC.createOscillator(),g=this.G(),f=this.F('bandpass',900,9);o.type='sawtooth';o.frequency.setValueAtTime(90,t0);for(let i=1;i<=12;i++)o.frequency.linearRampToValueAtTime(70+Math.random()*90,t0+i*.1);this.env(g,t0,.06,.3,1.2);o.connect(f).connect(g).connect(AC.destination);o.start(t0);o.stop(t0+1.4)},
 slam(){if(!this.ok())return;const t0=AC.currentTime;this.burst(t0,.45,'lowpass',380,.7,.9);const o=AC.createOscillator(),g=this.G();o.frequency.setValueAtTime(90,t0);o.frequency.exponentialRampToValueAtTime(35,t0+.3);this.env(g,t0,.002,.6,.35);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.4)},
 knock(n){if(!this.ok())return;n=n||3;const t0=AC.currentTime;let s=t0;for(let i=0;i<n;i++){this.burst(s,.12,'lowpass',600,.7,.35);s+=.26+Math.random()*.1}},
 whoosh(){if(!this.ok())return;const t0=AC.currentTime,s=this.src(),x=this.F('bandpass',300,1.5),g=this.G();x.frequency.setValueAtTime(300,t0);x.frequency.exponentialRampToValueAtTime(2200,t0+.3);x.frequency.exponentialRampToValueAtTime(250,t0+.7);this.env(g,t0,.25,.35,.45);s.connect(x).connect(g).connect(AC.destination);s.start(t0);s.stop(t0+.8)},
 crack(){if(!this.ok())return;const t0=AC.currentTime;this.burst(t0,.04,'highpass',2000,.7,.3);this.burst(t0+.07,.03,'highpass',2600,.7,.22)},
 click(){if(!this.ok())return;const t0=AC.currentTime,o=AC.createOscillator(),g=this.G();o.type='square';o.frequency.value=1800;this.env(g,t0,.001,.08,.03);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.05)},
 buzz(){if(!this.ok())return;const t0=AC.currentTime,o=AC.createOscillator(),g=this.G(),f=this.F('bandpass',240,3);o.type='sawtooth';o.frequency.value=120;g.gain.setValueAtTime(0,t0);for(let i=0;i<8;i++)g.gain.setValueAtTime(Math.random()<.5?.07:0,t0+i*.06);g.gain.setValueAtTime(0,t0+.5);o.connect(f).connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.55)},
 breath(on){if(!this.ok())return;if(on&&!this._b){const n=this.src(true),f=this.F('bandpass',700,.8),g=this.G(.07),l=AC.createOscillator(),lg=this.G(.07);l.frequency.value=.45;l.connect(lg).connect(g.gain);n.connect(f).connect(g).connect(AC.destination);n.start();l.start();this._b={n,l,g}}
   else if(!on&&this._b){const b=this._b;this._b=null;try{b.g.gain.cancelScheduledValues(AC.currentTime);b.g.gain.setTargetAtTime(0,AC.currentTime,.1);setTimeout(()=>{try{b.n.stop();b.l.stop()}catch(e){}},600)}catch(e){}}},
 drone(on){if(!this.ok())return;if(on&&!this._d){const o1=AC.createOscillator(),o2=AC.createOscillator(),f=this.F('lowpass',170),g=this.G();o1.type=o2.type='sawtooth';o1.frequency.value=41;o2.frequency.value=41.7;g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(.07,AC.currentTime+2);o1.connect(f);o2.connect(f);f.connect(g).connect(AC.destination);o1.start();o2.start();this._d={o1,o2,g}}
   else if(!on&&this._d){const d=this._d;this._d=null;try{d.g.gain.cancelScheduledValues(AC.currentTime);d.g.gain.setTargetAtTime(0,AC.currentTime,.15);setTimeout(()=>{try{d.o1.stop();d.o2.stop()}catch(e){}},800)}catch(e){}}},
 music(on){if(on){if(this._m||!this.ok())return;const notes=[880,1046.5,1318.5,1174.7,987.8,1046.5,880,830.6];let i=0;const play=()=>{if(!AC)return;const t0=AC.currentTime,f=notes[i++%notes.length]*.5,o=AC.createOscillator(),g=this.G();o.type='triangle';o.frequency.value=f*(1+(Math.random()-.5)*.014);this.env(g,t0,.005,.09,1.1);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+1.2)};play();this._m=setInterval(play,520)}else{clearInterval(this._m);this._m=0}}
};

/* ---------- horror rendering ---------- */
const GRAIN=(()=>{const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),im=g.createImageData(160,160);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.random()*46}g.putImageData(im,0,0);return c})();
function grain(g,W,H,a){g.save();g.globalAlpha=a;g.fillStyle=g.createPattern(GRAIN,'repeat');g.translate(-Math.random()*160,-Math.random()*160);g.fillRect(0,0,W+160,H+160);g.restore()}
function scan(g,W,H,a){g.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<H;y+=3)g.fillRect(0,y,W,1)}
function glitch(g,W,H,n){const c=g.canvas,d=c.width/W;for(let i=0;i<n;i++){const y=Math.random()*H,hh=Math.random()*H*.05+2,dx=(Math.random()-.5)*W*.07;g.drawImage(c,0,y*d,c.width,hh*d,dx,y,W,hh)}}
function wraithEye(x,foot,h,t,tb){const tilt=tb+Math.sin(t*.6)*.04,hx=x+Math.sin(tilt)*h*.04,hy=foot-h*.865,ex=h*.014,ey=-h*.006;return[hx+ex*Math.cos(tilt)-ey*Math.sin(tilt),hy+ex*Math.sin(tilt)+ey*Math.cos(tilt)]}
function drawWraith(g,x,foot,h,t,o){
  o=o||{};const R=rng32(o.seed||7);
  const tilt=(o.tilt==null?.32:o.tilt)+Math.sin(t*.6)*.04,sw=Math.sin(t*1.1)*h*.012,reach=o.reach||0;
  g.save();g.globalAlpha=o.alpha==null?1:o.alpha;g.lineCap='round';g.lineJoin='round';
  let gr=g.createRadialGradient(x,foot,0,x,foot,h*.22);gr.addColorStop(0,'rgba(0,0,0,.72)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,foot,h*.22,h*.035,0,0,7);g.fill();
  const shY=foot-h*.79,shW=h*.072;
  const prof=[[0,shW],[.07,shW*1.04],[.19,h*.064],[.29,h*.058],[.4,h*.08],[.58,h*.118],[.79,h*.165]];
  const off=dy=>dy>.38?sw*(dy-.38)*2.2:0;
  const L=prof.map(([dy,w])=>[x-w+off(dy),shY+dy*h]),Rt=prof.map(([dy,w])=>[x+w+off(dy),shY+dy*h]);
  g.beginPath();g.moveTo(L[0][0],L[0][1]);
  for(let i=1;i<L.length-1;i++)g.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);
  g.lineTo(L[L.length-1][0],L[L.length-1][1]);
  const hl=L[L.length-1],hr=Rt[Rt.length-1];
  for(let i=1;i<=16;i++)g.lineTo(lerp(hl[0],hr[0],i/16),foot-h*.004+(i%2?-h*.045*(.35+R()):h*.004)+Math.sin(t*2+i)*h*.006);
  for(let i=Rt.length-2;i>0;i--)g.quadraticCurveTo(Rt[i][0],Rt[i][1],(Rt[i][0]+Rt[i-1][0])/2,(Rt[i][1]+Rt[i-1][1])/2);
  g.lineTo(Rt[0][0],Rt[0][1]);g.quadraticCurveTo(x,shY-h*.025,L[0][0],L[0][1]);g.closePath();
  gr=g.createLinearGradient(x-h*.17,0,x+h*.17,0);gr.addColorStop(0,'#2f312c');gr.addColorStop(.32,'#b2b5ac');gr.addColorStop(.48,'#dddfd6');gr.addColorStop(.68,'#979a91');gr.addColorStop(1,'#272925');g.fillStyle=gr;g.fill();
  gr=g.createLinearGradient(0,shY,0,foot);gr.addColorStop(0,'rgba(0,0,0,.18)');gr.addColorStop(.3,'rgba(0,0,0,0)');gr.addColorStop(.8,'rgba(52,44,34,.32)');gr.addColorStop(1,'rgba(26,20,14,.78)');g.fillStyle=gr;g.fill();
  g.save();g.clip();g.lineWidth=Math.max(.6,h*.005);
  for(let k=0;k<9;k++){const fx=x+(k-4)*h*.024;g.strokeStyle=`rgba(0,0,0,${.1+R()*.12})`;g.beginPath();g.moveTo(x+(fx-x)*.5,shY+h*.34);g.quadraticCurveTo(fx+Math.sin(t+k)*h*.008,foot-h*.25,x+(fx-x)*1.5+off(.79),foot);g.stroke()}
  g.strokeStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(x-h*.05,shY+h*.3);g.quadraticCurveTo(x,shY+h*.33,x+h*.05,shY+h*.3);g.stroke();
  for(let k=0;k<6;k++){g.fillStyle=`rgba(40,30,22,${.14+R()*.2})`;g.beginPath();g.ellipse(x+(R()-.5)*h*.24,foot-h*(.02+R()*.2),h*(.008+R()*.022),h*(.014+R()*.04),0,0,7);g.fill()}
  g.restore();
  const hx=x+Math.sin(tilt)*h*.04,hy=shY-h*.075;
  g.strokeStyle='#7d8178';g.lineWidth=h*.026;g.beginPath();g.moveTo(x,shY+h*.01);g.lineTo(hx,hy+h*.035);g.stroke();
  g.save();g.translate(hx,hy);g.rotate(tilt);
  gr=g.createRadialGradient(-h*.008,-h*.01,h*.004,0,0,h*.064);gr.addColorStop(0,'#e1e3db');gr.addColorStop(.6,'#a4a89f');gr.addColorStop(1,'#565a52');
  g.fillStyle=gr;g.beginPath();g.ellipse(0,0,h*.041,h*.057,0,0,7);g.fill();
  const ex=h*.014,ey=-h*.006;
  gr=g.createRadialGradient(ex,ey,0,ex,ey,h*.018);gr.addColorStop(0,'#000');gr.addColorStop(.6,'rgba(0,0,0,.92)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(ex,ey,h*.018,h*.014,0,0,7);g.fill();
  g.fillStyle=`rgba(242,242,234,${o.eye==null?.9:o.eye})`;g.beginPath();g.arc(ex+h*.002,ey,Math.max(.6,h*.0028),0,7);g.fill();
  g.strokeStyle='rgba(18,16,16,.9)';g.lineWidth=Math.max(.5,h*.0035);g.beginPath();g.moveTo(-h*.006,h*.03);g.quadraticCurveTo(h*.006,h*.034+(o.mouth||0)*h*.028,h*.018,h*.029);g.stroke();
  g.fillStyle='#070707';g.beginPath();g.moveTo(-h*.047,h*.005);g.quadraticCurveTo(-h*.05,-h*.07,0,-h*.072);g.quadraticCurveTo(h*.05,-h*.07,h*.047,h*.005);g.quadraticCurveTo(h*.03,-h*.045,0,-h*.046);g.quadraticCurveTo(-h*.03,-h*.045,-h*.047,h*.005);g.fill();
  g.restore();
  const ct=Math.cos(tilt),st=Math.sin(tilt);
  for(let i=0;i<88;i++){
    const u=i/87,a=Math.PI*(1.04+.92*u),lx=Math.cos(a)*h*.047,ly=Math.sin(a)*h*.062;
    const r1=R(),r2=R(),r3=R(),r4=R();
    if(lx>h*.002&&lx<h*.028&&i%4)continue;
    const sx=hx+lx*ct-ly*st,sy=hy+lx*st+ly*ct,side=lx<0?-1:1,edge=Math.abs(lx)/(h*.047);
    const len=h*(.2+r1*.16+edge*.2),drift=lx*(.5+r2*.9)+Math.sin(t*1.3+i*.55)*h*.006+sw*.5;
    const c=6+r3*12|0;g.strokeStyle=`rgba(${c},${c},${c},${.72+r4*.28})`;g.lineWidth=Math.max(.4,h*(.0022+r2*.0042));
    g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(sx+side*h*.012,sy+len*.22,sx+drift*.7,sy+len*.65,sx+drift,sy+len);g.stroke();
  }
  for(const d of[-1,1]){
    const sx=x+d*shW*.9,sy=shY+h*.025,ex2=x+d*(shW+h*.03),ey2=shY+h*.27;
    const wx=lerp(x+d*(shW+h*.018)+sw*.6,x+d*h*.05,reach),wy=lerp(foot-h*.3,shY+h*.08,reach);
    g.strokeStyle='#3e413b';g.lineWidth=h*.024;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex2,ey2);g.stroke();g.lineWidth=h*.018;g.beginPath();g.moveTo(ex2,ey2);g.lineTo(wx,wy);g.stroke();
    g.strokeStyle='#a7aba2';g.lineWidth=h*.015;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex2,ey2);g.stroke();g.lineWidth=h*.011;g.beginPath();g.moveTo(ex2,ey2);g.lineTo(wx,wy);g.stroke();
    g.fillStyle='#a3a79e';g.beginPath();g.ellipse(wx,wy+h*.012*(1-reach*2),h*.012,h*.018,0,0,7);g.fill();
    const base=lerp(Math.PI/2,-Math.PI/2,reach);
    for(let f=0;f<5;f++){const thumb=f===4,L=h*(thumb?.04:.082-Math.abs(f-1.5)*.008),ang=base+d*(thumb?.7:(-.28+f*.17))+Math.sin(t*2.2+f)*.06,fx=wx+Math.cos(ang)*h*.012,fy=wy+Math.sin(ang)*h*.012;
      const mx=fx+Math.cos(ang)*L*.55,my=fy+Math.sin(ang)*L*.55,tx=fx+Math.cos(ang+d*.45)*L,ty=fy+Math.sin(ang+d*.45)*L;
      g.strokeStyle='#4a4d46';g.lineWidth=Math.max(.8,h*.0075);g.beginPath();g.moveTo(fx,fy);g.quadraticCurveTo(mx,my,tx,ty);g.stroke();
      g.strokeStyle='#b0b3aa';g.lineWidth=Math.max(.5,h*.0045);g.beginPath();g.moveTo(fx,fy);g.quadraticCurveTo(mx,my,tx,ty);g.stroke()}
  }
  g.restore();
}
function drawHand(g,x,y,s,dir,t){
  g.save();g.translate(x,y);g.rotate(dir*.22);g.lineCap='round';
  let gr=g.createLinearGradient(-s*.12,0,s*.12,0);gr.addColorStop(0,'#55594f');gr.addColorStop(.5,'#b8bbb2');gr.addColorStop(1,'#55594f');
  g.fillStyle=gr;g.beginPath();g.moveTo(-s*.09,s*.9);g.lineTo(-s*.075,0);g.lineTo(s*.075,0);g.lineTo(s*.09,s*.9);g.fill();
  g.beginPath();g.ellipse(0,-s*.05,s*.105,s*.13,0,0,7);g.fill();
  [[-.075,.5,-.2],[-.028,.66,-.06],[.022,.68,.05],[.07,.56,.18]].forEach(([fx,len,bend],i)=>{
    const wig=Math.sin(t*3+i)*s*.02,tipX=fx*s+bend*s+wig,tipY=-s*.12-s*len;
    g.strokeStyle='#5e625a';g.lineWidth=s*.038;g.beginPath();g.moveTo(fx*s,-s*.12);g.quadraticCurveTo(fx*s+bend*s*.2,-s*.12-s*len*.6,tipX,tipY);g.stroke();
    g.strokeStyle='#b0b3aa';g.lineWidth=s*.022;g.beginPath();g.moveTo(fx*s,-s*.12);g.quadraticCurveTo(fx*s+bend*s*.2,-s*.12-s*len*.6,tipX,tipY);g.stroke();
    g.fillStyle='#2e2e2a';g.beginPath();g.arc(tipX,tipY,s*.011,0,7);g.fill()});
  g.strokeStyle='#9da096';g.lineWidth=s*.035;g.beginPath();g.moveTo(s*.09,-s*.02);g.quadraticCurveTo(s*.2,-s*.06,s*.24,-s*.22);g.stroke();
  g.restore();
}
function drawFace(g,W,H,k,t){
  const R=rng32(99);
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  const s=Math.min(W,H)*(.75+k*.95),cx=W/2+(Math.random()-.5)*s*.03,cy=H*.5+(Math.random()-.5)*s*.03+s*.05;
  g.fillStyle='#060606';g.beginPath();g.ellipse(cx,cy-s*.08,s*.5,s*.68,0,0,7);g.fill();
  let gr=g.createRadialGradient(cx-s*.05,cy-s*.14,s*.04,cx,cy,s*.55);gr.addColorStop(0,'#e6e8df');gr.addColorStop(.45,'#b0b4aa');gr.addColorStop(.8,'#61665d');gr.addColorStop(1,'#272a25');
  g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,s*.34,s*.48,0,0,7);g.fill();
  for(let i=0;i<70;i++){const a=R()*7,r=R()*s*.3;g.fillStyle=`rgba(${60+R()*30|0},${70+R()*30|0},70,${.05+R()*.07})`;g.beginPath();g.ellipse(cx+Math.cos(a)*r,cy+Math.sin(a)*r*1.3,s*(.01+R()*.04),s*(.01+R()*.03),R()*3,0,7);g.fill()}
  for(const d of[-1,1]){const ex=cx+d*s*.135,ey=cy-s*.1;
    gr=g.createRadialGradient(ex,ey,0,ex,ey,s*.16);gr.addColorStop(0,'#000');gr.addColorStop(.5,'rgba(0,0,0,.96)');gr.addColorStop(.75,'rgba(20,20,22,.5)');gr.addColorStop(1,'rgba(40,40,40,0)');
    g.fillStyle=gr;g.beginPath();g.ellipse(ex,ey,s*.135,s*.16,d*.15,0,7);g.fill();
    g.strokeStyle='rgba(50,60,78,.5)';g.lineWidth=Math.max(1,s*.003);
    for(let v=0;v<5;v++){let px=ex+d*s*.1,py=ey+(R()-.5)*s*.15;g.beginPath();g.moveTo(px,py);for(let q=0;q<4;q++){px+=d*s*(.02+R()*.03);py+=(R()-.5)*s*.04;g.lineTo(px,py)}g.stroke()}
    g.fillStyle='rgba(255,40,30,.22)';g.beginPath();g.arc(ex,ey+s*.01,s*.032,0,7);g.fill();
    g.fillStyle='#f4f1e6';g.beginPath();g.arc(ex+(Math.random()-.5)*s*.004,ey+s*.01,s*.012,0,7);g.fill()}
  g.fillStyle='rgba(15,15,15,.8)';[-1,1].forEach(d=>{g.beginPath();g.ellipse(cx+d*s*.022,cy+s*.08,s*.012,s*.022,d*.4,0,7);g.fill()});
  const mh=s*(.09+.17*k);gr=g.createRadialGradient(cx,cy+s*.27,0,cx,cy+s*.27,mh*1.1);gr.addColorStop(0,'#000');gr.addColorStop(.7,'#050505');gr.addColorStop(1,'rgba(40,30,30,.6)');
  g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy+s*.24+mh*.3,s*.085+k*s*.02,mh,0,0,7);g.fill();
  g.strokeStyle='rgba(30,30,28,.55)';g.lineWidth=Math.max(1,s*.004);
  for(let c=0;c<4;c++){let px=cx+(R()-.5)*s*.5,py=cy+(R()-.2)*s*.5;g.beginPath();g.moveTo(px,py);for(let q=0;q<5;q++){px+=(R()-.5)*s*.07;py+=R()*s*.05;g.lineTo(px,py)}g.stroke()}
  for(let i=0;i<90;i++){const side=R()<.5?-1:1,sx=cx+side*s*(.05+R()*.3),sy=cy-s*.5+R()*s*.05,len=s*(.4+R()*.6);g.strokeStyle=`rgba(5,5,5,${.7+R()*.3})`;g.lineWidth=s*(.003+R()*.006);g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(sx+side*s*.06,sy+len*.3,sx+side*s*(.02+R()*.1),sy+len*.7,sx+side*s*(.04+R()*.12)+Math.sin(t*8+i)*s*.005,sy+len);g.stroke()}
  for(let i=0;i<30;i++){const sx=cx+(R()-.5)*s*.4,sy=cy-s*.48,len=s*(.12+R()*.2);g.strokeStyle='rgba(5,5,5,.85)';g.lineWidth=s*.004;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(sx+(R()-.5)*s*.05,sy+len*.5,sx+(R()-.5)*s*.08,sy+len);g.stroke()}
  g.fillStyle=`rgba(110,0,0,${.12+.1*Math.random()})`;g.fillRect(0,0,W,H);
  gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  glitch(g,W,H,5+k*6|0);scan(g,W,H,.25);grain(g,W,H,.6);
  if(k>.92){g.fillStyle=`rgba(255,255,255,${(k-.92)*8})`;g.fillRect(0,0,W,H)}
}
function jumpscare(done){
  S.stats.scares++;save();
  const ov=document.createElement('div');ov.className='js-over';const c=document.createElement('canvas');ov.appendChild(c);document.body.appendChild(ov);
  const W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;
  const g=c.getContext('2d');HX.screech();try{navigator.vibrate&&navigator.vibrate([80,40,160])}catch(e){}
  const t0=performance.now();let raf=0,dead=false;
  const step=now=>{if(dead)return;const k=Math.min(1,(now-t0)/1050);g.setTransform(d,0,0,d,0,0);drawFace(g,W,H,k,now/1000);if(k<1)raf=requestAnimationFrame(step);else{ov.remove();dead=true;done&&done()}};
  raf=requestAnimationFrame(step);
  return()=>{dead=true;cancelAnimationFrame(raf);ov.remove()};
}

/* ---------- SRS ---------- */
const IV=[0,1,2,4,8,16],DAY=864e5;
function srsDue(){const now=Date.now();return WORDS.filter(w=>S.srs[w.w]&&S.srs[w.w].due<=now)}
function srsNew(){return WORDS.filter(w=>!S.srs[w.w])}
function srsCalc(w,r){const c=S.srs[w]||{b:0,due:0};let b=c.b,due;const now=Date.now();
  if(r===0){b=0;due=now+10*60e3}else if(r===1){b=Math.max(1,b);due=now+Math.max(.5,IV[b]/2)*DAY}
  else if(r===2){b=Math.min(5,b+1);due=now+IV[b]*DAY}else{b=Math.min(5,b+2);due=now+IV[b]*DAY*1.3}return{b,due}}
function srsRate(w,r){S.srs[w]=srsCalc(w,r)}
function dueLabel(ms){const m=Math.round((ms-Date.now())/60e3);if(m<60)return m+' phút';const h=Math.round(m/60);if(h<24)return h+' giờ';return Math.round(h/24)+' ngày'}

/* ---------- AI ---------- */
let SAMPLE=null,AI_READY=false;
const AIP=(async()=>{try{if(window.claude&&typeof window.claude.use==='function')SAMPLE=await window.claude.use('sample')}catch(e){SAMPLE=null}AI_READY=true;return SAMPLE})();
const AIE={not_granted:'Bạn chưa cho phép trang này dùng Claude, nên Boo AI tạm tắt.',sampling_disabled:'Tài khoản này chưa dùng được Claude cho trang.',rate_limited:'Boo đang bận vì có quá nhiều yêu cầu. Thử lại sau ít phút nhé.',session_expired:'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại Claude rồi thử lại.',refused:'Boo không trả lời được nội dung này. Thử diễn đạt khác nhé.',invalid_json:'Câu trả lời của Boo bị lỗi định dạng. Bấm thử lại nhé.',empty_completion:'Boo chưa nghĩ ra câu trả lời. Thử lại với nội dung ngắn hơn.',prompt_too_large:'Nội dung quá dài. Hãy rút ngắn lại.'};
const aiMsg=e=>AIE[e&&e.code]||'Kết nối với Boo bị gián đoạn. Bấm thử lại nhé.';
const aiOff=c=>['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(c);
const AI_OFF=`<div class="card"><b>Boo AI chưa sẵn sàng ở đây.</b><p class="small muted" style="margin-top:4px">Tính năng AI dùng tài khoản Claude của bạn và chỉ chạy khi mở trang này trong Claude. Các bài học và trò chơi khác vẫn dùng bình thường.</p></div>`;
const THINK='<span class="thinking"><i></i><i></i><i></i></span>';

/* ---------- data ---------- */
const SCEN=[
 {t:'Quán cà phê nửa đêm',ctx:'You are a polite ghost waiter at the Midnight Café, a cosy café for ghosts and humans. The learner is a customer ordering drinks and snacks.',open:"Good evening and welcome to the Midnight Café! I'm Boo, your waiter tonight. What would you like to drink?"},
 {t:'Phỏng vấn ở lâu đài',ctx:'You are the manager of Blackwood Castle interviewing the learner for a job as the night guard. Ask friendly, typical job interview questions one at a time.',open:"Thank you for coming to Blackwood Castle. Please, take a seat. So, why do you want to work as our night guard?"},
 {t:'Lạc trong sương mù',ctx:'The learner is a lost traveller in a foggy village at night. You are a helpful local ghost who gives directions and asks where they want to go.',open:"Oh! You look lost. The fog is very thick tonight. Where are you trying to go?"},
 {t:'Mua đồ hóa trang',ctx:'You are a shop assistant in a Halloween costume shop. Help the learner choose a costume and talk about sizes, colours and prices.',open:"Hello and welcome to Spooky Threads! Are you looking for a costume for a party?"},
 {t:'Tán gẫu tự do',ctx:"Have a relaxed, friendly small-talk conversation about the learner's day, hobbies, studies and plans.",open:"Hi there! I'm Boo. I've been floating around all day. How was your day?"}
];
const WPROMPTS=['Describe the scariest place you have ever visited. Why was it scary?','Write a short invitation to your Halloween party. Include the time, the place and the dress code.','If you were a ghost for one day, what would you do? Explain why.','Do you believe in ghosts? Give your opinion with two reasons.','Write an email to a friend about a film you watched recently.'];
const TRUTH=[
 {s:"She don't like scary movies.",ok:false,fix:"She doesn't like scary movies.",why:'Chủ ngữ ngôi thứ ba số ít (she) dùng doesn\'t, không dùng don\'t.'},
 {s:'We were watching TV when the lights went out.',ok:true,why:'Quá khứ tiếp diễn (bối cảnh) + quá khứ đơn (sự việc chen ngang).'},
 {s:'I have seen a ghost yesterday.',ok:false,fix:'I saw a ghost yesterday.',why:'Có mốc thời gian xác định "yesterday" thì dùng quá khứ đơn, không dùng hiện tại hoàn thành.'},
 {s:'There is too many candles on the table.',ok:false,fix:'There are too many candles on the table.',why:'"candles" số nhiều nên dùng There are.'},
 {s:'If I see a ghost, I will run away.',ok:true,why:'Câu điều kiện loại 1: If + hiện tại đơn, will + V.'},
 {s:'He is afraid of the dark.',ok:true,why:'"be afraid of" là cụm cố định, dùng đúng.'},
 {s:'The children was screaming loudly.',ok:false,fix:'The children were screaming loudly.',why:'"children" là danh từ số nhiều nên đi với were.'},
 {s:'Have you ever been to a haunted house?',ok:true,why:'Hiện tại hoàn thành với "ever" để hỏi về trải nghiệm.'},
 {s:'She is more braver than her brother.',ok:false,fix:'She is braver than her brother.',why:'Tính từ ngắn so sánh hơn thêm -er, không dùng thêm "more".'},
 {s:"I'm interested in horror stories.",ok:true,why:'"interested in" là cụm đúng.'},
 {s:'My sister can sings very well.',ok:false,fix:'My sister can sing very well.',why:'Sau động từ khuyết thiếu (can) là động từ nguyên mẫu không chia.'},
 {s:'The pumpkin which we carved is huge.',ok:true,why:'Mệnh đề quan hệ "which we carved" bổ nghĩa cho "the pumpkin".'},
 {s:"He didn't went to the party.",ok:false,fix:"He didn't go to the party.",why:"Sau didn't dùng động từ nguyên mẫu."},
 {s:"Let's meet at midnight on Friday.",ok:true,why:'"at" + giờ, "on" + thứ trong tuần.'},
 {s:'I am boring, so I will watch a film.',ok:false,fix:'I am bored, so I will watch a film.',why:'Tính từ -ed diễn tả cảm xúc của người (bored); -ing diễn tả tính chất của sự vật (boring).'},
 {s:'Neither of them believes in ghosts.',ok:true,why:'"Neither of" thường đi với động từ số ít trong văn viết chuẩn.'},
 {s:'She has lived here since ten years.',ok:false,fix:'She has lived here for ten years.',why:'"for" + khoảng thời gian, "since" + mốc thời gian.'},
 {s:'The house looks scary at night.',ok:true,why:'Động từ nối "look" đi với tính từ (scary).'},
 {s:'Who did break the mirror?',ok:false,fix:'Who broke the mirror?',why:'Khi "who" là chủ ngữ của câu hỏi, không dùng trợ động từ did.'},
 {s:'I wish I were brave enough to go inside.',ok:true,why:'Câu ước ở hiện tại dùng quá khứ giả định (were).'}
];
const STORY={
 start:{en:"It is almost [[midnight]] when your car breaks down near Blackwood Manor. Thick [[fog]] covers the road, and the only light comes from a single [[candle]] in an upstairs window. Your phone has no signal.",
  vi:'Gần nửa đêm thì xe bạn chết máy gần dinh thự Blackwood. Sương mù dày đặc phủ kín con đường, ánh sáng duy nhất là một ngọn nến ở ô cửa sổ tầng trên. Điện thoại của bạn mất sóng.',
  ch:[['Walk up to the front door','door'],['Follow the stone path into the garden','garden']]},
 door:{en:'The front door is not locked. Inside, a tall butler is waiting for you, as if he knew you would come. "Good evening," he says. "We have been waiting for you for a hundred years."',
  vi:'Cửa trước không khóa. Bên trong, một ông quản gia cao lêu nghêu đang đợi bạn, như thể ông biết bạn sẽ đến. "Chào buổi tối," ông nói. "Chúng tôi đã đợi cậu suốt một trăm năm."',
  ch:[['Ask him what he means','test'],['Run back outside into the garden','garden']]},
 test:{en:'The butler gives you an [[eerie]] smile. "Answer my question correctly and I will help you. What were you doing when your car stopped?"',
  vi:'Ông quản gia nở một nụ cười rợn người. "Trả lời đúng câu hỏi của ta thì ta sẽ giúp cậu. Cậu đang làm gì khi xe dừng lại?"',
  ch:[['I was driving home.','library'],['I am drive home.','cellar','Câu đúng là "I was driving home." Hành động đang diễn ra trong quá khứ thì dùng quá khứ tiếp diễn (was + V-ing).'],['I drove home since an hour.','cellar','"since" không đi với khoảng thời gian, và ở đây cần quá khứ tiếp diễn: "I was driving home."']]},
 garden:{en:'In the garden, a little girl in a white dress is sitting on a swing. She is humming an old song. "I lost my necklace," she [[whispers|whisper]]. "Will you help me find it?"',
  vi:'Trong vườn, một cô bé mặc váy trắng đang ngồi trên xích đu, ngân nga một bài hát cũ. "Cháu làm mất sợi dây chuyền," cô bé thì thầm. "Anh chị giúp cháu tìm nó nhé?"',
  ch:[['Say yes and help her','well'],['Ignore her and go inside','door']]},
 well:{en:"She leads you to an [[ancient]] well behind the house. Something is shining at the bottom. She points at the water and asks, \"Which word means 'cái giếng'?\"",
  vi:'Cô bé dẫn bạn tới một cái giếng cổ sau nhà. Có thứ gì đó lấp lánh dưới đáy. Cô bé chỉ xuống nước và hỏi: "Từ nào nghĩa là cái giếng?"',
  ch:[['well','friend'],['wall','cellar','"wall" là bức tường. "Cái giếng" là "well".'],['will','cellar','"will" là trợ động từ chỉ tương lai. "Cái giếng" là "well".']]},
 library:{en:'"Correct," says the butler, and he leads you to the library. "The master of this house [[vanished|vanish]] long ago. Only a [[brave]] guest can break the curse." On the desk there is an old book and a rusty key.',
  vi:'"Chính xác," ông quản gia nói rồi dẫn bạn vào thư viện. "Chủ nhân ngôi nhà đã biến mất từ lâu. Chỉ một vị khách dũng cảm mới phá được lời nguyền." Trên bàn có một cuốn sách cũ và một chiếc chìa khóa gỉ sét.',
  ch:[['Open the old book','spell'],['Take the key and leave','loop']]},
 spell:{en:'The pages turn by themselves. A cold voice says: "Complete the [[spell]] to free us all. If you ___ the truth, the doors will open."',
  vi:'Những trang sách tự lật. Một giọng nói lạnh lẽo vang lên: "Hãy hoàn thành câu thần chú để giải thoát tất cả. Nếu ngươi ___ sự thật, cánh cửa sẽ mở."',
  ch:[['tell','free'],['told','trapped','Câu điều kiện loại 1: If + hiện tại đơn, will + V. Đáp án đúng là "tell".'],['will tell','trapped','Mệnh đề If của câu điều kiện loại 1 không dùng will. Đáp án đúng là "tell".']]},
 cellar:{end:'trapped',title:'Mắc kẹt',en:'The floor opens under your feet and you fall into a cold, dark cellar. Above you, someone locks the door. Somewhere in the dark, someone is laughing.',
  vi:'Sàn nhà mở ra dưới chân và bạn rơi xuống một căn hầm tối lạnh. Phía trên, ai đó khóa cửa lại. Đâu đó trong bóng tối, có người đang cười.'},
 trapped:{end:'trapped',title:'Mắc kẹt',en:'The candles go out. When you open your eyes, you are inside one of the paintings on the wall, looking out at the empty library forever.',
  vi:'Những ngọn nến vụt tắt. Khi mở mắt, bạn đã ở bên trong một bức tranh trên tường, mãi mãi nhìn ra thư viện trống trơn.'},
 loop:{end:'loop',title:'Vòng lặp vô tận',en:'You run to the front door and turn the key. The door opens onto the same hallway. The butler is standing there again, smiling. "Good evening," he says. "We have been waiting for you."',
  vi:'Bạn chạy ra cửa trước và vặn chìa. Cánh cửa mở ra đúng hành lang cũ. Ông quản gia lại đứng đó, mỉm cười. "Chào buổi tối," ông nói. "Chúng tôi đã đợi cậu."'},
 free:{end:'free',title:'Phá giải lời nguyền',en:'Warm light fills the room. The butler bows deeply. "Thank you. We are free at last." Slowly, the whole house fades into the [[moonlight]], and you are standing next to your car. It starts on the first try.',
  vi:'Ánh sáng ấm áp tràn ngập căn phòng. Ông quản gia cúi chào thật sâu. "Cảm ơn cậu. Cuối cùng chúng tôi đã được tự do." Cả ngôi nhà từ từ tan vào ánh trăng, và bạn đang đứng cạnh chiếc xe. Xe nổ máy ngay lần đầu.'},
 friend:{end:'friend',title:'Người bạn ma',en:'You pull the necklace out of the water. The girl smiles and the fog begins to [[vanish]]. "Thank you," she says, and disappears. In the morning you wake up in your car, holding an old photo of a girl in a white dress.',
  vi:'Bạn kéo sợi dây chuyền lên khỏi mặt nước. Cô bé mỉm cười và sương mù bắt đầu tan. "Cảm ơn," cô bé nói rồi biến mất. Sáng hôm sau bạn tỉnh dậy trong xe, tay cầm tấm ảnh cũ của một cô bé mặc váy trắng.'}
};
const ENDS=[['free','Phá giải lời nguyền'],['friend','Người bạn ma'],['loop','Vòng lặp vô tận'],['trapped','Mắc kẹt']];
const ACH=[
 ['first','Linh hồn đầu tiên','Kiếm được XP đầu tiên',()=>S.xp>0,'sparkle'],
 ['lv5','Pháp sư tập sự','Đạt cấp 5',()=>level()>=5,'wand'],
 ['lv10','Đại pháp sư','Đạt cấp 10',()=>level()>=10,'wand'],
 ['st3','Ngọn lửa nhỏ','Giữ chuỗi 3 ngày',()=>S.streak>=3,'flame'],
 ['st7','Lửa không tắt','Giữ chuỗi 7 ngày',()=>S.streak>=7,'flame'],
 ['w10','Mọt từ','Thuộc 10 từ',()=>known()>=10,'cards'],
 ['w30','Từ điển sống','Thuộc 30 từ',()=>known()>=30,'book'],
 ['srs20','Bộ nhớ thép','20 thẻ lên hộp 3 trở lên',()=>Object.values(S.srs).filter(c=>c.b>=3).length>=20,'repeat'],
 ['corr','Thoát hành lang','Thoát khỏi Corridor 13',()=>S.flags.corridorWin,'eye'],
 ['house','Rời dinh thự','Thoát khỏi nhà ma Blackwood',()=>S.flags.houseWin,'house'],
 ['ouija','Người giao tiếp','Hoàn thành buổi cầu cơ',()=>S.flags.ouijaWin,'moon'],
 ['scared','Tim thép','Bị hù 10 lần mà vẫn học tiếp',()=>S.stats.scares>=10,'ghost'],
 ['chat','Bạn của Boo','Trò chuyện 10 lượt với Boo AI',()=>S.stats.chats>=10,'chat'],
 ['write','Ngòi bút ma','Nộp một bài viết cho Boo chấm',()=>S.flags.wrote,'pen'],
 ['story','Người kể chuyện','Mở khóa cả 4 kết thúc truyện',()=>Object.keys(S.endings).length>=4,'scroll'],
 ['nb10','Nhà sưu tầm','Thêm 10 từ vào sổ',()=>S.my.length>=10,'bookmark'],
 ['pomo4','Tập trung tuyệt đối','Hoàn thành 4 pomodoro',()=>S.pomos>=4,'timer'],
 ['games','Vua trò chơi','Chơi đủ mọi minigame',()=>GAMES.every(g=>S.done[g.v]),'trophy'],
 ['candy','Túi kẹo đầy','Tích lũy 300 kẹo',()=>S.candyTotal>=300,'candy'],
 ['owl','Cú đêm','Học sau 23 giờ',()=>S.flags.owl,'moon']
];
function checkAch(){let n=0;ACH.forEach(([id,nm,,f])=>{try{if(!S.ach[id]&&f()){S.ach[id]=Date.now();S.candy+=20;S.candyTotal+=20;const d=1200+n++*900;setTimeout(()=>{toast('Thành tựu: '+nm,'+20 kẹo');candyBurst();sfx('xp')},d)}}catch(e){}});if(n){save();renderExtra()}}
const SHOP=[
 {id:'moss',k:'skin',n:'Rêu đêm',d:'Giao diện mặc định của Hollow Lingo.',p:0,sw:'linear-gradient(135deg,#363b2b,#7a835b 50%,#dfeca0)'},
 {id:'frost',k:'skin',n:'Sương giá',d:'Lâu đài phủ băng, ánh trăng xanh lạnh.',p:60,sw:'linear-gradient(135deg,#132a2e,#4b8a91 50%,#d5f3f5)'},
 {id:'witch',k:'skin',n:'Phù thủy tím',d:'Bầu trời tím ma mị của hội phù thủy.',p:90,sw:'linear-gradient(135deg,#1e1733,#6c55aa 50%,#e4d6ff)'},
 {id:'blood',k:'skin',n:'Trăng máu',d:'Đêm trăng đỏ rực, dành cho người gan dạ.',p:150,sw:'linear-gradient(135deg,#2d1414,#8f4336 50%,#f6c9bd)'},
 {id:'lantern',k:'item',n:'Đèn pin xịn',d:'Corridor 13: pin hao chậm hơn 30%.',p:70,ic:'bulb'},
 {id:'amulet',k:'item',n:'Bùa hộ mệnh',d:'Nhà ma Blackwood: thêm 1 điểm tinh thần.',p:80,ic:'sparkle'},
 {id:'candle',k:'item',n:'Nến thơm',d:'Bàn cầu cơ: thêm 1 ngọn nến (thêm 1 mạng).',p:60,ic:'flame'}
];

/* ---------- XP & home wrappers ---------- */
const _addXP=addXP;
addXP=function(n,why){_addXP(n,why);const c=Math.max(1,Math.round(n/5));S.candy+=c;S.candyTotal+=c;if(new Date().getHours()>=23)S.flags.owl=1;save();checkAch();renderExtra()};
const _renderHome=renderHome;
renderHome=function(){ensureS();_renderHome();renderExtra()};
function renderExtra(){
  document.documentElement.dataset.skin=S.skin==='moss'?'':S.skin;
  const e=$('#dueN');if(!e)return;
  e.textContent=srsDue().length;
  const bx=[0,0,0,0,0,0];Object.values(S.srs).forEach(c=>bx[c.b]++);const mx=Math.max(1,...bx);
  $('#boxes').innerHTML=bx.map(c=>`<i class="${c?'on':''}" style="height:${10+c/mx*90}%" title="${c} thẻ"></i>`).join('');
  $('#candyN').textContent=S.candy;$('#achN').textContent=`${Object.keys(S.ach).length}/${ACH.length}`;
}

/* ---------- catalog additions ---------- */
GAMES[0].d='Soi đèn pin tìm từ đúng. Đừng nhìn thẳng vào cô ta quá lâu.';
GAMES.splice(1,0,
 {v:'haunted',ic:'house',t:'Blackwood',vn:'Nhà ma Blackwood',d:'Tìm đồ vật theo tên tiếng Anh. Thỉnh thoảng sẽ có thứ ra hù bạn.',nw:1,cls:'horror'},
 {v:'ouija',ic:'moon',t:'Ouija',vn:'Bàn cầu cơ',d:'Linh hồn đánh vần từng chữ. Nhớ và viết lại cho đúng.',nw:1,cls:'horror'});
GAMES.push(
 {v:'smash',ic:'hammer',t:'Spell Smash',vn:'Đập bí ngô chính tả',d:'Đập quả viết sai chính tả, tha quả viết đúng.',nw:1},
 {v:'order',ic:'list',t:'Spell Order',vn:'Bùa chú xếp câu',d:'Ghép các mảnh chữ thành câu tiếng Anh hoàn chỉnh.',nw:1},
 {v:'truth',ic:'scale',t:'Truth or Ghost',vn:'Thật hay Ma?',d:'Vuốt trái nếu câu có lỗi, vuốt phải nếu câu đúng.',nw:1});
BOOKS.splice(1,0,{v:'srs',ic:'repeat',t:'Ôn tập thông minh',d:'Lặp lại ngắt quãng: nhắc lại từ đúng lúc bạn sắp quên.',m:['6 hộp nhớ','+2 XP/thẻ']});
BOOKS.push({v:'story',ic:'scroll',t:'Truyện chọn hướng đi',d:'Một đêm ở dinh thự Blackwood. Mỗi lựa chọn tiếng Anh dẫn tới một kết thúc khác.',m:['4 kết thúc','Có bản dịch']});
TOOLS.unshift(['palette','command','Tìm nhanh']);
TOOLS.push(['srs','repeat','Ôn tập thông minh'],['notebook','bookmark','Sổ từ của tôi'],['ach','medal','Thành tựu'],['shop','bag','Cửa hàng kẹo']);
const AICARDS=[
 {v:'tutor',ic:'chat',t:'Nói chuyện với Boo',d:'Chọn tình huống như gọi đồ, phỏng vấn, hỏi đường. Boo đóng vai và sửa câu của bạn ngay lập tức.',m:['5 tình huống','Sửa lỗi tức thì']},
 {v:'writing',ic:'pen',t:'Boo chấm bài viết',d:'Viết một đoạn văn, nhận band điểm, bản sửa có đánh dấu và giải thích bằng tiếng Việt.',m:['Band 1–9','Gợi ý từ hay']},
 {v:'notebook',ic:'wand',t:'Sổ từ & bộ từ AI',d:'Lưu từ của riêng bạn hoặc nhờ Boo tạo 8 từ theo bất kỳ chủ đề nào. Từ mới vào luôn các minigame.',m:['Chủ đề tùy ý','Dùng trong game']}
];
function buildAI(){$('#aiGrid').innerHTML=AICARDS.map(c=>`<button class="book oracle" data-open="${c.v}"><div class="seal">${icon(c.ic)}</div><h3>${c.t}</h3><p>${c.d}</p><div class="meta"><span class="tag ai">AI</span>${c.m.map(x=>`<span class="tag">${x}</span>`).join('')}</div></button>`).join('')}
VIEWS.boo.title='Thành ngữ ma mị';VIEWS.boo.sub='Mỗi ngày một thành ngữ rùng rợn';

/* =============== Corridor 13 (v3) =============== */
VIEWS.corridor={title:'Corridor 13',sub:'Hành lang số 13 · soi đèn, tìm từ, đừng nhìn cô ta quá lâu',ic:'eye',render(b){
  const WIN=10,SLOTS=[[.12,.3],[.1,.62],[.26,.46],[.88,.3],[.9,.62],[.74,.46],[.27,.84],[.73,.85]];
  const WRIT=['BEHIND YOU','SHE SEES YOU','DON’T LOOK','GET OUT','STAY','13','RUN'];
  b.innerHTML=`<div class="hud"><span class="stat">Pin đèn<b id="crB" class="tnum">100%</b></span><span class="stat">Tìm được<b id="crS" class="tnum">0/${WIN}</b></span><span class="stat hot">Cô ta cách bạn<b id="crD">6 bước</b></span>
     <button class="btn sm" id="crW" disabled>${icon('volume')}Nghe thì thầm (−15% pin)</button></div>
   <div class="crypt" id="crA"><canvas id="crC"></canvas>
     <div class="cr-q" id="crQ" hidden><span>Tìm từ có nghĩa</span><b id="crT"></b><i><em id="crTime"></em></i></div>
     <p class="cr-n" id="crN"></p>
     <div class="amsg" id="crM"><h3 class="spook">Corridor 13</h3>
       <ul class="cr-rules"><li>Rê đèn pin để soi chữ trên tường, chạm vào từ đúng nghĩa.</li><li>Chọn sai hoặc chần chừ, cô ta sẽ bước lại gần.</li><li><b>Đừng soi đèn thẳng vào mặt cô ta quá lâu.</b></li><li>Đèn có thể tắt bất cứ lúc nào. Khi sáng lại, hãy nhìn thật kỹ.</li></ul>
       <label class="switch"><input type="checkbox" id="crJ">Có cảnh hù bất ngờ và âm thanh lớn</label>
       <button class="btn primary" id="crGo">Bước vào hành lang</button></div>
   </div>
   <p class="small muted">Chuột hoặc ngón tay là đèn pin. Tìm đúng thì cô ta lùi lại một bước và đèn được sạc thêm. Nên đeo tai nghe và tắt đèn phòng.</p>`;
  const A=$('#crA',b),C=$('#crC',b),ctx=C.getContext('2d'),jc=$('#crJ',b);
  jc.checked=!matchMedia('(prefers-reduced-motion: reduce)').matches&&S.scare!==false;jc.onchange=()=>{S.scare=jc.checked;save()};
  try{document.fonts.load('30px Creepster')}catch(e){}
  let W=1,H=1,dpr=1,bg=null,geo=null,raf=0,last=0,run=false,t=0,dead=false,killJs=null;
  let bat=100,step=6,cs=6,score=0,target=null,words=[],rt=0,rLen=14,hb=0,drain=0,lx=0,ly=0,flashT=0,flashC='',shakeT=0,stare=0,stareOn=false,gl=0,wx=0,wxT=0,tw=0,ev={};
  const poly=(g,pts,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill()};
  function buildBg(){
    bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;const g=bg.getContext('2d');g.scale(dpr,dpr);
    const vx=W/2,vy=H*.45,bw=Math.max(60,W*.15),bh=H*.36,bx0=vx-bw/2,bx1=vx+bw/2,by0=vy-bh*.55,by1=vy+bh*.45;geo={vx,bw,bh,bx0,bx1,by0,by1};
    poly(g,[[0,0],[W,0],[bx1,by0],[bx0,by0]],'#131317');poly(g,[[0,H],[W,H],[bx1,by1],[bx0,by1]],'#1d1b17');
    poly(g,[[0,0],[bx0,by0],[bx0,by1],[0,H]],'#232826');poly(g,[[W,0],[bx1,by0],[bx1,by1],[W,H]],'#1f2422');
    g.fillStyle='#08080a';g.fillRect(bx0,by0,bw,bh);
    const dw=bw*.42,dh=bh*.72;g.fillStyle='#020203';g.fillRect(vx-dw/2,by1-dh,dw,dh);g.strokeStyle='#2a2a2e';g.lineWidth=2;g.strokeRect(vx-dw/2,by1-dh,dw,dh);
    g.fillStyle='rgba(60,140,80,.35)';g.fillRect(vx-dw*.35,by1-dh-bh*.09,dw*.7,bh*.06);g.fillStyle='rgba(150,230,170,.5)';g.font=`${Math.max(8,bh*.045)}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText('EXIT',vx,by1-dh-bh*.06);
    g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.5;
    for(let i=0;i<=10;i++){g.beginPath();g.moveTo(W*i/10,H);g.lineTo(bx0+bw*i/10,by1);g.stroke()}
    for(let k=1;k<8;k++){const tt=Math.pow(k/8,.6),y=lerp(H,by1,tt);g.beginPath();g.moveTo(lerp(0,bx0,tt),y);g.lineTo(lerp(W,bx1,tt),y);g.stroke()}
    const door=(left,a,c,col)=>{const P=tt=>[left?lerp(0,bx0,tt):lerp(W,bx1,tt),lerp(0,by0,tt),lerp(H,by1,tt)];const[xa,ta,ba]=P(a),[xc,tc,bc]=P(c);poly(g,[[xa,lerp(ba,ta,.72)],[xc,lerp(bc,tc,.72)],[xc,bc],[xa,ba]],col)};
    door(true,.22,.42,'#101311');door(false,.3,.5,'#0e110f');door(true,.62,.74,'#0c0e0d');door(false,.68,.78,'#0b0d0c');
    const r=rng32(1313);
    for(let i=0;i<46;i++){const x=r()*W,y=r()*H,rr=10+r()*60,gg=g.createRadialGradient(x,y,0,x,y,rr);gg.addColorStop(0,'rgba(0,0,0,.3)');gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-rr,y-rr,rr*2,rr*2)}
    for(let i=0;i<18;i++){const x=r()<.5?r()*bx0*.9:W-r()*(W-bx1)*.9,y=H*(.08+r()*.3);g.strokeStyle='rgba(110,34,28,.42)';g.lineWidth=1+r()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*4,y+20+r()*80);g.stroke()}
    [.3,.62].forEach(tt=>{const y=lerp(0,by0,tt);g.strokeStyle='#0b0b0d';g.lineWidth=1.5;g.beginPath();g.moveTo(vx,y-H*.06*(1-tt));g.lineTo(vx,y);g.stroke();g.fillStyle='#2b2a24';g.beginPath();g.arc(vx,y+4*(1-tt)+2,6*(1-tt)+2,0,7);g.fill()});
  }
  function layout(){const fs=Math.max(17,Math.min(34,W/24));ctx.font=`${fs}px Creepster, Impact, fantasy`;words.forEach(w=>{const m=ctx.measureText(w.w.w).width;w.fs=fs;w.bw=m+18;w.bh=fs*1.5;w.x=Math.max(w.bw/2+8,Math.min(W-w.bw/2-8,w.sx*W));w.y=w.sy*H})}
  function place(list){const sl=shuffle(SLOTS).slice(0,list.length);words=list.map((w,k)=>({w,sx:sl[k][0],sy:sl[k][1],rot:(sl[k][0]<.4?-.07:sl[k][0]>.6?.07:0)+(Math.random()-.5)*.08,dead:false}));layout()}
  function size(){W=Math.max(1,A.clientWidth);H=Math.max(1,A.clientHeight);dpr=Math.min(2,devicePixelRatio||1);C.width=W*dpr;C.height=H*dpr;buildBg();layout();if(!lx){lx=W*.3;ly=H*.5}}
  function newRound(){target=pick(WORDS.filter(w=>w!==target&&/^[a-z]+$/.test(w.w)),1)[0];place(shuffle([target,...pick(WORDS.filter(w=>w!==target&&/^[a-z]+$/.test(w.w)),4)]));$('#crT',b).textContent=target.vi;rLen=Math.max(8,14-score*.6);rt=rLen}
  function wg(){const{vx,bw,bh,by1}=geo,k=1-cs/6,e=k*k*.7+k*.3,h=lerp(bh*.72,H*1.32,e),foot=lerp(by1,H*1.16,e),half=lerp(bw/2,W/2,e)*.55;return{x:vx+wx*half*2,foot,h}}
  function wBox(){const g=wg();return{x0:g.x-g.h*.11,x1:g.x+g.h*.11,y0:g.foot-g.h*.97,y1:g.foot-g.h*.62}}
  function hud(){$('#crB',b).textContent=Math.round(bat)+'%';$('#crS',b).textContent=`${score}/${WIN}`;$('#crD',b).textContent=step+' bước';$('#crTime',b).style.width=Math.max(0,rt/rLen*100)+'%';$('#crW',b).disabled=!run||bat<15}
  function note(m){const n=$('#crN',b);n.textContent=m;n.classList.remove('on');void n.offsetWidth;n.classList.add('on')}
  function flash(c){flashC=c;flashT=.35}
  function events(dt){
    if(ev.black>0){ev.black-=dt;if(ev.black<=0){HX.breath(false);wxT=(Math.random()-.5)*.7;tw=.6;gl=.4;
      if(step>2&&Math.random()<.45){step--;HX.stinger();note('Khi đèn sáng lại, cô ta đã ở gần hơn...')}else{HX.crack();note('Cô ta đã đổi chỗ...')}ev.nBlack=t+15+Math.random()*13}return}
    if(ev.bulb>0)ev.bulb-=dt;
    if(t>ev.nBulb){ev.bulb=.55;ev.nBulb=t+6+Math.random()*9;HX.buzz()}
    if(t>ev.nBlack&&score>=1){ev.black=1.3+Math.random()*.9;HX.breath(true);HX.click();return}
    if(t>ev.nWrit){ev.writ={txt:pick(WRIT,1)[0],x:Math.random()<.5?.07+Math.random()*.15:.78+Math.random()*.15,y:.18+Math.random()*.5,life:5};ev.nWrit=t+9+Math.random()*10}
    if(ev.writ){ev.writ.life-=dt;if(ev.writ.life<=0)ev.writ=null}
    if(t>ev.nTw){tw=(Math.random()<.5?-1:1)*(.35+Math.random()*.3);ev.nTw=t+2.5+Math.random()*5;HX.crack()}
    if(step<=3&&t>ev.nHand){ev.hand=2.2;ev.side=Math.random()<.5?-1:1;ev.nHand=t+12+Math.random()*10;HX.creak()}
    if(ev.hand>0)ev.hand-=dt;
    if(jc.checked&&step<=2&&t>ev.nFace&&Math.random()<.006){ev.face=.12;ev.nFace=t+16;HX.stinger();S.stats.scares++}
    if(ev.face>0)ev.face-=dt;
    if(t>ev.nKnock){HX.knock(2+(Math.random()*3|0));ev.nKnock=t+11+Math.random()*12}
    const bx=wBox();stareOn=bat>0&&lx>bx.x0&&lx<bx.x1&&ly>bx.y0&&ly<bx.y1;
    if(stareOn){stare+=dt;if(stare>1.8){stare=0;tw=.9;gl=.6;advance('Bạn nhìn cô ta quá lâu. Cô ta đã thấy bạn...')}}else stare=Math.max(0,stare-dt*.6);
  }
  function draw(dt){
    const g=ctx;g.setTransform(dpr,0,0,dpr,0,0);
    if(shakeT>0){shakeT-=dt;g.translate((Math.random()-.5)*14,(Math.random()-.5)*14)}
    g.drawImage(bg,0,0,W,H);
    if(ev.writ){const wr=ev.writ,a=Math.max(0,Math.min(1,(5-wr.life)/1.2,wr.life/1.2));g.save();g.globalAlpha=a*.9;g.font=`${Math.max(18,W/20)}px Creepster, Impact, fantasy`;g.textAlign='center';g.textBaseline='middle';g.translate(wr.x*W,wr.y*H);g.rotate(wr.x<.5?-.1:.1);g.fillStyle='#7d0f0b';g.fillText(wr.txt,0,0);
      const R=rng32(wr.txt.length*7+3),tw2=g.measureText(wr.txt).width;g.fillStyle='rgba(125,15,11,.85)';for(let i=0;i<10;i++){g.fillRect((R()-.5)*tw2,6,2,(R()*30+8)*Math.min(1,(5-wr.life)/3))}g.restore()}
    g.textAlign='center';g.textBaseline='middle';
    for(const w of words){g.save();g.translate(w.x,w.y);g.rotate(w.rot);g.font=`${w.fs}px Creepster, Impact, fantasy`;g.fillStyle='rgba(120,30,26,.6)';g.fillText(w.w.w,2,3);g.fillStyle=w.dead?'rgba(120,120,110,.45)':'#e8dec6';g.fillText(w.w.w,0,0);
      if(w.dead){g.strokeStyle='rgba(238,109,102,.85)';g.lineWidth=3;g.beginPath();g.moveTo(-w.bw/2+8,0);g.lineTo(w.bw/2-8,0);g.stroke()}g.restore()}
    const q=wg(),tb=.34+tw;
    drawWraith(g,q.x,q.foot,q.h,t,{tilt:tb,eye:.95,reach:Math.max(0,(2.2-cs)/2.2)*.85,mouth:stare/1.8});
    if(ev.hand>0){const p=ev.hand>1.1?(2.2-ev.hand)/1.1:ev.hand/1.1,s=Math.min(W,H)*.6;drawHand(g,ev.side<0?W*.12:W*.88,H+s*.28-p*s*.58,s,ev.side,t)}
    const bulbOn=ev.bulb>0&&Math.sin(ev.bulb*60)>0;
    if(ev.black>0){g.fillStyle='rgba(0,0,0,.993)';g.fillRect(-20,-20,W+40,H+40)}
    else if(bulbOn){g.fillStyle='rgba(2,2,3,.45)';g.fillRect(-20,-20,W+40,H+40)}
    else{const flick=bat<25&&Math.random()<(.14*(1-bat/25)+.02),Rr=bat<=0?0:flick?Math.min(W,H)*.05:Math.min(W,H)*(.13+.24*bat/100);
      if(Rr>0){const dg=g.createRadialGradient(lx,ly,Rr*.15,lx,ly,Rr);dg.addColorStop(0,'rgba(2,2,3,0)');dg.addColorStop(.55,'rgba(2,2,3,.3)');dg.addColorStop(1,'rgba(2,2,3,.975)');g.fillStyle=dg;g.fillRect(-20,-20,W+40,H+40);
        const lg=g.createRadialGradient(lx,ly,0,lx,ly,Rr*.8);lg.addColorStop(0,'rgba(255,230,170,.1)');lg.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=lg;g.fillRect(lx-Rr,ly-Rr,Rr*2,Rr*2)}
      else{g.fillStyle='rgba(2,2,3,.985)';g.fillRect(-20,-20,W+40,H+40)}}
    const[ex,ey]=wraithEye(q.x,q.foot,q.h,t,tb),er=Math.max(1.2,q.h*.004),ea=.55+.45*Math.sin(t*2.3);
    const eg=g.createRadialGradient(ex,ey,0,ex,ey,er*8);eg.addColorStop(0,`rgba(230,240,255,${.35*ea})`);eg.addColorStop(1,'rgba(230,240,255,0)');g.fillStyle=eg;g.fillRect(ex-er*8,ey-er*8,er*16,er*16);
    g.fillStyle=`rgba(250,250,245,${.5+.5*ea})`;g.beginPath();g.arc(ex,ey,er,0,7);g.fill();
    if(run&&(step<=2||stare>0)){const a=Math.max((3-step)/3*(.28+.2*Math.sin(t*6)),stare/1.8*.55),vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(120,0,0,0)');vg.addColorStop(1,`rgba(160,10,10,${a})`);g.fillStyle=vg;g.fillRect(0,0,W,H)}
    if(flashT>0){flashT-=dt;g.fillStyle=flashC.replace('A',Math.max(0,flashT*1.2).toFixed(3));g.fillRect(0,0,W,H)}
    if(ev.face>0&&jc.checked){g.save();g.globalAlpha=.8;drawFace(g,W,H,.4,t);g.restore()}
    if(gl>0){gl-=dt;glitch(g,W,H,6)}
    grain(g,W,H,.32);scan(g,W,H,.12);
    if(run){g.strokeStyle='rgba(255,230,170,.3)';g.lineWidth=1;g.beginPath();g.arc(lx,ly,5,0,7);g.stroke()}
  }
  function frame(ts){
    if(dead)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;t+=dt;
    if(run){
      const k=(isAdmin()||S.owned.includes('lantern'))?.7:1;bat=Math.max(0,bat-dt*1.15*k*(stareOn?1.6:1));
      if(!(ev.black>0))rt-=dt;
      if(rt<=0){rt=rLen;advance('Bạn chần chừ quá lâu. Cô ta bước lại gần...')}
      if(run&&bat<=0){drain+=dt;if(drain>3){drain=0;advance('Bóng tối nuốt lấy bạn...')}}
      hb-=dt;if(hb<=0){HX.thump(.18+(6-step)*.05+(stare>0?.1:0));hb=Math.max(.22,.3+step*.15-(stare>0?.15:0))}
      if(run)events(dt);if(run)hud();
    }
    cs+=(step-cs)*Math.min(1,dt*2.5);wx+=(wxT-wx)*Math.min(1,dt*7);tw*=Math.pow(.03,dt);
    draw(dt);raf=requestAnimationFrame(frame);
  }
  function advance(m){if(!run)return;step--;shakeT=.35;HX.growl();flash('rgba(238,60,50,A)');gl=Math.max(gl,.3);note(m);if(step<=0)caught()}
  function caught(){run=false;HX.drone(false);HX.breath(false);A.classList.remove('playing');$('#crQ',b).hidden=true;try{speechSynthesis.cancel()}catch(e){}
    if(jc.checked)killJs=jumpscare(()=>{killJs=null;over(false)});else{gl=1;setTimeout(()=>{if(!dead)over(false)},700)}}
  function over(won){
    if(dead)return;run=false;HX.drone(false);HX.breath(false);A.classList.remove('playing');$('#crQ',b).hidden=true;hud();
    const xp=won?Math.round(30+score*2+bat/4):score*3,m=$('#crM',b);m.hidden=false;
    m.innerHTML=`<h3 class="spook" style="color:${won?'var(--lime)':'var(--blood)'}">${won?'Bạn đã thoát!':'Cô ta bắt được bạn'}</h3><p style="font-size:19px;font-weight:700">${won?`Thoát ra với ${Math.round(bat)}% pin đèn`:`Bạn tìm đúng ${score}/${WIN} từ`}</p>
      <label class="switch"><input type="checkbox" id="crJ2" ${jc.checked?'checked':''}>Có cảnh hù bất ngờ và âm thanh lớn</label>
      <div class="row center"><button class="btn primary" id="crGo2">${icon('refresh')}Vào lại hành lang</button><button class="btn" data-close>Về trang chính</button></div>`;
    $('#crJ2',b).onchange=e=>{jc.checked=e.target.checked;S.scare=jc.checked;save()};$('#crGo2',b).onclick=start;
    if(won)S.flags.corridorWin=1;
    if(xp>0)addXP(xp,won?'Thoát Corridor 13':'Corridor 13');gameDone('corridor');
  }
  function correct(){score++;step=Math.min(6,step+1);bat=Math.min(100,bat+22);sfx('ok');flash('rgba(166,201,120,A)');note(`${target.w} ${target.ipa} = ${target.vi}`);if(score>=WIN){flash('rgba(255,240,200,A)');over(true)}else newRound()}
  function start(){ensureAudio();bat=100;step=6;cs=6;score=0;target=null;hb=.5;drain=0;stare=0;wx=wxT=0;run=true;
    ev={black:0,bulb:0,hand:0,face:0,writ:null,nBulb:t+4,nBlack:t+16,nWrit:t+6,nTw:t+3,nHand:t+8,nFace:t+20,nKnock:t+9};
    $('#crM',b).hidden=true;$('#crQ',b).hidden=false;A.classList.add('playing');newRound();hud();HX.drone(true);note('Có thứ gì đó ở cuối hành lang...')}
  const pos=e=>{const r=C.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  C.addEventListener('pointermove',e=>{[lx,ly]=pos(e)});
  C.addEventListener('pointerdown',e=>{[lx,ly]=pos(e);if(!run||ev.black>0)return;const hit=words.find(w=>!w.dead&&Math.abs(lx-w.x)<w.bw/2&&Math.abs(ly-w.y)<w.bh/2);if(!hit)return;
    if(hit.w===target)correct();else{hit.dead=true;sfx('bad');advance(`"${hit.w.w}" nghĩa là ${hit.w.vi}. Cô ta bước lại gần...`)}});
  $('#crGo',b).onclick=start;
  $('#crW',b).onclick=()=>{if(!run||bat<15)return;bat-=15;whisperTTS(target.w);note('Có tiếng thì thầm từ bóng tối...')};
  const ro=new ResizeObserver(()=>size());ro.observe(A);size();raf=requestAnimationFrame(frame);
  return()=>{dead=true;run=false;cancelAnimationFrame(raf);ro.disconnect();HX.drone(false);HX.breath(false);killJs&&killJs()};
}};

/* =============== Haunted house: Blackwood =============== */
const ROOMV={chandelier:['đèn chùm','/ˌʃæn.dəˈlɪər/'],portrait:['bức chân dung','/ˈpɔː.trɪt/'],'grandfather clock':['đồng hồ quả lắc','/ˈɡræn.fɑː.ðə klɒk/'],staircase:['cầu thang','/ˈsteə.keɪs/'],rug:['tấm thảm','/rʌɡ/'],'coat rack':['giá treo áo','/ˈkəʊt ræk/'],
 bookshelf:['giá sách','/ˈbʊk.ʃelf/'],globe:['quả địa cầu','/ɡləʊb/'],armchair:['ghế bành','/ˈɑːm.tʃeər/'],fireplace:['lò sưởi','/ˈfaɪə.pleɪs/'],candlestick:['chân nến','/ˈkæn.dəl.stɪk/'],typewriter:['máy đánh chữ','/ˈtaɪpˌraɪ.tər/'],
 stove:['bếp lò','/stəʊv/'],kettle:['ấm đun nước','/ˈket.əl/'],cupboard:['tủ chén','/ˈkʌb.əd/'],jar:['cái lọ','/dʒɑːr/'],broom:['cái chổi','/bruːm/'],plate:['cái đĩa','/pleɪt/'],
 cradle:['cái nôi','/ˈkreɪ.dəl/'],doll:['búp bê','/dɒl/'],'rocking horse':['ngựa bập bênh','/ˈrɒk.ɪŋ hɔːs/'],'music box':['hộp nhạc','/ˈmjuː.zɪk bɒks/'],mirror:['cái gương','/ˈmɪr.ər/'],'teddy bear':['gấu bông','/ˈted.i beər/'],
 trunk:['cái rương','/trʌŋk/'],mannequin:['ma-nơ-canh','/ˈmæn.ə.kɪn/'],cobweb:['mạng nhện','/ˈkɒb.web/'],lantern:['đèn lồng','/ˈlæn.tən/'],'rocking chair':['ghế bập bênh','/ˈrɒk.ɪŋ tʃeər/'],ladder:['cái thang','/ˈlæd.ər/']};
const HOBJ={
 chandelier:[100,70,(()=>{let s='<path d="M50 0v18" stroke="#3a3530" stroke-width="2"/><path d="M12 40 Q50 66 88 40" fill="none" stroke="#b8933f" stroke-width="4"/><path d="M28 34 Q50 50 72 34" fill="none" stroke="#b8933f" stroke-width="3"/><ellipse cx="50" cy="28" rx="7" ry="11" fill="#b8933f"/><circle cx="50" cy="45" r="4" fill="#8a6c2a"/>';[[12,40],[30,48],[50,53],[70,48],[88,40]].forEach(([x,y])=>{s+=`<rect x="${x-2.5}" y="${y-12}" width="5" height="12" fill="#e9e1c8"/><path class="flame" d="M${x} ${y-12} q-3 -5 0 -10 q3 5 0 10z" fill="#f6b73c"/>`});return s})()],
 portrait:[60,80,'<rect x="1" y="1" width="58" height="78" rx="3" fill="#b8933f"/><rect x="5" y="5" width="50" height="70" fill="#7c6430"/><rect x="8" y="8" width="44" height="64" fill="#231a14"/><path d="M12 72 Q30 44 48 72z" fill="#2f2a2a"/><ellipse cx="30" cy="34" rx="10.5" ry="13.5" fill="#c9bfa6"/><path d="M18.5 33 Q19 17 30 17 Q41 17 41.5 33 Q40 22 30 22 Q20 22 18.5 33z" fill="#140e0b"/><g class="pe"><circle cx="26" cy="34" r="1.7" fill="#140e0b"/><circle cx="34" cy="34" r="1.7" fill="#140e0b"/></g><path d="M27 41 q3 1.5 6 0" stroke="#5a4a40" stroke-width="1" fill="none"/>'],
 'grandfather clock':[40,110,'<path d="M4 22 Q20 2 36 22z" fill="#2b1c12"/><rect x="7" y="20" width="26" height="84" fill="#4a3121"/><rect x="4" y="102" width="32" height="8" fill="#2b1c12"/><circle cx="20" cy="31" r="10" fill="#e5dcc3" stroke="#b8933f" stroke-width="2"/><path d="M20 31v-7M20 31l5 3" stroke="#222" stroke-width="1.5" stroke-linecap="round"/><rect x="12" y="46" width="16" height="50" fill="#1c130c"/><g class="pend"><path d="M20 46v34" stroke="#b8933f" stroke-width="1.2"/><circle cx="20" cy="84" r="4.5" fill="#b8933f"/></g>'],
 staircase:[100,80,(()=>{let s='<path d="M0 80h100V0H86v12H72v12H58v12H44v12H30v12H16v12H0z" fill="#3a2717"/><path d="M0 72h16v-12h14v-12h14v-12h14v-12h14v-12h14V0" stroke="#24180f" stroke-width="2" fill="none"/>';[8,23,37,51,65,79].forEach(x=>{const top=x<16?72:x<30?60:x<44?48:x<58?36:x<72?24:12,ry=64-(x-4)*64/86;s+=`<path d="M${x} ${top}V${ry.toFixed(1)}" stroke="#7c6430" stroke-width="1.6"/>`});return s+'<path d="M4 64 L90 0" stroke="#b8933f" stroke-width="2.6"/>'})()],
 rug:[100,30,'<ellipse cx="50" cy="15" rx="48" ry="13" fill="#5e1f22"/><ellipse cx="50" cy="15" rx="38" ry="9" fill="none" stroke="#b8933f" stroke-width="1.5"/><ellipse cx="50" cy="15" rx="20" ry="4.5" fill="#7a2c2c"/>'],
 'coat rack':[40,110,'<path d="M20 8v96" stroke="#2b1c12" stroke-width="3"/><path d="M6 109 L20 98 L34 109" stroke="#2b1c12" stroke-width="3" fill="none"/><path d="M20 14 l-9 -5 M20 14 l9 -5" stroke="#2b1c12" stroke-width="2.5" stroke-linecap="round"/><path d="M11 12 Q4 32 6 66 L18 70 Q16 40 20 16 Q24 40 22 70 L34 66 Q36 32 29 12 Q20 18 11 12z" fill="#2c2b33"/><path d="M12 8 h16 l-2 -7 h-12z" fill="#151418"/><path d="M9 8h22" stroke="#151418" stroke-width="2"/>'],
 bookshelf:[70,100,(()=>{const R=rng32(5);let s='<rect width="70" height="100" fill="#3a2717"/><rect x="3" y="3" width="64" height="94" fill="#1d130c"/>';const cols=['#6e2b2b','#2f4a3a','#7c6430','#3b3552','#5a3d2b','#8a7a5a','#2a3a4a'];[[5,26],[29,50],[53,74],[77,96]].forEach(([y0,y1])=>{let x=5;while(x<62){const w=3+R()*4,h=(y1-y0)*(.7+R()*.3);if(x+w>65)break;s+=`<rect x="${x.toFixed(1)}" y="${(y1-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${cols[R()*cols.length|0]}"/>`;x+=w+.6}s+=`<rect x="3" y="${y1}" width="64" height="3" fill="#3a2717"/>`});return s})()],
 globe:[50,80,'<path d="M25 48v18M12 78h26M25 66l-10 12M25 66l10 12" stroke="#2b1c12" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="28" r="19" fill="#4d6e62"/><path d="M12 22 q6 -8 13 -2 q4 7 -3 11 q-8 2 -10 -9zM28 32 q8 -4 10 4 q-2 8 -9 6zM30 12 q5 -2 7 3 q-3 3 -7 -3z" fill="#b29b62"/><path d="M5 30 A20 20 0 0 0 45 26" fill="none" stroke="#b8933f" stroke-width="2.4"/>'],
 armchair:[80,80,'<path d="M14 10 Q40 -4 66 10 L66 52 H14z" fill="#5e1f22"/><circle cx="30" cy="20" r="1.4" fill="#3a1012"/><circle cx="40" cy="16" r="1.4" fill="#3a1012"/><circle cx="50" cy="20" r="1.4" fill="#3a1012"/><circle cx="35" cy="32" r="1.4" fill="#3a1012"/><circle cx="45" cy="32" r="1.4" fill="#3a1012"/><path d="M12 66v13M68 66v13M24 66v13M56 66v13" stroke="#2b1c12" stroke-width="3"/><rect x="16" y="48" width="48" height="18" rx="4" fill="#6d2629"/><rect x="4" y="34" width="16" height="32" rx="7" fill="#4d191c"/><rect x="60" y="34" width="16" height="32" rx="7" fill="#4d191c"/>'],
 fireplace:[100,80,'<rect x="0" y="6" width="100" height="74" fill="#59534d"/><path d="M0 22h100M0 38h100M0 54h100M0 70h100M20 6v16M50 6v16M80 6v16M35 22v16M65 22v16M12 38v16M88 38v16" stroke="#3f3a35" stroke-width="1.5"/><rect x="-2" y="0" width="104" height="9" fill="#3d3833"/><path d="M22 80V40 Q50 20 78 40V80z" fill="#120c09"/><g class="fire"><path d="M36 80 Q32 62 43 52 Q43 64 50 60 Q48 46 58 40 Q58 56 64 62 Q68 72 63 80z" fill="#e8742a"/><path d="M43 80 Q41 68 50 62 Q52 70 56 68 Q60 74 56 80z" fill="#f8c24a"/></g><path d="M30 78h40" stroke="#2a1a10" stroke-width="4"/>'],
 candlestick:[30,80,'<path d="M6 78h18l-4 -7h-10z" fill="#b8933f"/><path d="M13 71V42h4v29z" fill="#b8933f"/><ellipse cx="15" cy="42" rx="9" ry="3" fill="#b8933f"/><rect x="11" y="18" width="8" height="24" fill="#ece3cc"/><path d="M11 22 q-2 4 0 8" stroke="#d8cdb0" stroke-width="1.5" fill="none"/><path class="flame" d="M15 18 q-5 -8 0 -16 q5 8 0 16z" fill="#f6b73c"/>'],
 typewriter:[80,60,(()=>{let s='<rect x="24" y="2" width="32" height="26" fill="#e5dcc3"/><path d="M28 9h22M28 14h18M28 19h20" stroke="#9a8f78" stroke-width="1"/><path d="M8 30 h64 l6 26 H2z" fill="#2a2a2e"/><rect x="12" y="25" width="56" height="7" rx="3.5" fill="#141416"/>';[40,46,52].forEach((y,r)=>{for(let x=14+r*2;x<68-r*2;x+=6)s+=`<circle cx="${x}" cy="${y}" r="1.8" fill="#d8d2c0"/>`});return s})()],
 stove:[80,80,'<rect x="0" y="12" width="80" height="6" fill="#1b1b1d"/><rect x="4" y="18" width="72" height="60" rx="2" fill="#2d2d30"/><rect x="14" y="32" width="52" height="34" rx="2" fill="#1a1a1c" stroke="#77746a" stroke-width="2"/><rect x="22" y="40" width="36" height="16" fill="#5a2410"/><circle cx="18" cy="24" r="2.4" fill="#77746a"/><circle cx="30" cy="24" r="2.4" fill="#77746a"/><circle cx="62" cy="24" r="2.4" fill="#77746a"/>'],
 kettle:[60,50,'<path d="M48 34 Q60 28 57 16" stroke="#6f6c63" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 48 Q5 30 18 20 h24 Q55 30 48 48z" fill="#77746a"/><path d="M18 28 Q30 24 42 28" stroke="#9a978c" stroke-width="2" fill="none"/><path d="M20 20 Q30 2 40 20" stroke="#2b2b2b" stroke-width="3" fill="none"/><ellipse cx="30" cy="20" rx="7" ry="2.2" fill="#5a5850"/>'],
 cupboard:[70,100,'<rect width="70" height="100" fill="#4a3121"/><rect x="5" y="5" width="28" height="46" fill="#1c140e"/><rect x="37" y="5" width="28" height="46" fill="#1c140e"/><path d="M7 26h24M39 26h24" stroke="#4a3121" stroke-width="2"/><circle cx="13" cy="19" r="4.5" fill="#d9d0b8"/><circle cx="23" cy="19" r="4.5" fill="#d9d0b8"/><rect x="42" y="14" width="5" height="11" fill="#7f9aa0"/><rect x="50" y="12" width="5" height="13" fill="#7f9aa0"/><rect x="5" y="56" width="28" height="40" fill="#3a2717"/><rect x="37" y="56" width="28" height="40" fill="#3a2717"/><circle cx="30" cy="76" r="1.8" fill="#b8933f"/><circle cx="40" cy="76" r="1.8" fill="#b8933f"/>'],
 jar:[40,50,'<rect x="10" y="2" width="20" height="7" rx="1" fill="#6b4a2a"/><path d="M8 10 h24 q4 0 4 6 v28 q0 6 -6 6 h-20 q-6 0 -6 -6 v-28 q0 -6 4 -6z" fill="rgba(140,170,160,.45)" stroke="#9fb4b8" stroke-width="1.5"/><circle cx="16" cy="34" r="5" fill="#e8e3d0"/><circle cx="17" cy="35" r="2" fill="#3a6a4a"/><circle cx="26" cy="39" r="5" fill="#e8e3d0"/><circle cx="25" cy="40" r="2" fill="#3a6a4a"/><circle cx="21" cy="24" r="4.5" fill="#e8e3d0"/><circle cx="22" cy="24" r="1.8" fill="#3a6a4a"/>'],
 broom:[30,110,'<path d="M15 0V74" stroke="#6b4a2a" stroke-width="3"/><path d="M5 109 Q8 86 11 74 h8 Q22 86 25 109z" fill="#b29b62"/><path d="M10 80h10" stroke="#5a3d2b" stroke-width="2.5"/><path d="M9 92l-2 16M13 92l-1 16M17 92l1 16M21 92l2 16" stroke="#8a744a" stroke-width="1"/>'],
 plate:[50,50,'<circle cx="25" cy="25" r="23" fill="#d9d0b8"/><circle cx="25" cy="25" r="20" fill="none" stroke="#8aa0b8" stroke-width=".8"/><circle cx="25" cy="25" r="14" fill="none" stroke="#8aa0b8" stroke-width="2"/><path d="M25 15 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#8aa0b8" opacity=".6"/>'],
 cradle:[80,70,'<path d="M4 64 Q40 78 76 64" stroke="#4a3121" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 56v8M64 56v8" stroke="#4a3121" stroke-width="3"/><path d="M10 22 H70 L64 56 H16z" fill="#c9bfa6"/><path d="M20 24v30M28 24v30M36 24v30M44 24v30M52 24v30M60 24v30" stroke="#a59b84" stroke-width="2"/><path d="M10 22 Q12 2 36 4 L36 22z" fill="#9e957f"/><path d="M8 22h64" stroke="#7d745f" stroke-width="3"/>'],
 doll:[40,70,'<path d="M8 68 L14 32 H26 L32 68z" fill="#7a3346"/><path d="M8 68h24" stroke="#e8dccb" stroke-width="2"/><path d="M14 36 L5 52M26 36 L35 52" stroke="#e8dccb" stroke-width="3.5" stroke-linecap="round"/><circle cx="20" cy="19" r="11" fill="#e8dccb"/><path d="M9 18 Q9 5 20 6 Q31 5 31 18 Q31 32 34 40 L28 30 Q30 12 20 12 Q10 12 12 30 L6 40 Q9 32 9 18z" fill="#4a2c18"/><circle cx="16" cy="20" r="2.2" fill="#111"/><circle cx="24" cy="20" r="2.2" fill="#111"/><path d="M17 25 q3 2 6 0" stroke="#8a3a3a" stroke-width="1.2" fill="none"/><path d="M24 10 L21 16 L24 19 L22 24" stroke="#5a5048" stroke-width=".8" fill="none"/>'],
 'rocking horse':[90,70,'<path d="M4 62 Q45 78 86 62" stroke="#4a3121" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 36 L22 64M36 38 L34 66M54 38 L56 66M62 36 L68 64" stroke="#c9bfa6" stroke-width="4" stroke-linecap="round"/><ellipse cx="45" cy="32" rx="24" ry="11" fill="#d9d0b8"/><path d="M62 30 L70 8 Q78 4 84 10 L80 18 L72 22 L68 34z" fill="#d9d0b8"/><path d="M68 8 Q60 14 62 28 L66 28 Q66 16 72 10z" fill="#5a3d2b"/><circle cx="76" cy="11" r="1.6" fill="#111"/><path d="M38 22 h16 v10 h-16z" fill="#7a2c2c"/><path d="M22 30 Q12 34 14 48" stroke="#5a3d2b" stroke-width="4" fill="none" stroke-linecap="round"/>'],
 'music box':[60,50,'<path d="M4 22 L10 2 H62 L56 22z" fill="#4d191c"/><path d="M12 6 H58 L54 20 H8z" fill="#2d0e10"/><rect x="4" y="22" width="52" height="26" rx="2" fill="#5e1f22"/><path d="M4 28h52M4 42h52" stroke="#b8933f" stroke-width="1.5"/><path d="M30 22 v-9" stroke="#e8dccb" stroke-width="1.4"/><circle cx="30" cy="9" r="2.5" fill="#e8dccb"/><path d="M24 15 h12 L30 11z" fill="#e8a0b0"/><path d="M56 34 h4 v-6" stroke="#b8933f" stroke-width="2" fill="none"/>'],
 mirror:[50,80,'<ellipse cx="25" cy="40" rx="24" ry="39" fill="#b8933f"/><ellipse cx="25" cy="40" rx="19" ry="33" fill="#7d9296"/><path d="M14 20 Q18 14 24 12" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none"/><g class="mg" opacity="0"><path d="M13 30 Q25 14 37 30 L38 70 L12 70z" fill="#0a0a0a"/><ellipse cx="25" cy="34" rx="7.5" ry="10" fill="#dfe1d9"/><ellipse cx="22.3" cy="33" rx="1.8" ry="2.4" fill="#000"/><ellipse cx="27.7" cy="33" rx="1.8" ry="2.4" fill="#000"/><ellipse cx="25" cy="40" rx="1.8" ry="2.6" fill="#1a1a1a"/><path d="M15 26 Q20 30 19 46M35 26 Q30 30 31 46M21 24 Q22 34 22 40" stroke="#050505" stroke-width="1.2" fill="none"/></g>'],
 'teddy bear':[50,60,'<circle cx="13" cy="10" r="6" fill="#7a5534"/><circle cx="37" cy="10" r="6" fill="#7a5534"/><ellipse cx="25" cy="42" rx="15" ry="16" fill="#7a5534"/><ellipse cx="25" cy="45" rx="8" ry="9" fill="#a07a52"/><path d="M12 36 Q4 40 6 48M38 36 Q46 40 44 48" stroke="#7a5534" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="25" cy="18" r="12" fill="#7a5534"/><ellipse cx="25" cy="22" rx="5" ry="4" fill="#a07a52"/><circle cx="25" cy="21" r="1.5" fill="#111"/><circle cx="20" cy="15" r="2" fill="#111"/><path d="M28 13l4 4M32 13l-4 4" stroke="#111" stroke-width="1.3"/><path d="M25 30 v26" stroke="#3a2a1a" stroke-width=".8" stroke-dasharray="2 2"/>'],
 trunk:[80,50,'<rect x="2" y="16" width="76" height="32" rx="2" fill="#4a3121"/><path d="M2 18 Q40 -4 78 18z" fill="#3a2717"/><path d="M14 8v40M66 8v40" stroke="#77746a" stroke-width="4"/><path d="M2 18h76" stroke="#2b1c12" stroke-width="2"/><rect x="35" y="16" width="10" height="12" rx="1" fill="#b8933f"/><circle cx="40" cy="22" r="1.6" fill="#2b1c12"/>'],
 mannequin:[40,110,'<path d="M20 58v46M6 108h28" stroke="#2b1c12" stroke-width="3" stroke-linecap="round"/><rect x="17" y="2" width="6" height="8" rx="2" fill="#a89f88"/><path d="M8 14 Q20 6 32 14 L29 30 Q35 44 31 60 H9 Q5 44 11 30z" fill="#c9bfa6"/><path d="M20 12 v46" stroke="#a89f88" stroke-width="1"/><path d="M10 40 Q20 44 30 40" stroke="#a89f88" stroke-width="1" fill="none"/>'],
 cobweb:[60,60,'<g stroke="rgba(225,225,215,.6)" stroke-width=".9" fill="none"><path d="M0 0 L60 8M0 0 L52 30M0 0 L36 50M0 0 L14 60M0 0 L4 60"/><path d="M12 2 Q10 8 10 12 Q6 12 3 14"/><path d="M26 4 Q22 14 20 22 Q12 24 7 28"/><path d="M40 6 Q34 20 30 34 Q18 38 10 44"/><path d="M54 8 Q46 26 40 44 Q24 50 12 58"/></g><circle cx="38" cy="40" r="2.5" fill="#111"/><path d="M38 40 l-5 -3M38 40 l5 -3M38 40 l-5 3M38 40 l5 3" stroke="#111" stroke-width=".8"/>'],
 lantern:[40,60,'<circle cx="20" cy="5" r="4" fill="none" stroke="#3a3530" stroke-width="2"/><path d="M8 15 h24 l-4 -6 h-16z" fill="#2b2b2b"/><rect x="10" y="15" width="20" height="32" fill="rgba(246,190,80,.6)" stroke="#2b2b2b" stroke-width="2"/><path class="flame" d="M20 22 q-4 8 0 16 q4 -8 0 -16z" fill="#fff0b0"/><path d="M20 15v32M10 31h20" stroke="#2b2b2b" stroke-width="1.2"/><path d="M6 47 h28 v6 h-28z" fill="#2b2b2b"/>'],
 'rocking chair':[70,90,'<path d="M2 84 Q36 96 68 80" stroke="#2b1c12" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 60 L10 86M50 60 L56 84" stroke="#3a2717" stroke-width="3.5"/><path d="M14 4 h22 l-1 52 h-20z" fill="#4a3121"/><path d="M20 10v40M25 10v40M30 10v40" stroke="#2b1c12" stroke-width="2"/><path d="M12 54 h46 l-4 8 h-40z" fill="#3a2717"/><path d="M14 40 Q30 36 56 40" stroke="#3a2717" stroke-width="3" fill="none"/>'],
 ladder:[40,110,(()=>{let s='<path d="M8 2 L4 108M32 2 L36 108" stroke="#5a3d2b" stroke-width="3.5" stroke-linecap="round"/>';for(let y=14;y<108;y+=14)s+=`<path d="M${(8-y*.0377).toFixed(1)} ${y}H${(32+y*.0377).toFixed(1)}" stroke="#5a3d2b" stroke-width="3"/>`;return s})()]
};
const WALLS={hall:'radial-gradient(circle at 50% 50%,rgba(255,220,180,.06) 0 16%,transparent 17%) 0 0/46px 46px,repeating-linear-gradient(90deg,rgba(0,0,0,.18) 0 2px,transparent 2px 46px),linear-gradient(#3a2c26,#221814)',
 library:'repeating-linear-gradient(90deg,rgba(0,0,0,.22) 0 3px,transparent 3px 30px),linear-gradient(#26332c,#141b17)',
 kitchen:'linear-gradient(rgba(0,0,0,.25) 1px,transparent 1px) 0 0/26px 26px,linear-gradient(90deg,rgba(0,0,0,.25) 1px,transparent 1px) 0 0/26px 26px,linear-gradient(#57513f,#2b281f)',
 nursery:'repeating-linear-gradient(90deg,rgba(190,130,140,.12) 0 14px,transparent 14px 28px),linear-gradient(#4a3a3c,#281e20)',
 attic:'repeating-linear-gradient(90deg,rgba(0,0,0,.35) 0 2px,transparent 2px 9%),linear-gradient(#3a2a1c,#1a120b)'};
const ROOMS=[
 {id:'hall',n:'Sảnh chính',en:'The Grand Hall',win:[60,9,10,32],objs:[['staircase',12,76,22],['portrait',27,50,8],['chandelier',48,32,18],['coat rack',70,76,6],['grandfather clock',85,76,6],['rug',50,92,30]]},
 {id:'library',n:'Thư viện',en:'The Library',win:[44,9,10,30],objs:[['bookshelf',14,76,16],['globe',34,80,7],['typewriter',42,93,9],['armchair',57,86,14],['fireplace',82,72,20],['candlestick',76,44,3]]},
 {id:'kitchen',n:'Nhà bếp',en:'The Kitchen',win:[52,8,10,28],objs:[['stove',24,76,16],['kettle',20,52.5,7],['plate',42,40,6],['broom',50,82,4],['cupboard',72,72,15],['jar',88,82,4.5]]},
 {id:'nursery',n:'Phòng trẻ em',en:'The Nursery',win:[56,8,12,32],objs:[['mirror',12,58,7],['cradle',30,88,16],['teddy bear',44,94,5],['doll',52,86,5],['rocking horse',72,88,14],['music box',89,90,6]]},
 {id:'attic',n:'Gác mái',en:'The Attic',win:[36,8,9,16,1],objs:[['cobweb',5,18,10],['ladder',11,86,6],['trunk',27,90,15],['mannequin',50,84,6],['lantern',70,32,4],['rocking chair',82,86,12]]}
];
const KEYSVG='<svg viewBox="0 0 60 30" aria-hidden="true"><circle cx="12" cy="15" r="9" fill="none" stroke="#e8c45a" stroke-width="4"/><path d="M21 15h34M46 15v8M52 15v6" stroke="#e8c45a" stroke-width="4" stroke-linecap="round"/></svg>';
VIEWS.haunted={title:'Dinh thự Blackwood',sub:'Nhà ma · tìm đồ vật theo tên tiếng Anh để thoát ra',ic:'house',render(b){
  const MAXS=5+((isAdmin()||S.owned.includes('amulet'))?1:0);
  let ri=0,san=MAXS,targets=[],ti=0,run=false,dead=false,busy=false,timers=[],raf=0,lastJump=-1e9,lastEv='',killJs=null;
  b.innerHTML=`<div class="hud"><span class="stat">Phòng<b id="hhR">1/${ROOMS.length}</b></span><span class="stat hot">Tinh thần<b id="hhS"></b></span><span class="hh-target">Tìm: <b id="hhT">…</b><button class="icon-btn" id="hhSay" aria-label="Nghe từ" style="width:30px;height:30px">${icon('volume')}</button></span><label class="switch"><input type="checkbox" id="hhJ">Hù bất ngờ</label></div>
   <div class="hh" id="hh"><div class="wall" id="hhWall"></div><div class="base"></div><div class="floor"></div><div id="hhObjs"></div><div class="scrawl" id="hhScr"></div><div class="light"></div><canvas class="fx" id="hhFx"></canvas><div class="black" id="hhB"></div>
     <div class="ban" id="hhBan"><span id="hhBanE"></span><b id="hhBanV"></b></div>
     <div class="amsg" id="hhM"><h3 class="spook">Dinh thự Blackwood</h3><p class="muted" style="max-width:50ch">Bạn bị nhốt trong một ngôi nhà ma có 5 căn phòng. Mỗi phòng, hãy tìm 3 đồ vật theo tên tiếng Anh để lấy chìa khóa. Chạm sai sẽ mất tinh thần. Và ngôi nhà này... không thích người lạ.</p><button class="btn primary" id="hhGo">Mở cửa bước vào</button></div></div>
   <p class="small muted">Đọc tên đồ vật tiếng Anh ở trên rồi chạm vào đúng món trong phòng. Bấm loa để nghe phát âm. Mỗi phòng vượt qua giúp hồi 1 điểm tinh thần.</p>`;
  const room=$('#hh',b),fx=$('#hhFx',b),fg=fx.getContext('2d'),jc=$('#hhJ',b);
  jc.checked=S.scare!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches;jc.onchange=()=>{S.scare=jc.checked;save()};
  const T=(fn,ms)=>{const id=setTimeout(fn,ms);timers.push(id);return id};
  const objEl=k=>$(`.obj[data-k="${k}"]`,room);
  function hud(){$('#hhR',b).textContent=`${ri+1}/${ROOMS.length}`;$('#hhS',b).textContent='♥'.repeat(Math.max(0,san))+'♡'.repeat(Math.max(0,MAXS-san));$('#hhT',b).textContent=ti<targets.length?targets[ti]:'chìa khóa'}
  function banner(v,e){$('#hhBanE',b).textContent=e;$('#hhBanV',b).textContent=v;const bn=$('#hhBan',b);bn.classList.add('on');T(()=>bn.classList.remove('on'),2200)}
  function loadRoom(){
    const R=ROOMS[ri];$('#hhWall',b).style.background=WALLS[R.id];
    const[wl,wt,ww,wh,rnd]=R.win;
    $('#hhObjs',b).innerHTML=`<div class="win ${rnd?'round':''}" style="left:${wl}%;top:${wt}%;width:${ww}%;height:${wh}%"></div>`+R.objs.map(([k,x,y,w])=>{const[vw,vh,inner]=HOBJ[k];return `<button class="obj" data-k="${k}" style="left:${x}%;top:${y}%;width:${w}%" aria-label="Một đồ vật trong phòng"><svg viewBox="0 0 ${vw} ${vh}" aria-hidden="true">${inner}</svg></button>`}).join('');
    targets=pick(R.objs.map(o=>o[0]),3);ti=0;hud();banner(R.n,R.en);T(()=>speak(targets[0]),900);
  }
  function size(){const r=room.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);fx.width=Math.max(1,r.width*d);fx.height=Math.max(1,r.height*d);fg.setTransform(d,0,0,d,0,0);return r}
  function anim(dur,fn){return new Promise(res=>{const r=size(),t0=performance.now();cancelAnimationFrame(raf);const st=now=>{if(dead){res();return}const k=Math.min(1,(now-t0)/dur);fg.clearRect(0,0,r.width,r.height);fn(k,now/1000,r.width,r.height);if(k<1)raf=requestAnimationFrame(st);else{fg.clearRect(0,0,r.width,r.height);res()}};raf=requestAnimationFrame(st)})}
  const EV={
   creak:async()=>HX.creak(),
   knock:async()=>HX.knock(3),
   scrawl:async()=>{const s=$('#hhScr',b);s.textContent=pick(['GET OUT','SHE IS HERE','DON’T LOOK BACK','STAY WITH US','WHO ARE YOU'],1)[0];s.style.left=(12+Math.random()*48)+'%';s.style.top=(8+Math.random()*30)+'%';s.style.transform=`rotate(${(Math.random()-.5)*14}deg)`;s.style.opacity=1;whisperTTS(s.textContent.toLowerCase());await wait(2800);s.style.opacity=0},
   portrait:async()=>{const p=objEl('portrait');if(!p)return EV.creak();p.classList.add('evil');HX.creak();await wait(3200);p.classList.remove('evil')},
   music:async()=>{HX.music(true);['cradle','rocking horse'].forEach(k=>objEl(k)?.classList.add('rock'));await wait(4200);HX.music(false);$$('.rock',room).forEach(x=>x.classList.remove('rock'))},
   rock:async()=>{['cradle','rocking horse','rocking chair'].forEach(k=>objEl(k)?.classList.add('rock'));HX.creak();await wait(3600);$$('.rock',room).forEach(x=>x.classList.remove('rock'))},
   books:async()=>{const o=objEl('bookshelf');if(!o)return;o.classList.remove('wrongx');void o.offsetWidth;o.classList.add('wrongx');HX.knock(2)},
   mirror:async()=>{const g=$('.obj[data-k="mirror"] .mg',room);if(!g)return;g.setAttribute('opacity','1');jc.checked?HX.stinger():HX.creak();S.stats.scares++;await wait(900);g.setAttribute('opacity','0')},
   window:async()=>{const w=$('.win',room);if(!w)return;const rr=room.getBoundingClientRect(),wr=w.getBoundingClientRect(),x=wr.left-rr.left,y=wr.top-rr.top,ww=wr.width,wh=wr.height,h=wh*2.4;HX.stinger();S.stats.scares++;
     await anim(1800,(k,t)=>{const a=k<.15?k/.15:k>.8?(1-k)/.2:1;fg.save();fg.beginPath();fg.rect(x+3,y+3,ww-6,wh-6);fg.clip();drawWraith(fg,x+ww*.5,y+wh*.14+h*.93,h,t,{alpha:a,tilt:.5,eye:1});fg.restore()})},
   lights:async()=>{const bl=$('#hhB',b);bl.classList.add('on');HX.click();HX.breath(true);await wait(1500);HX.breath(false);if(dead)return;bl.classList.remove('on');HX.stinger();S.stats.scares++;
     await anim(260,(k,t,W,H)=>{fg.fillStyle='rgba(0,0,0,.35)';fg.fillRect(0,0,W,H);drawWraith(fg,W*(.36+Math.random()*.01),H*.97,H*.95,t,{tilt:.42,eye:1,reach:.65})});bl.classList.add('on');await wait(380);bl.classList.remove('on')},
   peek:async()=>{HX.creak();S.stats.scares++;await anim(2600,(k,t,W,H)=>{const h=H*1.05,p=k<.2?k/.2:k>.75?(1-k)/.25:1;fg.save();fg.translate(W+h*.14-p*h*.2,H*1.02);fg.rotate(-.3);drawWraith(fg,0,0,h,t,{tilt:.95,eye:1});fg.restore()})},
   run:async()=>{HX.whoosh();S.stats.scares++;await anim(650,(k,t,W,H)=>{const h=H*.62;for(let i=2;i>=0;i--){const kk=Math.max(0,k-i*.04);drawWraith(fg,-h*.3+kk*(W+h*.6),H*.71,h,t,{alpha:i?.22:.9,tilt:.2})}})},
   hand:async()=>{HX.creak();S.stats.scares++;await anim(2300,(k,t,W,H)=>{const p=k<.4?k/.4:k>.75?(1-k)/.25:1,s=H*.72;drawHand(fg,W*.17,H+s*.3-p*s*.62,s,-1,t)})},
   slam:async()=>{HX.slam();room.classList.remove('shake');void room.offsetWidth;room.classList.add('shake');S.stats.scares++},
   jump:async()=>{busy=true;await new Promise(r=>{killJs=jumpscare(()=>{killJs=null;r()})});busy=false}
  };
  async function doScare(hard){
    if(!run||dead||(busy&&!hard))return;
    const R=ROOMS[ri],on=jc.checked;let pool=['creak','knock','scrawl'];
    if(R.id==='hall')pool.push('portrait','portrait');if(R.id==='library')pool.push('books');if(R.id==='nursery')pool.push('music','mirror','rock');if(R.id==='attic')pool.push('rock');
    if(on)pool.push('window','window','lights','peek','run','hand','slam');
    const now=performance.now();if(on&&ri>=1&&now-lastJump>45000&&Math.random()<(hard?.3:.2)){lastJump=now;pool=['jump']}
    let e;do{e=pool[Math.random()*pool.length|0]}while(e===lastEv&&pool.length>1);lastEv=e;
    try{await EV[e]()}catch(err){}
  }
  function sched(){T(async()=>{if(!run||dead)return;if(!busy)await doScare(false);sched()},7000+Math.random()*9000)}
  function showKey(){hud();sfx('xp');const k=document.createElement('button');k.className='hh-key';k.setAttribute('aria-label','Chìa khóa');k.innerHTML=KEYSVG;k.style.left=(20+Math.random()*60)+'%';k.style.top=(76+Math.random()*12)+'%';room.appendChild(k);toast('Chìa khóa xuất hiện!','chạm vào nó để sang phòng kế tiếp')}
  function nextRoom(){busy=true;$$('.hh-key',room).forEach(x=>x.remove());HX.creak();const bl=$('#hhB',b);bl.classList.add('on');
    T(()=>{HX.slam();ri++;if(ri>=ROOMS.length){bl.classList.remove('on');win();return}san=Math.min(MAXS,san+1);loadRoom();bl.classList.remove('on');busy=false},1000)}
  function win(){run=false;HX.drone(false);S.flags.houseWin=1;result(b,'Bạn đã thoát!',`Thoát khỏi Blackwood với ${san}/${MAXS} tinh thần`,'haunted');addXP(40+san*5,'Thoát nhà ma Blackwood');gameDone('haunted')}
  function lose(){run=false;HX.drone(false);const end=()=>{if(dead)return;result(b,'Ngôi nhà giữ bạn lại',`Bạn đã đi qua ${ri}/${ROOMS.length} phòng`,'haunted');if(ri)addXP(ri*6,'Nhà ma Blackwood');gameDone('haunted')};
    if(jc.checked)killJs=jumpscare(()=>{killJs=null;end()});else{HX.growl();setTimeout(end,700)}}
  room.addEventListener('click',e=>{
    if(!run||busy)return;
    if(e.target.closest('.hh-key')){nextRoom();return}
    const o=e.target.closest('.obj');if(!o||o.classList.contains('found')||ti>=targets.length)return;
    const k=o.dataset.k,v=ROOMV[k];
    if(k===targets[ti]){o.classList.add('found');o.insertAdjacentHTML('beforeend',`<span class="lab">${k} · ${v[0]}</span>`);sfx('ok');ti++;if(ti>=targets.length)showKey();else{hud();T(()=>speak(targets[ti]),500)}}
    else{san--;sfx('bad');o.classList.remove('wrongx');void o.offsetWidth;o.classList.add('wrongx');hud();toast(`Đó là "${k}"`,v[0]);if(san<=0){lose();return}T(()=>doScare(true),350)}
  });
  $('#hhSay',b).onclick=()=>{if(ti<targets.length)speak(targets[ti])};
  $('#hhGo',b).onclick=()=>{ensureAudio();$('#hhM',b).hidden=true;run=true;HX.drone(true);loadRoom();sched();T(()=>{if(run)HX.knock(3)},2500)};
  return()=>{dead=true;run=false;timers.forEach(clearTimeout);cancelAnimationFrame(raf);HX.music(false);HX.breath(false);HX.drone(false);killJs&&killJs()};
}};

/* =============== Ouija =============== */
const PLANSVG='<svg viewBox="0 0 100 110" aria-hidden="true"><defs><radialGradient id="lensG" cx="40%" cy="35%"><stop offset="0" stop-color="rgba(255,250,230,.55)"/><stop offset="1" stop-color="rgba(255,230,180,.08)"/></radialGradient></defs><path d="M50 4 C20 4 4 30 8 60 C12 88 34 104 50 106 C66 104 88 88 92 60 C96 30 80 4 50 4z" fill="#d9c7a1" stroke="#6b4a2a" stroke-width="3"/><path d="M50 14 C28 14 16 34 18 58 C21 82 38 94 50 96 C62 94 79 82 82 58 C84 34 72 14 50 14z" fill="none" stroke="#a88a5c" stroke-width="1.2"/><circle cx="50" cy="40" r="16" fill="url(#lensG)" stroke="#6b4a2a" stroke-width="4"/><path d="M38 76 Q50 68 62 76 Q50 84 38 76z" fill="none" stroke="#6b4a2a" stroke-width="2"/><circle cx="50" cy="76" r="3" fill="#6b4a2a"/></svg>';
VIEWS.ouija={title:'Bàn cầu cơ',sub:'Linh hồn đánh vần một từ. Ghi nhớ rồi viết lại thật chính xác',ic:'moon',render(b){
  const ROUNDS=8,L0=3+((isAdmin()||S.owned.includes('candle'))?1:0);
  let lives=L0,round=0,score=0,alive=true,busy=false,replayed=false,cur=null,killJs=null;
  const pool=shuffle(WORDS.filter(w=>/^[a-z]+$/.test(w.w)&&w.w.length>=4&&w.w.length<=9)).slice(0,ROUNDS).sort((a,c)=>a.w.length-c.w.length);
  const pos={yes:[15,13],no:[85,13],bye:[50,89],mid:[50,47]};let html='';
  [...'abcdefghijklm'].forEach((c,i)=>{const x=9+i*82/12,y=37-12*Math.sin(Math.PI*i/12);pos[c]=[x,y];html+=`<span class="L" data-c="${c}" style="left:${x}%;top:${y}%">${c.toUpperCase()}</span>`});
  [...'nopqrstuvwxyz'].forEach((c,i)=>{const x=12+i*76/12,y=58-9*Math.sin(Math.PI*i/12);pos[c]=[x,y];html+=`<span class="L" data-c="${c}" style="left:${x}%;top:${y}%">${c.toUpperCase()}</span>`});
  [...'1234567890'].forEach((c,i)=>{html+=`<span class="L n" style="left:${26+i*48/9}%;top:73%">${c}</span>`});
  html+=`<span class="L w" data-c="yes" style="left:15%;top:13%">YES</span><span class="L w" data-c="no" style="left:85%;top:13%">NO</span><span class="L w" data-c="bye" style="left:50%;top:89%">GOODBYE</span>`;
  html+=`<svg class="deco" style="left:30%;top:12%" viewBox="0 0 40 40"><circle cx="20" cy="20" r="8" fill="#1c1008"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6M8 8l4 4M28 28l4 4M8 32l4-4M28 12l4-4" stroke="#1c1008" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="deco" style="left:70%;top:12%" viewBox="0 0 40 40"><path d="M26 6 A15 15 0 1 0 34 28 A12 12 0 1 1 26 6z" fill="#1c1008"/></svg>`;
  b.innerHTML=`<div class="hud"><span class="stat">Vòng<b id="ojR">0/${ROUNDS}</b></span><span class="stat">Điểm<b id="ojS">0</b></span><span class="stat hot">Nến<b id="ojL"></b></span><label class="switch"><input type="checkbox" id="ojJ">Hù bất ngờ</label></div>
   <div class="oj" id="oj">${html}<div class="plan" id="ojP" style="left:50%;top:47%">${PLANSVG}</div></div>
   <div class="stack" style="max-width:540px;margin:16px auto 0;gap:12px">
     <p id="ojMsg" style="text-align:center;min-height:24px" class="muted">Đặt tay lên con trỏ. Linh hồn sẽ đánh vần một từ tiếng Anh, hãy nhớ từng chữ cái.</p>
     <div class="row center" id="ojIn" hidden><input class="field" id="ojF" placeholder="Viết lại từ..." autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:170px"><button class="btn primary" id="ojOk">Trả lời</button><button class="btn" id="ojRe">Xem lại (½ điểm)</button></div>
     <div class="row center" id="ojSt"><button class="btn primary" id="ojGo">Đặt tay lên con trỏ</button></div></div>`;
  const jc=$('#ojJ',b),board=$('#oj',b),P=$('#ojP',b);
  jc.checked=S.scare!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches;jc.onchange=()=>{S.scare=jc.checked;save()};
  const paintL=()=>{$('#ojL',b).textContent='🕯'.repeat(Math.max(0,lives))||'–'};paintL();
  async function go(key,ms,dwell){if(!alive)return;const[x,y]=pos[key];P.style.transitionDuration=ms+'ms';P.style.left=x+'%';P.style.top=y+'%';await wait(ms);if(!alive)return;const el=$(`.L[data-c="${key}"]`,board);if(el)el.classList.add('lit');HX.thump(.09);if(dwell)await wait(dwell);if(el)el.classList.remove('lit')}
  async function spell(w,slow){busy=true;const ms=slow?950:Math.max(420,960-round*65),dw=slow?620:Math.max(240,560-round*40);$('#ojMsg',b).textContent='Linh hồn đang đánh vần...';
    for(let i=0;i<w.length;i++){if(!alive)return;if(i&&w[i]===w[i-1]){const[x,y]=pos[w[i]];P.style.transitionDuration='260ms';P.style.left=(x+3)+'%';P.style.top=(y+6)+'%';await wait(290)}await go(w[i],ms,dw);if(Math.random()<.14)HX.whoosh()}
    await go('mid',700,0);busy=false}
  async function next(){if(!alive)return;if(round>=ROUNDS){win();return}cur=pool[round];replayed=false;$('#ojSt',b).hidden=true;$('#ojIn',b).hidden=true;$('#ojR',b).textContent=`${round+1}/${ROUNDS}`;await wait(500);await spell(cur.w);if(!alive)return;
    $('#ojMsg',b).textContent=`Từ có ${cur.w.length} chữ cái. Viết lại đi...`;$('#ojIn',b).hidden=false;const f=$('#ojF',b);f.value='';f.focus()}
  async function answer(){if(busy||!cur)return;const v=norm($('#ojF',b).value);if(!v)return;$('#ojIn',b).hidden=true;
    if(v===cur.w){score+=replayed?1:2;sfx('ok');speak(cur.w);$('#ojMsg',b).innerHTML=`<span class="note-ok"><b>${cur.w}</b> ${cur.ipa} · ${esc(cur.vi)}</span>`;$('#ojS',b).textContent=score;round++;await wait(1700);next()}
    else{lives--;paintL();sfx('bad');HX.growl();board.classList.remove('shake');void board.offsetWidth;board.classList.add('shake');$('#ojMsg',b).innerHTML=`<span class="note-bad">Linh hồn nổi giận. Từ đúng là <b>${cur.w}</b> (${esc(cur.vi)})</span>`;
      if(lives===1)board.classList.add('angry');if(lives<=0){await wait(900);lose();return}round++;await wait(1900);next()}}
  async function win(){$('#ojMsg',b).textContent='Linh hồn nói lời tạm biệt...';await go('bye',900,900);if(!alive)return;S.flags.ouijaWin=1;result(b,'Buổi cầu cơ kết thúc',`${score} điểm · còn ${lives} ngọn nến`,'ouija');addXP(10+score*3,'Bàn cầu cơ');gameDone('ouija')}
  async function lose(){board.classList.add('angry');$('#ojMsg',b).innerHTML='<span class="note-bad">Ngọn nến cuối cùng đã tắt...</span>';HX.breath(true);await go('no',500,300);await go('no',300,300);HX.breath(false);if(!alive)return;
    const end=()=>{if(!alive)return;result(b,'Linh hồn đã nổi giận',`${score} điểm · ${round} từ`,'ouija');if(score)addXP(score*3,'Bàn cầu cơ');gameDone('ouija')};
    if(jc.checked)killJs=jumpscare(()=>{killJs=null;end()});else end()}
  $('#ojGo',b).onclick=()=>{ensureAudio();next()};
  $('#ojOk',b).onclick=answer;$('#ojF',b).onkeydown=e=>{if(e.key==='Enter')answer()};
  $('#ojRe',b).onclick=async()=>{if(busy||!cur)return;replayed=true;$('#ojIn',b).hidden=true;await spell(cur.w,true);if(!alive)return;$('#ojMsg',b).textContent='Viết lại từ vừa rồi...';$('#ojIn',b).hidden=false;$('#ojF',b).focus()};
  return()=>{alive=false;HX.breath(false);killJs&&killJs()};
}};

/* =============== Spell Smash =============== */
function misspell(w){for(let tries=0;tries<12;tries++){const s=w.split(''),op=Math.random()*4|0,i=1+(Math.random()*(s.length-2)|0);
  if(op===0&&s.length>3)[s[i],s[i+1]]=[s[i+1],s[i]];else if(op===1)s.splice(i,0,s[i]);else if(op===2&&s.length>4)s.splice(i,1);
  else{const v='aeiou',idx=s.map((c,k)=>k>0&&v.includes(c)?k:-1).filter(k=>k>0);if(idx.length){const j=idx[Math.random()*idx.length|0];s[j]=v[(v.indexOf(s[j])+1+(Math.random()*4|0))%5]}}
  const r=s.join('');if(r!==w&&!WORDS.some(x=>x.w===r))return r}return w+'e'}
const PKSVG='<svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 16c2-9 8-13 13-12-5 3-7 6-8 13" fill="#4b6a37"/><ellipse cx="31" cy="54" rx="24" ry="33" fill="#c86a1c"/><ellipse cx="69" cy="54" rx="24" ry="33" fill="#c86a1c"/><ellipse cx="50" cy="54" rx="28" ry="36" fill="#ef8a2b"/><path d="M50 18 Q46 54 50 90 M50 18 Q54 54 50 90" stroke="#c86a1c" stroke-width="1.5" fill="none"/></svg>';
VIEWS.smash={title:'Đập bí ngô chính tả',sub:'Chỉ đập những quả bí ngô viết sai chính tả',ic:'hammer',render(b){
  const DUR=45,H=Array(9).fill(null),pool=WORDS.filter(w=>/^[a-z]+$/.test(w.w)&&w.w.length>=4);
  let score=0,combo=0,miss=0,run=false,t0=0,iv=0,nextSpawn=0;
  b.innerHTML=`<div class="hud"><span class="stat">Điểm<b id="smS">0</b></span><span class="stat hot">Chuỗi<b id="smC">0</b></span><span class="stat">Lọt lưới<b id="smM">0</b></span><span class="stat">Thời gian<b id="smT" class="tnum">${DUR}s</b></span></div>
   <div style="position:relative"><div class="holes" id="smH">${H.map((_,i)=>`<div class="hole"><button class="pk2" data-i="${i}" tabindex="-1" aria-hidden="true">${PKSVG}<span></span></button></div>`).join('')}</div>
   <div class="amsg" id="smMsg" style="border-radius:20px"><h3 class="spook">Spell Smash</h3><p class="muted" style="max-width:44ch">Bí ngô bị nguyền mang những từ viết <b style="color:var(--fg)">sai chính tả</b>. Đập chúng trước khi chúng lặn mất! Quả nào viết đúng thì để yên, đập nhầm bị trừ điểm.</p><button class="btn primary" id="smGo">${icon('play')}Bắt đầu</button></div></div>`;
  const btns=$$('.pk2',b);
  const paint=()=>{$('#smS',b).textContent=score;$('#smC',b).textContent=combo;$('#smM',b).textContent=miss};
  const fl=(i,txt,col)=>{const s=document.createElement('span');s.className='float';s.style.color=col;s.textContent=txt;btns[i].parentNode.appendChild(s);setTimeout(()=>s.remove(),900)};
  const hide=i=>{btns[i].classList.remove('up');H[i]=null};
  function tick(){const now=performance.now(),el=(now-t0)/1000,left=Math.max(0,DUR-el);$('#smT',b).textContent=Math.ceil(left)+'s';
    H.forEach((h,i)=>{if(h&&!h.hit&&now>h.until){hide(i);if(h.bad){miss++;combo=0;fl(i,'Lọt rồi!','#ffb9b4');paint()}}});
    if(now>nextSpawn&&left>.8){const free=H.map((h,i)=>h?-1:i).filter(i=>i>=0);if(free.length){const i=free[Math.random()*free.length|0],w=pool[Math.random()*pool.length|0],bad=Math.random()<.55;
      H[i]={w,bad,until:now+Math.max(1150,2300-el*25)};btns[i].querySelector('span').textContent=bad?misspell(w.w):w.w;btns[i].classList.remove('smashed');btns[i].classList.add('up')}nextSpawn=now+Math.max(380,900-el*12)}
    if(left<=0)finish()}
  function finish(){run=false;clearInterval(iv);result(b,'Hết giờ!',`${score} điểm · ${miss} quả lọt lưới`,'smash');if(score)addXP(Math.min(50,score*2),'Spell Smash');gameDone('smash')}
  $('#smH',b).addEventListener('pointerdown',e=>{const btn=e.target.closest('.pk2');if(!btn||!run)return;const i=+btn.dataset.i,h=H[i];if(!h||h.hit)return;h.hit=true;btn.classList.add('smashed');
    if(h.bad){combo++;score+=1+Math.floor(combo/4);sfx('pop');fl(i,'✓ '+h.w.w,'#dfeca0')}else{combo=0;score=Math.max(0,score-1);sfx('bad');fl(i,'Viết đúng mà!','#ffb9b4')}
    paint();setTimeout(()=>{if(H[i]===h)hide(i)},230)});
  $('#smGo',b).onclick=()=>{ensureAudio();$('#smMsg',b).hidden=true;run=true;t0=performance.now();nextSpawn=0;iv=setInterval(tick,60)};
  return()=>{run=false;clearInterval(iv)};
}};

/* =============== Spell Order =============== */
VIEWS.order={title:'Bùa chú xếp câu',sub:'Ghép các mảnh chữ thành câu tiếng Anh đúng',ic:'list',render(b){
  const pool=shuffle(WORDS.filter(w=>w.ex&&w.ex.split(' ').length>=4&&w.ex.split(' ').length<=10)).slice(0,6);let i=0,score=0;
  function show(){
    const w=pool[i],toks=w.ex.replace(/[.!?]$/,'').split(' '),disp=toks.map((t,k)=>k===0&&t!=='I'?t[0].toLowerCase()+t.slice(1):t);
    let tiles;do{tiles=shuffle(disp.map((t,k)=>({t,k})))}while(tiles.length>1&&tiles.every((x,k)=>x.t===disp[k]));
    let ans=[],locked=false,hint=0;
    b.innerHTML=`<div class="hud"><span class="stat">Câu<b>${i+1}/${pool.length}</b></span><span class="stat">Điểm<b>${score}</b></span></div>
     <p class="muted" style="margin-bottom:10px">Từ khóa: <b style="color:var(--lime)">${esc(w.w)}</b> · ${esc(w.vi)}</p>
     <div class="line" id="orA"></div><div class="bank" id="orB"></div>
     <div class="row center" style="margin-top:16px"><button class="btn" id="orH">${icon('bulb')}Gợi ý</button><button class="btn" id="orC">Xóa hết</button><button class="btn" id="orK">Bỏ qua</button></div>
     <p id="orM" style="text-align:center;min-height:24px;margin-top:12px"></p>`;
    const paint=()=>{$('#orA',b).innerHTML=ans.length?ans.map((ti,k)=>`<button class="wtile" data-a="${k}">${esc(tiles[ti].t)}</button>`).join(''):'<span class="muted small">Chạm vào các mảnh bên dưới để xếp câu</span>';
      $('#orB',b).innerHTML=tiles.map((x,k)=>`<button class="wtile ${ans.includes(k)?'used':''}" data-t="${k}" ${ans.includes(k)?'disabled':''}>${esc(x.t)}</button>`).join('')};
    const check=()=>{if(ans.length!==tiles.length)return;const s=ans.map(k=>tiles[k].t).join(' ').toLowerCase();
      if(s===disp.join(' ').toLowerCase()){locked=true;score+=Math.max(1,3-hint);sfx('ok');speak(w.ex);$('#orM',b).innerHTML=`<span class="note-ok"><b>${esc(w.ex)}</b></span>`;setTimeout(nx,1800)}
      else{sfx('bad');const a=$('#orA',b);a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake');$('#orM',b).innerHTML='<span class="note-bad">Chưa đúng thứ tự. Chạm vào mảnh ở trên để gỡ ra.</span>'}};
    $('#orB',b).onclick=e=>{const x=e.target.closest('[data-t]');if(!x||locked)return;ans.push(+x.dataset.t);sfx('flip');$('#orM',b).textContent='';paint();check()};
    $('#orA',b).onclick=e=>{const x=e.target.closest('[data-a]');if(!x||locked)return;const k=+x.dataset.a;if(k<hint)return;ans.splice(k,1);paint()};
    $('#orH',b).onclick=()=>{if(locked||hint>=tiles.length-1)return;hint++;ans=[];for(let k=0;k<hint;k++){const idx=tiles.findIndex((x,j)=>x.t===disp[k]&&!ans.includes(j));ans.push(idx)}paint()};
    $('#orC',b).onclick=()=>{if(locked)return;ans=ans.slice(0,hint);paint()};
    $('#orK',b).onclick=()=>{if(locked)return;locked=true;$('#orM',b).innerHTML=`<span class="note-bad">Đáp án: <b>${esc(w.ex)}</b></span>`;setTimeout(nx,1900)};
    paint();
  }
  function nx(){if(!$('#orA',b))return;i++;if(i>=pool.length){result(b,'Bùa chú hoàn tất!',`${score} điểm`,'order');if(score)addXP(score*2+4,'Bùa chú xếp câu');gameDone('order')}else show()}
  show();
}};

/* =============== Truth or Ghost =============== */
VIEWS.truth={title:'Thật hay Ma?',sub:'Câu đúng ngữ pháp là người thật, câu có lỗi là ma',ic:'scale',render(b){
  const deck=pick(TRUTH,12);let i=0,score=0,streak=0,best=0,lock=false;
  b.innerHTML=`<div class="hud"><span class="stat">Câu<b id="trI">1/12</b></span><span class="stat">Điểm<b id="trS">0</b></span><span class="stat hot">Chuỗi<b id="trK">0</b></span></div>
   <div class="tcard" id="tc"></div><div class="tbtns"><button class="no" id="tNo">← Có ma (sai)</button><button class="yes" id="tYes">Người thật (đúng) →</button></div>
   <div id="trE" style="max-width:560px;margin:14px auto 0;min-height:60px"></div><p class="kbd" style="text-align:center;margin-top:8px">Phím ← / → hoặc kéo thẻ sang trái, phải</p>`;
  const card=$('#tc',b);
  function show(){lock=false;const d=deck[i];card.style.transition='none';card.style.transform='';card.style.opacity=1;card.innerHTML=`<span class="eyebrow">Câu ${i+1}</span><p class="s">${esc(d.s)}</p>`;$('#trE',b).innerHTML='';$('#trI',b).textContent=`${i+1}/${deck.length}`;requestAnimationFrame(()=>{card.style.transition=''})}
  function answer(saysOk){if(lock)return;lock=true;const d=deck[i],ok=saysOk===d.ok;
    card.style.transform=`translateX(${saysOk?170:-170}px) rotate(${saysOk?12:-12}deg)`;card.style.opacity=0;
    if(ok){score+=1+Math.floor(streak/3);streak++;best=Math.max(best,streak);sfx('ok')}else{streak=0;sfx('bad');if(!d.ok)HX.growl()}
    $('#trS',b).textContent=score;$('#trK',b).textContent=streak;
    $('#trE',b).innerHTML=`<div class="card"><p><b class="${ok?'note-ok':'note-bad'}">${ok?'Chính xác.':'Chưa đúng.'}</b> ${d.ok?'Câu này đúng ngữ pháp.':`Câu đúng: <b style="color:var(--lime)">${esc(d.fix)}</b>`}</p><p class="small muted" style="margin-top:4px">${esc(d.why)}</p><div class="row" style="margin-top:10px"><button class="btn sm primary" id="trN">Câu tiếp (Enter)</button></div></div>`;
    $('#trN',b).onclick=next;$('#trN',b).focus()}
  function next(){i++;if(i>=deck.length){result(b,score>=deck.length?'Mắt thần!':'Hết bài!',`${score} điểm · chuỗi dài nhất ${best}`,'truth');if(score)addXP(score*3,'Thật hay Ma?');gameDone('truth')}else show()}
  $('#tNo',b).onclick=()=>answer(false);$('#tYes',b).onclick=()=>answer(true);
  let x0=null;
  card.addEventListener('pointerdown',e=>{if(lock)return;x0=e.clientX;try{card.setPointerCapture(e.pointerId)}catch(err){}card.style.transition='none'});
  card.addEventListener('pointermove',e=>{if(x0==null)return;const dx=e.clientX-x0;card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`});
  card.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;card.style.transition='';if(Math.abs(dx)>90)answer(dx>0);else card.style.transform=''});
  const kh=e=>{if(!$('#tc',b))return;if(e.key==='ArrowLeft')answer(false);else if(e.key==='ArrowRight')answer(true);else if(e.key==='Enter'&&lock){e.preventDefault();next()}};
  document.addEventListener('keydown',kh);show();return()=>document.removeEventListener('keydown',kh);
}};

/* =============== SRS =============== */
VIEWS.srs={title:'Ôn tập thông minh',sub:'Lặp lại ngắt quãng · 6 hộp nhớ Leitner',ic:'repeat',render(b){
  let q=[],i=0,shown=false,done=0;
  function boxbar(){const bx=[0,0,0,0,0,0];Object.values(S.srs).forEach(c=>bx[c.b]++);return `<div class="boxbar"><div><b>${srsNew().length}</b><small>Mới</small></div>${bx.map((c,k)=>`<div><b>${c}</b><small>Hộp ${k}</small></div>`).join('')}</div>`}
  function build(extra){const due=shuffle(srsDue()).slice(0,15);const fresh=shuffle(srsNew()).slice(0,extra?5:Math.max(0,Math.min(5,20-due.length)));q=[...due,...fresh];i=0}
  function empty(){const next=Object.values(S.srs).map(c=>c.due).filter(d=>d>Date.now()).sort((a,c)=>a-c)[0];
    b.innerHTML=boxbar()+`<div class="srs-card"><h3 class="spook" style="font-size:40px;color:var(--lime)">Hết thẻ đến hạn</h3><p class="muted">${next?`Thẻ tiếp theo đến hạn sau ${dueLabel(next)}.`:'Bạn chưa có thẻ nào trong hộp nhớ.'}</p>
     <div class="row center">${srsNew().length?`<button class="btn primary" id="srMore">${icon('plus')}Học thêm 5 từ mới</button>`:''}<button class="btn" data-close>Về trang chính</button></div></div>`;
    const m=$('#srMore',b);if(m)m.onclick=()=>{build(true);show()}}
  function show(){if(i>=q.length){if(done){addXP(done*2,'Ôn tập thông minh');completeTask('vocab');markDone('srs')}done=0;empty();return}
    shown=false;const w=q[i],c=S.srs[w.w];
    b.innerHTML=boxbar()+`<div class="progress" style="margin-bottom:16px"><i style="width:${i/q.length*100}%"></i></div>
     <div class="srs-card"><span class="tag">${c?`Hộp ${c.b}`:'Từ mới'} · ${w.p}</span><div class="word">${esc(w.w)}</div><div class="ipa">${esc(w.ipa)}</div>
      <div id="srBack" hidden><div class="vi">${esc(w.vi)}</div><p class="muted" style="margin-top:6px">${esc(w.ex)}</p></div>
      <div class="row center"><button class="btn" id="srSay">${icon('volume')}Nghe</button><button class="btn primary" id="srShow">Hiện đáp án (Space)</button></div></div>
     <div class="rate" id="srRate" hidden>${['Quên','Khó','Nhớ','Dễ'].map((n,r)=>`<button class="r${r}" data-r="${r}">${n}<small>${dueLabel(srsCalc(w.w,r).due)}</small></button>`).join('')}</div>
     <p class="kbd" style="text-align:center;margin-top:10px">Thẻ ${i+1}/${q.length} · Phím 1 2 3 4 để chấm nhanh</p>`;
    $('#srSay',b).onclick=()=>speak(w.w);$('#srShow',b).onclick=reveal;$('#srRate',b).onclick=e=>{const x=e.target.closest('[data-r]');if(x)rate(+x.dataset.r)};speak(w.w)}
  function reveal(){if(shown)return;shown=true;$('#srBack',b).hidden=false;$('#srRate',b).hidden=false;$('#srShow',b).hidden=true;sfx('flip')}
  function rate(r){if(!shown)return;const w=q[i];srsRate(w.w,r);S.cards[w.w]={known:r>=2,seen:((S.cards[w.w]||{}).seen||0)+1};if(r===0)q.push(w);save();sfx(r?'ok':'bad');done++;i++;show()}
  const kh=e=>{if(!$('.srs-card',b)||!$('#srRate',b))return;if(e.code==='Space'){e.preventDefault();reveal()}else if(/^[1-4]$/.test(e.key))rate(+e.key-1)};
  document.addEventListener('keydown',kh);build(false);if(q.length)show();else empty();
  return()=>{document.removeEventListener('keydown',kh);if(done){addXP(done*2,'Ôn tập thông minh');markDone('srs')}};
}};

/* =============== Story =============== */
VIEWS.story={title:'Đêm ở Blackwood',sub:'Truyện tương tác · lựa chọn tiếng Anh quyết định kết thúc',ic:'scroll',render(b){
  let node='start',note='',vi=false;
  b.innerHTML='<div class="story" id="stW"></div>';const W=$('#stW',b);
  const gloss=t=>t.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,a,k)=>{const w=WORDS.find(x=>x.w===(k||a).toLowerCase());return `<button class="vw" data-g="${esc(w?`<b>${w.w}</b> ${w.ipa}<br>${w.vi}`:(k||a))}" data-say="${esc(a)}">${a}</button>`});
  const plain=t=>t.replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g,'$1');
  function paint(){const n=STORY[node];let h=note?`<div class="note">${esc(note)}</div>`:'';
    if(n.end){const fresh=!S.endings[n.end];if(fresh){S.endings[n.end]=Date.now();save();addXP(15,'Mở khóa kết thúc: '+n.title);markDone('story')}}
    h+=`${n.end?`<div class="eyebrow" style="color:var(--blood);margin-bottom:8px">Kết thúc · ${n.title}</div>`:''}<p class="scene-t">${gloss(n.en)}</p>${vi?`<p class="vi-t">${esc(n.vi)}</p>`:''}
     <div class="row" style="margin-top:12px"><button class="btn sm" data-act="say">${icon('volume')}Nghe đoạn này</button><button class="btn sm" data-act="vi">${vi?'Ẩn':'Hiện'} bản dịch</button></div>`;
    if(n.end){const got=Object.keys(S.endings).length;h+=`<div class="card" style="margin-top:22px"><p><b>Bạn đã mở khóa ${got}/${ENDS.length} kết thúc.</b></p><div class="endings" style="margin-top:8px">${ENDS.map(([id,t])=>`<span class="tag ${S.endings[id]?'ok':''}">${S.endings[id]?t:'???'}</span>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="btn primary" data-act="restart">${icon('refresh')}Chơi lại từ đầu</button><button class="btn" data-close>Về trang chính</button></div></div>`}
    else h+=`<p class="small muted" style="margin-top:22px">Bạn sẽ làm gì?</p><div class="choices">${n.ch.map((c,k)=>`<button class="choice" data-c="${k}">${icon('sparkle')}<span>${esc(c[0])}</span></button>`).join('')}</div>`;
    W.innerHTML=h;$('#stBody').scrollTop=0}
  W.addEventListener('click',e=>{const v=e.target.closest('.vw');if(v){showGloss(v,v.dataset.g);speak(v.dataset.say);return}hideGloss();
    const a=e.target.closest('[data-act]');if(a){const k=a.dataset.act,n=STORY[node];if(k==='say')speak(plain(n.en),.92);else if(k==='vi'){vi=!vi;paint()}else{node='start';note='';paint()}return}
    const c=e.target.closest('[data-c]');if(c){const ch=STORY[node].ch[+c.dataset.c];note=ch[2]||'';node=ch[1];sfx(ch[2]?'bad':'flip');paint()}});
  paint();return hideGloss;
}};

/* =============== AI: tutor =============== */
VIEWS.tutor={title:'Nói chuyện với Boo',sub:'Gia sư AI nhập vai, sửa lỗi ngay trong cuộc trò chuyện',ic:'chat',render(b){
  let sc=0,turns=[],ctl=null,busy=false,dead=false;
  b.innerHTML=`<div id="tuW"><div class="scen">${SCEN.map((s,i)=>`<button class="btn sm ${i?'':'primary'}" data-sc="${i}">${s.t}</button>`).join('')}</div>
   <div id="tuOff"></div><div class="chat" id="tuC" aria-live="polite"></div><div class="sugg" id="tuSg"></div>
   <div class="composer"><textarea class="field" id="tuIn" rows="2" placeholder="Trả lời bằng tiếng Anh, Enter để gửi..." disabled></textarea><div class="stack" style="gap:6px"><button class="btn primary" id="tuGo" disabled aria-label="Gửi">${icon('send')}</button><button class="btn" id="tuStop" hidden aria-label="Dừng">${icon('stop')}</button></div></div>
   <div class="row" style="margin-top:4px"><button class="btn sm" id="tuHelp" disabled>${icon('bulb')}Bí ý? Gợi ý câu trả lời</button><button class="btn sm" id="tuNew">${icon('refresh')}Bắt đầu lại</button><span class="small muted" id="tuNote"></span></div></div>`;
  const C=$('#tuC',b),inp=$('#tuIn',b),Wr=$('#tuW',b);
  const bubble=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;C.appendChild(d);d.scrollIntoView({block:'nearest',behavior:'smooth'});return d};
  const aiB=t=>bubble('bub ai',`<span>${esc(t)}</span><button class="icon-btn" data-say="${esc(t)}" aria-label="Nghe">${icon('volume')}</button>`);
  const setBusy=v=>{$('#tuGo',b).disabled=v||dead;$('#tuHelp',b).disabled=v||dead;$('#tuStop',b).hidden=!v;inp.disabled=dead};
  function kill(){dead=true;setBusy(false);$('#tuOff',b).innerHTML=AI_OFF}
  function reset(i){if(ctl)ctl.abort();sc=i;turns=[{role:'assistant',content:SCEN[i].open}];C.innerHTML='';$('#tuSg',b).innerHTML='';$('#tuNote',b).textContent='';aiB(SCEN[i].open);$$('[data-sc]',b).forEach(x=>x.classList.toggle('primary',+x.dataset.sc===i))}
  const rules=()=>`You are Boo, a friendly ghost who tutors Vietnamese learners of English (level A2-B1) inside a Halloween-themed learning app.
Role-play: ${SCEN[sc].ctx}
Stay in character. Reply in simple, natural English: 1-3 short sentences, then one question that keeps the conversation going.
Also check the learner's LAST message for grammar, word choice and naturalness.
Reply with only JSON: {"reply": string, "corrected": string, "explain_vi": string, "phrases": [{"en": string, "vi": string}]}
- "corrected": the learner's last message rewritten correctly and naturally; "" if it was already fine.
- "explain_vi": one or two short sentences in Vietnamese explaining the main fix; "" if there is no fix.
- "phrases": 0-2 useful phrases from your reply, with Vietnamese meanings.`;
  async function send(){const txt=inp.value.trim().slice(0,500);if(!txt||busy||dead||!SAMPLE)return;inp.value='';busy=true;setBusy(true);$('#tuSg',b).innerHTML='';$('#tuNote',b).textContent='';
    const ub=bubble('bub me',esc(txt));turns.push({role:'user',content:txt});const th=bubble('bub ai',THINK);ctl=new AbortController();
    try{const r=await SAMPLE.json([{role:'user',content:rules()},...turns.slice(-14)],{modelTier:'quick',cache:false,signal:ctl.signal});
      th.remove();const reply=String(r&&r.reply||'').trim();if(!reply)throw{code:'empty_completion'};
      turns.push({role:'assistant',content:reply});
      const cor=String(r.corrected||'').trim();
      if(cor&&norm(cor)!==norm(txt)){const f=document.createElement('div');f.className='fix';f.innerHTML=`<b>Nói tự nhiên hơn:</b> ${esc(cor)}${r.explain_vi?`<br><span class="muted">${esc(r.explain_vi)}</span>`:''}`;ub.after(f)}
      const ab=aiB(reply);speak(reply);
      if(Array.isArray(r.phrases)&&r.phrases.length)ab.insertAdjacentHTML('beforeend',`<div class="useful">${r.phrases.slice(0,2).filter(p=>p&&p.en).map(p=>`<button class="tag" data-say="${esc(p.en)}">${esc(p.en)} · ${esc(p.vi)}</button>`).join('')}</div>`);
      S.stats.chats++;save();if(S.stats.chats%3===0)addXP(6,'Trò chuyện với Boo AI');else checkAch();
    }catch(e){th.remove();turns.pop();ub.remove();inp.value=txt;if(!(e&&e.code==='cancelled')){$('#tuNote',b).textContent=aiMsg(e);if(aiOff(e&&e.code))kill()}}
    finally{busy=false;setBusy(false);if(!dead)inp.focus()}}
  async function help(){if(busy||dead||!SAMPLE)return;busy=true;setBusy(true);$('#tuSg',b).innerHTML=`<span class="small muted">${THINK} Boo đang nghĩ gợi ý...</span>`;ctl=new AbortController();
    try{const last=turns[turns.length-1].content;const arr=await SAMPLE.json(`A Vietnamese learner of English (A2-B1) is in this role-play: ${SCEN[sc].ctx}\nThe other person just said: "${last}"\nSuggest 3 short, natural replies the learner could say next, each under 15 words and different in content. Reply with only a JSON array of 3 strings.`,{modelTier:'quick',cache:false,signal:ctl.signal});
      $('#tuSg',b).innerHTML=(Array.isArray(arr)?arr:[]).slice(0,3).map(s=>`<button class="btn sm" data-fill="${esc(s)}">${esc(s)}</button>`).join('')}
    catch(e){$('#tuSg',b).innerHTML=e&&e.code==='cancelled'?'':`<span class="small note-bad">${esc(aiMsg(e))}</span>`;if(aiOff(e&&e.code))kill()}finally{busy=false;setBusy(false)}}
  Wr.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return}const f=e.target.closest('[data-fill]');if(f){inp.value=f.dataset.fill;inp.focus();return}const c=e.target.closest('[data-sc]');if(c&&!busy)reset(+c.dataset.sc)});
  $('#tuGo',b).onclick=send;$('#tuHelp',b).onclick=help;$('#tuStop',b).onclick=()=>ctl&&ctl.abort();$('#tuNew',b).onclick=()=>{if(!busy)reset(sc)};
  inp.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}};
  reset(0);
  if(!AI_READY)$('#tuNote',b).innerHTML=`${THINK} Đang đánh thức Boo...`;
  AIP.then(s=>{if(!$('#tuC',b))return;$('#tuNote',b).textContent='';if(!s){kill();return}inp.disabled=false;setBusy(false);inp.focus()});
  return()=>{dead=true;if(ctl)ctl.abort()};
}};

/* =============== AI: writing coach =============== */
function wdiff(a,c){const A=a.split(/\s+/).filter(Boolean),B=c.split(/\s+/).filter(Boolean),k=s=>s.toLowerCase().replace(/[^a-z0-9']/g,''),n=A.length,m=B.length;
  if(n*m>250000)return esc(c);
  const dp=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=k(A[i])===k(B[j])?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=0,j=0;const out=[];
  while(i<n&&j<m){if(k(A[i])===k(B[j])){out.push(A[i]===B[j]?esc(B[j]):`<del>${esc(A[i])}</del> <ins>${esc(B[j])}</ins>`);i++;j++}else if(dp[i+1][j]>=dp[i][j+1]){out.push(`<del>${esc(A[i])}</del>`);i++}else{out.push(`<ins>${esc(B[j])}</ins>`);j++}}
  while(i<n)out.push(`<del>${esc(A[i++])}</del>`);while(j<m)out.push(`<ins>${esc(B[j++])}</ins>`);return out.join(' ')}
VIEWS.writing={title:'Boo chấm bài viết',sub:'Gửi đoạn văn, nhận điểm, bản sửa và giải thích tiếng Việt',ic:'pen',render(b){
  let ti=0,ctl=null;
  b.innerHTML=`<div class="wr" id="wrW"><div class="stack">
    <div><div class="eyebrow">Chọn đề</div><div class="scen" style="margin-top:8px">${WPROMPTS.map((p,i)=>`<button class="btn sm ${i?'':'primary'}" data-p="${i}">Đề ${i+1}</button>`).join('')}</div><p id="wrTask" style="font-weight:600;font-size:16px"></p></div>
    <textarea class="field" id="wrT" placeholder="Viết bài của bạn bằng tiếng Anh..."></textarea>
    <div class="row" style="justify-content:space-between"><span class="small muted tnum" id="wrN">0 từ</span><div class="row"><button class="btn" id="wrStop" hidden>${icon('stop')}Dừng</button><button class="btn primary" id="wrGo" disabled>${icon('sparkle')}Chấm bài</button></div></div>
   </div><div id="wrR"><div class="card"><b>Kết quả sẽ hiện ở đây</b><p class="small muted" style="margin-top:4px">Boo chấm theo thang 1–9 như IELTS, sửa từng lỗi kèm giải thích tiếng Việt và gợi ý từ vựng hay hơn.</p></div></div></div>`;
  const T=$('#wrT',b),R=$('#wrR',b);
  const paintTask=()=>{$('#wrTask',b).textContent=WPROMPTS[ti];$$('[data-p]',b).forEach(x=>x.classList.toggle('primary',+x.dataset.p===ti))};
  const count=()=>{const n=T.value.trim().split(/\s+/).filter(Boolean).length;$('#wrN',b).textContent=n+' từ';return n};
  try{const d=JSON.parse(localStorage.getItem('hl-draft')||'null');if(d){T.value=d.t||'';ti=d.p||0}}catch(e){}
  paintTask();count();
  T.oninput=()=>{count();try{localStorage.setItem('hl-draft',JSON.stringify({t:T.value,p:ti}))}catch(e){}};
  $('#wrW',b).addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){ti=+p.dataset.p;paintTask();T.oninput()}const s=e.target.closest('[data-say2]');if(s)speak(s.dataset.say2,.95)});
  async function go(){const n=count();if(n<15){R.innerHTML='<div class="card note-bad">Hãy viết ít nhất 15 từ để Boo có đủ nội dung chấm.</div>';return}
    const text=T.value.trim().slice(0,4000);$('#wrGo',b).disabled=true;$('#wrStop',b).hidden=false;R.innerHTML=`<div class="card">${THINK} <span class="muted">Boo đang đọc và chấm bài. Việc này có thể mất khoảng nửa phút...</span></div>`;ctl=new AbortController();
    const prompt=`You are an encouraging English writing examiner for Vietnamese learners.
Task given to the learner: "${WPROMPTS[ti]}"
Learner's text:
"""${text}"""
Assess it on an IELTS-like band from 1.0 to 9.0 (steps of 0.5). Reply with only JSON:
{"band": number, "summary_vi": string, "corrected": string, "errors": [{"wrong": string, "right": string, "why_vi": string}], "upgrades": [{"from": string, "to": string, "why_vi": string}], "next_vi": string}
- "summary_vi": two sentences in Vietnamese: one strength, one main weakness.
- "corrected": the full text corrected and made natural, keeping the learner's ideas and length.
- "errors": at most 6, most important first; "wrong" and "right" are short exact phrases.
- "upgrades": at most 3 vocabulary upgrades.
- "next_vi": one concrete next step in Vietnamese.`;
    try{const r=await SAMPLE.json(prompt,{signal:ctl.signal,cache:false});
      const band=Math.max(1,Math.min(9,Number(r&&r.band)||1)),cor=String(r.corrected||text),errs=Array.isArray(r.errors)?r.errors.slice(0,6):[],ups=Array.isArray(r.upgrades)?r.upgrades.slice(0,3):[];
      R.innerHTML=`<div class="stack"><div class="band"><div class="dial" style="--v:${band/9*100}"><b>${band.toFixed(1)}</b></div><div><div class="eyebrow">Band ước tính</div><p style="margin-top:4px">${esc(r.summary_vi||'')}</p></div></div>
        <div class="card"><div class="eyebrow">Bản sửa của Boo</div><p class="diffw" style="margin-top:8px;line-height:1.85">${wdiff(text,cor)}</p><button class="btn sm" style="margin-top:10px" data-say2="${esc(cor)}">${icon('volume')}Nghe bản sửa</button></div>
        ${errs.length?`<div><div class="eyebrow" style="margin-bottom:8px">Lỗi cần sửa</div><div class="stack" style="gap:8px">${errs.map(x=>`<div class="err"><span><del>${esc(x.wrong)}</del> → <ins>${esc(x.right)}</ins></span><span class="small muted">${esc(x.why_vi)}</span></div>`).join('')}</div></div>`:''}
        ${ups.length?`<div><div class="eyebrow" style="margin-bottom:8px">Nâng cấp từ vựng</div><div class="stack" style="gap:8px">${ups.map(x=>`<div class="err"><span>${esc(x.from)} → <ins>${esc(x.to)}</ins></span><span class="small muted">${esc(x.why_vi)}</span></div>`).join('')}</div></div>`:''}
        ${r.next_vi?`<div class="card"><div class="eyebrow">Bước tiếp theo</div><p style="margin-top:4px">${esc(r.next_vi)}</p></div>`:''}</div>`;
      S.flags.wrote=1;save();addXP(15+Math.round(band*2),'Bài viết được Boo chấm');
    }catch(e){if(e&&e.code==='cancelled')R.innerHTML='<div class="card muted">Đã dừng chấm bài.</div>';else R.innerHTML=aiOff(e&&e.code)?AI_OFF:`<div class="card note-bad">${esc(aiMsg(e))}</div>`}
    finally{$('#wrGo',b).disabled=!SAMPLE;$('#wrStop',b).hidden=true}}
  $('#wrGo',b).onclick=go;$('#wrStop',b).onclick=()=>ctl&&ctl.abort();
  AIP.then(s=>{if(!$('#wrGo',b))return;if(!s){R.innerHTML=AI_OFF;return}$('#wrGo',b).disabled=false});
  return()=>{if(ctl)ctl.abort()};
}};

/* =============== Notebook + AI word sets =============== */
function addMy(o){const w=clean(o.w).toLowerCase();if(!/^[a-z]{2,20}$/.test(w))return 'Chỉ nhận một từ tiếng Anh viết liền, không dấu cách, không số.';if(WORDS.some(x=>x.w===w))return `"${w}" đã có trong kho từ.`;
  const vi=clean(o.vi);if(!vi)return 'Hãy nhập nghĩa tiếng Việt.';const m={w,vi,p:['n','v','adj','adv'].includes(o.p)?o.p:'n',ex:clean(o.ex),ipa:clean(o.ipa)};S.my.push(m);WORDS.push({...m,my:true});return ''}
VIEWS.notebook={title:'Sổ từ của tôi',sub:'Thêm từ riêng hoặc nhờ Boo AI tạo bộ từ theo chủ đề',ic:'bookmark',render(b){
  let gen=[],ctl=null,conf=null;
  b.innerHTML=`<div class="stack" id="nbWrap">
   <div class="card"><div class="eyebrow">Thêm từ mới</div>
    <form class="nb-form" id="nbF" style="margin-top:10px">
     <input class="field" id="nbWd" placeholder="Từ tiếng Anh, vd: whisper" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ tiếng Anh">
     <input class="field" id="nbVi" placeholder="Nghĩa tiếng Việt" aria-label="Nghĩa tiếng Việt">
     <select class="field" id="nbPs" aria-label="Loại từ"><option value="n">danh từ</option><option value="v">động từ</option><option value="adj">tính từ</option><option value="adv">trạng từ</option></select>
     <input class="field full" id="nbEx" placeholder="Câu ví dụ (không bắt buộc)" aria-label="Câu ví dụ">
     <div class="row full"><button class="btn primary" type="submit">${icon('plus')}Thêm vào sổ</button><span class="small" id="nbMsg"></span></div>
    </form></div>
   <div class="card"><div class="eyebrow">Boo AI tạo bộ từ theo chủ đề</div>
    <div class="row" style="margin-top:10px"><input class="field" id="nbTp" placeholder="Chủ đề, vd: phỏng vấn xin việc, du lịch, công nghệ" style="flex:1;min-width:200px" aria-label="Chủ đề"><select class="field" id="nbLv" style="width:auto" aria-label="Trình độ"><option>A2</option><option selected>B1</option><option>B2</option><option>C1</option></select><button class="btn primary" id="nbGo" disabled>${icon('wand')}Tạo 8 từ</button></div>
    <div id="nbGen" style="margin-top:12px"></div></div>
   <div><h3 style="font-size:20px;margin-bottom:10px">Từ của bạn <span class="muted small" id="nbC"></span></h3><div class="dl" id="nbList"></div></div></div>`;
  const list=()=>{$('#nbC',b).textContent=`· ${S.my.length} từ`;$('#nbList',b).innerHTML=S.my.length?S.my.slice().reverse().map(w=>`<div class="di"><div class="main"><b>${esc(w.w)}</b> <span class="ipa">${esc(w.ipa)}</span> <span class="tag">${w.p}</span><p style="color:var(--fg);margin-top:2px">${esc(w.vi)}</p>${w.ex?`<p>${esc(w.ex)}</p>`:''}</div><div class="stack" style="gap:6px"><button class="icon-btn" data-say="${esc(w.w)}" aria-label="Nghe">${icon('volume')}</button>${conf===w.w?`<button class="btn sm warn" data-delok="${esc(w.w)}">Xóa</button>`:`<button class="icon-btn" data-del="${esc(w.w)}" aria-label="Xóa ${esc(w.w)}">${icon('trash')}</button>`}</div></div>`).join(''):'<p class="muted">Sổ đang trống. Thêm từ đầu tiên ở trên, hoặc để Boo tạo cả bộ theo chủ đề bạn thích. Từ trong sổ sẽ xuất hiện trong flashcard, ôn tập và các minigame.</p>'};
  $('#nbF',b).onsubmit=e=>{e.preventDefault();const err=addMy({w:$('#nbWd',b).value,vi:$('#nbVi',b).value,p:$('#nbPs',b).value,ex:$('#nbEx',b).value});const m=$('#nbMsg',b);
    if(err){m.className='small note-bad';m.textContent=err;return}save();checkAch();m.className='small note-ok';m.textContent='Đã thêm vào sổ.';['#nbWd','#nbVi','#nbEx'].forEach(s=>$(s,b).value='');$('#nbWd',b).focus();sfx('ok');list()};
  $('#nbWrap',b).addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return}
    const d=e.target.closest('[data-del]');if(d){conf=d.dataset.del;list();return}
    const ok=e.target.closest('[data-delok]');if(ok){const w=ok.dataset.delok;S.my=S.my.filter(x=>x.w!==w);delete S.srs[w];delete S.cards[w];syncMy();save();conf=null;list();toast('Đã xóa "'+w+'"','');return}
    const ad=e.target.closest('#nbAdd');if(ad){let n=0;$$('#nbGen input:checked',b).forEach(c=>{const g=gen[+c.dataset.i];if(g&&!addMy(g))n++});save();checkAch();list();$('#nbGen',b).innerHTML=`<p class="note-ok small">Đã thêm ${n} từ vào sổ. Chúng sẽ xuất hiện trong ôn tập và minigame.</p>`;if(n){sfx('xp');addXP(n,'Thêm bộ từ mới')}}});
  $('#nbGo',b).onclick=async()=>{const topic=clean($('#nbTp',b).value).slice(0,80);if(!topic){$('#nbTp',b).focus();return}const lvl=$('#nbLv',b).value;const out=$('#nbGen',b);$('#nbGo',b).disabled=true;out.innerHTML=`<p class="small muted">${THINK} Boo đang tìm những từ hay về "${esc(topic)}"...</p>`;ctl=new AbortController();
    try{const arr=await SAMPLE.json(`Create a vocabulary set for a Vietnamese learner of English at CEFR level ${lvl} on the topic: "${topic}".
Return only a JSON array of exactly 8 objects: {"w": string, "ipa": string, "p": "n" | "v" | "adj" | "adv", "vi": string, "ex": string}
- "w": one single English word, lowercase letters only, no spaces or hyphens.
- "ipa": British IPA between slashes.
- "vi": a short Vietnamese meaning.
- "ex": a simple English example sentence of at most 10 words.
Choose useful, common words for this topic and level; avoid very basic words.`,{modelTier:'quick',signal:ctl.signal,cache:false});
      gen=(Array.isArray(arr)?arr:[]).map(x=>({w:clean(x&&x.w).toLowerCase(),ipa:clean(x&&x.ipa),p:x&&x.p,vi:clean(x&&x.vi),ex:clean(x&&x.ex)})).filter(x=>/^[a-z]{2,20}$/.test(x.w)&&x.vi);
      if(!gen.length){out.innerHTML='<p class="small note-bad">Boo chưa tạo được từ phù hợp. Thử một chủ đề cụ thể hơn nhé.</p>';return}
      out.innerHTML=`<div class="gen">${gen.map((g,i)=>{const ex=WORDS.some(w=>w.w===g.w);return `<label><input type="checkbox" data-i="${i}" ${ex?'disabled':'checked'}><span style="min-width:0"><b style="color:var(--lime)">${esc(g.w)}</b> <span class="ipa">${esc(g.ipa)}</span> · ${esc(g.vi)}${ex?' <span class="tag">đã có</span>':''}<br><span class="small muted">${esc(g.ex)}</span></span></label>`}).join('')}</div><div class="row" style="margin-top:10px"><button class="btn primary" id="nbAdd">${icon('plus')}Thêm các từ đã chọn</button></div>`;
    }catch(e){out.innerHTML=e&&e.code==='cancelled'?'':(aiOff(e&&e.code)?AI_OFF:`<p class="small note-bad">${esc(aiMsg(e))}</p>`)}finally{$('#nbGo',b).disabled=!SAMPLE}};
  $('#nbTp',b).onkeydown=e=>{if(e.key==='Enter')$('#nbGo',b).click()};
  AIP.then(s=>{if(!$('#nbGo',b))return;if(s)$('#nbGo',b).disabled=false;else $('#nbGen',b).innerHTML=AI_OFF});
  list();return()=>{if(ctl)ctl.abort()};
}};

/* =============== Achievements, shop, palette, stats =============== */
VIEWS.ach={title:'Thành tựu',sub:'Sưu tập huy hiệu linh hồn',ic:'medal',render(b){checkAch();const n=Object.keys(S.ach).length;
  b.innerHTML=`<p class="muted" style="margin-bottom:14px">Đã mở khóa <b style="color:var(--fg)">${n}/${ACH.length}</b> huy hiệu. Mỗi huy hiệu tặng 20 kẹo.</p><div class="progress" style="margin-bottom:18px"><i style="width:${n/ACH.length*100}%"></i></div>
   <div class="achs">${ACH.map(([id,nm,d,,ic])=>`<div class="ach ${S.ach[id]?'':'lock'}"><div class="md">${icon(S.ach[id]?ic:'lock')}</div><div><b>${nm}</b><p>${d}</p></div></div>`).join('')}</div>`}};
VIEWS.shop={title:'Cửa hàng kẹo',sub:'Đổi kẹo lấy giao diện và đồ hỗ trợ trong game',ic:'bag',render(b){
  b.innerHTML='<div id="shW"></div>';const Wd=$('#shW',b);
  const own=id=>id==='moss'||isAdmin()||S.owned.includes(id);
  const card=x=>`<div class="item ${x.k==='skin'&&S.skin===x.id?'eq':''}">${x.k==='skin'?`<div class="sw" style="background:${x.sw}"></div>`:`<div class="seal">${icon(x.ic)}</div>`}<div><b>${x.n}</b><p class="small muted">${x.d}</p></div><div class="row" style="justify-content:space-between;margin-top:auto">${own(x.id)?(x.k==='skin'?(S.skin===x.id?'<span class="tag ok">Đang dùng</span>':`<button class="btn sm primary" data-eq="${x.id}">Dùng</button>`):'<span class="tag ok">Đã sở hữu</span>'):`<span class="price">${icon('candy')}${x.p}</span><button class="btn sm ${S.candy>=x.p?'primary':''}" data-buy="${x.id}" ${S.candy>=x.p?'':'disabled'}>Đổi</button>`}</div></div>`;
  const paint=()=>{Wd.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:16px"><p class="muted" style="max-width:52ch">Cứ 5 XP bạn nhận 1 viên kẹo. Mỗi thành tựu tặng thêm 20 kẹo.</p><span class="xp-pill" style="color:var(--pumpkin);border-color:rgba(239,138,43,.45);display:inline-flex;gap:6px;align-items:center">${icon('candy')}${S.candy} kẹo</span></div>
    <h3 style="font-size:18px;margin-bottom:10px">Biến thể màu cho thế giới Halloween</h3><div class="shop">${SHOP.filter(x=>x.k==='skin').map(card).join('')}</div>
    <h3 style="font-size:18px;margin:22px 0 10px">Đồ hỗ trợ trong game</h3><div class="shop">${SHOP.filter(x=>x.k==='item').map(card).join('')}</div>`};
  Wd.addEventListener('click',e=>{const by=e.target.closest('[data-buy]'),eq=e.target.closest('[data-eq]');
    if(by){const x=SHOP.find(s=>s.id===by.dataset.buy);if(x&&S.candy>=x.p&&!own(x.id)){S.candy-=x.p;S.owned.push(x.id);if(x.k==='skin')S.skin=x.id;save();renderHome();toast('Đã đổi: '+x.n,x.k==='skin'?'giao diện đã được áp dụng':'đã thêm vào túi đồ');candyBurst();sfx('xp');paint()}}
    if(eq){S.skin=eq.dataset.eq;save();renderHome();paint()}});
  paint();
}};
VIEWS.palette={title:'Tìm nhanh',sub:'Gõ để mở bất kỳ bài học, trò chơi hay công cụ',ic:'command',render(b){
  const items=Object.entries(VIEWS).filter(([k,v])=>!['palette','notes'].includes(k)&&!(v.adminOnly&&!(window.isAdmin&&isAdmin()))).map(([k,v])=>({k,t:v.title,s:v.sub||'',ic:v.ic}));
  const un=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
  b.innerHTML=`<input class="field" id="paQ" placeholder="Ví dụ: nha ma, ngu phap, pomodoro..." autocomplete="off" autofocus aria-label="Tìm nhanh"><div class="pal-list" id="paL"></div><p class="kbd" style="margin-top:10px">↑ ↓ để chọn · Enter để mở · Ctrl K để mở nhanh từ bất cứ đâu</p>`;
  let sel=0,res=items;
  const paint=()=>{const q=un($('#paQ',b).value.trim());res=items.filter(x=>!q||un(x.t+' '+x.s+' '+x.k).includes(q));sel=Math.min(sel,Math.max(0,res.length-1));
    $('#paL',b).innerHTML=res.map((x,i)=>`<button class="${i===sel?'sel':''}" data-open="${x.k}">${icon(IC[x.ic]?x.ic:'sparkle')}<span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></button>`).join('')||'<p class="muted">Không tìm thấy mục nào.</p>'};
  $('#paQ',b).oninput=()=>{sel=0;paint()};
  $('#paQ',b).onkeydown=e=>{if(e.key==='ArrowDown'){sel=Math.min(res.length-1,sel+1);paint();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);paint();e.preventDefault()}else if(e.key==='Enter'&&res[sel])open(res[sel].k)};
  paint();
}};
VIEWS.stats.render=function(b){
  const days=[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d}),vals=days.map(d=>S.history[dayKey(d)]||0),max=Math.max(40,...vals);
  const bx=[0,0,0,0,0,0];Object.values(S.srs).forEach(c=>bx[c.b]++);
  const today=new Date(),wd=(today.getDay()+6)%7,st=new Date(today);st.setDate(today.getDate()-7*15-wd);const hmax=Math.max(30,...Object.values(S.history));let cells='';
  for(let d=new Date(st);d<=today;d.setDate(d.getDate()+1)){const v=S.history[dayKey(d)]||0;cells+=`<i title="${d.getDate()}/${d.getMonth()+1}: ${v} XP"${v?` style="background:color-mix(in srgb,var(--leaf) ${Math.round(25+75*Math.min(1,v/hmax))}%,transparent)"`:''}></i>`}
  b.innerHTML=`<div class="tiles"><div class="card"><span>Tổng XP</span><b>${S.xp}</b></div><div class="card"><span>Cấp</span><b>${level()}</b></div><div class="card"><span>Từ đã thuộc</span><b>${known()}/${WORDS.length}</b></div><div class="card"><span>Chuỗi ngày</span><b>${S.streak}</b></div><div class="card"><span>Kẹo</span><b>${S.candy}</b></div><div class="card"><span>Bị hù</span><b>${S.stats.scares}</b></div></div>
   <h3 style="font-size:20px;margin-bottom:10px">XP 7 ngày qua</h3>
   <div class="bars">${days.map((d,k)=>`<div class="b ${k===6?'today':''}"><em class="tnum">${vals[k]||''}</em><i style="height:${vals[k]/max*80}%"></i><small>${k===6?'Hôm nay':['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]}</small></div>`).join('')}</div>
   <h3 style="font-size:20px;margin:24px 0 10px">16 tuần học</h3><div class="heat" aria-label="Lịch nhiệt XP theo ngày">${cells}</div>
   <h3 style="font-size:20px;margin:24px 0 10px">Hộp nhớ</h3><div class="boxbar">${['Mới',...bx.map((_,k)=>'Hộp '+k)].map((n,k)=>`<div><b>${k?bx[k-1]:srsNew().length}</b><small>${n}</small></div>`).join('')}</div>
   <p class="small muted">Số liệu lấy từ những gì bạn học trên trình duyệt này.</p>`;
};

/* ---------- focus soundscape ---------- */
const SCAPE={cur:null,nodes:[],int:0,
 set(kind){this.stop();if(!kind||!HX.ok())return;this.cur=kind;const n=HX.src(true),g=HX.G();g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(kind==='fire'?.5:.32,AC.currentTime+1.5);
  if(kind==='rain'){n.connect(HX.F('highpass',600)).connect(HX.F('lowpass',5200)).connect(g)}
  else if(kind==='fire'){n.connect(HX.F('lowpass',320)).connect(g);this.int=setInterval(()=>{if(AC&&Math.random()<.4)HX.burst(AC.currentTime,.02+Math.random()*.04,'highpass',1600+Math.random()*2000,.7,.08+Math.random()*.15)},90)}
  else{const bp=HX.F('bandpass',500,1.2),l=AC.createOscillator(),lg=HX.G(350);l.frequency.value=.12;l.connect(lg).connect(bp.frequency);l.start();n.connect(bp).connect(g);this.nodes.push(l)}
  g.connect(AC.destination);n.start();this.nodes.push(n,g)},
 stop(){clearInterval(this.int);this.nodes.forEach(x=>{try{x.stop&&x.stop()}catch(e){}try{x.disconnect()}catch(e){}});this.nodes=[];this.cur=null}};
const _pomoR=VIEWS.pomo.render;
VIEWS.pomo.render=function(b){_pomoR(b);b.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:22px" id="scW"><div class="eyebrow">Âm thanh tập trung</div><p class="small muted" style="margin:4px 0 10px">Tiếng nền được tạo ngay trong trình duyệt và vẫn phát khi bạn đóng bảng này.</p><div class="row">${[['','Tắt'],['rain','Mưa đêm'],['fire','Lửa lò sưởi'],['wind','Gió hú']].map(([k,n])=>`<button class="btn sm ${(SCAPE.cur||'')===k?'primary':''}" data-sc="${k}">${n}</button>`).join('')}</div></div>`);
  $('#scW',b).addEventListener('click',e=>{const x=e.target.closest('[data-sc]');if(!x)return;SCAPE.set(x.dataset.sc||null);$$('[data-sc]',b).forEach(y=>y.classList.toggle('primary',(SCAPE.cur||'')===y.dataset.sc))})};

/* ---------- shortcuts & boot ---------- */
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open('palette')}});
document.addEventListener('click',e=>{if(!e.target.closest('.vw')&&!e.target.closest('.gloss'))hideGloss()});
buildHome();buildAI();renderHome();paintAmb();tickClock();setInterval(tickClock,1000);checkAch();
try{const h=location.hash.slice(1);if(h&&VIEWS[h])open(h)}catch(e){}
