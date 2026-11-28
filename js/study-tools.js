/* ===================== Hollow Lingo v10: study tools ===================== */
Object.assign(IC,{
 clipboard:'M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1zM8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 12l2 2 4-4',
 download:'M12 3v12M7 10l5 5 5-5M4 21h16',
 upload:'M12 21V9M7 14l5-5 5 5M4 3h16',
 alert:'M12 3 2 21h20zM12 10v5M12 18h.01',
 verb:'M4 6h16M4 12h10M4 18h6M17 14l3 3-3 3'
});
const v10S=()=>{ensureS();S.mist=S.mist||[];S.exams=S.exams||[];S.irr=S.irr||{};S.rp=S.rp||{};return S};
const sTitle=()=>{try{return current&&VIEWS[current]?VIEWS[current].title:'Bài học'}catch(e){return 'Bài học'}};
const strip=h=>String(h||'').replace(/<span class="blank"><\/span>/g,'____').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const hkey=s=>{let h=0;s=String(s);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return 'm'+(h>>>0).toString(36)};

/* ---------- mistake log ---------- */
function logMistake(q,src){
  try{v10S();if(!q||!Array.isArray(q.o)||q.a==null)return;
    const id=hkey(strip(q.q)+'|'+q.o.join('|'));let m=S.mist.find(x=>x.id===id);
    if(m){m.n++;m.ok=0;m.t=Date.now()}else{S.mist.unshift({id,q:String(q.q),o:q.o.map(String),a:q.a,ex:String(q.ex||''),src:src||sTitle(),t:Date.now(),n:1,ok:0});S.mist=S.mist.slice(0,200)}
    save()}catch(e){}
}
/* every multiple-choice set in the app goes through mcq(): wrap it so wrong answers land in the log */
const _mcq10=mcq;
mcq=function(el,qs,onDone){const src=sTitle();_mcq10(el,qs,onDone);
  el.addEventListener('click',e=>{const btn=e.target.closest('.opt');if(!btn)return;const qd=btn.closest('.q');if(!qd||!btn.classList.contains('wrong')||qd.dataset.logged)return;qd.dataset.logged=1;logMistake(qs[+qd.dataset.qi],src)})};

