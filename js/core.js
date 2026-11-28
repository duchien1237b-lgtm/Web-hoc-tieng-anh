/* ---------- icons ---------- */
const IC={
 bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
 trophy:'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z',
 calendar:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
 chart:'M3 3v18h18M8 17v-6M13 17V7M18 17v-4',
 cauldron:'M3 10h18M5 10c0 6 3 10 7 10s7-4 7-10M7 19l-1.5 3M17 19l1.5 3M9 7c0-1.5 1-2.5 2.5-2.5M14 7.5c0-2 2-2.5 2-4.5',
 search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
 ghost:'M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z',
 mic:'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
 pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
 cards:'M2 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM7 2h13a2 2 0 0 1 2 2v12',
 book:'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z',
 headphones:'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3',
 timer:'M10 2h4M12 14l3-3M12 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',
 volume:'M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
 mute:'M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6',
 x:'M18 6 6 18M6 6l12 12',
 back:'M19 12H5M12 19l-7-7 7-7',
 check:'M20 6 9 17l-5-5',
 flame:'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z',
 keyboard:'M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 shuffle:'M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
 zap:'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
 pumpkin:'M12 6c-5 0-9 3-9 7.5S7 21 12 21s9-3 9-7.5S17 6 12 6zM12 6c-2 0-3 3-3 7.5S10 21 12 21M12 6c2 0 3 3 3 7.5S14 21 12 21M12 6V3l2-1',
 map:'M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3zM9 3v15M15 6v15',
 play:'M7 4l13 8-13 8z',
 pause:'M7 4h3v16H7zM14 4h3v16h-3z',
 refresh:'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
 sparkle:'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z',
 repeat:'M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3',
 bulb:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
 eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'
};
const icon=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- content ---------- */
const WORDS=[
 {w:'haunted',ipa:'/ˈhɔːn.tɪd/',p:'adj',vi:'bị ma ám',ex:'Nobody has lived in the haunted house for fifty years.'},
 {w:'lantern',ipa:'/ˈlæn.tən/',p:'n',vi:'đèn lồng',ex:'She carried a lantern through the dark forest.'},
 {w:'whisper',ipa:'/ˈwɪs.pər/',p:'v',vi:'thì thầm',ex:'The wind seemed to whisper my name.'},
 {w:'shiver',ipa:'/ˈʃɪv.ər/',p:'v',vi:'rùng mình',ex:'I shivered when the door creaked open.'},
 {w:'eerie',ipa:'/ˈɪə.ri/',p:'adj',vi:'kỳ quái, rợn người',ex:'An eerie silence fell over the village.'},
 {w:'cauldron',ipa:'/ˈkɔːl.drən/',p:'n',vi:'cái vạc',ex:'The witch stirred the soup in her cauldron.'},
 {w:'costume',ipa:'/ˈkɒs.tjuːm/',p:'n',vi:'trang phục hóa trang',ex:'My costume this year is a friendly vampire.'},
 {w:'midnight',ipa:'/ˈmɪd.naɪt/',p:'n',vi:'nửa đêm',ex:'The clock struck midnight and the lights went out.'},
 {w:'creep',ipa:'/kriːp/',p:'v',vi:'rón rén, bò lén',ex:'The cat likes to creep along the fence.'},
 {w:'brave',ipa:'/breɪv/',p:'adj',vi:'dũng cảm',ex:'Be brave and open the door.'},
 {w:'harvest',ipa:'/ˈhɑː.vɪst/',p:'n',vi:'mùa gặt',ex:'The pumpkin harvest was huge this year.'},
 {w:'fog',ipa:'/fɒɡ/',p:'n',vi:'sương mù',ex:'Thick fog covered the whole valley.'},
 {w:'grave',ipa:'/ɡreɪv/',p:'n',vi:'ngôi mộ',ex:'Flowers were placed on every grave.'},
 {w:'spell',ipa:'/spel/',p:'n',vi:'câu thần chú',ex:'The wizard cast a spell on the old castle.'},
 {w:'candle',ipa:'/ˈkæn.dəl/',p:'n',vi:'cây nến',ex:'Light a candle inside the pumpkin.'},
 {w:'scream',ipa:'/skriːm/',p:'v',vi:'hét lên',ex:'Everyone screamed when the ghost appeared.'},
 {w:'mystery',ipa:'/ˈmɪs.tər.i/',p:'n',vi:'điều bí ẩn',ex:'Who took the candy is still a mystery.'},
 {w:'delight',ipa:'/dɪˈlaɪt/',p:'n',vi:'niềm vui thích',ex:'The children shouted with delight.'},
 {w:'vanish',ipa:'/ˈvæn.ɪʃ/',p:'v',vi:'biến mất',ex:'The ghost vanished into thin air.'},
 {w:'shadow',ipa:'/ˈʃæd.əʊ/',p:'n',vi:'cái bóng',ex:'A long shadow moved across the wall.'},
 {w:'curious',ipa:'/ˈkjʊə.ri.əs/',p:'adj',vi:'tò mò',ex:'The curious boy looked inside the box.'},
 {w:'ancient',ipa:'/ˈeɪn.ʃənt/',p:'adj',vi:'cổ xưa',ex:'They found an ancient map in the attic.'},
 {w:'gather',ipa:'/ˈɡæð.ər/',p:'v',vi:'tụ tập, thu thập',ex:'Friends gather around the fire to tell stories.'},
 {w:'frighten',ipa:'/ˈfraɪ.tən/',p:'v',vi:'làm sợ hãi',ex:'Loud noises frighten my little dog.'},
 {w:'treasure',ipa:'/ˈtreʒ.ər/',p:'n',vi:'kho báu',ex:'The pirates buried their treasure on the island.'},
 {w:'wander',ipa:'/ˈwɒn.dər/',p:'v',vi:'đi lang thang',ex:'We wandered through the quiet streets.'},
 {w:'moonlight',ipa:'/ˈmuːn.laɪt/',p:'n',vi:'ánh trăng',ex:'The lake shone in the moonlight.'},
 {w:'skeleton',ipa:'/ˈskel.ɪ.tən/',p:'n',vi:'bộ xương',ex:'A plastic skeleton hung by the door.'},
 {w:'rumor',ipa:'/ˈruː.mər/',p:'n',vi:'tin đồn',ex:'There is a rumor that the school is haunted.'},
 {w:'courage',ipa:'/ˈkʌr.ɪdʒ/',p:'n',vi:'lòng can đảm',ex:'It takes courage to speak in front of the class.'}
];
const GRAMMAR_Q=[
 {q:'I <span class="blank"></span> (watch) a horror film when someone knocked on the door.',o:['was watching','watched','am watching','were watching'],a:0,ex:'Hành động đang diễn ra (xem phim) bị hành động khác chen ngang (knocked) → quá khứ tiếp diễn, chủ ngữ I đi với was.'},
 {q:'While the children <span class="blank"></span> costumes, their mum carved the pumpkin.',o:['made','were making','was making','make'],a:1,ex:'Sau while thường dùng quá khứ tiếp diễn; children là số nhiều nên dùng were making.'},
 {q:'The candle <span class="blank"></span> out when the wind blew.',o:['was going','goes','went','has gone'],a:2,ex:'Hai hành động ngắn, nối tiếp nhau trong quá khứ → cả hai dùng quá khứ đơn.'},
 {q:'What <span class="blank"></span> you <span class="blank"></span> at 11 p.m. last night?',o:['did / do','was / doing','are / doing','were / doing'],a:3,ex:'Hỏi về việc đang làm tại một thời điểm cụ thể trong quá khứ → were + you + V-ing.'},
 {q:'They <span class="blank"></span> through the forest when they saw a strange light.',o:['were walking','walked','was walking','walk'],a:0,ex:'Đang đi (bối cảnh) thì thấy ánh sáng (sự việc chen ngang) → were walking … saw.'},
 {q:'I <span class="blank"></span> my keys while I was running from the dog.',o:['was losing','lost','lose','have lost'],a:1,ex:'Mất chìa khóa là hành động ngắn, xảy ra trong lúc đang chạy → quá khứ đơn.'}
];
const PASSAGE={title:'The Lantern Keeper of Willow Hill',paras:[
 'Every autumn, when the [[fog]] rolls down Willow Hill, old Mr. Hale walks to the graveyard with a [[lantern]]. The villagers [[whisper|whisper]] that he is looking for a ghost. Some children think the [[rumor]] is true, and they [[shiver]] when they see his light moving between the [[graves|grave]] at [[midnight]].',
 'Last year, a [[curious]] girl named Lan decided to follow him. She was [[brave]], but her hands were shaking. She [[crept|creep]] behind an [[ancient]] oak tree and watched. Mr. Hale did not call any spirits. Instead, he [[gathered|gather]] fallen leaves and lit small [[candles|candle]] on each grave.',
 '"Why do you come here every night?" Lan asked. The old man smiled. "My wife loved this season," he said. "She used to say that [[moonlight]] makes even [[shadows|shadow]] look kind." Lan felt her fear [[vanish]]. Since that night, she brings a candle too.'
]};
const READING_Q=[
 {q:'Dân làng nghĩ ông Hale lên nghĩa trang để làm gì?',o:['To find treasure','To look for a ghost','To harvest pumpkins','To meet the children'],a:1,ex:'Câu 3: The villagers whisper that he is looking for a ghost.'},
 {q:'Lan đã nấp ở đâu?',o:['Behind a gravestone','Inside the church','Behind an oak tree','Under a bridge'],a:2,ex:'She crept behind an ancient oak tree and watched.'},
 {q:'Thực ra ông Hale làm gì ở nghĩa trang?',o:['He calls spirits','He lights candles on the graves','He digs for treasure','He sings old songs'],a:1,ex:'He gathered fallen leaves and lit small candles on each grave.'},
 {q:'Cuối câu chuyện Lan cảm thấy thế nào?',o:['More frightened','Angry with Mr. Hale','Her fear disappeared','Bored and sleepy'],a:2,ex:'Lan felt her fear vanish: nỗi sợ biến mất.'},
 {q:'Từ "vanish" gần nghĩa nhất với từ nào?',o:['appear','disappear','grow','return'],a:1,ex:'vanish = disappear (biến mất).'}
];
const DICT_S=['The fog rolled in after midnight.','She lit a candle in the window.','Nobody believed the old rumor.','A black cat crept across the road.','We were telling ghost stories when the lights went out.','The pumpkin glowed in the dark.'];
const PAIRS=[['ship','sheep','/ɪ/ ngắn và /iː/ dài'],['think','sink','/θ/ đặt lưỡi giữa răng, /s/ thì không'],['light','right','/l/ chạm lợi, /r/ cong lưỡi'],['bat','bad','/t/ vô thanh, /d/ hữu thanh'],['fan','van','/f/ vô thanh, /v/ hữu thanh'],['cut','cat','/ʌ/ ngắn gọn, /æ/ mở rộng miệng'],['three','tree','/θ/ và /t/'],['wet','vet','/w/ tròn môi, /v/ răng chạm môi'],['pen','pan','/e/ và /æ/'],['full','fool','/ʊ/ ngắn và /uː/ dài']];
const SHADOW=['Do you *want* to come to the *par*ty on *Fri*day?','I have *ne*ver *seen* anything so *cree*py.','Let\'s *carve* a *pump*kin to*ge*ther.','She is *dressed* as a *witch* this *year*.','What a *beau*tiful *moon*light *night*.','*Some*one is *knock*ing at the *door*.'];
const IDIOMS=[
 {i:'a skeleton in the closet',vi:'một bí mật đáng xấu hổ được giấu kín',ex:'Every old family has a skeleton in the closet.'},
 {i:'give someone the creeps',vi:'khiến ai đó thấy rợn người',ex:'That old doll in the attic gives me the creeps.'},
 {i:'once in a blue moon',vi:'năm thì mười họa, rất hiếm khi',ex:'I only stay up past midnight once in a blue moon.'},
 {i:'scared stiff',vi:'sợ cứng cả người',ex:'We were scared stiff when the door slammed shut.'},
 {i:'my blood ran cold',vi:'tôi lạnh cả sống lưng',ex:'My blood ran cold when I heard footsteps upstairs.'},
 {i:'come back to haunt you',vi:'(lỗi lầm cũ) quay lại gây hậu quả',ex:'Skipping grammar now may come back to haunt you in the exam.'},
 {i:'dead tired',vi:'mệt rã rời',ex:'After the party, everyone was dead tired.'},
 {i:'a witch hunt',vi:'cuộc truy lùng, buộc tội thiếu căn cứ',ex:'The investigation turned into a witch hunt.'}
];
const ROAD=[
 {t:'Âm cơ bản & cặp âm',d:'Phân biệt /ɪ/ và /iː/, /θ/ và /s/ qua nghe chọn',v:'pron'},
 {t:'Từ vựng nền tảng',d:'Flashcard 10 thẻ mỗi lượt, đánh dấu từ đã thuộc',v:'flash'},
 {t:'Quá khứ đơn & quá khứ tiếp diễn',d:'Bài giảng ngắn kèm 6 câu luyện',v:'grammar'},
 {t:'Đọc hiểu đoạn ngắn',d:'Khoảng 180 từ, 5 câu hỏi, tra nghĩa ngay trong bài',v:'reading'},
 {t:'Nghe chép chính tả',d:'Câu ngắn, có tốc độ chậm',v:'dictation'},
 {t:'Phản xạ 60 giây',d:'Quiz tốc độ để chốt lại kho từ',v:'rush'}
];
const LEAD=[['Mai Anh',2480],['Quốc Bảo',2210],['Thùy Linh',1975],['Đức Minh',1640],['Hà Vy',1320],['Tuấn Kiệt',980],['Ngọc Trâm',720],['Gia Huy',410]];
const TASKS=[{id:'vocab',t:'Ôn từ vựng cá nhân',v:'flash'},{id:'reading',t:'Luyện đọc',v:'reading'},{id:'dictation',t:'Nghe chép chính tả',v:'dictation'},{id:'speaking',t:'Tập nói shadowing',v:'pron'},{id:'game',t:'Chơi một minigame',v:'ghost'}];
const EVENT_END=new Date(2026,9,31,23,0,0);

