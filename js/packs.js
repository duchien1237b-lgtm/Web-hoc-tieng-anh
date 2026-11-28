/* ===================== Hollow Lingo v5 ===================== */
Object.assign(IC,{
 target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
 layers:'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
 sword:'M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2',
 phone:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
 heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z',
 flag:'M4 22V4s1-1 4-1 5 2 8 2 4-1 4-1v12s-1 1-4 1-5-2-8-2-4 1-4 1',
 brush:'M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8 8.2 13zM7 14a3 3 0 0 0-3 3c0 1.3-.7 2.5-2 3 1 1 2.5 1.5 4 1.5a4.5 4.5 0 0 0 4.5-4.5 3 3 0 0 0-3.5-3z',
 crown:'M2 18h20M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z',
 dice:'M4 4h16v16H4zM8.5 8.5h.01M15.5 15.5h.01M15.5 8.5h.01M8.5 15.5h.01M12 12h.01'
});

/* ---------- topic packs ---------- */
const PACKS=[
 {id:'daily',n:'Giao tiếp hằng ngày',lv:'A2',ic:'chat',d:'Những từ dùng mỗi ngày khi nói chuyện, hẹn hò, nhờ vả.',words:[['neighbor','/ˈneɪ.bər/','n','hàng xóm','My neighbor walks his dog every morning.'],['appointment','/əˈpɔɪnt.mənt/','n','cuộc hẹn','I have a dentist appointment at nine.'],['borrow','/ˈbɒr.əʊ/','v','mượn','Can I borrow your pen?'],['recommend','/ˌrek.əˈmend/','v','giới thiệu, gợi ý','Can you recommend a good café?'],['convenient','/kənˈviː.ni.ənt/','adj','thuận tiện','Is Monday convenient for you?'],['apologize','/əˈpɒl.ə.dʒaɪz/','v','xin lỗi','I apologize for being late.'],['errand','/ˈer.ənd/','n','việc vặt','I need to run a few errands today.'],['grateful','/ˈɡreɪt.fəl/','adj','biết ơn','I am grateful for your help.'],['schedule','/ˈʃedʒ.uːl/','n','lịch trình','My schedule is busy this week.'],['chat','/tʃæt/','v','trò chuyện','We chatted for hours last night.']]},
 {id:'travel',n:'Du lịch',lv:'A2',ic:'map',d:'Sân bay, khách sạn, tham quan và đổi tiền.',words:[['luggage','/ˈlʌɡ.ɪdʒ/','n','hành lý','Please keep your luggage with you.'],['passport','/ˈpɑːs.pɔːt/','n','hộ chiếu',"Don't forget your passport."],['itinerary','/aɪˈtɪn.ər.ər.i/','n','lịch trình chuyến đi','Our itinerary includes three cities.'],['souvenir','/ˌsuː.vəˈnɪər/','n','quà lưu niệm','I bought a souvenir for my mum.'],['destination','/ˌdes.tɪˈneɪ.ʃən/','n','điểm đến','Hoi An is a popular destination.'],['departure','/dɪˈpɑː.tʃər/','n','sự khởi hành','Our departure is at six.'],['reservation','/ˌrez.əˈveɪ.ʃən/','n','sự đặt chỗ','I have a reservation for two.'],['sightseeing','/ˈsaɪtˌsiː.ɪŋ/','n','việc tham quan','We went sightseeing in Hue.'],['currency','/ˈkʌr.ən.si/','n','tiền tệ','What currency do they use in Japan?'],['delay','/dɪˈleɪ/','n','sự chậm trễ','There is a two-hour delay.']]},
 {id:'work',n:'Công việc & phỏng vấn',lv:'B1',ic:'pen',d:'Đi làm, họp hành, phỏng vấn xin việc.',words:[['interview','/ˈɪn.tə.vjuː/','n','buổi phỏng vấn','I have a job interview tomorrow.'],['deadline','/ˈded.laɪn/','n','hạn chót','The deadline is Friday.'],['colleague','/ˈkɒl.iːɡ/','n','đồng nghiệp','My colleague helped me with the report.'],['salary','/ˈsæl.ər.i/','n','tiền lương','The salary is quite good.'],['promote','/prəˈməʊt/','v','thăng chức','She was promoted last year.'],['resign','/rɪˈzaɪn/','v','từ chức, nghỉ việc','He resigned from his job.'],['experience','/ɪkˈspɪə.ri.əns/','n','kinh nghiệm','Do you have any experience?'],['negotiate','/nəˈɡəʊ.ʃi.eɪt/','v','đàm phán','We need to negotiate the price.'],['responsible','/rɪˈspɒn.sə.bəl/','adj','chịu trách nhiệm','Who is responsible for this project?'],['meeting','/ˈmiː.tɪŋ/','n','cuộc họp','The meeting starts at ten.']]},
 {id:'tech',n:'Công nghệ',lv:'B1',ic:'keyboard',d:'Máy tính, mạng, bảo mật và phần mềm.',words:[['software','/ˈsɒft.weər/','n','phần mềm','This software is free to use.'],['download','/ˌdaʊnˈləʊd/','v','tải xuống','You can download the app here.'],['password','/ˈpɑːs.wɜːd/','n','mật khẩu','Never share your password.'],['device','/dɪˈvaɪs/','n','thiết bị','Turn off every device before you sleep.'],['update','/ʌpˈdeɪt/','v','cập nhật','Please update your browser.'],['browser','/ˈbraʊ.zər/','n','trình duyệt','Open the link in your browser.'],['storage','/ˈstɔː.rɪdʒ/','n','bộ nhớ lưu trữ','My phone is out of storage.'],['algorithm','/ˈæl.ɡə.rɪ.ðəm/','n','thuật toán','The algorithm finds the shortest path.'],['network','/ˈnet.wɜːk/','n','mạng lưới','The network is down again.'],['secure','/sɪˈkjʊər/','adj','an toàn, bảo mật','Is this website secure?']]},
 {id:'ielts',n:'IELTS học thuật',lv:'B2',ic:'book',d:'Từ học thuật hay gặp trong Writing và Reading.',words:[['significant','/sɪɡˈnɪf.ɪ.kənt/','adj','đáng kể','There was a significant increase in sales.'],['consequence','/ˈkɒn.sɪ.kwəns/','n','hậu quả','Pollution has serious consequences.'],['approach','/əˈprəʊtʃ/','n','cách tiếp cận','We need a new approach.'],['evidence','/ˈev.ɪ.dəns/','n','bằng chứng','There is no evidence of ghosts.'],['decline','/dɪˈklaɪn/','v','suy giảm','The number of visitors declined.'],['benefit','/ˈben.ɪ.fɪt/','n','lợi ích','Exercise has many benefits.'],['crucial','/ˈkruː.ʃəl/','adj','cực kỳ quan trọng','Sleep is crucial for memory.'],['tendency','/ˈten.dən.si/','n','xu hướng','Teenagers have a tendency to sleep late.'],['sustainable','/səˈsteɪ.nə.bəl/','adj','bền vững','We need sustainable energy.'],['fluctuate','/ˈflʌk.tʃu.eɪt/','v','dao động','Prices fluctuate every month.']]},
 {id:'toeic',n:'TOEIC văn phòng',lv:'B2',ic:'list',d:'Hóa đơn, giao hàng, ngân sách và khách hàng.',words:[['invoice','/ˈɪn.vɔɪs/','n','hóa đơn','Please send the invoice by email.'],['shipment','/ˈʃɪp.mənt/','n','lô hàng','The shipment will arrive on Monday.'],['refund','/ˈriː.fʌnd/','n','khoản hoàn tiền','The customer asked for a refund.'],['agenda','/əˈdʒen.də/','n','chương trình họp','What is on the agenda today?'],['budget','/ˈbʌdʒ.ɪt/','n','ngân sách','We are over budget this month.'],['supplier','/səˈplaɪ.ər/','n','nhà cung cấp','We changed our paper supplier.'],['warranty','/ˈwɒr.ən.ti/','n','sự bảo hành','The laptop has a two-year warranty.'],['postpone','/pəʊstˈpəʊn/','v','hoãn lại','The meeting was postponed.'],['inventory','/ˈɪn.vən.tər.i/','n','hàng tồn kho','We check the inventory every Friday.'],['client','/ˈklaɪ.ənt/','n','khách hàng','Our client is very happy.']]}
];
function syncPacks(){const on=S.packs||{};for(let i=WORDS.length-1;i>=0;i--)if(WORDS[i].pk&&!on[WORDS[i].pk])WORDS.splice(i,1);
  PACKS.forEach(P=>{if(on[P.id])P.words.forEach(([w,ipa,p,vi,ex])=>{if(!WORDS.some(x=>x.w===w))WORDS.push({w,ipa,p,vi,ex,pk:P.id})})})}

/* ---------- state ---------- */
const weekId=d=>{const x=new Date(d||Date.now());x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return dayKey(x)};
function ensureWeek(){if(!S.week||S.week.id!==weekId())S.week={id:weekId(),xp:0,games:{},srs:0,horror:0,boss:0,claimed:{}}}
const _ens=ensureS;
ensureS=function(){_ens();S.packs=S.packs||{};S.avatar=Object.assign({col:0,hat:'witch',eye:'glasses',acc:'none'},S.avatar||{});if(!S.pet)S.pet={name:'Mochi',xp:0,food:80,joy:70,t:Date.now()};S.gram=S.gram||{};ensureWeek();syncPacks()};
const HORROR=['corridor','haunted','ouija','call'];
const _ax=addXP;addXP=function(n,why){ensureS();n=Math.round(n);S.week.xp+=n;S.pet.xp+=n;_ax(n,why)};
const _gd=gameDone;gameDone=function(v){ensureS();S.week.games[v]=1;if(HORROR.includes(v))S.week.horror++;save();_gd(v)};
const _sr=srsRate;srsRate=function(w,r){_sr(w,r);if(S.week)S.week.srs++};
const TIERS=[[0,'Đồng','#c08457'],[100,'Bạc','#c9ccd1'],[300,'Vàng','#f6cf45'],[600,'Bạch kim','#8fdcd2'],[1000,'Kim cương','#a9c7ff']];
const tierOf=xp=>{let t=TIERS[0];TIERS.forEach(x=>{if(xp>=x[0])t=x});return t};
const QUESTS=[
 {id:'xp',t:'Kiếm 300 XP trong tuần',goal:300,ic:'zap',val:w=>w.xp},
 {id:'games',t:'Chơi 5 minigame khác nhau',goal:5,ic:'grid',val:w=>Object.keys(w.games).length},
 {id:'srs',t:'Ôn 30 thẻ thông minh',goal:30,ic:'repeat',val:w=>w.srs},
 {id:'horror',t:'Chơi 2 lượt game kinh dị',goal:2,ic:'ghost',val:w=>w.horror},
 {id:'boss',t:'Đánh bại Boss một lần',goal:1,ic:'sword',val:w=>w.boss}
];
const questDone=()=>QUESTS.filter(q=>q.val(S.week)>=q.goal).length;