VIEWS.mistakes={title:'Sổ lỗi sai',sub:'Tự ghi lại mọi câu bạn làm sai · làm đúng 2 lần liên tiếp để xóa',ic:'alert',render(b){
  v10S();let tab='list';
  function draw(){
    const L=S.mist,srcs=[...new Set(L.map(m=>m.src))];
    if(tab==='practice')return practice();
    b.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:14px"><div><b style="font-family:var(--display);font-size:24px;color:var(--lime)">${L.length}</b> <span class="muted">câu đang chờ luyện lại</span></div>
     <div class="row"><button class="btn primary" id="msP" ${L.length?'':'disabled'}>${icon('repeat')}Luyện lại ${Math.min(10,L.length)} câu</button><button class="btn sm" id="msClr" ${L.length?'':'disabled'}>${icon('trash')}Xóa hết</button></div></div>
     ${L.length?`<div class="opt-grp" id="msF"><button class="on" data-f="">Tất cả</button>${srcs.map(s=>`<button data-f="${esc(s)}">${esc(s)}</button>`).join('')}</div><div id="msL"></div>`
     :`<div class="card" style="text-align:center;padding:34px 18px"><h3 style="font-size:22px;margin-bottom:6px">Chưa có lỗi nào</h3><p class="muted">Khi bạn chọn sai trong bài ngữ pháp, đọc hiểu, thi thử hay các bài trắc nghiệm, câu đó sẽ tự động vào đây để luyện lại.</p><div class="row center" style="margin-top:14px"><button class="btn primary" data-open="exam">${icon('clipboard')}Làm bài thi thử</button></div></div>`}`;
    const list=f=>{$('#msL',b).innerHTML=L.filter(m=>!f||m.src===f).map(m=>`<div class="mist"><div class="meta"><span class="tag">${esc(m.src)}</span><span class="tag new">sai ${m.n} lần</span>${m.ok?`<span class="tag ok">đúng ${m.ok}/2</span>`:''}</div><div>${m.q}</div><div class="ans">Đáp án: <b>${m.o[m.a]}</b>${m.ex?` · ${m.ex}`:''}</div></div>`).join('')};
    if(L.length){list('');$('#msF',b).onclick=e=>{const x=e.target.closest('[data-f]');if(!x)return;$$('#msF button',b).forEach(y=>y.classList.toggle('on',y===x));list(x.dataset.f)}}
    const P=$('#msP',b);if(P)P.onclick=()=>{tab='practice';draw()};
    const C=$('#msClr',b);if(C)C.onclick=()=>{if(C.dataset.sure){S.mist=[];save();draw();toast('Đã xóa sổ lỗi sai')}else{C.dataset.sure=1;C.innerHTML=icon('trash')+'Bấm lần nữa để xóa';C.classList.add('warn')}};
  }
  function practice(){
    const set=pick(S.mist,10).sort((x,y)=>y.n-x.n);
    b.innerHTML=`<p class="muted" style="margin-bottom:12px">Trả lời đúng một câu 2 lần liên tiếp (qua các lượt luyện) thì câu đó được gạch khỏi sổ.</p><div id="msQ"></div><div id="msR"></div>`;
    const qs=set.map(m=>({q:m.q,o:m.o,a:m.a,ex:m.ex||'',_id:m.id}));
    _mcq10($('#msQ',b),qs,score=>{
      let cleared=0;
      $$('#msQ .q',b).forEach(qd=>{const q=qs[+qd.dataset.qi],m=S.mist.find(x=>x.id===q._id);if(!m)return;const ok=$('.opt.right',qd)&&!$('.opt.wrong',qd);
        if(ok){m.ok++;if(m.ok>=2){S.mist=S.mist.filter(x=>x!==m);cleared++}}else{m.ok=0;m.n++}});
      save();addXP(score*3+5,'Luyện lại lỗi sai');S.flags.mistFix=(S.flags.mistFix||0)+cleared;save();checkAch();
      $('#msR',b).innerHTML=`<div class="result"><h3>${score===qs.length?'Sạch lỗi!':'Tiến bộ rồi'}</h3><p class="score">${score}/${qs.length} câu đúng · gạch được ${cleared} câu</p><p class="muted">Còn ${S.mist.length} câu trong sổ</p><div class="row center" style="margin-top:16px"><button class="btn primary" data-open="mistakes">${icon('refresh')}Về sổ lỗi sai</button><button class="btn" data-close>Về trang chính</button></div></div>`;
      $('#msR',b).scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
  draw();
}};

/* ---------- mock exam ---------- */
const EX_LISTEN=[
 {s:'The meeting has been moved to Thursday afternoon because the manager is sick.',q:'Cuộc họp được dời sang khi nào?',o:['Thứ Ba buổi sáng','Thứ Năm buổi chiều','Thứ Sáu buổi tối','Không bị dời'],a:1,ex:'"moved to Thursday afternoon" = dời sang chiều thứ Năm.'},
 {s:'Could you bring two cups of coffee and a glass of orange juice, please?',q:'Người nói gọi những gì?',o:['Hai tách cà phê và một ly nước cam','Một tách trà và hai ly nước cam','Hai ly nước cam','Một tách cà phê và một bánh ngọt'],a:0,ex:'two cups of coffee + a glass of orange juice.'},
 {s:'Sorry, the last bus to the city center left ten minutes ago.',q:'Chuyện gì đã xảy ra?',o:['Xe buýt bị hoãn','Chuyến xe buýt cuối đã chạy mất','Xe buýt sắp tới trong 10 phút','Trung tâm thành phố đóng cửa'],a:1,ex:'"the last bus ... left ten minutes ago" = chuyến cuối đã đi 10 phút trước.'},
 {s:'I usually go jogging in the park before breakfast, but today it is raining.',q:'Hôm nay người nói có gì khác thường?',o:['Dậy muộn','Không ăn sáng','Trời mưa nên không chạy bộ như mọi khi','Chạy ở phòng gym'],a:2,ex:'usually ... but today it is raining.'},
 {s:'Please submit your assignment before midnight on Sunday. Late work will not be accepted.',q:'Hạn nộp bài là khi nào?',o:['Trưa Chủ nhật','Trước nửa đêm Chủ nhật','Sáng thứ Hai','Không có hạn'],a:1,ex:'before midnight on Sunday.'},
 {s:'The museum is closed on Mondays, so let us visit it on Tuesday instead.',q:'Họ sẽ đi bảo tàng hôm nào?',o:['Thứ Hai','Thứ Ba','Chủ nhật','Thứ Tư'],a:1,ex:'closed on Mondays → visit on Tuesday instead.'},
 {s:'My phone battery is almost dead. Can I borrow your charger for a minute?',q:'Người nói muốn gì?',o:['Mượn điện thoại','Mượn sạc','Mua pin mới','Gọi điện cho bạn'],a:1,ex:'borrow your charger = mượn cục sạc.'},
 {s:'The concert tickets cost forty-five dollars each, but students get a ten percent discount.',q:'Sinh viên được ưu đãi gì?',o:['Vé miễn phí','Giảm 10%','Giảm 45 đô','Mua 1 tặng 1'],a:1,ex:'students get a ten percent discount.'},
 {s:'Turn left at the second traffic light, and the hospital will be on your right.',q:'Bệnh viện ở đâu?',o:['Bên trái, sau đèn giao thông đầu tiên','Bên phải, sau khi rẽ trái ở đèn thứ hai','Thẳng phía trước','Đối diện đèn giao thông đầu tiên'],a:1,ex:'turn left at the second traffic light → on your right.'}
];
const EX_GRAM=[
 {q:'She <span class="blank"></span> in Hanoi since 2020.',o:['lives','has lived','is living','lived'],a:1,ex:'since + mốc thời gian → hiện tại hoàn thành.'},
 {q:'If I <span class="blank"></span> more time, I would learn Japanese.',o:['have','had','will have','am having'],a:1,ex:'Câu điều kiện loại 2: If + quá khứ đơn, would + V.'},
 {q:'This bridge <span class="blank"></span> in 1998.',o:['built','was built','has built','is building'],a:1,ex:'Bị động quá khứ: was/were + V3.'},
 {q:'He is <span class="blank"></span> student in our class.',o:['the tallest','taller','the most tall','tallest'],a:0,ex:'So sánh nhất tính từ ngắn: the + adj-est.'},
 {q:'I am looking forward to <span class="blank"></span> you soon.',o:['see','seeing','saw','be seeing'],a:1,ex:'look forward to + V-ing.'},
 {q:'There isn\'t <span class="blank"></span> milk left in the fridge.',o:['many','some','any','a few'],a:2,ex:'Câu phủ định với danh từ không đếm được → any.'},
 {q:'The man <span class="blank"></span> lives next door is a doctor.',o:['which','who','whom','whose'],a:1,ex:'Đại từ quan hệ chỉ người làm chủ ngữ → who.'},
 {q:'By the time we arrived, the film <span class="blank"></span>.',o:['already started','has already started','had already started','was already start'],a:2,ex:'Hành động xảy ra trước một hành động khác trong quá khứ → quá khứ hoàn thành.'},
 {q:'You <span class="blank"></span> smoke here. It is a hospital.',o:['mustn\'t','don\'t have to','needn\'t','may'],a:0,ex:'mustn\'t = cấm; don\'t have to = không bắt buộc.'},
 {q:'She asked me where I <span class="blank"></span>.',o:['live','lived','do live','am living'],a:1,ex:'Câu tường thuật: lùi thì, không đảo ngữ.'},
 {q:'Neither Tom nor his friends <span class="blank"></span> coming.',o:['is','are','was','be'],a:1,ex:'Neither ... nor: động từ chia theo chủ ngữ gần nhất (friends → are).'},
 {q:'I\'m not used to <span class="blank"></span> up so early.',o:['get','getting','got','gets'],a:1,ex:'be used to + V-ing = quen với việc gì.'}
];
const EX_READ=[
 {t:'Campus notice: Library hours',p:'From Monday 3 November, the university library will open from 7:00 a.m. to 10:00 p.m. on weekdays. On Saturdays it will close at 5:00 p.m., and it will stay closed on Sundays. Students must show their ID card at the entrance. Group study rooms can now be booked online, for a maximum of two hours per day. Food is not allowed in the reading areas, but drinks in closed bottles are fine. Students who return books late will pay a small fine of 2,000 VND per day.',
  qs:[{q:'Thư viện mở cửa đến mấy giờ vào ngày thường?',o:['5:00 p.m.','7:00 a.m.','10:00 p.m.','Cả ngày'],a:2,ex:'7:00 a.m. to 10:00 p.m. on weekdays.'},
      {q:'Vào Chủ nhật thư viện thế nào?',o:['Mở đến 5 giờ chiều','Đóng cửa','Mở cả ngày','Chỉ mở phòng nhóm'],a:1,ex:'it will stay closed on Sundays.'},
      {q:'Phòng học nhóm được đặt tối đa bao lâu mỗi ngày?',o:['1 giờ','2 giờ','3 giờ','Không giới hạn'],a:1,ex:'a maximum of two hours per day.'},
      {q:'Điều nào ĐƯỢC PHÉP trong khu đọc sách?',o:['Ăn bánh mì','Đồ uống trong chai đóng nắp','Ăn mì gói','Mọi loại đồ ăn'],a:1,ex:'drinks in closed bottles are fine.'},
      {q:'Từ "fine" trong bài có nghĩa là gì?',o:['khỏe mạnh','tốt đẹp','tiền phạt','mịn màng'],a:2,ex:'pay a small fine = nộp một khoản phạt nhỏ.'}]},
 {t:'Email: Internship offer',p:'Dear Minh, Thank you for attending the interview last Friday. We are happy to offer you a three-month internship in our software team, starting on 1 December. You will work four days a week, from Monday to Thursday, and receive a monthly allowance of 3 million VND. Your mentor will be Ms. Lan, a senior developer. Please reply to this email by 20 November to confirm. If you have any questions, feel free to call me. Best regards, Hoa (HR Manager)',
  qs:[{q:'Mục đích chính của email là gì?',o:['Mời phỏng vấn','Từ chối ứng viên','Mời nhận vị trí thực tập','Thông báo lương nhân viên'],a:2,ex:'We are happy to offer you a three-month internship.'},
      {q:'Kỳ thực tập kéo dài bao lâu?',o:['1 tháng','3 tháng','4 tháng','6 tháng'],a:1,ex:'a three-month internship.'},
      {q:'Minh làm việc những ngày nào?',o:['Thứ Hai đến thứ Sáu','Thứ Hai đến thứ Năm','Chỉ cuối tuần','Thứ Ba đến thứ Sáu'],a:1,ex:'from Monday to Thursday.'},
      {q:'Minh cần làm gì trước ngày 20/11?',o:['Gọi cho chị Lan','Trả lời email để xác nhận','Đến công ty phỏng vấn','Gửi CV mới'],a:1,ex:'Please reply to this email by 20 November to confirm.'},
      {q:'Ai sẽ hướng dẫn Minh?',o:['Chị Hoa','Chị Lan','Giám đốc','Không ai'],a:1,ex:'Your mentor will be Ms. Lan.'}]}
];
const EX_SECS=[['listen','Nghe','headphones'],['vocab','Từ vựng','cards'],['gram','Ngữ pháp','pen'],['read','Đọc hiểu','book']];
function buildExam(){
  const L=pick(EX_LISTEN,5).map(x=>({sec:'listen',q:x.q,o:x.o,a:x.a,ex:x.ex,say:x.s}));
  const W=pick(WORDS.filter(w=>w.vi),5).map((w,i)=>{const ds=pick(WORDS.filter(x=>x.w!==w.w&&x.vi!==w.vi),3);
    if(i%2){const o=shuffle([w,...ds]);return{sec:'vocab',q:`Từ nào có nghĩa là "<b>${esc(w.vi)}</b>"?`,o:o.map(x=>x.w),a:o.indexOf(w),ex:`${w.w} ${w.ipa||''} = ${w.vi}`}}
    const o=shuffle([w,...ds]);return{sec:'vocab',q:`"<b>${esc(w.w)}</b>" ${w.ipa||''} nghĩa là gì?`,o:o.map(x=>x.vi),a:o.indexOf(w),ex:`${w.w} = ${w.vi}. Ví dụ: ${esc(w.ex||'')}`}});
  const G=pick(EX_GRAM,5).map(x=>({sec:'gram',...x}));
  const P=pick(EX_READ,1)[0],R=P.qs.map(x=>({sec:'read',...x,psg:P}));
  return[...L,...W,...G,...R];
}
VIEWS.exam={title:'Phòng thi thử',sub:'20 câu · 4 kỹ năng · 15 phút · chấm điểm như thi thật',ic:'clipboard',render(b){
  v10S();let Q=[],ans=[],flags=[],i=0,end=0,tm=0,done=false;
  function intro(){
    const H=S.exams.slice(-8),best=S.exams.reduce((m,x)=>Math.max(m,x.score),0);
    b.innerHTML=`<div class="card"><h3 style="font-size:22px">Sẵn sàng vào phòng thi?</h3><p class="muted" style="margin-top:4px">Đề được trộn ngẫu nhiên mỗi lần. Bạn có thể nhảy qua lại giữa các câu, đánh dấu câu chưa chắc và nộp bài bất cứ lúc nào. Hết giờ hệ thống tự nộp.</p>
      <div class="ex-intro">${EX_SECS.map(([k,n,ic])=>`<div class="card">${icon(ic)}<b>5 câu</b><span class="small muted">${n}</span></div>`).join('')}</div>
      <div class="row"><button class="btn primary" id="exGo">${icon('play')}Bắt đầu làm bài</button><span class="small muted">Mẹo: phím 1–4 để chọn, ← → để chuyển câu</span></div></div>
      ${H.length?`<div class="card" style="margin-top:14px"><div class="row" style="justify-content:space-between"><b>Lịch sử thi</b><span class="small muted">Cao nhất: <b style="color:var(--candle)">${best}/100</b> · ${S.exams.length} lần</span></div><div class="ex-hist" style="margin-top:22px">${H.map(x=>`<i style="height:${Math.max(4,x.score)}%" title="${new Date(x.t).toLocaleDateString('vi-VN')}"><span>${x.score}</span></i>`).join('')}</div></div>`:''}`;
    $('#exGo',b).onclick=start;
  }
  function start(){Q=buildExam();ans=Q.map(()=>-1);flags=Q.map(()=>false);i=0;done=false;end=Date.now()+15*60e3;clearInterval(tm);tm=setInterval(tick,500);show()}
  function tick(){if(done)return;const s=Math.max(0,Math.round((end-Date.now())/1000)),el=$('#exT',b);if(el){el.lastChild.textContent=`${pad(s/60|0)}:${pad(s%60)}`;el.classList.toggle('low',s<120)}if(s<=0){toast('Hết giờ!','bài đã được nộp tự động');submit()}}
  function show(){
    const q=Q[i],sec=EX_SECS.find(x=>x[0]===q.sec);
    b.innerHTML=`<div class="ex-top"><span class="ex-sec">${icon(sec[2])} ${sec[1]} · câu ${i+1}/20</span><span class="ex-timer" id="exT">${icon('timer')}<span>--:--</span></span></div>
     <div class="progress"><i style="width:${ans.filter(a=>a>=0).length/20*100}%"></i></div>
     <div style="margin-top:16px">${q.psg?`<div class="ex-psg"><h4>${q.psg.t}</h4>${q.psg.p}</div>`:''}
      ${q.say?`<div class="row" style="margin-bottom:12px"><button class="btn" id="exPlay">${icon('volume')}Nghe đoạn hội thoại</button><button class="btn sm" id="exSlow">Nghe chậm</button><span class="small muted">Được nghe lại nhiều lần</span></div>`:''}
      <div class="q"><p class="q-t"><span class="q-n">${i+1}</span><span>${q.q}</span></p><div class="opts">${q.o.map((o,k)=>`<button class="opt ${ans[i]===k?'sel':''}" data-k="${k}">${String.fromCharCode(65+k)}. ${o}</button>`).join('')}</div></div></div>
     <div class="row" style="justify-content:space-between;margin-top:14px"><div class="row"><button class="btn sm" id="exPrev" ${i?'':'disabled'}>${icon('back')}Trước</button><button class="btn sm" id="exNext" ${i<19?'':'disabled'}>Sau →</button></div>
      <div class="row"><button class="btn sm ${flags[i]?'warn':''}" id="exFlag">${icon('flag')}${flags[i]?'Bỏ đánh dấu':'Đánh dấu'}</button><button class="btn primary sm" id="exSub">${icon('check')}Nộp bài</button></div></div>
     <div class="ex-nav">${Q.map((x,k)=>`<button data-go="${k}" class="${ans[k]>=0?'ans':''} ${k===i?'cur':''} ${flags[k]?'flag':''}" aria-label="Câu ${k+1}">${k+1}</button>`).join('')}</div>`;
    tick();
    if(q.say){$('#exPlay',b).onclick=()=>speak(q.say);$('#exSlow',b).onclick=()=>speak(q.say,.7);if(!q.played){q.played=1;setTimeout(()=>speak(q.say),300)}}
  }
  function choose(k){if(done)return;ans[i]=k;sfx('flip');show();if(i<19&&!Q[i].psg)setTimeout(()=>{if(!done&&ans[i]===k&&i<19){i++;show()}},350)}
  function submit(){
    if(done)return;
    const left=ans.filter(a=>a<0).length,btn=$('#exSub',b);
    if(left&&btn&&!btn.dataset.sure&&Date.now()<end){btn.dataset.sure=1;btn.innerHTML=icon('alert')+`Còn ${left} câu trống · bấm lại để nộp`;return}
    done=true;clearInterval(tm);try{speechSynthesis.cancel()}catch(e){}
    const per={};EX_SECS.forEach(([k])=>per[k]=0);let c=0;
    Q.forEach((q,k)=>{if(ans[k]===q.a){c++;per[q.sec]++}else logMistake(q,'Phòng thi thử')});
    const score=c*5,used=Math.round((15*60e3-Math.max(0,end-Date.now()))/1000);
    S.exams.push({t:Date.now(),score,per,used});S.exams=S.exams.slice(-30);if(score>=80)S.flags.exam80=1;save();
    addXP(10+c*2,'Thi thử '+score+'/100');checkAch();if(score>=80)candyBurst();
    const weak=EX_SECS.slice().sort((a,d)=>per[a[0]]-per[d[0]])[0],tip={listen:['dictation','Nghe chép chính tả'],vocab:['srs','Ôn tập thông minh'],gram:['grammarlib','Thư viện ngữ pháp'],read:['reading','Luyện đọc']}[weak[0]];
    const tipV=VIEWS[tip[0]]?tip[0]:'grammar';
    b.innerHTML=`<div class="result" style="padding-bottom:10px"><h3>${score>=80?'Xuất sắc!':score>=50?'Qua môn!':'Cần ôn thêm'}</h3><p class="score">${score}/100 điểm · ${c}/20 câu đúng</p><p class="muted">Thời gian làm bài ${pad(used/60|0)}:${pad(used%60)}</p>
      <div class="ex-bars">${EX_SECS.map(([k,n])=>`<div class="ex-bar"><span>${n}</span><div class="progress"><i style="width:${per[k]/5*100}%"></i></div><b class="tnum">${per[k]}/5</b></div>`).join('')}</div>
      <p class="small muted">Kỹ năng yếu nhất: <b style="color:var(--candle)">${weak[1]}</b>. Gợi ý luyện: <button class="linkbtn" data-open="${tipV}" style="background:none;border:0;color:var(--lime);text-decoration:underline;padding:0">${tip[1]}</button></p>
      <div class="row center" style="margin-top:16px"><button class="btn primary" data-open="exam">${icon('refresh')}Thi lại đề mới</button><button class="btn" data-open="mistakes">${icon('alert')}Xem sổ lỗi sai</button><button class="btn" data-close>Về trang chính</button></div></div>
      <h3 style="font-size:20px;margin:18px 0 10px">Xem lại bài làm</h3>
      <div class="ex-nav">${Q.map((q,k)=>`<button class="${ans[k]===q.a?'r-ok':'r-bad'}" data-rv="${k}">${k+1}</button>`).join('')}</div><div id="exRv"></div>`;
    const rv=k=>{const q=Q[k];$('#exRv',b).innerHTML=`<div class="q">${q.say?`<p class="small muted" style="margin-bottom:6px">Bài nghe: "${esc(q.say)}" <button class="btn sm" data-say="${k}">${icon('volume')}</button></p>`:''}<p class="q-t"><span class="q-n">${k+1}</span><span>${q.q}</span></p><div class="opts">${q.o.map((o,j)=>`<button class="opt ${j===q.a?'right':j===ans[k]?'wrong':''}" disabled>${o}</button>`).join('')}</div><p class="q-ex">${ans[k]<0?'<b>Bỏ trống.</b> ':''}${q.ex}</p></div>`};
    const fw=Q.findIndex((q,k)=>ans[k]!==q.a);rv(fw<0?0:fw);
    b.onclick=e=>{let x;if(x=e.target.closest('[data-rv]'))rv(+x.dataset.rv);else if(x=e.target.closest('[data-say]'))speak(Q[+x.dataset.say].say)};
  }
  b.onclick=e=>{if(done||!Q.length)return;let x;
    if(x=e.target.closest('.opt[data-k]'))choose(+x.dataset.k);
    else if(x=e.target.closest('[data-go]')){i=+x.dataset.go;show()}
    else if(e.target.closest('#exPrev')){if(i>0){i--;show()}}
    else if(e.target.closest('#exNext')){if(i<19){i++;show()}}
    else if(e.target.closest('#exFlag')){flags[i]=!flags[i];show()}
    else if(e.target.closest('#exSub'))submit()};
  const kh=e=>{if(done||!Q.length||current!=='exam'||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
    if(/^[1-4]$/.test(e.key))choose(+e.key-1);else if(e.key==='ArrowRight'&&i<19){i++;show()}else if(e.key==='ArrowLeft'&&i>0){i--;show()}};
  document.addEventListener('keydown',kh);intro();
  return()=>{clearInterval(tm);done=true;document.removeEventListener('keydown',kh);b.onclick=null};
}};

/* ---------- roleplay ---------- */
const RP=[
 {id:'cafe',ic:'chat',t:'Gọi món ở quán cà phê',lv:'A2',who:'Barista',d:'Gọi đồ uống, hỏi giá và thanh toán.',turns:[
  ['Hi there! What can I get for you today?','Chào bạn! Hôm nay bạn muốn dùng gì?',[["I'd like a large iced latte, please.",1,'Lịch sự và đúng mẫu "I\'d like ..., please".'],['Give me coffee.',0,'Hơi cộc lốc. Thêm "Could I have..." hoặc "please" cho lịch sự.'],['I like coffee very much.',0,'"I like" là "tôi thích", không phải để gọi món. Dùng "I\'d like".']]],
  ['Sure. Would you like anything to eat with that?','Được ạ. Bạn có muốn ăn kèm gì không?',[['Yes, a chocolate muffin, please.',1,'Chuẩn!'],['Yes, I eat.',0,'Câu chưa tự nhiên. Hãy nói rõ món: "Yes, a muffin, please."'],['No, I am not hungry thing.',0,'Sai ngữ pháp. Nói "No, thanks. Just the drink."']]],
  ['Is that for here or to go?','Bạn dùng ở đây hay mang đi?',[['To go, please.',1,'"To go" = mang đi. "For here" = dùng tại chỗ.'],['I go now.',0,'Người bán hỏi dùng tại chỗ hay mang đi. Trả lời "To go, please."'],['Here is go.',0,'Sai cấu trúc. Nói "For here" hoặc "To go".']]],
  ['That comes to eight dollars fifty. How would you like to pay?','Tổng là 8 đô 50. Bạn muốn thanh toán thế nào?',[['Can I pay by card?',1,'Tự nhiên, đúng ngữ cảnh.'],['How much money?',0,'Họ đã báo giá rồi. Hãy chọn cách trả: "By card, please."'],['I pay later maybe.',0,'Không phù hợp ở quán cà phê.']]],
  ['Of course. Here is your receipt. Have a nice day!','Tất nhiên. Hóa đơn của bạn đây. Chúc một ngày tốt lành!',[['Thanks, you too!',1,'Đáp lời chúc bằng "You too!" rất tự nhiên.'],['Yes.',0,'Cụt quá. Nói "Thanks, you too!"'],['Me too.',0,'"Me too" = tôi cũng vậy. Ở đây phải nói "You too".']]]]},
 {id:'airport',ic:'map',t:'Làm thủ tục ở sân bay',lv:'A2',who:'Check-in staff',d:'Đưa hộ chiếu, gửi hành lý, chọn chỗ ngồi.',turns:[
  ['Good morning. Where are you flying to today?','Chào buổi sáng. Hôm nay bạn bay đi đâu?',[["I'm flying to Singapore.",1,'Dùng hiện tại tiếp diễn cho kế hoạch sắp xảy ra.'],['I fly Singapore yesterday.',0,'Sai thì và thiếu "to".'],['Singapore is beautiful.',0,'Không trả lời câu hỏi.']]],
  ['May I see your passport and ticket, please?','Cho tôi xem hộ chiếu và vé được không?',[['Sure, here you are.',1,'"Here you are" = của bạn đây, dùng khi đưa đồ.'],['Yes, I see.',0,'"I see" = tôi hiểu. Khi đưa đồ nói "Here you are."'],['No passport.',0,'Không phù hợp.']]],
  ['Do you have any bags to check in?','Bạn có hành lý ký gửi không?',[['Yes, just this one suitcase.',1,'Rõ ràng, đúng ý.'],['I have many bag.',0,'Số nhiều phải là "bags", và nên nói rõ số lượng.'],['Check in is good.',0,'Không trả lời câu hỏi.']]],
  ['Would you prefer a window or an aisle seat?','Bạn muốn ngồi cạnh cửa sổ hay lối đi?',[["A window seat, please.",1,'window seat = ghế cửa sổ, aisle seat = ghế lối đi.'],['I prefer sit.',0,'Thiếu thông tin và sai cấu trúc (prefer to sit).'],['Yes, please.',0,'Câu hỏi lựa chọn "A or B" không trả lời bằng Yes/No.']]],
  ['Here is your boarding pass. Boarding starts at gate 12 at 9:40.','Thẻ lên máy bay của bạn đây. Lên máy bay ở cổng 12 lúc 9:40.',[['Thank you. Which way is gate 12?',1,'Cảm ơn và hỏi thêm thông tin, rất tự nhiên.'],['OK bye.',0,'Hơi thiếu lịch sự. Thêm "Thank you".'],['What is boarding pass?',0,'Đây là thẻ lên máy bay, họ vừa đưa cho bạn.']]]]},
 {id:'interview',ic:'pen',t:'Phỏng vấn xin thực tập IT',lv:'B1',who:'Interviewer',d:'Giới thiệu bản thân, kể về dự án và đặt câu hỏi.',turns:[
  ['Thanks for coming in. Could you tell me a little about yourself?','Cảm ơn bạn đã đến. Bạn giới thiệu đôi chút về bản thân nhé?',[["I'm a third-year IT student, and I'm interested in web development.",1,'Ngắn gọn, nêu đúng thông tin chuyên môn.'],['My name is ... and I like eating and sleeping.',0,'Phỏng vấn nên tập trung vào học tập, kỹ năng.'],['I don\'t know what to say.',0,'Nên chuẩn bị sẵn 2–3 câu giới thiệu.']]],
  ['What project are you most proud of?','Bạn tự hào nhất về dự án nào?',[['I built a vocabulary learning website with JavaScript and local storage.',1,'Cụ thể: sản phẩm gì, công nghệ gì.'],['Many project, all good.',0,'Thiếu cụ thể và sai số nhiều (projects).'],['I am proud.',0,'Chưa trả lời dự án nào.']]],
  ['What was the biggest challenge in that project?','Thử thách lớn nhất trong dự án đó là gì?',[['Keeping the code organized as it grew, so I split it into small modules.',1,'Nêu vấn đề và cách giải quyết, rất được đánh giá cao.'],['Nothing was difficult.',0,'Nghe thiếu chân thật. Hãy nêu một khó khăn và cách vượt qua.'],['The challenge is challenge.',0,'Không có nội dung.']]],
  ['Why do you want to join our company?','Vì sao bạn muốn vào công ty chúng tôi?',[['I want to learn from experienced developers and work on real products.',1,'Thể hiện mong muốn học hỏi và đóng góp.'],['Because the salary is high.',0,'Không nên nói lý do chỉ vì lương.'],['My friend told me to.',0,'Lý do yếu, thiếu động lực cá nhân.']]],
  ['Do you have any questions for us?','Bạn có câu hỏi nào cho chúng tôi không?',[['Yes. What does a typical day look like for an intern here?',1,'Đặt câu hỏi cho thấy bạn quan tâm thật sự.'],['No.',0,'Nên luôn chuẩn bị ít nhất một câu hỏi.'],['When can I go home?',0,'Câu hỏi gây ấn tượng xấu.']]]]},
 {id:'doctor',ic:'heart',t:'Đi khám bác sĩ',lv:'B1',who:'Doctor',d:'Mô tả triệu chứng, hỏi cách dùng thuốc.',turns:[
  ['Hello. What seems to be the problem?','Chào bạn. Bạn gặp vấn đề gì?',[["I've had a bad headache and a sore throat since yesterday.",1,'Hiện tại hoàn thành + since để nói triệu chứng kéo dài.'],['I am sick in my head.',0,'Nghe như "bị điên". Nói "I have a headache."'],['Problem is me.',0,'Không mô tả triệu chứng.']]],
  ['Do you have a fever?','Bạn có bị sốt không?',[['Yes, a slight fever, about 38 degrees.',1,'Cụ thể và chính xác.'],['Yes, I am fever.',0,'Sai: phải là "I have a fever".'],['Fever is hot.',0,'Không trả lời câu hỏi.']]],
  ['Are you allergic to any medicine?','Bạn có dị ứng với thuốc nào không?',[["Not that I know of.",1,'"Not that I know of" = theo tôi biết thì không, rất tự nhiên.'],['I am allergy.',0,'Sai: "I am allergic to ..." hoặc "I have an allergy".'],['Medicine is good.',0,'Không trả lời câu hỏi.']]],
  ['Take this medicine twice a day after meals.','Uống thuốc này ngày hai lần sau bữa ăn.',[['How many days should I take it for?',1,'Hỏi thêm liều dùng, rất hợp lý.'],['Twice is two?',0,'Nghe chưa tự nhiên.'],['I take all now.',0,'Nguy hiểm! Phải dùng theo chỉ dẫn.']]],
  ['For five days. Get some rest and drink plenty of water.','Trong 5 ngày. Nghỉ ngơi và uống nhiều nước nhé.',[['Thank you, doctor. I will.',1,'Lịch sự, phù hợp.'],['Water is boring.',0,'Không phù hợp.'],['OK finish.',0,'Cụt và thiếu lịch sự.']]]]}
];
VIEWS.roleplay={title:'Hội thoại tình huống',sub:'Nhập vai đời thực · chọn hoặc nói câu trả lời bằng tiếng Anh',ic:'chat',render(b){
  v10S();const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,sc=null;
  function menu(){
    b.innerHTML=`<p class="muted" style="margin-bottom:14px">Mỗi tình huống 5 lượt thoại. Chọn câu trả lời tự nhiên nhất, hoặc bấm <b>Nói</b> để trả lời bằng giọng nói${SR?'':' (trình duyệt này chưa hỗ trợ nhận giọng nói, hãy thử Chrome)'}.</p>
     <div class="rp-list">${RP.map(r=>`<button class="rp-card" data-rp="${r.id}">${icon(r.ic)}<h3>${r.t}</h3><p class="small muted">${r.d}</p><div class="row"><span class="tag">${r.lv}</span>${S.rp[r.id]!=null?`<span class="tag ok">Tốt nhất ${S.rp[r.id]}/5</span>`:'<span class="tag new">Chưa thử</span>'}</div></button>`).join('')}</div>`;
  }
  function play(R){
    let t=0,score=0,miss=false,trans=false;
    b.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:6px"><button class="btn sm" id="rpBack">${icon('back')}Chọn tình huống</button><div class="row"><button class="btn sm" id="rpTr">Hiện bản dịch</button><span class="tag">${R.lv}</span></div></div>
     <div class="chatlog" id="rpLog"></div><div id="rpAct"></div><p class="rp-fb" id="rpFb"></p>`;
    const log=$('#rpLog',b),act=$('#rpAct',b),fb=$('#rpFb',b);
    const add=(cls,who,en,vi)=>{log.insertAdjacentHTML('beforeend',`<div class="bub ${cls}"><span class="who">${who}</span>${esc(en)}${vi?`<small class="tr" ${trans?'':'hidden'}>${esc(vi)}</small>`:''}</div>`);log.scrollTop=log.scrollHeight};
    function turn(){
      if(t>=R.turns.length)return finish();
      const [en,vi,ch]=R.turns[t];miss=false;add('npc',R.who,en,vi);speak(en);
      const opts=shuffle(ch.map((c,k)=>({c,k})));
      act.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn sm" id="rpRep">${icon('volume')}Nghe lại</button>${SR?`<button class="btn sm" id="rpMic">${icon('mic')}Nói câu trả lời</button>`:''}<span class="small muted">Lượt ${t+1}/${R.turns.length}</span></div><div class="rp-ch">${opts.map(o=>`<button class="opt" data-c="${o.k}">${esc(o.c[0])}</button>`).join('')}</div>`;
      $('#rpRep',b).onclick=()=>speak(en);
      if(SR)$('#rpMic',b).onclick=listen;
      fb.textContent='';
    }
    function answer(k,heard){
      const c=R.turns[t][2][k];if(!c)return;
      if(c[1]){if(!miss)score++;sfx('ok');add('me','Bạn',heard||c[0]);speak(c[0]);fb.innerHTML=`<span class="note-ok"><b>Hay!</b> ${c[2]}</span>`;act.innerHTML='';t++;setTimeout(turn,1500)}
      else{miss=true;sfx('bad');fb.innerHTML=`<span class="note-bad"><b>Chưa ổn.</b> ${c[2]}</span>`;const x=$(`[data-c="${k}"]`,act);if(x){x.classList.add('wrong');x.disabled=true}
        logMistake({q:`<i>${esc(R.who)}:</i> "${esc(R.turns[t][0])}" · Câu trả lời phù hợp nhất?`,o:R.turns[t][2].map(z=>esc(z[0])),a:R.turns[t][2].findIndex(z=>z[1]),ex:esc(R.turns[t][2].find(z=>z[1])[2])},'Hội thoại tình huống')}
    }
    function listen(){
      try{if(rec)rec.abort()}catch(e){}
      rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=3;
      const m=$('#rpMic',b);if(m){m.innerHTML=icon('mic')+'Đang nghe...';m.classList.add('warn')}
      rec.onresult=e=>{const alts=[...e.results[0]].map(r=>r.transcript);const ch=R.turns[t][2];
        const sim=(a,b2)=>{const A=norm(a).split(' '),B=norm(b2).split(' ');const hit=B.filter(w=>A.includes(w)).length;return hit/Math.max(B.length,1)};
        let best=-1,bs=0;alts.forEach(a=>ch.forEach((c,k)=>{const s=sim(a,c[0]);if(s>bs){bs=s;best=k}}));
        if(bs>=.6)answer(best,alts[0]);else fb.innerHTML=`<span class="note-bad">Mình nghe được: "<i>${esc(alts[0])}</i>". Chưa khớp câu nào, thử nói lại rõ hơn nhé.</span>`};
      rec.onerror=e=>{fb.innerHTML=`<span class="note-bad">Không nghe được (${esc(e.error)}). Hãy kiểm tra quyền micro.</span>`};
      rec.onend=()=>{const m2=$('#rpMic',b);if(m2){m2.innerHTML=icon('mic')+'Nói câu trả lời';m2.classList.remove('warn')}};
      try{rec.start()}catch(e){}
    }
    function finish(){
      const prev=S.rp[R.id];S.rp[R.id]=Math.max(prev||0,score);if(score===5)S.flags['rp_'+R.id]=1;save();
      addXP(8+score*4,'Hội thoại: '+R.t);checkAch();if(score===5)candyBurst();
      act.innerHTML=`<div class="result" style="padding:18px 0"><h3>${score===5?'Trôi chảy!':'Hoàn thành'}</h3><p class="score">${score}/5 lượt đúng ngay lần đầu</p><div class="row center" style="margin-top:12px"><button class="btn primary" data-again="${R.id}">${icon('refresh')}Chơi lại</button><button class="btn" id="rpMenu">Tình huống khác</button></div></div>`;
    }
    b.onclick=e=>{let x;
      if(e.target.closest('#rpBack')||e.target.closest('#rpMenu')){stopRec();menu();return}
      if(x=e.target.closest('[data-again]')){play(R);return}
      if(e.target.closest('#rpTr')){trans=!trans;$$('.tr',b).forEach(s=>s.hidden=!trans);e.target.closest('#rpTr').textContent=trans?'Ẩn bản dịch':'Hiện bản dịch';return}
      if((x=e.target.closest('.opt[data-c]'))&&!x.disabled)answer(+x.dataset.c)};
    turn();
  }
  const stopRec=()=>{try{if(rec)rec.abort()}catch(e){}rec=null};
  b.addEventListener('click',e=>{const x=e.target.closest('[data-rp]');if(x)play(RP.find(r=>r.id===x.dataset.rp))});
  menu();return()=>{stopRec();b.onclick=null};
}};

