/* ===================== Hollow Lingo v6: worlds ===================== */
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Fredoka:wght@500;700&family=Orbitron:wght@600;800&display=swap">');
Object.assign(IC,{
 globe:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
 leaf:'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6',
 sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4',
 planet:'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM3.5 15.5c-1.6 2-2 3.6-1.2 4.3 1.7 1.5 8-1.4 14-6.6s9.3-11.1 7.6-12.6c-.8-.7-2.4-.3-4.3 1'
});
const TPLS=[
 {id:'halloween',n:'Halloween',d:'Lâu đài ma, bí ngô và trăng tròn. Thế giới mặc định, luôn mở.',lv:1,price:0,ic:'ghost'},
 {id:'forest',n:'Rừng cổ tích',d:'Cây cổ thụ có nhà trên cây, đom đóm và nấm phát sáng.',lv:2,price:60,ic:'leaf'},
 {id:'angel',n:'Thiên đường',d:'Đền thờ trên mây, lông vũ rơi và ánh hoàng hôn vàng.',lv:4,price:150,ic:'sun'},
 {id:'hell',n:'Địa ngục',d:'Lâu đài quỷ, sông dung nham và tàn lửa bay ngược trời.',lv:6,price:220,ic:'flame'},
 {id:'space',n:'Vũ trụ',d:'Hành tinh có vành đai, sao băng và tên lửa trên mặt trăng.',lv:8,price:300,ic:'planet'}
];
const TW=(rows)=>rows.map(([w,ipa,p,vi,ex])=>({w,ipa,p,vi,ex}));
const TCFG={
 halloween:{booksEb:'Sách phép · học truyền thống',gamesEb:'Hầm trò chơi · minigame',event:'Trick or Treat',boss:'Chúa tể Bóng đêm',bossBg:['#140a16','#1f0710','#2a0608','#060406'],aura:'200,20,30',ember:'255,110,60',tint:null,pet:null},
 forest:{booksEb:'Thư viện gốc cây · học truyền thống',gamesEb:'Khu rừng trò chơi · minigame',event:'Lễ hội Đom Đóm',boss:'Thần Cây Cổ Thụ',bossBg:['#0e2419','#123020','#1a3a12','#040a06'],aura:'120,220,90',ember:'220,255,140',tint:'#9fe07a',
  pet:{col:'#cdeec0',acc:'<path d="M40 8 q-3 -9 5 -12 q2 8 -5 12z" fill="#6fbf5a"/><path d="M40 8 q3 -8 -4 -11" stroke="#3f7a2e" stroke-width="2" fill="none"/>'},
  evIcon:'<path d="M12 52 C12 24 30 10 54 10 C54 34 40 52 12 52Z" fill="#6fbf5a"/><path d="M14 50 L46 18" stroke="#2f6b2a" stroke-width="3"/><circle cx="48" cy="48" r="5" fill="#f3ff9a"/>',
  skins:{ghost:['Firefly Catcher','Bắt đom đóm chữ','Gõ đúng từ trên con đom đóm trước khi nó rơi xuống suối.'],hangman:['Magic Apple','Đoán chữ táo thần','Đoán từng chữ cái trước khi quả táo thần bị nguyền.'],memory:['Leaf Match','Lật lá ghép đôi','Ghép từ với nghĩa dưới những chiếc lá rừng.'],scramble:['Druid Brew','Nồi thảo dược','Nhặt chữ trong nồi thuốc thảo mộc để ghép thành từ.'],rush:['Forest Rush','Đua cùng gió rừng','Trả lời liên tục trong 60 giây, chuỗi đúng nhân điểm.'],smash:['Apple Bop','Đập táo sai chính tả','Đập những quả táo mang chữ viết sai, tha quả viết đúng.'],boss:['Ancient Treant','Đấu Thần Cây Cổ Thụ','Trả lời đúng để tung phép. Thần cây mạnh dần qua 3 giai đoạn.']},
  words:TW([['meadow','/ˈmed.əʊ/','n','đồng cỏ','Wild flowers grow in the meadow.'],['stream','/striːm/','n','dòng suối','We drank water from a cold stream.'],['moss','/mɒs/','n','rêu','Soft moss covers the old stones.'],['mushroom','/ˈmʌʃ.ruːm/','n','cây nấm',"Never eat a mushroom you don't know."],['firefly','/ˈfaɪə.flaɪ/','n','con đom đóm','A firefly glowed in the dark.'],['owl','/aʊl/','n','con cú','An owl hooted from the tall pine.'],['deer','/dɪər/','n','con hươu','A young deer ran across the path.'],['blossom','/ˈblɒs.əm/','v','nở hoa','The cherry trees blossom in spring.'],['canopy','/ˈkæn.ə.pi/','n','tán rừng','Sunlight barely passed through the canopy.'],['trail','/treɪl/','n','đường mòn','Follow the trail to the lake.'],['rustle','/ˈrʌs.əl/','v','xào xạc','The leaves rustled in the wind.'],['bark','/bɑːk/','n','vỏ cây','The bark of this tree is very rough.'],['acorn','/ˈeɪ.kɔːn/','n','quả sồi','The squirrel hid an acorn under a rock.'],['squirrel','/ˈskwɪr.əl/','n','con sóc','A squirrel jumped from branch to branch.'],['fern','/fɜːn/','n','cây dương xỉ','Ferns grow well in the shade.'],['breeze','/briːz/','n','làn gió nhẹ','A cool breeze came from the river.'],['dew','/djuː/','n','sương sớm','The grass was wet with morning dew.'],['cottage','/ˈkɒt.ɪdʒ/','n','nhà tranh nhỏ','An old woman lived in a tiny cottage.'],['enchanted','/ɪnˈtʃɑːn.tɪd/','adj','bị phù phép','They walked into an enchanted forest.'],['peaceful','/ˈpiːs.fəl/','adj','yên bình','The lake was calm and peaceful.'],['wildlife','/ˈwaɪld.laɪf/','n','động vật hoang dã','We must protect the wildlife here.'],['explore','/ɪkˈsplɔːr/','v','khám phá',"Let's explore the hidden valley."],['shelter','/ˈʃel.tər/','n','nơi trú ẩn','We found shelter under a big rock.'],['glimmer','/ˈɡlɪm.ər/','v','le lói','Lights glimmer between the trees.'],['nest','/nest/','n','tổ chim','Two small eggs lay in the nest.'],['thunder','/ˈθʌn.dər/','n','tiếng sấm','Thunder rolled over the hills.']])},
 angel:{booksEb:'Thánh thư · học truyền thống',gamesEb:'Vườn mây · minigame',event:'Đêm Thánh Ca',boss:'Thiên thần sa ngã',bossBg:['#241d48','#2e1f4a','#3a1f3a','#0c0a1a'],aura:'255,215,130',ember:'255,240,200',tint:'#ffe7a8',
  pet:{col:'#fff6dc',acc:'<ellipse cx="40" cy="2" rx="13" ry="4" fill="none" stroke="#f6cf45" stroke-width="3"/><path d="M12 44 C2 36 -2 46 2 54 C6 50 10 52 14 54Z M68 44 C78 36 82 46 78 54 C74 50 70 52 66 54Z" fill="#fff"/>'},
  evIcon:'<ellipse cx="32" cy="14" rx="14" ry="5" fill="none" stroke="#ffd36e" stroke-width="4"/><path d="M30 30 C18 20 6 26 4 40 C14 35 20 41 30 45Z M34 30 C46 20 58 26 60 40 C50 35 44 41 34 45Z" fill="#fff4dc"/><circle cx="32" cy="40" r="7" fill="#ffe08a"/>',
  skins:{ghost:['Falling Feathers','Hứng lông vũ','Gõ đúng từ trên chiếc lông vũ trước khi nó chạm mặt đất.'],hangman:['Golden Orb','Đoán chữ quả cầu vàng','Đoán từng chữ cái trước khi quả cầu thần tắt sáng.'],memory:['Cloud Match','Lật mây ghép đôi','Ghép từ với nghĩa ẩn sau những đám mây.'],scramble:['Holy Spring','Suối nguồn chữ','Nhặt chữ từ dòng suối thiêng để ghép thành từ.'],rush:['Heaven Rush','Đua cùng ánh sáng','Trả lời liên tục trong 60 giây, chuỗi đúng nhân điểm.'],smash:['Orb Pop','Chọc cầu sai chính tả','Chọc vỡ những quả cầu mang chữ viết sai, tha quả viết đúng.'],boss:['Fallen Angel','Đấu Thiên thần sa ngã','Trả lời đúng để tung phép thánh. Ba giai đoạn, càng về sau càng khó.']},
  words:TW([['halo','/ˈheɪ.ləʊ/','n','vầng hào quang','The angel wore a golden halo.'],['wing','/wɪŋ/','n','đôi cánh','She spread her white wings and flew.'],['heaven','/ˈhev.ən/','n','thiên đường','The clouds looked like the gates of heaven.'],['feather','/ˈfeð.ər/','n','lông vũ','A white feather floated down slowly.'],['harmony','/ˈhɑː.mə.ni/','n','sự hòa hợp','The birds sang in perfect harmony.'],['grace','/ɡreɪs/','n','sự duyên dáng','She moved with great grace.'],['kindness','/ˈkaɪnd.nəs/','n','lòng tốt','Your kindness made my day.'],['gentle','/ˈdʒen.təl/','adj','dịu dàng','He spoke in a gentle voice.'],['pray','/preɪ/','v','cầu nguyện','They pray for peace every night.'],['bless','/bles/','v','ban phước','May the stars bless your journey.'],['miracle','/ˈmɪr.ə.kəl/','n','phép màu','It was a miracle that nobody was hurt.'],['peace','/piːs/','n','hòa bình','We all want peace in the world.'],['radiant','/ˈreɪ.di.ənt/','adj','rạng rỡ','Her smile was radiant.'],['cloud','/klaʊd/','n','đám mây','A small cloud covered the sun.'],['glory','/ˈɡlɔː.ri/','n','vinh quang','The sunset filled the sky with glory.'],['eternal','/ɪˈtɜː.nəl/','adj','vĩnh cửu','They promised eternal friendship.'],['forgive','/fəˈɡɪv/','v','tha thứ','Please forgive me for being late.'],['hope','/həʊp/','n','hy vọng','Never lose hope.'],['guardian','/ˈɡɑː.di.ən/','n','người bảo hộ','Every child needs a guardian angel.'],['serene','/səˈriːn/','adj','thanh bình','The lake looked serene at dawn.'],['hymn','/hɪm/','n','bài thánh ca','The choir sang a beautiful hymn.'],['pure','/pjʊər/','adj','tinh khiết','The water here is pure and cold.'],['sacred','/ˈseɪ.krɪd/','adj','thiêng liêng','This mountain is sacred to the villagers.'],['gratitude','/ˈɡræt.ɪ.tʃuːd/','n','lòng biết ơn','She smiled with gratitude.'],['mercy','/ˈmɜː.si/','n','lòng thương xót','The king showed mercy to the thief.'],['shine','/ʃaɪn/','v','tỏa sáng','The stars shine brightly tonight.']])},
 hell:{booksEb:'Sách cấm · học truyền thống',gamesEb:'Lò luyện ngục · minigame',event:'Lễ hội Lửa',boss:'Quỷ Vương',bossBg:['#2a0806','#3a0a05','#4a0c02','#0a0201'],aura:'255,80,20',ember:'255,150,50',tint:'#ff8a5a',
  pet:{col:'#ffb39a',acc:'<path d="M24 16 Q18 2 26 -2 Q26 8 30 12Z M56 16 Q62 2 54 -2 Q54 8 50 12Z" fill="#8a1a0a"/><path d="M66 66 q10 4 8 -8 l4 2 -2 -6 -5 3 q2 8 -6 7z" fill="#8a1a0a"/>'},
  evIcon:'<path d="M32 4 C40 18 52 24 50 40 C48 54 38 60 32 60 C22 60 12 52 14 38 C16 28 24 26 24 16 C30 22 30 28 32 30 C36 22 34 12 32 4Z" fill="#ff6a2b"/><path d="M32 30 C38 38 42 44 38 52 C36 56 28 56 26 50 C24 44 30 40 32 30Z" fill="#ffd24a"/>',
  skins:{ghost:['Imp Typer','Đuổi quỷ lửa','Gõ đúng từ trên con quỷ lửa trước khi nó rơi xuống dung nham.'],hangman:['Lava Skull','Đoán chữ đầu lâu','Đoán từng chữ cái trước khi đầu lâu dung nham bốc cháy.'],memory:['Brimstone Match','Lật đá lưu huỳnh','Ghép từ với nghĩa dưới những phiến đá nóng.'],scramble:['Hellfire Brew','Vạc lửa địa ngục','Nhặt chữ từ vạc lửa để ghép thành từ.'],rush:['Inferno Rush','Chạy khỏi biển lửa','Trả lời liên tục trong 60 giây, chuỗi đúng nhân điểm.'],smash:['Skull Smash','Đập đầu lâu chính tả','Đập những đầu lâu mang chữ viết sai, tha cái viết đúng.'],boss:['Demon King','Đấu Quỷ Vương','Trả lời đúng để tung phép. Quỷ Vương nổi giận qua 3 giai đoạn.']},
  words:TW([['flame','/fleɪm/','n','ngọn lửa','A blue flame danced in the dark.'],['ash','/æʃ/','n','tro tàn','The village was covered in ash.'],['lava','/ˈlɑː.və/','n','dung nham','Hot lava flowed down the mountain.'],['demon','/ˈdiː.mən/','n','con quỷ','The demon laughed in the shadows.'],['torment','/ˈtɔː.ment/','n','sự dày vò','The noise was a real torment.'],['furnace','/ˈfɜː.nɪs/','n','lò lửa','It was as hot as a furnace.'],['scorch','/skɔːtʃ/','v','thiêu cháy','The sun scorched the dry grass.'],['sulfur','/ˈsʌl.fər/','n','lưu huỳnh','The air smelled of sulfur.'],['chain','/tʃeɪn/','n','xiềng xích','The gate was locked with a heavy chain.'],['wicked','/ˈwɪk.ɪd/','adj','độc ác','The wicked king hated everyone.'],['sin','/sɪn/','n','tội lỗi','Lying is a sin in many old stories.'],['punish','/ˈpʌn.ɪʃ/','v','trừng phạt','The teacher did not punish him.'],['blaze','/bleɪz/','n','đám cháy lớn','Firefighters fought the blaze all night.'],['cruel','/ˈkruː.əl/','adj','tàn nhẫn','It was a cruel joke.'],['volcano','/vɒlˈkeɪ.nəʊ/','n','núi lửa','The volcano erupted last year.'],['smoke','/sməʊk/','n','khói','Black smoke rose from the chimney.'],['trap','/træp/','n','cái bẫy','The hero fell into a trap.'],['escape','/ɪˈskeɪp/','v','trốn thoát','They tried to escape from the castle.'],['fierce','/fɪəs/','adj','dữ dội','A fierce wind broke the windows.'],['greed','/ɡriːd/','n','lòng tham','His greed made him lonely.'],['curse','/kɜːs/','n','lời nguyền','The witch put a curse on the prince.'],['abyss','/əˈbɪs/','n','vực thẳm','He looked down into the dark abyss.'],['doom','/duːm/','n','số phận bi thảm','The ship sailed towards its doom.'],['ember','/ˈem.bər/','n','than hồng','A single ember was still glowing.'],['horn','/hɔːn/','n','cái sừng','The demon had two curved horns.'],['burden','/ˈbɜː.dən/','n','gánh nặng',"Don't carry this burden alone."]])},
 space:{booksEb:'Trạm dữ liệu · học truyền thống',gamesEb:'Bãi phóng · minigame',event:'Mưa Sao Băng',boss:'Thực thể Hư vô',bossBg:['#0c0f2e','#160f3a','#241040','#02030c'],aura:'120,160,255',ember:'190,210,255',tint:'#9fc4ff',
  pet:{col:'#d7e6ff',acc:'<circle cx="40" cy="40" r="34" fill="rgba(180,220,255,.18)" stroke="#bfe0ff" stroke-width="2"/><path d="M40 6 v-6" stroke="#bfe0ff" stroke-width="2"/><circle cx="40" cy="-2" r="3" fill="#ff8fd0"/>'},
  evIcon:'<circle cx="32" cy="32" r="16" fill="#b58cff"/><ellipse cx="32" cy="34" rx="28" ry="8" fill="none" stroke="#ffd36e" stroke-width="3" transform="rotate(-18 32 34)"/><circle cx="52" cy="10" r="3" fill="#fff"/>',
  skins:{ghost:['Meteor Typer','Bắn thiên thạch','Gõ đúng từ trên thiên thạch trước khi nó lao xuống trạm.'],hangman:['Lost Planet','Đoán chữ hành tinh','Đoán từng chữ cái trước khi hành tinh trôi vào hố đen.'],memory:['Star Match','Lật sao ghép đôi','Ghép từ với nghĩa ẩn sau các vì sao.'],scramble:['Fusion Core','Lõi hợp nhất chữ','Nhặt chữ trong lõi năng lượng để ghép thành từ.'],rush:['Warp Rush','Tốc độ ánh sáng','Trả lời liên tục trong 60 giây, chuỗi đúng nhân điểm.'],smash:['Planet Pop','Phá hành tinh sai chính tả','Phá những hành tinh mang chữ viết sai, tha hành tinh viết đúng.'],boss:['Void Entity','Đấu Thực thể Hư vô','Trả lời đúng để bắn tia năng lượng. Ba giai đoạn, càng về sau càng khó.']},
  words:TW([['orbit','/ˈɔː.bɪt/','v','quay quanh quỹ đạo','The moon orbits the Earth.'],['galaxy','/ˈɡæl.ək.si/','n','thiên hà','Our galaxy is called the Milky Way.'],['comet','/ˈkɒm.ɪt/','n','sao chổi','A bright comet crossed the sky.'],['gravity','/ˈɡræv.ə.ti/','n','trọng lực','Gravity keeps us on the ground.'],['astronaut','/ˈæs.trə.nɔːt/','n','phi hành gia','The astronaut waved from the window.'],['planet','/ˈplæn.ɪt/','n','hành tinh','Mars is a red planet.'],['meteor','/ˈmiː.ti.ər/','n','sao băng','We saw a meteor last night.'],['rocket','/ˈrɒk.ɪt/','n','tên lửa','The rocket flew into space.'],['launch','/lɔːntʃ/','v','phóng','They will launch the satellite tomorrow.'],['telescope','/ˈtel.ɪ.skəʊp/','n','kính thiên văn','I looked at Saturn through a telescope.'],['universe','/ˈjuː.nɪ.vɜːs/','n','vũ trụ','The universe is full of mysteries.'],['satellite','/ˈsæt.əl.aɪt/','n','vệ tinh','A satellite sends us weather pictures.'],['crater','/ˈkreɪ.tər/','n','miệng hố','The moon has many craters.'],['oxygen','/ˈɒk.sɪ.dʒən/','n','khí oxy','Astronauts need oxygen to breathe.'],['alien','/ˈeɪ.li.ən/','n','người ngoài hành tinh','The film is about a friendly alien.'],['eclipse','/ɪˈklɪps/','n','hiện tượng nhật thực','Everyone watched the solar eclipse.'],['nebula','/ˈneb.jə.lə/','n','tinh vân','A nebula is a cloud of gas and dust.'],['float','/fləʊt/','v','trôi lơ lửng','Things float inside the space station.'],['distant','/ˈdɪs.tənt/','adj','xa xôi','We received a signal from a distant star.'],['discover','/dɪˈskʌv.ər/','v','khám phá','Scientists discover new planets every year.'],['signal','/ˈsɪɡ.nəl/','n','tín hiệu','The radio lost its signal.'],['mission','/ˈmɪʃ.ən/','n','nhiệm vụ','The mission to the moon was a success.'],['spacecraft','/ˈspeɪs.krɑːft/','n','tàu vũ trụ','The spacecraft landed safely.'],['infinite','/ˈɪn.fɪ.nət/','adj','vô tận','Space seems infinite.'],['asteroid','/ˈæs.tər.ɔɪd/','n','tiểu hành tinh','A huge asteroid passed near the Earth.'],['lunar','/ˈluː.nər/','adj','thuộc mặt trăng','They studied lunar rocks in the lab.']])}
};
const tplC=()=>TCFG[(typeof S!=='undefined'&&S&&S.tpl)||'halloween']||TCFG.halloween;