/* ---------- utils ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pad=n=>String(n).padStart(2,'0');
const norm=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();

/* ---------- state ---------- */
const KEY='hollow-lingo-v1';
const DEF=()=>({name:'Wanderer',xp:0,eventXp:0,streak:0,lastDay:null,history:{},daily:{date:dayKey(),tasks:{}},done:{},cards:{},pomos:0,challenge:{date:null,best:0},log:[{t:Date.now(),m:'Chào mừng đến Hollow Lingo! Bắt đầu với một việc trong ngày nhé.'}],unread:1,rate:.9,ambient:false});
let S;
try{S=Object.assign(DEF(),JSON.parse(localStorage.getItem(KEY))||{})}catch(e){S=DEF()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function rollDay(){
  const t=dayKey();
  if(!S.daily||S.daily.date!==t)S.daily={date:t,tasks:{}};
  if(S.lastDay){const diff=Math.round((new Date(t)-new Date(S.lastDay))/864e5);if(diff>1)S.streak=0}
}
rollDay();
const LV=250;
const level=()=>Math.floor(S.xp/LV)+1;
function log(m){S.log.unshift({t:Date.now(),m});S.log=S.log.slice(0,40);S.unread=(S.unread||0)+1}

function addXP(n,why){
  n=Math.round(n); if(n<=0)return;
  const before=level(), t=dayKey();
  if(S.lastDay!==t){
    const diff=S.lastDay?Math.round((new Date(t)-new Date(S.lastDay))/864e5):99;
    S.streak=diff===1?S.streak+1:1; S.lastDay=t;
    setTimeout(()=>toast(`Chuỗi ${S.streak} ngày`,'giữ lửa mỗi ngày nhé'),700);
  }
  S.xp+=n; S.history[t]=(S.history[t]||0)+n;
  if(new Date()<EVENT_END)S.eventXp+=n;
  log(`+${n} XP · ${why}`); toast(`+${n} XP`,why); sfx('xp');
  if(level()>before){setTimeout(()=>{toast(`Lên cấp ${level()}!`,'kẹo bay khắp nơi');candyBurst()},500)}
  save(); renderHome();
}
function completeTask(id){
  rollDay();
  if(S.daily.tasks[id])return;
  S.daily.tasks[id]=true;
  const all=TASKS.every(t=>S.daily.tasks[t.id]);
  save();
  addXP(10,'Hoàn thành: '+TASKS.find(t=>t.id===id).t);
  if(all)setTimeout(()=>{addXP(30,'Xong cả 5 việc hôm nay');candyBurst()},900);
}
function markDone(v){S.done[v]=true;save()}

/* ---------- audio ---------- */
let AC=null, amb=null;
function ensureAudio(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}}
function sfx(type){
  if(!AC)return;
  try{
    const now=AC.currentTime;
    const seq={ok:[523,784],bad:[180,140],xp:[660,880,1320],flip:[420],pop:[900,1400]}[type]||[440];
    seq.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type==='bad'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,now+i*.07);g.gain.linearRampToValueAtTime(type==='bad'?.05:.08,now+i*.07+.01);g.gain.exponentialRampToValueAtTime(.0001,now+i*.07+.22);o.connect(g).connect(AC.destination);o.start(now+i*.07);o.stop(now+i*.07+.25)});
  }catch(e){}
}
function toggleAmbient(on){
  ensureAudio(); if(!AC)return;
  if(on&&!amb){
    const len=AC.sampleRate*2,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);let last=0;
    for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2}
    const src=AC.createBufferSource();src.buffer=buf;src.loop=true;
    const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;
    const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.08;lg.gain.value=320;lfo.connect(lg).connect(lp.frequency);
    const g=AC.createGain();g.gain.value=0;g.gain.linearRampToValueAtTime(.35,AC.currentTime+2);
    const dr=AC.createOscillator(),dg=AC.createGain();dr.type='sine';dr.frequency.value=55;dg.gain.value=.025;
    src.connect(lp).connect(g).connect(AC.destination);dr.connect(dg).connect(AC.destination);
    src.start();lfo.start();dr.start();amb={src,lfo,dr,g,dg};
  }else if(!on&&amb){try{amb.src.stop();amb.lfo.stop();amb.dr.stop()}catch(e){}amb=null}
  S.ambient=on;save();paintAmb();
}
function paintAmb(){const b=$('#ambBtn');b.innerHTML=icon(S.ambient&&amb?'volume':'mute');b.setAttribute('aria-label',S.ambient&&amb?'Tắt âm thanh nền':'Bật âm thanh nền')}

let voice=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices();voice=vs.find(v=>/en[-_]US/i.test(v.lang)&&/Google|Samantha|Jenny|Aria|Natural/i.test(v.name))||vs.find(v=>/^en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
const canSpeak=()=>'speechSynthesis' in window && typeof SpeechSynthesisUtterance!=='undefined';
function speak(t,rate){
  if(!canSpeak()){toast('Không phát được giọng đọc','trình duyệt chưa hỗ trợ, thử Chrome hoặc Edge');return false}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';if(voice)u.voice=voice;u.rate=rate||S.rate;speechSynthesis.speak(u);return true}catch(e){return false}
}

/* ---------- toast & confetti ---------- */
function toast(a,b){
  const el=document.createElement('div');el.className='toast';el.innerHTML=`${icon('sparkle')}<span>${a}${b?` <small>${b}</small>`:''}</span>`;
  const box=$('#toasts');box.appendChild(el);while(box.children.length>3)box.firstChild.remove();
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),300)},2400);
}
function candyBurst(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cols=['#ef8a2b','#f6cf45','#a6c978','#9b7fd0','#e7efc9'];
  for(let i=0;i<34;i++){const c=document.createElement('i');c.className='candy';const a=Math.random()*Math.PI*2,d=160+Math.random()*260;
    c.style.cssText=`background:${cols[i%5]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d+120}px;--r:${Math.random()*720}deg;border-radius:${i%3?'3px':'50%'}`;
    document.body.appendChild(c);setTimeout(()=>c.remove(),1400)}
}

/* ---------- home ---------- */
const BOOKS=[
 {v:'flash',ic:'cards',t:'Học từ vựng',d:'Flashcard lật 3D có phát âm, IPA và câu ví dụ.',m:['10 thẻ','+20 XP']},
 {v:'review',ic:'repeat',t:'Ôn từ vựng',d:'Nhìn nghĩa tiếng Việt, gõ lại từ tiếng Anh. Ưu tiên từ bạn chưa nhớ.',m:['8 câu','+3 XP/câu']},
 {v:'grammar',ic:'pen',t:'Học ngữ pháp',d:'Quá khứ đơn và quá khứ tiếp diễn qua những câu chuyện đêm Halloween.',m:['Bài giảng','6 câu']},
 {v:'reading',ic:'book',t:'Luyện đọc',d:'Truyện ngắn "The Lantern Keeper". Chạm vào từ gạch chân để xem nghĩa.',m:['180 từ','5 câu hỏi']},
 {v:'dictation',ic:'headphones',t:'Nghe chép chính tả',d:'Nghe câu, gõ lại, xem từng từ đúng sai được tô màu.',m:['6 câu','tốc độ chậm']},
 {v:'pron',ic:'mic',t:'Luyện phát âm',d:'Nghe phân biệt cặp âm dễ nhầm và nói nhại theo câu có trọng âm.',m:['Cặp âm','Shadowing']}
];
const GAMES=[
 {v:'corridor',ic:'eye',t:'Corridor 13',vn:'Hành lang số 13',d:'Soi đèn pin tìm đúng từ trước khi thứ ở cuối hành lang tới gần.',nw:1,cls:'horror'},
 {v:'ghost',ic:'ghost',t:'Ghost Typer',vn:'Đuổi ma bằng bàn phím',d:'Gõ đúng từ trước khi con ma chạm đất.'},
 {v:'hangman',ic:'pumpkin',t:'Jack o Word',vn:'Đoán chữ bí ngô',d:'Đoán từng chữ cái trước khi bí ngô sáng đèn.'},
 {v:'memory',ic:'grid',t:'Crypt Match',vn:'Lật thẻ hầm mộ',d:'Ghép từ tiếng Anh với nghĩa tiếng Việt.'},
 {v:'scramble',ic:'cauldron',t:'Witch Brew',vn:'Vạc chữ xáo trộn',d:'Nhặt chữ trong vạc để ghép lại thành từ.'},
 {v:'rush',ic:'zap',t:'Midnight Rush',vn:'Đua 60 giây',d:'Trả lời liên tục, chuỗi đúng nhân điểm.'}
];
const TOOLS=[['pomo','timer','Pomodoro'],['dict','search','Tra từ'],['stats','chart','Thống kê'],['ranks','trophy','Bảng xếp hạng'],['cal','calendar','Lịch học'],['boo','ghost','Thành ngữ ma mị'],['path','map','Lộ trình']];