/* ---------- irregular verbs ---------- */
const IRR=`be|was/were|been|thì, là, ở;become|became|become|trở thành;begin|began|begun|bắt đầu;bite|bit|bitten|cắn;break|broke|broken|làm vỡ;bring|brought|brought|mang đến;build|built|built|xây dựng;buy|bought|bought|mua;catch|caught|caught|bắt;choose|chose|chosen|chọn;come|came|come|đến;cost|cost|cost|có giá;cut|cut|cut|cắt;do|did|done|làm;draw|drew|drawn|vẽ;dream|dreamed/dreamt|dreamed/dreamt|mơ;drink|drank|drunk|uống;drive|drove|driven|lái xe;eat|ate|eaten|ăn;fall|fell|fallen|ngã, rơi;feel|felt|felt|cảm thấy;fight|fought|fought|chiến đấu;find|found|found|tìm thấy;fly|flew|flown|bay;forget|forgot|forgotten|quên;forgive|forgave|forgiven|tha thứ;freeze|froze|frozen|đóng băng;get|got|got/gotten|có được;give|gave|given|cho;go|went|gone|đi;grow|grew|grown|lớn lên, trồng;hang|hung|hung|treo;have|had|had|có;hear|heard|heard|nghe;hide|hid|hidden|trốn, giấu;hit|hit|hit|đánh;hold|held|held|cầm, tổ chức;hurt|hurt|hurt|làm đau;keep|kept|kept|giữ;know|knew|known|biết;lead|led|led|dẫn dắt;learn|learned/learnt|learned/learnt|học;leave|left|left|rời đi;lend|lent|lent|cho mượn;let|let|let|để cho;lie|lay|lain|nằm;lose|lost|lost|mất, thua;make|made|made|làm, chế tạo;mean|meant|meant|có nghĩa;meet|met|met|gặp;pay|paid|paid|trả tiền;put|put|put|đặt;read|read|read|đọc;ride|rode|ridden|cưỡi, đi (xe);ring|rang|rung|reo, gọi;rise|rose|risen|mọc, tăng;run|ran|run|chạy;say|said|said|nói;see|saw|seen|nhìn thấy;sell|sold|sold|bán;send|sent|sent|gửi;set|set|set|đặt, thiết lập;shake|shook|shaken|lắc;shine|shone|shone|chiếu sáng;shoot|shot|shot|bắn;show|showed|shown|cho xem;shut|shut|shut|đóng;sing|sang|sung|hát;sink|sank|sunk|chìm;sit|sat|sat|ngồi;sleep|slept|slept|ngủ;speak|spoke|spoken|nói;spend|spent|spent|tiêu, dành;stand|stood|stood|đứng;steal|stole|stolen|ăn trộm;swim|swam|swum|bơi;take|took|taken|lấy, cầm;teach|taught|taught|dạy;tear|tore|torn|xé;tell|told|told|kể, bảo;think|thought|thought|nghĩ;throw|threw|thrown|ném;understand|understood|understood|hiểu;wake|woke|woken|thức dậy;wear|wore|worn|mặc;win|won|won|thắng;write|wrote|written|viết`.split(';').map(r=>{const[v1,v2,v3,vi]=r.split('|');return{v1,v2,v3,vi}});
VIEWS.irreg={title:'Động từ bất quy tắc',sub:`${IRR.length} động từ thông dụng · bảng tra và luyện V2, V3`,ic:'verb',render(b){
  v10S();let tab='table';
  const mast=()=>IRR.filter(v=>(S.irr[v.v1]||0)>=2).length;
  function head(){return`<div class="row" style="justify-content:space-between;margin-bottom:6px"><div class="tabs" style="margin:0"><button data-t="table" class="${tab==='table'?'on':''}">Bảng tra</button><button data-t="quiz" class="${tab==='quiz'?'on':''}">Luyện tập</button></div><span class="small muted">Đã thuộc <b style="color:var(--candle)">${mast()}/${IRR.length}</b> ★</span></div>`}
  function table(){
    b.innerHTML=head()+`<input class="field" id="irQ" placeholder="Tìm động từ hoặc nghĩa tiếng Việt..." autocomplete="off" style="margin:12px 0"><div class="irr-wrap"><table class="irr-t"><thead><tr><th>V1 (nguyên mẫu)</th><th>V2 (quá khứ)</th><th>V3 (phân từ)</th><th>Nghĩa</th><th></th></tr></thead><tbody id="irB"></tbody></table></div>`;
    const fill=q=>{q=norm(q||'');$('#irB',b).innerHTML=IRR.filter(v=>!q||(v.v1+' '+v.v2+' '+v.v3).includes(q)||v.vi.toLowerCase().includes(q)).map(v=>`<tr class="${(S.irr[v.v1]||0)>=2?'m':''}"><td><b>${v.v1}</b></td><td>${v.v2}</td><td>${v.v3}</td><td class="muted">${v.vi}</td><td><button data-say="${v.v1}" aria-label="Nghe ${v.v1}">${icon('volume')}</button></td></tr>`).join('')||'<tr><td colspan="5" class="muted">Không tìm thấy.</td></tr>'};
    fill('');$('#irQ',b).oninput=e=>fill(e.target.value);
  }
  function quiz(){
    const deck=IRR.slice().sort((a,c)=>(S.irr[a.v1]||0)-(S.irr[c.v1]||0)+(Math.random()-.5)*1.5).slice(0,10);let k=0,sc=0,lock=false;
    const ok=(inp,ans)=>ans.split('/').some(a=>norm(inp)===a);
    function show(){const v=deck[k];lock=false;
      b.innerHTML=head()+`<div class="progress" style="margin-top:12px"><i style="width:${k/deck.length*100}%"></i></div><div class="card" style="text-align:center;margin-top:16px"><span class="tag">${v.vi}</span><h3 style="font-size:clamp(30px,6vw,44px);color:var(--lime);margin:10px 0">${v.v1}</h3><button class="btn sm" data-say="${v.v1}">${icon('volume')}Nghe</button></div>
       <div class="irr-q"><input class="field" id="ir2" placeholder="V2 (quá khứ đơn)" autocomplete="off" autocapitalize="off" spellcheck="false" autofocus><input class="field" id="ir3" placeholder="V3 (quá khứ phân từ)" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
       <p id="irM" style="text-align:center;min-height:24px;margin-top:12px"></p><div class="row center"><button class="btn primary" id="irC">Kiểm tra</button></div><p class="kbd" style="text-align:center;margin-top:8px">Câu ${k+1}/${deck.length} · đúng ${sc} · Enter để kiểm tra</p>`;
      setTimeout(()=>{const x=$('#ir2',b);if(x)x.focus()},40);
      const check=()=>{if(lock){k++;if(k>=deck.length)return end();return show()}
        const a=$('#ir2',b).value,c=$('#ir3',b).value,g2=ok(a,v.v2),g3=ok(c,v.v3),good=g2&&g3;lock=true;
        $('#ir2',b).style.borderColor=g2?'var(--leaf)':'var(--blood)';$('#ir3',b).style.borderColor=g3?'var(--leaf)':'var(--blood)';
        S.irr[v.v1]=good?(S.irr[v.v1]||0)+1:0;if(good)sc++;save();sfx(good?'ok':'bad');speak(`${v.v1}, ${v.v2.replace('/',', ')}, ${v.v3.replace('/',', ')}`,.85);
        $('#irM',b).innerHTML=good?`<span class="note-ok"><b>Chính xác:</b> ${v.v1} → ${v.v2} → ${v.v3}</span>`:`<span class="note-bad"><b>Đáp án:</b> ${v.v1} → ${v.v2} → ${v.v3}</span>`;
        if(!good)logMistake({q:`Chia V2 / V3 của động từ <b>${v.v1}</b> (${v.vi})`,o:shuffle([...new Set([`${v.v2} / ${v.v3}`,`${v.v1.replace(/e$/,'')}ed / ${v.v1.replace(/e$/,'')}ed`,`${v.v2} / ${v.v1}`,`${v.v1} / ${v.v2}`,`${v.v3} / ${v.v2}`])].slice(0,4)),a:-1,ex:`${v.v1} → ${v.v2} → ${v.v3}`},'Động từ bất quy tắc');
        $('#irC',b).textContent=k<deck.length-1?'Câu tiếp':'Xem kết quả'};
      $('#irC',b).onclick=check;$$('.irr-q input',b).forEach(x=>x.onkeydown=e=>{if(e.key==='Enter'){if(x.id==='ir2'&&!lock&&!$('#ir3',b).value){$('#ir3',b).focus();return}check()}});
    }
    function end(){addXP(sc*3+5,'Luyện động từ bất quy tắc');checkAch();
      b.innerHTML=head()+`<div class="result"><h3>${sc>=8?'Thuộc làu!':'Ôn tiếp nhé'}</h3><p class="score">${sc}/${deck.length} động từ đúng cả V2 và V3</p><p class="muted">Đúng 2 lần liên tiếp thì được ★ thuộc. Hiện có ${mast()}/${IRR.length} ★</p><div class="row center" style="margin-top:16px"><button class="btn primary" id="irAg">${icon('refresh')}Luyện 10 từ khác</button><button class="btn" data-close>Về trang chính</button></div></div>`;
      $('#irAg',b).onclick=quiz}
    show();
  }
  b.onclick=e=>{let x;if(x=e.target.closest('[data-t]')){tab=x.dataset.t;tab==='table'?table():quiz();return}if(x=e.target.closest('[data-say]'))speak(x.dataset.say)};
  table();return()=>{b.onclick=null};
}};
/* fix the mistake entry for verbs: find the correct option index after shuffling */
const _lm10=logMistake;logMistake=function(q,src){if(q&&q.a===-1&&q.ex){const r=q.ex.split(' → ');q.a=q.o.indexOf(`${r[1]} / ${r[2]}`)}if(q&&q.a<0)return;_lm10(q,src)};