/* ---------- avatar ---------- */
const AV_COL=['#e7efc9','#f3c7d6','#c9dcf3','#d9c9ff','#ffe08a','#bff0d4','#ffc49b','#b8bcc6'];
const AV_HAT=[['none','Không',1],['witch','Mũ phù thủy',1],['pumpkin','Bí ngô',1],['bow','Nơ hồng',1],['phones','Tai nghe',3],['crown','Vương miện',5],['horns','Sừng quỷ',8]];
const AV_EYE=[['round','Tròn',1],['glasses','Kính tròn',1],['sleepy','Buồn ngủ',1],['happy','Cười tít',2],['star','Mắt sao',6]];
const AV_ACC=[['none','Không',1],['scarf','Khăn quàng',1],['candy','Kẹo mút',2],['bat','Dơi nhỏ',4],['wand','Đũa phép',7]];
function avatarSVG(c,sz){c=Object.assign({col:0,hat:'witch',eye:'glasses',acc:'none'},c||{});const col=AV_COL[c.col]||AV_COL[0],k='#15151d';
  let s=`<svg viewBox="0 0 64 72" width="${sz}" height="${(sz*72/64).toFixed(1)}" aria-hidden="true">`;
  if(c.hat==='horns')s+='<path d="M19 30 Q11 16 19 10 Q19 21 25 26Z M45 30 Q53 16 45 10 Q45 21 39 26Z" fill="#c0392b"/>';
  s+=`<path d="M32 22c-12 0-20 9-20 21v24l5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4V43c0-12-8-21-20-21z" fill="${col}"/><circle cx="20" cy="50" r="3" fill="#f39cb0" opacity=".55"/><circle cx="44" cy="50" r="3" fill="#f39cb0" opacity=".55"/>`;
  const E={round:`<circle cx="25" cy="42" r="3.4" fill="${k}"/><circle cx="39" cy="42" r="3.4" fill="${k}"/><circle cx="26" cy="41" r="1" fill="#fff"/><circle cx="40" cy="41" r="1" fill="#fff"/>`,
   glasses:`<circle cx="25" cy="42" r="6" fill="none" stroke="${k}" stroke-width="2.4"/><circle cx="39" cy="42" r="6" fill="none" stroke="${k}" stroke-width="2.4"/><path d="M31 42h2" stroke="${k}" stroke-width="2.4"/><circle cx="25" cy="42" r="2" fill="${k}"/><circle cx="39" cy="42" r="2" fill="${k}"/>`,
   sleepy:`<path d="M21 42q4 3 8 0M35 42q4 3 8 0" stroke="${k}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
   happy:`<path d="M21 44q4 -6 8 0M35 44q4 -6 8 0" stroke="${k}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
   star:`<path d="M25 37l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5zM39 37l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#e8a91c" stroke="${k}" stroke-width=".8"/>`};
  s+=(E[c.eye]||E.glasses)+`<path d="M28 52q4 3 8 0" stroke="${k}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const Hh={witch:'<path d="M18 27 L33 1 L40 25 Z" fill="#9b7fd0"/><path d="M8 28 Q32 20 56 28 Q32 34 8 28Z" fill="#7b62b0"/>',
   pumpkin:'<path d="M32 13c1-5 4-7 7-6-3 2-4 4-4 7" fill="#4b6a37"/><ellipse cx="25" cy="21" rx="7" ry="6" fill="#c86a1c"/><ellipse cx="39" cy="21" rx="7" ry="6" fill="#c86a1c"/><ellipse cx="32" cy="21" rx="8" ry="7" fill="#ef8a2b"/>',
   bow:'<path d="M32 23 L19 15 L19 31Z M32 23 L45 15 L45 31Z" fill="#e5577a"/><circle cx="32" cy="23" r="3.5" fill="#c23a5e"/>',
   phones:`<path d="M12 42 Q12 18 32 18 Q52 18 52 42" fill="none" stroke="#2c2c34" stroke-width="3.4"/><rect x="7" y="36" width="8" height="13" rx="3" fill="#ef8a2b"/><rect x="49" y="36" width="8" height="13" rx="3" fill="#ef8a2b"/>`,
   crown:'<path d="M20 26 L21 11 L27 19 L32 8 L37 19 L43 11 L44 26Z" fill="#f6cf45" stroke="#c9952a" stroke-width="1.2"/><circle cx="32" cy="20" r="2" fill="#e5577a"/>'};
  s+=Hh[c.hat]||'';
  const A={scarf:'<path d="M15 55 Q32 63 49 55 L49 60 Q32 68 15 60Z" fill="#c0392b"/><path d="M40 60 l4 10 l5 -2 l-3 -9z" fill="#a83226"/>',
   candy:'<path d="M52 66 L56 48" stroke="#f4f1e6" stroke-width="2.2"/><circle cx="57" cy="43" r="6" fill="#e5577a"/><path d="M57 43 m-3 0 a3 3 0 1 0 3 -3" stroke="#fff" stroke-width="1.4" fill="none"/>',
   bat:'<path d="M50 30 q-3 -4 -8 -3 q3 1 3 4 q2 -2 5 -1 q3 -1 5 1 q0 -3 3 -4 q-5 -1 -8 3z" fill="#2c2c34"/>',
   wand:'<path d="M50 64 L60 42" stroke="#3a2717" stroke-width="2.6" stroke-linecap="round"/><path d="M60 35l1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z" fill="#f6cf45"/>'};
  return s+(A[c.acc]||'')+'</svg>'}

/* ---------- pet ---------- */
function petTick(){const p=S.pet,now=Date.now(),h=(now-(p.t||now))/36e5;if(h>0){p.food=Math.max(0,p.food-h*1.2);p.joy=Math.max(0,p.joy-h*.8);p.t=now}}
const petLv=()=>Math.floor(Math.sqrt(((S.pet&&S.pet.xp)||0)/40))+1;
function petMood(){const p=S.pet,h=new Date().getHours();if(h>=1&&h<5)return 'sleep';if(p.food<30)return 'hungry';if(p.joy<30)return 'sad';return 'happy'}
function petSVG(sz,mood,lv){const col=lv<3?'#e7efc9':lv<6?'#cfe5ff':'#f1d3ff',k='#15151d';
  let s=`<svg class="pet-body" viewBox="0 0 80 84" width="${sz}" height="${(sz*84/80).toFixed(0)}" aria-hidden="true"><ellipse cx="40" cy="80" rx="18" ry="3" fill="rgba(0,0,0,.25)"/>`;
  s+=`<path d="M40 8c-17 0-28 13-28 30v32l7-5 7 5 7-5 7 5 7-5 7 5 7-5 7 5V38c0-17-11-30-28-30z" fill="${col}"/><path d="M22 30q4-12 14-14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
  if(lv>=6)s+='<path d="M27 12 L28 0 L34 7 L40 -2 L46 7 L52 0 L53 12Z" fill="#f6cf45" stroke="#c9952a"/>';else if(lv>=3)s+='<path d="M40 8 q-2 -7 4 -9" stroke="#4b6a37" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="0" rx="5" ry="2.5" fill="#6d9a4a"/>';
  const M={happy:`<path d="M27 40q5 -7 10 0M43 40q5 -7 10 0" stroke="${k}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 50q6 6 12 0" stroke="${k}" stroke-width="2.6" fill="#e5577a" stroke-linecap="round"/>`,
   hungry:`<circle cx="31" cy="39" r="4.5" fill="${k}"/><circle cx="49" cy="39" r="4.5" fill="${k}"/><circle cx="32.5" cy="37.5" r="1.4" fill="#fff"/><circle cx="50.5" cy="37.5" r="1.4" fill="#fff"/><ellipse cx="40" cy="52" rx="5" ry="6" fill="${k}"/>`,
   sad:`<path d="M26 37l9 3M54 37l-9 3" stroke="${k}" stroke-width="2.6" stroke-linecap="round"/><circle cx="31" cy="43" r="3.5" fill="${k}"/><circle cx="49" cy="43" r="3.5" fill="${k}"/><path d="M34 55q6 -5 12 0" stroke="${k}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M52 47q2 5 0 7q-2 -2 0 -7z" fill="#7fb6e8"/>`,
   sleep:`<path d="M26 42q5 3 10 0M44 42q5 3 10 0" stroke="${k}" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="40" cy="52" r="2.5" fill="${k}"/><text x="58" y="20" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="12" fill="#c9dcf3">z</text><text x="64" y="12" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="9" fill="#c9dcf3">z</text>`};
  return s+(M[mood]||M.happy)+'<circle cx="24" cy="48" r="4" fill="#f39cb0" opacity=".5"/><circle cx="56" cy="48" r="4" fill="#f39cb0" opacity=".5"/></svg>'}
let petLine={t:0,txt:''};
function petSay(){const now=Date.now(),m=petMood();if(now-petLine.t<60000&&petLine.m===m)return petLine.txt;let txt;
  if(m==='sleep')txt='Zzz... khuya rồi, bạn cũng ngủ sớm nhé.';else if(m==='hungry')txt='Mình đói quá... cho mình ăn kẹo nhé!';else if(m==='sad')txt='Chơi đố từ với mình một chút đi!';
  else{const w=pick(WORDS,1)[0];txt=pick([`Hôm nay nhớ từ "${w.w}" nha: ${w.vi}.`,`Mình lên cấp ${petLv()} rồi nè!`,'Học thêm chút nữa là mình lớn nhanh lắm.',`Bạn còn ${srsDue().length} thẻ cần ôn đó.`],1)[0]}
  petLine={t:now,txt,m};return txt}