/* ---------- base words per world ---------- */
WORDS.forEach(w=>{if(!w.my&&!w.g&&!w.pk&&!w.base)w.base='halloween'});
TCFG.halloween.words=WORDS.filter(w=>w.base==='halloween').map(w=>({w:w.w,ipa:w.ipa,p:w.p,vi:w.vi,ex:w.ex}));
function setBase(id){for(let i=WORDS.length-1;i>=0;i--)if(WORDS[i].base)WORDS.splice(i,1);WORDS.unshift(...TCFG[id].words.filter(x=>!WORDS.some(y=>y.w===x.w)).map(x=>({...x,base:id})))}

/* ---------- scene renderers ---------- */
function mkL(W,H){const d=Math.min(2,devicePixelRatio||1),c=document.createElement('canvas');c.width=Math.max(1,W*d);c.height=Math.max(1,H*d);const g=c.getContext('2d');g.scale(d,d);return{c,g}}
const glowAt=(g,x,y,r,col)=>{if(r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
const disc=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,Math.max(.1,r),0,7);g.fill()};
function ridge2(g,W,H,base,amp,col,R){g.fillStyle=col;g.beginPath();g.moveTo(0,H);const p1=R()*6,p2=R()*6;for(let x=0;x<=W+20;x+=20)g.lineTo(x,base-Math.sin(x/W*5+p1)*amp-Math.sin(x/W*13+p2)*amp*.35);g.lineTo(W,H);g.fill()}
function skyFill(g,W,H,stops){const gr=g.createLinearGradient(0,0,0,H);stops.forEach(([k,c])=>gr.addColorStop(k,c));g.fillStyle=gr;g.fillRect(0,0,W,H)}
const parts=(R,n,f)=>[...Array(n)].map(()=>f(R));
function pine(g,x,y,h,col){g.fillStyle=col;g.fillRect(x-h*.03,y-h*.25,h*.06,h*.25);for(let i=0;i<4;i++){const ty=y-h*.16-i*h*.19,w=h*(.34-i*.065);g.beginPath();g.moveTo(x-w,ty);g.lineTo(x,ty-h*.32);g.lineTo(x+w,ty);g.fill()}}
function cloud(g,x,y,s,col){g.fillStyle=col;[[0,0,60],[-55,10,42],[55,12,45],[-95,24,30],[95,26,32],[-25,-28,40],[30,-24,38]].forEach(([dx,dy,r])=>{g.beginPath();g.arc(x+dx*s,y+dy*s,r*s,0,7);g.fill()});g.beginPath();g.ellipse(x,y+30*s,120*s,22*s,0,0,7);g.fill()}
const SCENES={
 halloween:{build(W,H){const L=mkL(W,H),g=L.g,R=rng32(3);skyFill(g,W,H,[[0,'#363b2b'],[.6,'#7a835b'],[1,'#a3ab7c']]);const mx=W*.78,my=H*.3,mr=Math.min(W,H)*.22;glowAt(g,mx,my,mr*2.2,'rgba(232,240,186,.3)');disc(g,mx,my,mr,'#e7eebf');
   ridge2(g,W,H,H*.74,H*.03,'#4c5239',R);ridge2(g,W,H,H*.82,H*.02,'#33372a',R);const cx=W*.72,gy=H*.95,s=H/900;g.fillStyle='#15151d';g.fillRect(cx-160*s,gy-330*s,320*s,330*s);g.beginPath();g.moveTo(cx-195*s,gy-326*s);g.lineTo(cx,gy-480*s);g.lineTo(cx+195*s,gy-326*s);g.fill();g.fillRect(cx+150*s,gy-560*s,104*s,560*s);g.beginPath();g.moveTo(cx+132*s,gy-556*s);g.lineTo(cx+202*s,gy-760*s);g.lineTo(cx+272*s,gy-556*s);g.fill();
   g.fillStyle='#f6cf45';[[-110,-270],[-45,-270],[45,-270],[110,-270],[202,-420],[-110,-150],[110,-150]].forEach(([x,y])=>g.fillRect(cx+x*s-14*s,gy+y*s-26*s,28*s,52*s));g.fillStyle='#15151d';g.fillRect(0,H*.92,W,H*.08);return L},
  frame(c,W,H,t,L){c.drawImage(L.c,0,0,W,H)}},
 forest:{build(W,H){const L=mkL(W,H),g=L.g,R=rng32(21),nar=W<760,s=(H/900)*(nar?.72:1);L.lights=[];
   skyFill(g,W,H,[[0,'#0b2223'],[.55,'#24584a'],[1,'#7fb08f']]);
   const mx=nar?W*.76:W*.8,my=H*.2,mr=Math.min(W,H)*.11;glowAt(g,mx,my,mr*3.4,'rgba(233,245,208,.32)');disc(g,mx,my,mr,'#eef7da');L.sun=[mx,my];
   ridge2(g,W,H,H*.6,H*.05,'#2d6152',R);for(let i=0;i<28;i++)pine(g,R()*W,H*.68+R()*H*.05,H*(.17+R()*.12),'#21503f');
   ridge2(g,W,H,H*.74,H*.03,'#1a4234',R);for(let i=0;i<16;i++)pine(g,R()*W,H*.82+R()*H*.04,H*(.26+R()*.16),'#133227');
   const cx=nar?W*.8:W*.74,gy=H*.95;
   g.fillStyle='#0e2419';g.beginPath();g.moveTo(cx-130*s,gy);g.quadraticCurveTo(cx-60*s,gy-60*s,cx-58*s,gy-200*s);g.lineTo(cx-46*s,gy-540*s);g.lineTo(cx+52*s,gy-540*s);g.lineTo(cx+62*s,gy-200*s);g.quadraticCurveTo(cx+72*s,gy-60*s,cx+150*s,gy);g.fill();
   g.strokeStyle='#0e2419';g.lineCap='round';[[-40,-430,-230,-560,22],[40,-420,240,-540,22],[-20,-500,-120,-700,16],[30,-480,150,-700,16]].forEach(([a,b2,c2,d,w])=>{g.lineWidth=w*s;g.beginPath();g.moveTo(cx+a*s,gy+b2*s);g.quadraticCurveTo(cx+(a+c2)*s/2,gy+(b2-40)*s,cx+c2*s,gy+d*s);g.stroke()});
   [[0,-660,190],[-175,-575,140],[180,-585,150],[-95,-790,145],[110,-770,155],[-270,-490,90],[275,-500,100]].forEach(([dx,dy,r])=>disc(g,cx+dx*s,gy+dy*s,r*s,'#0f2a1f'));
   [[-30,-700,120],[-200,-600,80],[150,-630,90],[-110,-820,80]].forEach(([dx,dy,r])=>disc(g,cx+dx*s,gy+dy*s,r*s,'rgba(40,90,60,.35)'));
   [[-12,-330,28],[24,-455,22]].forEach(([dx,dy,r])=>{const x=cx+dx*s,y=gy+dy*s;disc(g,x,y,(r+5)*s,'#2a1a0e');disc(g,x,y,r*s,'#ffd36e');g.strokeStyle='#2a1a0e';g.lineWidth=4*s;g.beginPath();g.moveTo(x-r*s,y);g.lineTo(x+r*s,y);g.moveTo(x,y-r*s);g.lineTo(x,y+r*s);g.stroke();L.lights.push([x,y,r*s])});
   g.fillStyle='#2a1a0e';g.beginPath();g.moveTo(cx-36*s,gy-8*s);g.lineTo(cx-36*s,gy-80*s);g.arc(cx,gy-80*s,36*s,Math.PI,0);g.lineTo(cx+36*s,gy-8*s);g.fill();g.fillStyle='#ffcf6a';g.beginPath();g.moveTo(cx-28*s,gy-8*s);g.lineTo(cx-28*s,gy-80*s);g.arc(cx,gy-80*s,28*s,Math.PI,0);g.lineTo(cx+28*s,gy-8*s);g.fill();L.lights.push([cx,gy-60*s,50*s]);
   const lx=cx+215*s,ly=gy-450*s;g.strokeStyle='#0e2419';g.lineWidth=2*s;g.beginPath();g.moveTo(lx,ly-60*s);g.lineTo(lx,ly);g.stroke();g.fillStyle='#ffe08a';g.fillRect(lx-9*s,ly,18*s,24*s);L.lights.push([lx,ly+12*s,16*s]);
   pine(g,W*.01,H*1.03,H*.72,'#0a1d15');pine(g,W*1,H*1.05,H*.6,'#0a1d15');
   g.fillStyle='#0a1a12';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+30;x+=30)g.lineTo(x,H*.91+Math.sin(x*.012)*8);g.lineTo(W,H);g.fill();
   for(let x=0;x<W;x+=5){const h=5+R()*14;g.beginPath();g.moveTo(x,H);g.lineTo(x+2+R()*3,H*.9-h);g.lineTo(x+5,H);g.fill()}
   L.mush=[];for(let i=0;i<(nar?5:11);i++){const x=W*(.05+.9*R()),y=H*(.94+R()*.04),m=(.6+R()*.8)*(H/900),col=R()<.5?'127,243,224':'255,158,216';g.fillStyle='#e8f3e0';g.fillRect(x-3*m,y-16*m,6*m,16*m);g.fillStyle=`rgb(${col})`;g.beginPath();g.ellipse(x,y-16*m,14*m,9*m,0,Math.PI,0);g.fill();L.mush.push([x,y-14*m,m,col])}
   L.fl=parts(R,44,R=>[R(),.35+R()*.6,R()*6,.4+R()*.8]);L.lv=parts(R,16,R=>[R(),R(),R()*6,.5+R()]);return L},
  frame(c,W,H,t,L){c.drawImage(L.c,0,0,W,H);
   c.save();c.globalAlpha=.07;c.fillStyle='#f4ffe0';const[sx,sy]=L.sun;for(let i=0;i<6;i++){const a=1.95+i*.13+Math.sin(t*.2+i)*.02;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+Math.cos(a)*H*2,sy+Math.sin(a)*H*2);c.lineTo(sx+Math.cos(a+.04)*H*2,sy+Math.sin(a+.04)*H*2);c.fill()}c.restore();
   L.lights.forEach(([x,y,r])=>glowAt(c,x,y,r*3.4,`rgba(255,210,110,${.2+.07*Math.sin(t*3+x)})`));
   L.mush.forEach(([x,y,m,col])=>glowAt(c,x,y,42*m,`rgba(${col},${.28+.12*Math.sin(t*1.5+x)})`));
   for(const[bx,by,p,v]of L.fl){const x=bx*W+Math.sin(t*.35*v+p)*60,y=by*H+Math.cos(t*.5*v+p)*28,a=Math.max(0,Math.sin(t*1.8*v+p));glowAt(c,x,y,10,`rgba(230,255,120,${a*.45})`);disc(c,x,y,1.8,`rgba(250,255,190,${a})`)}
   for(const[bx,by,p,v]of L.lv){const x=((bx*W+t*18*v+Math.sin(t+p)*30)%(W+40))-20,y=((by*H+t*34*v)%(H+40))-20;c.save();c.translate(x,y);c.rotate(t*v+p);c.fillStyle=p>3?'rgba(214,150,60,.85)':'rgba(140,200,90,.85)';c.beginPath();c.ellipse(0,0,6,3,0,0,7);c.fill();c.restore()}
   for(let i=0;i<3;i++){const y=H*(.8+i*.05),x=((t*(8+i*4)+i*400)%(W+800))-400,gr=c.createRadialGradient(x,y,0,x,y,W*.35);gr.addColorStop(0,'rgba(200,240,210,.09)');gr.addColorStop(1,'rgba(200,240,210,0)');c.fillStyle=gr;c.beginPath();c.ellipse(x,y,W*.35,H*.05,0,0,7);c.fill()}}},
 angel:{build(W,H){const L=mkL(W,H),g=L.g,R=rng32(33),nar=W<760,s=(H/900)*(nar?.7:1),k=H/900;L.lights=[];
   skyFill(g,W,H,[[0,'#2a2658'],[.5,'#7a63a6'],[.85,'#e4a9a0'],[1,'#f0bf96']]);
   const sx=nar?W*.76:W*.73,sy=H*.48;L.sun=[sx,sy];glowAt(g,sx,sy,Math.min(W,H)*.9,'rgba(255,236,200,.5)');disc(g,sx,sy,Math.min(W,H)*.07,'#fff3dc');
   for(let i=0;i<10;i++)cloud(g,R()*W,H*(.52+R()*.12),(.5+R()*.4)*k,'rgba(232,196,214,.42)');
   const cx=sx,gy=H*.86;glowAt(g,cx,gy-260*s,430*s,'rgba(255,240,200,.45)');cloud(g,cx,gy+18*s,2.5*s,'#fbeee8');
   g.fillStyle='#efe2c2';g.beginPath();g.arc(cx,gy-430*s,128*s,Math.PI,0);g.fill();g.strokeStyle='#d6c393';g.lineWidth=2*s;for(let i=1;i<6;i++){const a=Math.PI+i*Math.PI/6;g.beginPath();g.moveTo(cx,gy-430*s-128*s*.98);g.quadraticCurveTo(cx+Math.cos(a)*128*s*.7,gy-430*s+Math.sin(a)*128*s*.7,cx+Math.cos(a)*128*s,gy-430*s+Math.sin(a)*128*s);g.stroke()}
   g.strokeStyle='#e9d9b0';g.lineWidth=5*s;g.beginPath();g.moveTo(cx,gy-558*s);g.lineTo(cx,gy-630*s);g.stroke();L.star=[cx,gy-645*s];L.halo=[cx,gy-700*s,s];
   g.fillStyle='#e9dcbc';g.fillRect(cx-260*s,gy-30*s,520*s,30*s);g.fillStyle='#f3e8cc';g.fillRect(cx-232*s,gy-56*s,464*s,26*s);g.fillRect(cx-206*s,gy-78*s,412*s,22*s);
   g.fillStyle='#fff6d8';g.beginPath();g.moveTo(cx-34*s,gy-78*s);g.lineTo(cx-34*s,gy-215*s);g.arc(cx,gy-215*s,34*s,Math.PI,0);g.lineTo(cx+34*s,gy-78*s);g.fill();L.lights.push([cx,gy-170*s,70*s]);
   for(let i=0;i<6;i++){const x=cx-170*s+i*68*s;if(i===2||i===3){}g.fillStyle='#f5ebd2';g.fillRect(x-13*s,gy-300*s,26*s,222*s);g.strokeStyle='#d8c79e';g.lineWidth=1.5*s;for(let f=-1;f<=1;f++){g.beginPath();g.moveTo(x+f*6*s,gy-296*s);g.lineTo(x+f*6*s,gy-82*s);g.stroke()}g.fillStyle='#efe2c2';g.fillRect(x-19*s,gy-312*s,38*s,13*s)}
   g.fillStyle='#efe2c2';g.fillRect(cx-218*s,gy-342*s,436*s,30*s);g.fillStyle='#f5ebd2';g.beginPath();g.moveTo(cx-235*s,gy-342*s);g.lineTo(cx,gy-432*s);g.lineTo(cx+235*s,gy-342*s);g.fill();g.strokeStyle='#d8c79e';g.lineWidth=2*s;g.beginPath();g.moveTo(cx-190*s,gy-350*s);g.lineTo(cx,gy-418*s);g.lineTo(cx+190*s,gy-350*s);g.closePath();g.stroke();
   for(let i=0;i<9;i++)cloud(g,R()*W,H*(.82+R()*.08),(.8+R()*.6)*k,'rgba(250,228,238,.88)');
   for(let x=-40;x<W+120;x+=150*k)cloud(g,x+R()*40,H*(.98+R()*.03),(1.3+R()*.6)*k,'#fff4ef');
   L.fe=parts(R,16,R=>[R(),R(),R()*6,.5+R()*.8]);L.sp=parts(R,70,R=>[R(),R()*.75,R()*6,.5+R()*2]);L.wi=parts(R,4,R=>[R(),.3+R()*.4,.5+R()]);return L},
  frame(c,W,H,t,L){c.drawImage(L.c,0,0,W,H);const[sx,sy]=L.sun;
   c.save();c.translate(sx,sy);c.rotate(t*.02);c.fillStyle='rgba(255,244,214,.05)';for(let i=0;i<14;i++){c.rotate(Math.PI*2/14);c.beginPath();c.moveTo(0,0);c.lineTo(H*1.6,-H*.09);c.lineTo(H*1.6,H*.09);c.fill()}c.restore();
   for(const[bx,by,v]of L.wi){const x=((bx*W+t*9*v)%(W+600))-300,y=by*H;c.fillStyle='rgba(255,236,246,.22)';c.beginPath();c.ellipse(x,y,220,14,0,0,7);c.fill()}
   const[hx,hy,s]=L.halo;glowAt(c,hx,hy,90*s,`rgba(255,224,138,${.35+.15*Math.sin(t*2)})`);c.strokeStyle=`rgba(255,224,138,${.75+.2*Math.sin(t*2)})`;c.lineWidth=6*s;c.beginPath();c.ellipse(hx,hy+Math.sin(t*1.4)*6*s,62*s,15*s,0,0,7);c.stroke();
   const[stx,sty]=L.star;glowAt(c,stx,sty,40*s,'rgba(255,240,180,.7)');disc(c,stx,sty,7*s,'#fffbe8');
   L.lights.forEach(([x,y,r])=>glowAt(c,x,y,r*2.2,`rgba(255,246,214,${.35+.1*Math.sin(t*2.5)})`));
   for(const[bx,by,p,v]of L.sp){const a=Math.max(0,Math.sin(t*v+p));disc(c,bx*W,by*H,1.3,`rgba(255,250,230,${a*.9})`)}
   for(const[bx,by,p,v]of L.fe){const x=((bx*W+Math.sin(t*.8*v+p)*50)%W+W)%W,y=((by*H+t*22*v)%(H+60))-30;c.save();c.translate(x,y);c.rotate(Math.sin(t*1.2*v+p)*.8);c.fillStyle='rgba(255,255,255,.88)';c.beginPath();c.moveTo(0,-12);c.quadraticCurveTo(7,-4,1,12);c.quadraticCurveTo(-6,-2,0,-12);c.fill();c.strokeStyle='rgba(220,200,170,.7)';c.lineWidth=.8;c.beginPath();c.moveTo(0,-12);c.lineTo(.6,14);c.stroke();c.restore()}}},
 hell:{build(W,H){const L=mkL(W,H),g=L.g,R=rng32(66),nar=W<760,s=(H/900)*(nar?.7:1);L.lights=[];
   skyFill(g,W,H,[[0,'#0f0303'],[.55,'#3d0b07'],[1,'#a8320e']]);
   const vx=nar?W*.6:W*.6,vy=H*.66;g.fillStyle='#200605';g.beginPath();g.moveTo(vx-W*.28,H*.8);g.lineTo(vx-W*.04,vy);g.lineTo(vx+W*.04,vy);g.lineTo(vx+W*.3,H*.8);g.fill();L.crater=[vx,vy];
   g.strokeStyle='rgba(255,110,30,.75)';g.lineWidth=3;[[-.02,.05],[.015,.09]].forEach(([dx,ex])=>{g.beginPath();g.moveTo(vx+dx*W,vy);g.quadraticCurveTo(vx+(dx+ex*.4)*W,H*.72,vx+(dx+ex)*W,H*.8);g.stroke()});
   const spikes=(base,mh,col,n)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let i=0;i<=n;i++){const x=i/n*W;g.lineTo(x-W/n*.4,base);g.lineTo(x,base-mh*(.3+R()*.7));g.lineTo(x+W/n*.4,base)}g.lineTo(W,H);g.fill()};
   spikes(H*.76,H*.14,'#2b0a07',22);
   const cx=nar?W*.8:W*.74,gy=H*.93;g.fillStyle='#120403';g.fillRect(cx-150*s,gy-290*s,300*s,290*s);
   [[-200,-430,72],[175,-540,82],[-62,-620,58],[70,-470,52]].forEach(([dx,top,w])=>{const x=cx+dx*s;g.fillRect(x-w/2*s,gy+top*s,w*s,-top*s);g.beginPath();g.moveTo(x-w/2*s-8*s,gy+top*s);g.lineTo(x,gy+(top-150)*s);g.lineTo(x+w/2*s+8*s,gy+top*s);g.fill();for(let k=0;k<3;k++){const wy=gy+(top+40+k*70)*s;g.fillStyle='#ff8a2a';g.fillRect(x-4*s,wy,8*s,26*s);L.lights.push([x,wy+13*s,10*s]);g.fillStyle='#120403'}});
   for(let x=cx-150*s;x<cx+150*s;x+=24*s){g.beginPath();g.moveTo(x,gy-290*s);g.lineTo(x+12*s,gy-318*s);g.lineTo(x+24*s,gy-290*s);g.fill()}
   g.fillStyle='#ff6a1c';g.beginPath();g.moveTo(cx-40*s,gy);g.lineTo(cx-40*s,gy-90*s);g.arc(cx,gy-90*s,40*s,Math.PI,0);g.lineTo(cx+40*s,gy);g.fill();L.lights.push([cx,gy-60*s,60*s]);
   spikes(H*.86,H*.1,'#180504',30);
   g.fillStyle='#0c0302';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+30;x+=30)g.lineTo(x,H*.9+Math.sin(x*.02)*6);g.lineTo(W,H);g.fill();
   g.strokeStyle='rgba(255,90,30,.55)';g.lineWidth=1.5;for(let i=0;i<18;i++){let x=R()*W,y=H*(.91+R()*.06);g.beginPath();g.moveTo(x,y);for(let q=0;q<4;q++){x+=(R()-.5)*40;y+=(R()-.3)*8;g.lineTo(x,y)}g.stroke()}
   L.riv=H*.955;const gr=g.createLinearGradient(0,L.riv,0,H);gr.addColorStop(0,'#ffb02e');gr.addColorStop(1,'#c62a0a');g.fillStyle=gr;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,L.riv+Math.sin(x*.015)*5);g.lineTo(W,H);g.fill();
   L.em=parts(R,70,R=>[R(),R(),R()*6,.4+R()]);L.as=parts(R,30,R=>[R(),R(),R()*6,.3+R()*.6]);return L},
  frame(c,W,H,t,L){c.drawImage(L.c,0,0,W,H);const[vx,vy]=L.crater;
   glowAt(c,vx,vy,W*.12,`rgba(255,120,30,${.35+.15*Math.sin(t*1.3)})`);
   for(let i=0;i<5;i++){const k=((t*.08+i/5)%1),x=vx+Math.sin(i*2+t*.3)*30*k,y=vy-k*H*.35,r=20+k*90;c.fillStyle=`rgba(40,20,18,${.35*(1-k)})`;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
   const lg=c.createLinearGradient(0,H*.85,0,H);lg.addColorStop(0,'rgba(255,90,20,0)');lg.addColorStop(1,`rgba(255,120,30,${.22+.1*Math.sin(t*2)})`);c.fillStyle=lg;c.fillRect(0,H*.85,W,H*.15);
   L.lights.forEach(([x,y,r])=>glowAt(c,x,y,r*3.5,`rgba(255,110,30,${.22+.1*Math.sin(t*4+x)})`));
   for(const[bx,by,p,v]of L.em){const y=H-((by*H+t*45*v)%H),x=bx*W+Math.sin(t*v+p)*24,a=Math.min(1,y/H*1.4);disc(c,x,y,1.6+v,`rgba(255,${140+v*60|0},50,${a*.85})`)}
   for(const[bx,by,p,v]of L.as){const y=(by*H+t*20*v)%H,x=bx*W+Math.sin(t*.6+p)*30;disc(c,x,y,1.4,'rgba(170,150,145,.5)')}}},
 space:{build(W,H){const L=mkL(W,H),g=L.g,R=rng32(88),nar=W<760,k=Math.min(W,H);L.lights=[];
   skyFill(g,W,H,[[0,'#02031a'],[.6,'#100c38'],[1,'#2b1d5c']]);
   [[.2,.25,.45,'160,80,220,.22'],[.55,.15,.35,'60,160,255,.16'],[.4,.55,.4,'255,90,170,.12'],[.85,.65,.3,'120,90,255,.18']].forEach(([x,y,r,c])=>glowAt(g,x*W,y*H,r*Math.max(W,H),`rgba(${c})`));
   for(let i=0;i<340;i++)disc(g,R()*W,R()*H*.9,R()*1.1+.2,`rgba(255,255,255,${.3+R()*.6})`);
   const px=nar?W*.74:W*.74,py=H*.4,pr=k*(nar?.15:.19);L.planet=[px,py,pr];
   g.save();g.translate(px,py);g.rotate(-.35);g.strokeStyle='rgba(255,214,150,.55)';g.lineWidth=pr*.09;g.beginPath();g.ellipse(0,0,pr*1.9,pr*.45,0,Math.PI,0);g.stroke();g.restore();
   let gr=g.createRadialGradient(px-pr*.4,py-pr*.4,pr*.1,px,py,pr);gr.addColorStop(0,'#ffc3a0');gr.addColorStop(.5,'#c0598f');gr.addColorStop(1,'#3b1f63');disc(g,px,py,pr,gr);
   g.save();g.beginPath();g.arc(px,py,pr,0,7);g.clip();for(let i=-4;i<=4;i++){g.fillStyle=`rgba(${i%2?'255,230,210':'90,30,110'},.12)`;g.beginPath();g.ellipse(px,py+i*pr*.2,pr*1.1,pr*.05,-.35,0,7);g.fill()}
   gr=g.createRadialGradient(px+pr*.6,py+pr*.5,pr*.2,px+pr*.4,py+pr*.4,pr*1.3);gr.addColorStop(0,'rgba(5,3,20,.7)');gr.addColorStop(1,'rgba(5,3,20,0)');g.fillStyle=gr;g.fillRect(px-pr,py-pr,pr*2,pr*2);g.restore();
   g.save();g.translate(px,py);g.rotate(-.35);g.strokeStyle='rgba(255,224,170,.8)';g.lineWidth=pr*.09;g.beginPath();g.ellipse(0,0,pr*1.9,pr*.45,0,0,Math.PI);g.stroke();g.strokeStyle='rgba(255,224,170,.35)';g.lineWidth=pr*.04;g.beginPath();g.ellipse(0,0,pr*1.6,pr*.36,0,0,Math.PI);g.stroke();g.restore();
   const mx=px-pr*1.7,my=py-pr*1.05,mr=pr*.22;disc(g,mx,my,mr,'#b9bccb');disc(g,mx-mr*.3,my-mr*.2,mr*.22,'#9a9db0');disc(g,mx+mr*.35,my+mr*.3,mr*.16,'#9a9db0');
   g.fillStyle='#1c1f38';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,H*.86+Math.sin(x*.008)*14+Math.sin(x*.03)*4);g.lineTo(W,H);g.fill();
   g.strokeStyle='rgba(120,130,190,.35)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W+20;x+=20)g.lineTo(x,H*.86+Math.sin(x*.008)*14+Math.sin(x*.03)*4);g.stroke();
   for(let i=0;i<14;i++){const x=R()*W,y=H*(.9+R()*.08),r=(10+R()*36)*(H/900);g.fillStyle='#15182c';g.beginPath();g.ellipse(x,y,r,r*.3,0,0,7);g.fill();g.strokeStyle='rgba(90,100,160,.5)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y-1,r,r*.3,0,Math.PI,0);g.stroke()}
   const rx=nar?W*.9:W*.9,ry=H*.885,rs=H/900*(nar?.7:1);g.fillStyle='#d9dde8';g.beginPath();g.moveTo(rx,ry-170*rs);g.quadraticCurveTo(rx+30*rs,ry-120*rs,rx+24*rs,ry-30*rs);g.lineTo(rx-24*rs,ry-30*rs);g.quadraticCurveTo(rx-30*rs,ry-120*rs,rx,ry-170*rs);g.fill();
   g.fillStyle='#e05a6a';g.beginPath();g.moveTo(rx-24*rs,ry-70*rs);g.lineTo(rx-46*rs,ry);g.lineTo(rx-22*rs,ry-26*rs);g.fill();g.beginPath();g.moveTo(rx+24*rs,ry-70*rs);g.lineTo(rx+46*rs,ry);g.lineTo(rx+22*rs,ry-26*rs);g.fill();
   disc(g,rx,ry-105*rs,13*rs,'#2a3a6a');disc(g,rx,ry-105*rs,9*rs,'#7fd6ff');L.lights.push([rx,ry-105*rs,9*rs]);L.rocket=[rx,ry-30*rs,rs];
   L.tw=parts(R,70,R=>[R(),R()*.85,R()*6,.5+R()*2]);return L},
  frame(c,W,H,t,L){c.drawImage(L.c,0,0,W,H);
   for(const[bx,by,p,v]of L.tw){const a=Math.max(0,Math.sin(t*v+p));if(a<.2)continue;const x=bx*W,y=by*H;disc(c,x,y,1.6,`rgba(255,255,255,${a})`);if(a>.85){c.strokeStyle=`rgba(255,255,255,${(a-.85)*4})`;c.lineWidth=.8;c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y);c.moveTo(x,y-6);c.lineTo(x,y+6);c.stroke()}}
   const ph=(t%7)/7;if(ph<.18){const k=ph/.18,x0=W*.15,y0=H*.08,x=x0+k*W*.35,y=y0+k*H*.2,gr=c.createLinearGradient(x-120,y-70,x,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,`rgba(255,255,255,${1-k})`);c.strokeStyle=gr;c.lineWidth=2;c.beginPath();c.moveTo(x-120,y-70);c.lineTo(x,y);c.stroke()}
   const sx=((t*22)%(W+160))-80,sy=H*.17+Math.sin(t*.25)*12;c.fillStyle='#8a90a8';c.fillRect(sx-5,sy-4,10,8);c.fillStyle='#3d5fb0';c.fillRect(sx-22,sy-3,14,6);c.fillRect(sx+8,sy-3,14,6);disc(c,sx,sy-6,1.6,`rgba(255,80,80,${(t*2%1)<.5?1:.2})`);
   L.lights.forEach(([x,y,r])=>glowAt(c,x,y,r*3,`rgba(127,214,255,${.35+.15*Math.sin(t*3)})`));
   const[rx,ry,rs]=L.rocket;glowAt(c,rx,ry+10*rs,40*rs,`rgba(255,160,80,${.15+.1*Math.sin(t*9)})`);
   const[px,py,pr]=L.planet;glowAt(c,px,py,pr*1.6,`rgba(200,120,255,${.08+.04*Math.sin(t*.7)})`)}}
};
const SCN={cv:null,ctx:null,id:'',L:null,raf:0,W:0,H:0,d:1,rt:0,
 init(){this.cv=document.createElement('canvas');this.cv.id='scene2';this.cv.setAttribute('aria-hidden','true');this.cv.hidden=true;document.body.insertBefore(this.cv,$('.veil'));this.ctx=this.cv.getContext('2d');
  addEventListener('resize',()=>{clearTimeout(this.rt);this.rt=setTimeout(()=>{if(this.id&&this.id!=='halloween')this.build()},150)})},
 set(id){this.id=id;cancelAnimationFrame(this.raf);const sc=$('#scene');if(id==='halloween'){this.cv.hidden=true;window.SCENE_OFF=false;if(sc)sc.hidden=false;return}window.SCENE_OFF=true;if(sc)sc.hidden=true;this.cv.hidden=false;this.build();this.loop()},
 build(){this.W=innerWidth;this.H=innerHeight;this.d=Math.min(2,devicePixelRatio||1);this.cv.width=this.W*this.d;this.cv.height=this.H*this.d;this.L=SCENES[this.id].build(this.W,this.H)},
 loop(){const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,id=this.id;const f=ts=>{if(this.id!==id)return;this.ctx.setTransform(this.d,0,0,this.d,0,0);SCENES[id].frame(this.ctx,this.W,this.H,ts/1000,this.L);if(!RM)this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}};
function thumb(id,w,h){const d=Math.min(2,devicePixelRatio||1),c=document.createElement('canvas');c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);const L=SCENES[id].build(w,h);SCENES[id].frame(g,w,h,4,L);return c}