/* ---------- backup ---------- */
VIEWS.backup={title:'Sao lưu & khôi phục',sub:'Tải tiến độ học về máy, chuyển sang trình duyệt hoặc máy khác',ic:'download',render(b){
  v10S();
  const who=typeof CUR!=='undefined'&&CUR?CUR:null;
  b.innerHTML=`<div class="stack">
   <div class="card"><h3 style="font-size:20px">${icon('download')} Tải bản sao lưu</h3><p class="muted" style="margin:6px 0 12px">Lưu toàn bộ tiến độ${who?` của <b>@${esc(who.u)}</b>`:''} (XP, chuỗi ngày, từ đã thuộc, sổ từ, sổ lỗi sai, lịch sử thi, đồ trong cửa hàng...) thành một tệp .json.</p>
    <div class="row"><button class="btn primary" id="bkDl">${icon('download')}Tải xuống tệp sao lưu</button><span class="small muted">${S.xp} XP · ${Object.keys(S.srs||{}).length} thẻ SRS · ${(S.my||[]).length} từ riêng</span></div></div>
   <div class="card"><h3 style="font-size:20px">${icon('upload')} Khôi phục từ tệp</h3><p class="muted" style="margin:6px 0 12px">Chọn tệp sao lưu Hollow Lingo. Tiến độ hiện tại${who?' của tài khoản đang đăng nhập':''} sẽ bị <b>thay thế</b>, nên hãy tải bản sao lưu trước nếu cần.</p>
    <label class="bk-drop" id="bkDrop"><input type="file" accept=".json,application/json" id="bkF" hidden>${icon('upload')}<div style="margin-top:6px">Kéo thả tệp vào đây hoặc <u>bấm để chọn tệp</u></div></label>
    <div id="bkInfo" style="margin-top:12px"></div></div></div>`;
  $('#bkDl',b).onclick=()=>{try{const data={app:'hollow-lingo',ver:10,user:who?who.u:null,t:Date.now(),state:S};
    const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`hollow-lingo-${who?who.u+'-':''}${dayKey()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
    S.flags.backup=1;save();checkAch();toast('Đã tạo bản sao lưu',a.download)}catch(e){toast('Không tạo được tệp','trình duyệt chặn tải xuống')}};
  let pending=null;
  const read=f=>{if(!f)return;if(f.size>5e6){$('#bkInfo',b).innerHTML='<p class="note-bad">Tệp quá lớn (tối đa 5 MB).</p>';return}
    const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result),st=d&&d.app==='hollow-lingo'?d.state:d;
      if(!st||typeof st!=='object'||typeof st.xp!=='number')throw 0;pending=st;
      $('#bkInfo',b).innerHTML=`<div class="mist"><b>${esc(f.name)}</b><div class="small muted" style="margin-top:4px">${d.t?'Tạo lúc '+new Date(d.t).toLocaleString('vi-VN')+' · ':''}${d.user?'tài khoản @'+esc(d.user)+' · ':''}${st.xp} XP · chuỗi ${st.streak||0} ngày · ${Object.keys(st.srs||{}).length} thẻ SRS</div></div><div class="row" style="margin-top:10px"><button class="btn warn" id="bkGo">${icon('upload')}Thay thế tiến độ hiện tại</button><button class="btn sm" id="bkNo">Hủy</button></div>`}
      catch(e){pending=null;$('#bkInfo',b).innerHTML='<p class="note-bad">Tệp không phải bản sao lưu Hollow Lingo hợp lệ.</p>'}};r.readAsText(f)};
  $('#bkF',b).onchange=e=>read(e.target.files[0]);
  const dz=$('#bkDrop',b);dz.ondragover=e=>{e.preventDefault();dz.classList.add('on')};dz.ondragleave=()=>dz.classList.remove('on');dz.ondrop=e=>{e.preventDefault();dz.classList.remove('on');read(e.dataTransfer.files[0])};
  b.onclick=e=>{if(e.target.closest('#bkNo')){pending=null;$('#bkInfo',b).innerHTML='';return}
    if(e.target.closest('#bkGo')&&pending){Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,DEF(),pending);ensureS();v10S();save();
      try{if(typeof applyTpl==='function'&&typeof campCur==='function')applyTpl(S.tpl||'halloween')}catch(err){}
      renderHome();toast('Đã khôi phục tiến độ',`${S.xp} XP`);candyBurst();pending=null;$('#bkInfo',b).innerHTML='<p class="note-ok"><b>Khôi phục thành công.</b> Tiến độ đã được cập nhật.</p>'}};
  return()=>{b.onclick=null};
}};

/* ---------- wire into home ---------- */
BOOKS.push(
 {v:'exam',ic:'clipboard',t:'Phòng thi thử',d:'Đề 20 câu trộn ngẫu nhiên: nghe, từ vựng, ngữ pháp, đọc hiểu. Có đồng hồ, chấm điểm từng kỹ năng.',m:['15 phút','Mới']},
 {v:'roleplay',ic:'chat',t:'Hội thoại tình huống',d:'Gọi cà phê, làm thủ tục sân bay, phỏng vấn thực tập IT, đi khám bệnh. Chọn hoặc nói câu trả lời.',m:['4 tình huống','Có micro']},
 {v:'irreg',ic:'verb',t:'Động từ bất quy tắc',d:`Bảng tra ${IRR.length} động từ có phát âm và chế độ luyện gõ V2, V3, ưu tiên từ bạn chưa thuộc.`,m:['Bảng tra','Luyện gõ']});
TOOLS.push(['mistakes','alert','Sổ lỗi sai'],['backup','download','Sao lưu']);
ACH.push(['exam80','Thủ khoa phòng thi','Đạt từ 80/100 trong Phòng thi thử',()=>!!S.flags.exam80,'clipboard'],
 ['talker','Giao tiếp tự tin','Hoàn hảo 5/5 ở cả 4 hội thoại tình huống',()=>RP.every(r=>S.flags['rp_'+r.id]),'chat'],
 ['verbs30','Bậc thầy chia động từ','Thuộc 30 động từ bất quy tắc',()=>IRR.filter(v=>(S.irr||{})[v.v1]>=2).length>=30,'verb'],
 ['fixer','Sửa sai không ngại','Gạch 10 câu khỏi sổ lỗi sai',()=>(S.flags.mistFix||0)>=10,'alert'],
 ['safe','Cẩn tắc vô áy náy','Tải bản sao lưu tiến độ',()=>!!S.flags.backup,'download']);
function wire10(){
  try{if(typeof renderSections==='function')renderSections();else if(typeof rebuildHome==='function')$('#books').innerHTML=BOOKS.map(x=>`<button class="book" data-open="${x.v}"><div class="seal">${icon(x.ic)}</div><h3>${x.t}</h3><p>${x.d}</p><div class="meta">${x.m.map(m=>`<span class="tag">${m}</span>`).join('')}</div></button>`).join('')}catch(e){}
  $('#tools').innerHTML=TOOLS.map(([v,i,t])=>`<button class="tool" data-open="${v}">${icon(i)}${t}</button>`).join('');
  $$('#books .book').forEach(x=>{if(['exam','roleplay','irreg'].includes(x.dataset.open)){const t=$('.tag:nth-child(2)',x);if(t&&t.textContent==='Mới')t.className='tag new'}});
  const ch=$('#chips');if(ch&&!$('[data-open="exam"]',ch))ch.insertAdjacentHTML('afterbegin',`<button class="chip" data-open="exam">${icon('clipboard')}Thi thử</button><button class="chip" data-open="roleplay">${icon('chat')}Hội thoại tình huống</button>`);
}
wire10();
const _rh10=renderHome;renderHome=function(){_rh10();try{const n=(S.mist||[]).length,t=$('#tools [data-open="mistakes"]');if(t)t.innerHTML=icon('alert')+'Sổ lỗi sai'+(n?` <span class="tag new" style="padding:1px 7px">${n}</span>`:'')}catch(e){}};
if(location.hash&&VIEWS[location.hash.slice(1)]&&['exam','roleplay','irreg','mistakes','backup'].includes(location.hash.slice(1))&&typeof CUR!=='undefined'&&CUR)open(location.hash.slice(1));
try{renderHome()}catch(e){}