/* ---------- grammar library ---------- */
const GLIB=[
 {id:'pres',t:'Hiện tại đơn và hiện tại tiếp diễn',lv:'A2',body:`<p><b>Hiện tại đơn</b> <span class="formula">S + V(s/es)</span> diễn tả thói quen, sự thật, lịch cố định.</p><ul><li class="ex">She <b>drinks</b> tea every night.</li><li class="ex">The sun <b>rises</b> in the east.</li></ul><p style="margin-top:10px"><b>Hiện tại tiếp diễn</b> <span class="formula">S + am/is/are + V-ing</span> diễn tả việc đang xảy ra lúc nói hoặc tạm thời.</p><ul><li class="ex">Look! The ghost <b>is moving</b>.</li><li class="ex">I <b>am staying</b> with my aunt this week.</li></ul><p class="small muted" style="margin-top:8px">Động từ chỉ trạng thái (know, like, want, believe) thường không dùng dạng tiếp diễn.</p>`,
  qs:[{q:'Listen! Someone <span class="blank"></span> at the door.',o:['is knocking','knocks','knock','knocked'],a:0,ex:'"Listen!" báo hiệu hành động đang diễn ra.'},{q:'My brother <span class="blank"></span> horror films.',o:['loves','is loving','love','are loving'],a:0,ex:'"love" là động từ trạng thái, dùng hiện tại đơn.'},{q:'Water <span class="blank"></span> at 100°C.',o:['boils','is boiling','boil','boiled'],a:0,ex:'Sự thật hiển nhiên dùng hiện tại đơn.'},{q:'We <span class="blank"></span> for the exam this week.',o:['are studying','study','studies','studied'],a:0,ex:'"this week" chỉ việc tạm thời, dùng tiếp diễn.'},{q:'How often <span class="blank"></span> you visit your grandparents?',o:['do','are','does','is'],a:0,ex:'Hỏi về tần suất dùng hiện tại đơn: How often do you...?'}]},
 {id:'perf',t:'Hiện tại hoàn thành và quá khứ đơn',lv:'B1',body:`<p><b>Hiện tại hoàn thành</b> <span class="formula">S + have/has + V3</span>: trải nghiệm, kết quả còn liên quan tới hiện tại, thời gian không xác định.</p><ul><li class="ex">I <b>have seen</b> that film twice.</li><li class="ex">She <b>has lived</b> here since 2020.</li></ul><p style="margin-top:10px"><b>Quá khứ đơn</b> <span class="formula">S + V2/ed</span>: việc đã xong tại thời điểm xác định.</p><ul><li class="ex">I <b>saw</b> it last night.</li></ul><p class="small muted" style="margin-top:8px">Dấu hiệu: ever, never, already, yet, since, for → hoàn thành. Yesterday, ago, last..., in 2019 → quá khứ đơn.</p>`,
  qs:[{q:'I <span class="blank"></span> to Da Lat three times.',o:['have been','went','go','was'],a:0,ex:'Trải nghiệm, không có thời điểm cụ thể.'},{q:'They <span class="blank"></span> the house two years ago.',o:['bought','have bought','buy','had buy'],a:0,ex:'"ago" đi với quá khứ đơn.'},{q:'Have you finished your homework <span class="blank"></span>?',o:['yet','already','ago','since'],a:0,ex:'"yet" dùng trong câu hỏi và phủ định của hiện tại hoàn thành.'},{q:'She <span class="blank"></span> here for ten years.',o:['has worked','worked','works','is working'],a:0,ex:'"for ten years" và việc còn tiếp diễn tới nay.'},{q:'When <span class="blank"></span> you arrive?',o:['did','have','do','has'],a:0,ex:'Hỏi "when" về thời điểm cụ thể dùng quá khứ đơn.'}]},
 {id:'comp',t:'So sánh hơn và so sánh nhất',lv:'A2',body:`<p><b>Tính từ ngắn</b>: thêm <span class="formula">-er / the -est</span>: dark → darker → the darkest.</p><p style="margin-top:6px"><b>Tính từ dài</b>: <span class="formula">more / the most + adj</span>: frightening → more frightening → the most frightening.</p><p style="margin-top:6px"><b>Bất quy tắc</b>: good → better → best, bad → worse → worst, far → further → furthest.</p><ul><li class="ex">This house is <b>scarier than</b> that one.</li><li class="ex">It was <b>the worst</b> night of my life.</li></ul>`,
  qs:[{q:'This castle is <span class="blank"></span> than the old church.',o:['older','more old','oldest','the older'],a:0,ex:'"old" là tính từ ngắn.'},{q:'It is the <span class="blank"></span> story I have ever heard.',o:['most terrifying','terrifyingest','more terrifying','terrifying'],a:0,ex:'Tính từ dài, so sánh nhất: the most + adj.'},{q:'My cooking is <span class="blank"></span> than yours.',o:['worse','badder','worst','more bad'],a:0,ex:'bad → worse → worst.'},{q:'Today is <span class="blank"></span> day of the year.',o:['the hottest','hotter','the hotest','most hot'],a:0,ex:'hot → hottest (gấp đôi phụ âm).'},{q:'She speaks English <span class="blank"></span> than me.',o:['better','gooder','more good','best'],a:0,ex:'good/well → better.'}]},
 {id:'cond',t:'Câu điều kiện loại 1 và loại 2',lv:'B1',body:`<p><b>Loại 1</b> (có thể xảy ra): <span class="formula">If + hiện tại đơn, will + V</span></p><ul><li class="ex">If it <b>rains</b>, we <b>will stay</b> inside.</li></ul><p style="margin-top:10px"><b>Loại 2</b> (không có thật ở hiện tại): <span class="formula">If + quá khứ đơn, would + V</span></p><ul><li class="ex">If I <b>were</b> a ghost, I <b>would scare</b> my teacher.</li></ul><p class="small muted" style="margin-top:8px">Loại 2 dùng "were" cho mọi ngôi trong văn phong chuẩn.</p>`,
  qs:[{q:'If you heat ice, it <span class="blank"></span>.',o:['will melt','would melt','melted','melting'],a:0,ex:'Kết quả chắc chắn xảy ra: loại 1 (hoặc loại 0).'},{q:'If I <span class="blank"></span> rich, I would buy a castle.',o:['were','am','will be','be'],a:0,ex:'Loại 2: If + quá khứ (were).'},{q:'She will be angry if you <span class="blank"></span> late.',o:['are','will be','were','would be'],a:0,ex:'Mệnh đề If loại 1 dùng hiện tại đơn.'},{q:'What <span class="blank"></span> you do if you saw a ghost?',o:['would','will','do','did'],a:0,ex:'"saw" là quá khứ → loại 2 → would.'},{q:'If we leave now, we <span class="blank"></span> the last bus.',o:['will catch','would catch','caught','catches'],a:0,ex:'Loại 1: will + V.'}]},
 {id:'pass',t:'Câu bị động',lv:'B1',body:`<p>Dùng khi muốn nhấn mạnh <b>vật/người chịu tác động</b>. <span class="formula">S + be + V3 (+ by ...)</span></p><ul><li class="ex">The door <b>was opened</b> by a cold hand.</li><li class="ex">Pumpkins <b>are grown</b> in this village.</li><li class="ex">The house <b>has been sold</b>.</li></ul><p class="small muted" style="margin-top:8px">"be" chia theo thì của câu chủ động: is/are, was/were, has been, will be...</p>`,
  qs:[{q:'This castle <span class="blank"></span> in 1820.',o:['was built','built','is building','has build'],a:0,ex:'Quá khứ bị động: was + V3.'},{q:'English <span class="blank"></span> all over the world.',o:['is spoken','speaks','is speaking','spoken'],a:0,ex:'Hiện tại đơn bị động: is + V3.'},{q:'The letters <span class="blank"></span> tomorrow.',o:['will be sent','will send','are sending','sent'],a:0,ex:'Tương lai bị động: will be + V3.'},{q:'My phone <span class="blank"></span>! I can\'t find it.',o:['has been stolen','has stolen','stole','is stealing'],a:0,ex:'Hiện tại hoàn thành bị động: has been + V3.'},{q:'The ghost was seen <span class="blank"></span> many villagers.',o:['by','from','with','of'],a:0,ex:'Tác nhân trong câu bị động đi với "by".'}]}
];

/* ---------- placement test ---------- */
const PLACE=[
 ['She ___ a student at UTC.',['is','are','am','be']],['I ___ coffee every morning.',['drink','drinks','drinking','am drink']],['There ___ two cats in the garden.',['are','is','be','am']],['The opposite of "cheap" is...',['expensive','small','dirty','slow']],['Where ___ you yesterday?',['were','was','are','did']],
 ['I have lived here ___ 2019.',['since','for','from','at']],['If it rains, we ___ at home.',['will stay','stayed','would stay','stay will']],['This is the ___ film I have ever seen.',['scariest','most scary','scarier','more scary']],['"Postpone" nghĩa là...',['hoãn lại','hủy bỏ','đặt trước','xác nhận']],['He asked me where I ___.',['lived','live','do live','living']],
 ['If I ___ you, I would apologize.',['were','am','will be','had']],['The bridge ___ in 1890.',['was built','built','has built','is building']],['She suggested ___ a taxi.',['taking','to take','take','took']],['Hardly ___ the room when the lights went out.',['had I entered','I had entered','did I entered','I entered']],['His explanation was so ___ that nobody could follow it.',['convoluted','concise','lucid','brief']]
];
const LVLS=[['A1','Mới bắt đầu'],['A2','Sơ cấp'],['B1','Trung cấp'],['B2','Trung cao'],['C1','Nâng cao']];
const scoreLvl=s=>s<=4?0:s<=7?1:s<=10?2:s<=13?3:4;