/* ---------- apply world ---------- */
const ORIG_G={},ORIG_V={},EV0={};
GAMES.forEach(g=>{ORIG_G[g.v]={t:g.t,vn:g.vn,d:g.d}});
['ghost','hangman','memory','scramble','rush','smash','boss'].forEach(v=>{if(VIEWS[v])ORIG_V[v]={title:VIEWS[v].title,sub:VIEWS[v].sub}});
let APPLIED=null;
const secEb=()=>$$('.lower .sec .sec-h .eyebrow');
function renderSections(){
  $('#books').innerHTML=BOOKS.map(x=>`<button class="book" data-open="${x.v}"><div class="seal">${icon(x.ic)}</div><h3>${x.t}</h3><p>${x.d}</p><div class="meta">${x.m.map((m,i)=>`<span class="tag ${i===1&&/XP/.test(m)?'xp':''}">${m}</span>`).join('')}<span class="tag ok" data-done="${x.v}" hidden>Đã học</span></div></button>`).join('');
  $('#games').innerHTML=GAMES.map(g=>`<button class="stone ${g.cls||''}" data-open="${g.v}"><div class="seal">${icon(g.ic)}</div><h3>${g.t}</h3><div class="vn">${g.vn}</div><p>${g.d}</p><div class="meta">${g.nw?`<span class="tag new">${g.cls?'Mới · kinh dị':'Mới'}</span>`:''}<span class="tag xp">XP theo điểm</span><span class="tag ok" data-done="${g.v}" hidden>Đã chơi</span></div></button>`).join('')}