function buildHome(){
  $$('[data-ic]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.ic)));
  $('#bellBtn').innerHTML=icon('bell')+'<i class="dot" id="bellDot"></i>';
  $('#stBack').innerHTML=icon('x');
  const chips=[['srs','repeat','Ôn tập thông minh'],['tutor','chat','Nói chuyện với Boo AI'],['flash','cards','Học từ vựng'],['grammar','pen','Học ngữ pháp'],['story','scroll','Truyện tương tác'],['haunted','house','Nhà ma'],['corridor','eye','Hành lang 13']];
  $('#chips').innerHTML=chips.map(([v,i,t])=>`<button class="chip" data-open="${v}">${icon(i)}${t}</button>`).join('');
  $('#books').innerHTML=BOOKS.map(b=>`<button class="book" data-open="${b.v}"><div class="seal">${icon(b.ic)}</div><h3>${b.t}</h3><p>${b.d}</p><div class="meta">${b.m.map((x,i)=>`<span class="tag ${i===1&&/XP/.test(x)?'xp':''}">${x}</span>`).join('')}<span class="tag ok" data-done="${b.v}" hidden>Đã học</span></div></button>`).join('');
  $('#games').innerHTML=GAMES.map(g=>`<button class="stone ${g.cls||''}" data-open="${g.v}"><div class="seal">${icon(g.ic)}</div><h3>${g.t}</h3><div class="vn">${g.vn}</div><p>${g.d}</p><div class="meta">${g.nw?`<span class="tag new">${g.cls?'Mới · kinh dị':'Mới'}</span>`:''}<span class="tag xp">XP theo điểm</span><span class="tag ok" data-done="${g.v}" hidden>Đã chơi</span></div></button>`).join('');
  $('#tools').innerHTML=TOOLS.map(([v,i,t])=>`<button class="tool" data-open="${v}">${icon(i)}${t}</button>`).join('');
}
function renderHome(){
  rollDay();
  const h=new Date().getHours();
  $('#daypart').textContent=h<5?'Midnight':h<12?'Morning':h<17?'Afternoon':h<21?'Evening':'Night';
  $('#hname').textContent=S.name||'Wanderer';
  const done=TASKS.filter(t=>S.daily.tasks[t.id]).length;
  $('#taskCount').textContent=`${done}/${TASKS.length}`;
  $('#tasks').innerHTML=TASKS.map(t=>`<button class="task ${S.daily.tasks[t.id]?'done':''}" data-open="${t.v}"><i class="box">${icon('check')}</i><span>${t.t}</span></button>`).join('');
  $('#streak').textContent=S.streak;
  const lv=level(),cur=S.xp%LV;
  $('#lvN').textContent=lv;$('#lvXp').textContent=`${cur} / ${LV} XP`;$('#lvBar').style.width=(cur/LV*100)+'%';
  $('#avLv').textContent=lv;$('#avatar').style.setProperty('--p',cur/LV*100);
  const pct=Math.min(100,Math.round(S.eventXp/600*100));
  $('#evPct').textContent=pct+'%';$('#evBar').style.width=pct+'%';
  const best=S.challenge.date===dayKey()?S.challenge.best:0;$('#chalBest').textContent=best;
  $('#bellDot').hidden=!S.unread;
  $('#stXp').textContent=S.xp+' XP';
  $$('[data-done]').forEach(e=>e.hidden=!S.done[e.dataset.done]);
  $('#footStat').textContent=`${S.xp} XP · ${Object.values(S.cards).filter(c=>c.known).length} từ đã thuộc · ${S.pomos} pomodoro`;
}
function tickClock(){
  const n=new Date(),mid=new Date(n);mid.setHours(24,0,0,0);
  let s=Math.max(0,Math.floor((mid-n)/1000));
  $('#chalTime').textContent=`${pad(s/3600|0)}:${pad(s%3600/60|0)}:${pad(s%60)}`;
  const left=EVENT_END-n;
  if(left<=0)$('#evLeft').textContent='đã kết thúc';
  else{const d=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5);$('#evLeft').textContent=d?`còn ${d} ngày ${hh} giờ`:`còn ${hh} giờ`}
  if(dayKey()!==S.daily.date)renderHome();
}

/* ---------- stage ---------- */
const stage=$('#stage');let cleanup=null,current=null;
function open(id){
  const v=VIEWS[id];if(!v)return;
  ensureAudio();
  if(cleanup){try{cleanup()}catch(e){}cleanup=null}
  try{speechSynthesis.cancel()}catch(e){}
  current=id;
  $('#stTitle').textContent=v.title;$('#stSub').textContent=v.sub||'';$('#stIcon').innerHTML=icon(v.ic);
  const b=$('#stBody');b.innerHTML='';b.scrollTop=0;
  stage.hidden=false;document.body.classList.add('locked');
  requestAnimationFrame(()=>stage.classList.add('on'));
  cleanup=v.render(b)||null;
  try{history.replaceState(null,'','#'+id)}catch(e){}
  setTimeout(()=>{const f=$('[autofocus]',b);if(f)f.focus()},60);
}
function close(){
  if(cleanup){try{cleanup()}catch(e){}cleanup=null}
  try{speechSynthesis.cancel()}catch(e){}
  $$('.gloss').forEach(g=>g.remove());
  stage.classList.remove('on');current=null;document.body.classList.remove('locked');
  setTimeout(()=>{if(!current)stage.hidden=true},260);
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  renderHome();
}
function result(b,title,line,again,extra=''){
  b.innerHTML=`<div class="result"><h3>${title}</h3><p class="score">${line}</p>${extra}<div class="row center" style="margin-top:18px"><button class="btn primary" data-open="${again}">${icon('refresh')}Chơi lại</button><button class="btn" data-close>Về trang chính</button></div></div>`;
}
function mcq(el,qs,onDone){
  let answered=0,score=0;
  el.innerHTML=qs.map((q,qi)=>`<div class="q" data-qi="${qi}"><p class="q-t"><span class="q-n">${qi+1}</span><span>${q.q}</span></p><div class="opts">${q.o.map((o,oi)=>`<button class="opt" data-oi="${oi}">${o}</button>`).join('')}</div><p class="q-ex" hidden></p></div>`).join('');
  el.addEventListener('click',e=>{
    const btn=e.target.closest('.opt');if(!btn)return;
    const qd=btn.closest('.q');if(qd.dataset.done)return;qd.dataset.done=1;
    const q=qs[+qd.dataset.qi],ok=+btn.dataset.oi===q.a;
    $$('.opt',qd).forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('right')});
    if(!ok)btn.classList.add('wrong');else score++;
    sfx(ok?'ok':'bad');
    const ex=$('.q-ex',qd);ex.hidden=false;ex.innerHTML=(ok?'<b>Chính xác.</b> ':'<b>Chưa đúng.</b> ')+q.ex;
    if(++answered===qs.length)onDone(score);
  });
}

/* ---------- views ---------- */
const VIEWS={};

VIEWS.flash={title:'Học từ vựng',sub:'Flashcard · 10 thẻ mỗi lượt',ic:'cards',render(b){
  const deck=shuffle(WORDS).sort((x,y)=>(S.cards[x.w]?.known?1:0)-(S.cards[y.w]?.known?1:0)).slice(0,10);
  let i=0,got=0;
  b.innerHTML=`<div class="progress"><i id="fcBar"></i></div>
   <div class="fc-top"><span class="muted small tnum" id="fcCount"></span><span class="kbd">Space: lật · 1: chưa nhớ · 2: nhớ rồi</span></div>
   <div class="flip" id="fc" tabindex="0" role="button" aria-label="Lật thẻ"><div class="flip-in"><div class="face front" id="fcF"></div><div class="face back" id="fcB"></div></div></div>
   <div class="row center"><button class="btn warn" id="fcNo">Chưa nhớ</button><button class="btn" id="fcSp">${icon('volume')}Nghe</button><button class="btn primary" id="fcYes">${icon('check')}Nhớ rồi</button></div>`;
  const fc=$('#fc',b);
  function show(){
    const w=deck[i];fc.classList.remove('on');
    $('#fcBar',b).style.width=(i/deck.length*100)+'%';$('#fcCount',b).textContent=`Thẻ ${i+1} / ${deck.length} · nhớ ${got}`;
    setTimeout(()=>{
      $('#fcF',b).innerHTML=`<span class="pos">${w.p}</span><div class="word">${w.w}</div><div class="ipa">${w.ipa}</div><div class="flip-hint">Chạm để xem nghĩa</div>`;
      $('#fcB',b).innerHTML=`<span class="pos">${w.p}</span><div class="vi">${w.vi}</div><p class="ex">${w.ex}</p>`;
    },fc.classList.contains('on')?250:0);
  }
  const flip=()=>{fc.classList.toggle('on');sfx('flip');if(fc.classList.contains('on'))speak(deck[i].w)};
  function answer(k){
    const w=deck[i].w;S.cards[w]={known:k,seen:((S.cards[w]||{}).seen||0)+1};srsRate(w,k?2:0);if(k)got++;sfx(k?'ok':'bad');i++;save();
    if(i>=deck.length){markDone('flash');result(b,'Xong lượt!',`Nhớ ${got}/${deck.length} từ`,'flash');addXP(20,'Ôn 10 thẻ từ vựng');completeTask('vocab')}
    else show();
  }
  fc.onclick=flip;$('#fcSp',b).onclick=()=>speak(deck[i].w);$('#fcNo',b).onclick=()=>answer(false);$('#fcYes',b).onclick=()=>answer(true);
  const kh=e=>{if(!$('#fc',b))return;if(e.code==='Space'){e.preventDefault();flip()}else if(e.key==='1')answer(false);else if(e.key==='2')answer(true)};
  document.addEventListener('keydown',kh);show();
  return()=>document.removeEventListener('keydown',kh);
}};