/* ---------- views ---------- */
VIEWS.placement={title:'Kiểm tra trình độ',sub:'15 câu từ A1 đến C1 · khoảng 5 phút',ic:'target',render(b){
  let i=0,score=0;const qs=PLACE.map(([q,o])=>{const sh=shuffle(o.map((t,k)=>({t,ok:k===0})));return{q,o:sh}});
  function show(){if(i>=qs.length){finish();return}const Q=qs[i];
    b.innerHTML=`<div class="place-q"><div class="progress" style="margin-bottom:16px"><i style="width:${i/qs.length*100}%"></i></div><p class="eyebrow">Câu ${i+1}/${qs.length}</p><div class="q" style="margin-top:8px"><p class="q-t">${esc(Q.q).replace('___','<span class="blank"></span>')}</p><div class="opts">${Q.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o.t)}</button>`).join('')}</div></div><p class="kbd" style="margin-top:12px">Không có điểm trừ. Nếu không chắc, cứ chọn đáp án bạn nghĩ là đúng nhất.</p></div>`;
    $('.opts',b).onclick=e=>{const x=e.target.closest('[data-k]');if(!x)return;if(Q.o[+x.dataset.k].ok)score++;sfx('flip');i++;show()}}
  function finish(){const L=scoreLvl(score),first=!S.level;S.level=LVLS[L][0];S.placeScore=score;save();
    const rec=L<=1?['daily','travel']:L===2?['work','tech']:['ielts','toeic'];
    b.innerHTML=`<div class="result" style="padding-top:10px"><p class="eyebrow">Kết quả của bạn</p><h3>${LVLS[L][0]} · ${LVLS[L][1]}</h3><p class="score">${score}/15 câu đúng</p>
     <div class="lvl-scale">${LVLS.map((l,k)=>`<div class="${k===L?'on':''}">${l[0]}<small>${l[1]}</small></div>`).join('')}</div>
     <div class="card" style="max-width:560px;margin:14px auto;text-align:left"><b>Gợi ý lộ trình</b><ul style="margin:8px 0 0;padding-left:20px;color:var(--muted);display:flex;flex-direction:column;gap:4px">
      ${L<=1?'<li>Bắt đầu với <b>Lộ trình mất gốc</b> và bài ngữ pháp hiện tại đơn, so sánh.</li>':'<li>Ôn chắc các thì qua <b>thư viện ngữ pháp</b>, đặc biệt câu điều kiện và bị động.</li>'}
      <li>Bật bộ từ: ${rec.map(r=>`<b>${PACKS.find(p=>p.id===r).n}</b>`).join(' và ')}.</li><li>Mỗi ngày ôn thẻ đến hạn và luyện nói với Boo AI 5 phút.</li></ul></div>
     <div class="row center"><button class="btn primary" id="plAdd">${icon('layers')}Bật bộ từ gợi ý</button><button class="btn" data-open="placement">${icon('refresh')}Làm lại</button><button class="btn" data-close>Về trang chính</button></div></div>`;
    $('#plAdd',b).onclick=()=>{rec.forEach(r=>S.packs[r]=true);syncPacks();save();renderHome();toast('Đã bật bộ từ gợi ý','từ mới đã vào ôn tập và minigame');$('#plAdd',b).disabled=true};
    if(first)addXP(20,'Hoàn thành kiểm tra trình độ');else{renderHome();checkAch()}}
  show();
}};
VIEWS.packs={title:'Từ vựng theo chủ đề',sub:'6 bộ từ: giao tiếp, du lịch, công việc, công nghệ, IELTS, TOEIC',ic:'layers',render(b){
  let openP=null;b.innerHTML='<div id="pkW"></div>';const W=$('#pkW',b);
  const paint=()=>{W.innerHTML=`<p class="muted" style="margin-bottom:14px">Bật một bộ từ để đưa từ vào flashcard, ôn tập thông minh và các minigame. Tắt bất cứ lúc nào, tiến độ vẫn được giữ.</p>
    <div class="packs">${PACKS.map(P=>{const on=!!S.packs[P.id],k=P.words.filter(w=>S.cards[w[0]]&&S.cards[w[0]].known).length;
      return `<div class="pack ${on?'on':''}"><h3>${icon(P.ic)}${P.n}</h3><div class="meta" style="margin:0"><span class="tag">${P.lv}</span><span class="tag">${P.words.length} từ</span>${on?'<span class="tag ok">Đang học</span>':''}</div><p>${P.d}</p>
       <div class="progress"><i style="width:${k/P.words.length*100}%"></i></div><span class="small muted">Đã thuộc ${k}/${P.words.length}</span>
       <div class="row" style="margin-top:auto"><button class="btn sm ${on?'':'primary'}" data-tg="${P.id}">${on?'Tắt bộ này':icon('plus')+'Bật bộ này'}</button><button class="btn sm" data-see="${P.id}">${openP===P.id?'Ẩn từ':'Xem từ'}</button></div></div>`}).join('')}</div>
    ${openP?(()=>{const P=PACKS.find(p=>p.id===openP);return `<h3 style="font-size:20px;margin:22px 0 10px">${P.n}</h3><div class="dl">${P.words.map(([w,ipa,p,vi,ex])=>`<div class="di"><div class="main"><b>${w}</b> <span class="ipa">${ipa}</span> <span class="tag">${p}</span><p style="color:var(--fg)">${vi}</p><p>${ex}</p></div><button class="icon-btn" data-say="${w}" aria-label="Nghe ${w}">${icon('volume')}</button></div>`).join('')}</div>`})():''}`};
  W.addEventListener('click',e=>{let x;if(x=e.target.closest('[data-tg]')){const id=x.dataset.tg;S.packs[id]=!S.packs[id];if(!S.packs[id])delete S.packs[id];syncPacks();save();renderHome();sfx(S.packs[id]?'xp':'flip');toast(S.packs[id]?'Đã bật bộ từ':'Đã tắt bộ từ',PACKS.find(p=>p.id===id).n);paint();return}
    if(x=e.target.closest('[data-see]')){openP=openP===x.dataset.see?null:x.dataset.see;paint();return}if(x=e.target.closest('[data-say]'))speak(x.dataset.say)});
  paint();
}};
VIEWS.grammarlib={title:'Thư viện ngữ pháp',sub:'5 chủ điểm quan trọng, mỗi bài có giải thích và 5 câu luyện',ic:'pen',render(b){
  function list(){b.innerHTML=`<p class="muted" style="margin-bottom:14px">Chọn một chủ điểm. Điểm cao nhất của bạn được lưu lại để theo dõi.</p><div class="lessons">${GLIB.map((L,k)=>`<button class="lesson-card" data-l="${k}"><span class="num">BÀI ${k+1} · ${L.lv}</span><b>${L.t}</b><span class="small muted">${S.gram[L.id]!=null?`Điểm cao nhất ${S.gram[L.id]}/5`:'Chưa học'}</span></button>`).join('')}<button class="lesson-card" data-open="grammar"><span class="num">BÀI ĐẶC BIỆT · B1</span><b>Quá khứ đơn và quá khứ tiếp diễn</b><span class="small muted">Bài gốc với sơ đồ thời gian</span></button></div>`;
    $('.lessons',b).onclick=e=>{const x=e.target.closest('[data-l]');if(x)lesson(+x.dataset.l)}}
  function lesson(k){const L=GLIB[k];b.innerHTML=`<button class="btn sm" id="glBack">${icon('back')}Tất cả bài</button><div class="card gl-body" style="margin-top:14px"><div class="eyebrow">Bài ${k+1} · ${L.lv}</div><h3 style="font-size:24px;margin:6px 0 10px">${L.t}</h3>${L.body}</div><h3 style="margin:22px 0 12px;font-size:20px">Luyện tập</h3><div id="glQ"></div><div id="glR"></div>`;
    $('#glBack',b).onclick=list;$('#stBody').scrollTop=0;
    mcq($('#glQ',b),shuffle(L.qs).map(q=>{const o=shuffle(q.o.map((t,i)=>({t,ok:i===q.a})));return{q:q.q,o:o.map(x=>x.t),a:o.findIndex(x=>x.ok),ex:q.ex}}),s=>{const best=Math.max(S.gram[L.id]||0,s),fresh=S.gram[L.id]==null;S.gram[L.id]=best;save();markDone('grammarlib');
      $('#glR',b).innerHTML=`<div class="result"><h3>${s>=4?'Xuất sắc!':'Cố lên!'}</h3><p class="score">${s}/5 câu đúng</p><div class="row center"><button class="btn primary" id="glAgain">${icon('refresh')}Làm lại</button>${k<GLIB.length-1?`<button class="btn" id="glNext">Bài tiếp theo</button>`:''}</div></div>`;
      $('#glAgain',b).onclick=()=>lesson(k);const n=$('#glNext',b);if(n)n.onclick=()=>lesson(k+1);addXP(s*4+(fresh?6:0),'Ngữ pháp: '+L.t);$('#glR',b).scrollIntoView({behavior:'smooth',block:'center'})})}
  list();
}};
VIEWS.quests={title:'Nhiệm vụ tuần',sub:'Hoàn thành nhiệm vụ, leo hạng giải đấu tuần',ic:'flag',render(b){
  b.innerHTML='<div id="qsW"></div>';const W=$('#qsW',b);
  const paint=()=>{ensureWeek();const w=S.week,[min,name,col]=tierOf(w.xp),nx=TIERS.find(t=>t[0]>w.xp),end=new Date(weekId());end.setDate(end.getDate()+7);const left=end-Date.now(),dl=Math.floor(left/864e5),hl=Math.floor(left%864e5/36e5);
    W.innerHTML=`<div class="tier-card" style="--tc:${col}"><div class="tier-medal">${icon(w.xp>=1000?'crown':'trophy')}</div><div style="flex:1;min-width:0"><div class="eyebrow">Giải đấu tuần · còn ${dl} ngày ${hl} giờ</div><h3 style="font-size:26px;margin:4px 0">Hạng ${name}</h3>
      <p class="small muted">${w.xp} XP tuần này${nx?` · cần thêm ${nx[0]-w.xp} XP để lên hạng ${nx[1]}`:' · bạn đã ở hạng cao nhất!'}</p>${nx?`<div class="progress" style="margin-top:8px"><i style="width:${(w.xp-min)/(nx[0]-min)*100}%"></i></div>`:''}</div></div>
     <div class="quests">${QUESTS.map(q=>{const v=Math.min(q.goal,q.val(w)),done=v>=q.goal,cl=w.claimed[q.id];return `<div class="quest ${done?'done':''}"><div class="seal">${icon(q.ic)}</div><div><b>${q.t}</b><div class="progress" style="margin:6px 0 4px"><i style="width:${v/q.goal*100}%"></i></div><small class="tnum">${v}/${q.goal}</small></div>
       ${cl?'<span class="tag ok">Đã nhận</span>':done?`<button class="btn sm primary" data-claim="${q.id}">${icon('candy')}Nhận 40 kẹo</button>`:'<span class="tag">+40 kẹo</span>'}</div>`}).join('')}</div>
     <p class="small muted" style="margin-top:14px">Nhiệm vụ và XP tuần đặt lại vào thứ Hai hằng tuần. Hạng: Đồng · Bạc 100 · Vàng 300 · Bạch kim 600 · Kim cương 1000 XP.</p>`};
  W.addEventListener('click',e=>{const x=e.target.closest('[data-claim]');if(!x)return;const id=x.dataset.claim;if(S.week.claimed[id])return;S.week.claimed[id]=1;S.candy+=40;S.candyTotal+=40;S.questsDone=(S.questsDone||0)+1;save();candyBurst();sfx('xp');toast('Đã nhận 40 kẹo','nhiệm vụ hoàn thành');checkAch();renderHome();paint()});
  paint();
}};
VIEWS.avatar={title:'Tạo nhân vật',sub:'Tùy chỉnh hồn ma đại diện cho bạn',ic:'brush',render(b){
  let c={...S.avatar};const lv=isAdmin()?99:level();b.innerHTML='<div id="avW"></div>';const W=$('#avW',b);
  const grp=(key,arr)=>`<div class="opt-grp">${arr.map(([id,n,req])=>`<button data-k="${key}" data-v="${id}" class="${c[key]===id?'on':''}" ${lv<req?'disabled':''}>${lv<req?icon('lock'):''}${n}${lv<req?` · cấp ${req}`:''}</button>`).join('')}</div>`;
  const paint=()=>{W.innerHTML=`<div class="avb"><div class="prev">${avatarSVG(c,170)}<p style="margin-top:10px;font-weight:700">${esc(S.name)}</p><p class="small muted">Cấp ${lv}</p></div><div>
    <div class="eyebrow">Màu</div><div class="opt-grp">${AV_COL.map((col,k)=>`<button class="sw-btn ${c.col===k?'on':''}" data-k="col" data-v="${k}" style="background:${col}" aria-label="Màu ${k+1}"></button>`).join('')}</div>
    <div class="eyebrow">Mũ</div>${grp('hat',AV_HAT)}<div class="eyebrow">Đôi mắt</div>${grp('eye',AV_EYE)}<div class="eyebrow">Phụ kiện</div>${grp('acc',AV_ACC)}
    <div class="row"><button class="btn primary" id="avSave">${icon('check')}Lưu nhân vật</button><button class="btn" id="avRnd">${icon('dice')}Ngẫu nhiên</button></div><p class="small muted" style="margin-top:10px">Lên cấp để mở khóa thêm vương miện, sừng quỷ, mắt sao và đũa phép.</p></div></div>`};
  W.addEventListener('click',e=>{const x=e.target.closest('[data-k]');if(x&&!x.disabled){c[x.dataset.k]=x.dataset.k==='col'?+x.dataset.v:x.dataset.v;sfx('flip');paint();return}
    if(e.target.closest('#avRnd')){const ok=a=>a.filter(z=>lv>=z[2]);c={col:Math.random()*AV_COL.length|0,hat:pick(ok(AV_HAT),1)[0][0],eye:pick(ok(AV_EYE),1)[0][0],acc:pick(ok(AV_ACC),1)[0][0]};paint();return}
    if(e.target.closest('#avSave')){S.avatar={...c};save();renderHome();toast('Đã lưu nhân vật','');sfx('xp')}});
  paint();
}};
VIEWS.pet={title:'Ma cưng',sub:'Nuôi một hồn ma nhỏ lớn lên cùng việc học của bạn',ic:'heart',render(b){
  b.innerHTML='<div id="ptW"></div>';const W=$('#ptW',b);let quiz=null;
  const paint=()=>{petTick();const p=S.pet,lv=petLv(),cur=40*(lv-1)**2,nx=40*lv**2,m=petMood();
    W.innerHTML=`<div class="pet-stage"><div class="pet-big">${petSVG(190,m,lv)}<p class="pet-bub" style="margin:12px 0 0;max-width:260px;text-align:center">${esc(petSay())}</p></div><div class="stack">
      <form id="ptN" class="row"><input class="field" id="ptNv" maxlength="16" style="flex:1;min-width:140px;font-family:var(--display);font-weight:800;font-size:20px" aria-label="Tên ma cưng"><button class="btn sm" type="submit">Đổi tên</button></form>
      <div><div class="row" style="justify-content:space-between"><b>Cấp ${lv}</b><span class="small muted tnum">${p.xp-cur}/${nx-cur} XP</span></div><div class="progress" style="margin-top:6px"><i style="width:${(p.xp-cur)/(nx-cur)*100}%"></i></div><p class="small muted" style="margin-top:4px">Ma cưng nhận XP mỗi khi bạn học. Cấp 3 mọc mầm, cấp 6 đội vương miện.</p></div>
      <div class="stat-row"><span>No bụng</span><div class="progress"><i style="width:${p.food}%"></i></div><span class="tnum small">${Math.round(p.food)}%</span></div>
      <div class="stat-row joy"><span>Vui vẻ</span><div class="progress"><i style="width:${p.joy}%"></i></div><span class="tnum small">${Math.round(p.joy)}%</span></div>
      <div class="row"><button class="btn primary" id="ptFeed" ${S.candy<5&&!isAdmin()?'disabled':''}>${icon('candy')}Cho ăn (5 kẹo)</button><button class="btn" id="ptPlay">${icon('sparkle')}Chơi đố từ</button><span class="small muted">Bạn có ${S.candy} kẹo</span></div>
      <div id="ptQ"></div></div></div>`;
    $('#ptNv',b).value=p.name};
  const showQ=()=>{const w=pick(WORDS,1)[0],o=shuffle([w,...pick(WORDS.filter(x=>x!==w),2)]);quiz={w,o};$('#ptQ',b).innerHTML=`<div class="card"><p><b>${esc(S.pet.name)}</b> hỏi: "${esc(w.w)}" nghĩa là gì?</p><div class="opts">${o.map((x,k)=>`<button class="opt" data-q="${k}">${esc(x.vi)}</button>`).join('')}</div></div>`;speak(w.w)};
  W.addEventListener('click',e=>{let x;
    if(e.target.closest('#ptFeed')){if(S.candy<5&&!isAdmin())return;if(!isAdmin())S.candy-=5;S.pet.food=Math.min(100,S.pet.food+30);S.pet.joy=Math.min(100,S.pet.joy+5);save();sfx('pop');toast(`${S.pet.name} ăn ngon lành!`,'-5 kẹo');petLine.t=0;renderHome();paint();return}
    if(e.target.closest('#ptPlay')){showQ();return}
    if((x=e.target.closest('[data-q]'))&&quiz){const ok=quiz.o[+x.dataset.q]===quiz.w;$$('[data-q]',b).forEach((y,k)=>{y.disabled=true;if(quiz.o[k]===quiz.w)y.classList.add('right')});if(!ok)x.classList.add('wrong');
      S.pet.joy=Math.min(100,S.pet.joy+(ok?18:5));if(ok)S.pet.xp+=5;save();sfx(ok?'ok':'bad');quiz=null;petLine.t=0;setTimeout(()=>{if($('#ptW',b)){paint();renderHome()}},1100)}});
  W.addEventListener('submit',e=>{e.preventDefault();const v=clean($('#ptNv',b).value).slice(0,16);if(v){S.pet.name=v;save();toast('Ma cưng có tên mới',v);paint()}});
  paint();
}};

/* ---------- Boss battle ---------- */
VIEWS.boss={title:'Đấu Boss',sub:'Chúa tể Bóng đêm · dùng từ vựng làm phép thuật',ic:'sword',render(b){
  let bh=100,ph=100,phase=1,combo=0,q=null,t0=0,lim=12,run=false,dead=false,lock=true,shield=false,uses={shield:1,half:2,heal:1},fx=[],fl=[],shake=0,hit=0,dealt=0,raf=0,last=0,tt=0,W=1,H=1,dpr=1;
  const emb=[...Array(40)].map(()=>({x:Math.random(),y:Math.random(),v:.02+Math.random()*.05,r:Math.random()*2+.5}));
  b.innerHTML=`<div class="bossbar"><div><div class="row" style="justify-content:space-between"><b class="spook" style="font-size:21px;color:#f3b8b1;letter-spacing:.03em">${tplC().boss}</b><span class="small tnum" id="bsBH">100/100</span></div><div class="hpbar boss"><i id="bsBHb"></i></div></div>
    <div><div class="row" style="justify-content:space-between"><b>${esc(S.name)}${shield?'':''}</b><span class="small tnum" id="bsPH">100/100</span></div><div class="hpbar me"><i id="bsPHb"></i></div></div></div>
   <div class="barena" id="bsA"><canvas id="bsC"></canvas><div class="bphase" id="bsPh"></div>
    <div class="amsg" id="bsM"><h3 class="spook">${tplC().boss}</h3><p class="muted" style="max-width:48ch">Trả lời đúng để tung phép. Trả lời nhanh sẽ gây chí mạng, đúng liên tiếp tăng sát thương. Sai hoặc hết giờ, hắn sẽ tấn công. Hắn mạnh dần qua 3 giai đoạn.</p><button class="btn primary" id="bsGo">${icon('sword')}Vào trận</button></div></div>
   <div class="bq" id="bsQ" hidden><div class="progress"><i id="bsT"></i></div><div class="bq-p" id="bsP"></div><div id="bsO"></div>
    <div class="row center" style="margin-top:14px"><button class="btn sm" data-sk="shield">${icon('shield')}Khiên chắn <b id="sk_shield"></b></button><button class="btn sm" data-sk="half">${icon('bulb')}Loại 2 đáp án <b id="sk_half"></b></button><button class="btn sm" data-sk="heal">${icon('heart')}Hồi 25 máu <b id="sk_heal"></b></button><span class="small muted" id="bsCombo"></span></div></div>`;
  const C=$('#bsC',b),g=C.getContext('2d'),A=$('#bsA',b);
  const hud=()=>{$('#bsBH',b).textContent=`${Math.max(0,bh)}/100`;$('#bsBHb',b).style.width=Math.max(0,bh)+'%';$('#bsPH',b).textContent=`${Math.max(0,ph)}/100`;$('#bsPHb',b).style.width=Math.max(0,ph)+'%';
    ['shield','half','heal'].forEach(k=>{$('#sk_'+k,b).textContent=uses[k];$(`[data-sk="${k}"]`,b).disabled=!run||lock||!uses[k]||(k==='half'&&q&&q.ty==='spell')||(k==='shield'&&shield)});$('#bsCombo',b).textContent=(shield?'Khiên đang bật · ':'')+(combo>=2?`Chuỗi ${combo}`:'')};
  function size(){W=Math.max(1,A.clientWidth);H=Math.max(1,A.clientHeight);dpr=Math.min(2,devicePixelRatio||1);C.width=W*dpr;C.height=H*dpr}
  const bossPos=()=>({x:W/2+Math.sin(tt*.8)*W*.04,foot:H*1.08+Math.sin(tt*1.3)*6,h:H*1.05});
  function frame(ts){if(dead)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;tt+=dt;
    if(run&&!lock){const el=(performance.now()-t0)/1000;$('#bsT',b).style.width=Math.max(0,100-el/lim*100)+'%';if(el>lim)answer(false,true)}
    g.setTransform(dpr,0,0,dpr,0,0);if(shake>0){shake-=dt;g.translate((Math.random()-.5)*16,(Math.random()-.5)*16)}
    const bg=g.createLinearGradient(0,0,0,H);const BB=tplC().bossBg;bg.addColorStop(0,BB[phase-1]);bg.addColorStop(1,BB[3]);g.fillStyle=bg;g.fillRect(-20,-20,W+40,H+40);
    emb.forEach(e=>{e.y-=e.v*dt*(1+phase*.5);if(e.y<0){e.y=1;e.x=Math.random()}g.fillStyle=`rgba(${tplC().ember},${.25+Math.random()*.3})`;g.beginPath();g.arc(e.x*W,e.y*H,e.r,0,7);g.fill()});
    const P=bossPos(),au=g.createRadialGradient(P.x,H*.45,10,P.x,H*.45,H*.75);au.addColorStop(0,`rgba(${tplC().aura},${.12+phase*.1})`);au.addColorStop(1,`rgba(${tplC().aura},0)`);g.fillStyle=au;g.fillRect(0,0,W,H);
    if(bh>0){drawWraith(g,P.x,P.foot,P.h,tt,{tilt:.18+Math.sin(tt*.9)*.05,eye:1,reach:phase>=2?.5+Math.sin(tt*2)*.2:.15,mouth:phase/3});if(tplC().tint){g.save();g.globalCompositeOperation='multiply';const tg=g.createRadialGradient(P.x,H*.6,0,P.x,H*.6,P.h*.4);tg.addColorStop(0,tplC().tint);tg.addColorStop(.7,tplC().tint);tg.addColorStop(1,'#ffffff');g.fillStyle=tg;g.fillRect(P.x-P.h*.4,0,P.h*.8,H);g.restore()}
      const hx=P.x+Math.sin(.18)*P.h*.04,hy=P.foot-P.h*.865;g.save();g.translate(hx,hy-P.h*.06);g.fillStyle='#b8933f';g.beginPath();g.moveTo(-P.h*.04,0);g.lineTo(-P.h*.045,-P.h*.05);g.lineTo(-P.h*.02,-P.h*.025);g.lineTo(0,-P.h*.06);g.lineTo(P.h*.02,-P.h*.025);g.lineTo(P.h*.045,-P.h*.05);g.lineTo(P.h*.04,0);g.closePath();g.fill();g.restore();
      const[ex,ey]=wraithEye(P.x,P.foot,P.h,tt,.18+Math.sin(tt*.9)*.05);const eg=g.createRadialGradient(ex,ey,0,ex,ey,P.h*.05);eg.addColorStop(0,'rgba(255,40,30,.9)');eg.addColorStop(1,'rgba(255,40,30,0)');g.fillStyle=eg;g.fillRect(ex-P.h*.05,ey-P.h*.05,P.h*.1,P.h*.1);
      if(hit>0){hit-=dt;g.fillStyle=`rgba(255,255,255,${hit*3})`;g.fillRect(0,0,W,H)}}
    fx=fx.filter(f=>{f.t+=dt;const k=Math.min(1,f.t/f.dur),x=lerp(f.x0,f.x1,k),y=lerp(f.y0,f.y1,k)-Math.sin(k*Math.PI)*f.arc;
      for(let i=0;i<6;i++){const kk=Math.max(0,k-i*.03);g.fillStyle=f.col.replace('A',(.8-i*.12).toFixed(2));g.beginPath();g.arc(lerp(f.x0,f.x1,kk),lerp(f.y0,f.y1,kk)-Math.sin(kk*Math.PI)*f.arc,f.r*(1-i*.12),0,7);g.fill()}
      if(k>=1){f.done&&f.done();return false}return true});
    fl=fl.filter(f=>{f.life-=dt;g.save();g.globalAlpha=Math.max(0,Math.min(1,f.life*2));g.font=`800 ${f.big?34:24}px "Bricolage Grotesque",sans-serif`;g.textAlign='center';g.fillStyle=f.col;g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=4;const y=f.y-(1.2-f.life)*40;g.strokeText(f.txt,f.x,y);g.fillText(f.txt,f.x,y);g.restore();return f.life>0});
    if(ph<35&&run){const v=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.7);v.addColorStop(0,'rgba(150,0,0,0)');v.addColorStop(1,`rgba(170,0,0,${.3+.15*Math.sin(tt*6)})`);g.fillStyle=v;g.fillRect(0,0,W,H)}
    grain(g,W,H,.18);raf=requestAnimationFrame(frame)}
  function newQ(){if(dead||!run)return;const pool=WORDS.filter(w=>/^[a-z]+$/.test(w.w)),w=pick(pool,1)[0];let types=['mean','rev'];if(canSpeak())types.push('listen');if(phase>=2)types.push('spell','spell');const ty=pick(types,1)[0];
    q={w,ty,opts:shuffle([w,...pick(pool.filter(x=>x!==w),3)])};lim=phase===1?12:phase===2?10:8;
    const P=$('#bsP',b),O=$('#bsO',b);
    if(ty==='spell'){P.innerHTML=`Viết từ tiếng Anh nghĩa là <b>${esc(w.vi)}</b>`;O.innerHTML=`<div class="row center"><input class="field" id="bsIn" autocomplete="off" autocapitalize="off" spellcheck="false" style="max-width:280px" placeholder="${w.w[0]}${' _'.repeat(w.w.length-1)}" aria-label="Viết từ"><button class="btn primary" id="bsGo2">${icon('zap')}Tung phép</button></div>`;
      const i=$('#bsIn',b);setTimeout(()=>i.focus(),30);i.onkeydown=e=>{if(e.key==='Enter')answer(norm(i.value)===w.w)};$('#bsGo2',b).onclick=()=>answer(norm(i.value)===w.w)}
    else{P.innerHTML=ty==='mean'?`<b>${esc(w.w)}</b> nghĩa là gì?`:ty==='rev'?`Từ nào nghĩa là <b>${esc(w.vi)}</b>?`:`Nghe và chọn từ đúng <button class="icon-btn" id="bsSay" style="display:inline-grid;vertical-align:middle;width:32px;height:32px" aria-label="Nghe lại">${icon('volume')}</button>`;
      O.innerHTML=`<div class="opts">${q.opts.map((o,k)=>`<button class="opt" data-k="${k}">${esc(ty==='mean'?o.vi:o.w)}</button>`).join('')}</div>`;if(ty==='listen'){speak(w.w);$('#bsSay',b).onclick=()=>speak(w.w)}}
    t0=performance.now();lock=false;hud()}
  $('#bsO',b).addEventListener('click',e=>{const x=e.target.closest('.opt');if(!x||lock)return;const ok=q.opts[+x.dataset.k]===q.w;x.classList.add(ok?'right':'wrong');answer(ok)});
  function answer(ok,timeout){if(lock||!run)return;lock=true;const used=(performance.now()-t0)/1000;$$('#bsO .opt',b).forEach((y,k)=>{y.disabled=true;if(q.opts[k]===q.w)y.classList.add('right')});hud();
    if(ok){combo++;let dmg=13+Math.random()*6+Math.min(8,(combo-1)*2);const crit=used<lim*.35;if(crit)dmg*=1.6;dmg=Math.round(dmg);dealt+=dmg;sfx('ok');
      const P=bossPos();fx.push({x0:W/2,y0:H+10,x1:P.x,y1:H*.32,t:0,dur:.38,arc:40,r:11,col:'rgba(223,236,160,A)',done:()=>{bh-=dmg;hit=.12;HX.thump(.2);fl.push({x:P.x+(Math.random()-.5)*60,y:H*.3,txt:(crit?'Chí mạng! −':'−')+dmg,col:crit?'#f6cf45':'#dfeca0',life:1.2,big:crit});hud();
        if(bh<=0){win();return}if(phase===1&&bh<=60)phaseUp(2);else if(phase===2&&bh<=25)phaseUp(3);setTimeout(newQ,phase>1&&bh>0?900:650)}})}
    else{combo=0;$('#bsP',b).innerHTML=`${timeout?'Hết giờ! ':''}Đáp án: <b>${esc(q.w.w)}</b> · ${esc(q.w.vi)}`;sfx('bad');
      const P=bossPos(),dmg=Math.round(12+Math.random()*6+phase*3);fx.push({x0:P.x,y0:H*.35,x1:W/2,y1:H+20,t:0,dur:.45,arc:-30,r:14,col:'rgba(180,20,40,A)',done:()=>{
        if(shield){shield=false;fl.push({x:W/2,y:H*.75,txt:'Khiên chặn!',col:'#a9c7ff',life:1.2});HX.click()}else{ph-=dmg;shake=.35;HX.growl();fl.push({x:W/2,y:H*.75,txt:'−'+dmg,col:'#ff8a7a',life:1.2,big:true})}
        hud();if(ph<=0){lose();return}setTimeout(newQ,1300)}})}}
  function phaseUp(n){phase=n;const el=$('#bsPh',b);el.textContent=n===2?'Giai đoạn 2 · Cơn thịnh nộ':'Giai đoạn cuối · Bóng tối tuyệt đối';el.classList.add('on');HX.stinger();HX.growl();shake=.5;setTimeout(()=>el.classList.remove('on'),1800)}
  function end(won){run=false;lock=true;$('#bsQ',b).hidden=true;setTimeout(()=>{if(dead)return;
    if(won){S.flags.bossWin=1;ensureWeek();S.week.boss++;save();result(b,'Boss đã bị tiêu diệt!',`Còn ${ph} máu · tổng sát thương ${dealt}`,'boss');addXP(60,'Đánh bại '+tplC().boss)}
    else{result(b,'Bạn đã gục ngã',`Gây ${dealt} sát thương · Boss còn ${Math.max(0,bh)} máu`,'boss');if(dealt)addXP(Math.round(dealt/5),'Đấu Boss')}gameDone('boss')},won?1400:900)}
  function win(){HX.screech();fl.push({x:W/2,y:H*.4,txt:'CHIẾN THẮNG',col:'#f6cf45',life:1.6,big:true});candyBurst();end(true)}
  function lose(){HX.growl();shake=.8;end(false)}
  $('#bsQ',b).addEventListener('click',e=>{const x=e.target.closest('[data-sk]');if(!x||x.disabled||lock)return;const k=x.dataset.sk;if(!uses[k])return;uses[k]--;
    if(k==='shield'){shield=true;sfx('xp')}else if(k==='heal'){ph=Math.min(100,ph+25);sfx('xp');fl.push({x:W/2,y:H*.75,txt:'+25',col:'#dfeca0',life:1.2})}
    else{let n=0;$$('#bsO .opt',b).forEach((y,i)=>{if(n<2&&q.opts[i]!==q.w&&!y.disabled){y.disabled=true;y.style.opacity=.25;n++}})}hud()});
  $('#bsGo',b).onclick=()=>{ensureAudio();$('#bsM',b).hidden=true;$('#bsQ',b).hidden=false;run=true;HX.growl();newQ()};
  const ro=new ResizeObserver(size);ro.observe(A);size();raf=requestAnimationFrame(frame);hud();
  return()=>{dead=true;run=false;cancelAnimationFrame(raf);ro.disconnect()};
}};

/* ---------- 3AM call ---------- */
VIEWS.call={title:'Cuộc gọi lúc 3 giờ sáng',sub:'Nghe kỹ người gọi lạ và điền từ còn thiếu',ic:'phone',render(b){
  const LINES=[['Hello? Can you hear me? I have been calling you all night.','calling'],['I am standing outside your house, next to the old tree.','outside'],['The lights in your bedroom are still on.','bedroom'],['Why did you lock the front door?','lock'],["Don't worry. I found another way in.",'another'],['Now I am walking slowly up the stairs.','stairs'],['Turn around. I am right behind you.','behind']];
  let i=0,sig=4,score=0,dead=false,ringIv=0,secIv=0,sec=0,stat=null,killJs=null,raf=0,declines=0,busy=false;
  b.innerHTML=`<div class="hud"><span class="stat">Câu<b id="clI">0/${LINES.length}</b></span><span class="stat">Đúng<b id="clS">0</b></span><label class="switch"><input type="checkbox" id="clJ">Hù bất ngờ</label></div><div class="phone" id="phW"></div><p class="small muted" style="text-align:center;margin-top:12px">Đeo tai nghe để nghe rõ người gọi. Mỗi lần nghe lại hoặc trả lời sai, sóng điện thoại yếu đi một vạch.</p>`;
  const PW=$('#phW',b),jc=$('#clJ',b);jc.checked=S.scare!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches;jc.onchange=()=>{S.scare=jc.checked;save()};
  const bars=()=>`<span class="ph-sig">${[4,7,10,13].map((h,k)=>`<i style="height:${h}px" class="${k<sig?'':'off'}"></i>`).join('')}</span>`;
  const top=()=>`<div class="ph-top"><span>03:00</span>${bars()}</div>`;
  function ring(){if(!HX.ok())return;const t0=AC.currentTime;[440,480].forEach(f=>{const o=AC.createOscillator(),g=HX.G();o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.05,t0+.03);g.gain.setValueAtTime(.05,t0+1);g.gain.linearRampToValueAtTime(0,t0+1.05);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+1.1)})}
  function ringing(msg){PW.innerHTML=top()+`<div class="ph-ring"><div class="ph-av">${icon('user')}</div><b>Không xác định</b><span>+84 333 000 333</span><small>${msg||'đang gọi đến...'}</small></div><div class="ph-acts"><button class="ph-btn no" id="phNo" aria-label="Từ chối">${icon('x')}</button><button class="ph-btn yes" id="phYes" aria-label="Nghe máy">${icon('phone')}</button></div>`;
    clearInterval(ringIv);ring();ringIv=setInterval(ring,2400)}
  function staticOn(){if(!HX.ok()||stat)return;const n=HX.src(true),f=HX.F('bandpass',2200,.6),g=HX.G(.025);n.connect(f).connect(g).connect(AC.destination);n.start();stat={n,g}}
  function staticOff(){if(stat){try{stat.n.stop()}catch(e){}stat=null}}
  function voiceLine(t){if(!canSpeak())return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';if(voice)u.voice=voice;u.rate=.78;u.pitch=.35;speechSynthesis.speak(u)}catch(e){}}
  function answerCall(){clearInterval(ringIv);sec=0;staticOn();
    PW.innerHTML=top()+`<div class="ph-call"><div class="who"><b>Không xác định</b><span id="phT">00:00</span></div><canvas class="ph-wave" id="phWv"></canvas><div class="ph-line" id="phL"></div>
      <div class="row"><input class="field" id="phIn" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:0" aria-label="Từ còn thiếu"><button class="btn primary" id="phOk">Trả lời</button></div>
      <div class="row" style="justify-content:space-between"><button class="btn sm" id="phRe">${icon('volume')}Nghe lại (−1 vạch)</button><span class="small" id="phMsg" style="color:#9a9ca3"></span></div></div>`;
    secIv=setInterval(()=>{sec++;const t=$('#phT',b);if(t)t.textContent=`${pad(sec/60|0)}:${pad(sec%60)}`},1000);wave();line()}
  function wave(){const c=$('#phWv',b);if(!c)return;const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.scale(d,d);
    const st=()=>{if(dead||!$('#phWv',b))return;g.clearRect(0,0,w,h);let on=false;try{on=speechSynthesis.speaking}catch(e){}for(let k=0;k<40;k++){const v=on?(.2+Math.random()*.8):(.05+Math.random()*.08),bh=v*h;g.fillStyle=on?'#ee6d66':'#3a3a40';g.fillRect(k*(w/40)+1,(h-bh)/2,w/40-2,bh)}raf=requestAnimationFrame(st)};st()}
  function line(){const[t,wd]=LINES[i];$('#clI',b).textContent=`${i+1}/${LINES.length}`;const el=$('#phL',b);el.innerHTML=esc(t).replace(new RegExp('\\b'+wd+'\\b','i'),'<span class="blank"></span>');
    const inp=$('#phIn',b);inp.value='';inp.placeholder=`${wd[0]}${' _'.repeat(wd.length-1)}  (${wd.length} chữ)`;$('#phMsg',b).textContent='';busy=false;setTimeout(()=>{voiceLine(t);inp.focus()},400)}
  function hurt(){sig--;if(HX.ok())HX.burst(AC.currentTime,.4,'highpass',3000,.5,.3);PW.classList.remove('glitch');void PW.offsetWidth;PW.classList.add('glitch');const tb=$('.ph-sig',b);if(tb)tb.outerHTML=bars()}
  function submit(){if(busy)return;const[t,wd]=LINES[i],v=norm($('#phIn',b).value);if(!v)return;busy=true;const el=$('#phL',b),ok=v===wd.toLowerCase();
    el.innerHTML=esc(t).replace(new RegExp('\\b('+wd+')\\b','i'),`<b style="color:${ok?'var(--lime)':'#ee6d66'}">$1</b>`);
    if(ok){score++;$('#clS',b).textContent=score;sfx('ok')}else{sfx('bad');hurt();$('#phMsg',b).textContent='Sai rồi... sóng yếu đi.'}
    if(sig<=0){setTimeout(()=>lost(),900);return}
    i++;setTimeout(()=>{if(dead)return;if(i>=LINES.length)finale();else line()},1500)}
  function lost(){staticOff();try{speechSynthesis.cancel()}catch(e){}HX.breath(true);PW.classList.add('glitch');PW.innerHTML=top()+`<div class="ph-end"><b class="spook" style="font-size:34px;color:#ee6d66">Mất sóng</b><p style="color:#9a9ca3">...nhưng tiếng thở vẫn còn.</p></div>`;
    setTimeout(()=>{HX.breath(false);const end=()=>{if(dead)return;result(b,'Cuộc gọi bị cắt',`Bạn nghe đúng ${score}/${LINES.length} câu`,'call');if(score)addXP(score*6,'Cuộc gọi 3 giờ sáng');gameDone('call')};if(jc.checked)killJs=jumpscare(()=>{killJs=null;end()});else end()},1600)}
  function finale(){clearInterval(secIv);staticOff();HX.breath(true);PW.innerHTML=top()+`<div class="ph-end"><p style="color:#9a9ca3">Đường dây im lặng...</p><b class="spook" style="font-size:30px;color:#e9eaec">Cuộc gọi đã kết thúc</b></div>`;
    whisperTTS('look behind you');setTimeout(()=>{HX.breath(false);const end=()=>{if(dead)return;S.flags.callWin=1;result(b,'Bạn đã sống sót!',`Nghe đúng ${score}/${LINES.length} câu · còn ${sig} vạch sóng`,'call');addXP(20+score*6,'Sống sót qua cuộc gọi 3 giờ sáng');gameDone('call')};
      if(jc.checked)killJs=jumpscare(()=>{killJs=null;end()});else end()},2600)}
  PW.addEventListener('click',e=>{if(e.target.closest('#phYes')){answerCall();return}
    if(e.target.closest('#phNo')){clearInterval(ringIv);declines++;PW.innerHTML=top()+`<div class="ph-end"><p style="color:#9a9ca3">Cuộc gọi nhỡ</p></div>`;setTimeout(()=>{if(dead)return;if(declines>=2){ringing('máy tự bắt máy...');clearInterval(ringIv);setTimeout(()=>{if(!dead)answerCall()},1600)}else ringing('nó gọi lại...')},1400);return}
    if(e.target.closest('#phOk')){submit();return}
    if(e.target.closest('#phRe')){if(busy||sig<=1){$('#phMsg',b).textContent=sig<=1?'Sóng quá yếu để nghe lại.':'';return}hurt();voiceLine(LINES[i][0])}});
  PW.addEventListener('keydown',e=>{if(e.target.id==='phIn'&&e.key==='Enter')submit()});
  ringing();
  return()=>{dead=true;clearInterval(ringIv);clearInterval(secIv);cancelAnimationFrame(raf);staticOff();HX.breath(false);try{speechSynthesis.cancel()}catch(e){}killJs&&killJs()};
}};

/* ---------- AI: weak-word story ---------- */
VIEWS.weakstory={title:'Truyện từ từ yếu',sub:'Boo AI viết truyện ma ngắn chứa những từ bạn hay quên',ic:'wand',render(b){
  const okw=w=>/^[a-z]+$/.test(w.w);
  const weak=()=>{let ws=WORDS.filter(w=>okw(w)&&((S.cards[w.w]&&!S.cards[w.w].known)||(S.srs[w.w]&&S.srs[w.w].b<=1)));if(ws.length<6)ws=ws.concat(shuffle(WORDS.filter(w=>okw(w)&&!ws.includes(w))).slice(0,6-ws.length));return shuffle(ws).slice(0,6)};
  let words=weak(),ctl=null;
  b.innerHTML=`<div id="wsW" class="stack"><div class="card"><div class="eyebrow">Từ sẽ có trong truyện</div><div class="useful" id="wsC" style="margin-top:8px"></div>
    <div class="row" style="margin-top:12px"><button class="btn sm" id="wsShuf">${icon('shuffle')}Đổi từ khác</button><select class="field" id="wsL" style="width:auto" aria-label="Trình độ"><option>A2</option><option ${S.level==='B1'||!S.level?'selected':''}>B1</option><option ${S.level==='B2'||S.level==='C1'?'selected':''}>B2</option></select><button class="btn primary" id="wsGo" disabled>${icon('wand')}Viết truyện</button><button class="btn" id="wsStop" hidden>${icon('stop')}Dừng</button></div>
    <p class="small muted" style="margin-top:8px">Boo chọn những từ bạn bấm "chưa nhớ" hoặc đang ở hộp nhớ thấp. Đọc truyện là cách nhớ từ trong ngữ cảnh.</p></div><div id="wsOut"></div></div>`;
  const chips=()=>{$('#wsC',b).innerHTML=words.map(w=>`<span class="tag" style="font-size:13px">${esc(w.w)} · ${esc(w.vi)}</span>`).join('')};chips();
  $('#wsShuf',b).onclick=()=>{words=shuffle(WORDS.filter(okw)).slice(0,6);chips()};
  $('#wsStop',b).onclick=()=>ctl&&ctl.abort();
  $('#wsW',b).addEventListener('click',e=>{const v=e.target.closest('.vw');if(v){showGloss(v,v.dataset.g);speak(v.dataset.say)}});
  $('#wsGo',b).onclick=async()=>{const O=$('#wsOut',b),lvl=$('#wsL',b).value;$('#wsGo',b).disabled=true;$('#wsStop',b).hidden=false;O.innerHTML=`<div class="card">${THINK} <span class="muted">Boo đang viết truyện...</span></div>`;ctl=new AbortController();
    try{const r=await SAMPLE.json(`Write a short, spooky but not gory story (120-170 words) for a Vietnamese learner of English at CEFR level ${lvl}.
It must use ALL of these words naturally, each at least once: ${words.map(w=>w.w).join(', ')}.
Wrap each of these target words in double asterisks every time it appears, like **word**.
Reply with only JSON: {"title": string, "story": string, "summary_vi": string, "questions": [{"q": string, "options": [string, string, string, string], "answer": number, "why_vi": string}]}
- "summary_vi": a two-sentence summary in Vietnamese.
- "questions": exactly 3 English comprehension questions; "answer" is the 0-based index of the correct option; "why_vi" explains in Vietnamese.`,{signal:ctl.signal,cache:false,modelTier:'quick'});
      const story=String(r&&r.story||'');if(!story)throw{code:'empty_completion'};
      const html=esc(story).replace(/\n+/g,'</p><p>').replace(/\*\*([^*]+)\*\*/g,(m,a)=>{const w=WORDS.find(x=>x.w===a.toLowerCase().replace(/[^a-z]/g,''))||WORDS.find(x=>a.toLowerCase().startsWith(x.w));return `<button class="vw" data-say="${a}" data-g="${esc(w?`<b>${w.w}</b> ${w.ipa}<br>${w.vi}`:a)}">${a}</button>`});
      const qs=(Array.isArray(r.questions)?r.questions:[]).filter(x=>x&&Array.isArray(x.options)&&x.options.length>=2).slice(0,3).map(x=>({q:esc(x.q),o:x.options.slice(0,4).map(esc),a:Math.max(0,Math.min(3,Number(x.answer)||0)),ex:esc(x.why_vi||'')}));
      O.innerHTML=`<article class="passage card"><h3>${esc(r.title||'A Night to Remember')}</h3><p>${html}</p><div class="row" style="margin-top:12px"><button class="btn sm" id="wsSay">${icon('volume')}Nghe truyện</button><button class="btn sm" id="wsVi">Xem tóm tắt tiếng Việt</button></div><p class="vi-t muted small" id="wsSum" hidden style="margin-top:10px">${esc(r.summary_vi||'')}</p></article>${qs.length?'<h3 style="font-size:20px;margin:18px 0 10px">Câu hỏi đọc hiểu</h3><div id="wsQ"></div>':''}`;
      $('#wsSay',b).onclick=()=>speak(story.replace(/\*\*/g,''),.92);$('#wsVi',b).onclick=()=>{$('#wsSum',b).hidden=!$('#wsSum',b).hidden};
      if(qs.length)mcq($('#wsQ',b),qs,s=>{addXP(10+s*4,'Truyện từ từ yếu');markDone('weakstory')});
    }catch(e){O.innerHTML=e&&e.code==='cancelled'?'':aiOff(e&&e.code)?AI_OFF:`<div class="card note-bad">${esc(aiMsg(e))}</div>`}
    finally{$('#wsGo',b).disabled=!SAMPLE;$('#wsStop',b).hidden=true}};
  AIP.then(s=>{if(!$('#wsGo',b))return;if(s)$('#wsGo',b).disabled=false;else $('#wsOut',b).innerHTML=AI_OFF});
  return()=>{if(ctl)ctl.abort();hideGloss()};
}};

/* ---------- ranks with avatars + weekly ---------- */
VIEWS.ranks.render=function(b){let tab='week';b.innerHTML='<div class="tabs" id="rkT"><button data-t="week">Tuần này</button><button data-t="all">Mọi lúc</button></div><div id="rkB"></div>';
  const paint=()=>{$$('#rkT button',b).forEach(x=>x.classList.toggle('on',x.dataset.t===tab));const wid=weekId();
    const rows=ACC.users.filter(a=>!a.locked).map(a=>{const st=userState(a.u),wx=st.week&&st.week.id===wid?st.week.xp:0;return{n:a.name,u:a.u,x:tab==='week'?wx:(st.xp||0),wx,av:st.avatar,me:CUR&&a.u===CUR.u}}).sort((a,c)=>c.x-a.x);
    $('#rkB',b).innerHTML=`<p class="small muted" style="margin-bottom:12px">${tab==='week'?'Xếp hạng theo XP kiếm được từ thứ Hai tuần này. Hạng giải đấu dựa trên XP tuần.':'Xếp hạng theo tổng XP từ trước tới nay.'}</p><div class="rank">${rows.map((r,k)=>{const t=tierOf(r.wx);return `<div class="rk ${k<3?'top':''} ${r.me?'me':''}"><span class="n">${k+1}</span><span><span class="ava">${avatarSVG(r.av,30)}</span>${esc(r.n)}${r.me?' (bạn)':''} <span class="tierb" style="--tc:${t[2]};margin-left:6px">${t[1]}</span></span><b>${r.x} XP</b></div>`}).join('')}</div>
     ${rows.length<2?'<div class="card" style="margin-top:14px"><b>Chưa có đối thủ</b><p class="small muted" style="margin-top:4px">Rủ bạn bè đăng ký tài khoản để cùng thi đua XP mỗi tuần.</p></div>':''}`};
  $('#rkT',b).onclick=e=>{const x=e.target.closest('[data-t]');if(x){tab=x.dataset.t;paint()}};paint()};
const _acR=VIEWS.account.render;VIEWS.account.render=function(b){_acR(b);const av=$('.prof .av',b);if(av){av.outerHTML=`<button class="ava-btn" data-open="avatar" aria-label="Đổi nhân vật" style="border:0;background:var(--ink-2);border-radius:50%;width:76px;height:76px;display:grid;place-items:center;overflow:hidden;flex:none">${avatarSVG(S.avatar,62)}</button>`}};

/* ---------- achievements ---------- */
ACH.push(['boss','Diệt Boss','Đánh bại Chúa tể Bóng đêm',()=>S.flags.bossWin,'sword'],['call','Nghe máy lúc 3 giờ','Sống sót qua cuộc gọi 3 giờ sáng',()=>S.flags.callWin,'phone'],['pet','Người nuôi ma','Ma cưng đạt cấp 5',()=>petLv()>=5,'heart'],['place','Biết mình biết ta','Hoàn thành bài kiểm tra trình độ',()=>!!S.level,'target'],['quest','Thợ săn nhiệm vụ','Nhận thưởng 5 nhiệm vụ tuần',()=>(S.questsDone||0)>=5,'flag'],['pack','Nhà thám hiểm','Bật 3 bộ từ chủ đề',()=>Object.keys(S.packs||{}).length>=3,'layers']);

/* ---------- home rebuild ---------- */
GAMES.forEach(g=>g.nw=0);
GAMES.splice(3,0,{v:'call',ic:'phone',t:'3 AM Call',vn:'Cuộc gọi lúc 3 giờ sáng',d:'Nghe người gọi lạ thì thầm và điền từ còn thiếu. Đừng để mất sóng.',nw:1,cls:'horror'});
GAMES.push({v:'boss',ic:'sword',t:'Boss Fight',vn:'Đấu Chúa tể Bóng đêm',d:'Trả lời đúng để tung phép. Ba giai đoạn, càng về sau càng khó.',nw:1});
BOOKS.splice(0,0,{v:'placement',ic:'target',t:'Kiểm tra trình độ',d:'15 câu từ A1 tới C1 để biết bạn đang ở đâu và nên học gì trước.',m:['15 câu','Gợi ý lộ trình']});
BOOKS.splice(3,0,{v:'packs',ic:'layers',t:'Từ vựng theo chủ đề',d:'6 bộ từ: giao tiếp, du lịch, công việc, công nghệ, IELTS và TOEIC.',m:['60 từ','A2 → B2']},{v:'grammarlib',ic:'pen',t:'Thư viện ngữ pháp',d:'5 chủ điểm: các thì, so sánh, câu điều kiện, câu bị động.',m:['5 bài','25 câu luyện']});
AICARDS.push({v:'weakstory',ic:'wand',t:'Truyện từ từ yếu',d:'Boo viết một truyện ma ngắn chứa đúng những từ bạn hay quên, kèm câu hỏi đọc hiểu.',m:['Cá nhân hóa','Kèm câu hỏi']});
TOOLS.push(['quests','flag','Nhiệm vụ tuần'],['pet','heart','Ma cưng'],['avatar','brush','Tạo nhân vật']);
function rebuildHome(){
  $('#books').innerHTML=BOOKS.map(x=>`<button class="book" data-open="${x.v}"><div class="seal">${icon(x.ic)}</div><h3>${x.t}</h3><p>${x.d}</p><div class="meta">${x.m.map((m,i)=>`<span class="tag ${i===1&&/XP/.test(m)?'xp':''}">${m}</span>`).join('')}<span class="tag ok" data-done="${x.v}" hidden>Đã học</span></div></button>`).join('');
  $('#games').innerHTML=GAMES.map(g=>`<button class="stone ${g.cls||''}" data-open="${g.v}"><div class="seal">${icon(g.ic)}</div><h3>${g.t}</h3><div class="vn">${g.vn}</div><p>${g.d}</p><div class="meta">${g.nw?`<span class="tag new">${g.cls?'Mới · kinh dị':'Mới'}</span>`:''}<span class="tag xp">XP theo điểm</span><span class="tag ok" data-done="${g.v}" hidden>Đã chơi</span></div></button>`).join('');
  $('#tools').innerHTML=TOOLS.map(([v,i,t])=>`<button class="tool" data-open="${v}">${icon(i)}${t}</button>`).join('');
  buildAI();
  const gp=$('#games').closest('.sec').querySelector('.sec-h p');if(gp)gp.textContent=`${GAMES.length} trò chơi, trong đó có 4 trò kinh dị và một trận đấu Boss. Từ trong sổ và các bộ chủ đề bạn bật cũng xuất hiện trong game.`;
  $('#chips').innerHTML=[['placement','target','Kiểm tra trình độ'],['srs','repeat','Ôn tập thông minh'],['tutor','chat','Nói chuyện với Boo AI'],['packs','layers','Từ vựng theo chủ đề'],['boss','sword','Đấu Boss'],['call','phone','Cuộc gọi 3 giờ sáng'],['haunted','house','Nhà ma']].map(([v,i,t])=>`<button class="chip" data-open="${v}">${icon(i)}${t}</button>`).join('');
  $('.dock').insertAdjacentHTML('beforeend',`<button class="w questw" data-open="quests" aria-label="Nhiệm vụ tuần"><div class="grow"><div class="row" style="justify-content:space-between"><span class="w-lab">Nhiệm vụ tuần</span><span class="tierb" id="tierB"></span></div><div class="big-n tnum" style="font-size:22px"><span id="qN">0/5</span><small style="font-size:12px;color:var(--muted);font-family:var(--body);font-weight:600;margin-left:6px" id="wXp"></small></div><div class="bar green"><i id="qBar"></i></div></div></button>
    <button class="w levw" data-open="placement" aria-label="Trình độ"><div class="grow"><span class="w-lab">Trình độ</span><div class="row" style="gap:10px;margin-top:2px"><span class="lv-big" id="lvTxt">?</span><span><small id="lvSub">Làm bài kiểm tra 15 câu</small></span></div></div>${icon('target')}</button>`);
  $('.notes').insertAdjacentHTML('beforeend','<button class="petw" data-open="pet" aria-label="Ma cưng"><span id="petHome"></span><span class="pet-bub" id="petBub"></span></button>');
  const av=$('#avatar');av.innerHTML='<span class="av-in" id="avIn"></span><i class="lvb" id="avLvB"></i><b id="avLv" hidden></b>';
}
function renderV5(){if(!S.pet||!$('#petHome'))return;petTick();
  $('#petHome').innerHTML=petSVG(76,petMood(),petLv());$('#petBub').textContent=petSay();
  ensureWeek();const t=tierOf(S.week.xp),qn=questDone();const tb=$('#tierB');tb.style.setProperty('--tc',t[2]);tb.innerHTML=icon('trophy')+t[1];
  $('#qN').textContent=`${qn}/${QUESTS.length}`;$('#wXp').textContent=`${S.week.xp} XP tuần`;$('#qBar').style.width=qn/QUESTS.length*100+'%';
  $('#lvTxt').textContent=S.level||'?';$('#lvSub').textContent=S.level?`${LVLS.find(l=>l[0]===S.level)[1]} · ${S.placeScore}/15 câu · làm lại`:'Làm bài kiểm tra 15 câu';
  $('#avIn').innerHTML=avatarSVG(S.avatar,34);$('#avLvB').textContent=level()}
const _rh5=renderHome;renderHome=function(){_rh5();renderV5()};
rebuildHome();
if(CUR){ensureS();renderHome()}
setInterval(()=>{if(CUR&&!current&&$('#petBub')){petTick();$('#petBub').textContent=petSay();$('#petHome').innerHTML=petSVG(76,petMood(),petLv())}},60000);
