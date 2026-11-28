/* ===================== Hollow Lingo v9: campaign ===================== */
const NPCART={
 halloween:'<svg viewBox="0 0 120 130"><path d="M20 120V58a40 40 0 0 1 80 0v62l-13-10-13 10-14-10-14 10-13-10z" fill="#f4f1ea"/><ellipse cx="46" cy="58" rx="7" ry="10" fill="#1a1a22"/><ellipse cx="74" cy="58" rx="7" ry="10" fill="#1a1a22"/><circle cx="48" cy="54" r="2.5" fill="#fff"/><circle cx="76" cy="54" r="2.5" fill="#fff"/><ellipse cx="60" cy="80" rx="8" ry="6" fill="#1a1a22"/><ellipse cx="36" cy="72" rx="6" ry="3" fill="#ffb3c0" opacity=".7"/><ellipse cx="84" cy="72" rx="6" ry="3" fill="#ffb3c0" opacity=".7"/><path d="M44 18l6-14 8 12 6-12 6 14z" fill="#f0a35e"/></svg>',
 forest:'<svg viewBox="0 0 120 130"><ellipse cx="60" cy="80" rx="40" ry="46" fill="#8a5a32"/><ellipse cx="60" cy="92" rx="26" ry="30" fill="#e8d6a8"/><path d="M60 92l-8 6M60 100l8 6M52 108l8 6" stroke="#b89a5a" stroke-width="2"/><path d="M24 40l10 18M96 40l-10 18" stroke="#8a5a32" stroke-width="10" stroke-linecap="round"/><circle cx="44" cy="62" r="16" fill="#fff8e7"/><circle cx="76" cy="62" r="16" fill="#fff8e7"/><circle cx="44" cy="62" r="9" fill="#e0a020"/><circle cx="76" cy="62" r="9" fill="#e0a020"/><circle cx="44" cy="62" r="5" fill="#111"/><circle cx="76" cy="62" r="5" fill="#111"/><path d="M54 74l6 10 6-10z" fill="#e0a020"/><path d="M30 44h60" stroke="#5a3a1e" stroke-width="3"/><circle cx="40" cy="62" r="18" fill="none" stroke="#5a3a1e" stroke-width="2"/><circle cx="80" cy="62" r="18" fill="none" stroke="#5a3a1e" stroke-width="2"/></svg>',
 angel:'<svg viewBox="0 0 120 130"><path d="M52 70c-20-30-48-30-50-12 10 2 4 14 16 14-8 6 2 16 12 12-4 10 10 12 18 2z" fill="#fff8e7"/><path d="M68 70c20-30 48-30 50-12-10 2-4 14-16 14 8 6-2 16-12 12 4 10-10 12-18 2z" fill="#fff8e7"/><path d="M38 128c2-34 10-50 22-50s20 16 22 50z" fill="#f6e3b5"/><circle cx="60" cy="56" r="20" fill="#fbe9d0"/><path d="M40 52c0-18 40-18 40 0-4-8-36-8-40 0z" fill="#e8b84a"/><path d="M40 52c-4 14-2 26 2 30M80 52c4 14 2 26-2 30" stroke="#e8b84a" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="58" r="2.4" fill="#2a2458"/><circle cx="68" cy="58" r="2.4" fill="#2a2458"/><path d="M54 66q6 4 12 0" stroke="#c46a6a" stroke-width="2" fill="none"/><ellipse cx="60" cy="26" rx="18" ry="5" fill="none" stroke="#ffd36e" stroke-width="4"/></svg>',
 hell:'<svg viewBox="0 0 120 130"><path d="M38 40c-10-14-6-30 4-36-2 14 4 22 10 28zM82 40c10-14 6-30-4-36 2 14-4 22-10 28z" fill="#2a0a06"/><path d="M30 128c0-30 14-44 30-44s30 14 30 44z" fill="#a3311a"/><circle cx="60" cy="62" r="30" fill="#d9462c"/><path d="M40 56l12 4M80 56l-12 4" stroke="#2a0a06" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="64" r="5" fill="#ffd36e"/><circle cx="72" cy="64" r="5" fill="#ffd36e"/><path d="M44 78q16 14 32 0" stroke="#2a0a06" stroke-width="3" fill="#2a0a06"/><path d="M50 80l3 6 3-6M64 80l3 6 3-6" fill="#fff"/><path d="M92 110c14-4 18-20 10-26 0 10-8 14-12 12" stroke="#a3311a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M100 82l6-6 2 8z" fill="#a3311a"/></svg>',
 space:'<svg viewBox="0 0 120 130"><path d="M60 8v18" stroke="#aaa" stroke-width="3"/><circle cx="60" cy="8" r="6" fill="#ff5a5a"/><rect x="22" y="26" width="76" height="60" rx="16" fill="#c9d1e0"/><rect x="30" y="38" width="60" height="30" rx="10" fill="#0a1430"/><circle cx="46" cy="53" r="7" fill="#6fe0ff"/><circle cx="74" cy="53" r="7" fill="#6fe0ff"/><rect x="48" y="74" width="24" height="5" rx="2" fill="#8a94aa"/><rect x="34" y="90" width="52" height="38" rx="10" fill="#a8b2c6"/><circle cx="60" cy="106" r="8" fill="#ffd36e"/><rect x="14" y="44" width="8" height="24" rx="4" fill="#8a94aa"/><rect x="98" y="44" width="8" height="24" rx="4" fill="#8a94aa"/></svg>'
};
function bossArt(w){const C={halloween:['#2a1030','#ff2a40'],forest:['#2f4a1e','#c8ff6a'],angel:['#3a3060','#ffe08a'],hell:['#4a0e08','#ffb02e'],space:['#1a1450','#ff5ad8']}[w];
  const extra={halloween:'<path d="M60 90C30 50 6 70 2 100c14-8 20 2 30-4-2 12 10 14 18 6zM140 90c30-40 54-20 58 10-14-8-20 2-30-4 2 12-10 14-18 6z" fill="#1a0a1e"/>',
   forest:'<path d="M70 50C60 20 40 14 30 8M70 50c-14-6-26 0-34 8M130 50c10-30 30-36 40-42M130 50c14-6 26 0 34 8" stroke="#5a3a1e" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="30" cy="8" r="10" fill="#4f8a3a"/><circle cx="170" cy="8" r="10" fill="#4f8a3a"/><circle cx="36" cy="58" r="8" fill="#4f8a3a"/><circle cx="164" cy="58" r="8" fill="#4f8a3a"/>',
   angel:'<path d="M60 100C20 60-6 80 4 120c10-10 18-2 26-8-2 12 10 14 18 4zM140 100c40-40 66-20 56 20-10-10-18-2-26-8 2 12-10 14-18 4z" fill="#2a2240"/><path d="M70 40a30 10 0 0 1 60 0" stroke="#ffe08a" stroke-width="5" fill="none" stroke-dasharray="14 8"/>',
   hell:'<path d="M66 60C50 30 54 10 70 0c-4 20 4 34 14 44zM134 60c16-30 12-50-4-60 4 20-4 34-14 44z" fill="#1a0604"/>'+[40,70,100,130,160].map((x,i)=>`<path d="M${x} 196c-10-20 0-30 4-44 6 14 14 24 4 44z" fill="#ff7a2b" opacity=".75"/>`).join(''),
   space:[30,60,140,170].map((x,i)=>`<path d="M${x} 150c${i<2?-20:20} 20 ${i<2?-10:10} 40 ${i<2?-30:30} 48" stroke="#2a1d6a" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}[w];
  const eyes=w==='space'?[[80,92,7],[100,84,10],[120,92,7],[92,108,5],[110,108,5]]:[[82,96,9],[118,96,9]];
  return `<svg viewBox="0 0 200 200">${extra}<path d="M100 40c46 0 70 40 66 90-2 30-20 56-66 62-46-6-64-32-66-62-4-50 20-90 66-90z" fill="${C[0]}"/><path d="M100 40c46 0 70 40 66 90" stroke="rgba(255,255,255,.08)" stroke-width="6" fill="none"/>
   ${eyes.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="${C[1]}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C[1]}"/><circle cx="${x}" cy="${y}" r="${r*.4}" fill="#000"/>`).join('')}
   <path d="M72 140q28 22 56 0q-28 10-56 0z" fill="#000"/><path d="M80 142l5 10 5-9 5 10 5-10 5 10 5-10 5 9 5-10" stroke="#fff" stroke-width="2" fill="none"/></svg>`}
const CAMP=[
 {w:'halloween',t:'Lâu đài Bóng đêm',npc:'Boo',role:'hồn ma thủ thư',item:'cauldron',
  intro:'Đêm Halloween, Cuốn Từ Điển Linh Hồn, nơi lưu giữ mọi từ ngữ, bị Chúa tể Bóng đêm xé làm năm mảnh và ném vào năm cõi. Không có nó, chữ nghĩa trên thế gian sẽ dần biến mất. Boo, hồn ma nhỏ canh giữ thư viện, tìm đến bạn.',
  lines:[{en:'Hello, traveler! Are you brave enough to help me?',vi:'Chào lữ khách! Bạn có đủ can đảm để giúp tôi không?',o:['Yes, I will help you.','I am a pumpkin.','Goodbye, see you yesterday.'],a:0,why:'Boo hỏi bạn có giúp không, nên câu trả lời phù hợp là đồng ý giúp.'},
   {en:'The Dictionary was torn into five pieces. Do you know where they are?',vi:'Cuốn từ điển bị xé làm năm mảnh. Bạn có biết chúng ở đâu không?',o:['Yes, it is five o\'clock.','No, but we can look for them together.','I like torn shoes.'],a:1,why:'Câu hỏi về vị trí các mảnh, nên trả lời "không biết, nhưng cùng đi tìm" là hợp lý.'},
   {en:'First, we must cross the haunted castle. Are you scared?',vi:'Trước tiên, ta phải băng qua lâu đài ma. Bạn có sợ không?',o:['A pumpkin is orange.','I scared yesterday.','A little, but let\'s go!'],a:2,why:'"I scared yesterday" sai ngữ pháp. Câu đúng thể hiện cảm xúc và quyết tâm.'}],
  taunt:['Your little words cannot hurt me!','Những con chữ bé nhỏ của ngươi không làm gì được ta!'],
  outro:'Chúa tể Bóng đêm tan thành khói. Mảnh từ điển thứ nhất phát sáng trong tay bạn. Boo reo lên: "Next stop: the Enchanted Forest!"'},
 {w:'forest',t:'Rừng Cổ Tích',npc:'Cú già Olwen',role:'người giữ rừng',item:'mushroom',
  intro:'Cánh cổng dẫn bạn vào Rừng cổ tích. Đom đóm tắt dần vì cây cối quên mất tên của chúng. Cú già Olwen đậu trên cành sồi, nheo mắt nhìn bạn qua cặp kính tròn.',
  lines:[{en:'Who are you, and why are you in my forest?',vi:'Ngươi là ai, và tại sao lại ở trong khu rừng của ta?',o:['I am a student looking for a lost page.','The forest is green.','Because owls is sleep.'],a:0,why:'Olwen hỏi bạn là ai và vì sao đến. Câu đầu trả lời cả hai ý.'},
   {en:'The trees have forgotten their names. Can you help them remember?',vi:'Cây cối đã quên tên của mình. Ngươi giúp chúng nhớ lại được không?',o:['Trees can\'t run.','I\'ll try my best.','Remember me tomorrow ago.'],a:1,why:'"I\'ll try my best" nghĩa là "tôi sẽ cố hết sức", đáp lại lời nhờ giúp đỡ.'},
   {en:'Be careful. The Ancient Treant is angry. What will you do?',vi:'Cẩn thận. Thần Cây Cổ Thụ đang giận dữ. Ngươi sẽ làm gì?',o:['I will eat the tree.','Angry is a color.','I will speak to it calmly.'],a:2,why:'Câu hỏi "What will you do?" cần trả lời bằng "I will + động từ" có nghĩa hợp lý.'}],
  taunt:['Who dares to wake the forest?','Kẻ nào dám đánh thức khu rừng?'],
  outro:'Thần Cây hạ cành xuống, lá cây xanh trở lại và đom đóm bừng sáng. Olwen trao cho bạn mảnh từ điển thứ hai cùng một cây nấm phát sáng làm quà.'},
 {w:'angel',t:'Đền Thờ Trên Mây',npc:'Seraphina',role:'thiên thần giữ đền',item:'wings',
  intro:'Một chiếc cầu vồng đưa bạn lên Thiên đường. Đền thờ trên mây im lặng vì các bài thánh ca đã mất hết lời. Seraphina, thiên thần giữ đền, dang đôi cánh chào bạn.',
  lines:[{en:'Welcome to Heaven. How was your journey?',vi:'Chào mừng đến Thiên đường. Chuyến đi của bạn thế nào?',o:['I am a journey.','It was long, but beautiful.','Heaven are blue yesterday.'],a:1,why:'"How was...?" hỏi về trải nghiệm, nên trả lời bằng "It was + tính từ".'},
   {en:'Our songs have lost their words. Could you sing with us?',vi:'Những bài hát của chúng tôi đã mất lời. Bạn có thể hát cùng chúng tôi không?',o:['Of course, I\'d love to.','Songs are made of bread.','No sing, only clouds.'],a:0,why:'"Of course, I\'d love to" là cách nhận lời mời lịch sự.'},
   {en:'The guardian at the gate tests every visitor. Are you ready?',vi:'Người canh cổng thử thách mọi vị khách. Bạn sẵn sàng chưa?',o:['I was ready tomorrow.','The gate is a bird.','Yes, I am ready.'],a:2,why:'"I was ready tomorrow" sai thì. Câu trả lời đúng: "Yes, I am ready."'}],
  taunt:['Only the pure of heart may pass!','Chỉ kẻ có trái tim trong sáng mới được đi qua!'],
  outro:'Người canh cổng cúi đầu. Tiếng hát vang khắp đền mây. Seraphina tặng bạn đôi cánh treo tường và mảnh từ điển thứ ba.'},
 {w:'hell',t:'Lâu Đài Lửa',npc:'Quỷ nhỏ Gruk',role:'quỷ con tốt bụng',item:'lavalamp',
  intro:'Mặt đất nứt toác, bạn rơi xuống Địa ngục. Sông dung nham sôi sùng sục, những linh hồn lạc lối chỉ còn biết gào thét vô nghĩa. Một quỷ nhỏ tên Gruk lén lút tiến lại gần.',
  lines:[{en:'Psst! You don\'t look like a demon. Are you lost?',vi:'Này! Trông bạn đâu giống quỷ. Bạn bị lạc à?',o:['Demons is my lunch.','Not really, I came here on purpose.','Lost is hot.'],a:1,why:'"On purpose" nghĩa là "cố ý". Bạn không lạc mà đến có mục đích.'},
   {en:'The Lord of Flames keeps the fourth piece in his castle. Do you want a shortcut?',vi:'Chúa tể Lửa giữ mảnh thứ tư trong lâu đài. Bạn muốn đi đường tắt không?',o:['Yes, please show me the way.','Shortcuts are delicious.','I want a castle of fish.'],a:0,why:'Gruk mời đi đường tắt. "Please show me the way" là lời nhờ chỉ đường.'},
   {en:'If he catches us, we\'re toast! Do you still want to go?',vi:'Nếu hắn bắt được thì chúng ta tiêu đời! Bạn vẫn muốn đi chứ?',o:['Toast is breakfast.','I am fire tomorrow.','Yes, we must be brave.'],a:2,why:'"We\'re toast" là thành ngữ nghĩa là "tiêu đời", không phải bánh mì nướng!'}],
  taunt:['I will burn your vocabulary to ashes!','Ta sẽ thiêu vốn từ của ngươi thành tro!'],
  outro:'Lửa trong lâu đài lụi tắt. Gruk nhảy cẫng lên và tặng bạn một chiếc đèn dung nham. Mảnh thứ tư đã về tay bạn.'},
 {w:'space',t:'Trạm Vũ Trụ Bỏ Hoang',npc:'Robot K-9',role:'robot bảo vệ trạm',item:'planets',
  intro:'Mảnh cuối cùng bị bắn lên Vũ trụ. Bạn ngồi tên lửa vượt qua vành đai thiên thạch và hạ cánh xuống một trạm vũ trụ bỏ hoang. Robot K-9 khởi động lại khi thấy bạn.',
  lines:[{en:'Beep. Identity unknown. Please state your mission.',vi:'Bíp. Không rõ danh tính. Hãy nêu nhiệm vụ của bạn.',o:['Mission is a planet.','My mission is to find the last page.','I state blue.'],a:1,why:'"State your mission" là yêu cầu nêu nhiệm vụ: "My mission is to..."'},
   {en:'Warning: the Star Devourer is approaching. Should we hide or fight?',vi:'Cảnh báo: Kẻ Nuốt Sao đang tiến lại gần. Chúng ta nên trốn hay chiến đấu?',o:['Hide the stars in my bag.','Fight is a sandwich.','We should fight together.'],a:2,why:'Câu hỏi "Should we...?" được trả lời bằng "We should + động từ".'},
   {en:'Final question: why do words matter to humans?',vi:'Câu hỏi cuối: vì sao từ ngữ quan trọng với con người?',o:['Because words help us understand each other.','Because robots eat words.','Words is a moon.'],a:0,why:'Câu hỏi "why" cần trả lời bằng "Because..." với lý do hợp lý.'}],
  taunt:['I have swallowed a thousand languages!','Ta đã nuốt chửng cả nghìn ngôn ngữ!'],
  outro:'Năm mảnh ghép lại, Cuốn Từ Điển Linh Hồn sáng rực. Chữ nghĩa trở lại khắp năm cõi. Boo, Olwen, Seraphina, Gruk và K-9 cùng reo hò: bạn chính là Người Giữ Từ!'}
];
const CNODE=[{k:'story',t:'Gặp gỡ',d:'Trò chuyện với nhân vật',ic:'scroll'},{k:'lesson',t:'Bài học từ',d:'6 câu nghĩa của từ',ic:'book'},{k:'listen',t:'Thử thách nghe',d:'Nghe và gõ lại từ',ic:'headphones'},{k:'lesson2',t:'Bài học câu',d:'Điền từ vào câu',ic:'pen'},{k:'boss',t:'Trùm chương',d:'',ic:'sword'}];
const CPOS=[[50,70],[24,190],[70,300],[30,410],[56,540]];
const cKey=(c,n)=>`c${c}n${n}`;
const cStars=(c,n)=>(S.camp||{})[cKey(c,n)]||0;
const cOpen=(c,n)=>isAdmin()||(n===0?(c===0||cStars(c-1,4)>0):cStars(c,n-1)>0);
function campProgress(){let done=0,stars=0,ch=0;CAMP.forEach((_,c)=>{CNODE.forEach((_,n)=>{const s=cStars(c,n);if(s){done++;stars+=s}});if(cStars(c,4))ch++});return{ch,done,total:CAMP.length*CNODE.length,stars}}
function campCur(){const i=CAMP.findIndex((_,c)=>!cStars(c,4));return CAMP[i<0?CAMP.length-1:i].w}
const ratioStars=r=>r>=.9?3:r>=.7?2:r>=.5?1:0;
const starsHTML=(n,cls)=>`<span class="stars ${cls||''}">${[0,1,2].map(i=>`<i class="${i<n?'on':''}">★</i>`).join('')}</span>`;
VIEWS.camp={title:'Chiến dịch: Cuốn Từ Điển Linh Hồn',sub:'Năm chương, năm cõi, năm trùm cuối',ic:'map',render(b){
  let ci=Math.max(0,CAMP.findIndex((_,c)=>!cStars(c,4)));if(ci<0)ci=0;let ctl=null,tm=0;const stop=()=>{if(ctl){ctl.stop();ctl=null}clearTimeout(tm);try{speechSynthesis.cancel()}catch(e){}};
  const CH=()=>CAMP[ci],words=()=>TCFG[CH().w].words.filter(w=>/^[a-z]+$/.test(w.w)),col=()=>WCOL[CH().w];
  const shell=h=>{b.innerHTML=`<div style="--cc:${col()}">${h}</div>`;return b.firstElementChild};
  function map(){stop();const C=CH();
    const W=shell(`<div class="chtabs">${CAMP.map((x,i)=>`<button data-ch="${i}" class="${i===ci?'on':''}" style="--cc:${WCOL[x.w]}" ${cOpen(i,0)?'':'disabled'}>${icon(cOpen(i,0)?WIC[x.w]:'lock')}Chương ${i+1}</button>`).join('')}</div>
      <div class="chban" id="cBan"><div class="ov"><div><span class="eyebrow">Chương ${ci+1} · ${WNAME(C.w)}</span><h3>${C.t}</h3><span class="small" style="color:#ddd">Đồng hành: ${C.npc}, ${C.role}</span></div><div style="text-align:right">${starsHTML(Math.round(CNODE.reduce((s,_,n)=>s+cStars(ci,n),0)/5))}<small style="display:block;color:#ccc">${CNODE.reduce((s,_,n)=>s+cStars(ci,n),0)}/15 sao</small></div></div></div>
      <div class="cmap" style="height:620px"><svg class="pth" viewBox="0 0 100 620" preserveAspectRatio="none"><path d="${CPOS.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')}" stroke="${col()}" stroke-opacity=".5" stroke-width="3" fill="none" stroke-dasharray="2 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      ${CNODE.map((N,n)=>{const op=cOpen(ci,n),st=cStars(ci,n),cur=op&&!st;return `<button class="cnode ${N.k==='boss'?'boss':''} ${op?'':'lk'} ${st?'dn':''} ${cur?'cur':''}" style="left:${CPOS[n][0]}%;top:${CPOS[n][1]}px" data-node="${n}" ${op?'':'disabled'}><span class="cb">${icon(op?N.ic:'lock')}</span><b>${N.k==='boss'?TCFG[C.w].boss:N.t}</b><small>${N.k==='boss'?'Trùm chương':N.d}</small>${starsHTML(st)}</button>`}).join('')}</div>
      ${cStars(ci,4)?`<div class="card" style="margin-top:12px"><p>${esc(C.outro)}</p></div>`:''}`);
    try{$('#cBan',b).prepend(thumb(C.w,900,300))}catch(e){}}
  function done(n,stars,line){const key=cKey(ci,n),prev=cStars(ci,n),C=CH();let rw=[];
    if(stars>prev){S.camp[key]=stars;const cd=prev?(stars-prev)*5:10+stars*5;S.candy+=cd;S.candyTotal+=cd;rw.push(cd+' kẹo')}
    if(n===4&&!prev&&stars){grant({k:'item',id:C.item},'Phần thưởng chương '+(ci+1));S.freePacks++;S.candy+=50;S.candyTotal+=50;rw.push(ITEMS[C.item].vi,'1 gói thẻ','50 kẹo');if(ci===CAMP.length-1)S.flags.keeper=1}
    save();renderExtra();checkAch();if(stars)candyBurst();
    const nx=n<4?n+1:null,nextCh=n===4&&ci<CAMP.length-1;
    shell(`<div class="result"><h3>${stars?(n===4?'Chiến thắng!':'Hoàn thành!'):'Chưa qua được'}</h3>${starsHTML(stars,'bigstars')}<p class="score">${line}</p>${rw.length?`<p class="muted">Phần thưởng: ${rw.join(' · ')}</p>`:''}${n===4&&stars?`<div class="card" style="margin-top:14px;text-align:left"><p>${esc(C.outro)}</p></div>`:''}
      <div class="row center" style="margin-top:18px;gap:8px;flex-wrap:wrap">${stars&&nx!=null?`<button class="btn primary" data-node="${nx}">Chặng tiếp theo</button>`:''}${stars&&nextCh?`<button class="btn primary" data-goch="${ci+1}">Sang chương ${ci+2}</button>`:''}<button class="btn ${stars?'':'primary'}" data-node="${n}">${icon('refresh')}${stars?'Chơi lại để thêm sao':'Thử lại'}</button><button class="btn" data-map>Về bản đồ</button></div></div>`)}
  function story(){stop();const C=CH();let i=0;
    const W=shell(`<div class="narr"><span class="eyebrow">Chương ${ci+1}</span><h3>${C.t}</h3><p>${esc(C.intro)}</p><button class="btn primary" id="stGo">Tiếp tục</button></div>`);
    $('#stGo',b).onclick=()=>{shell(`<div class="vnw" id="vn"><div class="tools"><button class="btn sm" id="vnS">${icon('volume')}Nghe lại</button><button class="btn sm" id="vnT">Dịch</button></div><div class="npc">${NPCART[C.w]}</div><div class="bub"><span class="nm">${C.npc}</span><div class="en" id="vnE"></div><div class="vi" id="vnV" hidden></div></div><div class="chs" id="vnC"></div></div>`);
      try{$('#vn',b).prepend(thumb(C.w,900,560))}catch(e){}$('#vnS',b).onclick=()=>speak(C.lines[i].en);$('#vnT',b).onclick=()=>{$('#vnV',b).hidden=!$('#vnV',b).hidden};line()};
    function line(){const L=C.lines[i],E=$('#vnE',b);$('#vnV',b).textContent=L.vi;$('#vnV',b).hidden=true;$('#vnC',b).innerHTML='';E.textContent='';let k=0;speak(L.en);
      const ty=()=>{if(!$('#vnE',b))return;E.textContent=L.en.slice(0,++k);if(k<L.en.length)tm=setTimeout(ty,22);else $('#vnC',b).innerHTML=L.o.map((o,j)=>`<button data-ans="${j}">${esc(o)}</button>`).join('')};ty()}
    let miss=0;b.onclick=e=>{const x=e.target.closest('[data-ans]');if(!x||current!=='camp')return;const L=C.lines[i],j=+x.dataset.ans;
      if(j===L.a){x.classList.add('right');$$('#vnC button',b).forEach(y=>y.disabled=true);sfx('ok');speak(L.o[j]);tm=setTimeout(()=>{i++;if(i<C.lines.length)line();else{b.onclick=null;addXP(15,'Chiến dịch · gặp gỡ');done(0,Math.max(1,3-miss),`Bạn đã trò chuyện cùng ${C.npc}${miss?` · chọn sai ${miss} lần`:' · không sai câu nào'}`)}},1100)}
      else{x.classList.add('wrong');x.disabled=true;miss++;sfx('bad');$('#vnV',b).hidden=false;$('#vnV',b).textContent=L.vi+' · '+L.why}}}
  function lesson(n){stop();const pool=words(),qs=pick(pool,6).map((w,k)=>mkQ(w,pool,n===1?(k%3===2?'vi2en':'en2vi'):(k%2?'cloze':'vi2en')));
    shell(`<div class="clue"><small>Chương ${ci+1} · ${CNODE[n].t}</small><b>${n===1?'Chọn nghĩa đúng':'Chọn từ đúng cho câu'}</b></div><div id="cq"></div>`);
    ctl=seqQuiz($('#cq',b),{qs,time:12,say:n===1,onDone:s=>{ctl=null;addXP(8+s*2,'Chiến dịch · '+CNODE[n].t);done(n,ratioStars(s/qs.length),`${s}/${qs.length} câu đúng`)}})}
  function listen(){stop();const L=pick(words(),5);let i=0,sc=0,tries=0;
    const W=shell(`<div class="lis"><div class="clue"><small>Chương ${ci+1} · Thử thách nghe</small><b id="liN">Từ 1/5</b></div><button class="spk" id="liS" aria-label="Nghe từ">${icon('volume')}</button><button class="btn sm" id="liSl">Nghe chậm</button><div class="hint" id="liH"></div>
      <form id="liF" class="stack" style="gap:10px;width:100%"><input class="field" id="liI" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ bạn nghe được"><div class="row center" style="gap:8px"><button class="btn primary">Kiểm tra</button><button type="button" class="btn" id="liM">Xem nghĩa</button></div></form><p class="muted" id="liX">&nbsp;</p></div>`);
    const show=()=>{const w=L[i];tries=0;$('#liN',b).textContent=`Từ ${i+1}/5`;$('#liH',b).textContent=w.w[0]+' _'.repeat(w.w.length-1).replace(/ /g,' ');$('#liI',b).value='';$('#liX',b).innerHTML=canSpeak()?'Bấm loa để nghe':`Máy không hỗ trợ đọc. Gợi ý nghĩa: <b>${esc(w.vi)}</b>`;speak(w.w);setTimeout(()=>{const f=$('#liI',b);if(f)f.focus()},50)};
    $('#liS',b).onclick=()=>speak(L[i].w);$('#liSl',b).onclick=()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(L[i].w);u.lang='en-US';u.rate=.45;if(voice)u.voice=voice;speechSynthesis.speak(u)}catch(e){}};
    $('#liM',b).onclick=()=>{$('#liX',b).innerHTML=`Nghĩa: <b>${esc(L[i].vi)}</b>`};
    $('#liF',b).onsubmit=e=>{e.preventDefault();const w=L[i],v=norm($('#liI',b).value);if(!v)return;
      if(v===w.w){sc+=tries?.5:1;sfx('ok');$('#liX',b).innerHTML=`Chính xác: <b>${w.w}</b> · ${esc(w.vi)}`;next()}
      else if(++tries<2){sfx('bad');$('#liH',b).textContent=w.w.slice(0,Math.ceil(w.w.length/2))+' _'.repeat(w.w.length-Math.ceil(w.w.length/2));$('#liX',b).innerHTML=`Chưa đúng, thử lần nữa. Nghĩa là <b>${esc(w.vi)}</b>`;speak(w.w)}
      else{sfx('bad');$('#liX',b).innerHTML=`Đáp án: <b>${w.w}</b> · ${esc(w.vi)}`;next()}};
    function next(){$('#liF button.primary',b).disabled=true;tm=setTimeout(()=>{const B=$('#liF button.primary',b);if(B)B.disabled=false;i++;if(i<L.length)show();else{addXP(8+Math.round(sc*3),'Chiến dịch · thử thách nghe');done(2,ratioStars(sc/L.length),`${sc}/5 điểm nghe`)}},1300)}
    show()}
  function boss(){stop();const C=CH(),pool=words(),all=[...pool,...pool].map((w,k)=>mkQ(w,pool,['en2vi','vi2en','cloze'][k%3]));let hp=100,hearts=3,combo=0,over=false;
    shell(`<div class="bb"><div class="bb-top"><div class="bb-hp"><b>${TCFG[C.w].boss}</b><div class="hpbar"><i id="bbH"></i></div></div><div class="hearts" id="bbP">♥♥♥</div></div>
      <div class="bb-stage" id="bbS"><div class="fl"></div><div class="bb-art" id="bbA">${bossArt(C.w)}</div><div class="taunt" id="bbT">“${C.taunt[0]}”<small>${C.taunt[1]}</small></div></div><div id="bbQ"></div></div>`);
    speak(C.taunt[0]);tm=setTimeout(()=>{const t=$('#bbT',b);if(t)t.style.opacity=0},3800);HX.stinger&&HX.stinger();
    const A=()=>$('#bbA',b),St=()=>$('#bbS',b);
    const end=win=>{over=true;if(ctl){ctl.stop();ctl=null}if(win){A().classList.add('dead');HX.screech&&HX.screech();setTimeout(()=>{addXP(40,'Hạ '+TCFG[C.w].boss);done(4,hearts,`Bạn đã hạ ${TCFG[C.w].boss} · còn ${hearts} tim`)},1100)}else{HX.growl&&HX.growl();setTimeout(()=>done(4,0,`${TCFG[C.w].boss} còn ${hp}% máu. Ôn lại từ rồi thử lần nữa nhé.`),900)}};
    ctl=seqQuiz($('#bbQ',b),{qs:shuffle(all),time:hp<50?7:9,onStep:(ok)=>{if(over)return;
      if(ok){combo++;const d=Math.min(30,14+combo*3);hp=Math.max(0,hp-d);$('#bbH',b).style.width=hp+'%';const a=A();a.classList.remove('hit');void a.offsetWidth;a.classList.add('hit');HX.thump&&HX.thump(.3);
        St().insertAdjacentHTML('beforeend',`<span class="dmg" style="left:${40+Math.random()*20}%;top:40%">-${d}${combo>2?' ×'+combo:''}</span>`);setTimeout(()=>{const x=$('.dmg',b);if(x)x.remove()},900);
        if(hp<50&&!a.classList.contains('rage')){a.classList.add('rage');toast(TCFG[C.w].boss+' nổi giận!','tấn công mạnh hơn')}if(hp<=0)end(true)}
      else{combo=0;hearts--;$('#bbP',b).textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts);const s=St();s.classList.remove('atk');void s.offsetWidth;s.classList.add('atk');HX.slam&&HX.slam();const P=b.closest('.panel');if(P){P.classList.remove('shake');void P.offsetWidth;P.classList.add('shake')}if(hearts<=0)end(false)}}})}
  const go=n=>{const k=CNODE[n].k;if(!cOpen(ci,n))return;k==='story'?story():k==='listen'?listen():k==='boss'?boss():lesson(n)};
  b.addEventListener('click',e=>{let x;if(x=e.target.closest('[data-ch]')){ci=+x.dataset.ch;map();return}if(x=e.target.closest('[data-goch]')){ci=+x.dataset.goch;map();return}
    if(e.target.closest('[data-map]')){map();return}if(x=e.target.closest('[data-node]')){go(+x.dataset.node)}});
  map();return()=>{stop();b.onclick=null};
}};
ACH.push(['camp1','Mảnh ghép đầu tiên','Hoàn thành chương 1 của chiến dịch',()=>!!(S.camp&&S.camp.c0n4),'map'],['keeper','Người Giữ Từ','Hoàn thành cả 5 chương chiến dịch',()=>!!S.flags.keeper,'crown']);
/* boot */
renderHome();