VIEWS.review={title:'Ôn từ vựng',sub:'Nhớ lại từ tiếng Anh từ nghĩa tiếng Việt',ic:'repeat',render(b){
  const pool=shuffle(WORDS).sort((x,y)=>(S.cards[x.w]?.known?1:0)-(S.cards[y.w]?.known?1:0)).slice(0,8);
  let i=0,score=0,hints=0,locked=false;
  function show(){
    const w=pool[i];hints=0;locked=false;
    const blanked=w.ex.replace(new RegExp('\\b'+w.w.slice(0,Math.max(3,w.w.length-2))+'\\w*','i'),'<span class="blank"></span>');
    b.innerHTML=`<div class="progress"><i style="width:${i/pool.length*100}%"></i></div>
     <div class="stack" style="max-width:620px;margin:22px auto 0">
      <div class="card" style="text-align:center"><span class="tag">${w.p}</span><h3 style="font-size:clamp(28px,5vw,40px);margin:10px 0 6px;color:var(--lime)">${w.vi}</h3><p class="muted">${blanked}</p></div>
      <input class="field" id="rvIn" placeholder="Gõ từ tiếng Anh..." autocomplete="off" autocapitalize="off" spellcheck="false" autofocus>
      <p class="small muted" id="rvHint">Gợi ý: ${w.w.length} chữ cái</p>
      <div class="row center"><button class="btn" id="rvH">${icon('bulb')}Gợi ý chữ</button><button class="btn" id="rvS">${icon('volume')}Nghe từ</button><button class="btn primary" id="rvC">Kiểm tra</button></div>
      <p id="rvMsg" style="text-align:center;min-height:24px"></p>
      <p class="kbd" style="text-align:center">Câu ${i+1}/${pool.length} · điểm ${score}</p>
     </div>`;
    const inp=$('#rvIn',b);setTimeout(()=>inp.focus(),30);
    $('#rvH',b).onclick=()=>{hints=Math.min(w.w.length-1,hints+1);inp.value=w.w.slice(0,hints);inp.focus();$('#rvHint',b).textContent=`Gợi ý: ${w.w.slice(0,hints)}${'_'.repeat(w.w.length-hints)}`};
    $('#rvS',b).onclick=()=>speak(w.w);
    const check=()=>{
      if(locked){next();return}
      const ok=norm(inp.value)===w.w;locked=true;
      $('#rvMsg',b).innerHTML=ok?`<span class="note-ok"><b>Đúng rồi:</b> ${w.w} ${w.ipa}</span>`:`<span class="note-bad"><b>Đáp án:</b> ${w.w} ${w.ipa}</span>`;
      if(ok){score++;S.cards[w.w]={known:hints===0,seen:((S.cards[w.w]||{}).seen||0)+1}}else{S.cards[w.w]={known:false,seen:((S.cards[w.w]||{}).seen||0)+1};inp.classList.add('shake')}
      srsRate(w.w,ok?(hints?1:2):0);save();sfx(ok?'ok':'bad');speak(w.w);$('#rvC',b).textContent='Câu tiếp';
    };
    $('#rvC',b).onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()};
  }
  function next(){i++;if(i>=pool.length){markDone('review');result(b,'Ôn xong!',`Nhớ lại đúng ${score}/${pool.length} từ`,'review');addXP(score*3+4,'Ôn từ vựng');completeTask('vocab')}else show()}
  show();
}};

VIEWS.grammar={title:'Học ngữ pháp',sub:'Quá khứ đơn & quá khứ tiếp diễn',ic:'pen',render(b){
  b.innerHTML=`<div class="lesson">
   <div class="card"><div class="eyebrow">Quá khứ tiếp diễn</div><div class="formula">S + was/were + V-ing</div><p class="small muted">Hành động <b>đang diễn ra</b> tại một thời điểm trong quá khứ, thường là bối cảnh.</p><p style="margin-top:8px">At midnight, I <b style="color:var(--lime)">was reading</b> a ghost story.</p></div>
   <div class="card"><div class="eyebrow">Quá khứ đơn</div><div class="formula">S + V2 / V-ed</div><p class="small muted">Hành động <b>ngắn, đã xong</b>. Hay là sự việc chen ngang.</p><p style="margin-top:8px">Suddenly, the lights <b style="color:var(--candle)">went</b> out.</p></div>
   <div class="card" style="grid-column:1/-1"><div class="eyebrow">Kết hợp: when / while</div>
    <div class="timeline"><div class="axis"></div><div class="span">was reading</div><div class="bolt">${icon('zap')}went out</div><span class="now">bây giờ →</span></div>
    <p>I <b style="color:var(--lime)">was reading</b> <u>when</u> the lights <b style="color:var(--candle)">went</b> out. · <u>While</u> we <b style="color:var(--lime)">were walking</b> home, a bat <b style="color:var(--candle)">flew</b> past.</p>
    <p class="small muted" style="margin-top:6px">Mẹo: <b>while</b> + tiếp diễn (hành động dài), <b>when</b> + quá khứ đơn (hành động chen ngang).</p></div>
  </div>
  <h3 style="margin:26px 0 12px;font-size:22px">Luyện tập</h3><div id="gq"></div><div id="gr"></div>`;
  mcq($('#gq',b),GRAMMAR_Q,s=>{markDone('grammar');$('#gr',b).innerHTML=`<div class="result"><h3>${s>=5?'Tuyệt!':'Cố lên!'}</h3><p class="score">${s}/${GRAMMAR_Q.length} câu đúng</p><div class="row center"><button class="btn primary" data-open="grammar">${icon('refresh')}Làm lại</button><button class="btn" data-close>Về trang chính</button></div></div>`;addXP(s*5,'Bài ngữ pháp');$('#gr',b).scrollIntoView({behavior:'smooth',block:'center'})});
}};

VIEWS.reading={title:'Luyện đọc',sub:'Truyện ngắn · chạm từ gạch chân để xem nghĩa',ic:'book',render(b){
  const html=PASSAGE.paras.map(p=>'<p>'+p.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,a,l)=>`<button class="vw" data-w="${l||a}">${a}</button>`)+'</p>').join('');
  b.innerHTML=`<article class="passage"><h3>${PASSAGE.title}</h3>${html}</article>
   <div class="row" style="margin:16px 0 26px"><button class="btn" id="rdSp">${icon('volume')}Nghe cả bài</button><button class="btn" id="rdStop">${icon('pause')}Dừng</button></div>
   <h3 style="font-size:22px;margin-bottom:12px">Câu hỏi đọc hiểu</h3><div id="rq"></div><div id="rr"></div>`;
  const plain=PASSAGE.paras.map(p=>p.replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g,'$1')).join(' ');
  $('#rdSp',b).onclick=()=>speak(plain,.92);$('#rdStop',b).onclick=()=>{try{speechSynthesis.cancel()}catch(e){}};
  let gl=null;
  const hide=()=>{if(gl){gl.remove();gl=null}};
  b.addEventListener('click',e=>{
    const v=e.target.closest('.vw');hide();if(!v)return;
    const w=WORDS.find(x=>x.w===v.dataset.w);if(!w)return;
    speak(v.textContent);
    gl=document.createElement('div');gl.className='gloss';gl.innerHTML=`<b>${w.w}</b> <span class="small">${w.ipa}</span><br>${w.vi}`;document.body.appendChild(gl);
    const r=v.getBoundingClientRect();gl.style.left=Math.max(12,Math.min(innerWidth-gl.offsetWidth-12,r.left))+'px';gl.style.top=(r.bottom+8)+'px';
  });
  b.addEventListener('scroll',hide);
  mcq($('#rq',b),READING_Q,s=>{markDone('reading');$('#rr',b).innerHTML=`<div class="result"><h3>Đọc xong!</h3><p class="score">${s}/${READING_Q.length} câu đúng</p><div class="row center"><button class="btn" data-close>Về trang chính</button></div></div>`;addXP(10+s*4,'Luyện đọc');completeTask('reading')});
  return hide;
}};