function applyTpl(id){if(!TCFG[id])id='halloween';APPLIED=id;const C=TCFG[id];document.documentElement.dataset.tpl=id;
  SCN.set(id);setBase(id);
  GAMES.forEach(g=>{const o=ORIG_G[g.v],k=C.skins&&C.skins[g.v];if(o)Object.assign(g,k?{t:k[0],vn:k[1],d:k[2]}:o)});
  Object.keys(ORIG_V).forEach(v=>{const k=C.skins&&C.skins[v];VIEWS[v].title=k?k[1]:ORIG_V[v].title;VIEWS[v].sub=k?k[2]:ORIG_V[v].sub});
  const eb=secEb();if(eb[0])eb[0].textContent=C.booksEb;const gi=eb.findIndex(e=>/minigame/.test(e.textContent));if(gi>=0)eb[gi].textContent=C.gamesEb;
  const et=$('.event .ev-t'),es=$('.event svg');if(et)et.textContent=C.event;if(es){es.innerHTML=C.evIcon||EV0.svg;es.setAttribute('viewBox','0 0 64 64')}
  renderSections();
}
const _petSVG=petSVG;
petSVG=function(sz,m,lv){let s=_petSVG(sz,m,lv);const P=tplC().pet;if(!P)return s;s=s.replace(/#e7efc9|#cfe5ff|#f1d3ff/,P.col);if(lv<6)s=s.replace(/<path d="M40 8 q-2 -7 4 -9"[^>]*\/><ellipse cx="46"[^>]*\/>/,'');return s.replace('</svg>',P.acc+'</svg>').replace('<svg ','<svg style="overflow:visible" ')};
const tplOpen=id=>{const T=TPLS.find(x=>x.id===id);return !!T&&(isAdmin()||T.lv<=1||level()>=T.lv||(S.tplOwned||[]).includes(id))};
function checkTplUnlock(){S.tplSeen=S.tplSeen||['halloween'];let fresh=null;TPLS.forEach(T=>{if(tplOpen(T.id)&&!S.tplSeen.includes(T.id)){S.tplSeen.push(T.id);fresh=T}});if(fresh){S.tplNew=true;save();setTimeout(()=>{toast('Mở khóa thế giới: '+fresh.n,'vào mục Thế giới để đổi giao diện');candyBurst()},1600)}}
const _ax6=addXP;addXP=function(n,why){_ax6(n,why);checkTplUnlock();renderTplBadge()};
function renderTplBadge(){const b=$('#tplBtn');if(b){const d=$('.dot',b);if(d)d.hidden=!(CUR&&S.tplNew)}}
const _rh6=renderHome;
renderHome=function(){const want=(CUR&&S.tpl&&tplOpen(S.tpl))?S.tpl:'halloween';if(want!==APPLIED)applyTpl(want);_rh6();renderTplBadge()};

VIEWS.themes={title:'Thế giới',sub:'Đổi giao diện, bộ từ gốc và nội dung trò chơi theo sở thích',ic:'globe',render(b){
  S.tplNew=false;save();renderTplBadge();b.innerHTML='<div id="tpW"></div>';const W=$('#tpW',b);
  const paint=()=>{const lv=level(),cur=S.tpl||'halloween';
    W.innerHTML=`<p class="muted" style="margin-bottom:16px;max-width:70ch">Mỗi thế giới thay toàn bộ khung cảnh, màu sắc, 26 từ vựng gốc trong flashcard và minigame, cùng tên và hình ảnh của trò chơi, Boss, ma cưng. Halloween luôn mở. Các thế giới khác mở khi bạn lên cấp, hoặc đổi bằng kẹo nếu muốn dùng sớm. Bạn đang ở <b style="color:var(--fg)">cấp ${lv}</b> và có <b style="color:var(--fg)">${S.candy} kẹo</b>.</p>
     <div class="tpls">${TPLS.map(T=>{const open=tplOpen(T.id),on=cur===T.id,C=TCFG[T.id];return `<div class="tpl ${on?'on':''}"><div class="thumb" data-th="${T.id}">${open?'':`<div class="lock"><span>${icon('lock')}Mở ở cấp ${T.lv}</span></div>`}</div><div class="bd"><h3>${icon(T.ic)}${T.n}</h3><p>${T.d}</p>
       <div class="meta" style="margin:0">${C.words.slice(0,4).map(w=>`<span class="tag">${w.w}</span>`).join('')}<span class="tag">+${C.words.length-4} từ</span></div><p class="small" style="color:var(--faint)">Boss: ${C.boss} · Sự kiện: ${C.event}</p>
       <div class="acts2">${on?'<span class="tag ok">Đang dùng</span>':open?`<button class="btn sm primary" data-use="${T.id}">${icon('check')}Dùng thế giới này</button>`:`<button class="btn sm ${S.candy>=T.price?'primary':''}" data-buy="${T.id}" ${S.candy>=T.price?'':'disabled'}>${icon('candy')}Đổi ${T.price} kẹo</button><span class="small muted">hoặc đạt cấp ${T.lv}</span>`}</div></div></div>`}).join('')}</div>`;
    $$('[data-th]',W).forEach(el=>{try{el.prepend(thumb(el.dataset.th,320,180))}catch(e){}})};
  W.addEventListener('click',e=>{let x;
    if(x=e.target.closest('[data-use]')){S.tpl=x.dataset.use;save();renderHome();sfx('xp');toast('Chào mừng tới '+TPLS.find(t=>t.id===S.tpl).n,'bộ từ và trò chơi đã đổi theo');paint();return}
    if(x=e.target.closest('[data-buy]')){const T=TPLS.find(t=>t.id===x.dataset.buy);if(!T||S.candy<T.price)return;S.candy-=T.price;S.tplOwned=S.tplOwned||[];S.tplOwned.push(T.id);S.tpl=T.id;S.tplSeen=S.tplSeen||[];if(!S.tplSeen.includes(T.id))S.tplSeen.push(T.id);save();renderHome();candyBurst();sfx('xp');toast('Đã mở khóa '+T.n,'-'+T.price+' kẹo');paint()}});
  paint();
}};
ACH.push(['world','Kẻ du hành','Mở khóa 3 thế giới',()=>TPLS.filter(T=>tplOpen(T.id)).length>=3,'globe']);

/* ---------- boot ---------- */
SCN.init();
EV0.svg=$('.event svg')?$('.event svg').innerHTML:'';EV0.vb=$('.event svg')?$('.event svg').getAttribute('viewBox'):'0 0 64 64';
TCFG.halloween.evIcon=EV0.svg;
$('.top-icons').insertAdjacentHTML('afterbegin',`<button class="round" id="tplBtn" data-open="themes" aria-label="Thế giới">${icon('globe')}<i class="dot" hidden></i></button>`);
TOOLS.splice(1,0,['themes','globe','Thế giới']);
$('#tools').innerHTML=TOOLS.map(([v,i,t])=>`<button class="tool" data-open="${v}">${icon(i)}${t}</button>`).join('');
$('#chips').insertAdjacentHTML('afterbegin',`<button class="chip" data-open="themes">${icon('globe')}Đổi thế giới</button>`);
if(CUR){checkTplUnlock();renderHome()}else applyTpl('halloween');