VIEWS.dictation={title:'Nghe chép chính tả',sub:'Nghe câu rồi gõ lại chính xác',ic:'headphones',render(b){
  const list=pick(DICT_S,4);let i=0,total=0,correctWords=0,locked=false;
  function show(){
    locked=false;
    b.innerHTML=`<div class="stack" style="max-width:680px;margin:0 auto">
     <div class="sent-dots">${list.map((_,k)=>`<i class="${k<i?'on':k===i?'cur':''}"></i>`).join('')}</div>
     <button class="listen" id="dcP" aria-label="Nghe câu">${icon('play')}</button>
     <div class="row center"><button class="btn sm" id="dcS">Chậm 0.6×</button><button class="btn sm" id="dcN">Bình thường</button></div>
     <input class="field" id="dcIn" placeholder="Gõ những gì bạn nghe được..." autocomplete="off" autocapitalize="off" spellcheck="false">
     <div class="row center"><button class="btn primary" id="dcC">Kiểm tra</button></div>
     <div id="dcR" class="card" hidden></div></div>`;
    const s=list[i],inp=$('#dcIn',b);
    $('#dcP',b).onclick=()=>{speak(s);inp.focus()};$('#dcS',b).onclick=()=>speak(s,.6);$('#dcN',b).onclick=()=>speak(s,.95);
    setTimeout(()=>speak(s),350);
    const check=()=>{
      if(locked){i++;if(i>=list.length)finish();else show();return}
      locked=true;
      const exp=s.replace(/[.,!?]/g,'').split(' '),en=exp.map(x=>norm(x)),got=norm(inp.value).split(' ').filter(Boolean);
      const ok=lcs(en,got);const n=ok.filter(Boolean).length;total+=exp.length;correctWords+=n;
      const r=$('#dcR',b);r.hidden=false;
      r.innerHTML=`<p class="small muted" style="margin-bottom:8px">Đúng ${n}/${exp.length} từ</p><p class="diff" style="font-size:18px">${exp.map((w,k)=>`<span class="${ok[k]?'y':'n'}">${w}</span>`).join(' ')}</p>`;
      sfx(n===exp.length?'ok':'bad');$('#dcC',b).textContent=i===list.length-1?'Xem kết quả':'Câu tiếp';
    };
    $('#dcC',b).onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()};
  }
  function finish(){const pct=Math.round(correctWords/total*100);markDone('dictation');result(b,'Tai thính lắm!',`Chép đúng ${pct}% số từ`,'dictation');addXP(8+Math.round(pct/5),'Nghe chép chính tả');completeTask('dictation')}
  show();
  if(!canSpeak())b.insertAdjacentHTML('afterbegin','<p class="card note-bad" style="margin-bottom:14px">Trình duyệt này chưa có giọng đọc tiếng Anh. Hãy mở bằng Chrome, Edge hoặc Safari để nghe.</p>');
}};
function lcs(e,g){const n=e.length,m=g.length,dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=e[i]===g[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const ok=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(e[i]===g[j]){ok[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}return ok}

VIEWS.pron={title:'Luyện phát âm',sub:'Cặp âm tối thiểu & shadowing',ic:'mic',render(b){
  let tab='pairs',cleanFn=null;
  function frame(){
    b.innerHTML=`<div class="tabs"><button data-t="pairs" class="${tab==='pairs'?'on':''}">Cặp âm</button><button data-t="shadow" class="${tab==='shadow'?'on':''}">Shadowing</button></div><div id="pw"></div>`;
    $$('.tabs button',b).forEach(x=>x.onclick=()=>{tab=x.dataset.t;frame()});
    (tab==='pairs'?pairs:shadow)($('#pw',b));
  }
  function pairs(el){
    const rounds=pick(PAIRS,8);let i=0,score=0;
    function show(){
      const [a,c,tip]=rounds[i],target=Math.random()<.5?a:c;let done=false;
      el.innerHTML=`<p class="muted" style="text-align:center">Nghe và chọn từ bạn nghe được · ${i+1}/${rounds.length} · đúng ${score}</p>
       <button class="listen" id="ppL" aria-label="Nghe">${icon('volume')}</button>
       <div class="pair" style="max-width:520px;margin:0 auto">${shuffle([a,c]).map(w=>`<button data-w="${w}">${w}</button>`).join('')}</div>
       <p id="ppT" class="small muted" style="text-align:center;margin-top:14px;min-height:22px"></p>`;
      $('#ppL',el).onclick=()=>speak(target,.8);setTimeout(()=>speak(target,.8),300);
      $$('.pair button',el).forEach(x=>x.onclick=()=>{
        if(done){return}done=true;const ok=x.dataset.w===target;if(ok)score++;sfx(ok?'ok':'bad');
        $$('.pair button',el).forEach(y=>{y.disabled=true;if(y.dataset.w===target)y.classList.add('right')});if(!ok)x.classList.add('wrong');
        $('#ppT',el).innerHTML=`<b>${tip}</b>`;
        setTimeout(()=>{i++;if(i>=rounds.length){markDone('pron');el.innerHTML='';const box=document.createElement('div');el.appendChild(box);result(box,'Tai tốt đấy!',`Phân biệt đúng ${score}/${rounds.length} cặp`,'pron');addXP(score*2+4,'Cặp âm tối thiểu')}else show()},1400);
      });
    }
    show();
  }
  function shadow(el){
    let rated=0;
    el.innerHTML=`<p class="muted" style="margin-bottom:14px">Bấm nghe, nói to theo đúng nhịp, nhấn mạnh phần <b style="color:var(--candle)">tô vàng</b>. Rồi tự chấm điểm cho mình.</p>
     <div class="stack">${SHADOW.map((s,k)=>`<div class="card" data-k="${k}"><div class="row" style="justify-content:space-between"><p class="shadow-line" style="flex:1;min-width:0">${s.replace(/\*([^*]+)\*/g,'<b>$1</b>')}</p><div class="row"><button class="icon-btn" data-sp="1" aria-label="Nghe">${icon('volume')}</button><button class="btn sm" data-sp=".65">Chậm</button></div></div>
      <div class="row" style="margin-top:10px"><span class="small muted">Tự chấm:</span>${['Chưa ổn','Khá','Rất giống'].map((t,r)=>`<button class="btn sm" data-r="${r}">${t}</button>`).join('')}</div></div>`).join('')}</div>`;
    el.onclick=e=>{
      const c=e.target.closest('.card');if(!c)return;const s=SHADOW[+c.dataset.k].replace(/\*/g,'');
      const sp=e.target.closest('[data-sp]');if(sp){speak(s,+sp.dataset.sp*S.rate);return}
      const r=e.target.closest('[data-r]');if(r&&!c.dataset.rated){c.dataset.rated=1;$$('[data-r]',c).forEach(x=>x.disabled=true);r.classList.add('primary');rated++;sfx('ok');
        if(rated===3){markDone('pron');addXP(15,'Shadowing 3 câu');completeTask('speaking')}}
    };
  }
  frame();
  if(!canSpeak())b.insertAdjacentHTML('afterbegin','<p class="card note-bad" style="margin-bottom:14px">Trình duyệt này chưa có giọng đọc tiếng Anh nên phần nghe sẽ không phát được.</p>');
}};

/* games */
function gameDone(v){markDone(v);completeTask('game')}

VIEWS.ghost={title:'Ghost Typer',sub:'Gõ đúng từ để xua con ma',ic:'ghost',render(b){
  b.innerHTML=`<div class="hud"><span class="stat">Điểm<b id="gS">0</b></span><span class="stat hot">Mạng<b id="gL">♥♥♥</b></span><span class="stat">Cấp<b id="gV">1</b></span><label class="switch"><input type="checkbox" id="gHint" checked>Hiện nghĩa</label></div>
   <div class="arena" id="arena"><div class="amsg" id="gMsg"><h3 class="spook">Ghost Typer</h3><p class="muted">Gõ đúng từ trên con ma trước khi nó chạm vạch đỏ. Không cần Enter.</p><button class="btn primary" id="gGo">${icon('play')}Bắt đầu</button></div></div>
   <input class="field" id="gIn" placeholder="Gõ từ ở đây..." autocomplete="off" autocapitalize="off" spellcheck="false" disabled>`;
  const ar=$('#arena',b),inp=$('#gIn',b);let ghosts=[],raf=0,last=0,next=0,score=0,lives=3,run=false,lvl=1;
  function spawn(){
    const used=new Set(ghosts.map(g=>g.w.w));const w=pick(WORDS.filter(x=>!used.has(x.w)),1)[0];
    const el=document.createElement('div');el.className='gh';el.innerHTML=`<div class="gb">${w.w}</div><small ${$('#gHint',b).checked?'':'hidden'}>${w.vi}</small>`;ar.appendChild(el);
    const x=10+Math.random()*Math.max(10,ar.clientWidth-el.offsetWidth-20);
    ghosts.push({el,w,x,y:-70,v:(26+lvl*7)*(0.85+Math.random()*.3),ph:Math.random()*6});
  }
  function loop(ts){
    if(!run)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
    if(ts>next){spawn();next=ts+Math.max(900,2600-lvl*230)}
    const H=ar.clientHeight-34;
    for(const g of [...ghosts]){g.y+=g.v*dt;g.ph+=dt*2;g.el.style.transform=`translate(${g.x+Math.sin(g.ph)*8}px,${g.y}px)`;
      if(g.y+g.el.offsetHeight>H){kill(g,false)}}
    hl();raf=requestAnimationFrame(loop);
  }
  function hl(){const v=norm(inp.value);ghosts.forEach(g=>{const on=v&&g.w.w.startsWith(v);g.el.classList.toggle('target',!!on);const gb=$('.gb',g.el);gb.innerHTML=on?`<u>${g.w.w.slice(0,v.length)}</u>${g.w.w.slice(v.length)}`:g.w.w})}
  function kill(g,good){
    ghosts=ghosts.filter(x=>x!==g);
    if(good){g.el.classList.add('poof');g.el.style.transform+=' scale(1.5)';setTimeout(()=>g.el.remove(),400);score++;sfx('pop');lvl=1+Math.floor(score/6)}
    else{g.el.remove();lives--;sfx('bad');ar.classList.remove('hit');void ar.offsetWidth;ar.classList.add('hit');if(lives<=0)end()}
    $('#gS',b).textContent=score;$('#gL',b).textContent='♥'.repeat(Math.max(0,lives))||'–';$('#gV',b).textContent=lvl;
  }
  function start(){ghosts.forEach(g=>g.el.remove());ghosts=[];score=0;lives=3;lvl=1;run=true;$('#gMsg',b).hidden=true;inp.disabled=false;inp.value='';inp.focus();last=performance.now();next=0;$('#gS',b).textContent=0;$('#gL',b).textContent='♥♥♥';$('#gV',b).textContent=1;raf=requestAnimationFrame(loop)}
  function end(){run=false;cancelAnimationFrame(raf);inp.disabled=true;const m=$('#gMsg',b);m.hidden=false;
    m.innerHTML=`<h3 class="spook">Hết mạng!</h3><p class="score" style="font-size:20px;font-weight:700">Xua được ${score} con ma</p><button class="btn primary" id="gGo">${icon('refresh')}Chơi lại</button>`;$('#gGo',b).onclick=start;
    if(score>0){addXP(Math.min(60,score*3),'Ghost Typer');gameDone('ghost')}}
  inp.oninput=()=>{const v=norm(inp.value);const g=ghosts.find(x=>x.w.w===v);if(g){kill(g,true);inp.value=''}hl()};
  $('#gGo',b).onclick=start;
  return()=>{run=false;cancelAnimationFrame(raf)};
}};

VIEWS.hangman={title:'Jack o Word',sub:'Đoán chữ trước khi bí ngô sáng đèn',ic:'pumpkin',render(b){
  const w=pick(WORDS.filter(x=>x.w.length>=5),1)[0];const guessed=new Set();let wrong=0,over=false;const MAX=6;
  b.innerHTML=`<div class="hang"><div><svg class="pk" id="pk" viewBox="0 0 200 200" aria-label="Bí ngô">
     <path d="M100 42c4-18 16-26 26-24-10 6-14 12-16 26" fill="#4b6a37"/>
     <ellipse cx="62" cy="118" rx="44" ry="64" fill="#c86a1c"/><ellipse cx="138" cy="118" rx="44" ry="64" fill="#c86a1c"/>
     <ellipse cx="100" cy="118" rx="50" ry="72" fill="#ef8a2b"/>
     <path class="hp" d="M50 98 L74 78 L84 104 Z" fill="#15151d"/>
     <path class="hp" d="M150 98 L126 78 L116 104 Z" fill="#15151d"/>
     <path class="hp" d="M100 112 L90 128 L110 128 Z" fill="#15151d"/>
     <path class="hp" d="M52 140 Q100 190 148 140 L136 148 L128 140 L118 152 L108 142 L100 154 L92 142 L82 152 L72 140 L64 148 Z" fill="#15151d"/>
     <path class="hp" d="M44 80 L80 70 M156 80 L120 70" stroke="#15151d" stroke-width="6" stroke-linecap="round" fill="#15151d"/>
     <path class="hp" d="M100 26 q-8 -10 0 -18 q8 -8 0 -16" stroke="#bcc3a5" stroke-width="3" fill="none" opacity=".7"/>
    </svg><p class="small muted" style="text-align:center;margin-top:8px">Sai <b id="hgW" class="tnum">0</b>/${MAX}</p></div>
   <div><p class="muted">Gợi ý: <b style="color:var(--fg)">${w.vi}</b> · ${w.p} · ${w.w.length} chữ</p><div class="slots" id="hgS"></div><div class="keys" id="hgK"></div><p id="hgM" style="text-align:center;margin-top:14px;min-height:24px"></p></div></div>`;
  const K=$('#hgK',b);K.innerHTML='abcdefghijklmnopqrstuvwxyz'.split('').map(c=>`<button data-c="${c}">${c}</button>`).join('');
  function paint(){
    $('#hgS',b).innerHTML=w.w.split('').map(c=>`<span class="slot ${over&&!guessed.has(c)?'miss':''}">${guessed.has(c)||over?c:''}</span>`).join('');
    $$('.hp',b).forEach((p,k)=>p.classList.toggle('on',k<wrong));$('#hgW',b).textContent=wrong;
  }
  function guess(c){
    if(over||guessed.has(c))return;guessed.add(c);const btn=$(`[data-c="${c}"]`,K);btn.disabled=true;
    if(w.w.includes(c)){btn.classList.add('y');sfx('ok')}else{btn.classList.add('n');wrong++;sfx('bad')}
    const win=w.w.split('').every(x=>guessed.has(x));
    if(win||wrong>=MAX){over=true;
      if(win){$('#hgM',b).innerHTML=`<span class="note-ok"><b>Thoát rồi!</b> ${w.w} ${w.ipa}</span>`;addXP(10+(MAX-wrong)*2,'Jack o Word');gameDone('hangman')}
      else{$('#pk',b).classList.add('lit');$('#hgM',b).innerHTML=`<span class="note-bad"><b>Bí ngô đã sáng đèn.</b> Từ đúng: ${w.w}</span>`}
      speak(w.w);$('#hgM',b).insertAdjacentHTML('beforeend',`<div class="row center" style="margin-top:12px"><button class="btn primary" data-open="hangman">${icon('refresh')}Từ khác</button></div>`)}
    paint();
  }
  K.onclick=e=>{const x=e.target.closest('[data-c]');if(x)guess(x.dataset.c)};
  const kh=e=>{if(/^[a-z]$/i.test(e.key)&&!e.metaKey&&!e.ctrlKey)guess(e.key.toLowerCase())};document.addEventListener('keydown',kh);
  paint();return()=>document.removeEventListener('keydown',kh);
}};

VIEWS.memory={title:'Crypt Match',sub:'Ghép từ với nghĩa',ic:'grid',render(b){
  const ps=pick(WORDS,6);const cards=shuffle(ps.flatMap(p=>[{k:p.w,t:p.w,en:1},{k:p.w,t:p.vi,en:0}]));
  let open=[],moves=0,got=0,lock=false,t0=0,tid=0;
  b.innerHTML=`<div class="hud"><span class="stat">Lượt<b id="mmM">0</b></span><span class="stat">Cặp<b id="mmG">0/6</b></span><span class="stat">Thời gian<b id="mmT" class="tnum">0s</b></span></div>
   <div class="mem" id="mm">${cards.map((c,i)=>`<button class="mc" data-i="${i}" aria-label="Thẻ ${i+1}"><div class="in"><div class="f f1">${`<svg viewBox="0 0 24 24" class="ic" style="width:34px;height:34px"><path d="${IC.pumpkin}"/></svg>`}</div><div class="f f2 ${c.en?'en':''}">${c.t}</div></div></button>`).join('')}</div>`;
  $('#mm',b).onclick=e=>{
    const el=e.target.closest('.mc');if(!el||lock||el.classList.contains('open')||el.classList.contains('got'))return;
    if(!t0){t0=Date.now();tid=setInterval(()=>$('#mmT',b).textContent=Math.round((Date.now()-t0)/1000)+'s',500)}
    el.classList.add('open');sfx('flip');const c=cards[+el.dataset.i];if(c.en)speak(c.t);open.push(el);
    if(open.length===2){moves++;$('#mmM',b).textContent=moves;lock=true;
      const [a,d]=open.map(x=>cards[+x.dataset.i]);
      if(a.k===d.k&&a.en!==d.en){setTimeout(()=>{open.forEach(x=>{x.classList.remove('open');x.classList.add('got')});open=[];lock=false;got++;sfx('ok');$('#mmG',b).textContent=got+'/6';
        if(got===6){clearInterval(tid);const sec=Math.round((Date.now()-t0)/1000);markDone('memory');
          setTimeout(()=>{result(b,'Mở khóa hầm mộ!',`${moves} lượt · ${sec} giây`,'memory');addXP(Math.max(10,40-(moves-6)*2),'Crypt Match');gameDone('memory')},500)}},350)}
      else setTimeout(()=>{open.forEach(x=>x.classList.remove('open'));open=[];lock=false},900);
    }
  };
  return()=>clearInterval(tid);
}};

VIEWS.scramble={title:'Witch Brew',sub:'Ghép chữ trong vạc thành từ đúng',ic:'cauldron',render(b){
  const list=pick(WORDS.filter(x=>x.w.length<=9),5);let i=0,score=0;
  function show(){
    const w=list[i];let letters=w.w.split('');let sh;do{sh=shuffle(letters)}while(sh.join('')===w.w&&w.w.length>1);
    let tiles=sh.map(ch=>({ch,used:false})),ans=[],hint=0;
    b.innerHTML=`<div class="hud"><span class="stat">Từ<b>${i+1}/5</b></span><span class="stat">Điểm<b id="scS">${score}</b></span></div>
     <div class="card" style="text-align:center;margin-bottom:16px"><span class="tag">${w.p}</span><h3 style="font-size:clamp(24px,4.5vw,34px);margin-top:8px">${w.vi}</h3></div>
     <div class="slots" id="scA"></div><div class="cauldron" id="scT"></div>
     <div class="row center" style="margin-top:16px"><button class="btn" id="scH">${icon('bulb')}Gợi ý</button><button class="btn" id="scX">${icon('shuffle')}Xáo lại</button><button class="btn" id="scK">Bỏ qua</button></div>
     <p id="scM" style="text-align:center;min-height:24px;margin-top:12px"></p>`;
    function paint(){
      $('#scA',b).innerHTML=w.w.split('').map((_,k)=>`<button class="slot" data-a="${k}">${ans[k]!=null?tiles[ans[k]].ch:''}</button>`).join('');
      $('#scT',b).innerHTML=tiles.map((t,k)=>`<button class="tile" data-t="${k}" ${t.used?'disabled':''}>${t.ch}</button>`).join('');
    }
    function check(){
      if(ans.length!==w.w.length)return;const s=ans.map(k=>tiles[k].ch).join('');
      if(s===w.w){score+=Math.max(1,3-hint);sfx('ok');speak(w.w);$('#scM',b).innerHTML=`<span class="note-ok"><b>${w.w}</b> ${w.ipa}</span>`;setTimeout(nextW,1000)}
      else{sfx('bad');$('#scA',b).classList.add('shake');setTimeout(()=>{$('#scA',b).classList.remove('shake');ans.slice(hint).forEach(k=>tiles[k].used=false);ans=ans.slice(0,hint);paint()},420)}
    }
    $('#scT',b).onclick=e=>{const t=e.target.closest('[data-t]');if(!t)return;const k=+t.dataset.t;if(tiles[k].used||ans.length>=w.w.length)return;tiles[k].used=true;ans.push(k);sfx('flip');paint();check()};
    $('#scA',b).onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=+a.dataset.a;if(k<hint||ans[k]==null)return;ans.slice(k).forEach(x=>tiles[x].used=false);ans=ans.slice(0,k);paint()};
    $('#scH',b).onclick=()=>{if(hint>=w.w.length-1)return;ans.forEach(x=>tiles[x].used=false);ans=[];hint++;
      for(let k=0;k<hint;k++){const idx=tiles.findIndex(t=>!t.used&&t.ch===w.w[k]);tiles[idx].used=true;ans.push(idx)}paint()};
    $('#scX',b).onclick=()=>{const free=tiles.filter(t=>!t.used);const usedIdx=ans.map(k=>tiles[k]);const nt=[...usedIdx,...shuffle(free)];tiles=nt;ans=usedIdx.map((_,k)=>k);paint()};
    $('#scK',b).onclick=()=>{$('#scM',b).innerHTML=`<span class="note-bad">Đáp án: <b>${w.w}</b></span>`;setTimeout(nextW,900)};
    paint();
  }
  function nextW(){i++;if(i>=list.length){markDone('scramble');result(b,'Nồi thuốc đã chín!',`${score} điểm`,'scramble');if(score>0){addXP(score*2+4,'Witch Brew');gameDone('scramble')}}else show()}
  show();
}};

VIEWS.rush={title:'Midnight Rush',sub:'Thử thách hằng ngày · 60 giây',ic:'zap',render(b){
  let score=0,combo=0,end=0,tid=0,q=null,run=false,count=0;
  b.innerHTML=`<div class="hud"><span class="stat">Điểm<b id="ruS">0</b></span><span class="stat hot">Nhân<b id="ruX">×1</b></span><span class="stat">Hôm nay cao nhất<b>${S.challenge.date===dayKey()?S.challenge.best:0}</b></span></div>
   <div id="ruBox" class="result"><h3>Midnight Rush</h3><p class="muted" style="max-width:46ch;margin:8px auto 18px">60 giây trả lời liên tục. Đúng 3 câu liền thì điểm nhân lên, sai bị trừ 2 giây.</p><button class="btn primary" id="ruGo">${icon('play')}Bắt đầu</button></div>`;
  const mult=()=>Math.min(4,1+Math.floor(combo/3));
  function ask(){
    const w=pick(WORDS,1)[0],rev=Math.random()<.4;const ds=pick(WORDS.filter(x=>x!==w),3);const opts=shuffle([w,...ds]);
    q={w,rev,opts};
    $('#ruQ',b).innerHTML=`<p class="muted small" style="text-align:center">${rev?'Từ tiếng Anh của':'Nghĩa của'}</p><div class="rush-q">${rev?w.vi:w.w}</div>`;
    $('#ruO',b).innerHTML=opts.map((o,k)=>`<button class="opt" data-k="${k}" style="text-align:center">${rev?o.w:o.vi}</button>`).join('');
  }
  function start(){
    score=0;combo=0;count=0;run=true;end=Date.now()+60000;
    $('#ruBox',b).outerHTML=`<div id="ruBox"><svg class="ring-t" width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(223,236,160,.12)" stroke-width="8"/><circle id="ruR" cx="60" cy="60" r="52" fill="none" stroke="var(--candle)" stroke-width="8" stroke-linecap="round" stroke-dasharray="326.7" transform="rotate(-90 60 60)"/><text id="ruT" x="60" y="70" text-anchor="middle" fill="var(--fg)" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="30">60</text></svg>
      <div class="combo" id="ruC"></div><div id="ruQ"></div><div class="opts" id="ruO" style="max-width:640px;margin:16px auto 0"></div></div>`;
    $('#ruO',b).onclick=e=>{const o=e.target.closest('.opt');if(!o||!run)return;const ok=q.opts[+o.dataset.k]===q.w;count++;
      if(ok){combo++;score+=mult();sfx('ok');o.classList.add('right')}else{combo=0;end-=2000;sfx('bad');o.classList.add('wrong')}
      $('#ruS',b).textContent=score;$('#ruX',b).textContent='×'+mult();$('#ruC',b).textContent=combo>=3?`Combo ${combo}!`:'';
      setTimeout(()=>{if(run)ask()},ok?180:450)};
    ask();tid=setInterval(tick,100);
  }
  function tick(){const left=Math.max(0,end-Date.now());$('#ruT',b).textContent=Math.ceil(left/1000);$('#ruR',b).setAttribute('stroke-dashoffset',326.7*(1-left/60000));if(left<=0)finish()}
  function finish(){run=false;clearInterval(tid);const t=dayKey();if(S.challenge.date!==t)S.challenge={date:t,best:0};const nb=score>S.challenge.best;if(nb)S.challenge.best=score;save();markDone('rush');
    result(b,nb?'Kỷ lục mới!':'Hết giờ!',`${score} điểm · ${count} câu`,'rush');if(score>0){addXP(Math.min(60,score*2),'Midnight Rush');gameDone('rush')}}
  $('#ruGo',b).onclick=start;
  return()=>{run=false;clearInterval(tid)};
}};

/* pomodoro (global timer) */
const P={mode:'focus',dur:{focus:1500,short:300,long:900},left:1500,running:false,end:0};
const PNAME={focus:'Tập trung',short:'Nghỉ ngắn',long:'Nghỉ dài'};
const fmt=s=>`${pad(Math.floor(s/60))}:${pad(Math.floor(s%60))}`;
setInterval(()=>{
  if(P.running){P.left=Math.max(0,Math.round((P.end-Date.now())/1000));
    if(P.left<=0){P.running=false;sfx('xp');if(P.mode==='focus'){S.pomos++;save();addXP(10,'Hoàn thành 1 pomodoro');P.mode='short'}else{toast('Hết giờ nghỉ','quay lại học nào');P.mode='focus'}P.left=P.dur[P.mode]}}
  $('#pomoSeg').innerHTML=P.running?`${icon('timer')}<span class="tnum">${fmt(P.left)}</span>`:'Pomodoro';
  $('#railPomo').textContent=P.running?fmt(P.left):'Pomodoro';
  if(current==='pomo')paintPomo();
},500);
function paintPomo(){
  const b=$('#stBody');if(!$('#pmT',b))return;
  $('#pmT',b).textContent=fmt(P.left);$('#pmL',b).textContent=PNAME[P.mode];
  $('#pmR',b).setAttribute('stroke-dashoffset',(816.8*(1-P.left/P.dur[P.mode])).toFixed(1));
  $('#pmGo',b).innerHTML=P.running?`${icon('pause')}Tạm dừng`:`${icon('play')}Bắt đầu`;
  $$('[data-pm]',b).forEach(x=>x.classList.toggle('on',x.dataset.pm===P.mode));
  $('#pmC',b).textContent=S.pomos;
}
VIEWS.pomo={title:'Pomodoro',sub:'25 phút tập trung, 5 phút nghỉ',ic:'timer',render(b){
  b.innerHTML=`<div class="pomo"><div class="ring"><svg viewBox="0 0 280 280"><circle cx="140" cy="140" r="130" fill="none" stroke="rgba(223,236,160,.1)" stroke-width="14"/><circle id="pmR" cx="140" cy="140" r="130" fill="none" stroke="var(--lime)" stroke-width="14" stroke-linecap="round" stroke-dasharray="816.8"/></svg><div class="ctr"><span class="eyebrow" id="pmL"></span><span class="tm" id="pmT"></span></div></div>
   <div class="stack"><div class="tabs" style="align-self:flex-start">${Object.keys(PNAME).map(k=>`<button data-pm="${k}">${PNAME[k]}</button>`).join('')}</div>
    <div class="row"><button class="btn primary" id="pmGo"></button><button class="btn" id="pmRe">${icon('refresh')}Đặt lại</button></div>
    <div class="card"><b class="tnum" style="font-family:var(--display);font-size:28px;color:var(--lime)" id="pmC">0</b><p class="small muted">pomodoro đã hoàn thành. Mỗi phiên tập trung trọn vẹn được +10 XP.</p></div>
    <p class="small muted">Đồng hồ vẫn chạy khi bạn đóng bảng này và chuyển sang học bài khác.</p></div></div>`;
  $$('[data-pm]',b).forEach(x=>x.onclick=()=>{P.mode=x.dataset.pm;P.running=false;P.left=P.dur[P.mode];paintPomo()});
  $('#pmGo',b).onclick=()=>{if(P.running){P.running=false}else{P.running=true;P.end=Date.now()+P.left*1000}paintPomo()};
  $('#pmRe',b).onclick=()=>{P.running=false;P.left=P.dur[P.mode];paintPomo()};
  paintPomo();
}};

VIEWS.dict={title:'Tra từ',sub:'Kho từ vựng của bạn',ic:'search',render(b){
  b.innerHTML=`<input class="field" id="dq" placeholder="Tìm theo tiếng Anh hoặc tiếng Việt..." autocomplete="off" autofocus style="margin-bottom:16px"><div class="dl" id="dl"></div>`;
  const paint=()=>{const q=$('#dq',b).value.trim().toLowerCase();const r=WORDS.filter(w=>!q||w.w.includes(q)||w.vi.toLowerCase().includes(q));
    $('#dl',b).innerHTML=r.length?r.map(w=>`<div class="di"><div class="main"><b>${w.w}</b> <span class="ipa">${w.ipa}</span> <span class="tag">${w.p}</span>${S.cards[w.w]?.known?' <span class="tag ok">đã thuộc</span>':''}<p style="color:var(--fg);margin-top:2px">${w.vi}</p><p>${w.ex}</p></div><button class="icon-btn" data-say="${w.w}" aria-label="Nghe ${w.w}">${icon('volume')}</button></div>`).join(''):'<p class="muted">Chưa có từ này trong kho. Thử từ khác nhé.</p>'};
  $('#dq',b).oninput=paint;$('#dl',b).onclick=e=>{const s=e.target.closest('[data-say]');if(s)speak(s.dataset.say)};paint();
}};

VIEWS.stats={title:'Thống kê',sub:'Tiến độ 7 ngày gần nhất',ic:'chart',render(b){
  const days=[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d});
  const vals=days.map(d=>S.history[dayKey(d)]||0),max=Math.max(40,...vals);
  const known=Object.values(S.cards).filter(c=>c.known).length;
  b.innerHTML=`<div class="tiles"><div class="card"><span>Tổng XP</span><b>${S.xp}</b></div><div class="card"><span>Cấp</span><b>${level()}</b></div><div class="card"><span>Từ đã thuộc</span><b>${known}/${WORDS.length}</b></div><div class="card"><span>Chuỗi ngày</span><b>${S.streak}</b></div><div class="card"><span>Pomodoro</span><b>${S.pomos}</b></div></div>
   <h3 style="font-size:20px;margin-bottom:10px">XP mỗi ngày</h3>
   <div class="bars">${days.map((d,k)=>`<div class="b ${k===6?'today':''}"><em class="tnum">${vals[k]||''}</em><i style="height:${vals[k]/max*80}%"></i><small>${k===6?'Hôm nay':['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]}</small></div>`).join('')}</div>
   <p class="small muted" style="margin-top:12px">Số liệu lấy từ những gì bạn học trên trình duyệt này.</p>`;
}};

VIEWS.ranks={title:'Bảng xếp hạng',sub:'Giải đấu tuần · bảng mẫu',ic:'trophy',render(b){
  const all=[...LEAD.map(([n,x])=>({n,x})),{n:(S.name||'Wanderer')+' (bạn)',x:S.xp,me:1}].sort((a,c)=>c.x-a.x);
  b.innerHTML=`<p class="small muted" style="margin-bottom:14px">Các học viên khác là dữ liệu minh họa. XP của bạn được tính thật từ bài học.</p><div class="rank">${all.map((r,k)=>`<div class="rk ${k<3?'top':''} ${r.me?'me':''}"><span class="n">${k+1}</span><span>${r.n}</span><b>${r.x} XP</b></div>`).join('')}</div>`;
}};

VIEWS.cal={title:'Lịch học',sub:'Những ngày bạn đã học tháng này',ic:'calendar',render(b){
  const n=new Date(),y=n.getFullYear(),m=n.getMonth(),first=new Date(y,m,1),off=(first.getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
  let cells=['T2','T3','T4','T5','T6','T7','CN'].map(d=>`<div class="h">${d}</div>`).join('')+'<div></div>'.repeat(off);
  for(let d=1;d<=dim;d++){const k=dayKey(new Date(y,m,d));cells+=`<div class="d ${S.history[k]?'act':''} ${d===n.getDate()?'today':''} ${m===9&&d===31?'hallo':''}" title="${S.history[k]||0} XP">${d}</div>`}
  b.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:16px"><h3 style="font-size:24px">Tháng ${m+1}, ${y}</h3><span class="tag xp">Chuỗi ${S.streak} ngày</span></div><div class="cal">${cells}</div><p class="small muted" style="margin-top:14px">Ô xanh là ngày có XP. Chấm cam là đêm Halloween 31/10.</p>`;
}};

VIEWS.notes={title:'Thông báo',sub:'Hoạt động gần đây',ic:'bell',render(b){
  S.unread=0;save();renderHome();
  b.innerHTML=`<div class="log">${S.log.map(l=>`<div><span>${l.m}</span><time>${new Date(l.t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}</time></div>`).join('')}</div>`;
}};

VIEWS.boo={title:'Hỏi Boo',sub:'Thành ngữ ma mị mỗi ngày',ic:'ghost',render(b){
  let i=new Date().getDate()%IDIOMS.length;
  const paint=()=>{const d=IDIOMS[i];b.innerHTML=`<div class="idiom"><span class="eyebrow">Thành ngữ ${i+1}/${IDIOMS.length}</span><h3>${d.i}</h3><p style="font-size:18px;font-weight:600">${d.vi}</p><p class="muted" style="margin-top:10px;font-style:italic">${d.ex}</p>
    <div class="row center" style="margin-top:20px"><button class="btn" id="boP">Trước</button><button class="btn" id="boS">${icon('volume')}Nghe</button><button class="btn primary" id="boN">Thành ngữ khác</button></div></div>`;
    $('#boN',b).onclick=()=>{i=(i+1)%IDIOMS.length;paint()};$('#boP',b).onclick=()=>{i=(i+IDIOMS.length-1)%IDIOMS.length;paint()};$('#boS',b).onclick=()=>speak(d.i+'. '+d.ex)};
  paint();
}};

VIEWS.path={title:'Lộ trình mất gốc',sub:'6 chặng, học theo thứ tự từ trên xuống',ic:'map',render(b){
  const firstOpen=ROAD.findIndex(r=>!S.done[r.v]);
  b.innerHTML=`<div class="path">${ROAD.map((r,k)=>`<div class="node ${S.done[r.v]?'done':''} ${k===firstOpen?'next':''}"><span class="num">${S.done[r.v]?icon('check'):k+1}</span><div style="min-width:0"><h3>${r.t}</h3><p>${r.d}</p></div><button class="btn sm ${k===firstOpen?'primary':''}" data-open="${r.v}">${S.done[r.v]?'Ôn lại':'Học'}</button></div>`).join('')}</div>
   <p class="small muted" style="text-align:center;margin-top:18px">Sự kiện Trick or Treat: mỗi XP kiếm được trước 23:00 ngày 31/10 cộng vào thanh tiến độ (mục tiêu 600 XP).</p>`;
}};

VIEWS.settings={title:'Cài đặt',sub:'Tên, giọng đọc và tiến độ',ic:'cauldron',render(b){
  b.innerHTML=`<div class="stack" style="max-width:520px">
    <label class="stack" style="gap:6px"><span class="w-lab">Tên hiển thị</span><input class="field" id="stN" maxlength="18" value=""></label>
    <label class="stack" style="gap:6px"><span class="w-lab">Tốc độ giọng đọc</span><select class="field" id="stR"><option value=".7">Chậm</option><option value=".9">Vừa</option><option value="1.05">Nhanh</option></select></label>
    <div class="row"><button class="btn" id="stTest">${icon('volume')}Thử giọng</button><button class="btn" id="stA"></button></div>
    <div><button class="btn warn" id="stX">Xóa toàn bộ tiến độ</button><div id="stC"></div></div></div>`;
  const n=$('#stN',b);n.value=S.name;n.oninput=()=>{S.name=n.value.trim()||'Wanderer';save();renderHome()};
  const r=$('#stR',b);r.value=String(S.rate);if(!r.value)r.value='.9';r.onchange=()=>{S.rate=+r.value;save()};
  $('#stTest',b).onclick=()=>speak('Welcome to Hollow Lingo. Happy Halloween!');
  const pa=()=>$('#stA',b).innerHTML=`${icon(amb?'volume':'mute')}${amb?'Tắt':'Bật'} âm thanh nền`;pa();
  $('#stA',b).onclick=()=>{toggleAmbient(!amb);pa()};
  $('#stX',b).onclick=()=>{$('#stC',b).innerHTML=`<div class="confirm" style="margin-top:10px"><span>Xóa XP, chuỗi ngày và từ đã thuộc? Không hoàn tác được.</span><button class="btn warn sm" id="stY">Xóa</button><button class="btn sm" id="stNo">Giữ lại</button></div>`;
    $('#stNo',b).onclick=()=>$('#stC',b).innerHTML='';$('#stY',b).onclick=()=>{S=DEF();save();renderHome();toast('Đã xóa tiến độ','bắt đầu lại từ đầu');close()}};
}};
VIEWS.notes.ic='bell';

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  ensureAudio();
  const o=e.target.closest('[data-open]');if(o){e.preventDefault();open(o.dataset.open);return}
  if(e.target.closest('[data-close]')){close();return}
  const s=e.target.closest('[data-scroll]');if(s){const t=document.getElementById(s.dataset.scroll);if(t)t.scrollIntoView({behavior:'smooth'});return}
  if(e.target===stage)close();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current)close()});
$('#ambBtn').onclick=()=>toggleAmbient(!amb);


/* ---------- scene ---------- */
(function(){
  const cv=$('#scene'),ctx=cv.getContext('2d');
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK='#15151d';
  let W=0,H=0,dpr=1,layer=null,lit=[],stars=[],bats=[],ghs=[],flies=[],fogs=[],raf=0,rt=0;
  const R=seed=>{let s=seed;return()=>(s=s*16807%2147483647)/2147483647};
  function ridge(g,base,amp,col,r){g.fillStyle=col;g.beginPath();g.moveTo(0,H);const p1=r()*6,p2=r()*6;for(let x=0;x<=W+20;x+=20){g.lineTo(x,base-Math.sin(x/W*5+p1)*amp-Math.sin(x/W*13+p2)*amp*.35)}g.lineTo(W,H);g.fill()}
  function tree(g,x,y,len,ang,wid,depth,r){
    const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;
    g.lineWidth=wid;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+(r()-.5)*len*.3,(y+y2)/2+(r()-.5)*len*.3,x2,y2);g.stroke();
    if(depth<=0||wid<.8)return;
    const n=depth>5?2:2+(r()<.45?1:0);
    for(let i=0;i<n;i++)tree(g,x2,y2,len*(.6+r()*.2),ang+(r()-.5)*1.1+(i-(n-1)/2)*.5,wid*.64,depth-1,r);
  }
  function house(g,cx,gy,s){
    g.save();g.translate(cx,gy);g.scale(s,s);g.fillStyle=INK;
    g.fillRect(-160,-330,320,330);
    g.beginPath();g.moveTo(-195,-326);g.lineTo(0,-480);g.lineTo(195,-326);g.fill();
    g.fillRect(70,-470,34,90);
    g.fillRect(-265,-470,112,470);
    g.beginPath();g.moveTo(-285,-466);g.lineTo(-209,-640);g.lineTo(-133,-466);g.fill();
    g.beginPath();g.arc(-209,-650,9,0,7);g.fill();
    g.fillRect(150,-560,104,560);
    g.beginPath();g.moveTo(132,-556);g.lineTo(202,-760);g.lineTo(272,-556);g.fill();
    g.fillRect(200,-800,4,50);g.beginPath();g.moveTo(204,-800);g.lineTo(236,-790);g.lineTo(204,-778);g.fill();
    g.fillRect(-330,-60,660,60);
    for(let x=-420;x<=420;x+=22){g.fillRect(x,-48,8,48);g.beginPath();g.moveTo(x-2,-48);g.lineTo(x+4,-62);g.lineTo(x+10,-48);g.fill()}
    g.fillRect(-430,-36,860,6);
    g.restore();
    const W2=[[-110,-270],[-45,-270],[45,-270],[110,-270],[-110,-150],[110,-150],[-209,-400],[-209,-260],[-209,-130],[202,-470],[202,-340],[202,-210]];
    W2.forEach(([x,y])=>win(g,cx+x*s,gy+y*s,34*s,64*s));
    g.fillStyle='#f6cf45';g.beginPath();g.arc(cx,gy-392*s,24*s,0,7);g.fill();
    g.strokeStyle=INK;g.lineWidth=4*s;g.beginPath();g.moveTo(cx-24*s,gy-392*s);g.lineTo(cx+24*s,gy-392*s);g.moveTo(cx,gy-416*s);g.lineTo(cx,gy-368*s);g.stroke();
    lit.push({x:cx,y:gy-392*s,r:60*s});
    g.fillStyle='#f6cf45';g.beginPath();g.moveTo(cx-34*s,gy-60*s);g.lineTo(cx-34*s,gy-130*s);g.arc(cx,gy-130*s,34*s,Math.PI,0);g.lineTo(cx+34*s,gy-60*s);g.fill();
    lit.push({x:cx,y:gy-110*s,r:90*s});
  }
  function win(g,x,y,w,h){
    g.fillStyle='#f6cf45';g.beginPath();g.moveTo(x-w/2,y+h/2);g.lineTo(x-w/2,y-h/2+w/2);g.arc(x,y-h/2+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y+h/2);g.fill();
    g.strokeStyle=INK;g.lineWidth=Math.max(1.5,w*.12);g.beginPath();g.moveTo(x,y-h/2);g.lineTo(x,y+h/2);g.moveTo(x-w/2,y+h*.05);g.lineTo(x+w/2,y+h*.05);g.stroke();
    lit.push({x,y,r:w*1.6});
  }
  function grave(g,x,y,s,r){
    const w=40*s,h=(50+r()*30)*s;
    if(r()<.3){g.fillStyle='#262820';g.fillRect(x-4*s,y-h-10*s,8*s,h+10*s);g.fillRect(x-18*s,y-h+8*s,36*s,8*s);return}
    g.fillStyle='#33372c';g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);g.fill();
    g.fillStyle='rgba(246,207,69,.75)';g.fillRect(x-2*s,y-h+14*s,4*s,22*s);g.fillRect(x-8*s,y-h+20*s,16*s,4*s);
  }
  function build(){
    lit=[];layer=document.createElement('canvas');layer.width=W*dpr;layer.height=H*dpr;
    const g=layer.getContext('2d');g.scale(dpr,dpr);const r=R(20261031);const narrow=W<760;
    const mx=narrow?W*.76:W*.8,my=narrow?H*.17:H*.3,mr=Math.min(W,H)*(narrow?.2:.26);
    const rg=g.createRadialGradient(mx,my,mr*.7,mx,my,mr*2.6);rg.addColorStop(0,'rgba(232,240,186,.32)');rg.addColorStop(1,'rgba(232,240,186,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
    g.fillStyle='#e7eebf';g.beginPath();g.arc(mx,my,mr,0,7);g.fill();
    g.fillStyle='rgba(150,162,104,.28)';[[-.3,-.2,.18],[.25,.1,.12],[-.05,.35,.09],[.35,-.35,.07],[-.4,.25,.06]].forEach(([a,c,k])=>{g.beginPath();g.arc(mx+a*mr,my+c*mr,k*mr,0,7);g.fill()});
    ridge(g,H*.68,H*.035,'rgba(92,100,70,.85)',r);ridge(g,H*.75,H*.03,'#4c5239',r);ridge(g,H*.81,H*.02,'#33372a',r);
    g.strokeStyle=INK;g.lineCap='round';
    house(g,narrow?W*.78:W*.73,H*.9,(H/1000)*(narrow?Math.min(.62,W/700):1));
    tree(g,W*.05,H*1.02,H*.3,-Math.PI/2+.12,Math.max(14,H*.03),7,r);
    tree(g,-20,H*.06,W*.12,.18,Math.max(10,H*.02),6,r);
    tree(g,W*1.01,H*1.0,H*.26,-Math.PI/2-.2,Math.max(12,H*.026),7,r);
    if(!narrow)tree(g,W*.47,H*.93,H*.14,-Math.PI/2+.05,8,6,r);
    g.fillStyle=INK;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+30;x+=30)g.lineTo(x,H*.9+Math.sin(x*.013)*8+Math.sin(x*.05)*3);g.lineTo(W,H);g.fill();
    const gs=Math.min(1.2,H/800);const gn=narrow?5:11;
    for(let i=0;i<gn;i++){const x=W*(.1+.85*i/(gn-1))+(r()-.5)*40;grave(g,x,H*.915+r()*H*.04,gs*(.8+r()*.4),r)}
    g.fillStyle=INK;for(let x=0;x<W;x+=6){const h=6+r()*16;g.beginPath();g.moveTo(x,H);g.lineTo(x+3,H-h-H*.05);g.lineTo(x+6,H);g.fill()}
  }
  function init(){
    dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;
    const r=R(7);stars=[...Array(Math.round(W*H/9000))].map(()=>({x:r()*W,y:r()*H*.6,s:r()*1.4+.3,p:r()*6}));
    bats=[...Array(W<760?3:6)].map((_,i)=>({x:r()*W,y:H*(.12+r()*.35),s:.7+r()*.8,v:30+r()*40,p:r()*6,a:r()*6}));
    ghs=[{x:W*.7,y:H*.83,s:Math.min(1.3,H/700),p:0},{x:W*.9,y:H*.8,s:Math.min(1.1,H/800),p:2}];
    flies=[...Array(18)].map(()=>({x:r()*W,y:H*(.55+r()*.4),p:r()*6,v:.3+r()*.6}));
    fogs=[...Array(5)].map((_,i)=>({x:r()*W,y:H*(.82+r()*.12),w:W*(.35+r()*.3),v:6+r()*10}));
    build();
  }
  function bat(x,y,s,f){const w=Math.sin(f);ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=INK;ctx.beginPath();ctx.moveTo(0,0);
    ctx.quadraticCurveTo(-9,-6-w*9,-22,-3-w*14);ctx.quadraticCurveTo(-15,1,-17,5);ctx.quadraticCurveTo(-11,3,-7,7);ctx.quadraticCurveTo(-3,4,0,7);ctx.quadraticCurveTo(3,4,7,7);ctx.quadraticCurveTo(11,3,17,5);ctx.quadraticCurveTo(15,1,22,-3-w*14);ctx.quadraticCurveTo(9,-6-w*9,0,0);ctx.fill();
    ctx.beginPath();ctx.ellipse(0,2,3.2,5.5,0,0,7);ctx.fill();ctx.restore()}
  function ghost(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=.32+.08*Math.sin(t*1.3);ctx.fillStyle='#c5d98e';ctx.beginPath();ctx.moveTo(-30,0);ctx.arc(0,0,30,Math.PI,0);ctx.lineTo(30,60);
    for(let i=1;i<=6;i++)ctx.lineTo(30-i*10,60+(i%2?-9:3)+Math.sin(t*3+i)*3);ctx.closePath();ctx.fill();
    ctx.globalAlpha=.5;ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(-10,6,5,8,0,0,7);ctx.ellipse(10,6,5,8,0,0,7);ctx.fill();ctx.restore()}
  function frame(ts){
    if(window.SCENE_OFF){raf=requestAnimationFrame(frame);return}
    const t=ts/1000;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#eef3cf';for(const s of stars){ctx.globalAlpha=.35+.45*Math.sin(t*1.5+s.p)**2;ctx.fillRect(s.x,s.y,s.s,s.s)}ctx.globalAlpha=1;
    ctx.drawImage(layer,0,0,W,H);
    for(const l of lit){const a=.18+.08*Math.sin(t*3+l.x)+.05*Math.sin(t*7.3+l.y);const g=ctx.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);g.addColorStop(0,`rgba(246,207,69,${a})`);g.addColorStop(1,'rgba(246,207,69,0)');ctx.fillStyle=g;ctx.fillRect(l.x-l.r,l.y-l.r,l.r*2,l.r*2)}
    for(const b of bats){b.x+=b.v*.016;if(b.x>W+40)b.x=-40;bat(b.x,b.y+Math.sin(t*1.2+b.a)*18,b.s,t*12+b.p)}
    for(const g of ghs)ghost(g.x+Math.sin(t*.4+g.p)*30,g.y+Math.sin(t*.9+g.p)*12,g.s,t+g.p);
    for(const f of fogs){f.x+=f.v*.016;if(f.x-f.w>W)f.x=-f.w;const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.w);g.addColorStop(0,'rgba(200,210,170,.10)');g.addColorStop(1,'rgba(200,210,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,f.w,f.w*.18,0,0,7);ctx.fill()}
    for(const f of flies){const x=f.x+Math.sin(t*f.v+f.p)*30,y=f.y+Math.cos(t*f.v*1.3+f.p)*16;const a=.4+.6*Math.max(0,Math.sin(t*2+f.p));ctx.fillStyle=`rgba(246,220,90,${a*.25})`;ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill();ctx.fillStyle=`rgba(255,240,150,${a})`;ctx.beginPath();ctx.arc(x,y,1.6,0,7);ctx.fill()}
    if(!RM&&!document.hidden)raf=requestAnimationFrame(frame);
  }
  init();requestAnimationFrame(frame);
  addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{cancelAnimationFrame(raf);init();requestAnimationFrame(frame)},150)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!RM){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}});
})();
