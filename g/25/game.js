/* BOSQICHLI O‘YIN v2 — bitta o‘yin ichida 3 bosqich: O‘rganamiz → Topshiriq → O‘ynaymiz (barcha mavzular uchun umumiy).
   Har bosqich oldidan katta "bosqich kartasi" (yashil ▶ yoki 4 soniyadan keyin o‘zi davom etadi). HUD-dagi 3 yulduz = 3 bosqich.
   data.js: toys:{id:{name,img,audio,sound?}}, levels:[{type:'learn'|'task'|'play', title, icon, ...}]
   learn — box:'gift' (sovg‘a qutisi) | 'card' (sirli karta); bosilsa rasm chiqadi, nomi (va sound — tabiat ovozi) aytiladi, javonga tushadi.
   task  — nom eshittiriladi, to‘g‘ri rasm bosiladi.            rounds:[{t, a:[boshqalar]}]
   play  — mode:
     'shar'   — aytilgan rasm bor sharlarni yor (pastdan chiqadi).  rounds:[{t, bad, need, speed, every, q?}]
     'tush'   — osmondan tushayotgan pufakchalardan aytilganini ushla. (shar kabi)
     'soya'   — rasmni o‘z soyasiga sudra.                         rounds:[{items:[...]}]
     'savat'  — aytilgan mahsulotni savatga sudra (lv.basket).      rounds:[{shelf:[...], ask:[...]}]
     'juft'   — kartalarni ochib bir xil juftlarni top.             rounds:[{ids:[...]}]
     'tartib' — rasmlarni navbat bilan 1-2-3 kataklarga qo‘y.       rounds:[{ids:[to‘g‘ri tartibda]}]
     'gap'    — vaziyat aytiladi (toy.q, toy.qa), mos so‘zni gap pufagiga sudra (muloqot).  rounds:[{opts:[...], ask:[...]}]
     'hikoya' — kun hikoyasi: lavha + vaziyat savoli, 2 gap pufagi o‘qib beriladi, mosini bosish (muloqot).
                rounds:[{e:'🌅', title, sky:'tong'|'kun'|'uy'|'tun', t:to‘g‘ri, a:boshqa}]
   task — mode:'yn' — Ha / Yo‘q: katta rasm + aytilgan so‘z; mos bo‘lsa 👍, bo‘lmasa 👎.  rounds:[{p:rasm, s:aytilgan so‘z}]
   learn-da 8 tadan ko‘p rasm bo‘lsa javon 2 qator bo‘ladi. */
(()=>{
const BOX=['#ff7aa8,#e83e7a,#a3194f','#6aa6ff,#3d7cf0,#2148a8','#5fe0a2,#22b573,#157a4c','#ffb35e,#f58a1f,#b35a00','#c58cff,#9a5cf0,#6a2fc0'];
const PLAY='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
let fxA=null;
function effect(ctx,src,ms=3500){if(!src||ctx.muted())return Promise.resolve();
  return new Promise(res=>{try{if(fxA)fxA.pause();fxA=new Audio(src);fxA.volume=.85;const a=fxA;const end=()=>{a.pause();res()};a.onended=end;a.onerror=end;setTimeout(end,ms);a.play().catch(end)}catch(e){res()}})}

async function intro(lv,i,ctx){
  const {el,T,G}=ctx;
  const steps=G.levels.map((l,k)=>`<i class="${k<i?'done':k===i?'cur':''}">${l.icon}</i>`).join('<u></u>');
  const o=el('div','bq-intro',`<div class="bq-card"><div class="bq-steps">${steps}</div><div class="bq-num">${T((i+1)+'-bosqich')}</div><div class="bq-ttl">${T(lv.title)}</div><button class="bq-go" aria-label="Boshlash">${PLAY}</button></div>`);
  ctx.area.appendChild(o);ctx.sfx('level');
  await new Promise(res=>{let d=false;const go=()=>{if(d)return;d=true;ctx.sfx('pop');res()};o.querySelector('.bq-go').onclick=go;setTimeout(go,4000)});
  o.classList.add('bye');await ctx.wait(330);o.remove();
}

/* ---------- 1-bosqich: o‘rganish ---------- */
async function learn(lv,ctx){
  const {el,G,media}=ctx;const ids=lv.order,N=ids.length,card=lv.box==='card';
  ctx.addRounds(N-1);ctx.task(lv.q||(card?'Kartani bos!':'Sovg‘ani bos!'));
  const ROWS=N>8?2:1,COLS=Math.ceil(N/ROWS),SW=ROWS>1?140:165,GAP=22,WD=COLS*SW+(COLS-1)*GAP,HT=ROWS*SW+(ROWS-1)*GAP,X0=60+(1500-WD)/2,Y0=950-30-HT;
  const px=k=>X0+(k%COLS)*(SW+GAP),py=k=>Y0+Math.floor(k/COLS)*(SW+GAP),two=ROWS>1?' two':'';
  const shelf=el('div','bq-shelf');Object.assign(shelf.style,{left:X0-30+'px',top:Y0-18+'px',width:WD+60+'px',height:HT+48+'px'});ctx.area.appendChild(shelf);
  const slots=ids.map((id,k)=>{const s=el('div','bq-slot','<b>?</b>');Object.assign(s.style,{left:px(k)+'px',top:py(k)+'px',width:SW+'px',height:SW+'px'});ctx.area.appendChild(s);return s});
  for(let k=0;k<N;k++){
    const toy=G.toys[ids[k]],c=BOX[k%BOX.length].split(',');
    if(G.bgMap){const bk=G.bgMap[ids[k]]?ids[k]:toy.g;if(G.bgMap[bk])ctx.bg(G.bgMap[bk])}
    const inner=card?'<div class="cardb"><b>?</b></div>':'<div class="body"></div><div class="lid"></div><div class="rib"></div><div class="bow"></div>';
    const box=el('div','bq-box'+(card?' crd':'')+two,`<div class="in">${inner}</div><div class="hand">👆</div>`);
    box.style.setProperty('--b1',c[0]);box.style.setProperty('--b2',c[1]);box.style.setProperty('--b3',c[2]);
    ctx.area.appendChild(box);
    await new Promise(res=>box.onclick=()=>{box.onclick=null;ctx.sfx('pop');res()});
    box.classList.add('open');
    const t=el('div','bq-toy'+two);t.appendChild(media(toy,380));ctx.area.appendChild(t);
    const nm=el('div','bq-name'+two,ctx.T(toy.name));ctx.area.appendChild(nm);
    ctx.sfx('star',2);ctx.right(null,true);ctx.sparks(960,480,28);
    setTimeout(()=>box.remove(),450);
    t.onclick=()=>ctx.say(toy.audio);
    await ctx.wait(300);await ctx.say(toy.audio);
    if(toy.sound){t.classList.add('snd');await effect(ctx,toy.sound);t.classList.remove('snd')}
    await ctx.wait(800);
    nm.classList.add('bye');t.onclick=null;t.classList.add('fly');
    Object.assign(t.style,{left:px(k)+'px',top:py(k)+'px',width:SW+'px',height:SW+'px'});
    await ctx.wait(620);nm.remove();t.remove();
    const s=slots[k];s.innerHTML='';s.appendChild(media(toy,SW-25));s.classList.add('full');
    s.onclick=()=>{ctx.say(toy.audio);s.classList.remove('jig');void s.offsetWidth;s.classList.add('jig')};
    ctx.sfx('coin',k%5);ctx.sparks(px(k)+SW/2,py(k)+SW/2+130,18);
    if(k<N-1)ctx.tick();
  }
  ctx.task('Barakalla! Hammasini o‘rganding!');ctx.right(null);await ctx.wait(1800);
}

/* ---------- 2-bosqich: topshiriq — eshit va top ---------- */
async function task(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const toy=G.toys[r.t];ctx.task(lv.q||'Eshit va top!',toy.audio);
    const A=el('div','bq-opts');A.dataset.t=r.t;ctx.area.appendChild(A);
    const cards=ctx.shuffle([r.t,...r.a]).map((id,j)=>{const c=el('div','card k '+['k1','k2','k3'][j]);c.dataset.id=id;c.style.animationDelay=(.3+.12*j)+'s';
      c.appendChild(el('div','win'));c.appendChild(media(G.toys[id],260));A.appendChild(c);return c});
    await ctx.choose(cards,(i,n)=>{const ok=n.dataset.id===r.t;if(!ok)setTimeout(()=>ctx.say(toy.audio),900);return ok});
    const ok=cards.find(c=>c.dataset.id===r.t);ok.appendChild(el('div','bq-cap',ctx.T(toy.name)));
    await ctx.wait(900);
  });
}

/* ---------- 3-bosqich: o‘yinlar ---------- */
/* shar / tush — uchib yuruvchi rasmlardan aytilganini bosish */
async function fly(lv,ctx,down){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const toy=G.toys[r.t],bad=r.bad.map(id=>G.toys[id]);
    ctx.task(r.q||(toy.name+' bor sharni yor!'),toy.audio);ctx.addRounds(r.need-1);
    const st=getComputedStyle(ctx.area);const kA=st.getPropertyValue('--kA'),kB=st.getPropertyValue('--kB'),kD=st.getPropertyValue('--kD');
    const TONES=[[kA,kB,kD],['#ffe27a','#ffc21a','#c98a00'],['#ff9cc0','#f05590','#a3194f'],['#8ff0c0','#22b573','#157a4c']];
    const F=el('div','bq-f');ctx.area.appendChild(F);
    const bar=el('div','bq-bar');const dots=[];for(let k=0;k<r.need;k++){const d=el('i');d.appendChild(media(toy,60));bar.appendChild(d);dots.push(d)}ctx.area.appendChild(bar);
    let got=0,alive=true,bs=[],last=-1e9,lastGood=0,lastX=-999;
    const freeX=()=>{let x=0;for(let k=0;k<12;k++){x=80+Math.random()*1420;if(Math.abs(x-lastX)>340)break}lastX=x;return x};  /* yangi rasm oldingisining ustiga tushmasin */const sp=r.speed||1;
    const boom=(x,y)=>{const b=el('div','bum','<svg viewBox="0 0 100 100"><path d="M50 2l9 22 20-12-6 23 24 2-19 15 15 19-24-3 1 24-16-17-14 20-4-24-23 8 11-21-21-12 24-4-8-23 22 10z" fill="#ffd43b" stroke="#c2410c" stroke-width="3"/></svg><b>'+(down?'VOY!':'BUM!')+'</b>');b.style.left=x+'px';b.style.top=y+'px';F.appendChild(b);setTimeout(()=>b.remove(),560)};
    await new Promise(res=>{
      const spawn=()=>{const good=lastGood>=2||Math.random()<.5;lastGood=good?0:lastGood+1;const it=good?toy:ctx.pick(bad);const t=ctx.pick(TONES);
        const b=el('div','bq-b'+(down?' bub':''));if(good)b.dataset.good=1;b.style.setProperty('--c1a',t[0]);b.style.setProperty('--c1b',t[1]);b.style.setProperty('--c1c',t[2]);
        const ball=el('div','ball');ball.appendChild(media(it,150));b.appendChild(ball);
        if(!down){b.appendChild(el('div','knot'));b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 40 80"><path d="M20 0q-14 20 0 40t0 40" fill="none" stroke="#fff" stroke-width="3"/></svg>')}
        const o={b,good,x:freeX(),y:down?-150:980,v:sp*(1.5+Math.random()*1)*(down?-1.9:1),ph:Math.random()*6};F.appendChild(b);bs.push(o);
        b.onpointerdown=()=>{if(o.hit||!alive)return;o.hit=true;
          if(o.good){dots[got].classList.add('on');got++;ctx.sfx('pop');ctx.sfx('ok');boom(o.x+100,o.y+110);o.dead=true;b.remove();ctx.confetti(o.x+100,o.y+240,40,.8);ctx.sparks(o.x+100,o.y+240,20);
            if(got<r.need)ctx.tick();else{alive=false;ctx.right(null);setTimeout(res,1100)}}
          else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');ctx.wrong(null,true);setTimeout(()=>ctx.say(toy.audio),300);const v0=o.v;o.v=-v0*1.5;setTimeout(()=>{o.hit=false;o.v=v0},500)}}};
      const loop=t=>{if(!alive){bs.forEach(o=>o.b.remove());return}if(t-last>(r.every||1200)){last=t;spawn()}
        for(const o of bs){o.y-=o.v;o.ph+=.03;o.b.style.transform=`translate(${o.x+Math.sin(o.ph)*24}px,${o.y}px) rotate(${Math.sin(o.ph)*6}deg)`;if(o.y<-300||o.y>1000){o.dead=true;o.b.remove()}}
        bs=bs.filter(o=>!o.dead);requestAnimationFrame(loop)};
      requestAnimationFrame(loop);
    });
  });
}

/* yordamchi: pastki tokchaga sudraladigan rasmlar */
function tray(ctx,ids,bad){const {el,G,media}=ctx;
  const bot=el('div','bq-tray');ctx.area.appendChild(bot);
  return ids.map((id,j)=>{const n=el('div','bq-it');n.dataset.id=id;n.style.animationDelay=(.35+.1*j)+'s';n.appendChild(media(G.toys[id],220));bot.appendChild(n);
    n.addEventListener('pointerdown',()=>{if(!n.classList.contains('lock'))ctx.say(G.toys[id].audio)});return n})}
function noSame(ctx,list,ref){let o=ctx.shuffle(list);if(o.length>1&&o.every((x,j)=>x===ref[j]))o=o.slice(1).concat(o[0]);return o}

async function soya(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds||soyaAuto(ctx,lv),async r=>{
    ctx.task(lv.q||'O‘z soyasiga olib bor!',lv.qAudio);ctx.addRounds(r.items.length-1);
    const top=el('div','bq-board');ctx.area.appendChild(top);
    const sOrder=ctx.shuffle(r.items);
    const sh=sOrder.map(id=>{const d=el('div','bq-sh');d.dataset.id=id;d.appendChild(media(G.toys[id],220));top.appendChild(d);return d});
    const nodes=tray(ctx,noSame(ctx,r.items,sOrder));let left=r.items.length;
    await new Promise(res=>nodes.forEach(n=>ctx.draggable(n,{targets:()=>sh.filter(s=>!s.classList.contains('lit')),onDrop(t){
      if(t.dataset.id===n.dataset.id){n.classList.add('lock');ctx.snapTo(n,t);setTimeout(()=>{n.classList.add('gone');t.classList.add('lit')},280);ctx.right(t,true);if(lv.sayName)ctx.say(G.toys[n.dataset.id].audio);
        if(--left>0)ctx.tick();else setTimeout(res,900);return true}
      ctx.wrong(n,true);return false}})));
    ctx.praise(true);await ctx.wait(700);
  });
}

async function savat(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const shelf=el('div','bq-store','<div class="plank"></div>');ctx.area.appendChild(shelf);
    const row=el('div','bq-row');shelf.appendChild(row);
    const items=ctx.shuffle(r.shelf).map((id,j)=>{const n=el('div','bq-it');n.dataset.id=id;n.style.animationDelay=(.3+.1*j)+'s';n.appendChild(media(G.toys[id],200));row.appendChild(n);
      n.addEventListener('pointerdown',()=>{if(!n.classList.contains('lock'))ctx.say(G.toys[id].audio)});return n});
    const bk=el('div','bq-basket');bk.appendChild(media({img:lv.basket},320));ctx.area.appendChild(bk);
    ctx.addRounds(r.ask.length-1);let want=null,done=null;
    items.forEach(n=>ctx.draggable(n,{targets:()=>[bk],onDrop(){
      if(n.dataset.id===want){n.classList.add('lock');ctx.snapTo(n,bk,0,-60);setTimeout(()=>n.classList.add('gone'),300);
        bk.classList.remove('got');void bk.offsetWidth;bk.classList.add('got');ctx.right(bk,true);setTimeout(done,1000);return true}
      ctx.wrong(n,true);setTimeout(()=>ctx.say(G.toys[want].audio),500);return false}}));
    for(let q=0;q<r.ask.length;q++){want=r.ask[q];bk.dataset.want=want;const toy=G.toys[want];ctx.task(toy.name+'ni savatga sol!',toy.audio);
      await new Promise(res=>done=res);if(q<r.ask.length-1)ctx.tick()}
    ctx.praise(true);await ctx.wait(600);
  });
}

async function juft(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    ctx.task('👀 Yaxshilab qara, eslab qol!');ctx.addRounds(r.ids.length-1);
    const grid=el('div','bq-mem');grid.style.gridTemplateColumns=`repeat(${r.ids.length},1fr)`;ctx.area.appendChild(grid);
    const cards=ctx.shuffle([...r.ids,...r.ids]).map((id,j)=>{const c=el('div','bq-mc','<div class="b"><b>?</b></div>');c.dataset.id=id;c.style.animationDelay=(.2+.06*j)+'s';
      const f=el('div','f');f.appendChild(media(G.toys[id],200));c.appendChild(f);grid.appendChild(c);return c});
    let open=[],busy=true,left=r.ids.length;
    /* avval hammasi ochiladi (eslab qolish uchun), keyin yopiladi — juftlik soniga qarab 3-4 soniya */
    const peek=lv.peek||Math.max(3000,r.ids.length*1000);
    await ctx.wait(900);cards.forEach(c=>c.classList.add('open'));ctx.sfx('whoosh');
    const pb=el('div','bq-peek','<i></i>');pb.firstChild.style.animationDuration=peek+'ms';ctx.area.appendChild(pb);
    await ctx.wait(peek);
    cards.forEach(c=>c.classList.remove('open'));pb.remove();ctx.sfx('whoosh');await ctx.wait(500);
    ctx.task(lv.q||'Bir xil ikkita rasmni top!');busy=false;
    await new Promise(res=>cards.forEach(c=>c.onclick=()=>{if(busy||c.classList.contains('open'))return;
      c.classList.add('open');ctx.sfx('pop');ctx.say(G.toys[c.dataset.id].audio);open.push(c);
      if(open.length<2)return;busy=true;const [a,b]=open;open=[];
      if(a.dataset.id===b.dataset.id)setTimeout(()=>{a.classList.add('done');b.classList.add('done');ctx.right(b,true);busy=false;if(--left>0)ctx.tick();else setTimeout(res,900)},600);
      else setTimeout(()=>{a.classList.remove('open');b.classList.remove('open');busy=false},1200)}));
    ctx.praise(true);await ctx.wait(600);
  });
}

async function tartib(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    ctx.task(lv.q||'Navbat bilan qo‘y!');ctx.addRounds(r.ids.length-1);
    const top=el('div','bq-board ord');top.dataset.ids=r.ids.join(',');ctx.area.appendChild(top);
    const slots=r.ids.map((id,k)=>{if(k)top.appendChild(el('u','','➜'));const s=el('div','bq-sl',`<b>${k+1}</b>`);top.appendChild(s);return s});
    const nodes=tray(ctx,noSame(ctx,r.ids,r.ids));let next=0;slots[0].classList.add('next');
    await new Promise(res=>nodes.forEach(n=>ctx.draggable(n,{targets:()=>slots[next]?[slots[next]]:[],onDrop(t){
      if(n.dataset.id===r.ids[next]){n.classList.add('lock');ctx.snapTo(n,t);
        setTimeout(()=>{n.classList.add('gone');t.classList.add('full');t.appendChild(media(G.toys[n.dataset.id],220))},280);ctx.right(t,true);
        t.classList.remove('next');next++;if(slots[next])slots[next].classList.add('next');
        if(next<r.ids.length)ctx.tick();else setTimeout(res,1000);return true}
      ctx.wrong(n,true);return false}})));
    ctx.praise(true);await ctx.wait(700);
  });
}

/* gap — muloqot: vaziyat savoli eshittiriladi, bola mos so‘zni (rasm+yozuv) gap pufagiga olib boradi */
async function gap(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const bb=el('div','bq-say','<div class="in"></div>');ctx.area.appendChild(bb);const inn=bb.firstChild;
    const empty=()=>{bb.classList.remove('full');inn.innerHTML='<b>?</b>'};empty();
    const bot=el('div','bq-tray gap');ctx.area.appendChild(bot);
    const nodes=ctx.shuffle(r.opts).map((id,j)=>{const toy=G.toys[id];const n=el('div','bq-it lab');n.dataset.id=id;n.style.animationDelay=(.35+.1*j)+'s';
      n.appendChild(media(toy,200));n.appendChild(el('div','bq-lab',ctx.T(toy.name)));bot.appendChild(n);
      n.addEventListener('pointerdown',()=>{if(!n.classList.contains('lock'))ctx.say(toy.audio)});return n});
    ctx.addRounds(r.ask.length-1);let want=null,done=null;
    nodes.forEach(n=>ctx.draggable(n,{targets:()=>[bb],onDrop(){
      if(n.dataset.id===want){const toy=G.toys[want];n.classList.add('lock');ctx.snapTo(n,bb);setTimeout(()=>n.classList.add('gone'),300);
        setTimeout(()=>{inn.innerHTML='';inn.appendChild(media(toy,240));inn.appendChild(el('div','bq-lab',ctx.T(toy.name)));bb.classList.add('full')},320);
        ctx.right(bb,true);setTimeout(()=>ctx.say(toy.audio).then(()=>setTimeout(done,700)),450);return true}
      ctx.wrong(n,true);setTimeout(()=>ctx.say(G.toys[want].qa),500);return false}}));
    for(let q=0;q<r.ask.length;q++){want=r.ask[q];bb.dataset.want=want;if(q)empty();const toy=G.toys[want];ctx.task(toy.q,toy.qa);
      await new Promise(res=>done=res);if(q<r.ask.length-1)ctx.tick()}
    ctx.praise(true);await ctx.wait(600);
  });
}

/* bitta tanlov: to‘g‘ri bosilsa onRight (ovoz bir marta), keyin maqtov; xato bosilsa silkinadi va onWrong (savol qayta aytiladi).
   ctx.choose ishlatilmaydi — u maqtov ovozini so‘z bilan bir vaqtda chalib yuborardi. */
function pick1(ctx,nodes,isRight,onRight,onWrong){return new Promise(res=>{let done=false;
  nodes.forEach(n=>n.onclick=async()=>{if(done||n.classList.contains('lock'))return;
    if(isRight(n)){done=true;nodes.forEach(m=>{m.classList.add('lock');if(m!==n)m.classList.add('dim')});ctx.right(n,true);await onRight(n);ctx.praise(true);res()}
    else{ctx.wrong(n,true);n.classList.add('lock');setTimeout(()=>n.classList.add('dim'),420);onWrong&&onWrong(n)}})})}

/* yn — Ha / Yo‘q: rasm va aytilgan so‘z mos keladimi? (rasmdan so‘zni topishdan ancha oson) */
async function yn(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const pic=G.toys[r.p],word=G.toys[r.s],match=r.p===r.s;
    ctx.task(lv.q||'Mos keladimi?',word.audio);
    const c=el('div','bq-yn');c.dataset.match=match?1:0;c.appendChild(media(pic,400));ctx.area.appendChild(c);
    const w=el('div','bq-ynw',ctx.T('«'+word.name+'»'));ctx.area.appendChild(w);
    c.onclick=w.onclick=()=>ctx.say(word.audio);
    const wide=lv.yes?' wide':'';  /* tugma yozuvi o‘yinda o‘zgartirilsa (masalan, To‘g‘ri / Noto‘g‘ri) — kengroq tugma */
    const yes=el('div','bq-ynb y'+wide,'<b>👍</b><span>'+ctx.T(lv.yes||'Ha')+'</span>'),no=el('div','bq-ynb n'+wide,'<b>👎</b><span>'+ctx.T(lv.no||'Yo‘q')+'</span>');
    yes.dataset.v=1;no.dataset.v=0;ctx.area.append(yes,no);
    await pick1(ctx,[yes,no],n=>(n.dataset.v==='1')===match,async()=>{
      c.onclick=w.onclick=null;c.appendChild(el('div','bq-lab',ctx.T(pic.name)));c.classList.add('done');
      if(!match){w.classList.add('no');await ctx.wait(300);await ctx.say(pic.audio)}  /* mos bo‘lmasa — rasmning to‘g‘ri nomi aytiladi */
    },()=>setTimeout(()=>ctx.say(word.audio),500));
    await ctx.wait(1300);
  });
}

/* hikoya — kun hikoyasi: lavha + vaziyat savoli; ikkala gap pufagi navbat bilan o‘qib beriladi, bola mosini bosadi */
async function hikoya(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const toy=G.toys[r.t];
    const sc=el('div','bq-scene '+(r.sky||'kun'),`<b>${r.e}</b><span>${ctx.T(r.title)}</span>`);sc.dataset.t=r.t;ctx.area.appendChild(sc);
    const t=ctx.task(toy.q);const spk=el('button','spk',ctx.icons.spk);t.appendChild(spk);
    const bs=ctx.shuffle([r.t,r.a]).map((id,j)=>{const it=G.toys[id];const b=el('div','bq-sb s'+j);b.dataset.id=id;b.style.animationDelay=(.5+.15*j)+'s';
      b.appendChild(media(it,180));b.appendChild(el('div','bq-lab',ctx.T(it.name)));ctx.area.appendChild(b);return b});
    let chosen=false,run=0;
    const read=async()=>{const my=++run;bs.forEach(b=>b.classList.remove('talk'));spk.classList.add('talk');await ctx.say(toy.qa);spk.classList.remove('talk');
      for(const b of bs){if(chosen||my!==run)return;if(b.classList.contains('dim'))continue;await ctx.wait(300);if(chosen||my!==run)return;
        b.classList.add('talk');await ctx.say(G.toys[b.dataset.id].audio);b.classList.remove('talk')}};
    spk.onclick=e=>{e.stopPropagation();read()};
    await ctx.wait(600);read();
    await pick1(ctx,bs,n=>n.dataset.id===r.t,async n=>{chosen=true;run++;bs.forEach(b=>b.classList.remove('talk'));spk.classList.remove('talk');
      sc.classList.add('done');n.classList.add('talk');await ctx.say(toy.audio);n.classList.remove('talk')},   /* so‘z bir marta — o‘qilayotgan ovozni to‘xtatib */
      ()=>{run++;bs.forEach(b=>b.classList.remove('talk'));setTimeout(()=>ctx.say(toy.qa),500)});
    await ctx.wait(1300);
  });
}

/* buyruq — buyruqni bajar: buyruq aytiladi, bola ikki katta tugmadan mos harakat rasmini bosadi; sahnada qahramon shu harakatni bajaradi.
   raund: {t:'sakrang', a:'yoting'} — t to‘g‘ri, a chalg‘ituvchi. Animatsiya nomi = harakat id (bq-act-<id>). */
async function buyruq(lv,ctx){
  const {el,G,media}=ctx;
  await ctx.rounds(lv.rounds,async r=>{
    const toy=G.toys[r.t];
    const st=el('div','bq-stage','<i class="q">?</i>');st.dataset.t=r.t;ctx.area.appendChild(st);
    ctx.task(toy.name+'!',toy.audio);
    const bs=ctx.shuffle([r.t,r.a]).map((id,j)=>{const it=G.toys[id];const b=el('div','bq-cmd s'+j);b.dataset.id=id;b.style.animationDelay=(.4+.15*j)+'s';
      b.appendChild(media(it,210));b.appendChild(el('div','bq-lab',ctx.T(it.name)));ctx.area.appendChild(b);return b});
    await pick1(ctx,bs,n=>n.dataset.id===r.t,async()=>{
      st.innerHTML='';const h=document.createElement('img');h.className='hero bq-act-'+r.t;h.src=toy.img;h.alt='';st.appendChild(h);st.classList.add('done');
      await Promise.all([ctx.say(toy.audio),ctx.wait(1700)])},   /* qahramon harakatni bajaradi, buyruq bir marta aytiladi */
      ()=>setTimeout(()=>ctx.say(toy.audio),500));                 /* xato — buyruq qayta aytiladi */
    await ctx.wait(1100);
  });
}

/* yol — to‘siqli yo‘l: qahramon yo‘l bo‘ylab yuradi, oldidan to‘siq chiqadi (ko‘lmak, eshik, svetofor, ko‘prik, marra).
   Buyruq aytiladi, bola 3 tugmadan mosini bosadi — qahramon to‘siqdan o‘tadi. Butun yo‘l bitta uzluksiz sahna (raundlar orasida tozalanmaydi).
   raund: {t:'sakrang', o:['yoting','otiring'], ob:'puddle'|'door'|'light'|'river'|'finish'}; ob yo‘q bo‘lsa — oldingi to‘siqda qoladi (eshik: kiring → chiqing). */
async function yol(lv,ctx){
  const {el,G,media}=ctx,R=lv.rounds,HERO=lv.hero||'yuring';
  const STOP={puddle:430,door:330,light:470,river:380,finish:400};   /* to‘siq to‘xtaydigan joy (ekranda, chap cheti) */
  await ctx.rounds([lv],async()=>{
    ctx.addRounds(R.length-1);
    const w=el('div','yl-world','<div class="yl-hills"></div><div class="yl-ground"></div>');ctx.area.appendChild(w);
    const hills=w.firstChild,track=el('div','yl-track');w.appendChild(track);
    /* to‘siqlarni yo‘l bo‘ylab joylash */
    let x=1300;const obs=[];
    R.forEach(r=>{if(!r.ob)return;const o=el('div','yl-ob yl-'+r.ob);o.style.left=x+'px';
      if(r.ob==='door')o.innerHTML='<i class="roof"></i><i class="wall"><i class="win"></i></i><i class="dfr"><i class="leaf"></i></i>';
      if(r.ob==='light')o.innerHTML='<i class="pole"></i><i class="box"><b class="r"></b><b class="y"></b><b class="g"></b></i>';
      if(r.ob==='river')o.innerHTML='<i class="water"></i><i class="arc"></i>';
      if(r.ob==='finish')o.innerHTML='<i class="ball"></i><i class="p1"></i><i class="p2"></i><i class="flag">🏁</i>';
      track.appendChild(o);obs.push({x,type:r.ob,node:o});x+=r.ob==='finish'?0:1450});
    /* daraxt, gul — harakat sezilsin */
    for(let d=150;d<x+1600;d+=230+Math.round(Math.random()*120)){if(obs.some(o=>d>o.x-260&&d<o.x+640))continue;
      const t=el('div','yl-deco',['🌳','🌷','🌲','🌼','🌳'][Math.floor(Math.random()*5)]);t.style.left=d+'px';if(/🌷|🌼/.test(t.textContent))t.classList.add('sm');track.appendChild(t)}
    const hero=el('div','yl-hero');const img=document.createElement('img');img.alt='';hero.appendChild(img);w.appendChild(hero);
    const setImg=id=>{img.src=G.toys[id].img};setImg(HERO);
    let T=0,hx=0,oi=-1;
    const scroll=(T2,ms,ease)=>{const e=ease||'linear';track.style.transition=`transform ${ms}ms ${e}`;track.style.transform=`translateX(${-T2}px)`;
      hills.style.transition=`background-position ${ms}ms ${e}`;hills.style.backgroundPositionX=(-T2*.3)+'px';T=T2;return ctx.wait(ms)};
    const moveHero=(x2,ms)=>{hero.style.transition=`transform ${ms}ms ease-in-out`;hero.style.transform=`translateX(${x2}px)`;hx=x2;return ctx.wait(ms)};
    const walkTo=async o=>{const T2=o.x-STOP[o.type],ms=Math.max(900,(T2-T)/0.8);setImg(HERO);hero.classList.add('walk');
      await Promise.all([scroll(T2,ms),hx?moveHero(0,ms):0]);hero.classList.remove('walk')};
    const once=(cls,ms)=>{hero.classList.add(cls);return ctx.wait(ms).then(()=>hero.classList.remove(cls))};
    const ACT={
      async sakrang(){setImg('sakrang');await Promise.all([once('jump',1100),scroll(T+640,1100,'ease-in-out')]);setImg(HERO)},
      async kiring(o){o.node.classList.add('open');await ctx.wait(350);hero.classList.add('walk');await moveHero(170,900);hero.classList.remove('walk');
        hero.classList.add('inside');await ctx.wait(450);o.node.classList.remove('open')},
      async chiqing(o){o.node.classList.add('open');await ctx.wait(400);hero.classList.remove('inside');hero.classList.add('walk');await moveHero(330,800);
        hero.classList.remove('walk');o.node.classList.remove('open')},
      async turing(o){setImg('turing');await once('stand',900);o.node.classList.add('go');await ctx.wait(600);setImg(HERO)},
      async yuring(){hero.classList.add('walk','arc');await scroll(T+660,2200);hero.classList.remove('walk','arc')},
      async kotaring(o){o.node.classList.add('up');setImg('kotaring');await once('lift',1200);
        hero.classList.add('walk');await moveHero(560,1400);hero.classList.remove('walk');   /* to‘p bilan marradan o‘tadi */
        for(let i=0;i<14;i++){const c=el('div','yl-conf',['🎉','⭐','✨','🎈'][i%4]);c.style.left=(200+Math.random()*1000)+'px';c.style.animationDelay=(Math.random()*.5)+'s';w.appendChild(c)}
        await ctx.wait(700)}
    };
    await ctx.wait(500);
    for(let i=0;i<R.length;i++){const r=R[i],toy=G.toys[r.t];
      if(r.ob){oi++;await walkTo(obs[oi])}
      const o=obs[oi];w.dataset.t=r.t;
      ctx.task(toy.name+'!',toy.audio);
      const bs=ctx.shuffle([r.t,...r.o]).map((id,j)=>{const it=G.toys[id];const b=el('div','yl-btn b'+j);b.dataset.id=id;b.style.animationDelay=(.15+.1*j)+'s';
        b.appendChild(media(it,190));b.appendChild(el('div','bq-lab',ctx.T(it.name)));ctx.area.appendChild(b);return b});
      await pick1(ctx,bs,n=>n.dataset.id===r.t,async()=>{await Promise.all([ctx.say(toy.audio),(ACT[r.t]||(()=>ctx.wait(800)))(o)])},
        ()=>setTimeout(()=>ctx.say(toy.audio),500));
      await ctx.wait(500);bs.forEach(b=>b.classList.add('bye'));await ctx.wait(320);bs.forEach(b=>b.remove());
      if(i<R.length-1)ctx.tick()}
    await ctx.wait(400);
  });
}

/* berkin — berkinmachoq: xonada divan, kreslo, stol ortidan 3 kishining boshi mo‘ralab turadi; "Buvi qayerda?" — bola to‘g‘ri joyni bosadi, u "Ku-ku!" deb chiqadi.
   raund: {t:'buvi', o:['ota','singil']} */
async function berkin(lv,ctx){
  const {el,G}=ctx,SPOTS=['divan','kreslo','stol'];
  await ctx.rounds(lv.rounds,async r=>{
    const toy=G.toys[r.t];
    const room=el('div','bk-room','<i class="win"></i><i class="pic"></i><i class="rug"></i>');room.dataset.t=r.t;ctx.area.appendChild(room);
    ctx.task(toy.name+' qayerda?',toy.audio);
    const spots=ctx.shuffle([r.t,...r.o]).map((id,j)=>{const s=el('div','bk-spot p'+j);s.dataset.id=id;
      const who=document.createElement('img');who.className='who';who.src=G.toys[id].img;who.alt='';who.draggable=false;who.style.animationDelay=(-j*.9)+'s';
      s.append(who,el('div','bk-f '+SPOTS[j]));room.appendChild(s);return s});
    await pick1(ctx,spots,n=>n.dataset.id===r.t,async n=>{n.classList.add('found');
        n.appendChild(el('div','bk-bub',ctx.T('Ku-ku!')));n.appendChild(el('div','bk-lab',ctx.T(toy.name)));
        await ctx.wait(350);await ctx.say(toy.audio);await ctx.wait(400)},
      ()=>setTimeout(()=>ctx.say(toy.audio),500));                 /* xato — savol (ism) qayta aytiladi */
    await ctx.wait(900);
  });
}

/* surat — oilaviy surat: fotograf "Bobo kelsin!" deydi; bola 3 tugmadan to‘g‘ri kishini bosadi, u suratdagi joyiga uchib boradi.
   Hamma yig‘ilgach chiroq chaqnaydi — surat tayyor. raund: {t:'bobo', slot:'f2'}; slot: b1..b4 (orqa qator), f1..f4 (old qator); lv.kids — kichikroq ko‘rinadiganlar. */
async function surat(lv,ctx){
  const {el,G,media}=ctx,R=lv.rounds,pool=R.map(r=>r.t),kids=lv.kids||[];
  await ctx.rounds([lv],async()=>{
    ctx.addRounds(R.length-1);
    const ph=el('div','sr-photo','<div class="sr-bench"></div>');ctx.area.appendChild(ph);
    ctx.area.appendChild(el('div','sr-cam','<b>📷</b><i></i>'));
    const slots={};R.forEach(r=>{const s=el('div','sr-slot '+r.slot+(kids.includes(r.t)?' kid':''),'<b>?</b>');ph.appendChild(s);slots[r.t]=s});
    const box=n=>{const A=ctx.center(ctx.area),c=ctx.center(n),w=n.offsetWidth,h=n.offsetHeight;   /* sahna koordinatasi — telefon burilgan bo‘lsa ham to‘g‘ri */
      return {x:c.x-w/2-(A.x-ctx.area.offsetWidth/2),y:c.y-h/2-(A.y-ctx.area.offsetHeight/2),w,h}};
    const flyTo=(from,slot,toy)=>new Promise(res=>{const A=box(from),B=box(slot);const c=document.createElement('img');c.className='sr-fly';c.src=toy.img;
      Object.assign(c.style,{left:A.x+'px',top:A.y+'px',width:A.w+'px',height:A.h+'px'});ctx.area.appendChild(c);c.getBoundingClientRect();
      Object.assign(c.style,{left:B.x+'px',top:B.y+'px',width:B.w+'px',height:B.h+'px'});
      setTimeout(()=>{slot.innerHTML='';const i=document.createElement('img');i.src=toy.img;i.alt='';slot.append(i,el('div','sr-tag',ctx.T(toy.name)));
        slot.classList.remove('want');slot.classList.add('full');c.remove();res()},750)});
    for(let i=0;i<R.length;i++){const r=R[i],toy=G.toys[r.t];
      ph.dataset.t=r.t;slots[r.t].classList.add('want');
      ctx.task(toy.name+' kelsin!',toy.audio);
      const opts=ctx.shuffle([r.t,...ctx.shuffle(pool.filter(id=>id!==r.t)).slice(0,2)]);
      const bs=opts.map((id,j)=>{const it=G.toys[id];const b=el('div','yl-btn sr-btn b'+j);b.dataset.id=id;b.style.animationDelay=(.1+.1*j)+'s';
        b.appendChild(media(it,170));b.appendChild(el('div','bq-lab',ctx.T(it.name)));ctx.area.appendChild(b);return b});
      await pick1(ctx,bs,n=>n.dataset.id===r.t,async n=>{await Promise.all([ctx.say(toy.audio),flyTo(n.querySelector('img')||n,slots[r.t],toy)])},
        ()=>setTimeout(()=>ctx.say(toy.audio),500));
      await ctx.wait(350);bs.forEach(b=>b.classList.add('bye'));await ctx.wait(320);bs.forEach(b=>b.remove());
      if(i<R.length-1)ctx.tick()}
    /* hamma joyida — chiroq chaqnaydi, surat tayyor */
    ctx.task(lv.done||'Hammasi tayyor! Chiz!');await ctx.wait(700);
    ctx.area.appendChild(el('div','sr-flash'));sfxSafe(ctx);await ctx.wait(450);
    ph.classList.add('shot');ph.appendChild(el('div','sr-cap',ctx.T(lv.caption||'Bizning oila!')));
    for(let k=0;k<16;k++){const c=el('div','yl-conf',['🎉','⭐','🎈','✨'][k%4]);c.style.left=(300+Math.random()*1100)+'px';c.style.bottom='300px';c.style.animationDelay=(Math.random()*.6)+'s';ctx.area.appendChild(c)}
    await ctx.wait(2600);
  });
}
function sfxSafe(ctx){try{ctx.sfx&&ctx.sfx('ok')}catch(e){}}
/* ---------- Tana a’zolari: rasm (SVG) ----------
   Bitta uslubdagi yuz va a’zolar: 2-bosqichdagi bolakay ham, 3-bosqichdagi yuz ham shu qismlardan yig‘iladi.
   Bosh "lokal" koordinatada: yuz markazi (200,220), rx 178, ry 190. A’zolar joyi — KP jadvali. */
const KA_OL='#5b3a29';
const KO=`stroke="${KA_OL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
let kaUid=0;
function kaDefs(){if(document.getElementById('kaDefs'))return;
  const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.id='kaDefs';d.setAttribute('aria-hidden','true');
  d.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  d.innerHTML=`<defs>
    <radialGradient id="kaSkin" cx=".42" cy=".36" r=".78"><stop offset="0" stop-color="#ffeadb"/><stop offset=".55" stop-color="#ffd8bd"/><stop offset="1" stop-color="#f5bb96"/></radialGradient>
    <linearGradient id="kaLimb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe4cf"/><stop offset="1" stop-color="#f4bc98"/></linearGradient>
    <radialGradient id="kaIris" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#d09654"/><stop offset=".65" stop-color="#7d4b1e"/><stop offset="1" stop-color="#4a2a0f"/></radialGradient>
    <linearGradient id="kaHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset="1" stop-color="#55311a"/></linearGradient>
    <linearGradient id="kaHairG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4426"/><stop offset="1" stop-color="#4e2614"/></linearGradient>
    <linearGradient id="kaShirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb457"/><stop offset="1" stop-color="#f4781e"/></linearGradient>
    <linearGradient id="kaPants" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a95f5"/><stop offset="1" stop-color="#2f5fcf"/></linearGradient>
    <radialGradient id="kaBlush"><stop offset="0" stop-color="#ff8c9e" stop-opacity=".8"/><stop offset="1" stop-color="#ff8c9e" stop-opacity="0"/></radialGradient>
    <linearGradient id="kaTongue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa3b4"/><stop offset="1" stop-color="#ee5f7a"/></linearGradient>
    <linearGradient id="kaBow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7fbf"/><stop offset="1" stop-color="#e83e8c"/></linearGradient>
  </defs>`;
  document.body.appendChild(d)}
/* a’zolar — har biri o‘z qutisida (w×h); ids=true bo‘lsa 2-bosqich uchun bosiladigan guruhlar */
const kaA=(id,ids)=>ids?` data-id="${id}" class="kd-p kd-${id}"`:'';
const KPART={
  koz:{w:100,h:110,draw:o=>`<ellipse cx="50" cy="58" rx="38" ry="44" fill="#fff" ${KO}/>
    <circle cx="53" cy="63" r="27" fill="url(#kaIris)"/><circle cx="53" cy="63" r="14" fill="#25150a"/>
    <circle cx="63" cy="51" r="9" fill="#fff"/><circle cx="43" cy="74" r="4.5" fill="#fff" opacity=".9"/>
    <path d="M14,44 Q50,-12 86,44" fill="none" stroke="${KA_OL}" stroke-width="8" stroke-linecap="round"/>
    <path d="M80,30 L92,19 M85,41 L99,35${o&&o.girl?' M70,22 L77,8':''}" fill="none" stroke="${KA_OL}" stroke-width="5" stroke-linecap="round"/>`},
  qosh:{w:110,h:40,draw:o=>`${o&&o.ids?'<rect x="-4" y="-10" width="118" height="60" fill="transparent"/>':''}
    <path d="M8,32 Q55,-2 102,32 Q105,39 96,38 Q55,14 14,38 Q5,39 8,32Z" fill="url(#kaHair)" stroke="${KA_OL}" stroke-width="3" stroke-linejoin="round"/>`},
  burun:{w:70,h:56,draw:o=>`${o&&o.ids?'<circle cx="35" cy="30" r="38" fill="transparent"/>':''}
    <ellipse cx="35" cy="30" rx="24" ry="18" fill="#f7b28b" stroke="${KA_OL}" stroke-width="4"/>
    <ellipse cx="27" cy="23" rx="8" ry="4.5" fill="#fff" opacity=".7"/>`},
  ogiz:{w:160,h:112,draw:o=>{const c='kaM'+(++kaUid),P='M12,24 Q80,40 148,24 Q142,104 80,108 Q18,104 12,24Z',ids=o&&o.ids;
    return `<defs><clipPath id="${c}"><path d="${P}"/></clipPath></defs>
    <path d="${P}" fill="#7d1d30"/>
    <g clip-path="url(#${c})">
      <g${kaA('tish',ids)}><path d="M0,0 L160,0 L160,58 Q80,70 0,58Z" fill="#fff"/><path d="M54,46 L54,66 M80,48 L80,68 M106,46 L106,66" stroke="#dcdce6" stroke-width="4"/></g>
      <g${kaA('til',ids)}><ellipse cx="80" cy="106" rx="44" ry="27" fill="url(#kaTongue)"/><path d="M80,86 L80,104" stroke="#d94a66" stroke-width="4" stroke-linecap="round"/></g></g>
    <g${kaA('lab',ids)}><path d="${P}" fill="none" stroke="${KA_OL}" stroke-width="17" stroke-linejoin="round"/>
      <path d="${P}" fill="none" stroke="#ff8a99" stroke-width="10" stroke-linejoin="round"/>
      <path d="M5,18 Q0,26 7,31 M155,18 Q160,26 153,31" fill="none" stroke="${KA_OL}" stroke-width="4" stroke-linecap="round"/></g>`}},
  quloq:{w:70,h:110,draw:o=>`<path d="M10,20 Q34,0 54,14 Q70,30 66,58 Q62,92 38,104 Q22,110 12,98" fill="url(#kaSkin)" ${KO}/>
    <path d="M26,32 Q48,28 49,52 Q49,74 33,84" fill="none" stroke="#eea07f" stroke-width="8" stroke-linecap="round"/>`}
};
/* a’zolar boshdagi joyi: [markaz x, markaz y, ko‘zgu (chap tomon)]; s — o‘lcham */
const KP={qosh:{s:1,at:[[128,140,1],[272,140]]},koz:{s:1,at:[[128,214,1],[272,214]]},burun:{s:1,at:[[200,283]]},
  ogiz:{s:.85,at:[[200,352]]},quloq:{s:1,at:[[13,236,1],[387,236]]}};
const kaPlace=(id,[cx,cy,m],extra)=>{const p=KPART[id],s=KP[id].s;
  return `translate(${m?cx+p.w*s/2:cx-p.w*s/2},${cy-p.h*s/2}) scale(${m?-s:s},${s})`};
function kaPartSVG(id,o){const p=KPART[id];return `<svg viewBox="0 0 ${p.w} ${p.h}" xmlns="http://www.w3.org/2000/svg" overflow="visible">${p.draw(o)}</svg>`}
/* soch: orqa (qizaloqda uzun soch) va old (peshona) qismlari */
function kaHairBack(hair){return hair==='girl'?`<path d="M14,214 Q6,22 200,14 Q394,22 386,214 L398,420 Q396,456 352,450 L48,450 Q4,456 2,420Z" fill="url(#kaHairG)" ${KO}/>`:''}
function kaHairFront(hair){
  if(hair==='girl')return `<path d="M16,240 Q2,34 200,20 Q398,34 384,240 Q370,132 306,104 Q268,152 200,118 Q132,152 94,104 Q30,132 16,240Z" fill="url(#kaHairG)" ${KO}/>
    <path d="M84,70 Q140,38 214,40" fill="none" stroke="#8a4f33" stroke-width="10" stroke-linecap="round" opacity=".7"/>
    <g transform="translate(318,58) rotate(18)"><path d="M0,0 L-46,-26 Q-56,0 -46,26Z M0,0 L46,-26 Q56,0 46,26Z" fill="url(#kaBow)" ${KO}/><circle r="13" fill="#ff5fa2" ${KO}/></g>`;
  return `<path d="M16,236 Q4,38 200,22 Q396,38 384,236 Q374,140 332,108 Q302,140 252,116 Q222,150 172,118 Q132,150 100,116 Q50,140 16,236Z" fill="url(#kaHair)" ${KO}/>
    <path d="M190,26 Q196,-12 232,2 Q212,10 210,28Z" fill="url(#kaHair)" ${KO}/>
    <path d="M86,72 Q146,40 222,44" fill="none" stroke="#a87449" stroke-width="10" stroke-linecap="round" opacity=".75"/>`}
/* butun bosh (lokal koordinatada). parts:false — 3-bosqich uchun bo‘sh yuz (faqat soch, yuz, qizillik) */
function kaHead(o){const ids=o.ids,part=(id,cls)=>KP[id].at.map(a=>`<g${cls?` class="${cls}"`:''}><g transform="${kaPlace(id,a)}">${KPART[id].draw(o)}</g></g>`).join('');
  return `${kaHairBack(o.hair)}
    ${o.parts?`<g${kaA('quloq',ids)}>${part('quloq')}</g>`:''}
    <ellipse cx="200" cy="220" rx="178" ry="190" fill="url(#kaSkin)" ${KO}/>
    <ellipse cx="96" cy="300" rx="44" ry="30" fill="url(#kaBlush)"/><ellipse cx="304" cy="300" rx="44" ry="30" fill="url(#kaBlush)"/>
    ${kaHairFront(o.hair)}
    ${o.parts?`<g${kaA('qosh',ids)}>${part('qosh')}</g><g${kaA('koz',ids)}>${part('koz','kd-eye')}</g>
      <g${kaA('burun',ids)}>${part('burun')}</g><g${kaA('ogiz',ids)}>${part('ogiz')}</g>`:''}`}
function kaStar(cx,cy,R,r){let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r:R;d+=(k?'L':'M')+(cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1)}return d+'Z'}
/* korsat uchun bolakay. Har a’zo — data-id li guruh (o‘zida transform yo‘q — animatsiya joyini buzmasin);
   yuz a’zolari "bosh" ichida, tish/til/lab — "ogiz" ichida (shuning uchun "Bosh!" deyilganda ko‘z bosilsa ham to‘g‘ri). */
function kidSVG(){kaDefs();
  const hand=(x,y,f)=>`<g transform="translate(${x},${y}) scale(${f},1)">
      <rect x="-31" y="2" width="17" height="38" rx="8.5" fill="url(#kaLimb)" ${KO}/><rect x="-15" y="4" width="17" height="44" rx="8.5" fill="url(#kaLimb)" ${KO}/>
      <rect x="1" y="4" width="17" height="42" rx="8.5" fill="url(#kaLimb)" ${KO}/><rect x="17" y="2" width="15" height="34" rx="7.5" fill="url(#kaLimb)" ${KO}/>
      <ellipse cx="0" cy="0" rx="35" ry="30" fill="url(#kaLimb)" ${KO}/>
      <ellipse cx="31" cy="-10" rx="10" ry="19" transform="rotate(-38 31 -10)" fill="url(#kaLimb)" ${KO}/></g>`;
  const SL='#fca346';
  const arm=(cls,d,sx,sy,sl,sc,hx,hy,f)=>`<g class="${cls}"><path d="${d}" fill="none" stroke="${KA_OL}" stroke-width="58" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#fdd3b4" stroke-width="47" stroke-linecap="round"/>${hand(hx,hy,f)}
      <circle cx="${sx}" cy="${sy}" r="41" fill="${SL}" ${KO}/>
      <path d="${sl}" fill="none" stroke="${KA_OL}" stroke-width="82"/><path d="${sl}" fill="none" stroke="#e0651a" stroke-width="72"/>
      <path d="${sc}" fill="none" stroke="${SL}" stroke-width="72"/><circle cx="${sx}" cy="${sy}" r="36" fill="${SL}"/></g>`;
  const foot='M306,848 L306,884 Q306,906 282,906 L220,906 Q194,906 194,886 Q194,866 220,862 L262,848Z';
  return `<svg class="kd-svg" viewBox="0 0 640 940" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="320" cy="910" rx="170" ry="20" fill="rgba(40,80,20,.22)"/>
  <g class="kd-p kd-oyoq" data-id="oyoq">
    <rect x="254" y="716" width="54" height="150" rx="26" fill="url(#kaLimb)" ${KO}/><rect x="332" y="716" width="54" height="150" rx="26" fill="url(#kaLimb)" ${KO}/>
    <path d="${foot}" fill="url(#kaLimb)" ${KO}/><path d="${foot}" transform="translate(640,0) scale(-1,1)" fill="url(#kaLimb)" ${KO}/></g>
  <path d="M236,650 L404,650 Q414,700 418,754 L336,754 L320,712 L304,754 L222,754 Q226,700 236,650Z" fill="url(#kaPants)" ${KO}/>
  <path d="M240,668 L400,668" stroke="#2a4fae" stroke-width="5" opacity=".55"/>
  <g class="kd-p kd-qol" data-id="qol">
    ${arm('kd-arm l','M222,500 Q172,562 152,640',222,500,'M222,500 Q202,524.8 186.8,552.2','M222,500 Q205.5,520.5 192.3,542.7',150,666,1)}
    ${arm('kd-arm r','M418,500 Q468,562 488,640',418,500,'M418,500 Q438,524.8 453.2,552.2','M418,500 Q434.5,520.5 447.7,542.7',490,666,-1)}</g>
  <path d="M248,458 Q320,488 392,458 L430,476 Q444,520 422,592 L416,676 L224,676 L218,592 Q196,520 210,476Z" fill="url(#kaShirt)" ${KO}/>
  <path d="M${kaStar(320,584,40,17).slice(1)}" fill="#ffe14d" stroke="#e8a20c" stroke-width="5" stroke-linejoin="round"/>
  <rect x="294" y="400" width="52" height="76" rx="18" fill="url(#kaLimb)" ${KO}/>
  <ellipse cx="320" cy="420" rx="28" ry="11" fill="#eeaa86" opacity=".8"/>
  <path d="M280,466 Q320,500 360,466" fill="none" stroke="#e0651a" stroke-width="10" stroke-linecap="round"/>
  <g class="kd-p kd-bosh" data-id="bosh"><g transform="translate(126,40) scale(.97)">${kaHead({hair:'boy',parts:true,ids:true})}</g></g>
  </svg>`}

/* sahna koordinatasi (area ichida) — telefon burilgan bo‘lsa ham to‘g‘ri */
function areaBox(ctx,n){const A=ctx.center(ctx.area),c=ctx.center(n);
  return {x:c.x-(A.x-ctx.area.offsetWidth/2),y:c.y-(A.y-ctx.area.offsetHeight/2)}}

/* korsat — Bolakayga ko‘rsat: a’zo nomi aytiladi, bola katta bolakay rasmidagi shu a’zoni bosadi.
   tish / til / lab — og‘iz kattalashtirib ko‘rsatiladi. lv.rounds: ['bosh','koz',...] */
async function korsat(lv,ctx){
  const {el,G}=ctx,ZOOM=['tish','til','lab'];
  await ctx.rounds([lv],async()=>{
    const R=lv.rounds;ctx.addRounds(R.length-1);
    const box=el('div','kd-box');box.innerHTML=kidSVG();ctx.area.appendChild(box);const svg=box.firstElementChild;
    const kid=el('div','kd-kid');box.replaceChild(kid,svg);kid.appendChild(svg);
    for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id],zoom=ZOOM.includes(id);
      box.dataset.t=id;
      if(zoom&&!box.classList.contains('zoom')){box.classList.add('zoom');await ctx.wait(800)}
      ctx.task(toy.name+' qayerda?',toy.audio);
      await new Promise(res=>{let done=false,busy=false;
        box.onclick=async e=>{if(done||busy)return;const p=e.target.closest('[data-id]');if(!p)return;
          const ids=[];for(let q=p;q&&q!==svg;q=q.parentNode)if(q.dataset&&q.dataset.id)ids.push(q.dataset.id);
          const inner=ids[0];if(zoom&&!ZOOM.includes(inner))return;            /* kattalashganda og‘izdan tashqarisi hisobga olinmaydi */
          const part=svg.querySelector('[data-id="'+id+'"]');
          if(ids.includes(id)){done=true;
            const c=areaBox(ctx,part),lab=el('div','kd-tag',ctx.T(toy.name));lab.style.left=c.x+'px';lab.style.top=c.y+'px';ctx.area.appendChild(lab);
            part.classList.add('kd-on');kid.classList.add('kd-yay','kd-'+id+'-yay');ctx.right(lab,true);
            await Promise.all([ctx.say(toy.audio),ctx.wait(1300)]);ctx.praise(true);await ctx.wait(500);
            part.classList.remove('kd-on');kid.classList.remove('kd-yay','kd-'+id+'-yay');lab.classList.add('bye');setTimeout(()=>lab.remove(),400);res()}
          else{busy=true;const bad=svg.querySelector('[data-id="'+inner+'"]');bad.classList.remove('kd-bad');void bad.getBoundingClientRect();bad.classList.add('kd-bad');
            ctx.wrong(null,true);                                          /* bosilgan a’zoning nomi aytiladi, keyin savol qayta */
            await ctx.wait(450);await ctx.say(G.toys[inner].audio);await ctx.wait(350);bad.classList.remove('kd-bad');busy=false;if(!done)ctx.say(toy.audio)}}});
      box.onclick=null;
      if(i<R.length-1)ctx.tick()}
    await ctx.wait(300);
  });
}

/* yuz — Yuz yasaymiz: bo‘sh yuz turadi; "Burun!" — bola 3 tugmadan to‘g‘risini bosadi, u yuzdagi joyiga uchib boradi.
   Juft a’zolar (ko‘z, qosh, quloq) ikkala tomonga boradi. Yuz tayyor bo‘lgach jonlanadi (ko‘z qisadi, qosh o‘ynaydi).
   lv.faces: [{hair:'boy'|'girl', rounds:[{t:'qosh',o:['qol','tish']},...]}] */
/* 3-bosqich yuzi: div 540×560 px, ichida bosh (viewBox -45 -15 490 508 → 1 lokal = YZ_S px) */
const YZ_S=540/490,YZ_X=45,YZ_Y=15;
async function yuz(lv,ctx){
  const {el,G,media}=ctx,F=lv.faces;kaDefs();
  await ctx.rounds(F,async(f,fi)=>{
    ctx.addRounds(f.rounds.length-1);
    const girl=f.hair==='girl';
    const face=el('div','yz-face'+(girl?' girl':''),`<div class="yz-mirror"></div><svg class="yz-head" viewBox="-45 -15 490 508" xmlns="http://www.w3.org/2000/svg">${kaHead({hair:f.hair,parts:false})}</svg>`);
    ctx.area.appendChild(face);
    const slots={};for(const id in KP)slots[id]=KP[id].at.map(([cx,cy,m])=>{const p=KPART[id],s=KP[id].s,w=p.w*s*YZ_S,h=p.h*s*YZ_S;
      const sl=el('div','yz-slot yz-'+id+(m?' m':''));Object.assign(sl.style,{left:((cx+YZ_X)*YZ_S-w/2)+'px',top:((cy+YZ_Y)*YZ_S-h/2)+'px',width:w+'px',height:h+'px'});
      face.appendChild(sl);return sl});
    const flyTo=(from,slot,id)=>new Promise(res=>{const A=areaBox(ctx,from),B=areaBox(ctx,slot),fw=from.offsetWidth,fh=from.offsetHeight,sw=slot.offsetWidth,sh=slot.offsetHeight;
      const c=el('div','yz-fly'+(slot.classList.contains('m')?' m':''),kaPartSVG(id,{girl}));
      Object.assign(c.style,{left:(A.x-fw/2)+'px',top:(A.y-fh/2)+'px',width:fw+'px',height:fh+'px'});ctx.area.appendChild(c);c.getBoundingClientRect();
      Object.assign(c.style,{left:(B.x-sw/2)+'px',top:(B.y-sh/2)+'px',width:sw+'px',height:sh+'px'});
      setTimeout(()=>{slot.innerHTML=kaPartSVG(id,{girl});slot.classList.remove('want');slot.classList.add('full');c.remove();res()},750)});
    const R=f.rounds;
    for(let i=0;i<R.length;i++){const r=R[i],toy=G.toys[r.t];
      face.dataset.t=r.t;slots[r.t].forEach(s=>s.classList.add('want'));
      ctx.task(toy.name+'!',toy.audio);
      const bs=ctx.shuffle([r.t,...r.o]).map((id,j)=>{const it=G.toys[id];const b=el('div','yl-btn sr-btn yz-btn b'+j);b.dataset.id=id;b.style.animationDelay=(.1+.1*j)+'s';
        b.appendChild(media(it,170));b.appendChild(el('div','bq-lab',ctx.T(it.name)));ctx.area.appendChild(b);return b});
      await pick1(ctx,bs,n=>n.dataset.id===r.t,async n=>{const from=n.querySelector('img')||n;
          await Promise.all([ctx.say(toy.audio),...slots[r.t].map(s=>flyTo(from,s,r.t))])},
        ()=>setTimeout(()=>ctx.say(toy.audio),500));
      await ctx.wait(350);bs.forEach(b=>b.classList.add('bye'));await ctx.wait(320);bs.forEach(b=>b.remove());
      if(i<R.length-1)ctx.tick()}
    /* yuz jonlanadi */
    delete face.dataset.t;ctx.task(lv.done||'Yuz tayyor!');await ctx.wait(300);
    face.classList.add('alive');sfxSafe(ctx);face.appendChild(el('div','sr-cap yz-cap',ctx.T(f.caption||(girl?'Juda chiroyli!':'Ajoyib yuz!'))));
    for(let k=0;k<14;k++){const c=el('div','yl-conf',['🎉','⭐','🎈','✨'][k%4]);c.style.left=(360+Math.random()*1100)+'px';c.style.bottom='260px';c.style.animationDelay=(Math.random()*.6)+'s';ctx.area.appendChild(c)}
    await ctx.wait(2800);
  });
}


/* ---------- TASODIFIY RESURSLAR (har o‘yin boshida yangi to‘plam) ----------
   data.js: pool:{mix:{<guruh>:soni, '*':soni}} — toys[id].g guruhi bo‘yicha aralash tanlanadi; learn order:'pool' → shu to‘plam.
   Boshqa bosqichlar (ajrat, manzara) ham G._S to‘plamidan oladi, yetmasa butun zaxiradan to‘ldiradi. */
function pool(ctx){const G=ctx.G,P=G.pool;if(!P)return;
  if(!G._tpl)G._tpl=JSON.stringify(G.levels);
  const L=JSON.parse(G._tpl),all=Object.keys(G.toys),mix=P.mix||{'*':P.n||8};let S=[];
  /* pool.need:{xossa:soni} — to‘plamda kamida shuncha shu xossali narsa bo‘lsin (keyingi bosqichlar faqat to‘plamdan oladi).
     'who' — bosqich ro‘yxatida (lv.list[].who) vaziyati bor narsa. Shart bajarilguncha qayta tanlanadi. */
  const whoS=new Set();L.forEach(lv=>(lv.list||[]).forEach(x=>whoS.add(x.who)));
  const plS=new Set();L.forEach(lv=>Object.keys(lv.places||{}).forEach(k=>plS.add(k)));
  const has=(id,k)=>k==='who'?whoS.has(id):k==='pl'?plS.has(id):!!G.toys[id][k],need=P.need||{};
  const fits=()=>Object.keys(need).every(k=>S.filter(id=>has(id,k)).length>=need[k])&&!(P.apart||[]).some(g=>g.every(id=>S.includes(id)));
  const take=(list,n)=>{for(const id of ctx.shuffle(list)){if(n<=0)break;if(!S.includes(id)){S.push(id);n--}}};
  for(let tr=0;tr<400;tr++){S=[];
    for(const g in mix)if(g!=='*')take(all.filter(id=>G.toys[id].g===g),mix[g]);
    if(mix['*'])take(all,mix['*']);
    if(fits())break}
  /* pool.head — doim birinchi keladiganlar (masalan 4 fasl), qolgani aralashadi */
  G._S=(P.head||[]).concat(ctx.shuffle(S.filter(id=>!(P.head||[]).includes(id))));L.forEach(lv=>{if(lv.order==='pool')lv.order=G._S.slice()});G.levels=L}
/* to‘plamdan shart bo‘yicha n ta (avval to‘plamdagilar, yetmasa zaxiradan), takrorsiz */
/* inS — narsa o‘yin to‘plamida bormi (to‘plam bo‘lmasa — hammasi). Javob variantlari (chalg‘ituvchilar) ham shundan olinadi. */
function inS(G,id){return !G._S||G._S.includes(id)}
function fromPool(ctx,ok,n,skip=[]){const G=ctx.G,S=G._S||[],all=Object.keys(G.toys);
  const a=ctx.shuffle(S.filter(id=>ok(id)&&!skip.includes(id))),b=ctx.shuffle(all.filter(id=>ok(id)&&!S.includes(id)&&!skip.includes(id)));
  /* skip — faqat "takrorlanmasin" istagi: o‘rganilganlar (S) yetmasa, begonadan oldin S ichidagi takrorlar olinadi */
  const a2=ctx.shuffle(S.filter(id=>ok(id)&&skip.includes(id)));
  return a.concat(a2,b).slice(0,n)}

/* ajrat — Osmonmi, yermi?: rasm chiqadi, bola osmonni yoki yerni bosadi (yoki rasmni sudraydi).
   lv.bins:{osmon:{name,audio,icon}, yer:{...}}, lv.n — nechta rasm (guruhlarga teng bo‘linadi). toys[id].g — to‘g‘ri guruh. */
async function ajrat(lv,ctx){
  const {el,G,media}=ctx,B=lv.bins,gs=Object.keys(B),n=lv.n||6,per=Math.ceil(n/gs.length);
  let R=[];gs.forEach(g=>R=R.concat(fromPool(ctx,id=>G.toys[id].g===g,per)));
  R=ctx.shuffle(R).slice(0,n);
  for(let k=2;k<R.length;k++)if(G.toys[R[k]].g===G.toys[R[k-1]].g&&G.toys[R[k]].g===G.toys[R[k-2]].g){const j=R.findIndex((x,q)=>q>k&&G.toys[x].g!==G.toys[R[k]].g);if(j>0)[R[k],R[j]]=[R[j],R[k]]}
  ctx.addRounds(R.length-1);
  /* lv.layout:'grid' — 4 ta uycha (2×2), har biri rasm (bins[g].img) bilan; lv.q:'{n} qaysi faslda?', lv.qAudio — so‘zdan keyin aytiladi */
  const grid=lv.layout==='grid',IS=grid?120:170;
  const sc=el('div','aj-scene'+(grid?' aj-grid':''));ctx.area.appendChild(sc);
  const Z={},fill={};gs.forEach((g,q)=>{const z=el('div','aj-zone aj-'+g+' q'+q,(B[g].img?`<img class="aj-im" src="${B[g].img}" alt="">`:'')+`<div class="aj-lab">${B[g].icon?`<i>${B[g].icon}</i> `:''}<b>${ctx.T(B[g].name)}</b></div>`);z.dataset.g=g;sc.appendChild(z);Z[g]=z;fill[g]=0});
  if(!grid)sc.insertAdjacentHTML('beforeend','<i class="aj-cl c1"></i><i class="aj-cl c2"></i>');
  const hold=el('div','aj-hold');ctx.area.appendChild(hold);
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id];
    const card=el('div','aj-card');card.dataset.id=id;card.appendChild(media(toy,250));hold.appendChild(card);
    card.addEventListener('pointerdown',()=>{if(!card.classList.contains('lock'))ctx.say(toy.audio)});
    sc.dataset.t=toy.g;
    if(lv.qAudio)taskSeq(ctx,(lv.q||'{n} qayerda?').replace('{n}',ctx.T(toy.name)),[toy.audio,lv.qAudio]);
    else ctx.task((lv.q||'{n} qayerda?').replace('{n}',ctx.T(toy.name)),toy.audio);
    await new Promise(res=>{let done=false;
      const go=async z=>{if(done)return;const g=z.dataset.g;
        if(g!==toy.g){ctx.wrong(z,true);setTimeout(()=>{if(!done)ctx.say(toy.audio)},500);return}
        done=true;card.classList.add('lock');delete sc.dataset.t;Object.values(Z).forEach(q=>q.onclick=null);
        const k=fill[g]++,zb=areaBox(ctx,z),cb=areaBox(ctx,card),zw=z.offsetWidth;
        const it=el('div','aj-it');it.appendChild(media(toy,IS));
        const tx=grid?zb.x-zw/2+(k%3+.5)*zw/3:zb.x-zw/2+(k+.5)*zw/4,ty=grid?zb.y+30-Math.floor(k/3)*110:zb.y+(g===gs[0]?10:30);
        Object.assign(it.style,{left:(cb.x-110)+'px',top:(cb.y-110)+'px',width:'220px',height:'220px'});ctx.area.appendChild(it);card.style.visibility='hidden';
        it.getBoundingClientRect();Object.assign(it.style,{left:(tx-IS/2)+'px',top:(ty-IS/2)+'px',width:IS+'px',height:IS+'px'});
        ctx.right(z,true);z.classList.remove('yay');void z.offsetWidth;z.classList.add('yay');
        await ctx.say(toy.audio);await ctx.say(B[g].audio);ctx.praise(true);await ctx.wait(500);card.remove();res()};
      Object.values(Z).forEach(z=>z.onclick=()=>go(z));
      ctx.draggable(card,{targets:()=>Object.values(Z),onDrop:t=>{go(t);return t.dataset.g===toy.g}});
    });
    if(i<R.length-1)ctx.tick()}
  ctx.task(lv.done||'Barakalla!');sfxSafe(ctx);await ctx.wait(1400);
}

/* manzara — Manzara yasaymiz: bo‘sh manzaraga aytilgan narsa qo‘yiladi (3 tugma, to‘g‘ri rasm joyiga uchib boradi).
   lv.places:{id:[cx,cy,w]} — manzara (1120×560) ichida joy; lv.scenes:[{sky:'kun'|'kech', n:5, caption}] —
   har manzarada joylardan tasodifiy n tasi (avval o‘yin to‘plamidagilari); oxirida manzara jonlanadi. */
async function manzara(lv,ctx){
  const {el,G,media}=ctx,PL=lv.places,used=[];
  await ctx.rounds(lv.scenes,async(sn,si)=>{
    const T=fromPool(ctx,id=>!!PL[id],sn.n||5,used);used.push(...T);
    ctx.addRounds(T.length-1);
    const sc=el('div','mz-scene mz-'+(sn.sky||'kun'),'<div class="mz-sky"></div><div class="mz-hill h1"></div><div class="mz-hill h2"></div>');ctx.area.appendChild(sc);
    const slot=id=>{const [cx,cy,w]=PL[id],s=el('div','mz-slot mz-'+id);Object.assign(s.style,{left:(cx-w/2)+'px',top:(cy-w*.42)+'px',width:w+'px',height:(w*.84)+'px',zIndex:Math.round(cy)});sc.appendChild(s);return s};
    for(let i=0;i<T.length;i++){const id=T[i],toy=G.toys[id],s=slot(id);s.classList.add('want');sc.dataset.t=id;
      ctx.task(ctx.T(toy.name)+'!',toy.audio);
      const o=fromPool(ctx,x=>x!==id,2,T.slice(0,i));
      const bs=ctx.shuffle([id,...o]).map((x,j)=>{const it=G.toys[x];const b=el('div','yl-btn sr-btn yz-btn b'+j);b.dataset.id=x;b.style.animationDelay=(.1+.1*j)+'s';
        b.appendChild(media(it,170));b.appendChild(el('div','bq-lab',ctx.T(it.name)));ctx.area.appendChild(b);return b});
      await pick1(ctx,bs,n=>n.dataset.id===id,async n=>{const from=n.querySelector('img')||n,A=areaBox(ctx,from),Bx=areaBox(ctx,s),fw=from.offsetWidth,fh=from.offsetHeight,sw=s.offsetWidth,sh=s.offsetHeight;
          const c=el('div','mz-fly');c.appendChild(media(toy,200));Object.assign(c.style,{left:(A.x-fw/2)+'px',top:(A.y-fh/2)+'px',width:fw+'px',height:fh+'px'});ctx.area.appendChild(c);c.getBoundingClientRect();
          Object.assign(c.style,{left:(Bx.x-sw/2)+'px',top:(Bx.y-sh/2)+'px',width:sw+'px',height:sh+'px'});
          await Promise.all([ctx.say(toy.audio),ctx.wait(750)]);s.appendChild(media(toy,200));s.classList.remove('want');s.classList.add('full');c.remove()},
        ()=>setTimeout(()=>ctx.say(toy.audio),500));
      await ctx.wait(350);bs.forEach(b=>b.classList.add('bye'));await ctx.wait(320);bs.forEach(b=>b.remove());
      if(i<T.length-1)ctx.tick()}
    /* manzara jonlanadi */
    delete sc.dataset.t;ctx.task(lv.done||'Manzara tayyor!');await ctx.wait(300);sc.classList.add('alive');sfxSafe(ctx);
    ['🐦','🦋','🐦'].forEach((e,k)=>sc.appendChild(el('div','mz-bird b'+k,e)));
    sc.appendChild(el('div','sr-cap mz-cap',ctx.T(sn.caption||(si?'Juda chiroyli!':'Ajoyib manzara!'))));
    for(let k=0;k<14;k++){const c=el('div','yl-conf',['🎉','⭐','🌼','✨'][k%4]);c.style.left=(360+Math.random()*1100)+'px';c.style.bottom='260px';c.style.animationDelay=(Math.random()*.6)+'s';ctx.area.appendChild(c)}
    await ctx.wait(3200);
  });
}

/* bog — Sehrli bog‘ (o‘qiy olmaydigan bolalar uchun, yozuvsiz): bog‘dagi narsalar uxlab yotibdi (kulrang, 💤).
   So‘z aytiladi ("Bulut!"), bola bog‘dan shu narsani topib bosadi — u uyg‘onadi (o‘sadi / chiqadi / yomg‘ir yog‘diradi),
   bog‘ asta-sekin rangga kiradi. Xato bosilsa — bosilgan narsaning nomi aytiladi, keyin savol qaytariladi.
   lv.places:{id:[cx,cy,w]} (1120×560 koordinatada; sahna 1360×680 ga kattalashtiriladi),
   lv.scenes:[{sky:'kun'|'kech', n:5, decoy:2}] — n ta topshiriq + decoy ta qo‘shimcha uxlovchi (oxirida hammasi uyg‘onadi). */
const BOG_K={daraxt:'grow',gul:'grow',ormon:'grow',maysa:'grow',tog:'rise',quyosh:'rise',kamalak:'wipe',daryo:'wipe',kol:'wipe',bulut:'float',tosh:'drop'};
async function bog(lv,ctx){
  const {el,G,media}=ctx,PL=lv.places,K=1360/1120,used=[];
  await ctx.rounds(lv.scenes,async(sn,si)=>{
    const T=fromPool(ctx,id=>!!PL[id],sn.n||5,used);used.push(...T);
    const D=fromPool(ctx,id=>!!PL[id]&&!T.includes(id)&&inS(G,id),sn.decoy==null?2:sn.decoy);  /* uxlab yotganlar ham faqat o‘rganilganlardan */
    ctx.addRounds(T.length-1);
    const sc=el('div','bg-scene mz-'+(sn.sky||'kun'),'<div class="mz-sky"></div><div class="mz-hill h1"></div><div class="mz-hill h2"></div>');
    sc.style.setProperty('--life','0');ctx.area.appendChild(sc);
    const obj={};
    ctx.shuffle([...T,...D]).forEach((id,j)=>{const [cx,cy,w]=PL[id],o=el('div','bg-o bg-'+id+' sleep');o.dataset.id=id;
      Object.assign(o.style,{left:(cx-w/2)*K+'px',top:(cy-w*.42)*K+'px',width:w*K+'px',height:w*.84*K+'px',zIndex:Math.round(cy),animationDelay:(-j*.37)+'s'});
      o.appendChild(media(G.toys[id],260));sc.appendChild(o);obj[id]=o});
    const fx=(o,id)=>{const c=areaBox(ctx,o),A=areaBox(ctx,sc),x=c.x-(A.x-sc.offsetWidth/2),y=c.y-(A.y-sc.offsetHeight/2);
      if(id==='bulut'||id==='yomgir'){const r=el('div','bg-rain');Object.assign(r.style,{left:(x-o.offsetWidth*.4)+'px',top:(y+o.offsetHeight*.25)+'px',width:o.offsetWidth*.8+'px'});
        for(let k=0;k<18;k++){const d=el('i');d.style.left=(Math.random()*100)+'%';d.style.animationDelay=(Math.random()*.9)+'s';r.appendChild(d)}
        sc.appendChild(r);setTimeout(()=>r.remove(),2600)}
      if(id==='quyosh'){const g=el('div','bg-glow');Object.assign(g.style,{left:x+'px',top:y+'px'});sc.appendChild(g)}
      ctx.sparks(c.x,c.y,30)};
    let woke=0;const total=T.length+D.length;
    const wake=(o,id)=>{o.classList.remove('sleep');o.classList.add('wake',BOG_K[id]||'pop');woke++;sc.style.setProperty('--life',String(woke/total));fx(o,id)};
    for(let i=0;i<T.length;i++){const id=T[i],toy=G.toys[id];sc.dataset.t=id;
      ctx.task(ctx.T(toy.name)+'!',toy.audio);
      await new Promise(res=>{let done=false,busy=false;const nodes=Object.values(obj).filter(o=>o.classList.contains('sleep'));
        nodes.forEach(o=>o.onclick=async()=>{if(done||busy)return;
          if(o.dataset.id===id){done=true;nodes.forEach(q=>q.onclick=null);delete sc.dataset.t;ctx.right(o,true);wake(o,id);
            await Promise.all([ctx.say(toy.audio),ctx.wait(1100)]);ctx.praise(true);await ctx.wait(700);res()}
          else{busy=true;ctx.wrong(o,true);await ctx.say(G.toys[o.dataset.id].audio);await ctx.wait(300);busy=false;if(!done)ctx.say(toy.audio)}})});
      if(i<T.length-1)ctx.tick()}
    /* bog‘ to‘liq uyg‘onadi */
    ctx.task('');await ctx.wait(300);
    for(const o of Object.values(obj).filter(o=>o.classList.contains('sleep'))){wake(o,o.dataset.id);await ctx.wait(380)}
    sc.classList.add('alive');sfxSafe(ctx);
    ['🐦','🦋','🐦'].forEach((e,k)=>sc.appendChild(el('div','mz-bird b'+k,e)));
    if(!G.noText)sc.appendChild(el('div','sr-cap mz-cap',ctx.T(sn.caption||'Ajoyib!')));
    for(let k=0;k<14;k++){const c=el('div','yl-conf',['🎉','⭐','🌼','✨'][k%4]);c.style.left=(260+Math.random()*1300)+'px';c.style.bottom='160px';c.style.animationDelay=(Math.random()*.6)+'s';ctx.area.appendChild(c)}
    await ctx.wait(3400);
  });
}

/* topshiriq matni + bir nechta ovoz ketma-ket (🔊 tugmasi hammasini qayta aytadi) */
function taskSeq(ctx,text,list){const t=ctx.task(text),b=ctx.el('button','spk',ctx.icons.spk);t.appendChild(b);
  const go=async()=>{b.classList.add('talk');for(const a of list)await ctx.say(a);b.classList.remove('talk')};
  b.onclick=e=>{e.stopPropagation();go()};go();return t}

/* daraxt — Sehrli daraxt (Fasllar): "Daraxtni kuzgi ko‘rinishga keltir!" — bola 4 fasl tugmasidan birini bosadi,
   daraxt shu faslga o‘tadi: bahor — och yashil barg va pushti gullar, yoz — to‘q yashil va olmalar,
   kuz — sariq-to‘q sariq barg, barglar to‘kiladi, qish — yalang‘och shoxlarda qor, qor yog‘adi. Osmon va yer ham o‘zgaradi.
   Har to‘g‘ri javobdan keyin daraxt yonida shu faslning 2 ta belgisi chiqadi (avval o‘yin to‘plamidagilar).
   Xato bosilsa — bosilgan faslning nomi aytiladi, keyin buyruq qaytariladi.
   lv.seasons:{bahor:{q,audio},...} (tartib: bahor, yoz, kuz, qish), lv.n — nechta buyruq (ketma-ket bir xil fasl kelmaydi). */
const DR_FX={bahor:['🌸','🌸','🌸','🌸','🦋','🌸','🦋'],yoz:['🦋','🐝','🦋','🐝'],kuz:['🍂','🍁','🍂','🍁','🍂','🍁','🍂','🍁','🍂','🍁','🍂','🍁'],qish:['❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️','❄️']};
function drTree(){
  const crown=[[300,165,100],[205,225,88],[395,225,88],[150,315,72],[450,315,72],[235,325,92],[365,325,92],[300,255,104]];
  const C=crown.map(([x,y,r],k)=>`<circle class="dr-c c${k%2}" cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const pts=[[300,110],[225,180],[375,180],[160,285],[440,285],[255,250],[345,245],[300,330],[205,350],[395,350],[300,195],[465,345],[135,345],[255,385],[345,390]];
  const BL=pts.map(([x,y],k)=>`<g transform="translate(${x} ${y})"><g class="dr-bl" style="transition-delay:${(k*.06).toFixed(2)}s"><circle r="17" fill="#ffc0da" stroke="#e0679a" stroke-width="3"/><circle r="6" fill="#ffd43b"/></g></g>`).join('');
  const FR=pts.filter((p,k)=>k%2===0).map(([x,y],k)=>`<g transform="translate(${x+8} ${y+14})"><g class="dr-fr" style="transition-delay:${(k*.08).toFixed(2)}s"><circle r="19" fill="#ef3b3b" stroke="#8a1d1d" stroke-width="3"/><path d="M0-18 q6-12 16-10 q-4 10-16 10z" fill="#4caf50"/><circle cx="-6" cy="-6" r="5" fill="#fff" opacity=".55"/></g></g>`).join('');
  const BR='M300 470 Q235 415 180 340 M300 455 Q370 400 425 335 M300 390 Q298 300 300 190 M300 420 Q225 335 232 250 M300 405 Q378 325 368 245 M180 340 L135 300 M425 335 L470 295 M232 250 L205 200 M368 245 L398 198 M300 190 L300 140';
  return `<svg class="dr-tree" viewBox="0 0 600 660"><ellipse cx="300" cy="640" rx="150" ry="18" fill="rgba(0,0,0,.14)"/>
    <path d="M300 645 L300 300" stroke="#7a4a2a" stroke-width="52" stroke-linecap="round" fill="none"/>
    <path d="${BR}" stroke="#7a4a2a" stroke-width="20" stroke-linecap="round" fill="none"/>
    <g transform="translate(0 -9)"><path class="dr-snow" d="${BR}" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/></g>
    <g class="dr-crown">${C}</g><g class="dr-bls">${BL}</g><g class="dr-frs">${FR}</g></svg>`}
async function daraxt(lv,ctx){
  const {el,G,media}=ctx,SZ=Object.keys(lv.seasons),n=lv.n||6;
  /* buyruqlar ketma-ketligi: avval 4 fasl aralash, keyin yana — ketma-ket bir xil kelmaydi */
  let seq=[];while(seq.length<n){let a=ctx.shuffle(SZ);if(seq.length&&a[0]===seq[seq.length-1])a.push(a.shift());seq=seq.concat(a)}seq=seq.slice(0,n);
  ctx.addRounds(n-1);
  const sc=el('div','dr-scene s-none',`<div class="dr-sky"></div><div class="dr-sun"></div><div class="dr-hill"></div><div class="dr-ground"></div>${drTree()}<div class="dr-fx"></div>`);
  ctx.area.appendChild(sc);
  const fxL=sc.querySelector('.dr-fx');let signs=[];
  const setS=s=>{SZ.concat('none').forEach(x=>sc.classList.remove('s-'+x));sc.classList.add('s-'+s);fxL.innerHTML='';
    (DR_FX[s]||[]).forEach((e,k)=>{const p=el('i','dr-p '+(s==='yoz'||e==='🦋'?'fl':'fall'),e);p.style.left=(4+Math.random()*90)+'%';
      p.style.animationDelay=(-Math.random()*5)+'s';p.style.animationDuration=(s==='qish'?5+Math.random()*3:s==='kuz'?4+Math.random()*3:7+Math.random()*3)+'s';fxL.appendChild(p)})};
  const showSigns=s=>{signs.forEach(o=>{o.classList.add('bye');setTimeout(()=>o.remove(),400)});
    signs=fromPool(ctx,id=>G.toys[id].g===s,2).map((id,k)=>{const o=el('div','dr-sign k'+k);o.appendChild(media(G.toys[id],200));o.style.animationDelay=(.25+k*.2)+'s';
      o.onclick=()=>ctx.say(G.toys[id].audio);sc.appendChild(o);return o})};
  const bs=SZ.map((s,k)=>{const t=G.toys[s],b=el('div','dr-btn b'+k);b.dataset.s=s;b.style.animationDelay=(.1+.1*k)+'s';
    b.appendChild(media(t,190));b.appendChild(el('div','bq-lab',ctx.T(t.name)));ctx.area.appendChild(b);return b});
  for(let i=0;i<seq.length;i++){const s=seq[i],L=lv.seasons[s];sc.dataset.t=s;
    ctx.task(L.q,L.audio);
    await new Promise(res=>{let done=false,busy=false;
      bs.forEach(b=>b.onclick=async()=>{if(done||busy)return;const x=b.dataset.s;
        if(x===s){done=true;delete sc.dataset.t;ctx.right(b,true);setS(s);showSigns(s);ctx.sparks(ctx.center(sc).x,ctx.center(sc).y-120,40);
          await Promise.all([ctx.say(G.toys[s].audio),ctx.wait(1500)]);ctx.praise(true);await ctx.wait(900);res()}
        else{busy=true;ctx.wrong(b,true);await ctx.say(G.toys[x].audio);await ctx.wait(300);busy=false;if(!done)ctx.say(L.audio)}})});
    bs.forEach(b=>{b.onclick=null;b.classList.remove('ok','bad','dim','lock')});
    if(i<seq.length-1)ctx.tick()}
  /* oxirida: bir yil — daraxt 4 fasldan o‘tadi */
  ctx.task('');bs.forEach(b=>b.classList.add('bye'));
  for(const s of SZ){setS(s);showSigns(s);await ctx.wait(1300)}
  sc.classList.add('alive');sfxSafe(ctx);
  if(!G.noText)sc.appendChild(el('div','sr-cap mz-cap',ctx.T(lv.caption||'Ajoyib!')));
  for(let k=0;k<14;k++){const c=el('div','yl-conf',['🎉','⭐','🌸','✨'][k%4]);c.style.left=(160+Math.random()*1000)+'px';c.style.bottom='160px';c.style.animationDelay=(Math.random()*.6)+'s';ctx.area.appendChild(c)}
  await ctx.wait(3200);
}

/* sudrash yoki bosish: bosilsa onTap(), nishonga tashlansa onDrop(t) (true — joyida qoladi) */
function tapDrag(ctx,node,targets,onDrop,onTap){let sx=0,sy=0,mv=false;
  node.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;mv=false});
  node.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>14)mv=true});
  node.addEventListener('pointerup',()=>{if(!mv&&!node.classList.contains('lock'))onTap()});
  ctx.draggable(node,{targets,onDrop})}
/* rasm: left/top — markaz (CSS translate:-50% -50%) */
function cImg(src,cls,x,y,w){const i=new Image();i.src=src;i.className=cls;i.alt='';i.draggable=false;Object.assign(i.style,{left:x+'px',top:y+'px',width:w+'px'});return i}
/* uchib borish (WAAPI): node markazdan (x0,y0) → (x1,y1), yoy bilan */
function arcTo(node,x0,y0,x1,y1,ms=650,lift=160,rot=0){const mx=(x0+x1)/2,my=Math.min(y0,y1)-lift;
  const an=node.animate([{left:x0+'px',top:y0+'px',rotate:'0deg'},{left:mx+'px',top:my+'px',offset:.45},{left:x1+'px',top:y1+'px',rotate:rot+'deg'}],{duration:ms,easing:'ease-in-out',fill:'forwards'});
  return an.finished.then(()=>{node.style.left=x1+'px';node.style.top=y1+'px';node.style.rotate=rot+'deg';an.cancel()}).catch(()=>{})}

/* ter — Savatga ter (Fasllar): fon — bitta fasl manzarasi; har xil fasl belgilari osmondan sekin tushadi,
   bola faqat shu faslnikini bosib savatga yig‘adi. Xato bosilsa: "Tarvuz — yozda!" (nomi + lv.where[g]).
   lv.seasons:{bahor:{q,audio},...}, lv.per — har faslda nechta to‘g‘ri belgi (3), lv.bad — begonalar (4), lv.basket — savat rasmi.
   G.bgMap — fasl fonlari. Fasllar tartibi har o‘yinda aralash. */
async function ter(lv,ctx){
  const {el,G,media}=ctx,SZ=ctx.shuffle(Object.keys(lv.seasons)),per=lv.per||3,nb=lv.bad||4;
  const TOT=SZ.length*per;ctx.addRounds(TOT-1);let got=0;
  const sc=el('div','tr-scene');ctx.area.appendChild(sc);
  const bk=el('div','tr-bask',`<div class="tr-pile"></div><img class="tr-bimg" src="${lv.basket}" alt="" draggable="false"><div class="tr-tag"></div>`);ctx.area.appendChild(bk);
  const pile=bk.querySelector('.tr-pile'),tag=bk.querySelector('.tr-tag');
  const BX=790,BY=800;/* savat markazi (area) */
  for(let si=0;si<SZ.length;si++){const s=SZ[si],L=lv.seasons[s];
    if(G.bgMap)ctx.bg(G.bgMap[s]);pile.innerHTML='';
    tag.innerHTML='';tag.appendChild(media(G.toys[s],80));tag.appendChild(el('b','',ctx.T(G.toys[s].name)));
    bk.classList.remove('in','yay');void bk.offsetWidth;bk.classList.add('in');
    const good=fromPool(ctx,id=>G.toys[id].g===s,per);
    const bad=fromPool(ctx,id=>{const g=G.toys[id].g;return g&&g!=='fasl'&&g!==s},nb);  /* begonalar ham avval o‘rganilganlardan */
    let queue=[],live=[],need=good.length,run=true,lanes=[],inB=0;
    /* navbat: begona va to‘g‘ri aralash, birinchi ikkitadan biri albatta to‘g‘ri */
    queue=ctx.shuffle(good.concat(bad));if(!good.includes(queue[0])&&!good.includes(queue[1])){const j=queue.findIndex(id=>good.includes(id));[queue[0],queue[j]]=[queue[j],queue[0]]}
    sc.dataset.t=s;ctx.task(L.q,L.audio);
    await ctx.wait(1200);
    await new Promise(res=>{
      const LN=[150,350,550,1040,1240,1420,800];
      const spawn=()=>{if(!run||!queue.length||live.length>=4)return;
        const id=queue.shift(),toy=G.toys[id];
        const free=LN.map((x,i)=>i).filter(i=>!lanes.includes(i));const li=free[Math.random()*free.length|0];lanes=[li].concat(lanes).slice(0,3);
        const it=el('div','tr-it');it.dataset.id=id;it.dataset.g=toy.g;const w=el('div','tr-sw');w.appendChild(media(toy,170));it.appendChild(w);
        w.style.animationDelay=(-Math.random()*2)+'s';
        const o={it,id,x:LN[li]+(Math.random()*40-20),y:-120,v:85+Math.random()*30};
        Object.assign(it.style,{left:o.x+'px',top:o.y+'px'});sc.appendChild(it);live.push(o);
        it.addEventListener('pointerdown',async e=>{e.stopPropagation();if(it.classList.contains('lock')||!run)return;ctx.sfx('pop');
          it.classList.add('lock');live=live.filter(q=>q!==o);
          if(toy.g===s){const k=inB++,tx=BX-95+(k%3)*95,ty=BY-150-Math.floor(k/3)*40;
            ctx.right(it,true);
            await arcTo(it,o.x,o.y,tx,ty,600,120);it.classList.add('inb');pile.appendChild(it);Object.assign(it.style,{left:(tx-BX+170)+'px',top:(ty-BY+230)+'px'});
            bk.classList.remove('yay');void bk.offsetWidth;bk.classList.add('yay');
            ctx.say(toy.audio);got++;need--;if(got<TOT)ctx.tick();
            if(need<=0){run=false;res()}}
          else{ctx.wrong(it,true);it.classList.add('no');
            await ctx.say(toy.audio);await ctx.say(lv.where[toy.g]);
            it.classList.add('bye');setTimeout(()=>it.remove(),450)}})};
      let last=performance.now(),acc=900;
      const step=t=>{if(!run)return;const dt=Math.min(.05,(t-last)/1000);last=t;acc+=dt*1000;
        if(acc>1500){acc=0;spawn()}
        for(const o of live.slice()){o.y+=o.v*dt;o.it.style.top=o.y+'px';
          if(o.y>1080){o.it.remove();live=live.filter(q=>q!==o);queue.push(o.id)}}
        requestAnimationFrame(step)};
      requestAnimationFrame(step)});
    live.forEach(o=>{o.it.classList.add('bye');setTimeout(()=>o.it.remove(),450)});
    delete sc.dataset.t;await ctx.wait(500);ctx.praise(true);ctx.confetti(BX,BY+130-80,90,1);
    await ctx.wait(1700);
  }
  ctx.task(lv.done||'Barakalla!');sfxSafe(ctx);await ctx.wait(1200);
}

/* fasl4 — Har faslda o‘z ishi (Fasllar): bitta katta chizilgan daraxt, orqa fon fasl bilan almashadi.
   bahor — gullarni sudrab (yoki bosib) shoxlardagi yaltiroq joylarga qo‘yadi → daraxt gullaydi, qaldirg‘ochlar uchadi;
   yoz — olmalarni bosib (yoki sudrab) savatga soladi; kuz — daraxtni bosib silkitadi, barglar to‘kiladi, daraxt yalang‘ochlanadi;
   qish — bulutlarni bosadi, qor yog‘adi, shoxlar oqaradi; keyin qor odam yasaydi (bo‘laklar tartib bilan, ko‘rsatilgan joyga).
   lv.tree:{yalang,yashil,bahor,kuz,qishki}, lv.img:{gul,olma,savat,barg1,barg2,bulut}, lv.qorodam:[{id,img,x,y,w}] — tartib bilan,
   lv.audio / lv.text:{bahor,yoz,kuz,qish,qorodam,fin}, lv.birds / lv.bugs — bahor/yoz oxirida uchadigan rasmlar. */
const F4={TX:400,TY:150,TW:719,TH:800,
  GUL:[[.2,.28],[.42,.12],[.66,.14],[.83,.3],[.36,.36],[.62,.38]],
  OLMA:[[.27,.22],[.5,.27],[.75,.22],[.14,.4],[.86,.43],[.45,.44]]};
const f4pt=p=>({x:F4.TX+p[0]*F4.TW,y:F4.TY+p[1]*F4.TH});
async function fasl4(lv,ctx){
  const {el,G}=ctx,TX=lv.text,AU=lv.audio,IM=lv.img,Q=lv.qorodam;
  const TOT=6+6+4+3+Q.length;let done=0;const tk=()=>{done++;if(done<TOT)ctx.tick()};ctx.addRounds(TOT-1);
  const sc=el('div','f4-scene');ctx.area.appendChild(sc);
  const ph=n=>{sc.dataset.ph=n;delete sc.dataset.need};
  const tr=el('div','f4-tree');Object.assign(tr.style,{left:F4.TX+'px',top:F4.TY+'px',width:F4.TW+'px',height:F4.TH+'px'});sc.appendChild(tr);
  const L={};['yalang','yashil','bahor','kuz','qishki'].forEach(k=>{const i=new Image();i.src=lv.tree[k];i.className='f4-t';i.alt='';i.draggable=false;tr.appendChild(i);L[k]=i});
  const setTree=(...on)=>Object.keys(L).forEach(k=>L[k].style.opacity=on.includes(k)?1:0);
  const S=(x,y,n=18)=>ctx.sparks(x,y+130,n);/* area → stage */
  const gone=list=>list.forEach(n=>{n.classList.add('bye');setTimeout(()=>n.remove(),500)});
  const mkTray=items=>{const t=el('div','f4-tray');Object.assign(t.style,{height:(Math.ceil(items.length/2)*150+30)+'px'});sc.appendChild(t);
    return [t].concat(items.map((o,k)=>{const d=el('div','f4-ti');d.dataset.id=o.id;const i=new Image();i.src=o.img;i.alt='';i.draggable=false;d.appendChild(i);
      Object.assign(d.style,{left:(60+(k%2)*140)+'px',top:(248+Math.floor(k/2)*150)+'px'});d.style.animationDelay=(k*.07)+'s';sc.appendChild(d);return d}))};
  const fly=(src,cls,n,y0)=>{for(let k=0;k<n;k++){const b=cImg(src,'f4-fly '+cls,-150,y0+k*90,cls==='bird'?150:90);sc.appendChild(b);
    b.animate([{left:'-150px',top:(y0+k*90)+'px'},{left:'700px',top:(y0-60+k*70)+'px'},{left:'2100px',top:(y0+20+k*50)+'px'}],{duration:4200+k*500,delay:k*450,easing:'ease-in-out',fill:'forwards'});
    setTimeout(()=>b.remove(),5400+k*500)}};

  /* ---- BAHOR ---- */
  ph('bahor');if(G.bgMap)ctx.bg(G.bgMap.bahor);setTree('yashil');
  const spots=F4.GUL.map((p,k)=>{const q=f4pt(p),s=el('div','f4-spot');Object.assign(s.style,{left:q.x+'px',top:q.y+'px'});s.dataset.k=k;s.style.animationDelay=(k*.12)+'s';sc.appendChild(s);return s});
  const [gt,...gul]=mkTray(F4.GUL.map((p,k)=>({id:'gul'+k,img:IM.gul})));
  ctx.task(TX.bahor,AU.bahor);const placed=[];
  await new Promise(res=>{let n=0;
    const put=(it,spot)=>{spot=spot||spots.find(s=>!s.classList.contains('full'));if(!spot||spot.classList.contains('full')||it.classList.contains('lock'))return false;
      it.classList.add('lock');spot.classList.add('full');const c=areaBox(ctx,it),x=parseFloat(spot.style.left),y=parseFloat(spot.style.top);
      it.style.visibility='hidden';const g=cImg(IM.gul,'f4-gul',c.x,c.y,120);sc.appendChild(g);placed.push(g);
      arcTo(g,c.x,c.y,x,y,520,90,200).then(()=>{g.classList.add('on');S(x,y,16);ctx.sfx('coin',n%5)});
      n++;tk();if(n===spots.length)setTimeout(res,700);return true};
    gul.forEach(it=>tapDrag(ctx,it,()=>spots.filter(s=>!s.classList.contains('full')),t=>put(it,t),()=>put(it)))});
  gone(spots.concat(gt));L.bahor.style.opacity=1;setTimeout(()=>gone(placed),400);
  ctx.right(null);S(F4.TX+F4.TW/2,F4.TY+200,40);if(lv.birds)fly(lv.birds,'bird',2,200);
  await ctx.wait(3000);

  /* ---- YOZ ---- */
  ph('yoz');if(G.bgMap)ctx.bg(G.bgMap.yoz);setTree('yashil');
  const BK={x:1330,y:770,w:300};
  const bask=el('div','f4-bask',`<div class="f4-pile"></div><img src="${IM.savat}" alt="" draggable="false">`);Object.assign(bask.style,{left:BK.x+'px',top:BK.y+'px',width:BK.w+'px'});sc.appendChild(bask);
  const pileB=bask.querySelector('.f4-pile');
  const apples=F4.OLMA.map((p,k)=>{const q=f4pt(p),a=cImg(IM.olma,'f4-olma',q.x,q.y,100);a.style.animationDelay=(.2+k*.12)+'s';a.dataset.k=k;sc.appendChild(a);return a});
  ctx.task(TX.yoz,AU.yoz);
  await new Promise(res=>{let n=0;
    const pick=a=>{if(a.classList.contains('lock'))return false;a.classList.add('lock');
      const c=areaBox(ctx,a);a.style.transform='';a.classList.add('fall');const k=n++,tx=BK.x-80+(k%3)*80,ty=BK.y-70-Math.floor(k/3)*34;
      arcTo(a,c.x,c.y,tx,ty,700,60,(k%2?-1:1)*40).then(()=>{pileB.appendChild(a);Object.assign(a.style,{left:(tx-BK.x+BK.w/2)+'px',top:(ty-BK.y+BK.w/2)+'px'});
        bask.classList.remove('yay');void bask.offsetWidth;bask.classList.add('yay');ctx.sfx('coin',k%5);S(BK.x,BK.y-60,14)});
      tk();if(n===apples.length)setTimeout(res,900);return true};
    apples.forEach(a=>tapDrag(ctx,a,()=>[bask],()=>pick(a),()=>pick(a)))});
  ctx.right(null);if(lv.bugs)fly(lv.bugs,'bug',2,260);
  await ctx.wait(2800);gone([bask]);

  /* ---- KUZ ---- */
  ph('kuz');if(G.bgMap)ctx.bg(G.bgMap.kuz);setTree('yalang','kuz');
  const hit=el('div','f4-hit','<i>👆</i>');Object.assign(hit.style,{left:F4.TX+60+'px',top:F4.TY+'px',width:F4.TW-120+'px',height:F4.TH*.5+'px'});sc.appendChild(hit);
  ctx.task(TX.kuz,AU.kuz);const leaves=[];
  await new Promise(res=>{let n=0,busy=false;
    hit.addEventListener('pointerdown',()=>{if(busy||n>=4)return;busy=true;setTimeout(()=>busy=false,500);n++;
      tr.classList.remove('shake');void tr.offsetWidth;tr.classList.add('shake');ctx.sfx('whoosh');hit.classList.add('used');
      L.kuz.style.opacity=Math.max(0,1-n/4);
      for(let k=0;k<7;k++){const x=F4.TX+F4.TW*(.12+Math.random()*.76),y=F4.TY+F4.TH*(.06+Math.random()*.4),gx=x+(Math.random()*240-120),gy=880+Math.random()*55;
        const lf=cImg(k%2?IM.barg1:IM.barg2,'f4-leaf',x,y,64+Math.random()*26);sc.appendChild(lf);leaves.push(lf);
        lf.animate([{left:x+'px',top:y+'px',rotate:'0deg'},{left:(x+gx)/2+60+'px',top:(y+gy)/2+'px',rotate:'160deg',offset:.5},{left:gx+'px',top:gy+'px',rotate:(Math.random()*360)+'deg'}],
          {duration:1500+Math.random()*900,delay:k*60,easing:'ease-in',fill:'forwards'})}
      tk();if(n===4){hit.remove();setTimeout(res,1500)}})});
  ctx.right(null);await ctx.wait(2400);gone(leaves);

  /* ---- QISH ---- */
  ph('qish');if(G.bgMap)ctx.bg(G.bgMap.qish);setTree('yalang','qishki');L.qishki.style.opacity=0;
  const clouds=[[580,210,300],[1010,190,320]].map(([x,y,w],k)=>{const c=cImg(IM.bulut,'f4-bulut',x,y,w);c.dataset.k=k;c.style.animationDelay=(k*.7)+'s';sc.appendChild(c);return c});
  const snowL=el('div','f4-snow');sc.appendChild(snowL);
  ctx.task(TX.qish,AU.qish);
  await new Promise(res=>{let n=0,busy=false;
    clouds.forEach(c=>c.addEventListener('pointerdown',()=>{if(busy||n>=3)return;busy=true;setTimeout(()=>busy=false,500);n++;
      c.classList.remove('puff');void c.offsetWidth;c.classList.add('puff');ctx.sfx('pop');
      const cx=parseFloat(c.style.left),cy=parseFloat(c.style.top);
      for(let k=0;k<16;k++){const f=el('i','f4-fl','❄');const x=cx+(Math.random()*280-140);f.style.left=x+'px';f.style.top=cy+40+'px';sc.appendChild(f);
        f.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${Math.random()*120-60}px,${600+Math.random()*250}px) rotate(300deg)`,opacity:.9}],{duration:2200+Math.random()*1200,delay:k*70,easing:'linear',fill:'forwards'}).finished.then(()=>f.remove())}
      if(n===1)for(let k=0;k<26;k++){const f=el('i','f4-sn','❄');f.style.left=(Math.random()*1560)+'px';f.style.animationDelay=(-Math.random()*8)+'s';f.style.animationDuration=(6+Math.random()*4)+'s';f.style.fontSize=(22+Math.random()*26)+'px';snowL.appendChild(f)}
      L.qishki.style.opacity=n/3;tk();if(n===3)setTimeout(res,1300)}))});
  ctx.right(null);await ctx.wait(1800);

  /* ---- QOR ODAM ---- */
  ph('qorodam');ctx.task(TX.qorodam,AU.qorodam);
  const gh={};Q.forEach(p=>{const g=cImg(p.img,'f4-gh',p.x,p.y,p.w);g.dataset.id=p.id;if(p.z)g.style.zIndex=p.z;sc.appendChild(g);gh[p.id]=g});
  const [pt,...parts]=mkTray(ctx.shuffle(Q.map(p=>({id:p.id,img:p.img}))));
  await new Promise(res=>{let i=0;
    const cur=()=>{Object.values(gh).forEach(g=>g.classList.remove('cur'));if(i<Q.length){gh[Q[i].id].classList.add('cur');sc.dataset.need=Q[i].id}};cur();
    const put=it=>{if(it.classList.contains('lock'))return false;
      if(i>=Q.length||it.dataset.id!==Q[i].id){ctx.wrong(it,true);return false}
      const p=Q[i],g=gh[p.id],c=areaBox(ctx,it);it.classList.add('lock');it.style.visibility='hidden';
      const r=cImg(p.img,'f4-part',c.x,c.y,p.w);if(p.z)setTimeout(()=>r.style.zIndex=p.z,560);sc.appendChild(r);
      arcTo(r,c.x,c.y,p.x,p.y,560,110).then(()=>{g.remove();r.classList.add('on');S(p.x,p.y,18);ctx.sfx('coin',i%5)});
      i++;tk();cur();if(i===Q.length){delete sc.dataset.need;setTimeout(res,900)}return true};
    parts.forEach(it=>tapDrag(ctx,it,()=>i<Q.length?[gh[Q[i].id]]:[],()=>put(it),()=>put(it)))});
  gone([pt]);sc.classList.add('sm-ok');ctx.right(null);await ctx.wait(2200);

  /* ---- yakun: bir yil — fon va daraxt 4 fasldan o‘tadi ---- */
  ph('fin');ctx.task(TX.fin,AU.fin);
  const sm=[...sc.querySelectorAll('.f4-part')];gone(clouds.concat(sm,[snowL]));
  for(const [s,t] of [['bahor','bahor'],['yoz','yashil'],['kuz','kuz'],['qish','qishki']]){if(G.bgMap)ctx.bg(G.bgMap[s]);setTree(t,t==='qishki'?'yalang':t);S(F4.TX+F4.TW/2,F4.TY+260,24);ctx.sfx('star',2);await ctx.wait(1250)}
  sc.classList.add('alive');sfxSafe(ctx);
  if(!G.noText)sc.appendChild(el('div','sr-cap mz-cap f4-cap',ctx.T(lv.caption||'Ajoyib!')));
  for(let k=0;k<14;k++){const c=el('div','yl-conf',['🎉','⭐','🌸','✨','🍁','❄️'][k%6]);c.style.left=(200+Math.random()*1200)+'px';c.style.bottom='160px';c.style.animationDelay=(Math.random()*.6)+'s';ctx.area.appendChild(c)}
  await ctx.wait(3200);
}

/* <M7> */
/* ===================== 7 MAVZU (tayyorlov guruhi): mevalar, sabzavotlar, ranglar, uy/yovvoyi hayvonlar, kasblar, mehnat qurollari ===================== */
/* yordamchi: markazi (x,y) bo‘lgan bosiladigan/sudraladigan rasm-tugma */
function cBox(ctx,cls,toy,x,y,w){const n=ctx.el('div','m7-c '+cls);n.dataset.id=toy.id||'';Object.assign(n.style,{left:x+'px',top:y+'px',width:w+'px',height:w+'px'});
  n.appendChild(ctx.media(toy,w));return n}
/* sudralgan tugunning hozirgi markazi (area koordinatasi) va transformni tozalash */
function freeze(ctx,n){const b=areaBox(ctx,n);n.style.transform='';n.style.left=b.x+'px';n.style.top=b.y+'px';return b}
function idOf(G,toy){return Object.keys(G.toys).find(k=>G.toys[k]===toy)}

/* mos — Mosini top (meva bo‘lagi → butun meva, ona → bolasi, kasb → asbobi).
   Tepada katta rasm: lv.show:'half' bo‘lsa toy.half, aks holda toyning o‘zi. Javob: lv.key bo‘lsa toy[lv.key] (id), bo‘lmasa o‘zi.
   Pastda 3 karta (javob + uning guruhidan 2 ta boshqa). lv.q — matn ('{n}' — nom), lv.qAudio — savol ovozi;
   lv.sayName — savoldan oldin nom aytiladi. To‘g‘ri topilsa javob rasmi tepaga, juftining yoniga uchib boradi va nomi aytiladi. */
async function mos(lv,ctx){
  const {el,G,media}=ctx,key=lv.key,half=lv.show==='half';
  const ok=id=>{const t=G.toys[id];return half?!!t.half:key?!!t[key]:true};
  const R=fromPool(ctx,ok,lv.n||5);ctx.addRounds(R.length-1);
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id],aid=key?toy[key]:id,A=G.toys[aid];
    const cand=Object.keys(G.toys).filter(k=>k!==aid&&G.toys[k].g===A.g&&(!lv.skip||!lv.skip(k)));
    const inP=k=>inS(G,k)||(key&&(G._S||[]).some(s=>G.toys[s][key]===k)),cP=cand.filter(inP);/* variantlar ham o‘rganilganlardan */
    const others=ctx.shuffle(cP.length>=2?cP:cand).slice(0,2);
    const top=el('div','ms-top');const pa=el('div','ms-a');pa.appendChild(media(half?{img:toy.half}:toy,320));top.appendChild(pa);
    const pb=el('div','ms-b');top.appendChild(pb);top.appendChild(el('div','ms-q','?'));ctx.area.appendChild(top);
    const row=el('div','ms-opts');row.dataset.t=aid;ctx.area.appendChild(row);
    const cards=ctx.shuffle([aid,...others]).map((k,j)=>{const c=el('div','card k '+['k1','k2','k3'][j]);c.dataset.id=k;c.style.animationDelay=(.35+.12*j)+'s';
      c.appendChild(el('div','win'));c.appendChild(media(G.toys[k],240));row.appendChild(c);return c});
    const text=(lv.q||'{n}').replace('{n}',ctx.T(toy.name));
    if(lv.sayName)taskSeq(ctx,text,[toy.audio,lv.qAudio]);else ctx.task(text,lv.qAudio);
    await ctx.choose(cards,(j,n)=>n.dataset.id===aid);
    const c=cards.find(x=>x.dataset.id===aid);c.appendChild(el('div','bq-cap',ctx.T(A.name)));
    top.classList.add('two');pb.appendChild(media(A,300));ctx.sfx('star',2);
    const tb=areaBox(ctx,top);ctx.sparks(tb.x+180,tb.y+130,26);
    if(lv.join)top.appendChild(el('div','ms-cap',ctx.T(lv.join.replace('{a}',toy.name).replace('{b}',A.name))));
    await ctx.wait(350);await ctx.say(A.audio);if(lv.after&&A.line)await ctx.say(A.line);
    await ctx.wait(900);top.classList.add('bye');row.classList.add('bye');await ctx.wait(400);top.remove();row.remove();
    if(i<R.length-1)ctx.tick()}
  ctx.task(lv.done||'Barakalla!');sfxSafe(ctx);await ctx.wait(1200);
}

/* sharbat — Sharbat tayyorlaymiz (Mevalar): chapda patnisda 6 meva, o‘ngda blender. Buyurtma: "Olmani sol!" — bola mevani
   blenderga sudraydi (yoki bosadi); hammasi solingach "Tugmani bos!" — blender aylanadi, rang aralashadi, stakanga quyiladi.
   lv.orders:[2,2,3] — har buyurtmada nechta meva; toys[id].c — sharbat rangi, toys[id].sol — "Olmani sol!" ovozi.
   lv.img:{blender,stakan}, lv.audio:{start,tugma,tayyor}, lv.text:{start,tugma,tayyor}. */
function mixHex(list){const v=[0,0,0];list.forEach(h=>{for(let k=0;k<3;k++)v[k]+=parseInt(h.slice(1+2*k,3+2*k),16)});return '#'+v.map(x=>Math.round(x/list.length).toString(16).padStart(2,'0')).join('')}
/* sharbat rangi: mevalar rangi rang doirasida o‘rtachalanadi (RGB o‘rtachasi loyqa jigarrang beradi), to‘yingan va yorqin */
function juiceHex(list){
  const hsl=h=>{const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let H=0;const S=d?d/(1-Math.abs(2*l-1)):0;
    if(d){H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;if(H<0)H+=360}return[H,S,l]};
  let x=0,y=0,ls=0;list.forEach(h=>{const[H,S,l]=hsl(h);const w=.25+S;x+=Math.cos(H*Math.PI/180)*w;y+=Math.sin(H*Math.PI/180)*w;ls+=l});
  let H=Math.atan2(y,x)*180/Math.PI;if(H<0)H+=360;
  /* yashil-ko‘k oraliqdagi (sharbatga xos bo‘lmagan) rang tomonga surilmasin: 170–250 bo‘lsa birinchi meva rangi olinadi */
  if(H>170&&H<250)H=hsl(list[0])[0];
  const S=.78,L=Math.min(.6,Math.max(.5,ls/list.length));
  const C=(1-Math.abs(2*L-1))*S,X=C*(1-Math.abs((H/60)%2-1)),m=L-C/2;
  const [a,c,e]=H<60?[C,X,0]:H<120?[X,C,0]:H<180?[0,C,X]:H<240?[0,X,C]:H<300?[X,0,C]:[C,0,X];
  return '#'+[a,c,e].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('')}
async function sharbat(lv,ctx){
  const {el,G,media}=ctx,O=lv.orders||[2,2,3],TX=lv.text||{},AU=lv.audio||{};
  ctx.addRounds(O.reduce((a,b)=>a+b,0)+O.length-1);
  const sc=el('div','sb-scene');ctx.area.appendChild(sc);
  /* blender: rasm ko‘zgu (jo‘mragi o‘ngda — stakan tomonda); qopqoq alohida qatlam; suyuqlik idish shaklida (clip-path) */
  const BX=1060,BY=540,BW=330,BH=Math.round(BW*472/338),TOP=BY-BH/2;
  const JT=16.5,JB=63;/* idish ichi: yuqori va past chegara (blender balandligiga nisbatan %) */
  const bl=el('div','sb-bl',`<img class="sb-img" src="${lv.img.blender}" alt="" draggable="false">
    <div class="sb-jar"><div class="sb-fill"><b class="sb-swirl"></b></div><div class="sb-in"></div></div>
    <div class="sb-lid"><img src="${lv.img.qopqoq||lv.img.blender}" alt="" draggable="false"></div><i class="sb-spout"></i>
    <button class="sb-btn" aria-label="Start"></button>`);
  Object.assign(bl.style,{left:BX+'px',top:BY+'px',width:BW+'px',height:BH+'px'});sc.appendChild(bl);
  const fill=bl.querySelector('.sb-fill'),swirl=bl.querySelector('.sb-swirl'),pin=bl.querySelector('.sb-in'),
    lid=bl.querySelector('.sb-lid'),spout=bl.querySelector('.sb-spout'),btn=bl.querySelector('.sb-btn');
  const level=(f,ms)=>{fill.style.transitionDuration=(ms||500)+'ms';fill.style.top=(JB-f*(JB-JT))+'%'};
  const shelf=el('div','sb-shelf');sc.appendChild(shelf);const done=el('div','sb-done');sc.appendChild(done);
  const bub=el('div','sb-order');sc.appendChild(bub);
  const fruits=Object.keys(G.toys).filter(k=>G.toys[k].c);let used=[];
  const P=[[230,330],[440,330],[650,330],[230,600],[440,600],[650,600]];
  const SLOT=[[46,54,-14],[65,53,18],[56,43,-6],[44,42,10]];/* mevalar idish tubida: x%, y%, burilish */
  const glassHTML=(c,garn)=>`<div class="sb-gjar"><div class="sb-gfill" style="--c:${c}"></div></div><img class="sb-gimg" src="${lv.img.stakan}" alt="" draggable="false">${garn||''}`;
  /* tomchilar: (x,y) atrofida rangli tomchilar sachraydi */
  const splash=(x,y,c,n=6)=>{for(let k=0;k<n;k++){const d=el('i','sb-drop');d.style.background=c;Object.assign(d.style,{left:x+'px',top:y+'px'});sc.appendChild(d);
    const dx=(Math.random()-.5)*90,up=30+Math.random()*50;
    d.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${dx*.6}px),calc(-50% - ${up}px)) scale(.9)`,offset:.45},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + 10px)) scale(.4)`,opacity:0}],
      {duration:520+Math.random()*200,easing:'cubic-bezier(.3,.6,.5,1)',fill:'forwards'}).finished.then(()=>d.remove()).catch(()=>d.remove())}};
  for(let oi=0;oi<O.length;oi++){
    const want=fromPool(ctx,id=>!!G.toys[id].c,O[oi],used.slice(-O[Math.max(0,oi-1)]));used=used.concat(want);
    const ex0=fruits.filter(k=>!want.includes(k)),exS=ex0.filter(k=>inS(G,k));
    const extra=ctx.shuffle(exS).concat(ctx.shuffle(ex0.filter(k=>!inS(G,k)))).slice(0,6-want.length);
    const tray=ctx.shuffle(want.concat(extra));shelf.innerHTML='';bub.innerHTML='';pin.innerHTML='';
    const marks=want.map(k=>{const m=el('div','sb-om');m.appendChild(media(G.toys[k],90));bub.appendChild(m);return m});
    bub.classList.remove('in');void bub.offsetWidth;bub.classList.add('in');
    fill.classList.remove('foam');swirl.style.opacity='0';level(0,10);fill.style.rotate='';
    lid.classList.add('open');/* qopqoq ochiq — mevalar solinadi */
    let cols=[],need=0,resolve=null;
    const nodes=tray.map((k,j)=>{const t=G.toys[k];const n=cBox(ctx,'sb-it',t,P[j][0],P[j][1],170);n.dataset.id=k;n.style.animationDelay=(.2+.07*j)+'s';shelf.appendChild(n);
      const go=async()=>{if(n.classList.contains('lock'))return;
        if(k!==want[need]){ctx.wrong(n,true);await ctx.say(t.audio);ctx.say(G.toys[want[need]].sol);return}
        n.classList.add('lock');const b=freeze(ctx,n);ctx.sfx('pop');const q=need;
        marks[q].classList.add('ok');ctx.right(bl,true);ctx.say(t.audio);
        need++;ctx.tick();
        /* idish og‘zigacha uchadi (kichrayib), keyin ichkariga tushib, tubida yotadi */
        const mx=BX-BW/2+.58*BW,my=TOP+BH*JT/100-16;
        n.animate([{scale:1},{scale:.58}],{duration:600,easing:'ease-in',fill:'forwards'});
        await arcTo(n,b.x,b.y,mx,my,600,170,0);n.remove();
        const s=SLOT[q%SLOT.length],pc=new Image();pc.src=t.img;pc.className='sb-pc';pc.alt='';pc.draggable=false;
        Object.assign(pc.style,{left:'58%',top:'14%',rotate:'0deg'});pin.appendChild(pc);
        await pc.animate([{left:'58%',top:'14%',rotate:'0deg'},{left:s[0]+'%',top:s[1]+'%',rotate:s[2]+'deg',offset:.72},{top:(s[1]-3.5)+'%',offset:.86},{left:s[0]+'%',top:s[1]+'%',rotate:s[2]+'deg'}],
          {duration:620,easing:'cubic-bezier(.45,0,.7,1)',fill:'forwards'}).finished.catch(()=>{});
        Object.assign(pc.style,{left:s[0]+'%',top:s[1]+'%',rotate:s[2]+'deg'});ctx.sfx('drop');
        cols.push(t.c);bl.classList.remove('bump');void bl.offsetWidth;bl.classList.add('bump');
        if(need<want.length){sc.dataset.t=want[need];setTimeout(()=>ctx.task(ctx.T(G.toys[want[need]].solT||G.toys[want[need]].name),G.toys[want[need]].sol),400)}else{delete sc.dataset.t;setTimeout(resolve,500)}};
      tapDrag(ctx,n,()=>[bl],()=>{const r=k===want[need];go();return r},go);return n});
    if(oi===0){ctx.task(TX.start||'Sharbat tayyorlaymiz!',AU.start);await ctx.wait(2600)}
    sc.dataset.t=want[0];ctx.task(G.toys[want[0]].solT||G.toys[want[0]].name,G.toys[want[0]].sol);
    await new Promise(r=>resolve=r);
    nodes.forEach(n=>{if(!n.classList.contains('lock'))n.classList.add('bye')});
    /* qopqoq yopiladi — tugma */
    lid.classList.remove('open');ctx.sfx('pop');await ctx.wait(350);
    ctx.task(TX.tugma||'Tugmani bos!',AU.tugma);btn.classList.add('hint');sc.dataset.ph='btn';
    await new Promise(r=>{btn.onclick=()=>{btn.onclick=null;r()};bl.onclick=e=>{if(e.target!==btn){bl.onclick=null;btn.onclick=null;r()}}});
    bl.onclick=null;delete sc.dataset.ph;btn.classList.remove('hint');btn.classList.add('on');bl.classList.add('run');
    /* aralashtirish: mevalar girdobda aylanib maydalanadi, ranglar aylanib qo‘shiladi, sharbat ko‘tariladi */
    const mc=juiceHex(cols);fill.style.setProperty('--c',mc);
    const cc=cols.concat(cols,cols,[cols[0]]);swirl.style.background=`radial-gradient(circle,${mc} 0 12%,transparent 42%),conic-gradient(${cc.join(',')})`;
    swirl.style.opacity='1';swirl.classList.add('go');
    pin.animate([{rotate:'0deg'},{rotate:'720deg'}],{duration:1500,easing:'ease-in',fill:'forwards'});
    [...pin.children].forEach(pc=>pc.animate([{scale:1,opacity:1,filter:'blur(0)'},{scale:.7,opacity:1,offset:.45},{scale:.12,opacity:0,filter:'blur(6px)'}],{duration:1500,easing:'ease-in',fill:'forwards'}));
    level(.82,1500);
    const bubbles=()=>{for(let k=0;k<7;k++){const d=el('i','sb-bub');Object.assign(d.style,{left:(44+Math.random()*12)+'%',width:(8+Math.random()*10)+'px'});fill.appendChild(d);
      d.animate([{transform:'translateY(0)',opacity:.9},{transform:`translateY(-${120+Math.random()*90}px)`,opacity:0}],{duration:900+Math.random()*700,delay:Math.random()*500,easing:'ease-out',fill:'forwards'}).finished.then(()=>d.remove()).catch(()=>{})}};
    for(let k=0;k<7;k++){ctx.sfx('whoosh');if(k%2)bubbles();await ctx.wait(300)}
    swirl.style.opacity='0';await ctx.wait(500);swirl.classList.remove('go');pin.innerHTML='';pin.getAnimations().forEach(a=>a.cancel());
    bl.classList.remove('run');btn.classList.remove('on');fill.classList.add('foam');ctx.sfx('star',0);
    await ctx.wait(500);
    /* stakan chiqadi; blender ko‘tarilib, jo‘mragi stakanga egiladi */
    const GX=BX+250,GY=BY+150,GW=150,GH=Math.round(GW*416/281);
    const gl=el('div','sb-gl',glassHTML(mc));Object.assign(gl.style,{left:GX+'px',top:GY+'px',width:GW+'px',height:GH+'px'});sc.appendChild(gl);
    const gf=gl.querySelector('.sb-gfill');gf.style.top='83%';const g0top=GY-GH/2;
    await ctx.wait(450);
    /* egish: jo‘mrak aniq stakan markazi ustiga keladi (markaz atrofida A gradus burilish + siljish hisoblanadi) */
    const A=70,ra=A*Math.PI/180,ca=Math.cos(ra),sa=Math.sin(ra),EZ='cubic-bezier(.45,0,.25,1)',TT=750;
    const lx=.97*BW-BW/2,ly=.15*BH-BH/2;/* jo‘mrak blender markaziga nisbatan */
    const sx=lx*ca-ly*sa,sy=lx*sa+ly*ca;const PX=GX,PY=g0top-34;const tx=PX-(BX+sx),ty=PY-(BY+sy);
    /* suyuqlik: yuzasi dunyoda doim gorizontal — katta to‘rtburchak S nuqta atrofida -A ga buriladi */
    const S0=[.6*BW,(JB-.82*(JB-JT))/100*BH],dx=sa,dy=ca;/* dunyo "pasti" idish koordinatasida */
    const spJ=[.97*BW,.17*BH],sEnd=spJ[0]*dx+spJ[1]*dy+14,sAt=s=>{const s0=S0[0]*dx+S0[1]*dy;return[S0[0]+(s-s0)*dx,S0[1]+(s-s0)*dy]};
    const putS=([x,y])=>({left:(x-1500)+'px',top:y+'px'});
    Object.assign(fill.style,{transition:'none',right:'auto',bottom:'auto',width:'3000px',height:'3000px',transformOrigin:'1500px 0',rotate:'0deg'},putS(S0));
    fill.getBoundingClientRect();
    bl.style.transformOrigin='50% 50%';bl.style.transition=`rotate ${TT}ms ${EZ},translate ${TT}ms ${EZ}`;
    fill.style.transition=`rotate ${TT}ms ${EZ}`;
    bl.style.rotate=A+'deg';bl.style.translate=`calc(-50% + ${tx}px) calc(-50% + ${ty}px)`;fill.style.rotate=(-A)+'deg';
    await ctx.wait(TT+60);
    /* oqim: jo‘mrakdan stakandagi sharbat yuzasigacha */
    const sp=areaBox(ctx,spout),yS=v=>g0top+GH*v/100;/* stakan ichidagi y */
    const st=el('div','sb-stream');st.style.setProperty('--c',mc);Object.assign(st.style,{left:sp.x+'px',top:sp.y+'px',height:(yS(83)-sp.y)+'px'});sc.appendChild(st);
    st.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:220,easing:'ease-in',fill:'forwards'});
    await ctx.wait(220);ctx.sfx('whoosh');
    const POUR=1900;
    st.animate([{height:(yS(83)-sp.y)+'px'},{height:(yS(24)-sp.y)+'px'}],{duration:POUR,easing:'ease-out',fill:'forwards'});
    gf.style.transition=`top ${POUR}ms ease-out`;gf.style.top='24%';
    const s0=S0[0]*dx+S0[1]*dy;
    fill.animate([putS(sAt(s0)),putS(sAt(sEnd))],{duration:POUR+200,easing:'ease-in',fill:'forwards'});
    for(let t0=0;t0<POUR;t0+=380){const f=t0/POUR,yy=yS(83-(83-24)*(1-Math.pow(1-f,2)));splash(PX+(Math.random()-.5)*20,yy,mc,4);await ctx.wait(380)}
    st.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(100% 0 0 0)'}],{duration:260,easing:'ease-in',fill:'forwards'});
    await ctx.wait(260);st.remove();
    /* blender joyiga qaytadi; suyuqlik qatlami asl holatiga (bo‘sh) */
    fill.style.transition=`rotate ${TT}ms ${EZ},opacity 300ms`;fill.style.opacity='0';
    bl.style.rotate='';bl.style.translate='';fill.style.rotate='0deg';
    await ctx.wait(TT);
    fill.getAnimations().forEach(x=>x.cancel());
    ['transition','right','bottom','width','height','transformOrigin','rotate','left','top','opacity'].forEach(k=>fill.style[k]='');level(0,10);
    bl.style.transition='';bl.style.transformOrigin='';
    /* bezak: somoncha va meva bo‘lagi */
    const t0=G.toys[want[0]];
    const garn=el('div','sb-garn',`<i class="sb-straw"></i>${t0.half?`<img class="sb-slice" src="${t0.half}" alt="" draggable="false">`:''}`);gl.appendChild(garn);
    gf.classList.add('foam');ctx.right(gl);ctx.sparks(GX,GY-60,34);ctx.task(TX.tayyor||'Mazali sharbat tayyor!',AU.tayyor);
    await ctx.wait(2400);
    /* tayyor stakan pastdagi tokchaga */
    const sm=el('div','sb-cup',glassHTML(mc,garn.outerHTML));sm.querySelector('.sb-gfill').style.top='24%';sm.querySelector('.sb-gfill').classList.add('foam');
    done.appendChild(sm);gl.classList.add('bye');setTimeout(()=>gl.remove(),400);
    if(oi<O.length-1){ctx.tick();await ctx.wait(500)}
  }
  sfxSafe(ctx);ctx.confetti(700,500,120,1.1);await ctx.wait(1500);
}

/* bosish (sudrashsiz): 14 px dan ko‘p siljimasa fn() */
function onTap(node,fn){let sx=0,sy=0,mv=false;node.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;mv=false});
  node.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>14)mv=true});node.addEventListener('pointerup',()=>{if(!mv&&!node.classList.contains('lock'))fn()})}

/* ikki — Ajrat (meva/sabzavot, o‘rmon/issiq o‘lka, ranglar): tepada rasm kartasi, pastda 2–3 ta katta "uy" (rasm + yozuv).
   Bola kartani to‘g‘ri uyga sudraydi yoki uyni bosadi; to‘g‘ri bo‘lsa rasm uyga kirib qoladi, "Olma — meva" deyiladi.
   lv.bins:{g:{name,img,audio}} — doimiy uylar; yoki lv.binsFrom:'rang', lv.k:3 — uylar o‘yin to‘plamidagi ranglardan (toy.img/name/audio).
   lv.n — bitta to‘plamda nechta rasm, lv.sets — necha to‘plam (har birida yangi uylar). lv.q:'{n} — meva yoki sabzavot?', lv.qAudio. */
async function ikki(lv,ctx){
  const {el,G,media}=ctx,sets=lv.sets||1,n=lv.n||6;ctx.addRounds(sets*n-1);let used=[];
  for(let si=0;si<sets;si++){
    let B=lv.bins,gs;
    if(lv.binsFrom){const has=c=>Object.keys(G.toys).filter(k=>G.toys[k].g===c&&!used.includes(k)).length>=Math.ceil(n/(lv.k||3));
      gs=fromPool(ctx,id=>G.toys[id].g===lv.binsFrom&&has(id),lv.k||3,si?used:[]);B={};gs.forEach(c=>B[c]=G.toys[c]);used=used.concat(gs)}
    else gs=Object.keys(B);
    const per=Math.ceil(n/gs.length);let R=[];gs.forEach(g=>R=R.concat(fromPool(ctx,id=>G.toys[id].g===g&&!used.includes(id),per)));
    R=ctx.shuffle(R).slice(0,n);used=used.concat(R);
    for(let k=2;k<R.length;k++)if(G.toys[R[k]].g===G.toys[R[k-1]].g&&G.toys[R[k]].g===G.toys[R[k-2]].g){const j=R.findIndex((x,q)=>q>k&&G.toys[x].g!==G.toys[R[k]].g);if(j>0)[R[k],R[j]]=[R[j],R[k]]}
    const sc=el('div','ik-scene ik'+gs.length);ctx.area.appendChild(sc);const Z={},fill={};
    const BW=gs.length>2?380:470,GAP=40,X0=830-(gs.length*BW+(gs.length-1)*GAP)/2;
    gs.forEach((g,q)=>{const z=el('div','ik-bin',`<div class="ik-pile"></div><div class="ik-im"><img class="${lv.binsFrom||B[g].fit?'fit':''}" src="${B[g].img}" alt="" draggable="false"></div><div class="ik-lab"><b>${ctx.T(B[g].name)}</b></div>`);
      z.dataset.g=g;Object.assign(z.style,{left:(X0+q*(BW+GAP))+'px',width:BW+'px'});z.style.animationDelay=(.15*q)+'s';sc.appendChild(z);Z[g]=z;fill[g]=0});
    for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id];
      const card=el('div','ik-card');card.dataset.id=id;card.appendChild(media(toy,250));sc.appendChild(card);
      card.addEventListener('pointerdown',()=>{if(!card.classList.contains('lock'))ctx.say(toy.audio)});
      sc.dataset.t=toy.g;const text=(lv.q||'{n}').replace('{n}',ctx.T(toy.name));
      if(lv.qAudio)taskSeq(ctx,text,[toy.audio,lv.qAudio]);else ctx.task(text,toy.audio);
      let miss=0;
      await new Promise(res=>{let done=false;
        const go=async z=>{if(done)return false;const g=z.dataset.g;
          if(g!==toy.g){ctx.wrong(z,true);if(++miss>=2)Z[toy.g].classList.add('hint');return false}
          done=true;card.classList.add('lock');delete sc.dataset.t;Object.values(Z).forEach(q=>{q.onclick=null;q.classList.remove('hint')});
          const k=fill[g]++,cb=freeze(ctx,card),zb=areaBox(ctx,z);card.style.translate='-50% -50%';
          ctx.right(z,true);z.classList.remove('yay');void z.offsetWidth;z.classList.add('yay');
          await arcTo(card,cb.x,cb.y,zb.x-BW/2+70+(k%4)*((BW-140)/3),zb.y-60-Math.floor(k/4)*50,560,140);
          card.classList.add('in');const it=el('div','ik-it');it.appendChild(media(toy,110));
          it.style.left=(70+(k%4)*((BW-140)/3))+'px';it.style.top=(40-Math.floor(k/4)*50)+'px';z.querySelector('.ik-pile').appendChild(it);card.remove();
          await ctx.say(toy.audio);await ctx.say(B[g].audio);await ctx.wait(350);res();return true};
        Object.values(Z).forEach(z=>z.onclick=()=>go(z));
        ctx.draggable(card,{targets:()=>Object.values(Z),onDrop:t=>{const r=t.dataset.g===toy.g;go(t);return r}});
      });
      if(si<sets-1||i<R.length-1)ctx.tick()}
    ctx.praise(true);ctx.confetti(830,700,80,1);await ctx.wait(1300);
    sc.classList.add('bye');await ctx.wait(400);sc.remove()}
  ctx.task(lv.done||'Barakalla!');sfxSafe(ctx);await ctx.wait(1000);
}

/* poliz — Polizdan hosil (Sabzavotlar): 6 ta egatda yer ostida o‘sadigan sabzavotlar uchi chiqib turibdi.
   "Sabzini sug‘urib ol!" — bola to‘g‘ri egatni bosadi (yoki sabzavotni savatga sudraydi); u yerdan sug‘urilib savatga uchadi.
   toys[id].yer — yer ostida o‘sadi, toys[id].ol — "Sabzini sug‘urib ol!" ovozi (olT — matni). lv.ask — nechta so‘raladi (4).
   lv.img:{tuproq,savat}, lv.text/audio:{start,fin}. */
async function poliz(lv,ctx){
  const {el,G,media}=ctx,TX=lv.text||{},AU=lv.audio||{};
  const nY=(G._S||[]).filter(id=>G.toys[id].yer).length;
  const beds=fromPool(ctx,id=>!!G.toys[id].yer,Math.min(6,Math.max(lv.ask||4,nY))),ask=ctx.shuffle(beds).slice(0,lv.ask||4);ctx.addRounds(ask.length-1);
  const sc=el('div','pz-scene');ctx.area.appendChild(sc);
  const SX=1340,SY=700;const bk=el('div','pz-bask',`<div class="pz-pile"></div><img src="${lv.img.savat}" alt="" draggable="false">`);
  Object.assign(bk.style,{left:SX+'px',top:SY+'px'});sc.appendChild(bk);const pile=bk.querySelector('.pz-pile');
  /* egatlar: 3 tadan qator, qatorlar markazlashgan */
  const P=[];{const nb=beds.length,r1=Math.ceil(nb/2)>3?3:Math.ceil(nb/2),rows=[r1,nb-r1];rows.forEach((c,ri)=>{for(let j=0;j<c;j++)P.push([640+(j-(c-1)/2)*340,ri?770:430])})}
  const B=ctx.shuffle(beds).map((id,j)=>{const t=G.toys[id];const b=el('div','pz-bed');b.dataset.id=id;Object.assign(b.style,{left:P[j][0]+'px',top:P[j][1]+'px'});b.style.animationDelay=(.1*j)+'s';
    const v=el('div','pz-veg');v.appendChild(media(t,190));v.style.animationDelay=(-Math.random()*2)+'s';b.appendChild(v);
    const m=new Image();m.src=lv.img.tuproq;m.className='pz-mnd';m.alt='';m.draggable=false;b.appendChild(m);sc.appendChild(b);return b});
  ctx.task(TX.start||'Polizdan hosil yig‘amiz!',AU.start);await ctx.wait(2400);
  for(let q=0;q<ask.length;q++){const id=ask[q],t=G.toys[id];
    sc.dataset.t=id;ctx.task(t.olT||t.name,t.ol);let miss=0;
    await new Promise(res=>{let done=false;
      const pull=async b=>{if(done||b.classList.contains('out'))return;
        if(b.dataset.id!==id){b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');ctx.wrong(null,true);ctx.say(G.toys[b.dataset.id].audio);
          if(++miss>=2)B.find(x=>x.dataset.id===id).classList.add('hint');return}
        done=true;delete sc.dataset.t;b.classList.remove('hint');b.classList.add('out');const v=b.querySelector('.pz-veg');ctx.sfx('pop');
        v.classList.add('up');await ctx.wait(520);
        const vb=freeze(ctx,v);sc.appendChild(v);v.classList.add('fly');Object.assign(v.style,{left:vb.x+'px',top:vb.y+'px'});
        const k=pile.children.length;ctx.right(b,true);
        await arcTo(v,vb.x,vb.y,SX-80+(k%3)*80,SY-110-Math.floor(k/3)*40,650,160,(k%2?-1:1)*20);
        pile.appendChild(v);Object.assign(v.style,{left:(95+(k%3)*75)+"px",top:(25-Math.floor(k/3)*38)+"px"});v.classList.add('inb');
        bk.classList.remove('yay');void bk.offsetWidth;bk.classList.add('yay');await ctx.say(t.audio);res()};
      B.forEach(b=>{b.onclick=()=>pull(b)});
    });
    if(q<ask.length-1)ctx.tick()}
  B.forEach(b=>b.onclick=null);ctx.task(TX.fin||'Barakalla! Hosil mo‘l bo‘ldi!',AU.fin);ctx.confetti(SX,SY+130,120,1.1);sfxSafe(ctx);await ctx.wait(2600);
}

/* boya — Rasmni bo‘ya (Ranglar): sahnada 5 ta kulrang (rangsiz) narsa; bittasi yaltiraydi: "Olma. O‘z rangiga bo‘ya!"
   Bola pastdagi 6 bo‘yoqdan to‘g‘risini bosadi (yoki narsaga sudraydi) — narsa doira bo‘lib bo‘yaladi, "Olma — qizil" deyiladi.
   Narsalar: toys[id].g — rang id (rang toylari g:'rang'), toys[id].free — rangi tabiiy emas (bu yerda olinmaydi). lv.n (5), lv.qAudio. */
async function boya(lv,ctx){
  const {el,G,media}=ctx,isCol=id=>G.toys[id].g==='rang';
  const objs=[];const cols=[];
  for(const id of ctx.shuffle(Object.keys(G.toys).filter(id=>{const t=G.toys[id];return t.g&&!isCol(id)&&!t.free&&G.toys[t.g]&&isCol(t.g)&&inS(G,t.g)}))){const c=G.toys[id].g;if(!cols.includes(c)){cols.push(c);objs.push(id)}if(objs.length>=(lv.n||5))break}
  ctx.addRounds(objs.length-1);
  const pc=Object.keys(G.toys).filter(k=>isCol(k)&&!cols.includes(k));
  const pal=ctx.shuffle(cols.concat(ctx.shuffle(pc.filter(k=>inS(G,k))).concat(ctx.shuffle(pc.filter(k=>!inS(G,k)))).slice(0,6-cols.length)));
  const sc=el('div','by-scene');ctx.area.appendChild(sc);
  const X=objs.map((_,j)=>180+j*(1300/objs.length)+650/objs.length);
  const ON=objs.map((id,j)=>{const t=G.toys[id];const o=el('div','by-o');o.dataset.id=id;Object.assign(o.style,{left:X[j]+'px',top:(j%2?470:400)+'px'});o.style.animationDelay=(.1*j)+'s';
    const a=el('div','by-grey');a.appendChild(media(t,230));const b=el('div','by-col');b.appendChild(media(t,230));o.appendChild(a);o.appendChild(b);sc.appendChild(o);return o});
  const PN=pal.map((c,j)=>{const p=cBox(ctx,'by-p',G.toys[c],830-(pal.length-1)*85+j*170,820,150);p.dataset.id=c;p.dataset.x=830-(pal.length-1)*85+j*170;p.dataset.y=820;p.style.animationDelay=(.3+.06*j)+'s';sc.appendChild(p);return p});
  let cur=null;
  PN.forEach(p=>{const act=()=>cur&&cur.paint(p);onTap(p,act);ctx.draggable(p,{targets:()=>cur?[cur.o]:[],onDrop:()=>{const r=!!cur&&p.dataset.id===cur.t.g;act();return r}})});
  for(let q=0;q<objs.length;q++){const id=objs[q],t=G.toys[id],o=ON[q],C=G.toys[t.g];
    ON.forEach(x=>x.classList.remove('cur'));o.classList.add('cur');sc.dataset.t=t.g;
    taskSeq(ctx,ctx.T(t.name)+'. '+ctx.T(lv.q||'O‘z rangiga bo‘ya!'),[t.audio,lv.qAudio]);let miss=0;
    await new Promise(res=>{let done=false;
      const paint=async p=>{if(done)return false;
        if(p.dataset.id!==t.g){ctx.wrong(p,true);ctx.say(G.toys[p.dataset.id].audio);if(++miss>=2)PN.find(x=>x.dataset.id===t.g).classList.add('hint');return false}
        done=true;cur=null;delete sc.dataset.t;PN.forEach(x=>x.classList.remove('hint'));const pb=freeze(ctx,p),ob=areaBox(ctx,o);
        const dot=cBox(ctx,'by-fly',C,pb.x,pb.y,110);sc.appendChild(dot);p.style.transform='';p.style.left=p.dataset.x+'px';p.style.top=p.dataset.y+'px';
        await arcTo(dot,pb.x,pb.y,ob.x,ob.y,520,150);dot.remove();
        o.classList.remove('cur');o.classList.add('done');ctx.sfx('star',2);ctx.right(o,true);
        await ctx.wait(500);await ctx.say(t.audio);await ctx.say(C.audio);await ctx.wait(300);res();return true};
      cur={t,o,paint};
    });
    if(q<objs.length-1)ctx.tick()}
  sc.classList.add('alive');ctx.task(lv.done||'Ajoyib! Hammasi rangli bo‘ldi!',lv.doneAudio);ctx.confetti(830,400,140,1.2);sfxSafe(ctx);await ctx.wait(2600);
}

/* boqish — Hayvonlarni boqamiz (Uy hayvonlari): sahnada 3 ta och hayvon ("?" pufagi), pastda ovqatlar.
   Bola ovqatni hayvonga sudraydi (yoki avval ovqatni, keyin hayvonni bosadi). To‘g‘ri bo‘lsa hayvon yeydi: "It suyak kemiradi."
   toys[id].food — ovqat id (ovqat toylari g:'ovqat'), toys[id].line — gap ovozi, lineT — matni. lv.sets (2) × 3 hayvon. */
async function boqish(lv,ctx){
  const {el,G,media}=ctx,sets=lv.sets||2;ctx.addRounds(sets*3-1);let used=[],fed=0;
  for(let si=0;si<sets;si++){
    const C=fromPool(ctx,id=>!!G.toys[id].food,30,used).filter((id,j,arr)=>inS(G,id)||arr.filter(inS.bind(null,G)).length<3);
    const A=[];for(const id of C){if(!A.some(a=>G.toys[a].food===G.toys[id].food))A.push(id);if(A.length>=3)break}
    for(const id of C){if(A.length>=3)break;if(!A.includes(id))A.push(id)}
    used=used.concat(A);
    const foods=A.map(a=>G.toys[a].food),extra=ctx.shuffle(Object.keys(G.toys).filter(k=>G.toys[k].g==='ovqat'&&!foods.includes(k))).slice(0,2);
    const sc=el('div','bo-scene');ctx.area.appendChild(sc);
    const AN=A.map((id,j)=>{const t=G.toys[id];const a=el('div','bo-an');a.dataset.id=id;a.dataset.food=t.food;Object.assign(a.style,{left:(330+j*440)+'px',top:'430px'});a.style.animationDelay=(.12*j)+'s';
      a.appendChild(media(t,300));const bb=el('div','bo-bub','<b>?</b>');a.appendChild(bb);sc.appendChild(a);
      a.addEventListener('pointerdown',()=>{if(!sel)ctx.say(t.audio)});return a});
    let sel=null;const FD=ctx.shuffle(foods.concat(extra)).map((f,j,arr)=>{const n=cBox(ctx,'bo-f',G.toys[f],830-(arr.length-1)*95+j*190,820,160);n.dataset.id=f;n.style.animationDelay=(.3+.07*j)+'s';sc.appendChild(n);return n});
    ctx.task(lv.q||'Hayvonlarni boq! Har biriga o‘z ovqatini ber!',lv.qAudio);
    let left=3;
    await new Promise(res=>{
      const feed=async(f,a)=>{const t=G.toys[a.dataset.id];if(a.classList.contains('full'))return false;
        if(t.food!==f.dataset.id){ctx.wrong(a,true);a.classList.remove('no');void a.offsetWidth;a.classList.add('no');ctx.say(t.audio);sel=null;FD.forEach(x=>x.classList.remove('sel'));return false}
        a.classList.add('full');f.classList.add('lock');sel=null;FD.forEach(x=>x.classList.remove('sel'));const fb=freeze(ctx,f),ab=areaBox(ctx,a);
        await arcTo(f,fb.x,fb.y,ab.x,ab.y+40,560,150);f.classList.add('eat');a.classList.add('yum');ctx.sfx('pop');ctx.right(a,true);
        const bb=a.querySelector('.bo-bub');bb.innerHTML='';bb.appendChild(media(G.toys[f.dataset.id],90));bb.classList.add('ok');
        if(!G.noText&&t.lineT)a.appendChild(el('div','bo-cap',ctx.T(t.lineT)));
        await ctx.say(t.line||t.audio);setTimeout(()=>f.remove(),300);
        if(++fed<sets*3)ctx.tick();if(--left<=0){await ctx.wait(500);res()}return true};
      FD.forEach(f=>{ctx.draggable(f,{targets:()=>AN.filter(a=>!a.classList.contains('full')),onDrop:a=>{const ok=G.toys[a.dataset.id].food===f.dataset.id;feed(f,a);return ok}});
        onTap(f,()=>{FD.forEach(x=>x.classList.remove('sel'));sel=f;f.classList.add('sel');ctx.say(G.toys[f.dataset.id].audio)})});
      AN.forEach(a=>a.addEventListener('click',()=>{if(sel)feed(sel,a)}));
    });
    ctx.praise(true);ctx.confetti(830,450,90,1);await ctx.wait(1400);sc.classList.add('bye');await ctx.wait(400);sc.remove()}
  ctx.task(lv.done||'Barakalla! Hamma to‘ydi!',lv.doneAudio);sfxSafe(ctx);await ctx.wait(1800);
}

/* yoqoldi — Kim yo‘qoldi? (Yovvoyi hayvonlar): hayvonlar chiqadi — "Yaxshilab qara, eslab qol!"; tun tushadi — "Ko‘zingni yum!";
   bittasi yashirinadi; kun bo‘ladi — "Kim yo‘qoldi?" — bola 3 kartadan yo‘qolganini topadi (variantlar: yo‘qolgan, sahnada qolgan bittasi va umuman bo‘lmagan bittasi — eslab qolish kerak), u qaytib keladi.
   lv.counts:[3,4,5], lv.night — tun foni, lv.audio/text:{qara,yum,kim,keldi}. */
async function yoqoldi(lv,ctx){
  const {el,G,media}=ctx,CN=lv.counts||[3,4,5],TX=lv.text||{},AU=lv.audio||{};let used=[];const day=lv.bg;
  await ctx.rounds(CN,async(N,ri)=>{
    const ids=fromPool(ctx,id=>G.toys[id].g!=='x',N,used.slice(-4));used=used.concat(ids);
    const sc=el('div','yq-scene');ctx.area.appendChild(sc);const SW=N>4?250:290,X0=830-(N-1)*(SW+40)/2;
    /* hayvonlar chetdan yugurib kiradi (chapdagilar chapdan, o‘ngdagilar o‘ngdan) */
    const AN=ids.map((id,j)=>{const a=cBox(ctx,'yq-an rin',G.toys[id],X0+j*(SW+40),j%2?440:380,SW);a.dataset.id=id;const fx=j<(N-1)/2?-1:1;
      a.style.setProperty('--fx',(fx*(1300))+'px');a.style.setProperty('--fs',fx<0?1:-1);a.style.animationDelay=(.18*j)+'s';sc.appendChild(a);return a});
    ctx.sfx&&ctx.sfx('whoosh');setTimeout(()=>AN.forEach(a=>a.classList.remove('rin')),1100+N*180);
    ctx.task(TX.qara||'Yaxshilab qara, eslab qol!',AU.qara);ctx.addRounds(0);
    const peek=2500+N*700;await ctx.wait(700);const pb=el('div','bq-peek','<i></i>');pb.firstChild.style.animationDuration=peek+'ms';ctx.area.appendChild(pb);
    await ctx.wait(peek);pb.remove();
    /* tun */
    ctx.task(TX.yum||'Ko‘zingni yum!',AU.yum);if(lv.night)ctx.bg(lv.night);const nt=el('div','yq-night','<i>🌙</i>');sc.appendChild(nt);ctx.sfx('whoosh');
    await ctx.wait(1300);const gone=ctx.pick(ids),ga=AN.find(a=>a.dataset.id===gone);
    /* tunda bittasi qochib ketadi (qorong‘ida ko‘rinmaydi); tong otganda o‘rnida chang qoladi */
    const ax=(areaBox(ctx,ga).x<830?-1:1)*1300;ga.style.setProperty('--fx',ax+'px');ga.style.setProperty('--fs',ax<0?-1:1);ga.classList.add('away');ctx.sfx&&ctx.sfx('whoosh');
    await ctx.wait(1300);ga.classList.add('hide');const gb=areaBox(ctx,ga),du=el('div','yq-dust','<i></i><i></i><i></i>');du.style.left=gb.x+'px';du.style.top=(gb.y+SW*.3)+'px';sc.appendChild(du);
    if(day)ctx.bg(day);nt.classList.add('bye');ctx.sfx('whoosh');await ctx.wait(700);nt.remove();
    ctx.task(TX.kim||'Qaysi hayvon yo‘qoldi?',AU.kim);
    const o0=Object.keys(G.toys).filter(k=>!ids.includes(k)&&G.toys[k].g!=='x'),oS=o0.filter(k=>inS(G,k));const out=ctx.shuffle(oS.length?oS:o0);const opts=ctx.shuffle([gone,ctx.pick(ids.filter(k=>k!==gone)),out[0]]);
    const row=el('div','yq-opts');sc.appendChild(row);sc.dataset.t=gone;
    const cards=opts.map((k,j)=>{const c=el('div','card k '+['k1','k2','k3'][j]);c.dataset.id=k;c.style.animationDelay=(.2+.1*j)+'s';c.appendChild(media(G.toys[k],170));row.appendChild(c);return c});
    await ctx.choose(cards,(j,n)=>n.dataset.id===gone);
    /* qochgan hayvon sakrab-sakrab qaytib keladi, boshqalari sakrab kutib oladi */
    du.remove();ga.classList.remove('away');ga.style.setProperty('--fs',ax<0?1:-1);void ga.offsetWidth;ga.classList.remove('hide');ga.classList.add('back');ctx.sfx&&ctx.sfx('whoosh');
    setTimeout(()=>{AN.forEach(a=>{if(a!==ga){a.classList.remove('hi');void a.offsetWidth;a.classList.add('hi')}});ctx.sparks(...(b=>[b.x,b.y+130])(areaBox(ctx,ga)),30)},1250);
    await ctx.say(G.toys[gone].audio);await ctx.say(AU.keldi);await ctx.wait(700);
  });
}

/* vaziyat — Kim yordam beradi? / Qaysi asbob kerak? (Kasblar, Mehnat qurollari): chapda vaziyat rasmi va savol,
   o‘ngda 3 ta karta (kasb egasi yoki asbob). To‘g‘risi sudraladi yoki bosiladi — rasmga uchib boradi va "ishlaydi",
   keyin natija gapi aytiladi. lv.list:[{id, img, text, audio, who, doneT, done}], lv.n (5), lv.anim:'swing'|'hop'.
   toys[id].alt:[...] — bir-biriga juda o‘xshash javoblar bir savolda variant bo‘lib chiqmaydi. */
async function vaziyat(lv,ctx){
  const {el,G,media}=ctx,L=ctx.shuffle(lv.list.filter(s=>G.toys[s.who])),pre=G._S||[];
  L.sort((a,b)=>(pre.includes(b.who)?1:0)-(pre.includes(a.who)?1:0));
  const R=ctx.shuffle(L.slice(0,lv.n||5));
  await ctx.rounds(R,async s=>{const W=G.toys[s.who],alt=W.alt||[];
    const sc=el('div','vz-scene');ctx.area.appendChild(sc);
    const card=el('div','vz-card',`<img class="vz-img" src="${s.img}" alt="" draggable="false">`);sc.appendChild(card);
    const oc=Object.keys(G.toys).filter(k=>k!==s.who&&G.toys[k].g===W.g&&!alt.includes(k)&&!(G.toys[k].alt||[]).includes(s.who)),oS=oc.filter(k=>inS(G,k));
    const opts=ctx.shuffle([s.who,...ctx.shuffle(oS).concat(ctx.shuffle(oc.filter(k=>!inS(G,k)))).slice(0,2)]);
    const ON=opts.map((k,j)=>{const n=cBox(ctx,'vz-o',G.toys[k],1290,215+j*265,230);n.dataset.id=k;n.style.animationDelay=(.3+.1*j)+'s';sc.appendChild(n);return n});
    sc.dataset.t=s.who;ctx.task(s.text,s.audio);let miss=0;
    await new Promise(res=>{let done=false;
      const go=async n=>{if(done)return false;
        if(n.dataset.id!==s.who){ctx.wrong(n,true);ctx.say(G.toys[n.dataset.id].audio);if(++miss>=2)ON.find(x=>x.dataset.id===s.who).classList.add('hint');return false}
        done=true;delete sc.dataset.t;ON.forEach(x=>{if(x!==n)x.classList.add('bye')});n.classList.remove('hint');const nb=freeze(ctx,n),cb=areaBox(ctx,card);
        if(s.ish){ctx.right(card,true);ON.forEach(x=>{if(x!==n)x.remove()});await ctx.say(W.audio);await ishRun(ctx,s,n,card,sc);card.classList.add('ok')}
        else{ctx.sfx('pop');await arcTo(n,nb.x,nb.y,cb.x+150,cb.y+60,620,150);n.classList.add('work',lv.anim||'hop');card.classList.add('ok');ctx.right(card,true);
        await ctx.say(W.audio);await ctx.wait(500)}
        if(s.doneT&&!G.noText)card.appendChild(el('div','vz-cap',ctx.T(s.doneT)));
        await ctx.say(s.done);await ctx.wait(700);res();return true};
      ON.forEach(n=>tapDrag(ctx,n,()=>[card],()=>{const r=n.dataset.id===s.who;go(n);return r},()=>go(n)));
    });
  });
}
function soyaAuto(ctx,lv){const a=lv.auto||{sets:2,n:3},ids=fromPool(ctx,id=>!lv.g||ctx.G.toys[id].g===lv.g,a.sets*a.n),out=[];
  for(let k=0;k<a.sets;k++)out.push({items:ids.slice(k*a.n,(k+1)*a.n)});return out}

/* uy — Uyiga olib bor (Yovvoyi hayvonlar, 2-bosqich): pastda ikki katta "uy" manzarasi (o‘rmon va issiq o‘lka).
   Tepada hayvon chiqadi: "Sher qayerda yashaydi?" — bola uni o‘z uyiga sudraydi yoki uyni bosadi.
   To‘g‘ri bo‘lsa hayvon sakrab uyga yetib boradi, ichkariga yugurib kiradi va o‘sha yerda yashay boshlaydi
   (qimirlab, u yoq-bu yoqqa yurib turadi); u yerdagi qo‘shnilari sakrab kutib oladi. "Sher. Issiq o‘lkalarda yashaydi."
   Faqat 1-bosqichda o‘rganilgan hayvonlar (to‘plam S) chiqadi. Oxirida hamma hayvon quvonib sakraydi.
   lv.bins:{g:{name,img,audio}}, lv.n (6), lv.q/qAudio, lv.text/audio:{start,fin}. */
async function uy(lv,ctx){
  const {el,G,media}=ctx,B=lv.bins,gs=Object.keys(B),TX=lv.text||{},AU=lv.audio||{};
  let R=ctx.shuffle(fromPool(ctx,id=>gs.includes(G.toys[id].g),lv.n||6));
  for(let k=2;k<R.length;k++)if(G.toys[R[k]].g===G.toys[R[k-1]].g&&G.toys[R[k]].g===G.toys[R[k-2]].g){const j=R.findIndex((x,q)=>q>k&&G.toys[x].g!==G.toys[R[k]].g);if(j>0)[R[k],R[j]]=[R[j],R[k]]}
  ctx.addRounds(R.length-1);
  const sc=el('div','uy-scene');ctx.area.appendChild(sc);const Z={},live={};
  const HW=640,HH=470,GAP=60,X0=830-(gs.length*HW+(gs.length-1)*GAP)/2,TOP=440;
  /* uy ichidagi joylar (uy chap-yuqori burchagiga nisbatan, hayvon oyog‘i) */
  const SL=[[.24,.80],[.52,.86],[.79,.79],[.37,.58],[.66,.60],[.14,.60],[.88,.57]];
  gs.forEach((g,q)=>{const z=el('div','uy-home',`<img class="uy-bg" src="${B[g].img}" alt="" draggable="false"><div class="uy-lab"><b>${ctx.T(B[g].name)}</b></div>`);
    z.dataset.g=g;Object.assign(z.style,{left:(X0+q*(HW+GAP))+'px',top:TOP+'px',width:HW+'px',height:HH+'px'});z.style.animationDelay=(.15*q)+'s';sc.appendChild(z);Z[g]=z;live[g]=[]});
  if(TX.start||AU.start){ctx.task(TX.start||'Hayvonlarni o‘z uyiga olib bor!',AU.start);await ctx.wait(AU.start?2300:900)}
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id],g0=toy.g;
    const card=el('div','uy-card');card.dataset.id=id;card.appendChild(media(toy,230));sc.appendChild(card);
    card.addEventListener('pointerdown',()=>{if(!card.classList.contains('lock'))ctx.say(toy.audio)});
    sc.dataset.t=g0;const text=(lv.q||'{n} qayerda yashaydi?').replace('{n}',ctx.T(toy.name));
    if(lv.qAudio)taskSeq(ctx,text,[toy.audio,lv.qAudio]);else ctx.task(text,toy.audio);
    let miss=0;
    await new Promise(res=>{let done=false;
      const go=async z=>{if(done)return false;const g=z.dataset.g;
        if(g!==g0){ctx.wrong(z,true);if(++miss>=2)Z[g0].classList.add('hint');return false}
        done=true;card.classList.add('lock');delete sc.dataset.t;Object.values(Z).forEach(q=>{q.onclick=null;q.classList.remove('hint')});
        ctx.right(z,true);
        const cb=freeze(ctx,card),hb=areaBox(ctx,z),k=live[g].length,s=SL[k%SL.length];
        const hx=hb.x-HW/2,hy=hb.y-HH/2,tx=hx+s[0]*HW,ty=hy+s[1]*HH,SZ=k>2?175:210;
        /* uyning chetidagi "kirish" — hayvon o‘sha yerga sakrab tushadi, keyin joyiga yugurib boradi */
        const ent={x:cb.x<hx?hx+60:cb.x>hx+HW?hx+HW-60:hb.x,y:hy+HH*.72};
        const an=el('div','uy-an');an.dataset.id=id;Object.assign(an.style,{left:cb.x+'px',top:cb.y+'px',width:SZ+'px',height:SZ+'px'});
        an.innerHTML=`<div class="uy-f"><img src="${toy.img}" alt="" draggable="false"></div>`;sc.appendChild(an);card.remove();
        an.classList.add('fly');ctx.sfx&&ctx.sfx('whoosh');
        await arcTo(an,cb.x,cb.y,ent.x,ent.y,620,170);
        live[g].forEach(o=>{o.classList.remove('hi');void o.offsetWidth;o.classList.add('hi')});
        an.classList.remove('fly');an.classList.add('run');
        const d=Math.hypot(tx-ent.x,ty-ent.y),ms=Math.max(450,Math.min(1100,d*3.2)),st=[];
        for(let f=0;f<=8;f++){const p=f/8;st.push({left:(ent.x+(tx-ent.x)*p)+'px',top:(ent.y+(ty-ent.y)*p-(f%2?26:0))+'px'})}
        await an.animate(st,{duration:ms,easing:'linear',fill:'forwards'}).finished.catch(()=>{});
        an.getAnimations().forEach(a=>a.cancel());an.style.left=tx+'px';an.style.top=ty+'px';an.classList.remove('run');
        an.style.setProperty('--pd',(4.5+Math.random()*3).toFixed(1)+'s');an.style.setProperty('--bd',(1.1+Math.random()*.6).toFixed(2)+'s');
        an.style.setProperty('--dl',(-Math.random()*4).toFixed(1)+'s');an.classList.add('live');live[g].push(an);
        ctx.sparks&&ctx.sparks(tx,ty-SZ/2,24);
        ctx.task(`${ctx.T(toy.name)} — ${ctx.T(B[g].name.toLowerCase())} yashaydi.`);
        await ctx.say(toy.audio);await ctx.say(B[g].audio);await ctx.wait(300);res();return true};
      Object.values(Z).forEach(z=>z.onclick=()=>go(z));
      ctx.draggable(card,{targets:()=>Object.values(Z),onDrop:t=>{const r=t.dataset.g===g0;go(t);return r}});
    });
    if(i<R.length-1)ctx.tick()}
  /* hamma uyiga yetib keldi */
  Object.values(live).flat().forEach((a,j)=>setTimeout(()=>{a.classList.remove('hi');void a.offsetWidth;a.classList.add('hi','joy')},j*90));
  ctx.task(TX.fin||'Barakalla! Hamma hayvon uyiga yetib keldi!',AU.fin);ctx.confetti(830,620,110,1.1);
  await ctx.wait(AU.fin?3300:1600);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}

/* ish — Mehnat qurollari, 3-bosqich davomi: to‘g‘ri asbob tanlangach bola ishni O‘ZI bajaradi.
   s.ish:{act, aT, aA, base?, spr?} — act: mix | arra | bolta | pichan | randa | ombur | ketmon | belkurak.
   Rasmni bosadi (yoki asbobni sudraydi): bolg‘a mixni 3 marta uradi va mix taxtaga botadi, arra oldinga-orqaga yurib
   kesik chuqurlashadi, bolta o‘tinni yoradi, panshaxa pichanni aravaga ortadi, randa taxtani silliqlaydi,
   ombur qiyshiq mixni sug‘urib oladi, ketmon begona o‘tni chopadi, belkurak chuqur qazadi.
   Nuqtalar — sahna rasmidagi ulush (0..1) — shu rasmlarga moslab o‘lchangan (img/v-*.webp). */
const ISH_T={ /* asbob rasmidagi "ish uchi" (hd) va burilish o‘qi (pv), urishda ko‘tarilish burchagi (up) */
  bolga:{hd:[.7,.2],pv:[.1,.9],up:-48}, bolta:{hd:[.24,.26],pv:[.9,.9],up:46}, arra:{hd:[.62,.36],pv:[.62,.36],rot:36},
  randa:{hd:[.5,.8],pv:[.5,.8]}, ombur:{hd:[.2,.2],pv:[.8,.8]}, panshaxa:{hd:[.14,.84],pv:[.9,.1],up:-20},
  ketmon:{hd:[.14,.76],pv:[.95,.06],up:38}, belkurak:{hd:[.13,.86],pv:[.95,.06],up:-22}};
const ISH_A={ /* har bir ish: n — necha marta, t — rasmdagi nuqta(lar) */
  mix:{n:3,t:[.53,.265],wh:[586,490],d:128,clip:293,box:[[256,118,366,180],[256,170,366,304]]},
  arra:{n:6,t:[.6,.29],b:.68,drag:1}, bolta:{n:3,t:[.335,.15],b:.6}, pichan:{n:3,t:[.42,.7],cart:[.2,.29]},
  randa:{n:5,t:[.48,.5],drag:1}, ombur:{n:3,t:[.405,.2],wh:[590,491],box:[172,58,340,360],hole:[.48,.71]},
  ketmon:{n:3,pts:[[.3,.52],[.56,.64],[.78,.56]]}, belkurak:{n:3,t:[.7,.67],pile:[.92,.72]}};
function ishBurst(ctx,x,y,kind,n=14){const C={chip:['#c98a4b','#e3b47a','#8a5a2b'],dust:['#f1d7a8','#e6c48c','#fff0d0'],dirt:['#6b4426','#8a5a33','#4e3019'],
    leaf:['#4caf50','#7bc043','#2e7d32'],hay:['#f7d046','#e8b923','#fff07a'],curl:['#f3cf94','#e8b874']}[kind]||['#fff'];
  for(let i=0;i<n;i++){const p=ctx.el('div','is-p '+kind);p.style.left=x+'px';p.style.top=y+'px';p.style.background=C[i%C.length];
    if(kind==='curl'){p.style.background='transparent';p.style.borderColor=C[i%C.length]}
    ctx.area.appendChild(p);const a=-Math.PI/2+(Math.random()-.5)*(kind==='dust'?2.6:2.2),v=(kind==='dust'?60:120)+Math.random()*(kind==='dust'?80:180),
    dx=Math.cos(a)*v,dy=Math.sin(a)*v,fall=kind==='dust'?160:240,r=(Math.random()-.5)*720;
    p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx*.7}px,${dy*.7}px) rotate(${r/2}deg)`,opacity:1,offset:.45},
      {transform:`translate(${dx}px,${dy+fall}px) rotate(${r}deg)`,opacity:0}],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.7,.4,1)'}).finished.then(()=>p.remove(),()=>p.remove())}}
async function ishRun(ctx,s,n,card,sc){
  const {el,G}=ctx,I=s.ish,A=ISH_A[I.act],tid=n.dataset.id,TL=ISH_T[tid]||{hd:[.5,.5],pv:[.5,.5]},img=card.querySelector('.vz-img');
  {const m=n.cloneNode(true);n.replaceWith(m);n=m}  /* tanlash bosqichidagi sudrash/bosish tinglovchilari olib tashlanadi */
  if(I.base){img.src=I.base;try{await img.decode()}catch(e){}}
  const ov=el('div','is-ov');Object.assign(ov.style,{left:img.offsetLeft+'px',top:img.offsetTop+'px',width:img.offsetWidth+'px',height:img.offsetHeight+'px'});card.appendChild(ov);
  const IW=img.offsetWidth,IH=img.offsetHeight;
  const P=(fx,fy)=>{const c=areaBox(ctx,card);return{x:c.x-card.offsetWidth/2+card.clientLeft+img.offsetLeft+fx*IW,y:c.y-card.offsetHeight/2+card.clientTop+img.offsetTop+fy*IH}};
  const B0=areaBox(ctx,n);n.style.width=n.style.height='310px';n.style.left=B0.x+'px';n.style.top=B0.y+'px';const NW=310;n.classList.add('work','is-tool');n.style.transformOrigin=`${TL.pv[0]*100}% ${TL.pv[1]*100}%`;if(TL.rot)n.style.rotate=TL.rot+'deg';
  const place=(pt,ms=0)=>{const x=pt.x-(TL.hd[0]-.5)*NW,y=pt.y-(TL.hd[1]-.5)*NW;
    if(!ms){n.style.left=x+'px';n.style.top=y+'px';return Promise.resolve()}
    const x0=parseFloat(n.style.left),y0=parseFloat(n.style.top);return n.animate([{left:x0+'px',top:y0+'px'},{left:x+'px',top:y+'px'}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished.then(a=>{n.style.left=x+'px';n.style.top=y+'px';n.getAnimations().forEach(q=>q.cancel())},()=>{})};
  const swing=(up=TL.up||-40,ms=440)=>{const r0=TL.rot||0;return n.animate([{rotate:r0+'deg'},{rotate:(r0+up)+'deg',offset:.55,easing:'ease-in'},{rotate:r0+'deg'}],{duration:ms}).finished.catch(()=>{})};
  const bump=()=>{card.classList.remove('is-bump');void card.offsetWidth;card.classList.add('is-bump')};
  const px=(v,k)=>v*(k?IH:IW);
  /* ish turi bo‘yicha sahna qismlari */
  let parts={};
  if(I.act==='mix'){const sc_=IW/A.wh[0],[hb,tb]=A.box;
    const clip=el('div','is-clip');Object.assign(clip.style,{left:0,top:0,width:'100%',height:(A.clip*sc_)+'px'});ov.appendChild(clip);
    const mk=(src,b,par)=>{const i=cImg(src,'is-spr',0,0,(b[2]-b[0])*sc_);i.style.translate='0 0';i.style.left=(b[0]*sc_)+'px';i.style.top=(b[1]*sc_)+'px';par.appendChild(i);return i};
    parts={tana:mk(I.spr[1],tb,clip),bosh:mk(I.spr[0],hb,ov),sc_}}
  if(I.act==='ombur'){const sc_=IW/A.wh[0],b=A.box;parts.hole=el('div','is-hole');Object.assign(parts.hole.style,{left:(A.hole[0]*100)+'%',top:(A.hole[1]*100)+'%'});ov.appendChild(parts.hole);
    const i=cImg(I.spr[0],'is-spr',0,0,(b[2]-b[0])*sc_);i.style.translate='0 0';i.style.left=(b[0]*sc_)+'px';i.style.top=(b[1]*sc_)+'px';i.style.transformOrigin='40% 10%';ov.appendChild(i);parts.nail=i;parts.sc_=sc_}
  if(I.act==='arra'){parts.cut=el('div','is-cut');Object.assign(parts.cut.style,{left:(A.t[0]*100)+'%',top:(A.t[1]*100)+'%',height:'0px'});ov.appendChild(parts.cut)}
  if(I.act==='bolta'){const h=(A.b-A.t[1])*IH,x=A.t[0]*IW,y=A.t[1]*IH;let d=`M${x} ${y}`;for(let j=1;j<=6;j++)d+=` L${x+(j%2?14:-12)} ${y+h*j/6}`;
    ov.insertAdjacentHTML('beforeend',`<svg class="is-crack" viewBox="0 0 ${IW} ${IH}" width="${IW}" height="${IH}"><path d="${d}" pathLength="1"/></svg>`);parts.crack=ov.lastChild.querySelector('path')}
  if(I.act==='randa'){parts.shine=el('div','is-shine');ov.appendChild(parts.shine)}
  if(I.act==='pichan'){parts.load=el('div','is-load');Object.assign(parts.load.style,{left:(A.cart[0]*100)+'%',top:(A.cart[1]*100)+'%'});ov.appendChild(parts.load)}
  if(I.act==='belkurak'){parts.hole=el('div','is-pit');Object.assign(parts.hole.style,{left:(A.t[0]*100)+'%',top:(A.t[1]*100)+'%'});ov.appendChild(parts.hole);
    parts.pile=el('div','is-pile');Object.assign(parts.pile.style,{left:(A.pile[0]*100)+'%',top:(A.pile[1]*100)+'%'});ov.appendChild(parts.pile)}
  /* asbob ish joyiga uchib boradi */
  const T0=A.pts?A.pts[0]:A.t;let tp=P(T0[0],T0[1]);
  if(I.act==='mix')tp=P(A.t[0],A.t[1]);
  const nb=areaBox(ctx,n);await arcTo(n,nb.x,nb.y,tp.x-(TL.hd[0]-.5)*NW,tp.y-(TL.hd[1]-.5)*NW,520,120,TL.rot||0);place(tp);
  const ring=el('div','is-ring');sc.appendChild(ring);const showRing=pt=>{ring.style.left=pt.x+'px';ring.style.top=pt.y+'px'};showRing(tp);
  sc.dataset.ish='1';taskSeq(ctx,I.aT,[I.aA]);
  let k=0,busy=false;const N=A.n;
  const step=async(dir)=>{if(busy||k>=N)return;busy=true;k++;const f=k/N;ring.classList.add('off');
    switch(I.act){
      case 'mix':{await swing(TL.up,380);ctx.sfx('hit');bump();const d=A.d*parts.sc_*f;parts.bosh.style.transform=parts.tana.style.transform=`translateY(${d}px)`;
        const hp=P(A.t[0],A.t[1]+d/IH);ctx.sparks(hp.x,hp.y+10,16);ishBurst(ctx,hp.x,hp.y+14,'chip',5);place(hp);showRing(hp);break}
      case 'bolta':{await swing(TL.up,420);ctx.sfx('chop');bump();parts.crack.style.strokeDashoffset=String(1-f);const p=P(A.t[0],A.t[1]);ishBurst(ctx,p.x,p.y,'chip',12);
        if(k===N){parts.crack.classList.add('wide');ishBurst(ctx,p.x,p.y+60,'chip',22)}break}
      case 'ketmon':{const q=A.pts[k-1],p=P(q[0],q[1]);await place(p,260);await swing(TL.up,420);ctx.sfx('chop');bump();ishBurst(ctx,p.x,p.y,'dirt',12);ishBurst(ctx,p.x,p.y,'leaf',8);
        const pa=el('div','is-soil');Object.assign(pa.style,{left:(q[0]*100)+'%',top:(q[1]*100)+'%'});ov.appendChild(pa);if(A.pts[k])showRing(P(A.pts[k][0],A.pts[k][1]));break}
      case 'belkurak':{const p=P(A.t[0],A.t[1]);await n.animate([{transform:'translate(0,0)'},{transform:'translate(-14px,34px)',offset:.4},{transform:'translate(-14px,34px) rotate(-18deg)',offset:.65},{transform:'translate(0,0)'}],{duration:620}).finished.catch(()=>{});
        ctx.sfx('dig');parts.hole.style.setProperty('--k',f);parts.pile.style.setProperty('--k',f);const q=P(A.pile[0],A.pile[1]);
        for(let j=0;j<5;j++){const c=el('div','is-p dirt big');c.style.left=p.x+'px';c.style.top=p.y+'px';ctx.area.appendChild(c);arcTo(c,p.x,p.y,q.x+(Math.random()-.5)*50,q.y-10,520+j*60,90).then(()=>c.remove())}
        ishBurst(ctx,p.x,p.y,'dirt',8);break}
      case 'pichan':{const h=P(A.t[0],A.t[1]),c=P(A.cart[0],A.cart[1]);await place({x:h.x,y:h.y+24},220);ctx.sfx('swish');ishBurst(ctx,h.x,h.y,'hay',10);
        const cl=el('div','is-clump');n.appendChild(cl);await place({x:c.x,y:c.y-30},560);n.animate([{rotate:'0deg'},{rotate:'-30deg'},{rotate:'0deg'}],{duration:360});
        cl.remove();ishBurst(ctx,c.x,c.y-20,'hay',12);parts.load.style.setProperty('--k',f);ctx.sfx('pop');await ctx.wait(200);if(k<N){await place(h,500)}break}
      case 'ombur':{const n0=parts.nail,up=f*(k===N?40:34)*parts.sc_*2.2;ctx.sfx('pull');
        n0.style.transform=`translateY(${-up}px) rotate(${-6*k}deg)`;const p=P(A.t[0],A.t[1]-up/IH);await place(p,380);ishBurst(ctx,P(A.hole[0],A.hole[1]).x,P(A.hole[0],A.hole[1]).y,'chip',6);
        if(k===N){parts.hole.classList.add('on');n0.classList.add('out');const fl=P(.86,.18);await Promise.all([place(fl,600),n0.animate([{transform:n0.style.transform},{transform:`translate(${fl.x-p.x}px,${fl.y-p.y-up}px) rotate(-40deg)`}],{duration:600,fill:'forwards',easing:'ease-in-out'}).finished.catch(()=>{})])}
        break}
      case 'arra':case 'randa':{const amp=I.act==='arra'?70:150;if(!dir){await n.animate([{transform:'translateX(0)'},{transform:`translateX(${amp}px)`},{transform:`translateX(${-amp}px)`},{transform:'translateX(0)'}],{duration:520,easing:'ease-in-out'}).finished.catch(()=>{})}
        ctx.sfx('saw');
        if(I.act==='arra'){const h=(A.b-A.t[1])*IH*f;parts.cut.style.height=h+'px';const p=P(A.t[0],A.t[1]+h*.55/IH);place(p);showRing(p);ishBurst(ctx,p.x,p.y+10,'dust',9);
          if(k===N)parts.cut.classList.add('done')}
        else{parts.shine.style.setProperty('--k',f);const p=P(A.t[0]+(Math.random()-.5)*.3,A.t[1]);ishBurst(ctx,p.x,p.y-20,'curl',5)}
        break}
    }
    if(k<N){ring.classList.remove('off');busy=false}
  };
  /* bosish: rasm yoki asbob; sudrash: arra/randa — oldinga-orqaga (har burilish bitta harakat), ombur — tepaga tortish */
  await new Promise(res=>{let sx=0,sy=0,lx=0,dir=0,acc=0,drag=false,moved=false;
    const fin=()=>{if(k>=N&&!busy)res()};const tick=setInterval(()=>{if(k>=N&&!busy){clearInterval(tick);res()}},120);
    const go=async d=>{await step(d);busy=k>=N?false:busy};
    card.addEventListener('pointerdown',e=>{if(e.target.closest('.is-tool'))return;go(0)});
    n.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ctx.sfx('pop');const p=ctx.toStage(e);sx=lx=p.x;sy=p.y;dir=0;acc=0;drag=true;moved=false;try{n.setPointerCapture(e.pointerId)}catch(_){}});
    n.addEventListener('pointermove',e=>{if(!drag)return;const p=ctx.toStage(e);if(Math.hypot(p.x-sx,p.y-sy)>14)moved=true;
      if(A.drag){const dx=p.x-lx;n.style.transform=`translateX(${Math.max(-170,Math.min(170,p.x-sx))}px)`;const d=Math.sign(dx);
        if(d&&d!==dir){if(Math.abs(acc)>45)go(1);dir=d;acc=0}acc+=dx;lx=p.x}
      else if(I.act==='ombur'&&sy-p.y>50){sy=p.y;go(1)}});
    const up=e=>{if(!drag)return;drag=false;if(A.drag){if(Math.abs(acc)>45)go(1);n.style.transition='transform .25s';n.style.transform='';setTimeout(()=>n.style.transition='',260)}
      if(!moved)go(0)};
    n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up);
  });
  delete sc.dataset.ish;ring.remove();await ctx.wait(250);
  n.classList.add('is-yay');ctx.confetti(tp.x,tp.y,70,.9);ctx.sfx('ok');
}
/* </M7> */
/* <M8> */
/* ===== Musiqa asboblari (tayyorlov): uxla (2-bosqich), orkestr (3-bosqich) ===== */
/* nota zarralari: (x,y) — #area koordinatasi */
function notes(ctx,par,x,y,n=4){for(let k=0;k<n;k++){const e=ctx.el('i','mz-note',['🎵','🎶','♪','♫'][(Math.random()*4)|0]);
  Object.assign(e.style,{left:(x+(Math.random()*140-70))+'px',top:y+'px',animationDelay:(k*.25)+'s',fontSize:(44+Math.random()*26)+'px'});par.appendChild(e);setTimeout(()=>e.remove(),2600+k*250)}}
/* kuy — asbob ovozi (toy.kuy) ms davomida chalinadi (kutilmaydi, keyingi ovoz uni almashtiradi) */
function kuy(ctx,toy,ms){if(toy.kuy)ctx.say(toy.kuy);return ctx.wait(ms)}

/* uxla — Uxlagan asboblar (Musiqa, 2-bosqich): musiqa xonasining 2 ta javonida o‘rganilgan asboblar uxlab yotibdi
   (kulrang, 💤, sekin "nafas oladi"). "Doirani uyg‘ot!" — bola o‘shani bosadi: asbob rangga kiradi, sakraydi,
   notalar uchadi va o‘z kuyini chaladi. Xato — bosilgan asbob bir silkinib yana uxlaydi, nomi aytiladi, buyruq qaytariladi;
   2 xatodan keyin to‘g‘ri asbob yengil yonadi. Oxirida qolganlar ham uyg‘onadi.
   lv.shelves:[[y,x0,x1],...] — javon ustki chizig‘i (#area), lv.box — asbob qutisi o‘lchami; toys[id].acc, .uyg (ovoz), .kuy. */
async function uxla(lv,ctx){
  const {el,G}=ctx,TX=lv.text||{},AU=lv.audio||{},B=lv.box||230;
  const ids=ctx.shuffle(Object.keys(G.toys).filter(id=>inS(G,id))).slice(0,6);
  const ask=ctx.shuffle(ids).slice(0,lv.n||5);ctx.addRounds(ask.length-1);
  const sc=el('div','ux-scene');ctx.area.appendChild(sc);const N={};
  const per=Math.ceil(ids.length/lv.shelves.length);
  ids.forEach((id,k)=>{const [sy,x0,x1]=lv.shelves[Math.floor(k/per)],j=k%per,m=Math.min(per,ids.length-Math.floor(k/per)*per);
    const x=x0+(x1-x0)*(j+.5)/m,n=el('div','ux-it sleep');n.dataset.id=id;
    Object.assign(n.style,{left:x+'px',top:(sy-B)+'px',width:B+'px',height:B+'px',animationDelay:(-Math.random()*3)+'s'});
    n.innerHTML=`<img src="${G.toys[id].img}" alt="" draggable="false"><b class="ux-z">💤</b>`;sc.appendChild(n);N[id]=n});
  const wake=async(id,play=true)=>{const n=N[id];n.classList.remove('sleep','hint');n.classList.add('awake');
    const x=parseFloat(n.style.left),y=parseFloat(n.style.top);notes(ctx,sc,x,y+40,5);ctx.sparks(x,y+B/2+130,22);if(play)await kuy(ctx,G.toys[id],2600)};
  if(TX.start||AU.start){ctx.task(TX.start||'Asboblarni uyg‘ot!',AU.start);await ctx.wait(AU.start?3600:1200)}
  for(let i=0;i<ask.length;i++){const id=ask[i],toy=G.toys[id];sc.dataset.t=id;
    ctx.task(`${toy.acc||ctx.T(toy.name)} uyg‘ot!`,toy.uyg);
    await new Promise(res=>{let done=false,miss=0;
      ids.forEach(k=>N[k].onclick=async()=>{if(done||!N[k].classList.contains('sleep'))return;const n=N[k];
        if(k!==id){ctx.wrong(n,true);n.classList.remove('nope');void n.offsetWidth;n.classList.add('nope');
          ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(toy.uyg)},450));
          if(++miss>=2)N[id].classList.add('hint');return}
        done=true;delete sc.dataset.t;ids.forEach(q=>N[q].onclick=null);ctx.right(n,true);
        await wake(id);await ctx.say(toy.audio);await ctx.wait(300);res()})});
    if(i<ask.length-1)ctx.tick()}
  ids.filter(k=>N[k].classList.contains('sleep')).forEach(k=>wake(k,false));
  ids.forEach((k,j)=>setTimeout(()=>{N[k].classList.add('joy');notes(ctx,sc,parseFloat(N[k].style.left),parseFloat(N[k].style.top)+40,2)},j*120));
  ctx.task(TX.fin||'Barakalla! Hamma asboblar uyg‘ondi!',AU.fin);ctx.sfx('win');ctx.confetti(830,420,120,1.1);
  await ctx.wait(AU.fin?3000:1800);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}

/* orkestr — Hayvonlar orkestri (Musiqa, 3-bosqich): konsert sahnasida hayvon musiqachilar turibdi, qo‘llari bo‘sh.
   Navbatdagi hayvonga chiroq tushadi, u so‘raydi: "Menga doira ber!" — pastda 3 ta asbob (o‘rganilganlardan); bola to‘g‘risini
   hayvonga sudraydi yoki bosadi: asbob hayvonning qo‘liga uchadi, hayvon chala boshlaydi (notalar, asbob kuyi).
   Xato — hayvon bosh chayqaydi, bosilgan asbob nomi aytiladi, so‘rov qaytariladi. Oxirida konsert: hamma birga bitta kuyni chaladi (lv.konsert).
   lv.animals:[img,...], lv.row:[[x,y],...] (hayvon markazi), lv.ah — hayvon bo‘yi; toys[id].ber — so‘rov ovozi, .kuy. */
async function orkestr(lv,ctx){
  const {el,G,media}=ctx,TX=lv.text||{},AU=lv.audio||{},AH=lv.ah||300;
  const R=fromPool(ctx,id=>!!G.toys[id].ber,Math.min(lv.n||5,lv.row.length)),S=(G._S||Object.keys(G.toys));ctx.addRounds(R.length-1);
  const sc=el('div','ok-scene');ctx.area.appendChild(sc);
  const ans=ctx.shuffle(lv.animals.slice()).slice(0,R.length);
  const A=R.map((id,k)=>{const [x,y]=lv.row[k],a=el('div','ok-an');Object.assign(a.style,{left:x+'px',top:y+'px',height:AH+'px',animationDelay:(.1*k)+'s'});
    a.innerHTML=`<img class="ok-body" src="${ans[k]}" alt="" draggable="false">`;sc.appendChild(a);return a});
  if(TX.start||AU.start){ctx.task(TX.start||'Hayvonlarga asbob ber!',AU.start);await ctx.wait(AU.start?3400:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id],an=A[i],[ax,ay]=lv.row[i];sc.dataset.t=id;
    A.forEach(q=>q.classList.toggle('cur',q===an));
    const bub=el('div','ok-bub',ctx.icons.spk);Object.assign(bub.style,{left:(ax+70)+'px',top:(ay-AH/2-70)+'px'});sc.appendChild(bub);bub.onclick=()=>ctx.say(toy.ber);
    const opts=ctx.shuffle([id,...ctx.shuffle(S.filter(k=>k!==id&&G.toys[k].ber)).slice(0,2)]);
    const cards=opts.map((k,j)=>{const c=el('div','jz-card ok-card');c.dataset.id=k;c.style.left=(830+(j-1)*240)+'px';c.style.animationDelay=(.1+.1*j)+'s';
      c.appendChild(media(G.toys[k],150));sc.appendChild(c);return c});
    ctx.task(`Menga ${ctx.T(toy.name).toLowerCase()} ber!`,toy.ber);
    await new Promise(res=>{let done=false,miss=0;
      const go=async c=>{if(done)return;const k=c.dataset.id;
        if(k!==id){ctx.wrong(c,true);an.classList.remove('no');void an.offsetWidth;an.classList.add('no');
          ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(toy.ber)},450));
          if(++miss>=2)cards.find(q=>q.dataset.id===id).classList.add('hint');return}
        done=true;delete sc.dataset.t;cards.forEach(q=>q.classList.add('lock'));ctx.right(an,true);bub.remove();
        const cb=freeze(ctx,c);c.style.visibility='hidden';
        const ins=el('div','ok-ins');ins.innerHTML=`<img src="${toy.img}" alt="" draggable="false">`;sc.appendChild(ins);
        const tx=ax,ty=ay+AH*.12;ctx.sfx('whoosh');
        await ins.animate([{left:cb.x+'px',top:cb.y+'px',transform:'scale(.7)'},{left:tx+'px',top:(ty-90)+'px',transform:'scale(1.1)',offset:.7},{left:tx+'px',top:ty+'px',transform:'scale(1)'}],{duration:700,easing:'ease-in-out'}).finished.catch(()=>{});
        ins.remove();ins.style.left='';ins.style.top='';an.appendChild(ins);an.classList.add('has','play');
        notes(ctx,sc,ax,ay-AH/2,5);await ctx.say(toy.audio);await kuy(ctx,toy,2600);an.classList.remove('play');
        cards.forEach(q=>q.remove());res()};
      cards.forEach(c=>tapDrag(ctx,c,()=>[an],()=>{go(c);return c.dataset.id===id},()=>go(c)))});
    if(i<R.length-1)ctx.tick()}
  /* konsert */
  A.forEach(q=>q.classList.remove('cur'));ctx.task(TX.fin||'Barakalla! Konsert boshlandi!',AU.fin);await ctx.wait(AU.fin?2400:1200);
  /* konsert: hamma hayvon birga chaladi — bitta umumiy kuy (lv.konsert), notalar to‘xtovsiz uchadi */
  sc.classList.add('show');A.forEach((q,i)=>setTimeout(()=>q.classList.add('play'),i*90));
  const nt=setInterval(()=>R.forEach((id,i)=>notes(ctx,sc,lv.row[i][0],lv.row[i][1]-AH/2,1)),700);
  if(lv.konsert)await Promise.race([ctx.say(lv.konsert),ctx.wait(lv.konsertMs||16000)]);else await ctx.wait(3000);
  clearInterval(nt);ctx.sfx('win');ctx.confetti(830,380,160,1.3);await ctx.wait(2200);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}

/* ===== Oshxona (tayyorlov): oshpaz (2-bosqich); 3-bosqich — jihozla (dasturxon) ===== */
/* oshpaz — Oshpazga yordam ber: oshxonada oshpaz turibdi, "Menga cho‘mich kerak!" — o‘ngdagi patnisda 3 ta idish
   (javob + o‘rganilgan boshqa 2 ta). Bola to‘g‘risini oshpazga sudraydi yoki bosadi: idish oshpazning qo‘liga uchadi,
   oshpaz quvonadi, idish nomi va "Rahmat!" aytiladi. Xato — oshpaz bosh chayqaydi, bosilgan idish nomi aytiladi, so‘rov qaytariladi;
   2 xatodan keyin to‘g‘ri idish silkinadi. lv.chef:{img,at:[x,y,h],hand:[x,y],thanks} (#area koord.), toys[id].want — so‘rov ovozi.
   lv.n (5), lv.text/audio:{start,fin}. Sport: lv.q — so‘rov shabloni ('{n} uchun nima kerak?'), lv.pic — kartadagi rasm kaliti (toy.anjom),
   toys[id].nomi — berilgan narsaning o‘z nomi (ovoz): bo‘lsa toy.audio o‘rniga shu aytiladi (sport turi emas, anjom nomi).
   lv.guests:[rasm,...] — har savolda yangi mehmon (choyxona); chef.held — berilgan narsaning kattaligi.
   lv.show:[x,y] — to‘g‘ri javobdan keyin toyning o‘z rasmi ekranda chiqadi. */
async function oshpaz(lv,ctx){
  const {el,G,media}=ctx,TX=lv.text||{},AU=lv.audio||{},C=lv.chef;
  const R=fromPool(ctx,id=>!!G.toys[id].want,lv.n||5),S=(G._S||Object.keys(G.toys)).filter(id=>G.toys[id].want);ctx.addRounds(R.length-1);
  const sc=el('div','op-scene');ctx.area.appendChild(sc);
  const [cx,cy,ch]=C.at,chef=el('div','op-chef',`<img src="${C.img}" alt="" draggable="false">`);
  Object.assign(chef.style,{left:cx+'px',top:cy+'px',height:ch+'px'});sc.appendChild(chef);
  const bub=el('div','op-bub',ctx.icons.spk);Object.assign(bub.style,{left:(C.bub?C.bub[0]:cx+ch*.2)+'px',top:(C.bub?C.bub[1]:cy-ch*.48)+'px'});sc.appendChild(bub);
  const tray=el('div','op-tray');sc.appendChild(tray);
  if(TX.start||AU.start){ctx.task(TX.start||'Oshpazga yordam ber!',AU.start);await ctx.wait(AU.start?3600:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id];
    if(lv.guests){chef.firstChild.src=lv.guests[i%lv.guests.length];chef.style.animation='none';void chef.offsetWidth;chef.style.animation='';chef.classList.remove('yay','no')}
    sc.dataset.t=id;
    const opts=ctx.shuffle([id,...ctx.shuffle(S.filter(k=>k!==id)).slice(0,2)]);
    const cards=opts.map((k,j)=>{const c=el('div','op-it');c.dataset.id=k;c.style.left=(1010+j*230)+'px';c.style.animationDelay=(.1+.1*j)+'s';
      c.appendChild(media(lv.pic?{...G.toys[k],img:G.toys[k][lv.pic]}:G.toys[k],170));sc.appendChild(c);return c});
    const text=lv.q?lv.q.replace('{n}',ctx.T(toy.name)).replace('{k}',ctx.T(toy.name).toLowerCase()):`Menga ${ctx.T(toy.name).toLowerCase()} kerak!`;ctx.task(text,toy.want);
    bub.classList.remove('pop');void bub.offsetWidth;bub.classList.add('pop');bub.onclick=()=>ctx.say(toy.want);
    await new Promise(res=>{let done=false,miss=0;
      const go=async c=>{if(done)return;const k=c.dataset.id;
        if(k!==id){ctx.wrong(c,true);chef.classList.remove('no');void chef.offsetWidth;chef.classList.add('no');
          ctx.say(G.toys[k].nomi||G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(toy.want)},450));
          if(++miss>=2)cards.find(q=>q.dataset.id===id).classList.add('hint');return}
        done=true;delete sc.dataset.t;cards.forEach(q=>q.classList.add('lock'));ctx.right(chef,true);
        const cb=freeze(ctx,c);c.classList.add('fly');ctx.sfx('whoosh');
        await arcTo(c,cb.x,cb.y,C.hand[0],C.hand[1],650,150);
        c.style.setProperty('--held',C.held||.8);c.classList.add('held');chef.classList.remove('yay');void chef.offsetWidth;chef.classList.add('yay');ctx.sparks(C.hand[0],C.hand[1]+130,22);
        const ek=lv.show&&el('div','op-ekran',`<img src="${toy.img}" alt="" draggable="false">`);if(ek){Object.assign(ek.style,{left:lv.show[0]+'px',top:lv.show[1]+'px'});sc.appendChild(ek)}
        await ctx.say(toy.nomi||toy.audio);if(C.thanks)await ctx.say(C.thanks);await ctx.wait(250);
        cards.forEach(q=>q.classList.add('bye'));await ctx.wait(380);cards.forEach(q=>q.remove());if(ek)ek.remove();res()};
      cards.forEach(c=>tapDrag(ctx,c,()=>[chef],()=>{go(c);return c.dataset.id===id},()=>go(c)))});
    if(i<R.length-1)ctx.tick()}
  ctx.task(TX.fin||'Barakalla! Oshpaz juda xursand!',AU.fin);chef.classList.add('joy');ctx.sfx('win');ctx.confetti(cx,cy+130,120,1.1);
  await ctx.wait(AU.fin?3000:1600);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}

/* ===== Sport (tayyorlov): bayram (3-bosqich); 2-bosqich — oshpaz (lv.q, lv.pic, lv.show, toys[id].nomi) ===== */
/* bayram — Sport bayrami: "Futbolni top!" — 3 ta rasmdan (o‘rganilganlar) to‘g‘risini bosadi, fon shu sport maydoniga almashadi
   va bola RAQIBGA QARSHI o‘ynaydi (toys[id].act). Tepada hisob (bola : raqib). Raqib ochko oladi, lekin yutmaydi (ko‘pi bilan win-1);
   har xatodan keyin o‘yin osonlashadi. O‘yindagi xato yulduzga ta’sir qilmaydi. Koordinatalar — #area. act.rv.av — raqib yuzi, lv.me — bolaniki.
   act.t: 'gol'   — to‘pni (img,w,from) barmoq bilan surib otadi yoki darvozani bosadi. goal:[x0,y0,x1,y1]; rv:{img,w,y,x:[a,b],save} — yurib turadigan
                    darvozabon. hoop:[x,y] — savat: rv:{img,w,at,jump} himoyachi sakraydi, u pastdaligida otish kerak. bat — tayoq, flat — yoysiz.
          'ralli' — to‘p raqibdan uchib keladi, raketka (bat) barmoq ortidan yuradi; yetib borsa to‘p qaytadi. me, to — ikki tomon zonasi, ace — bola ochko olganda to‘p tushadigan joylar, rv:{img,w,at,dx,dy}.
          'nur'   — raqib/qop (obj) ustida yongan nuqtani o‘chib qolmasdan bosadi. spots:[[x%,y%]], ms — vaqt, hit — uradigan narsa, men — bolaning sportchisi.
          'taxta' — otilgan taxtalarni havoda bosib sindiradi (end — singan rasm), ulgurmasa raqib tepib sindiradi.
          'tort'  — kurash: tez-tez bosib raqibni gilam chetiga suradi.    'suz' — raqib bilan suzish poygasi, tez-tez bosadi.
          'shax'  — ot yurishi bilan raqib donalarini oladi, oxirgisi — shoh. board:{x,y,c,r,s}. */
async function bayram(lv,ctx){
  const {el,G}=ctx,TX=lv.text||{},AU=lv.audio||{},R=fromPool(ctx,id=>!!G.toys[id].act,lv.n||5),S=(G._S||Object.keys(G.toys)).filter(id=>G.toys[id].act);ctx.addRounds(R.length-1);
  const sc=el('div','sp-scene');ctx.area.appendChild(sc);
  const pic=s=>`<img src="${s}" alt="" draggable="false">`,rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const put=(n,x,y,w)=>{Object.assign(n.style,{left:x+'px',top:y+'px',width:w+'px'});sc.appendChild(n);return n};
  const anim=(n,c)=>{n.classList.remove(c);void n.offsetWidth;n.classList.add(c)};
  const pow=(x,y,k=20)=>{ctx.sparks(x,y+130,k);const p=put(el('i','sp-pow'),x,y,190);setTimeout(()=>p.remove(),450)};
  /* hisob taxtasi: pt(true) — bolaga, pt(false) — raqibga ochko; true qaytsa — bola yutdi */
  let sb,me=0,rv=0,win=3;
  const board=a=>{me=rv=0;win=a.win||3;sb=el('div','sp-sb',`<i class="m" style="background-image:url(${lv.me})"></i><b>0</b><u>:</u><b>0</b><i class="r" style="background-image:url(${a.rv.av})"></i>`);sc.appendChild(sb)};
  const pt=my=>{const b=sb.querySelectorAll('b');
    if(my){b[0].textContent=++me;anim(b[0],'up');ctx.sfx('star',me);ctx.confetti(830,330,36,.8)}
    else{ctx.sfx('drop');if(rv<win-1){b[1].textContent=++rv;anim(b[1],'up')}}
    return me>=win};
  /* 👆 ko‘rsatma: birinchi bosishgacha (x0,y0) dan (x1,y1) ga yuradi */
  const hand=(x0,y0,x1=x0,y1=y0)=>{const h=put(el('div','sp-hand','👆'),x0,y0,110),tap=x0===x1&&y0===y1;
    h.animate(tap?[{scale:1},{scale:.78},{scale:1}]:[{left:x0+'px',top:y0+'px',opacity:0},{opacity:1,offset:.2},{left:x1+'px',top:y1+'px',opacity:1,offset:.8},{left:x1+'px',top:y1+'px',opacity:0}],{duration:tap?700:1500,iterations:Infinity});
    sc.addEventListener('pointerdown',()=>h.remove(),{once:true});return h};
  /* har kadr: fn(dt) — false qaytsa yoki sahna yo‘qolsa to‘xtaydi */
  const loop=fn=>{let l=0;const f=t=>{if(!sc.isConnected||fn(l?Math.min(.05,(t-l)/1000):0)===false)return;l=t;requestAnimationFrame(f)};requestAnimationFrame(f)};
  const on=(ev,fn)=>{sc.addEventListener(ev,fn);return()=>sc.removeEventListener(ev,fn)};
  /* nishon olish: to‘pni surib otish → {dx,dy}, yoki maydonni bosish → {x,y} */
  const aim=(it,f)=>new Promise(res=>{let s=null,ar=null;const off=[],clr=()=>{if(ar){ar.remove();ar=null}};
    const end=r=>{off.forEach(o=>o());clr();res(r)};
    off.push(on('pointerdown',e=>{if(s)return;s=toArea(ctx,e);s.ball=Math.hypot(s.x-f[0],s.y-f[1])<230;s.id=e.pointerId;try{sc.setPointerCapture(e.pointerId)}catch(_){}}));
    off.push(on('pointermove',e=>{if(!s||!s.ball||e.pointerId!==s.id)return;const p=toArea(ctx,e),dx=p.x-s.x,dy=p.y-s.y,d=Math.hypot(dx,dy);if(d<30)return;
      if(!ar)ar=put(el('i','sp-arr'),f[0],f[1],10);ar.style.width=cl(d*1.6,120,460)+'px';ar.style.rotate=Math.atan2(dy,dx)+'rad'}));
    off.push(on('pointerup',e=>{if(!s||e.pointerId!==s.id)return;const p=toArea(ctx,e),dx=p.x-s.x,dy=p.y-s.y,b=s.ball;s=null;clr();
      if(!b)end({x:p.x,y:p.y});else if(Math.hypot(dx,dy)>50&&dy<-20)end({dx,dy});else anim(it,'nudge')}));
    off.push(on('pointercancel',()=>{s=null;clr()}))});
  const PLAY={
    async gol(a){const k=a.rv,f=a.from,hp=a.hoop,g=a.goal;let ease=1,kx=0,h=0,busy=false,sp=1,ph=0,bat;
      const K=put(el('div','sp-keep',pic(k.img)),hp?k.at[0]:(k.x[0]+k.x[1])/2,hp?k.at[1]:k.y,k.w);
      if(a.bat)bat=put(el('img','sp-bat'),f[0]+a.bat.dx,f[1]+a.bat.dy,a.bat.w),bat.src=a.bat.img,bat.draggable=false;
      loop(dt=>{if(busy)return;ph+=dt*sp*ease;
        if(hp){h=Math.max(0,Math.sin(ph*2.6));K.style.top=k.at[1]-h*k.jump+'px';K.dataset.hi=h>.35?1:0}
        else{kx=(k.x[0]+k.x[1])/2+Math.sin(ph*1.7)*(k.x[1]-k.x[0])/2;K.style.left=kx+'px'}});
      for(let shot=0;;shot++){const it=put(el('div','sp-item sp-go',pic(a.img)),f[0],f[1],a.w);
        if(!shot)hp?hand(f[0],f[1],f[0]+170,f[1]-230):hand(f[0],f[1]+20,f[0]+170,f[1]-230);
        const r=await aim(it,f);it.classList.remove('sp-go');it.classList.add('lock');if(bat)anim(bat,'sw');ctx.sfx('hit');
        let x,y,out=false,saved;
        if(hp){/* savat: yo‘nalish taxminan to‘g‘ri bo‘lsa kiradi; himoyachi sakrab turgan bo‘lsa — to‘sadi */
          const q=r.x!=null?{dx:r.x-f[0],dy:r.y-f[1]}:r,w=Math.atan2(hp[1]-200-f[1],hp[0]-f[0]),d=Math.atan2(q.dy,q.dx)-w;
          saved=h>.35;out=!saved&&Math.abs(d)>.75;[x,y]=hp;if(out)x+=d>0?250:-250;
          if(saved){busy=true;K.style.top=k.at[1]-k.jump+'px';x=k.at[0];y=k.at[1]-k.jump-k.w*.6;await arcTo(it,f[0],f[1],x,y,380,60,200)}
          else await arcTo(it,f[0],f[1],x,out?y+60:y,850,a.lift||220,540)}
        else{if(r.x!=null){x=r.x;y=r.y}else{y=rnd(g[1]+60,g[3]-70);x=f[0]+r.dx/-r.dy*(f[1]-y)}
          out=x<g[0]-110||x>g[2]+110;if(!out){x=cl(x,g[0]+70,g[2]-70);y=cl(y,g[1]+60,g[3]-50)}else x=cl(x,-100,1900);
          it.classList.add('far');busy=true;saved=!out&&Math.abs(x-kx)<k.save*ease;
          /* darvozabon otiladi: yetsa ushlaydi, yetmasa yarim yo‘lda qoladi */
          const dir=Math.sign(x-kx)||1,go=saved?x:kx+dir*Math.min(150,Math.abs(x-kx)*.45);
          if(!out){K.style.transition='left .42s ease-out,rotate .42s';K.style.left=go+'px';K.style.rotate=(Math.abs(go-kx)>60?dir*(saved?24:38):0)+'deg'}
          if(saved)y=k.y-20;
          await arcTo(it,f[0],f[1],x,y,a.flat?430:560,a.flat?0:a.lift||60,a.flat?0:540)}
        let done=false;
        if(saved){ctx.sfx('chop');pow(x,y,10);anim(K,'yay');arcTo(it,x,y,x+rnd(-260,260),f[1]+40,600,60,-400).then(()=>it.classList.add('bye'));ease=Math.max(.5,ease*.8);pt(false)}
        else if(out){ctx.sfx('swish');it.classList.add('bye');ease=Math.max(.5,ease*.9)}
        else{ctx.sparks(x,y+130,26);it.classList.add('in');if(hp)arcTo(it,x,y,x,y+190,380,0,540).then(()=>it.classList.add('bye'));done=pt(true);sp+=.14}
        await ctx.wait(done?500:800);setTimeout(()=>it.remove(),400);
        if(done)return;
        K.style.rotate='';if(!hp){K.style.transition='left .35s,rotate .3s';K.style.left=kx+'px';await ctx.wait(350);K.style.transition=''}busy=false}},

    async ralli(a){const Z=a.me,Q=a.to,k=a.rv,B=a.bat;let tx=(Z[0]+Z[2])/2,ty=(Z[1]+Z[3])/2,x=tx,y=ty,D=a.ms||1650,reach=165,end=false;
      const bat=put(el('div','sp-racket',pic(B.img)),x,y,B.w),rq=put(el('div','sp-keep',pic(k.img)),k.at[0],k.at[1],k.w);rq.style.transition='left .6s ease-out,top .6s ease-out';
      const mv=e=>{const p=toArea(ctx,e);tx=cl(p.x,Z[0],Z[2]);ty=cl(p.y,Z[1],Z[3])},o1=on('pointermove',mv),o2=on('pointerdown',mv);
      loop(dt=>{if(end)return false;const q=1-Math.pow(.0000005,dt);x+=(tx-x)*q;y+=(ty-y)*q;bat.style.left=x+(B.dx||0)+'px';bat.style.top=y+(B.dy||0)+'px'});
      const ball=put(el('div','sp-item lock ball',pic(a.img)),k.at[0]+k.dx,k.at[1]+k.dy,a.w);
      let bx,by,hits,first=true,hd;
      const serve=async()=>{rq.style.left=k.at[0]+'px';rq.style.top=k.at[1]+'px';bx=k.at[0]+k.dx;by=k.at[1]+k.dy;Object.assign(ball.style,{left:bx+'px',top:by+'px',rotate:''});ball.classList.remove('bye');hits=0;await ctx.wait(first?1200:650)};
      await serve();
      for(;;){/* raqibdan bolaga */
        let px,py,n=0;do{px=rnd(Z[0],Z[2]);py=rnd(Z[1],Z[3])}while(Math.hypot(px-x,py-y)<210&&++n<30);
        const mk=put(el('i','sp-mark'),px,py,190),ms=first?D+900:D;mk.style.animationDuration=ms+'ms';
        if(first){hd=hand(x,y+60,px,py+60);first=false}
        anim(rq,'sw');ctx.sfx('pop');await arcTo(ball,bx,by,px,py,ms,a.lift||220,-360);mk.remove();hd.remove();bx=px;by=py;
        if(Math.hypot(x-px,y-py)>reach){/* ulgurmadi */
          await arcTo(ball,px,py,px-170,py+150,350,0,-200);ball.classList.add('bye');anim(rq,'yay');pt(false);D=Math.min(2600,D*1.15);reach=Math.min(330,reach+35);await ctx.wait(700);await serve();continue}
        anim(bat,'sw');ctx.sfx('hit');ctx.sparks(px,py+130,12);hits++;
        /* har ikkinchi zarbada raqib yetolmaydi: to‘p narigi burchakka tushadi */
        const ace=hits%2===0;let qx=rnd(Q[0],Q[2]),qy=rnd(Q[1],Q[3]);
        if(ace)[qx,qy]=ctx.pick(a.ace);else{rq.style.left=qx-k.dx+'px';rq.style.top=qy-k.dy+'px'}
        await arcTo(ball,px,py,qx,qy,ace?800:1000,a.lift||220,360);bx=qx;by=qy;
        if(!ace)continue;
        anim(rq,'no');pow(qx,qy,18);ball.classList.add('bye');D=Math.max(1150,D-110);
        if(pt(true)){end=true;o1();o2();await ctx.wait(400);return}
        await ctx.wait(800);await serve()}},

    async nur(a){const k=a.rv,o=put(el('div','sp-obj'+(a.osma?' osma':' fen'),pic(a.obj.img)),...a.obj.at);let ms=a.ms||2100,last=-1,hd;
      const rq=a.osma?put(el('div','sp-keep',pic(k.img)),...k.at):o,bag=a.osma&&put(el('div','sp-obj osma r',pic(a.obj.img)),...k.bag),men=a.men&&put(el('div','sp-keep men',pic(a.men.img)),...a.men.at);
      o.classList.add('sway');await ctx.wait(500);
      for(let i=0;;i++){let s;do s=Math.random()*a.spots.length|0;while(s===last);last=s;
        const t=i?ms:ms+2500,n=el('div','sp-spot sp-go');n.style.left=a.spots[s][0]+'%';n.style.top=a.spots[s][1]+'%';n.style.setProperty('--ms',t+'ms');o.appendChild(n);ctx.sfx('tick');
        if(!i){const b=areaBox(ctx,n);hd=hand(b.x+20,b.y+60)}
        const ok=await new Promise(res=>{n.addEventListener('pointerdown',()=>res(true));setTimeout(()=>res(false),t)}),b=areaBox(ctx,n);n.remove();hd.remove();
        if(ok){if(a.hit){const h=put(el('div','sp-item lock',pic(a.hit.img)),...a.hit.from,a.hit.w);arcTo(h,...a.hit.from,b.x-(a.hit.dx||0),b.y+(a.hit.dy||0),170,0).then(()=>setTimeout(()=>h.remove(),200));await ctx.wait(170)}
          if(men){men.style.setProperty('--hx',b.x-a.men.tip[0]-a.men.at[0]+'px');men.style.setProperty('--hy',cl(b.y-a.men.tip[1]-a.men.at[1],-90,90)+'px');anim(men,'lunge');await ctx.wait(170)}
          ctx.sfx('hit');pow(b.x,b.y);anim(o.firstChild,'shk');ms=Math.max(1300,ms-90);const w=pt(true);await ctx.wait(w?500:560);if(w)return}
        else{anim(rq===o?o.firstChild:rq,'atk');if(bag)setTimeout(()=>anim(bag,'shk'),200);ms=Math.min(3200,ms*1.2);setTimeout(()=>ctx.sfx('hit'),180);pt(false);await ctx.wait(850)}}},

    async taxta(a){const k=a.rv,rq=put(el('div','sp-keep',pic(k.img)),...k.at);new Image().src=a.end;let D=2700,first=true,hd;await ctx.wait(400);
      const brk=n=>{n.firstChild.src=a.end;ctx.sfx('chop');n.classList.add('brk');setTimeout(()=>n.remove(),650)};
      for(;;){const x0=rnd(260,960),x1=cl(x0+rnd(-220,220),220,1000),n=put(el('div','sp-item sp-go brd',pic(a.img)),x0,1050,a.w),top=rnd(220,360),r=rnd(-50,50);ctx.sfx('whoosh');
        const an=n.animate([{left:x0+'px',top:'1050px',rotate:'0deg',easing:'cubic-bezier(.2,.7,.4,1)'},{left:(x0+x1)/2+'px',top:top+'px',rotate:r+'deg',easing:'cubic-bezier(.6,0,.8,.3)'},{left:x1+'px',top:'1050px',rotate:r*2+'deg'}],{duration:first?D+1200:D,fill:'forwards'});
        if(first){hd=hand((x0+x1)/2,top+120);first=false}
        const ok=await new Promise(res=>{n.addEventListener('pointerdown',()=>res(true));an.finished.then(()=>res(false),()=>{})});hd.remove();
        if(ok){an.pause();n.classList.remove('sp-go');n.classList.add('lock');const b=areaBox(ctx,n);pow(b.x,b.y,24);brk(n);D=Math.max(1700,D-190);const w=pt(true);await ctx.wait(w?500:420);if(w)return}
        else{/* raqib tepib sindiradi */
          n.remove();const m=put(el('div','sp-item lock',pic(a.img)),k.at[0]-330,1000,a.w*.75),fx=k.at[0]-k.at[2]*.5-30,fy=k.at[1]-k.at[2]*.3;await arcTo(m,k.at[0]-330,1000,fx,fy,420,60,40);anim(rq,'kick');await ctx.wait(140);brk(m);
          D=Math.min(3400,D*1.15);pt(false);await ctx.wait(700)}}},

    async tort(a){const [x0,y0,w]=a.at,L=a.len||300;put(el('div','sp-mat'),x0,y0+w*.38,L*2+w*.75);const o=put(el('div','sp-obj sp-go',pic(a.img)),x0,y0,w);let d=0,v=62;hand(x0+40,y0+160);
      for(;;){let go=false;await new Promise(res=>{const off=on('pointerdown',()=>{go=true;d+=a.step||46;ctx.sfx('dig');anim(o,'push');ctx.sparks(x0+d-w*.3,y0+w*.38+130,5);if(d>=L){off();res()}});
          loop(dt=>{if(d>=L)return false;if(go)d=Math.max(-L*.6,d-(d<-L*.3?v*.4:v)*dt);o.style.left=x0+d+'px';o.style.rotate=d/L*7+'deg'})});
        o.classList.remove('sp-go');o.style.transition='left .35s,rotate .35s';o.style.left=x0+L+70+'px';o.style.rotate='28deg';ctx.sfx('chop');pow(x0+L+150,y0+90,26);
        if(pt(true)){await ctx.wait(500);return}
        await ctx.wait(900);o.style.left=x0+'px';o.style.rotate='0deg';await ctx.wait(400);o.style.transition='';d=0;v+=22;o.classList.add('sp-go')}},

    async suz(a){const L=a.x1-a.x0,k=a.rv;sb.querySelectorAll('b').forEach(b=>b.textContent='');sb.querySelector('u').textContent='🏁';put(el('div','sp-rope'),a.x1/2+20,k.y+(a.y-k.y)/2+12,a.x1+260);
      const r=put(el('div','sp-swim rq',pic(k.img)),a.x0,k.y,a.w*.88),o=put(el('div','sp-swim sp-go',pic(a.img)),a.x0,a.y,a.w);let x=0,v=0,rx=0,go=false,n=0;hand(a.x0+40,a.y+20);
      const drops=(X,Y)=>{for(let i=0;i<5;i++){const d=put(el('i','sp-drop'),X-a.w*.35+i*24,Y+20,26);d.style.setProperty('--dx',(i-3)*34+'px');setTimeout(()=>d.remove(),600)}};
      await new Promise(res=>{const off=on('pointerdown',()=>{go=true;v=Math.min(330,v+105);ctx.sfx('swish');drops(a.x0+x,a.y)});
        loop(dt=>{if(go){x+=v*dt;v*=Math.pow(.32,dt);
            /* raqib bolaga yaqin yuradi: oldinlab ketsa sekinlashadi, marradan oldin kutadi */
            rx=Math.min(L-110,rx+(rx>x+150?45:rx<x-170?190:125)*dt);if(++n%45===0)drops(a.x0+rx,k.y)}
          o.style.left=a.x0+x+'px';r.style.left=a.x0+rx+'px';if(x>=L){off();res();return false}})});
      o.classList.remove('sp-go');const b=sb.querySelectorAll('b');sb.querySelector('u').remove();b[0].textContent='🥇';b[1].textContent='🥈';anim(b[0],'up');
      ctx.sfx('star',3);ctx.sparks(a.x1,a.y+130,30);r.style.transition='left .9s';r.style.left=a.x1-30+'px';await ctx.wait(900)},

    async shax(a){const b=a.board,bd=el('div','sp-board'),at=(c,r)=>[b.x+(c+.5)*b.s,b.y+(r+.5)*b.s];
      for(let i=0;i<b.c*b.r;i++)bd.appendChild(el('i',(i%b.c+(i/b.c|0))%2?'q':''));
      Object.assign(bd.style,{left:b.x+'px',top:b.y+'px',gridTemplateColumns:`repeat(${b.c},${b.s}px)`,gridAutoRows:b.s+'px'});sc.appendChild(bd);
      const DONA=kg=>`<svg viewBox="0 0 100 130"><g fill="#3b3f52" stroke="#14161f" stroke-width="5" stroke-linejoin="round"><path d="M22 122h56l-6-20H28z"/><path d="M34 102c8-18 8-26 4-42h24c-4 16-4 24 4 42z"/><circle cx="50" cy="42" r="23"/>${kg?'<path d="M26 28l-6-24 17 10 13-14 13 14 17-10-6 24z" fill="#f5b81f"/>':''}</g><g fill="#fff"><circle cx="42" cy="40" r="6"/><circle cx="58" cy="40" r="6"/></g><g fill="#14161f"><circle cx="41" cy="42" r="3"/><circle cx="57" cy="42" r="3"/></g></svg>`;
      let c=0,r=b.r-1,seen=['0,'+r];const it=put(el('div','sp-item lock',pic(a.img)),...at(c,r),a.w);
      for(let i=0;;i++){const M=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].map(m=>[c+m[0],r+m[1]]).filter(m=>m[0]>=0&&m[1]>=0&&m[0]<b.c&&m[1]<b.r),nw=M.filter(m=>!seen.includes(m+'')),t=ctx.pick(nw.length?nw:M),king=me===win-1;
        const dots=M.map(m=>{const d=put(el('div','sp-cell'+(m===t?' sp-go':'')),...at(...m),b.s);d.m=m;return d}),p=put(el('div','sp-dona',DONA(king)),...at(...t),b.s*.62);ctx.sfx('pop');
        if(!i)hand(...at(c,r),...at(...t));
        await new Promise(res=>dots.forEach(d=>d.onclick=()=>{if(d.m===t)res();else{anim(d,'bad');ctx.sfx('drop');anim(p,'lol')}}));
        dots.forEach(d=>d.remove());const q=at(...t);await arcTo(it,...at(c,r),...q,520,90);[c,r]=t;seen.push(t+'');
        ctx.sfx('hit');pow(...q,king?30:16);arcTo(p,...q,q[0]+(q[0]<830?-1:1)*500,-200,700,40,700).then(()=>p.remove());
        const w=pt(true);await ctx.wait(w?600:450);if(w)return}}
  };
  if(TX.start||AU.start){ctx.task(TX.start,AU.start);await ctx.wait(AU.start?2900:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id],a=toy.act;
    const cards=ctx.shuffle([id,...ctx.shuffle(S.filter(k=>k!==id)).slice(0,2)]).map((k,j)=>{const c=put(el('div','sp-card',pic(G.toys[k].img)),380+j*450,400,400);
      c.dataset.id=k;c.style.animationDelay=.1*j+'s';return c});
    sc.dataset.t=id;ctx.task(`${toy.acc} top!`,toy.top);
    await new Promise(res=>{let done=false,miss=0;
      cards.forEach(c=>c.onclick=async()=>{if(done)return;const k=c.dataset.id;
        if(k!==id){ctx.wrong(c,true);ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(toy.top)},450));
          if(++miss>=2)cards.find(q=>q.dataset.id===id).classList.add('hint');return}
        done=true;delete sc.dataset.t;ctx.right(c,true);cards.forEach(q=>q.classList.add(q===c?'win':'bye'));await ctx.say(toy.audio);await ctx.wait(200);c.classList.add('bye');await ctx.wait(350);cards.forEach(q=>q.remove());res()})});
    ctx.bg(a.bg);ctx.sfx('whoosh');await ctx.wait(350);
    board(a);sc.dataset.kind=a.t;sc.dataset.act=id;ctx.task(a.text,a.audio);await PLAY[a.t](a);delete sc.dataset.act;
    put(el('div','sp-medal kubok','🏆'),830,430,330);ctx.confetti(830,430,110,1.1);ctx.sfx('win');ctx.praise(true);await ctx.wait(1900);
    sc.innerHTML='';if(i<R.length-1){ctx.bg(lv.bg);ctx.tick()}}
  ctx.bg(lv.bg);put(el('div','sp-medal','🏅'),830,400,400);ctx.task(TX.fin,AU.fin);ctx.sfx('win');ctx.confetti(830,530,140,1.2);
  await ctx.wait(AU.fin?3200:1800);sc.remove();
}

/* ===== Milliy taomlar (tayyorlov): pishir (3-bosqich); 2-bosqich — oshpaz (lv.guests) ===== */
/* pishir — Oshpaz bo‘lamiz: "Palovni top!" — 3 ta taomdan to‘g‘risini topadi, so‘ng uni O‘Z RETSEPTI bilan pishiradi (toys[id].ish — qadamlar).
   Har qadam qo‘l bilan qilinadi (surish, bosib turish, sudrash), lekin oddiy bosish ham yetadi. Qadamlar:
     ['togra',m]  — m ni taxtada pichoq bilan to‘g‘raydi (keyingi 'sol' da to‘g‘ralgan holda tushadi)   ['yoy'] — xamirni o‘qlov bilan yoyadi
     ['choz']     — lag‘mon xamirini 3 marta tortib cho‘zadi      ['tug',x] — 3 ta xamirga go‘sht solib tugadi (xom-x rasmi)
     ['ter',x]    — tugilganlarni idishga (qasqon, tandir, qozon) teradi     ['six'] — go‘sht, piyoz, pomidorni sixga teradi
     ['sol',m,..] — masalliqlarni idishga soladi (nomi aytiladi)   ['suv'] — ko‘zadan suv quyadi   ['tuz'] — tuz sepadi   ['qor'] — cho‘mich bilan aralashtiradi
     ['qop']      — qopqoqni yopadi, dam yeydi   ['yelpi'] — cho‘g‘ni yelpiydi   ['agdar'] — sixlarni ag‘daradi   ['suz'] — chuchvarani kosaga suzadi
   Oxirida "Palov tayyor!" (toy.tayyor). lv.say:{qadam:{text,audio}}, lv.mas:{id:{img,audio}}, lv.pots:{id:{img,at:[x,y,w],ogiz:[x,y]}}, lv.img — asboblar.
   Yakun (lv.fin): chiroyli dasturxon — pishirgan taomlari, non, mevalar, choynak; ortida mehmonlar. Bosilsa nomi aytiladi, choynak choy quyadi; ✔ bilan tugaydi. */
async function pishir(lv,ctx){
  const {el,G}=ctx,TX=lv.text||{},AU=lv.audio||{},IM=lv.img,R=fromPool(ctx,id=>!!G.toys[id].ish,lv.n||4),S=G._S||Object.keys(G.toys);ctx.addRounds(R.length-1);
  const sc=el('div','ps-scene');ctx.area.appendChild(sc);
  const put=(n,x,y,w)=>{Object.assign(n.style,{left:x+'px',top:y+'px'});if(w)n.style.width=w+'px';sc.appendChild(n);return n};
  const pic=(src,cls,x,y,w)=>put(el('div',cls,`<img src="${src}" alt="" draggable="false">`),x,y,w);
  const anim=(n,c)=>{n.classList.remove(c);void n.offsetWidth;n.classList.add(c)},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const tap=n=>new Promise(r=>n.addEventListener('pointerdown',r,{once:true}));
  /* idishga tashlash: bosish yoki sudrash */
  const tash=(n,to)=>new Promise(res=>{let d=false;const go=()=>{if(d)return false;d=true;res();return true};tapDrag(ctx,n,()=>[to],go,go)}).then(()=>{n.classList.remove('ps-go');n.classList.add('lock');return freeze(ctx,n)});
  const bug=(x,y,k)=>{for(let q=0;q<k;q++){const d=put(el('i','ps-bug'),x+(q%5-2)*52,y);d.style.animationDelay=q*.14+'s';setTimeout(()=>d.remove(),2000+q*140)}};
  const bye=async(...n)=>{n=n.flat();n.forEach(q=>q.classList.add('bye'));await ctx.wait(300);n.forEach(q=>q.remove())};
  /* 👆 ko‘rsatma: birinchi bosishgacha */
  const hand=(x0,y0,x1=x0,y1=y0)=>{const h=put(el('div','sp-hand','👆'),x0,y0,110),t=x0===x1&&y0===y1;
    h.animate(t?[{scale:1},{scale:.78},{scale:1}]:[{left:x0+'px',top:y0+'px'},{left:x1+'px',top:y1+'px'},{left:x0+'px',top:y0+'px'}],{duration:t?700:1500,iterations:Infinity});sc.addEventListener('pointerdown',()=>h.remove(),{once:true})};
  /* qo‘l ishi: surilgan yo‘l (px) + har bosish (tap) + bosib turish (hold/s) need ga yetguncha; fn(0..1, nuqta) */
  const work=({need,tap:tp,hold=0,fn})=>new Promise(res=>{let a=0,p=null,l=0;const ev={};
    const add=(v,q)=>{if(a>=need)return;a=Math.min(need,a+v);fn(a/need,q);if(a>=need){for(const k in ev)sc.removeEventListener(k,ev[k]);res()}};
    ev.pointerdown=e=>{p=toArea(ctx,e);add(tp,p)};ev.pointermove=e=>{if(!p||!e.buttons)return;const q=toArea(ctx,e),d=Math.hypot(q.x-p.x,q.y-p.y);p=q;add(Math.min(d,160),q)};ev.pointerup=ev.pointercancel=()=>p=null;
    for(const k in ev)sc.addEventListener(k,ev[k]);
    if(hold){const f=t=>{if(a>=need||!sc.isConnected)return;if(p&&l)add(hold*Math.min(50,t-l)/1000,p);l=t;requestAnimationFrame(f)};requestAnimationFrame(f)}});
  if(TX.start||AU.start){ctx.task(TX.start,AU.start);await ctx.wait(AU.start?2300:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],t=G.toys[id],P=lv.pots[t.pot],[ox,oy]=P.ogiz,cut={};
    const cards=ctx.shuffle([id,...ctx.shuffle(S.filter(k=>k!==id)).slice(0,2)]).map((k,j)=>{const c=pic(G.toys[k].img,'ps-card',380+j*450,410,390);c.dataset.id=k;c.style.animationDelay=.1*j+'s';return c});
    sc.dataset.t=id;ctx.task(`${t.acc} top!`,t.top);
    await new Promise(res=>{let done=false,miss=0;cards.forEach(c=>c.onclick=async()=>{if(done)return;const k=c.dataset.id;
      if(k!==id){ctx.wrong(c,true);ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(t.top)},450));if(++miss>=2)cards.find(q=>q.dataset.id===id).classList.add('hint');return}
      done=true;delete sc.dataset.t;ctx.right(c,true);cards.forEach(q=>q.classList.add(q===c?'win':'bye'));await ctx.say(t.audio);c.classList.add('bye');await ctx.wait(330);cards.forEach(q=>q.remove());res()})});
    /* burchakda: taom rasmi va qadamlar nuqtalari */
    const tag=put(el('div','ps-tag',`<img src="${t.img}" alt="" draggable="false"><p>${t.ish.map(()=>'<i></i>').join('')}</p>`),170,140),dots=tag.querySelectorAll('i');
    let pot=null,ich=null,six=null;const mini=[];
    const idish=()=>{if(pot)return;pot=pic(P.img,'ps-pot',...P.at);ctx.sfx('drop');if(t.pot==='qozon'){ich=put(el('div','ps-ich'),ox,oy);ich.style.background=t.rang}};
    const tush=(src,k,w=74)=>{const m=pic(src,'ps-mini',ox+(k-3)*49,oy-6+(k%2?8:-6),w);mini.push(m);return m};
    const stol=()=>pic(IM.doska,'ps-doska',830,540,1020);
    /* rasm N ta tik tilimga bo‘lingan; gap — tilimlar orasi (px) */
    const tilim=(src,N,gap=0)=>Array.from({length:N},(x,k)=>`<img src="${src}" alt="" draggable="false" style="clip-path:inset(0 ${100-(k+1)*100/N}% 0 ${k*100/N}%);transform:translateX(${(k-(N-1)/2)*gap}px)">`).join('');
    const ISH={
      async togra(m){const b=stol(),N=6,src=lv.mas[m].img,it=put(el('div','ps-cut ps-go',tilim(src,N)),830,510,m==='yoyiq'?430:330),
          p=pic(IM.pichoq,'ps-pichoq',1060,360,330);let c=0;if(m==='sabzi')it.style.rotate='48deg';hand(830,400,830,600);
        await work({need:1500,tap:300,fn:(k,q)=>{p.style.left=cl(q.x,480,1180)+110+'px';p.style.top=cl(q.y,300,700)-70+'px';const n=Math.floor(k*(N-1)+.001);
          if(n>c){c=n;ctx.sfx('chop');anim(p,'ur');ctx.sparks(830,640,6);[...it.children].forEach((s,j)=>s.style.transform=`translateX(${(Math.min(j,c)-c/2)*26}px)`)}}});
        it.classList.remove('ps-go');cut[m]=1;ctx.sfx('star',2);await ctx.wait(600);await bye(b,it,p)},
      async yoy(){const b=stol(),y=pic(IM.yoyiq,'ps-xamir',830,530,470),z=pic(lv.mas.xamir.img,'ps-xamir',830,520,280),o=pic(IM.oqlov,'ps-oqlov ps-go',830,520,620);let n=0;y.style.scale=.35;y.style.opacity=0;hand(650,600,1010,600);
        await work({need:2400,tap:420,fn:(k,q)=>{o.style.left=cl(q.x,620,1040)+'px';o.style.top=cl(q.y,400,650)+'px';y.style.opacity=Math.min(1,k*4);z.style.opacity=1-Math.min(1,k*4);y.style.scale=.45+.6*k;if(k*8>n){n++;ctx.sfx('dig')}}});
        ctx.sfx('star',2);await bye(o);await ctx.wait(350);await bye(b,y,z)},
      async choz(){const b=stol(),L=500,s=put(el('div','ps-choz','<svg width="1660" height="900"></svg>'),0,0),g=s.firstChild,k1=pic(lv.mas.xamir.img,'ps-uch',L,530,150),k2=pic(lv.mas.xamir.img,'ps-uch ps-go',L,530,170);let n=1,x=L+230;
        const draw=()=>{const w=Math.max(10,84/n),H=Math.min(200,n*24);let d='';for(let j=0;j<n;j++){const y=530+(n>1?(j/(n-1)-.5)*H:0),m=(L+x)/2,u=(1180-x)*.12*(j%2?1:-1);d+=`M${L} 530C${L+90} ${y+u} ${m-60} ${y-u} ${m} ${y}S${x-90} ${y+u} ${x} 530`}
          g.innerHTML=`<path d="${d}" fill="none" stroke="#8a5a2a" stroke-width="${w+7}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fbe7bb" stroke-width="${w}" stroke-linecap="round"/>`;k2.style.left=x+'px'};draw();hand(L+250,560,1180,560);
        for(const q of [3,6,10]){const x0=x;let f=0;await work({need:620,tap:210,fn:k=>{x=x0+(1180-x0)*k;draw();if(k*4>f){f++;ctx.sfx('pull')}}});ctx.sfx('whoosh');ctx.sparks(830,660,14);n=q;draw();await ctx.wait(350);if(q<10){x=L+300;draw()}}
        k2.classList.remove('ps-go');ctx.sfx('star',2);await ctx.wait(600);await bye(b,s,k1,k2)},
      async tug(x){const b=stol(),q=pic(lv.mas.gosht.img,'ps-mas lock',1390,330,170),C=[];
        await Promise.all([0,1,2].map(async k=>{const X=540+k*290,c=pic(IM.yoyiq,'ps-mas ps-go',X,540,230);C.push(c);c.style.animationDelay=.12*k+'s';if(!k)hand(X+10,590);
          await tap(c);c.classList.remove('ps-go');const f=pic(IM.qiyma,'ps-mas lock',1390,330,100);ctx.sfx('pop');await arcTo(f,1390,330,X,532,420,140);ctx.sfx('drop');c.classList.add('ps-go');
          await tap(c);c.classList.remove('ps-go');f.remove();c.firstChild.src=IM[x];anim(c,'tugdi');ctx.sfx('star',k);ctx.sparks(X,670,14)}));
        await ctx.wait(600);await bye(b,q,C)},
      async ter(x){idish();const tn=t.pot==='tandir';
        await Promise.all([0,1,2].map(async k=>{const c=pic(IM[x],'ps-mas ps-go',830+(k-1)*230,780,170);c.style.animationDelay=.12*k+'s';const b=await tash(c,pot);ctx.sfx('whoosh');
          const px=ox+(k-1)*(tn?78:115),py=oy+(tn?(k===1?-56:-30):t.pot==='qasqon'?-18:-6);await arcTo(c,b.x,b.y,px,py,520,130);c.remove();mini.push(pic(IM[x],'ps-mini ps-xom',px,py,tn?105:x==='manti'?125:95));ctx.sfx('drop');anim(pot,'hop');if(ich){ich.style.scale=1;ctx.sparks(px,py+130,10)}}));
        if(tn){/* olovda qizaradi */ctx.sfx('level');mini.forEach(m=>m.classList.add('qizar'));bug(ox,oy-60,8);await ctx.wait(1600)}else await ctx.wait(350)},
      async six(){const b=stol(),o=put(el('div','ps-sixcha','<i></i>'),830,400,900),C=[];let n=0;
        await Promise.all(ctx.shuffle(['gosht','gosht','gosht','piyoz','piyoz','pomidor']).map(async(m,k)=>{const X=455+k*150,c=pic(IM['b-'+m],'ps-mas ps-go',X,650,112);C.push(c);c.style.animationDelay=.07*k+'s';if(!k)hand(X+10,700);
          await tap(c);c.classList.remove('ps-go');c.classList.add('lock');const s=560+108*n++;ctx.sfx('pop');ctx.say(lv.mas[m].audio);await arcTo(c,X,650,1330,400,300,60);await arcTo(c,1330,400,s,400,260,0);ctx.sfx('hit');ctx.sparks(s,530,8)}));
        ctx.sfx('star',3);await ctx.wait(600);await bye(b,o,C);idish();six=pic(lv.six,'ps-six',ox,oy-20,520);await ctx.wait(400)},
      async yelpi(){const c=pic(IM.yelpigich,'ps-mangal ps-go',1230,330,200);let n=0;hand(1180,420,1330,420);
        await work({need:1800,tap:380,fn:(k,q)=>{c.style.rotate=cl((q.x-1230)/7,-34,34)+'deg';if(k*5>n){n++;ctx.sfx('swish');anim(c,'ish');anim(pot,'olov');ctx.sparks(ox+(n%3-1)*150,oy+100,10)}}});await bye(c)},
      async agdar(){for(let k=0;k<2;k++){six.classList.add('ps-go');if(!k)hand(ox+30,oy+40);await tap(six);six.classList.remove('ps-go');anim(six,'agdar');ctx.sfx('whoosh');await ctx.wait(250);six.style.filter=`brightness(${.86-.14*k}) saturate(1.35)`;ctx.sfx('saw');bug(ox,oy-60,6);await ctx.wait(650)}},
      async sol(...M){idish();const tr=put(el('div','ps-tray'),830,835),n=M.length;
        await Promise.all(M.map(async(m,j)=>{const ug=m==='ugra',src=ug?IM.ugra:lv.mas[m].img,c=pic(src,'ps-mas ps-go',830+(j-(n-1)/2)*240,770,ug?210:150);c.style.animationDelay=.12*j+'s';
          if(cut[m]){c.classList.add('ps-tilim');c.innerHTML=tilim(src,5,11)}
          const b=await tash(c,pot);ctx.say(lv.mas[ug?'xamir':m].audio);ctx.sfx('whoosh');
          await arcTo(c,b.x,b.y,ox,oy-30,600,150,200);c.remove();ctx.sfx('drop');ctx.sparks(ox,oy+130,16);anim(pot,'hop');
          /* to‘g‘ralgan masalliq bo‘lak-bo‘lak tushadi */
          if(cut[m])[0,2,4].forEach(q=>{const b=tush(src,(j*2+q)%7,70);b.style.rotate=q*35-70+'deg';b.firstChild.style.clipPath='inset(0 34%)'});else tush(src,(j*2+1)%7);
          ich.style.scale=.55+.15*mini.length>1?1:.55+.15*mini.length;await ctx.wait(350)}));await bye(tr)},
      async suv(){const k=pic(IM.kuza,'ps-kuza ps-go',ox+335,oy-85,200),s=put(el('i','ps-suv'),ox+190,oy-40);let n=0,tm;hand(ox+345,oy-40);
        const up=()=>{k.style.rotate='';s.style.opacity=0};
        await work({need:1700,tap:340,hold:900,fn:q=>{k.style.rotate='-52deg';s.style.opacity=1;clearTimeout(tm);tm=setTimeout(up,420);if(q*8>n){n++;ctx.sfx('dig');ctx.sparks(ox+190,oy+125,5)}ich.style.scale=`1 ${1+q*.25}`;mini.forEach((m,j)=>m.style.transform=`translateY(${-q*(5+j%3*3)}px)`)}});
        ctx.sfx('star',2);clearTimeout(tm);up();await bye(k,s)},
      async tuz(){const k=pic(IM.tuzdon,'ps-tuz ps-go',ox+40,oy-100,104);let n=0;hand(ox-40,oy-20,ox+140,oy-20);
        await work({need:1300,tap:270,fn:(q,p)=>{k.style.left=cl(p.x,ox-160,ox+160)+'px';if(q*10>n){n++;ctx.sfx('tick');anim(k,'sil');for(let j=0;j<4;j++){const d=put(el('i','ps-don'),parseFloat(k.style.left)-34+j*18,oy-45);d.style.animationDelay=j*.05+'s';setTimeout(()=>d.remove(),700)}}}});await bye(k)},
      async qor(){const c=pic(IM.chomich,'ps-chomich ps-go',ox+60,oy-85,150);let n=0;hand(ox-110,oy+10,ox+130,oy+10);
        await work({need:2600,tap:430,fn:k=>{const w=k*Math.PI*6;c.style.left=ox+60+Math.cos(w)*120+'px';c.style.top=oy-85+Math.sin(w)*16+'px';mini.forEach((m,j)=>{const u=w+j*Math.PI*2/mini.length;m.style.left=ox+Math.cos(u)*(90+j%3*28)+'px';m.style.top=oy-4+Math.sin(u)*13+'px'});if(k*6>n){n++;ctx.sfx('swish');bug(ox,oy-50,2)}}});
        ctx.sfx('star',2);await bye(c)},
      async qop(){const q=pic(IM.qopqoq,'ps-lid ps-go',1310,380,t.pot==='qozon'?440:410),b=await tash(q,pot);await arcTo(q,b.x,b.y,ox,oy-58,520,60);ctx.sfx('hit');anim(pot,'hop');
        /* dam yeydi: qopqoq sakrab, bug‘ chiqadi */q.classList.add('dam');for(let k=0;k<3;k++){bug(ox+(k-1)*90,oy-90,4);ctx.sfx('tick');await ctx.wait(520)}
        q.classList.remove('dam');await arcTo(q,ox,oy-58,ox+470,oy-120,450,90,24);await bye(q)},
      async suz(){pic(IM.kosa,'ps-kosa',1330,600,330);[-58,58].forEach(d=>mini.push(pic(IM.chuchvara,'ps-mini ps-xom',ox+d,oy+12,95)));hand(ox+20,oy+50);
        await Promise.all(mini.map(async(m,j)=>{m.style.animationDelay=-j*.3+'s';m.classList.add('ps-go','suzar');await tap(m);m.classList.remove('ps-go','suzar');const b=freeze(ctx,m);m.style.zIndex=22;ctx.sfx('pop');await arcTo(m,b.x,b.y,1330+(j-2)*44,540-(j%2)*18,520,150);ctx.sfx('drop');ctx.sparks(1330,660,8)}));
        ctx.sfx('star',3);await ctx.wait(400)}
    };
    sc.dataset.act=id;
    for(let s=0;s<t.ish.length;s++){const [q,...a]=t.ish[s],V=lv.say[q==='ter'?'ter-'+t.pot:q];sc.dataset.ish=q;dots[s].className='hozir';ctx.task(V.text,V.audio);await ISH[q](...a);dots[s].className='ok'}
    delete sc.dataset.act;bug(ox,oy-60,10);ctx.sfx('tick');await ctx.wait(900);
    put(el('div','ps-nur'),ox,oy,900);pic(t.img,'ps-dish',ox,oy,470);ctx.task(`${t.name} tayyor!`);ctx.sfx('win');ctx.confetti(ox,oy+60,90,1);await ctx.wait(350);await ctx.say(t.tayyor);await ctx.wait(1100);
    sc.innerHTML='';if(i<R.length-1)ctx.tick()}
  /* yakun: dasturxon */
  const F=lv.fin;ctx.bg(lv.finBg);await ctx.wait(400);
  const gs=F.guests.map((s,k)=>{const n=pic(s,'ps-mehmon',...F.gat[k]);n.style.animationDelay=.12*k+'s';return n}),all=[];
  const qoy=async(src,at,say,cls='')=>{const n=pic(src,'ps-fin '+cls,...at);n.style.zIndex=10+Math.round(at[1]/10);n.say=say;all.push(n);ctx.sfx('pop');await ctx.wait(170)};
  for(const f of F.bezak)await qoy(f.img,f.at,f.say,f.cls);
  for(let k=0;k<R.length;k++){const p=F.at[k];await qoy(G.toys[R[k]].img,p,G.toys[R[k]].audio,'taom');ctx.sparks(p[0],p[1]+130,16);bug(p[0],p[1]-90,3);await ctx.wait(200)}
  ctx.sfx('win');ctx.confetti(830,330,110,1.1);ctx.task(F.text,F.audio);sc.classList.add('fin');
  const btn=put(el('div','jz-done','✔'),830,860);btn.style.display='none';let cnt=0,busy=false;const show=()=>btn.style.display='';
  all.forEach(n=>n.onclick=async()=>{if(busy)return;busy=true;anim(n,'boing');ctx.sfx('pop');gs.forEach(g=>anim(g,'yay'));
    if(n.classList.contains('choynak')){const p=all.find(q=>q.classList.contains('piyola'));n.classList.add('quy');ctx.sfx('dig');ctx.sparks(parseFloat(p.style.left),parseFloat(p.style.top)+90,10);await ctx.say(n.say);await ctx.wait(500);n.classList.remove('quy')}
    else await ctx.say(n.say);busy=false;if(++cnt>=3)show()});
  await new Promise(res=>{btn.onclick=res;setTimeout(()=>{show();setTimeout(res,25000)},9000)});
  btn.remove();all.forEach(n=>n.onclick=null);sc.classList.remove('fin');ctx.task(TX.fin,AU.fin);ctx.sfx('win');ctx.confetti(830,430,140,1.2);gs.forEach(g=>anim(g,'yay'));
  await ctx.wait(AU.fin?4200:2000);sc.remove();
}

/* ===== Transport (tayyorlov): yersuv (2-bosqich), shoshil (3-bosqich) ===== */
/* yersuv — Yer, suv, osmon: katta manzara (osmon, temir yo‘l, yo‘l, dengiz). O‘ngdagi pufakda transport: nomi va "Bu qayerda yuradi?".
   Bola uni joyiga sudraydi yoki joyni bosadi — transport o‘sha yerda to‘xtamay yuradi. lv.zones:{env:{box:[y0,y1],say,lanes:[y,...],w,sec}} (#area),
   toys[id].env — joyi, lane:'rels' — lv.rels:{y,w,sec}, drive — harakat rasmi, flip — o‘ngga qaragan rasm, size — kattalik. toys[id].ask — nomi + savol ovozi. */
async function yersuv(lv,ctx){
  const {el,G}=ctx,TX=lv.text||{},AU=lv.audio||{},R=fromPool(ctx,id=>!!G.toys[id].env,lv.n||6),cnt={};ctx.addRounds(R.length-1);
  const sc=el('div','ys-scene');ctx.area.appendChild(sc);const Z={};
  for(const k in lv.zones){const z=lv.zones[k],d=el('div','ys-zone');d.dataset.env=k;Object.assign(d.style,{top:z.box[0]+'px',height:(z.box[1]-z.box[0])+'px'});sc.appendChild(d);Z[k]=d}
  if(TX.start||AU.start){ctx.task(TX.start,AU.start);await ctx.wait(AU.start?3500:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],t=G.toys[id];
    const it=el('div','ys-it',`<img src="${t.img}" alt="" draggable="false">`);it.dataset.id=id;sc.appendChild(it);sc.dataset.t=t.env;
    const ask=()=>ctx.say(t.ask);ctx.task(`${ctx.T(t.name)} — bu qayerda yuradi?`,t.ask);
    await new Promise(res=>{let done=false,miss=0;
      const go=k=>{if(done)return false;
        if(k!==t.env){ctx.wrong(it,true);ask();if(++miss>=2)Z[t.env].classList.add('hint');return false}
        done=true;delete sc.dataset.t;res();return true};
      for(const k in Z)Z[k].onclick=()=>go(k);
      tapDrag(ctx,it,()=>Object.values(Z),z=>go(z.dataset.env),ask)});
    const z=lv.zones[t.env],L=t.lane?lv[t.lane]:z,n=cnt[t.lane||t.env]=(cnt[t.lane||t.env]||0)+1,y=t.lane?L.y:z.lanes[(n-1)%z.lanes.length],b=freeze(ctx,it);
    Z[t.env].classList.remove('hint');it.classList.add('lock');ctx.right(it,true);ctx.sfx('whoosh');
    it.classList.add('ozi');it.style.width=(t.size||L.w)+'px';await arcTo(it,b.x,b.y,830,y,600,60);it.remove();
    /* har transport o‘z yo‘lagida: 830 dan davom etadi (ysGo: 2210 → -290) */
    const m=el('div','ys-go '+t.env,`<img src="${t.drive||t.img}" alt="" draggable="false">`),sec=L.sec+n*1.5;
    Object.assign(m.style,{top:y+'px',zIndex:5+n,width:(t.size||L.w)+'px',animationDuration:sec+'s',animationDelay:-sec*1380/2500+'s'});if(t.flip)m.classList.add('flip');sc.appendChild(m);
    ctx.sparks(830,y+130,24);await ctx.say(z.say);await ctx.wait(500);if(i<R.length-1)ctx.tick()}
  ctx.task(TX.fin,AU.fin);ctx.sfx('win');ctx.confetti(830,430,120,1.1);await ctx.wait(AU.fin?4200:2000);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}
/* shoshil — Yordamga shoshil: voqea ("Uy yonyapti! Kimni chaqiramiz?"), 3 ta transport (o‘rganilganlardan, job.no — bir xil ishni qila oladiganlar chiqmaydi).
   To‘g‘risi o‘ngdan keladi va to‘xtaydi; bola porlab turgan narsalarni bosadi (job.vic:[{img,at:[x,y,w]}]) — ish bajariladi:
   t='suv' — suv sepib o‘chiradi; 'ol' — mashinaga chiqadi va ketadi; 'ushla' — qoidabuzar to‘xtaydi; 'hayda' — traktorni bosadi, yer haydaladi.
   job.stop:[x,y,w] — to‘xtash joyi, job.from — kelish joyi (yo‘q bo‘lsa o‘ngdan), job.bg, job.text, job.audio. */
async function shoshil(lv,ctx){
  const {el,G}=ctx,TX=lv.text||{},AU=lv.audio||{},R=fromPool(ctx,id=>!!G.toys[id].job,lv.n||5),S=G._S||Object.keys(G.toys);ctx.addRounds(R.length-1);
  const sc=el('div','yr-scene');ctx.area.appendChild(sc);
  const pic=(src,cls,x,y,w)=>{const n=el('div',cls,`<img src="${src}" alt="" draggable="false">`);Object.assign(n.style,{left:x+'px',top:y+'px',width:w+'px'});sc.appendChild(n);return n};
  const tap=n=>new Promise(r=>n.addEventListener('pointerdown',r,{once:true}));
  const move=(n,x,y,ms)=>{const a=n.animate([{left:n.style.left,top:n.style.top},{left:x+'px',top:y+'px'}],{duration:ms,easing:'ease-in-out',fill:'forwards'});
    return a.finished.then(()=>{n.style.left=x+'px';n.style.top=y+'px';a.cancel()}).catch(()=>{})};
  if(TX.start||AU.start){ctx.task(TX.start,AU.start);await ctx.wait(AU.start?2700:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],t=G.toys[id],J=t.job;ctx.bg(J.bg);ctx.sfx('whoosh');
    const vic=(J.vic||[]).map((v,k)=>{const n=pic(v.img,'yr-vic '+(J.t==='suv'?'olov':J.t==='ushla'?'shosh':''),...v.at);n.style.animationDelay=.15*k+'s';return n});
    const ask=()=>ctx.say(J.audio);await ctx.wait(400);sc.dataset.t=id;ctx.task(J.text,J.audio);
    const cards=ctx.shuffle([id,...ctx.shuffle(S.filter(k=>k!==id&&!(J.no||[]).includes(k))).slice(0,2)]).map((k,j)=>{const c=pic(G.toys[k].img,'yr-card',540+j*290,770,250);c.dataset.id=k;c.style.animationDelay=.1*j+'s';return c});
    await new Promise(res=>{let done=false,miss=0;cards.forEach(c=>c.onclick=async()=>{if(done)return;const k=c.dataset.id;
      if(k!==id){ctx.wrong(c,true);ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ask()},450));if(++miss>=2)cards.find(q=>q.dataset.id===id).classList.add('hint');return}
      done=true;delete sc.dataset.t;ctx.right(c,true);cards.forEach(q=>q.classList.add(q===c?'win':'bye'));await ctx.say(t.audio);c.classList.add('bye');setTimeout(()=>cards.forEach(q=>q.remove()),350);res()})});
    const [sx,sy,sw]=J.stop,[fx,fy]=J.from||[2250,sy],car=pic(t.drive||t.img,'yr-car '+(t.env||''),fx,fy,sw);
    ctx.sfx('whoosh');await move(car,sx,sy,1500);car.classList.add('tur');sc.dataset.act=id;
    if(J.t==='hayda'){const N=3,fr=el('div','yr-yer');Object.assign(fr.style,{top:(sy+sw*.24)+'px',right:(1920-sx-sw*.3)+'px',width:'0px'});sc.appendChild(fr);const st=(sx-330)/N;
      for(let k=1;k<=N;k++){car.classList.add('yr-go');await tap(car);car.classList.remove('yr-go');ctx.sfx('dig');fr.style.width=st*k+'px';await move(car,sx-st*k,sy,900)}
      for(let k=0;k<6;k++){pic(lv.nihol,'yr-nihol',sx+sw*.2-k*(st*N-60)/6-40,sy+sw*.3,74);ctx.sfx('pop');await ctx.wait(130)}}
    else{vic.forEach(v=>v.classList.add('yr-go'));
      await Promise.all(vic.map(async(v,k)=>{await tap(v);v.classList.remove('yr-go');const [x,y]=J.vic[k].at;
        if(J.t==='suv'){ctx.sfx('swish');for(let q=0;q<12;q++)setTimeout(()=>{const d=el('i','yr-tom');sc.appendChild(d);arcTo(d,sx-sw*.3,sy-sw*.3,x+(q%3-1)*22,y,480,120).then(()=>d.remove())},q*55);
          await ctx.wait(700);v.classList.add('uch');ctx.sfx('pop');await ctx.wait(500)}
        else if(J.t==='ushla'){v.classList.remove('shosh');ctx.sfx('hit');ctx.sparks(x,y+130,26);await ctx.wait(700)}
        else{ctx.sfx('pop');v.classList.add('mit');await arcTo(v,x,y,sx,sy,650,130);v.remove();car.classList.remove('hop');void car.offsetWidth;car.classList.add('hop')}}))}
    delete sc.dataset.act;ctx.sfx('win');ctx.confetti(830,400,70,1);if(lv.thanks)await ctx.say(lv.thanks);
    car.classList.remove('tur');if(J.t==='ol')await move(car,J.out?J.out[0]:-450,J.out?J.out[1]:sy,1300);else await ctx.wait(700);
    sc.innerHTML='';if(i<R.length-1)ctx.tick()}
  ctx.bg(lv.bg);ctx.task(TX.fin,AU.fin);ctx.sfx('win');ctx.confetti(830,430,140,1.2);
  R.forEach((id,k)=>{const t=G.toys[id],n=pic(t.drive||t.img,'yr-par',350+k*260,k%2?560:330,270);n.style.animationDelay=.12*k+'s'});
  await ctx.wait(AU.fin?3600:2000);sc.remove();
}

/* ===== Uy jihozlari (tayyorlov): fonarik (2-bosqich), jihozla (3-bosqich) ===== */
/* jihoz rasmi xonadagi o‘z joyida: toy.at=[x,y,w] — #area koordinatasi (markaz) va eni; toy.z — qatlam (gilam, parda pastda) */
function jzItem(ctx,par,id){const t=ctx.G.toys[id],[x,y,w]=t.at,n=ctx.el('div','jz-it jz-'+id);n.dataset.id=id;
  Object.assign(n.style,{left:x+'px',top:y+'px',width:w+'px',zIndex:t.z||Math.round(y/10)+10});
  n.innerHTML=`<img src="${t.img}" alt="" draggable="false">`;par.appendChild(n);return n}
/* hodisa (pointer) → #area koordinatasi */
function toArea(ctx,e){const p=ctx.toStage(e),A=ctx.center(ctx.area);return {x:p.x-(A.x-ctx.area.offsetWidth/2),y:p.y-(A.y-ctx.area.offsetHeight/2)}}

/* fonarik — Fonarik bilan top (Uy, 2-bosqich): xona qorong‘i, o‘rganilgan jihozlar o‘z joyida turibdi.
   "Divanni top!" — bola fonarik nurini (yorug‘ doira) sichqoncha/barmoq bilan yurgizib xonani yoritadi va jihozni bosadi.
   To‘g‘ri — xona bir lahza yorishadi, jihoz sakraydi, nomi aytiladi. Xato — bosilgan jihoz nomi aytiladi, buyruq qaytariladi;
   2 xatodan keyin nur o‘zi to‘g‘ri jihozga siljiydi. Oxirida devorda 💡 tugma chiqadi — bola bosadi, chiroq yonadi.
   toys[id].acc ("Divanni"), toys[id].top — "Divanni top!" ovozi. lv.n (5), lv.text/audio:{start,fin}. */
async function fonarik(lv,ctx){
  const {el,G}=ctx,TX=lv.text||{},AU=lv.audio||{};
  const ids=Object.keys(G.toys).filter(id=>G.toys[id].at&&inS(G,id));
  const ask=ctx.shuffle(ids).slice(0,lv.n||5);ctx.addRounds(ask.length-1);
  const sc=el('div','fn-scene');ctx.area.appendChild(sc);
  const N={};ids.forEach(id=>N[id]=jzItem(ctx,sc,id));
  sc.appendChild(el('div','fn-dark'));sc.appendChild(el('div','fn-ring'));
  let L={x:830,y:470},gl=0;const setL=(x,y)=>{L={x,y};sc.style.setProperty('--x',x+'px');sc.style.setProperty('--y',y+'px')};setL(L.x,L.y);
  const glide=(x,y,ms=700)=>{const a={...L},t0=performance.now(),me=++gl;return new Promise(r=>{const f=t=>{if(me!==gl)return r();const p=Math.min(1,(t-t0)/ms),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    setL(a.x+(x-a.x)*e,a.y+(y-a.y)*e);if(p<1)requestAnimationFrame(f);else r()};requestAnimationFrame(f)})};
  const mv=e=>{gl++;const p=toArea(ctx,e);setL(p.x,p.y)};sc.addEventListener('pointermove',mv);sc.addEventListener('pointerdown',mv);
  if(TX.start||AU.start){ctx.task(TX.start||'Fonarik bilan jihozlarni top!',AU.start);await ctx.wait(AU.start?3000:1200)}
  for(let i=0;i<ask.length;i++){const id=ask[i],toy=G.toys[id];
    sc.dataset.t=id;ctx.task(`${toy.acc||ctx.T(toy.name)} top!`,toy.top);let miss=0;
    await new Promise(res=>{let done=false;
      ids.forEach(k=>N[k].onclick=async()=>{if(done)return;const n=N[k];
        if(k!==id){ctx.wrong(n,true);n.classList.remove('nope');void n.offsetWidth;n.classList.add('nope');
          ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(toy.top)},450));
          if(++miss>=2){const [x,y]=toy.at;glide(x,y,900)}return}
        done=true;delete sc.dataset.t;ids.forEach(q=>N[q].onclick=null);ctx.right(n);sc.classList.add('lit');n.classList.add('found');
        await ctx.wait(450);await ctx.say(toy.audio);await ctx.wait(600);sc.classList.remove('lit');n.classList.remove('found');res()})});
    if(i<ask.length-1)ctx.tick()}
  /* oxiri: chiroqni yoqamiz */
  ctx.task(TX.fin||'Barakalla! Endi chiroqni yoqamiz!',AU.fin);
  const sw=el('button','fn-sw','💡');sc.appendChild(sw);glide(1190,330,900);
  await new Promise(r=>sw.onclick=()=>{sw.onclick=null;r()});
  ctx.sfx('level');sc.classList.add('day');sw.classList.add('on');ctx.confetti(830,470,120,1.1);
  ids.forEach((k,j)=>setTimeout(()=>N[k].classList.add('joy'),j*90));
  await ctx.wait(2200);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}

/* jihozla — Xonani jihozla (Uy, 3-bosqich): bo‘sh xona. "Divanni qo‘y!" — xonada jihoz joyi yonib turadi (punktir),
   pastda 3 ta rasm (javob + o‘rganilgan boshqa 2 ta). Bola to‘g‘risini joyiga sudraydi yoki bosadi — jihoz uchib borib joyiga tushadi.
   Xato — bosilgan rasm nomi aytiladi, buyruq qaytariladi; 2 xatodan keyin to‘g‘ri rasm silkinadi.
   Oxirida xona jonlanadi: televizor yonadi, soat chiqillaydi, parda tebranadi, kir mashinasi aylanadi, plita yonadi,
   konditsioner shamol chiqaradi, changyutgich yuradi, divanda mushuk paydo bo‘ladi.
   toys[id].qoy — "Divanni qo‘y!" ovozi, toys[id].v — fe’l (qo‘y/os/yoz/o‘rnat). lv.n (6), lv.text/audio:{start,fin}. */
async function jihozla(lv,ctx){
  const {el,G,media}=ctx,TX=lv.text||{},AU=lv.audio||{};
  const R=fromPool(ctx,id=>!!G.toys[id].at,lv.n||6),S=R.slice();ctx.addRounds(R.length-1);
  const sc=el('div','jz-scene');ctx.area.appendChild(sc);const placed=[],IT={};
  const fNode=(f,j,cls)=>{const n=el('div','jz-it '+cls);const [fx,fy,fw]=f.at;if(f.say)n.dataset.say=f.say;if(f.id)n.dataset.id=f.id;
    Object.assign(n.style,{left:fx+'px',top:fy+'px',width:fw+'px',zIndex:f.z||Math.round(fy/10)+11,animationDelay:(.12*j)+'s'});n.innerHTML=`<img src="${f.img}" alt="" draggable="false">`;sc.appendChild(n);return n};
  const DECO=(lv.decor||[]).map((f,j)=>fNode(f,j,'jz-deco')),FEAST=[];
  const AR={};await Promise.all(R.map(id=>new Promise(r=>{const im=new Image();im.onload=()=>{AR[id]=im.naturalHeight/im.naturalWidth;r()};im.onerror=()=>{AR[id]=1;r()};im.src=G.toys[id].img})));
  if(TX.start||AU.start){ctx.task(TX.start||'Xonani jihozlaymiz!',AU.start);await ctx.wait(AU.start?3100:1200)}
  for(let i=0;i<R.length;i++){const id=R[i],toy=G.toys[id],[x,y,w]=toy.at,h=Math.round(w*AR[id]);
    const spot=el('div','jz-spot');Object.assign(spot.style,{left:x+'px',top:y+'px',width:(w+36)+'px',height:(h+36)+'px'});sc.appendChild(spot);
    const un=S.filter(k=>k!==id&&!placed.includes(k)),pl=S.filter(k=>k!==id&&placed.includes(k));
    const opts=ctx.shuffle([id,...ctx.shuffle(un).concat(ctx.shuffle(pl)).slice(0,2)]);
    const cards=opts.map((k,j)=>{const c=el('div','jz-card');c.dataset.id=k;if(lv.cardsAt){c.style.left=lv.cardsAt[j][0]+'px';c.style.top=lv.cardsAt[j][1]+'px'}else c.style.left=(830+(j-(opts.length-1)/2)*240)+'px';c.style.animationDelay=(.1+.1*j)+'s';
      c.appendChild(media(G.toys[k],150));sc.appendChild(c);return c});
    sc.dataset.t=id;ctx.task(`${toy.acc||ctx.T(toy.name)} ${toy.v||'qo‘y'}!`,toy.qoy);
    await new Promise(res=>{let done=false,miss=0;
      const go=async c=>{if(done)return;const k=c.dataset.id;
        if(k!==id){ctx.wrong(c,true);ctx.say(G.toys[k].audio).then(()=>setTimeout(()=>{if(!done)ctx.say(toy.qoy)},450));
          if(++miss>=2)cards.find(q=>q.dataset.id===id).classList.add('hint');return}
        done=true;delete sc.dataset.t;cards.forEach(q=>q.classList.add('lock'));ctx.right(spot,true);
        const cb=freeze(ctx,c);c.style.visibility='hidden';spot.remove();
        const it=jzItem(ctx,sc,id);IT[id]=it;ctx.sfx('whoosh');
        await it.animate([{left:cb.x+'px',top:cb.y+'px',transform:`scale(${(150/w).toFixed(3)})`},
          {left:x+'px',top:(y-70)+'px',transform:'scale(1.06)',offset:.7},{left:x+'px',top:y+'px',transform:'scale(1)'}],{duration:720,easing:'ease-in-out'}).finished.catch(()=>{});
        ctx.sfx('drop');it.classList.add('land');ctx.sparks(x,y+130,26);placed.push(id);
        if(lv.fillNow){if(toy.fx)it.insertAdjacentHTML('beforeend',toy.fx);
          (lv.feast||[]).filter(f=>f.on===id).forEach(f=>{setTimeout(()=>{FEAST.push(fNode(f,0,'jz-feast'));ctx.sfx('pop');ctx.sparks(f.at[0],f.at[1]+130,18)},380)})}
        await ctx.say(toy.audio);await ctx.wait(350);cards.forEach(q=>q.remove());res()};
      cards.forEach(c=>tapDrag(ctx,c,()=>[spot],()=>{go(c);return c.dataset.id===id},()=>go(c)))});
    if(i<R.length-1)ctx.tick()}
  /* xona jonlanadi */
  const add=(id,html)=>IT[id]&&IT[id].insertAdjacentHTML('beforeend',html);
  add('televizor','<i class="jz-tv"><b>🐻</b></i>');add('kir','<i class="jz-drum"></i>');
  add('gaz','<i class="jz-fire" style="left:30%">🔥</i><i class="jz-fire" style="left:70%;animation-delay:-.15s">🔥</i>');
  add('sovutgich','<i class="jz-air"></i><i class="jz-air" style="animation-delay:-.45s"></i><i class="jz-air" style="animation-delay:-.9s"></i>');
  add('muzlatgich','<i class="jz-snow" style="left:20%;top:10%">❄️</i><i class="jz-snow" style="left:65%;top:45%;animation-delay:-.8s">❄️</i>');
  add('divan','<i class="jz-cat">🐈</i>');add('kreslo','<i class="jz-cat" style="left:34%;top:-22%;font-size:64px">🧸</i>');
  if(!lv.fillNow)R.forEach(id=>{if(G.toys[id].fx)add(id,G.toys[id].fx)});
  /* lv.feast — oxirida chiqadigan bezaklar (taomlar): {img,at:[x,y,w],on?:id,z?} — on bo‘lsa faqat o‘sha jihoz qo‘yilgan bo‘lsa */
  (lv.feast||[]).filter(f=>(!f.on||(!lv.fillNow&&placed.includes(f.on)))&&(!f.off||!placed.includes(f.off))).forEach((f,j)=>FEAST.push(fNode(f,j,'jz-feast')));
  sc.classList.add('alive');Object.values(IT).forEach(n=>n.classList.remove('land'));
  /* lv.finale — dasturxon tayyor: bola idish/taomlarni bosadi (nomi aytiladi), choynak — piyolaga choy quyadi; ✔ bilan tugaydi */
  if(lv.finale){const F=lv.finale;await ctx.wait(900);sc.classList.add('fin');ctx.task(F.text||'Taomlarni bosib ko‘r!',F.audio);
    const taps=[...Object.values(IT).map(n=>{n.dataset.say=G.toys[n.dataset.id].audio;return n}),...FEAST,...DECO].filter(n=>n.dataset.say);
    let cnt=0,busy=false;const btn=el('div','jz-done','✔');
    const show=()=>{if(!btn.isConnected)sc.appendChild(btn)};setTimeout(show,F.btnAfter||7000);
    const pour=async()=>{const ch=IT.choynak,cup=IT.piyola;if(!ch||!cup||cup.classList.contains('refill'))return false;
      const [cx,cy,cw]=G.toys.choynak.at,[px,py]=G.toys.piyola.at,sx=cx-cw*.46,sy=cy-cw*.12;
      ch.classList.add('pour');ctx.sfx('swish');const st=el('i','jz-stream');const L=Math.hypot(px-sx,py-sy),A=Math.atan2(py-sy,px-sx)*180/Math.PI-90;
      Object.assign(st.style,{left:sx+'px',top:sy+'px',height:L+'px',rotate:A+'deg'});sc.appendChild(st);
      await ctx.wait(1300);cup.classList.add('refill');if(!cup.querySelector('.jz-tea'))cup.insertAdjacentHTML('beforeend','<i class="jz-tea"></i><i class="jz-steam"></i>');
      st.remove();ch.classList.remove('pour');if(F.choy)await ctx.say(F.choy);return true};
    taps.forEach(n=>{n.classList.add('jz-tap');n.onclick=async()=>{if(busy)return;busy=true;n.classList.remove('boing');void n.offsetWidth;n.classList.add('boing');
      ctx.sfx('pop');const b=areaBox(ctx,n);ctx.sparks(b.x,b.y+130,16);
      if(!(n.dataset.id==='choynak'&&await pour()))await ctx.say(n.dataset.say);busy=false;if(++cnt>=(F.taps||3))show()}});
    await new Promise(res=>{btn.onclick=()=>{ctx.sfx('ok');res()};setTimeout(()=>{show();setTimeout(res,F.idle||25000)},F.btnAfter||7000)});
    taps.forEach(n=>{n.onclick=null;n.classList.remove('jz-tap')});btn.remove();sc.classList.remove('fin')}
  ctx.task(TX.fin||'Barakalla! Xona juda chiroyli bo‘ldi!',AU.fin);ctx.sfx('win');ctx.confetti(830,420,140,1.2);
  await ctx.wait(AU.fin?3600:2000);sc.classList.add('bye');await ctx.wait(400);sc.remove();
}

/* </M8> */


const MODES={shar:(lv,ctx)=>fly(lv,ctx,false),tush:(lv,ctx)=>fly(lv,ctx,true),soya,savat,juft,tartib,gap,hikoya,yn,buyruq,yol,berkin,surat,korsat,yuz,ajrat,manzara,bog,daraxt,ter,fasl4,mos,sharbat,ikki,poliz,boya,boqish,yoqoldi,vaziyat,uy,fonarik,jihozla,oshpaz,uxla,orkestr,bayram,yersuv,shoshil,pishir};

Game.mechanic({
  name:'bosqichli',
  mascot:'right',
  css:`
  .bq-intro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:20}
  .bq-intro.bye{animation:bqOut .33s forwards}
  @keyframes bqOut{to{opacity:0;scale:.6}}
  .bq-card{width:900px;padding:46px 40px 56px;border-radius:64px;text-align:center;background:linear-gradient(var(--kA),var(--kB));border:12px solid #fff;
    box-shadow:0 18px 0 var(--kD),0 40px 70px rgba(0,0,0,.35);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-steps{display:flex;align-items:center;justify-content:center;margin:10px 0 30px}
  .bq-steps i{position:relative;font-style:normal;width:150px;height:150px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:84px;
    background:rgba(255,255,255,.22);border:7px solid rgba(255,255,255,.55);filter:grayscale(.6);opacity:.75}
  .bq-steps i.cur{background:#fff;opacity:1;filter:none;scale:1.22;border-color:#ffd43b;box-shadow:0 0 0 10px rgba(255,212,59,.45)}
  .bq-steps i.done{opacity:1;filter:none;background:#fff}
  .bq-steps i.done:after{content:'✓';position:absolute;right:-8px;top:-8px;width:56px;height:56px;border-radius:50%;background:#22b573;border:5px solid #fff;color:#fff;font:700 34px/46px var(--font)}
  .bq-steps u{width:70px;height:12px;border-radius:6px;background:rgba(255,255,255,.55);margin:0 14px}
  .bq-num{font:700 46px var(--font);color:#fff;opacity:.92}
  .bq-ttl{font:700 120px/1.1 var(--font);color:#fff;-webkit-text-stroke:14px var(--kD);paint-order:stroke fill;margin-bottom:24px}
  .bq-go{width:190px;height:190px;border-radius:50%;border:10px solid #fff;background:linear-gradient(#5fe0a2,#22b573);box-shadow:0 12px 0 #157a4c,0 20px 30px rgba(0,0,0,.25);
    cursor:pointer;display:inline-flex;align-items:center;justify-content:center;animation:bump 1.2s ease-in-out infinite}
  .bq-go svg{width:100px;height:100px;fill:#fff;margin-left:12px}
  .bq-go:active{scale:.9}

  .bq-shelf{position:absolute;border-radius:36px;background:linear-gradient(#c98a4f,#9a5b26);box-shadow:inset 0 6px 0 rgba(255,255,255,.25),0 12px 0 #5f3413,0 22px 30px rgba(0,0,0,.3)}
  .bq-slot{position:absolute;border-radius:30px;background:rgba(255,255,255,.28);border:5px dashed rgba(255,255,255,.7);display:flex;align-items:center;justify-content:center}
  .bq-slot b{font:700 80px var(--font);color:rgba(255,255,255,.75)}
  .bq-slot.full{background:#fff;border:5px solid #fff;box-shadow:0 8px 0 #e3d2bd;cursor:pointer;padding:12px;animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-slot.jig{animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  @keyframes bqPop{0%{scale:.5}60%{scale:1.15}100%{scale:1}}
  .bq-box{position:absolute;left:770px;top:150px;width:380px;height:400px;cursor:pointer;animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-box .in{position:absolute;inset:0;animation:bxW 1.6s ease-in-out infinite;transform-origin:50% 100%}
  @keyframes bxW{0%,70%,100%{rotate:0deg}78%{rotate:-5deg}86%{rotate:5deg}94%{rotate:-3deg}}
  .bq-box .body{position:absolute;left:24px;right:24px;top:150px;bottom:0;border-radius:30px;background:linear-gradient(var(--b1),var(--b2));border:8px solid #fff;box-shadow:0 14px 0 var(--b3),0 26px 40px rgba(0,0,0,.3)}
  .bq-box .lid{position:absolute;left:0;right:0;top:90px;height:90px;border-radius:26px;background:linear-gradient(var(--b1),var(--b2));border:8px solid #fff;box-shadow:0 10px 0 var(--b3);z-index:2;transition:translate .5s cubic-bezier(.3,1.4,.5,1),rotate .5s,opacity .5s}
  .bq-box .rib{position:absolute;left:50%;width:64px;margin-left:-32px;top:90px;bottom:0;background:linear-gradient(90deg,#ffd43b,#ffe98a,#ffd43b);z-index:3;border-left:5px solid #fff;border-right:5px solid #fff;transition:opacity .3s}
  .bq-box .bow{position:absolute;left:50%;top:20px;width:200px;height:90px;margin-left:-100px;z-index:4;transition:translate .5s cubic-bezier(.3,1.4,.5,1),opacity .5s;
    background:radial-gradient(circle at 50% 70%,#ffb703 0 22px,transparent 23px),radial-gradient(ellipse 60px 40px at 28% 55%,#ffd43b 0 98%,transparent),radial-gradient(ellipse 60px 40px at 72% 55%,#ffd43b 0 98%,transparent)}
  .bq-box .cardb{position:absolute;left:30px;right:30px;top:20px;bottom:0;border-radius:44px;border:10px solid #fff;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 20% 20%,rgba(255,255,255,.35) 0 8%,transparent 9%) 0 0/90px 90px,linear-gradient(135deg,var(--b1),var(--b2));
    box-shadow:0 14px 0 var(--b3),0 26px 40px rgba(0,0,0,.3);transition:rotate .45s,scale .45s,opacity .45s}
  .bq-box .cardb b{font:700 200px var(--font);color:#fff;-webkit-text-stroke:12px var(--b3);paint-order:stroke fill}
  .bq-box .hand{position:absolute;right:-50px;bottom:-40px;font-size:120px;z-index:5;pointer-events:none;animation:hTap 1.1s ease-in-out infinite}
  @keyframes hTap{50%{translate:-14px -22px;scale:.92}}
  .bq-box.open{pointer-events:none}
  .bq-box.open .lid{translate:-60px -320px;rotate:-35deg;opacity:0}
  .bq-box.open .bow{translate:40px -360px;opacity:0}
  .bq-box.open .body,.bq-box.open .rib{opacity:0;transition:opacity .4s .15s}
  .bq-box.open .cardb{rotate:y 90deg;scale:1.2;opacity:0}
  .bq-box.open .hand{display:none}
  .bq-toy{position:absolute;left:740px;top:100px;width:440px;height:440px;z-index:6;cursor:pointer;animation:toyUp .6s cubic-bezier(.2,1.7,.4,1) backwards}
  .bq-toy .media img{filter:drop-shadow(0 18px 18px rgba(0,0,0,.3))}
  .bq-toy:not(.fly) .media{animation:wob 2.4s ease-in-out .6s infinite}
  .bq-toy.snd .media{animation:bqSnd .35s ease-in-out infinite}
  @keyframes bqSnd{50%{scale:1.06}}
  .bq-toy.fly{transition:left .6s cubic-bezier(.5,0,.4,1),top .6s cubic-bezier(.5,-.4,.4,1),width .6s,height .6s}
  @keyframes toyUp{0%{scale:.1;translate:0 200px}100%{scale:1;translate:0 0}}
  .bq-name{position:absolute;left:0;right:0;top:560px;text-align:center;font:700 104px var(--font);color:#fff;-webkit-text-stroke:14px var(--kD);paint-order:stroke fill;text-shadow:0 9px 0 var(--kD);animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) .2s backwards}
  .bq-name.bye{transition:opacity .3s;opacity:0}

  .bq-opts{position:absolute;left:120px;right:380px;top:200px;bottom:70px;display:flex;gap:50px;justify-content:center}
  .bq-opts .card{flex:0 1 430px;animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-opts .card .media{padding:40px 30px 70px}
  .bq-opts .card .media img{animation:wob 3s ease-in-out infinite}
  .bq-cap{position:absolute;left:0;right:0;bottom:22px;z-index:3;text-align:center;font:700 54px/1 var(--font);color:#fff;-webkit-text-stroke:10px rgba(0,0,0,.35);paint-order:stroke fill;animation:dropIn .4s backwards}

  .cl2{position:absolute;opacity:.9;animation:cloudM linear infinite}
  @keyframes cloudM{from{translate:-400px 0}to{translate:2400px 0}}
  .bq-f{position:absolute;inset:0;overflow:hidden;z-index:1}
  #area>.task{z-index:4}
  .bq-b{position:absolute;width:200px;height:260px;cursor:pointer;will-change:transform}
  .bq-b .ball{position:absolute;left:0;top:0;width:200px;height:230px;border-radius:50% 50% 47% 47%;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.95) 0 7%,var(--c1a) 26%,var(--c1b) 72%,var(--c1c));box-shadow:inset -16px -20px 0 rgba(0,0,0,.12)}
  .bq-b .ball .media{width:150px;height:150px}
  .bq-b.bub .ball{height:200px;width:200px;border-radius:50%;border:6px solid rgba(255,255,255,.95);
    background:radial-gradient(circle at 30% 26%,#fff 0 9%,rgba(255,255,255,.55) 30%,rgba(255,255,255,.25) 70%,rgba(255,255,255,.6));box-shadow:0 0 0 6px var(--c1b),inset 0 -14px 30px rgba(255,255,255,.6),0 14px 30px rgba(0,0,0,.2)}
  .bq-b .knot{position:absolute;left:88px;top:222px;width:24px;height:18px;background:var(--c1c);clip-path:polygon(50% 0,100% 100%,0 100%)}
  .bq-b svg{position:absolute;left:80px;top:236px;width:40px;height:80px}
  .bq-b.no .ball{animation:noFlash .5s}
  @keyframes noFlash{25%,75%{filter:sepia(1) hue-rotate(-50deg) saturate(5)}50%{rotate:12deg}}
  .bum{position:absolute;width:300px;height:300px;margin:-150px;pointer-events:none;z-index:5;animation:bum .55s cubic-bezier(.2,1.6,.4,1) forwards}
  .bum svg{width:100%;height:100%}
  .bum b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 70px var(--font);color:#fff;-webkit-text-stroke:10px #c2410c;paint-order:stroke fill;rotate:-10deg}
  @keyframes bum{0%{scale:.2;opacity:1}60%{scale:1.1;opacity:1}100%{scale:1.2;opacity:0}}
  .bq-bar{position:absolute;left:50%;top:100px;translate:-50% 0;display:flex;gap:18px;z-index:3;padding:12px 20px;border-radius:999px;background:rgba(0,0,0,.25);border:5px solid #fff}
  .bq-bar i{width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;padding:14px}
  .bq-bar i .media{opacity:.35;filter:grayscale(1)}
  .bq-bar i.on{background:#fff;animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-bar i.on .media{opacity:1;filter:none}

  .bq-board{position:absolute;left:100px;right:400px;top:100px;height:400px;border-radius:44px;display:flex;align-items:center;justify-content:space-evenly;padding:0 20px;
    background:rgba(255,255,255,.3);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:8px solid rgba(255,255,255,.65);box-shadow:inset 0 0 40px rgba(255,255,255,.25);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-sh{position:relative;width:300px;height:320px;border-radius:34px;padding:20px;transition:background .2s,box-shadow .2s,scale .2s}
  .bq-sh .media img{filter:brightness(0) opacity(.55);transition:filter .7s}
  .bq-sh.hot,.bq-sl.hot{background:rgba(255,255,255,.7);box-shadow:0 0 0 8px var(--gold,#ffd43b),0 0 40px rgba(255,210,80,.8);scale:1.07}
  .bq-sh.lit{background:#fff;box-shadow:0 10px 0 rgba(0,0,0,.15);animation:bqPop .6s cubic-bezier(.2,1.8,.4,1)}
  .bq-sh.lit .media img{filter:drop-shadow(0 10px 10px rgba(0,0,0,.2))}
  .bq-tray{position:absolute;left:100px;right:400px;bottom:24px;height:330px;display:flex;align-items:center;justify-content:space-evenly}
  .bq-it{position:relative;width:300px;height:290px;border-radius:36px;padding:22px;background:linear-gradient(#fff,#eef2fb);border:6px solid #fff;
    box-shadow:0 12px 0 #c9d3ea,0 22px 40px rgba(0,0,0,.25);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-it .media img{animation:wob 3s ease-in-out infinite}
  .bq-it.bad{animation:badShake .5s}
  .bq-it.gone{transition:opacity .35s,scale .35s;opacity:0;scale:.3}
  .bq-board.ord{justify-content:center;gap:18px}
  .bq-board.ord u{font:700 70px var(--font);color:#fff;text-decoration:none;opacity:.85}
  .bq-sl{position:relative;width:330px;height:300px;border-radius:34px;border:7px dashed rgba(255,255,255,.85);background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;padding:18px;transition:scale .2s,box-shadow .2s,background .2s}
  .bq-sl b{position:absolute;left:-22px;top:-22px;width:84px;height:84px;border-radius:50%;background:#ffd43b;border:6px solid #fff;color:#7a4a00;font:700 50px/72px var(--font);text-align:center;z-index:3;box-shadow:0 6px 0 #c98a00}
  .bq-sl.next{animation:bqNext 1.2s ease-in-out infinite;border-color:#ffd43b}
  @keyframes bqNext{50%{scale:1.05;background:rgba(255,255,255,.4)}}
  .bq-sl.full{border:7px solid #fff;background:#fff;animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-store{position:absolute;left:100px;right:400px;top:96px;height:380px;border-radius:40px;background:linear-gradient(#fff6e6,#ffe2b8);border:10px solid #9a5b26;box-shadow:0 14px 0 #5f3413,0 26px 40px rgba(0,0,0,.3);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-store .plank{position:absolute;left:0;right:0;bottom:0;height:50px;border-radius:0 0 28px 28px;background:linear-gradient(#c98a4f,#9a5b26)}
  .bq-row{position:absolute;left:20px;right:20px;top:20px;bottom:30px;display:flex;align-items:flex-end;justify-content:space-evenly}
  .bq-row .bq-it{width:260px;height:270px}
  .bq-basket{position:absolute;left:610px;bottom:20px;width:400px;height:400px;padding:20px;border-radius:50%;transition:scale .2s,background .2s}
  .bq-basket.hot{background:radial-gradient(circle,rgba(255,240,170,.9),rgba(255,212,59,0) 70%);scale:1.08}
  .bq-basket.got{animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-mem{position:absolute;left:100px;right:400px;top:110px;bottom:30px;display:grid;grid-template-rows:1fr 1fr;gap:30px}
  .bq-mc{position:relative;cursor:pointer;perspective:1200px;animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-mc>div{position:absolute;inset:0;border-radius:34px;border:8px solid #fff;backface-visibility:hidden;transition:rotate .45s;box-shadow:0 12px 0 rgba(0,0,0,.18),0 20px 30px rgba(0,0,0,.2)}
  .bq-mc .b{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 20% 20%,rgba(255,255,255,.3) 0 8%,transparent 9%) 0 0/70px 70px,linear-gradient(135deg,var(--kA),var(--kB))}
  .bq-mc .b b{font:700 130px var(--font);color:#fff;-webkit-text-stroke:10px var(--kD);paint-order:stroke fill}
  .bq-mc .f{background:#fff;padding:20px;rotate:y 180deg}
  .bq-mc.open .b{rotate:y -180deg}
  .bq-mc.open .f{rotate:y 0deg}
  .bq-mc.done .f{box-shadow:0 0 0 8px #22c55e,0 0 40px rgba(125,255,170,.8)}
  .bq-mc.done{pointer-events:none;animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-peek{position:absolute;left:50%;top:78px;width:520px;height:22px;margin-left:-410px;border-radius:999px;background:rgba(0,0,0,.25);border:4px solid #fff;overflow:hidden;z-index:4}
  .bq-peek i{display:block;height:100%;background:linear-gradient(90deg,#ffe066,#ffb703);animation:bqPeek linear forwards}
  @keyframes bqPeek{from{width:100%}to{width:0}}
  .bq-box.two{top:110px;height:380px}
  .bq-toy.two{left:770px;top:70px;width:380px;height:380px}
  .bq-name.two{top:450px;font-size:92px}
  .bq-say{position:absolute;left:470px;top:170px;width:680px;height:370px;border-radius:70px;background:#fff;border:10px solid var(--kB);
    box-shadow:0 14px 0 var(--kD),0 26px 40px rgba(0,0,0,.25);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards;transition:scale .2s,box-shadow .2s}
  .bq-say:after{content:'';position:absolute;left:120px;bottom:-62px;width:90px;height:70px;background:#fff;clip-path:polygon(0 0,100% 0,10% 100%);filter:drop-shadow(0 0 0 var(--kB))}
  .bq-say:before{content:'';position:absolute;left:108px;bottom:-80px;width:112px;height:86px;background:var(--kB);clip-path:polygon(0 0,100% 0,8% 100%)}
  .bq-say .in{position:absolute;inset:16px;display:flex;flex-direction:column;align-items:center;justify-content:center}
  .bq-say .in>b{font:700 210px var(--font);color:var(--kB);opacity:.5;animation:bump 1.2s ease-in-out infinite}
  .bq-say .in .media{height:240px;flex:0 0 240px}
  .bq-say .bq-lab{font-size:58px;margin-top:6px}
  .bq-say.hot{scale:1.06;box-shadow:0 0 0 12px #ffd43b,0 0 50px rgba(255,210,80,.9)}
  .bq-say.full{animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-lab{font:700 38px/1.05 var(--font);color:var(--kD);text-align:center;white-space:nowrap}
  .bq-tray.gap{height:300px}
  .bq-it.lab{display:flex;flex-direction:column;align-items:center;padding:16px 10px 12px;width:350px;height:280px}
  .bq-it.lab .bq-lab{font-size:34px}
  .bq-it.lab .media{flex:1;min-height:0}
  .bq-it.lab .bq-lab{margin-top:6px}
  .bq-yn{position:absolute;left:560px;top:150px;width:500px;height:460px;border-radius:44px;background:#fff;border:10px solid #fff;padding:30px 30px 70px;cursor:pointer;
    box-shadow:0 14px 0 rgba(0,0,0,.18),0 24px 40px rgba(0,0,0,.25);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-yn .media img{animation:wob 3s ease-in-out infinite}
  .bq-yn .bq-lab{position:absolute;left:0;right:0;bottom:14px;font-size:58px;animation:dropIn .4s backwards}
  .bq-yn.done{box-shadow:0 0 0 12px #22c55e,0 0 50px rgba(125,255,170,.8);animation:bqPop .5s cubic-bezier(.2,1.8,.4,1)}
  .bq-ynw{position:absolute;left:510px;width:600px;top:650px;padding:18px 10px;border-radius:999px;background:#fff;border:8px solid var(--kB);text-align:center;cursor:pointer;
    font:700 64px/1 var(--font);color:var(--kD);box-shadow:0 10px 0 var(--kD);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) .2s backwards}
  .bq-ynw.no{text-decoration:line-through;text-decoration-color:#ef4444;text-decoration-thickness:8px;opacity:.7}
  .bq-ynb{position:absolute;top:250px;width:240px;height:270px;border-radius:56px;border:10px solid #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;
    animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) .35s backwards;transition:scale .15s}
  .bq-ynb:active{scale:.92}
  .bq-ynb.wide{width:310px}.bq-ynb.wide.y{left:200px}.bq-ynb.wide.n{left:1110px}.bq-ynb.wide span{font-size:52px}
  .bq-ynb.y{left:240px;background:linear-gradient(#7af0b4,#22b573);box-shadow:0 14px 0 #157a4c,0 24px 36px rgba(0,0,0,.25)}
  .bq-ynb.n{left:1140px;background:linear-gradient(#ffa4a4,#ef4444);box-shadow:0 14px 0 #a3191f,0 24px 36px rgba(0,0,0,.25)}
  .bq-ynb b{font-size:130px;line-height:1.05;filter:drop-shadow(0 6px 0 rgba(0,0,0,.15))}
  .bq-ynb span{font:700 60px/1 var(--font);color:#fff;-webkit-text-stroke:9px rgba(0,0,0,.25);paint-order:stroke fill}
  .bq-ynb.ok{animation:bqPop .5s cubic-bezier(.2,1.8,.4,1);box-shadow:0 0 0 12px #ffd43b,0 14px 0 rgba(0,0,0,.2)}
  .bq-ynb.dim,.bq-sb.dim{opacity:.35;filter:grayscale(1);scale:.92}
  .bq-ynb.bad,.bq-sb.bad{animation:badShake .5s}
  .bq-scene{position:absolute;left:330px;top:150px;width:960px;height:360px;border-radius:50px;border:10px solid #fff;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:40px;
    box-shadow:0 14px 0 rgba(0,0,0,.2),0 26px 40px rgba(0,0,0,.25);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-scene b{font-size:210px;line-height:1;animation:wob 3s ease-in-out infinite;filter:drop-shadow(0 10px 10px rgba(0,0,0,.2))}
  .bq-scene span{font:700 88px/1.05 var(--font);color:#fff;-webkit-text-stroke:13px rgba(0,0,0,.32);paint-order:stroke fill;max-width:560px}
  .bq-scene.tong{background:linear-gradient(#ff9f5a,#ffe0a0 72%,#8fd86c 72%)}
  .bq-scene.kun{background:linear-gradient(#5cbdfc,#c4ecff 72%,#7ed36b 72%)}
  .bq-scene.uy{background:linear-gradient(#ffe6c2,#ffcf94 72%,#c98a4f 72%)}
  .bq-scene.tun{background:radial-gradient(circle at 15% 20%,#fff 0 3px,transparent 4px) 0 0/140px 110px,radial-gradient(circle at 70% 60%,#fff 0 2px,transparent 3px) 0 0/90px 80px,linear-gradient(#141d4a,#33427f 72%,#253663 72%)}
  .bq-scene.done{box-shadow:0 0 0 12px #22c55e,0 26px 40px rgba(0,0,0,.25)}
  .bq-sb{position:absolute;top:575px;width:560px;height:320px;border-radius:60px;background:#fff;border:10px solid var(--kB);display:flex;flex-direction:column;align-items:center;justify-content:center;
    padding:14px;cursor:pointer;box-shadow:0 12px 0 var(--kD),0 22px 36px rgba(0,0,0,.25);animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards;transition:scale .2s,box-shadow .2s}
  .bq-sb.s0{left:190px}.bq-sb.s1{left:870px}
  .bq-sb:before{content:'';position:absolute;left:50%;top:-58px;margin-left:-36px;width:72px;height:56px;background:var(--kB);clip-path:polygon(50% 0,100% 100%,0 100%)}
  .bq-sb .media{height:190px;flex:0 0 190px}
  .bq-sb .bq-lab{font-size:52px;margin-top:4px}
  .bq-sb.talk{scale:1.06;box-shadow:0 0 0 12px #ffd43b,0 0 50px rgba(255,210,80,.9)}
  .bq-sb.ok{scale:1.06;box-shadow:0 0 0 12px #22c55e,0 0 50px rgba(125,255,170,.9)}
  .bq-stage{position:absolute;left:330px;top:120px;width:960px;height:450px;border-radius:50px;border:10px solid #fff;overflow:hidden;
    background:radial-gradient(ellipse 260px 34px at 50% 88%,rgba(0,0,0,.16),transparent 70%),linear-gradient(#6cc8ff,#d4f1ff 74%,#86d66e 74%,#5fbf52);
    box-shadow:0 16px 0 rgba(0,0,0,.12),0 26px 40px rgba(0,0,0,.22);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .bq-stage .q{position:absolute;left:50%;top:50%;margin:-110px 0 0 -110px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.85);border:9px dashed #ffb020;
    display:flex;align-items:center;justify-content:center;font:700 150px/1 var(--font);color:#ff9800;font-style:normal;animation:bump 1.2s ease-in-out infinite}
  .bq-stage.done{box-shadow:0 0 0 12px #22c55e,0 26px 40px rgba(0,0,0,.25)}
  .bq-stage .hero{position:absolute;left:50%;bottom:26px;height:330px;max-width:500px;object-fit:contain;translate:-50% 0;transform-origin:50% 100%;
    filter:drop-shadow(0 8px 6px rgba(0,0,0,.18));animation:1.6s ease-in-out both}
  .bq-cmd{position:absolute;top:620px;width:560px;height:300px;border-radius:56px;background:#fff;border:10px solid var(--kB);display:flex;flex-direction:column;align-items:center;justify-content:center;
    cursor:pointer;box-shadow:0 14px 0 var(--kD),0 22px 30px rgba(0,0,0,.2);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards;transition:scale .2s,opacity .3s,filter .3s}
  .bq-cmd.s0{left:190px}.bq-cmd.s1{left:870px}
  @media (hover:hover){.bq-cmd:hover{scale:1.03}}
  .bq-cmd .media{height:210px;flex:0 0 210px}
  .bq-cmd .bq-lab{font-size:54px;margin-top:2px}
  .bq-cmd.ok{scale:1.06;box-shadow:0 0 0 12px #22c55e,0 0 50px rgba(125,255,170,.9)}
  .bq-cmd.dim{opacity:.35;filter:grayscale(1);scale:.92}
  .bq-cmd.bad{animation:badShake .5s}
  .bq-act-sakrang{animation-name:actJump!important}
  .bq-act-yuguring{animation-name:actRun!important;animation-duration:1.2s!important}
  .bq-act-yuring{animation-name:actWalk!important}
  .bq-act-keling{animation-name:actCome!important}
  .bq-act-keting{animation-name:actGo!important}
  .bq-act-otiring{animation-name:actSit!important}
  .bq-act-turing{animation-name:actStand!important}
  .bq-act-yoting{animation-name:actLie!important}
  .bq-act-boring{animation-name:actRight!important}
  .bq-act-qayting{animation-name:actBack!important}
  .bq-act-kiring{animation-name:actIn!important}
  .bq-act-chiqing{animation-name:actOut!important}
  .bq-act-kotaring{animation-name:actUp!important}
  .bq-act-tushiring{animation-name:actDown!important}
  @keyframes actJump{0%,40%,80%,100%{transform:none}10%,50%{transform:scale(1.06,.9)}25%,65%{transform:translateY(-75px) scale(.96,1.05)}}
  @keyframes actRun{0%{transform:translateX(-700px)}15%,35%,55%,75%{translate:-50% -26px}25%,45%,65%,85%{translate:-50% 0}100%{transform:none}}
  @keyframes actWalk{0%{transform:translateX(-560px)}20%,40%,60%,80%{translate:-50% -12px}30%,50%,70%,90%{translate:-50% 0}100%{transform:none}}
  @keyframes actCome{0%{transform:scale(.4);opacity:.4}70%{transform:scale(1.1);opacity:1}100%{transform:none}}
  @keyframes actGo{0%{transform:none}55%{transform:scale(.5);opacity:.5}100%{transform:scale(.75);opacity:1}}
  @keyframes actSit{0%{transform:translateY(-160px)}55%{transform:scale(1.08,.86)}75%{transform:scale(.97,1.04)}100%{transform:none}}
  @keyframes actStand{0%{transform:scale(1.1,.55)}55%{transform:scale(.94,1.1)}100%{transform:none}}
  @keyframes actLie{0%{transform:translateX(-400px) rotate(-8deg);opacity:0}60%{transform:translateX(20px);opacity:1}100%{transform:none}}
  @keyframes actRight{0%{transform:translateX(-420px)}100%{transform:translateX(160px)}}
  @keyframes actBack{0%{transform:translateX(520px)}100%{transform:none}}
  @keyframes actIn{0%{transform:scale(1.25);opacity:1}100%{transform:scale(.92);opacity:1}}
  @keyframes actOut{0%{transform:scale(.3);opacity:0}65%{transform:scale(1.08);opacity:1}100%{transform:none}}
  @keyframes actUp{0%{transform:scale(1.06,.9)}45%{transform:translateY(-40px) scale(.97,1.05)}75%{transform:scale(1.03,.96)}100%{transform:none}}
  .yl-world{position:absolute;left:60px;top:120px;width:1440px;height:450px;border-radius:50px;border:10px solid #fff;overflow:hidden;background:linear-gradient(#6cc8ff,#d4f1ff 72%);
    box-shadow:0 16px 0 rgba(0,0,0,.12),0 26px 40px rgba(0,0,0,.22);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .yl-hills{position:absolute;left:0;right:0;bottom:110px;height:170px;
    background:radial-gradient(ellipse 260px 140px at 50% 100%,#a3dc84 97%,transparent 100%) 0 100%/520px 170px repeat-x,radial-gradient(ellipse 200px 110px at 50% 100%,#c3ebaa 97%,transparent 100%) 260px 100%/430px 150px repeat-x}
  .yl-ground{position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(#7fd36b,#62c255 26%,#ecd09a 26%,#e2bd7c 74%,#5fbf52 74%)}
  .yl-track{position:absolute;left:0;top:0;bottom:0;width:10px;will-change:transform}
  .yl-track>*{position:absolute}
  .yl-deco{bottom:96px;font-size:120px;line-height:1;translate:-50% 0;filter:drop-shadow(0 6px 4px rgba(0,0,0,.12))}
  .yl-deco.sm{font-size:56px;bottom:90px}
  .yl-hero{position:absolute;left:300px;bottom:34px;width:0;height:0;z-index:5}
  .yl-hero img{position:absolute;left:0;bottom:0;height:270px;max-width:330px;object-fit:contain;translate:-50% 0;transform-origin:50% 100%;filter:drop-shadow(0 8px 6px rgba(0,0,0,.18));transition:opacity .4s,scale .4s}
  .yl-hero.walk img{animation:ylBob .34s ease-in-out infinite alternate}
  .yl-hero.jump img{animation:ylJump 1.1s ease-in-out}
  .yl-hero.arc{animation:ylArc 2.2s ease-in-out}
  .yl-hero.stand img{animation:actStand .8s ease-in-out}
  .yl-hero.lift img{animation:ylLift 1.2s ease-in-out}
  .yl-hero.inside img{opacity:0;scale:.8}
  @keyframes ylBob{to{transform:translateY(-14px) rotate(2deg)}}
  @keyframes ylJump{15%{transform:scale(1.06,.9)}50%{transform:translateY(-200px)}85%{transform:scale(1.06,.92)}100%{transform:none}}
  @keyframes ylArc{50%{translate:0 -80px}}
  @keyframes ylLift{0%{transform:scale(1.06,.9)}45%{transform:translateY(-36px)}100%{transform:none}}
  .yl-puddle{bottom:30px;width:300px;height:58px;border-radius:50%;background:radial-gradient(ellipse at 38% 35%,#d4f2ff 0 12%,#5cbcf3 40%,#2b8fd6);box-shadow:inset 0 -6px 0 rgba(0,0,0,.1)}
  .yl-door{bottom:40px;width:340px;height:340px}
  .yl-door i{position:absolute;display:block}
  .yl-door .roof{bottom:240px;left:-24px;width:388px;height:100px;background:#e8573f;clip-path:polygon(50% 0,100% 100%,0 100%)}
  .yl-door .wall{bottom:0;left:0;width:340px;height:250px;background:#ffe2b0;border:8px solid #c98a4f;border-bottom:0;border-radius:8px 8px 0 0;box-sizing:border-box}
  .yl-door .win{right:22px;top:40px;width:62px;height:62px;background:#8fd3ff;border:7px solid #c98a4f;border-radius:10px}
  .yl-door .dfr{bottom:0;left:105px;width:130px;height:200px;background:#3b2414;border-radius:65px 65px 0 0;perspective:500px}
  .yl-door .leaf{inset:0;background:linear-gradient(90deg,#b5652a,#d4823f);border-radius:65px 65px 0 0;transform-origin:0 50%;transition:transform .45s ease-in-out}
  .yl-door .leaf:after{content:'';position:absolute;right:16px;top:105px;width:18px;height:18px;border-radius:50%;background:#ffd43b}
  .yl-door.open .leaf{transform:rotateY(-78deg)}
  .yl-light{bottom:44px;width:100px;height:330px}
  .yl-light i{position:absolute;display:block}
  .yl-light .pole{left:41px;bottom:0;width:18px;height:150px;background:#6b7280;border-radius:6px}
  .yl-light .box{left:0;bottom:145px;width:100px;height:185px;background:#2d2f36;border-radius:26px;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly}
  .yl-light b{width:46px;height:46px;border-radius:50%;background:#555}
  .yl-light .r{background:#ff3b30;box-shadow:0 0 26px #ff3b30}
  .yl-light.go .r{background:#5a2a2a;box-shadow:none}
  .yl-light.go .g{background:#34d058;box-shadow:0 0 26px #34d058}
  .yl-river{bottom:0;width:620px;height:120px}
  .yl-river i{position:absolute;display:block}
  .yl-river .water{left:60px;bottom:0;width:500px;height:120px;background:repeating-linear-gradient(90deg,transparent 0 40px,rgba(255,255,255,.35) 40px 70px) 0 30px/110px 8px no-repeat,linear-gradient(#5ec3f5,#2f96d8)}
  .yl-river .arc{left:0;bottom:20px;width:620px;height:96px;border:22px solid #a0612d;border-bottom:0;border-radius:310px 310px 0 0/96px 96px 0 0;box-sizing:border-box}
  .yl-finish{bottom:40px;width:560px;height:330px}
  .yl-finish i{position:absolute;display:block;font-style:normal}
  .yl-finish .ball{left:0;bottom:0;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#c4ebff,#2f8be0 55%,#1a5fa8);transition:opacity .4s,transform .5s}
  .yl-finish.up .ball{opacity:0;transform:translateY(-80px)}
  .yl-finish .p1,.yl-finish .p2{bottom:0;width:20px;height:300px;background:repeating-linear-gradient(#fff 0 30px,#e03131 30px 60px);border-radius:8px}
  .yl-finish .p1{left:240px}.yl-finish .p2{left:520px}
  .yl-finish .flag{left:250px;top:-6px;width:280px;height:70px;background:repeating-conic-gradient(#222 0 25%,#fff 0 50%) 0 0/35px 35px;border:5px solid #fff;font-size:0}
  .yl-conf{position:absolute;bottom:60px;font-size:70px;z-index:6;animation:ylConf 1.6s ease-out both}
  @keyframes ylConf{0%{transform:translateY(0) scale(.3);opacity:0}20%{opacity:1}100%{transform:translateY(-360px) scale(1.1) rotate(25deg);opacity:0}}
  .yl-btn{position:absolute;top:610px;width:400px;height:290px;border-radius:52px;background:#fff;border:10px solid var(--kB);display:flex;flex-direction:column;align-items:center;justify-content:center;
    cursor:pointer;box-shadow:0 14px 0 var(--kD),0 22px 30px rgba(0,0,0,.2);animation:dropIn .45s cubic-bezier(.2,1.5,.4,1) backwards;transition:scale .2s,opacity .3s,filter .3s}
  .yl-btn.b0{left:100px}.yl-btn.b1{left:550px}.yl-btn.b2{left:1000px}
  @media (hover:hover){.yl-btn:hover{scale:1.03}}
  .yl-btn .media{height:190px;flex:0 0 190px}
  .yl-btn .bq-lab{font-size:50px;margin-top:2px}
  .yl-btn.ok{scale:1.06;box-shadow:0 0 0 12px #22c55e,0 0 50px rgba(125,255,170,.9)}
  .yl-btn.dim{opacity:.35;filter:grayscale(1);scale:.92}
  .yl-btn.bad{animation:badShake .5s}
  .yl-btn.bye{opacity:0;scale:.7}
  .bk-room{position:absolute;left:60px;top:120px;width:1440px;height:780px;border-radius:50px;border:10px solid #fff;overflow:hidden;
    background:repeating-linear-gradient(90deg,transparent 0 120px,rgba(255,255,255,.35) 120px 132px) 0 0/100% 76% no-repeat,
      repeating-linear-gradient(90deg,#c98a52 0 160px,#bd7d47 160px 164px) 0 100%/100% 24% no-repeat,linear-gradient(#ffe7c4,#ffd9a8 76%,#c98a52 76%);
    box-shadow:0 16px 0 rgba(0,0,0,.12),0 26px 40px rgba(0,0,0,.22);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .bk-room>i{position:absolute;display:block}
  .bk-room .win{left:560px;top:50px;width:320px;height:200px;border:14px solid #fff;border-radius:16px;background:linear-gradient(90deg,transparent 46%,#fff 46% 54%,transparent 54%),linear-gradient(#7ccfff,#d6f2ff);box-shadow:0 6px 0 rgba(0,0,0,.08)}
  .bk-room .pic{left:150px;top:70px;width:150px;height:120px;border:12px solid #c0763a;background:linear-gradient(#ffd56b,#ff9f6b 60%,#7ed36b 60%);border-radius:6px}
  .bk-room .rug{left:220px;bottom:24px;width:1000px;height:90px;border-radius:50%;background:radial-gradient(ellipse,#ff8fb1 0 40%,#ffb4cb 41% 62%,#ff8fb1 63%);opacity:.75}
  .bk-spot{position:absolute;bottom:60px;width:420px;height:560px;cursor:pointer;transition:opacity .3s,filter .3s}
  .bk-spot.p0{left:30px}.bk-spot.p1{left:510px}.bk-spot.p2{left:990px}
  .bk-spot .who{position:absolute;left:50%;bottom:120px;height:330px;max-width:330px;object-fit:contain;translate:-50% 0;animation:bkPeek 2.8s ease-in-out infinite;transition:transform .5s cubic-bezier(.2,1.6,.4,1);pointer-events:none}
  @keyframes bkPeek{0%,100%{transform:translateY(46px)}50%{transform:translateY(14px)}}
  .bk-spot.found .who{animation:none;transform:translateY(-120px)}
  .bk-spot.dim{opacity:.45;filter:grayscale(.8)}
  .bk-spot.bad{animation:badShake .5s}
  .bk-f{position:absolute;bottom:0}
  .bk-f.divan{left:0;width:420px;height:270px;border-radius:70px 70px 26px 26px;background:linear-gradient(#ff8a5c,#e8673b);box-shadow:inset 0 -14px 0 rgba(0,0,0,.08)}
  .bk-f.divan:before{content:'';position:absolute;left:-6px;right:-6px;bottom:0;height:120px;border-radius:34px;background:linear-gradient(#ffa57e,#f07a4c);box-shadow:0 8px 0 #b9502b}
  .bk-f.divan:after{content:'';position:absolute;left:60px;right:60px;top:40px;height:90px;border-radius:30px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 140px,transparent 140px 152px)}
  .bk-f.kreslo{left:45px;width:330px;height:290px;border-radius:90px 90px 30px 30px;background:linear-gradient(#4cc6b3,#2a9d8c)}
  .bk-f.kreslo:before{content:'';position:absolute;left:-28px;right:-28px;bottom:0;height:150px;border-radius:50px 50px 26px 26px;background:linear-gradient(#5ad6c2,#33ad9b);box-shadow:0 8px 0 #1f7a6d}
  .bk-f.kreslo:after{content:'';position:absolute;left:40px;right:40px;bottom:30px;height:70px;border-radius:24px;background:#7fe3d2}
  .bk-f.stol{left:15px;width:390px;height:270px}
  .bk-f.stol:before{content:'';position:absolute;left:0;right:0;top:0;height:28px;border-radius:14px;background:#a5653a;box-shadow:0 6px 0 #7a4524}
  .bk-f.stol:after{content:'';position:absolute;left:-14px;right:-14px;top:22px;bottom:0;clip-path:polygon(4% 0,96% 0,100% 100%,0 100%);
    background:repeating-conic-gradient(#ff6b6b 0 25%,#fff 0 50%) 0 0/56px 56px;border-radius:0 0 18px 18px}
  .bk-bub{position:absolute;left:66%;top:60px;padding:14px 34px;border-radius:40px;background:#fff;border:7px solid #ffb020;font:700 54px/1 var(--font);color:#e8590c;
    animation:bqPop .5s cubic-bezier(.2,1.8,.4,1) backwards;white-space:nowrap;z-index:3}
  .bk-spot.p2 .bk-bub{left:auto;right:66%}
  .bk-bub:after{content:'';position:absolute;left:-26px;top:50%;margin-top:-14px;border:14px solid transparent;border-right:20px solid #ffb020}
  .bk-spot.p2 .bk-bub:after{left:auto;right:-34px;border-right-color:transparent;border-left:20px solid #ffb020}
  .bk-lab{position:absolute;left:50%;bottom:24px;translate:-50% 0;padding:10px 34px;border-radius:40px;background:#fff;box-shadow:0 6px 0 rgba(0,0,0,.15);font:700 56px/1 var(--font);color:var(--kD);
    animation:bqPop .5s .15s cubic-bezier(.2,1.8,.4,1) backwards;white-space:nowrap;z-index:3}
  .sr-photo{position:absolute;left:300px;top:105px;width:1060px;height:520px;border:16px solid #fff;border-radius:18px;
    background:radial-gradient(circle at 20% 30%,rgba(255,255,255,.35) 0 60px,transparent 61px),radial-gradient(circle at 80% 20%,rgba(255,255,255,.25) 0 90px,transparent 91px),linear-gradient(#8ec5ff,#c8b6ff);
    box-shadow:0 18px 0 rgba(0,0,0,.12),0 28px 44px rgba(0,0,0,.25);transition:transform .6s cubic-bezier(.2,1.5,.4,1);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .sr-photo.shot{transform:rotate(-2deg) scale(1.03)}
  .sr-bench{position:absolute;left:250px;right:250px;bottom:0;height:70px;border-radius:20px 20px 0 0;background:linear-gradient(#b5774a,#8a522b)}
  .sr-slot{position:absolute;width:220px;height:255px;border-radius:30px;border:6px dashed rgba(255,255,255,.85);background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;transition:border-color .3s,background .3s}
  .sr-slot>b{font:700 110px/1 var(--font);color:rgba(255,255,255,.9)}
  .sr-slot.b1{left:85px;top:22px}.sr-slot.b2{left:305px;top:10px}.sr-slot.b3{left:525px;top:10px}.sr-slot.b4{left:745px;top:22px}
  .sr-slot.f1{left:20px;top:250px}.sr-slot.f2{left:250px;top:235px}.sr-slot.f3{left:560px;top:235px}.sr-slot.f4{left:800px;top:250px}
  .sr-slot.kid{width:200px;height:220px;top:280px}
  .sr-slot.want{border-color:#ffd43b;background:rgba(255,236,150,.45);animation:bump 1.1s ease-in-out infinite;z-index:2}
  .sr-slot.full{border:0;background:none;z-index:1;align-items:flex-end}
  .sr-slot.f1.full,.sr-slot.f2.full,.sr-slot.f3.full,.sr-slot.f4.full{z-index:3}
  .sr-slot.full img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 6px 6px rgba(0,0,0,.18))}
  .sr-tag{position:absolute;left:50%;bottom:-6px;translate:-50% 0;padding:4px 18px;border-radius:20px;background:#fff;font:700 32px/1.1 var(--font);color:var(--kD);white-space:nowrap;box-shadow:0 4px 0 rgba(0,0,0,.15)}
  .sr-slot.b1 .sr-tag,.sr-slot.b2 .sr-tag,.sr-slot.b3 .sr-tag,.sr-slot.b4 .sr-tag{bottom:auto;top:-14px}
  .sr-fly{position:absolute;z-index:30;object-fit:contain;transition:all .7s cubic-bezier(.5,0,.3,1);filter:drop-shadow(0 12px 10px rgba(0,0,0,.3))}
  .sr-cam{position:absolute;left:70px;top:250px;width:190px;height:330px;text-align:center}
  .sr-cam b{font-size:150px;line-height:1;display:block;position:relative;z-index:1;animation:wob 3s ease-in-out infinite}
  .sr-cam i{position:absolute;left:50%;top:130px;width:150px;height:200px;margin-left:-75px;background:linear-gradient(100deg,transparent 46%,#555 46% 50%,transparent 50%),linear-gradient(80deg,transparent 50%,#555 50% 54%,transparent 54%),linear-gradient(90deg,transparent 48%,#555 48% 52%,transparent 52%)}
  .sr-btn{top:650px;height:270px}
  .sr-btn .media{height:170px;flex:0 0 170px}
  .sr-flash{position:absolute;inset:-200px;background:#fff;z-index:40;pointer-events:none;animation:srFlash .9s ease-out forwards}
  @keyframes srFlash{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
  .sr-cap{position:absolute;left:50%;bottom:-86px;translate:-50% 0;font:700 64px/1 var(--font);color:#fff;-webkit-text-stroke:11px var(--kD);paint-order:stroke fill;white-space:nowrap;animation:bqPop .6s cubic-bezier(.2,1.8,.4,1) backwards}
  .kd-box{position:absolute;left:640px;top:96px;width:640px;height:840px;border-radius:60px;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;
    background:radial-gradient(circle at 84% 10%,#fff7c2 0 44px,rgba(255,232,120,.55) 45px 72px,transparent 73px),
      radial-gradient(circle 30px at 9% 12%,#fff 97%,transparent 100%),radial-gradient(circle 42px at 17% 9%,#fff 97%,transparent 100%),
      radial-gradient(circle 30px at 25% 12%,#fff 97%,transparent 100%),radial-gradient(ellipse 110px 26px at 17% 13.5%,#fff 97%,transparent 100%),
      radial-gradient(circle 22px at 80% 30%,#fff 97%,transparent 100%),radial-gradient(circle 30px at 86% 28%,#fff 97%,transparent 100%),
      radial-gradient(ellipse 70px 18px at 85% 31%,#fff 97%,transparent 100%),
      radial-gradient(ellipse 95% 27% at 50% 104%,#7ccf57 0 99%,transparent 100%),radial-gradient(ellipse 70% 22% at 8% 96%,#93db6c 0 99%,transparent 100%),
      radial-gradient(ellipse 70% 22% at 96% 97%,#8ad663 0 99%,transparent 100%),linear-gradient(#9fdcff,#dff4ff 72%);
    border:10px solid #fff;box-shadow:0 18px 40px rgba(0,0,0,.22);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .kd-box:before,.kd-box:after{content:'🌼';position:absolute;bottom:26px;left:46px;font-size:54px;pointer-events:none}
  .kd-box:after{content:'🌷';left:auto;right:52px;bottom:40px;font-size:58px}
  .kd-kid{position:absolute;left:30px;top:14px;width:560px;height:822px;transition:transform 1s cubic-bezier(.5,0,.2,1);transform-origin:50% 40%}
  .kd-svg{width:100%;height:100%;display:block;overflow:visible}
  .kd-box.zoom .kd-kid{transform:translateY(20px) scale(2.3)}
  .kd-on,.kd-bad{transform-box:fill-box;transform-origin:50% 50%}
  .kd-on{animation:kdOn 1.2s ease-in-out}
  @keyframes kdOn{0%,100%{transform:none}20%{transform:scale(1.16)}45%{transform:scale(1.05)}70%{transform:scale(1.12)}}
  .kd-bosh.kd-on,.kd-qol.kd-on,.kd-oyoq.kd-on{animation:none}
  .kd-on>*{filter:drop-shadow(0 0 9px #ffe066) drop-shadow(0 0 3px #fff)}
  .kd-bad{animation:kdBad .5s ease-in-out}
  @keyframes kdBad{0%,100%{transform:none}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  .kd-bad>*{filter:drop-shadow(0 0 8px #ff3b3b)}
  .kd-yay .kd-svg{animation:kdHop .7s ease-in-out}
  @keyframes kdHop{0%,100%{transform:none}40%{transform:translateY(-22px)}70%{transform:translateY(4px)}}
  .kd-box.zoom .kd-yay .kd-svg{animation:none}
  .kd-arm{transform-box:view-box}
  .kd-arm.r{transform-origin:418px 500px}.kd-arm.l{transform-origin:222px 500px}
  .kd-qol-yay .kd-arm.r{animation:kdWave 1.2s ease-in-out}
  .kd-qol-yay .kd-arm.l{animation:kdWaveL 1.2s ease-in-out}
  @keyframes kdWave{0%,100%{transform:none}25%,75%{transform:rotate(-110deg)}50%{transform:rotate(-80deg)}}
  @keyframes kdWaveL{0%,100%{transform:none}25%,75%{transform:rotate(110deg)}50%{transform:rotate(80deg)}}
  .kd-bosh-yay .kd-svg{animation:kdNod 1s ease-in-out}
  @keyframes kdNod{0%,100%{transform:none}30%{transform:rotate(-4deg)}70%{transform:rotate(4deg)}}
  .kd-oyoq-yay .kd-svg{animation:kdJump 1.1s ease-in-out}
  @keyframes kdJump{0%,100%{transform:none}30%,60%{transform:translateY(-50px)}45%{transform:translateY(-62px)}}
  .kd-koz-yay .kd-eye{transform-box:fill-box;transform-origin:50% 50%;animation:kdBlink 1.2s ease-in-out}
  @keyframes kdBlink{0%,30%,60%,100%{transform:none}15%,45%{transform:scaleY(.1)}}
  .kd-tag{position:absolute;z-index:8;translate:-50% -50%;padding:8px 30px;border-radius:40px;background:#fff;border:6px solid #ffd43b;
    font:700 54px/1 var(--font);color:var(--kD);white-space:nowrap;pointer-events:none;box-shadow:0 8px 0 rgba(0,0,0,.15);
    animation:kdTag 1.6s cubic-bezier(.2,1.6,.4,1) forwards}
  @keyframes kdTag{0%{opacity:0;transform:scale(.3)}20%{opacity:1;transform:translateY(-70px) scale(1)}100%{opacity:1;transform:translateY(-110px)}}
  .kd-tag.bye{opacity:0;transition:opacity .3s}
  .yz-face{position:absolute;left:690px;top:72px;width:540px;height:560px;animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .yz-mirror{position:absolute;left:-46px;top:-26px;width:632px;height:598px;border-radius:50%;border:24px solid #ffb347;
    background:radial-gradient(ellipse 40% 30% at 30% 22%,rgba(255,255,255,.75),rgba(255,255,255,0) 70%),
      linear-gradient(125deg,transparent 58%,rgba(255,255,255,.45) 58% 62%,transparent 62% 66%,rgba(255,255,255,.35) 66% 68%,transparent 68%),
      linear-gradient(160deg,#e8f8ff,#b2e1f7);
    box-shadow:0 0 0 7px #e3871b,inset 0 0 0 6px rgba(255,255,255,.7),0 22px 40px rgba(0,0,0,.25)}
  .yz-mirror:before{content:'⭐';position:absolute;left:50%;top:-58px;translate:-50% 0;font-size:64px;filter:drop-shadow(0 4px 0 rgba(0,0,0,.15))}
  .yz-head{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:1}
  .yz-slot{position:absolute;z-index:2;border-radius:22px;display:flex;align-items:center;justify-content:center}
  .yz-slot.want{border:6px dashed #fff;background:rgba(255,236,150,.6);animation:bump 1.1s ease-in-out infinite;z-index:3}
  .yz-slot.full{border:0;background:none}
  .yz-slot.yz-quloq.full{z-index:0}
  .yz-face.girl .yz-slot.yz-quloq.full{z-index:2}
  .yz-slot svg,.yz-fly svg{width:100%;height:100%;display:block;overflow:visible}
  .yz-slot.m.full,.yz-fly.m{transform:scaleX(-1)}
  .yz-fly{position:absolute;z-index:30;transition:all .7s cubic-bezier(.5,0,.3,1);filter:drop-shadow(0 12px 10px rgba(0,0,0,.3))}
  .yz-btn{top:660px}
  .yz-face.alive{animation:yzWob 2.4s ease-in-out}
  @keyframes yzWob{0%,100%{transform:none}20%{transform:rotate(-3deg) scale(1.03)}50%{transform:rotate(3deg) scale(1.05)}80%{transform:rotate(-2deg)}}
  .yz-face.alive .yz-koz svg{animation:kdBlink 1.2s .3s ease-in-out 2}
  .yz-face.alive .yz-qosh svg{animation:yzBrow .6s ease-in-out 4}
  @keyframes yzBrow{0%,100%{transform:none}50%{transform:translateY(-14px)}}
  .yz-face.alive .yz-ogiz svg{animation:yzTalk .4s ease-in-out 5;transform-origin:50% 30%}
  @keyframes yzTalk{0%,100%{transform:none}50%{transform:scaleY(1.18)}}
  .yz-cap{bottom:-90px}
  /* ajrat — Osmonmi, yermi? */
  .aj-scene{position:absolute;left:520px;top:100px;width:1020px;height:830px;border-radius:56px;overflow:hidden;border:10px solid #fff;box-shadow:0 14px 0 var(--kD),0 26px 40px rgba(0,0,0,.25);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .aj-zone{position:absolute;left:0;right:0;cursor:pointer}
  .aj-osmon{top:0;height:400px;background:linear-gradient(#6ec6ff,#bfe8ff)}
  .aj-yer{top:400px;bottom:0;background:radial-gradient(130% 60px at 50% 0,#8ee06a 98%,transparent 100%) 0 0/100% 70px no-repeat,linear-gradient(#7ccf55,#4fa83a)}
  .aj-lab{position:absolute;left:28px;top:22px;font:700 58px/1 var(--font);color:#fff;-webkit-text-stroke:10px rgba(0,0,0,.28);paint-order:stroke fill;pointer-events:none}
  .aj-yer .aj-lab{top:auto;bottom:24px}
  .aj-zone.bad{animation:ajBad .5s}
  @keyframes ajBad{0%,100%{filter:none}30%,70%{filter:brightness(.75) sepia(1) hue-rotate(-40deg) saturate(3)}}
  .aj-zone.yay{animation:ajYay .7s}
  @keyframes ajYay{50%{filter:brightness(1.18)}}
  @media (hover:hover){.aj-zone:hover{filter:brightness(1.07)}}
  .aj-cl{position:absolute;width:150px;height:46px;border-radius:30px;background:#fff;opacity:.85;pointer-events:none}
  .aj-cl:before,.aj-cl:after{content:'';position:absolute;background:#fff;border-radius:50%}
  .aj-cl:before{width:70px;height:70px;left:22px;top:-34px}.aj-cl:after{width:56px;height:56px;left:72px;top:-24px}
  .aj-cl.c1{left:620px;top:70px;animation:ajCl 9s ease-in-out infinite alternate}.aj-cl.c2{left:330px;top:150px;scale:.7;animation:ajCl 12s ease-in-out infinite alternate-reverse}
  @keyframes ajCl{to{translate:-120px 0}}
  .aj-hold{position:absolute;left:90px;top:330px;width:340px;height:340px}
  .aj-card{position:absolute;inset:0;border-radius:50px;background:#fff;border:10px solid var(--kB);box-shadow:0 14px 0 var(--kD),0 22px 30px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;
    animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards;touch-action:none;cursor:grab}
  .aj-card .media{width:250px;height:250px}
  .aj-card.dragging{z-index:40;scale:1.05}
  .aj-it{position:absolute;z-index:8;pointer-events:none;transition:all .65s cubic-bezier(.5,0,.3,1);filter:drop-shadow(0 8px 6px rgba(0,0,0,.25))}
  .aj-it .media{width:100%;height:100%}
  /* ajrat layout:'grid' — 4 ta fasl uychasi */
  .aj-scene.aj-grid{background:#fff}
  .aj-grid .aj-zone{left:auto;right:auto;width:490px;height:395px;border-radius:34px;overflow:hidden;background:#eef}
  .aj-grid .q0{left:6px;top:6px}.aj-grid .q1{left:504px;top:6px}.aj-grid .q2{left:6px;top:409px}.aj-grid .q3{left:504px;top:409px}
  .aj-im{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .aj-grid .aj-lab{left:50%;translate:-50% 0;top:auto;bottom:12px;font-size:56px;white-space:nowrap}
  /* daraxt — Sehrli daraxt */
  .dr-scene{position:absolute;left:50px;top:100px;width:1000px;height:820px;border-radius:56px;overflow:hidden;border:10px solid #fff;
    box-shadow:0 14px 0 var(--kD),0 26px 40px rgba(0,0,0,.25);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards;--l0:#b4e889;--l1:#94d96d}
  .dr-sky{position:absolute;inset:0;background-color:#dfe5e9;transition:background-color 1s}
  .dr-sky:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,0) 30%,rgba(255,255,255,.55))}
  .dr-sun{position:absolute;right:80px;top:60px;width:150px;height:150px;border-radius:50%;background:radial-gradient(#fff3b0,#ffd43b 60%,#ffb703);
    box-shadow:0 0 60px 20px rgba(255,212,59,.55);opacity:0;scale:.5;transition:opacity 1s,scale 1s}
  .dr-hill{position:absolute;left:-15%;right:-15%;bottom:120px;height:260px;border-radius:50% 50% 0 0/100% 100% 0 0;background-color:#cbd3bf;transition:background-color 1s}
  .dr-ground{position:absolute;left:-10%;right:-10%;bottom:-40px;height:250px;border-radius:50% 50% 0 0/70px 70px 0 0;background-color:#b8c3a6;transition:background-color 1s}
  .dr-tree{position:absolute;left:200px;bottom:50px;width:600px;height:660px;z-index:2}
  .dr-crown{transform-origin:300px 320px;transform-box:view-box;opacity:0;transform:scale(.3);transition:transform .9s cubic-bezier(.3,1.5,.5,1),opacity .7s}
  .dr-c{stroke:rgba(0,0,0,.2);stroke-width:5;transition:fill 1s}
  .dr-c.c0{fill:var(--l0)}.dr-c.c1{fill:var(--l1)}
  .dr-bl,.dr-fr{opacity:0;transition:opacity .5s}
  .dr-snow{opacity:0;transition:opacity 1s}
  .dr-fx{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}
  .dr-p{position:absolute;top:-70px;font-style:normal;font-size:46px;line-height:1}
  .dr-p.fall{animation:drFall linear infinite}
  .dr-p.fl{top:30%;font-size:52px;animation:drFly ease-in-out infinite alternate}
  @keyframes drFall{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(50px,480px) rotate(160deg)}100%{transform:translate(0,980px) rotate(320deg)}}
  @keyframes drFly{0%{transform:translate(-60px,0)}50%{transform:translate(80px,-90px)}100%{transform:translate(200px,30px)}}
  .s-bahor .dr-sky{background-color:#a9defc}.s-bahor .dr-hill{background-color:#b5ea8f}.s-bahor .dr-ground{background-color:#8ddc63}
  .s-yoz .dr-sky{background-color:#6fc3ff}.s-yoz .dr-hill{background-color:#74c95a}.s-yoz .dr-ground{background-color:#55b944}
  .s-kuz .dr-sky{background-color:#f6dcae}.s-kuz .dr-hill{background-color:#e2b263}.s-kuz .dr-ground{background-color:#cf9548}
  .s-qish .dr-sky{background-color:#cbdbe9}.s-qish .dr-hill{background-color:#eef4fa}.s-qish .dr-ground{background-color:#f7fbff}
  .s-bahor{--l0:#b4e889;--l1:#94d96d}.s-yoz{--l0:#3fae4f;--l1:#2f9442}.s-kuz{--l0:#f7a531;--l1:#e8692a}
  .s-bahor .dr-crown,.s-yoz .dr-crown{opacity:1;transform:none}.s-kuz .dr-crown{opacity:1;transform:scale(.93)}
  .s-bahor .dr-bl,.s-yoz .dr-fr,.s-qish .dr-snow{opacity:1}
  .s-bahor .dr-sun{opacity:.9;scale:.85}.s-yoz .dr-sun{opacity:1;scale:1.1}
  .dr-sign{position:absolute;bottom:30px;width:210px;height:210px;z-index:4;cursor:pointer;filter:drop-shadow(0 10px 8px rgba(0,0,0,.25));
    animation:bqPop .6s cubic-bezier(.2,1.8,.4,1) backwards;transition:opacity .35s}
  .dr-sign.k0{left:30px}.dr-sign.k1{right:30px}.dr-sign.bye{opacity:0}
  .dr-sign .media{width:100%;height:100%}
  .dr-scene.alive .dr-tree{animation:yzWob 2.4s ease-in-out}
  .dr-btn{position:absolute;width:225px;height:300px;border-radius:44px;background:#fff;border:9px solid var(--kB);display:flex;flex-direction:column;align-items:center;justify-content:center;
    cursor:pointer;box-shadow:0 12px 0 var(--kD),0 20px 28px rgba(0,0,0,.2);animation:dropIn .45s cubic-bezier(.2,1.5,.4,1) backwards;transition:scale .2s,opacity .3s,filter .3s}
  .dr-btn.b0{left:1095px;top:190px}.dr-btn.b1{left:1345px;top:190px}.dr-btn.b2{left:1095px;top:540px}.dr-btn.b3{left:1345px;top:540px}
  @media (hover:hover){.dr-btn:hover{scale:1.04}}
  .dr-btn .media{width:190px;height:190px;flex:0 0 190px;border-radius:30px;overflow:hidden}
  .dr-btn .media img{object-fit:cover}
  .dr-btn .bq-lab{font-size:46px;margin-top:6px}
  .dr-btn.ok{scale:1.06;box-shadow:0 0 0 12px #22c55e,0 0 50px rgba(125,255,170,.9)}
  .dr-btn.bad{animation:badShake .5s}
  .dr-btn.bye{opacity:0;scale:.7}

  /* ter — Savatga ter */
  .tr-scene{position:absolute;inset:0;overflow:visible;z-index:3}
  .tr-it{position:absolute;width:190px;height:190px;translate:-50% -50%;z-index:6;cursor:pointer;touch-action:none}
  .tr-sw{width:100%;height:100%;display:flex;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,.82);
    box-shadow:0 0 0 7px rgba(255,255,255,.55),0 14px 26px rgba(0,0,0,.22);animation:trSway 2.2s ease-in-out infinite alternate}
  .tr-sw .media{width:160px;height:160px}
  @keyframes trSway{from{rotate:-9deg}to{rotate:9deg}}
  .tr-it.no .tr-sw{background:#ffd4d4;box-shadow:0 0 0 9px #ff6b6b;animation:badShake .5s}
  .tr-it.bye{transition:opacity .4s,scale .4s;opacity:0;scale:.5}
  .tr-it.inb{width:120px;height:120px;z-index:1}
  .tr-it.inb .tr-sw{animation:none;background:none;box-shadow:none}
  .tr-it.inb .tr-sw .media{width:118px;height:118px}
  .tr-bask{position:absolute;left:620px;top:560px;width:340px;height:340px;z-index:4;pointer-events:none}
  .tr-bask.in{animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .tr-bask.yay .tr-bimg{animation:trJump .45s}
  @keyframes trJump{40%{scale:1.08 .9}70%{scale:.96 1.06}}
  .tr-pile{position:absolute;inset:0;z-index:1}
  .tr-bimg{position:absolute;left:0;bottom:30px;width:340px;z-index:2;filter:drop-shadow(0 14px 18px rgba(0,0,0,.3));transform-origin:50% 100%}
  .tr-tag{position:absolute;left:50%;bottom:-12px;translate:-50% 0;z-index:3;display:flex;align-items:center;gap:10px;padding:6px 26px 6px 8px;border-radius:60px;background:#fff;
    border:6px solid var(--kB);box-shadow:0 8px 0 var(--kD);white-space:nowrap}
  .tr-tag .media{width:80px;height:80px;border-radius:50%;overflow:hidden}
  .tr-tag b{font:700 46px var(--font);color:var(--kD)}

  /* fasl4 — Har faslda o‘z ishi */
  .f4-scene{position:absolute;inset:0;z-index:3}
  .f4-tree{position:absolute;transform-origin:50% 100%;pointer-events:none;filter:drop-shadow(0 18px 14px rgba(0,0,0,.18))}
  .f4-tree.shake{animation:f4Shake .55s ease-in-out}
  @keyframes f4Shake{20%{rotate:2.6deg}45%{rotate:-2.2deg}70%{rotate:1.2deg}}
  .f4-t{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity 1s ease}
  .f4-spot{position:absolute;width:110px;height:110px;translate:-50% -50%;border-radius:50%;border:7px dashed #fff;background:rgba(255,236,140,.55);
    box-shadow:0 0 0 7px rgba(255,190,40,.65),0 0 34px 8px rgba(255,255,200,.95);animation:f4Glow 1.2s ease-in-out infinite alternate;z-index:4}
  .f4-spot.full{opacity:0;transition:opacity .3s}
  .f4-spot.hot{background:rgba(255,236,120,.7);scale:1.2}
  .f4-spot.bye,.f4-tray.bye,.f4-bask.bye,.f4-gul.bye,.f4-bulut.bye,.f4-snow.bye,.f4-part.bye,.f4-leaf.bye{transition:opacity .45s;opacity:0}
  @keyframes f4Glow{from{scale:.9;opacity:.75}to{scale:1.08;opacity:1}}
  .f4-tray{position:absolute;left:40px;top:230px;width:300px;border-radius:44px;background:rgba(255,255,255,.55);border:6px solid rgba(255,255,255,.9);
    box-shadow:0 14px 30px rgba(0,0,0,.2);backdrop-filter:blur(3px);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .f4-ti{position:absolute;width:130px;height:130px;display:flex;align-items:center;justify-content:center;z-index:5;cursor:grab;
    animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .f4-ti img{max-width:118px;max-height:118px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25));pointer-events:none}
  .f4-ti.bad{animation:badShake .5s}
  .f4-gul,.f4-olma,.f4-leaf,.f4-part,.f4-gh,.f4-bulut,.f4-fly{position:absolute;translate:-50% -50%;pointer-events:none;user-select:none}
  .f4-gul{z-index:6;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}
  .f4-gul.on{animation:f4Pop .4s cubic-bezier(.2,1.6,.4,1)}
  @keyframes f4Pop{from{scale:.5}}
  .f4-olma{z-index:6;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 6px 5px rgba(0,0,0,.3));animation:f4Grow .5s cubic-bezier(.2,1.6,.4,1) backwards,f4Swing 2.4s ease-in-out infinite alternate;transform-origin:50% 0}
  .f4-olma.lock{animation:none;pointer-events:none}
  .f4-pile .f4-olma{width:84px!important}
  @keyframes f4Grow{from{scale:0}}
  @keyframes f4Swing{from{rotate:-6deg}to{rotate:6deg}}
  .f4-bask{position:absolute;height:300px;translate:-50% -50%;z-index:5}
  .f4-bask img{position:absolute;left:0;bottom:0;width:100%;z-index:2;filter:drop-shadow(0 14px 16px rgba(0,0,0,.3));transform-origin:50% 100%}
  .f4-bask.yay img{animation:trJump .45s}
  .f4-bask.hot img{filter:drop-shadow(0 0 24px #fff59d)}
  .f4-pile{position:absolute;inset:0;z-index:1}
  .f4-hit{position:absolute;z-index:6;cursor:pointer;border-radius:50%}
  .f4-hit i{position:absolute;left:50%;top:55%;font-size:110px;font-style:normal;animation:f4Tap 1s ease-in-out infinite;pointer-events:none}
  .f4-hit.used i{display:none}
  @keyframes f4Tap{50%{translate:0 -24px;scale:1.1}}
  .f4-leaf{z-index:7;filter:drop-shadow(0 4px 3px rgba(0,0,0,.2))}
  .f4-bulut{z-index:8;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 10px 14px rgba(40,70,120,.3));animation:f4Bob 3s ease-in-out infinite alternate}
  .f4-bulut.puff{animation:f4Puff .45s}
  @keyframes f4Bob{to{translate:-50% calc(-50% + 18px)}}
  @keyframes f4Puff{40%{scale:1.15 .88}70%{scale:.95 1.08}}
  .f4-fl{position:absolute;z-index:7;font-style:normal;font-size:34px;color:#fff;text-shadow:0 0 6px #7fb2ff;pointer-events:none}
  .f4-snow{position:absolute;inset:-130px 0 0 0;overflow:hidden;pointer-events:none;z-index:7}
  .f4-sn{position:absolute;top:-60px;font-style:normal;color:#fff;text-shadow:0 0 6px #8fb8ff;animation:f4Fall 8s linear infinite}
  @keyframes f4Fall{to{transform:translate(60px,1180px) rotate(360deg)}}
  .f4-gh{z-index:4;filter:brightness(0) invert(1) drop-shadow(0 0 2px #7fa6d8);opacity:.42}
  .f4-gh.cur{opacity:.8;animation:f4Glow2 .9s ease-in-out infinite alternate}
  .f4-gh.hot{opacity:1}
  @keyframes f4Glow2{from{filter:brightness(0) invert(1) drop-shadow(0 0 4px #ffe066)}to{filter:brightness(0) invert(1) drop-shadow(0 0 22px #ffd43b)}}
  .f4-part{z-index:5;filter:drop-shadow(0 6px 6px rgba(0,0,0,.2))}
  .f4-part.on{animation:f4Pop .4s cubic-bezier(.2,1.6,.4,1)}
  .sm-ok .f4-part{animation:f4Wig 1s ease-in-out 2}
  @keyframes f4Wig{25%{rotate:-4deg}75%{rotate:4deg}}
  .f4-fly{z-index:9}
  .f4-fly.bug{animation:f4Buzz .3s linear infinite alternate}
  @keyframes f4Buzz{to{translate:-50% -56%}}
  .f4-scene.alive .f4-tree{animation:yzWob 2.4s ease-in-out}
  .f4-cap{left:760px!important;bottom:40px!important}
  /* manzara — Manzara yasaymiz */
  .mz-scene{position:absolute;left:400px;top:80px;width:1120px;height:560px;border-radius:50px;overflow:hidden;border:10px solid #fff;box-shadow:0 0 0 8px #e3871b,0 14px 0 8px #b8650c,0 26px 40px rgba(0,0,0,.25);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .mz-sky{position:absolute;inset:0;background:linear-gradient(#5fbdf7,#c9ecff 55%)}
  .mz-kech .mz-sky{background:linear-gradient(#7e8ff0,#f9a77d 55%,#ffd59a)}
  .mz-hill{position:absolute;border-radius:50%}
  .mz-hill.h1{left:-200px;right:-100px;top:250px;height:600px;background:linear-gradient(#9be07a,#5db343)}
  .mz-hill.h2{left:420px;right:-300px;top:300px;height:600px;background:linear-gradient(#86d465,#4ea238)}
  .mz-slot{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:26px}
  .mz-slot .media{width:100%;height:100%}
  .mz-slot.want{border:6px dashed #fff;background:rgba(255,236,150,.55);animation:bump 1.1s ease-in-out infinite;z-index:900!important}
  .mz-slot.want:before{content:'?';font:700 70px var(--font);color:#fff;-webkit-text-stroke:8px rgba(0,0,0,.2);paint-order:stroke fill}
  .mz-slot.full{border:0;background:none;animation:mzIn .5s cubic-bezier(.2,1.6,.4,1)}
  .mz-slot.full:before{content:none}
  @keyframes mzIn{0%{scale:.6}100%{scale:1}}
  .mz-fly{position:absolute;z-index:30;transition:all .7s cubic-bezier(.5,0,.3,1);filter:drop-shadow(0 12px 10px rgba(0,0,0,.3))}
  .mz-fly .media{width:100%;height:100%}
  .mz-cap{bottom:24px;z-index:1000}
  .mz-scene.alive .mz-bulut,.mz-scene.alive .mz-kamalak{animation:mzDrift 3s ease-in-out infinite alternate}
  @keyframes mzDrift{to{translate:50px 0}}
  .mz-scene.alive .mz-quyosh{animation:mzSun 4s linear infinite}
  @keyframes mzSun{to{rotate:360deg}}
  .mz-scene.alive .mz-gul,.mz-scene.alive .mz-daraxt,.mz-scene.alive .mz-ormon,.mz-scene.alive .mz-maysa{transform-origin:50% 100%;animation:mzSway 1.2s ease-in-out infinite alternate}
  @keyframes mzSway{from{rotate:-4deg}to{rotate:4deg}}
  .mz-scene.alive .mz-daryo,.mz-scene.alive .mz-kol{animation:mzShine 1s ease-in-out infinite alternate}
  @keyframes mzShine{to{filter:brightness(1.2) saturate(1.2)}}
  .mz-bird{position:absolute;font-size:60px;z-index:950;left:-80px;animation:mzBird 3.4s linear forwards}
  .mz-bird.b0{top:60px}.mz-bird.b1{top:330px;animation-delay:.6s;font-size:52px}.mz-bird.b2{top:150px;animation-delay:1.2s;font-size:44px}
  @keyframes mzBird{0%{translate:0 0}50%{translate:600px -40px}100%{translate:1260px 10px}}
  /* yozuvsiz rejim (data.js noText:true) — o‘qiy olmaydigan bolalar: faqat rasm va ovoz */
  .notext .bq-name,.notext .bq-num,.notext .bq-ttl,.notext .aj-lab b,.notext .bq-lab{display:none}
  .notext .bq-card{padding-top:56px}
  .task.bq-spk{display:flex;justify-content:center;top:-6px}
  .task.bq-spk .spk{width:120px;height:120px}
  .task.bq-spk .spk svg{width:64px;height:64px}
  .notext .aj-lab i{font-style:normal;font-size:84px}
  /* bog — Sehrli bog‘ */
  .bg-scene{position:absolute;left:180px;top:118px;width:1360px;height:680px;border-radius:56px;overflow:hidden;border:10px solid #fff;
    box-shadow:0 0 0 8px #e3871b,0 14px 0 8px #b8650c,0 26px 40px rgba(0,0,0,.25);animation:dropIn .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .bg-scene .mz-sky,.bg-scene .mz-hill{filter:saturate(calc(.15 + var(--life)*.85)) brightness(calc(.82 + var(--life)*.18));transition:filter 1.2s}
  .bg-scene .mz-hill.h1{top:300px;height:720px}
  .bg-scene .mz-hill.h2{left:510px;top:365px;height:720px}
  .bg-o{position:absolute;display:flex;align-items:center;justify-content:center;cursor:pointer}
  .bg-o .media{width:100%;height:100%}
  .bg-o.sleep{filter:grayscale(1) contrast(.75) brightness(1.18);opacity:.62;animation:bgZz 2.6s ease-in-out infinite}
  .bg-o.sleep:after{content:'💤';position:absolute;right:4%;top:-6%;font-size:40px;animation:bgZ 2.2s ease-in-out infinite}
  @keyframes bgZz{50%{scale:1.05}}
  @keyframes bgZ{0%,100%{translate:0 0;opacity:.4}50%{translate:10px -14px;opacity:1}}
  @media (hover:hover){.bg-o.sleep:hover{opacity:.85}}
  .bg-o.bad{animation:badShake .5s}
  .bg-o.wake{filter:none;opacity:1;transition:filter .6s,opacity .6s}
  .bg-o.pop{animation:bgPop .8s cubic-bezier(.2,1.6,.4,1)}
  @keyframes bgPop{0%{scale:.6}60%{scale:1.18}100%{scale:1}}
  .bg-o.grow{transform-origin:50% 100%;animation:bgGrow 1s cubic-bezier(.2,1.5,.4,1)}
  @keyframes bgGrow{0%{scale:1 .05}70%{scale:1 1.12}100%{scale:1 1}}
  .bg-o.rise{animation:bgRise 1s cubic-bezier(.2,1.4,.4,1)}
  @keyframes bgRise{0%{translate:0 140px;opacity:.3}100%{translate:0 0;opacity:1}}
  .bg-o.wipe{animation:bgWipe 1.1s ease-out}
  @keyframes bgWipe{0%{clip-path:inset(0 100% 0 0)}100%{clip-path:inset(0 0 0 0)}}
  .bg-o.float{animation:bgFloat 1s cubic-bezier(.2,1.3,.4,1)}
  @keyframes bgFloat{0%{translate:-220px 0;opacity:.3}100%{translate:0 0;opacity:1}}
  .bg-o.drop{animation:bgDrop .8s cubic-bezier(.3,1.6,.5,1)}
  @keyframes bgDrop{0%{translate:0 -160px}100%{translate:0 0}}
  .bg-rain{position:absolute;height:240px;z-index:899;pointer-events:none}
  .bg-rain i{position:absolute;top:0;width:8px;height:30px;border-radius:6px;background:linear-gradient(rgba(70,160,255,0),#3d9cff);animation:bgDropF .7s linear 3}
  @keyframes bgDropF{0%{translate:0 0;opacity:0}20%{opacity:1}100%{translate:0 230px;opacity:0}}
  .bg-glow{position:absolute;width:420px;height:420px;margin:-210px;border-radius:50%;background:radial-gradient(rgba(255,230,120,.75),rgba(255,230,120,0) 65%);z-index:1;pointer-events:none;animation:bgGlow 2.4s ease-in-out infinite}
  @keyframes bgGlow{50%{scale:1.15;opacity:.7}}
  .bg-scene.alive .bg-bulut,.bg-scene.alive .bg-kamalak{animation:mzDrift 3s ease-in-out infinite alternate}
  .bg-scene.alive .bg-quyosh .media{animation:mzSun 5s linear infinite}
  .bg-scene.alive .bg-gul,.bg-scene.alive .bg-daraxt,.bg-scene.alive .bg-ormon,.bg-scene.alive .bg-maysa{transform-origin:50% 100%;animation:mzSway 1.2s ease-in-out infinite alternate}
  .bg-scene.alive .bg-daryo,.bg-scene.alive .bg-kol{animation:mzShine 1s ease-in-out infinite alternate}
  @keyframes actDown{0%{transform:translateY(-90px)}60%{transform:translateY(10px) scale(1.04,.94)}100%{transform:none}}/* <M7css> */
  /* ===== 7 mavzu ===== */
  @keyframes m7In{0%{scale:.2;opacity:0}60%{opacity:1}100%{scale:1;opacity:1}}
  .m7-c{position:absolute;translate:-50% -50%;display:flex;align-items:center;justify-content:center;animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards;touch-action:none}
  .m7-c .media img{filter:drop-shadow(0 8px 8px rgba(0,0,0,.25))}
  .m7-c.bad{animation:badShake .5s}
  .m7-c.bye{transition:opacity .4s,scale .4s;opacity:0;scale:.5}
  /* mos */
  .ms-top{position:absolute;left:830px;top:120px;translate:-50% 0;height:380px;display:flex;align-items:center;justify-content:center;gap:20px;padding:0 40px;
    border-radius:60px;background:rgba(255,255,255,.88);border:8px solid #fff;box-shadow:0 14px 0 var(--kD),0 26px 40px rgba(0,0,0,.25);animation:m7In .55s cubic-bezier(.2,1.5,.4,1) backwards;transition:padding .4s}
  .ms-a,.ms-b{width:330px;height:330px;display:flex;align-items:center;justify-content:center}
  .ms-a .media img{animation:wob 3s ease-in-out infinite}
  .ms-b{display:none}
  .ms-top.two .ms-b{display:flex;animation:m7In .5s cubic-bezier(.2,1.5,.4,1)}
  .ms-q{position:absolute;right:-40px;top:-40px;width:110px;height:110px;border-radius:50%;background:#ffd43b;border:7px solid #fff;color:var(--kD);font:700 80px/96px var(--font);text-align:center;
    box-shadow:0 8px 0 #c98a00;animation:bump 1.2s ease-in-out infinite}
  .ms-top.two .ms-q{display:none}
  .ms-cap{position:absolute;left:50%;bottom:-38px;translate:-50% 0;white-space:nowrap;padding:6px 30px;border-radius:40px;background:#22b573;color:#fff;font:700 50px var(--font);border:5px solid #fff}
  .ms-opts{position:absolute;left:120px;right:380px;top:560px;height:330px;display:flex;gap:46px;justify-content:center}
  .ms-opts .card{flex:0 0 330px;animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .ms-opts .card .media{padding:30px 30px 60px}
  .ms-top.bye,.ms-opts.bye{transition:opacity .35s;opacity:0}
  /* sharbat */
  .sb-scene{position:absolute;inset:0;z-index:3}
  .sb-shelf{position:absolute;inset:0}
  .sb-shelf:before{content:'';position:absolute;left:110px;top:200px;width:660px;height:540px;border-radius:60px;background:rgba(255,255,255,.62);border:8px solid rgba(255,255,255,.95);
    box-shadow:0 14px 34px rgba(0,0,0,.18);backdrop-filter:blur(3px)}
  .sb-it{z-index:6;cursor:grab}
  .sb-it:after{content:'';position:absolute;inset:6px;border-radius:50%;background:#fff;box-shadow:0 8px 0 rgba(0,0,0,.08);z-index:-1}
  /* blender: rasm ko‘zgu (scale:-1 1), clip-path lar rasmning o‘z (ko‘zgusiz) koordinatasida */
  .sb-bl{position:absolute;translate:-50% -50%;z-index:4;cursor:pointer;transform-origin:78% 80%;
    transition:rotate .65s cubic-bezier(.45,0,.25,1),transform .65s cubic-bezier(.45,0,.25,1)}
  .sb-bl.tilt{rotate:34deg;transform:translate(-60px,-110px)}
  .sb-bl.bump .sb-img{animation:sbBump .35s ease-out}
  @keyframes sbBump{40%{scale:-1.03 .97}}
  .sb-img{position:absolute;inset:0;width:100%;height:100%;scale:-1 1;z-index:2;filter:drop-shadow(0 18px 16px rgba(0,0,0,.28))}
  .sb-lid{position:absolute;inset:0;z-index:5;transform-origin:22% 12%;transition:translate .38s cubic-bezier(.3,1.4,.5,1),rotate .38s cubic-bezier(.3,1.4,.5,1)}
  .sb-lid img{position:absolute;inset:0;width:100%;height:100%;scale:-1 1;filter:drop-shadow(0 4px 4px rgba(0,0,0,.18))}
  .sb-lid.open{translate:-6px -34px;rotate:-24deg}
  .sb-jar{position:absolute;inset:0;z-index:3;pointer-events:none;
    clip-path:polygon(23.2% 16.8%,92.5% 16.8%,87.2% 23.3%,86.3% 33.9%,84.2% 44.5%,80.1% 55.1%,76% 61.4%,74% 62.6%,38% 62.6%,36.2% 61.4%,32.4% 55.1%,28.2% 44.5%,25.9% 33.9%,24.7% 23.3%)}
  .sb-jar:after{content:'';position:absolute;left:30%;top:21%;width:4.5%;height:34%;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.15));z-index:3}
  .sb-fill{--c:#ffb347;position:absolute;left:-40%;right:-40%;top:63%;bottom:-40%;z-index:1;opacity:.94;transition-property:top,rotate;transition-timing-function:ease-out;
    background:linear-gradient(180deg,color-mix(in srgb,var(--c) 72%,#fff) 0,var(--c) 14%,color-mix(in srgb,var(--c) 82%,#000) 70%)}
  .sb-fill:before{content:'';position:absolute;left:0;right:0;top:-8px;height:16px;border-radius:50%;background:color-mix(in srgb,var(--c) 55%,#fff)}
  .sb-fill.foam:before{top:-12px;height:24px;background:radial-gradient(circle at 45% 40%,#fff 0 5px,transparent 6px),radial-gradient(circle at 55% 60%,#fff 0 4px,transparent 5px),
    radial-gradient(circle at 50% 30%,rgba(255,255,255,.9) 0 6px,transparent 7px),color-mix(in srgb,var(--c) 35%,#fff)}
  .sb-swirl{position:absolute;left:50%;top:0;width:340px;aspect-ratio:1;translate:-50% -30%;border-radius:50%;filter:blur(16px) saturate(1.15);opacity:0;transition:opacity .6s}
  .sb-swirl.go{animation:sbSw .45s linear infinite}
  @keyframes sbSw{to{rotate:360deg}}
  .sb-bub{position:absolute;bottom:42%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:inset -2px -2px 0 rgba(255,255,255,.4)}
  .sb-in{position:absolute;inset:0;z-index:2;transform-origin:56% 47%}
  .sb-pc{position:absolute;width:30%;translate:-50% -50%;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25))}
  .sb-spout{position:absolute;left:97%;top:15%;width:2px;height:2px}
  .sb-btn{position:absolute;left:55%;bottom:9%;width:25%;aspect-ratio:1;translate:-50% 0;border-radius:50%;border:0;background:transparent;z-index:6;cursor:pointer}
  .sb-btn.hint{box-shadow:0 0 0 8px rgba(255,255,255,.9),0 0 40px 12px #9dff6b;animation:bump .9s ease-in-out infinite}
  .sb-btn.on{box-shadow:0 0 30px 10px #b6ff7a}
  .sb-bl.run{animation:sbRun .1s linear infinite}
  @keyframes sbRun{0%{translate:-50% -50%}25%{translate:calc(-50% - 4px) calc(-50% + 2px)}75%{translate:calc(-50% + 4px) calc(-50% - 2px)}}
  .sb-order{position:absolute;left:1060px;top:105px;translate:-50% 0;display:flex;gap:14px;padding:14px 22px;border-radius:40px;background:#fff;border:6px solid var(--kB);box-shadow:0 8px 0 var(--kD);z-index:5}
  .sb-order.in{animation:m7In .5s cubic-bezier(.2,1.5,.4,1)}
  .sb-om{position:relative;width:90px;height:90px;opacity:.55}
  .sb-om.ok{opacity:1}
  .sb-om.ok:after{content:'✓';position:absolute;right:-10px;bottom:-8px;width:44px;height:44px;border-radius:50%;background:#22b573;color:#fff;border:4px solid #fff;font:700 28px/36px var(--font);text-align:center}
  /* oqim va tomchilar */
  .sb-stream{--c:#ffb347;position:absolute;width:20px;translate:-50% 0;z-index:7;border-radius:10px 10px 8px 8px;pointer-events:none;
    background:linear-gradient(90deg,color-mix(in srgb,var(--c) 85%,#000) 0,var(--c) 35%,color-mix(in srgb,var(--c) 55%,#fff) 55%,var(--c) 75%,color-mix(in srgb,var(--c) 85%,#000) 100%);
    animation:sbWob .18s ease-in-out infinite alternate}
  @keyframes sbWob{to{width:16px}}
  .sb-drop{position:absolute;width:13px;height:13px;border-radius:50%;z-index:8;pointer-events:none;box-shadow:inset -2px -3px 0 rgba(0,0,0,.12)}
  /* stakan: suyuqlik stakan ichi shaklida */
  .sb-gl,.sb-cup{position:absolute;translate:-50% -50%;z-index:6;animation:m7In .45s cubic-bezier(.2,1.5,.4,1) backwards}
  .sb-gimg{position:absolute;inset:0;width:100%;height:100%;z-index:2;filter:drop-shadow(0 10px 10px rgba(0,0,0,.2))}
  .sb-gjar{position:absolute;inset:0;z-index:3;clip-path:polygon(5.5% 8.5%,94.5% 8.5%,82% 82.5%,17% 82.5%)}
  .sb-gjar:after{content:'';position:absolute;left:14%;top:14%;width:7%;height:58%;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.1));rotate:-6deg}
  .sb-gfill{--c:#ffb347;position:absolute;left:-10%;right:-10%;top:83%;bottom:0;opacity:.94;
    background:linear-gradient(180deg,color-mix(in srgb,var(--c) 70%,#fff) 0,var(--c) 12%,color-mix(in srgb,var(--c) 85%,#000) 100%)}
  .sb-gfill:before{content:'';position:absolute;left:0;right:0;top:-6px;height:12px;border-radius:50%;background:color-mix(in srgb,var(--c) 55%,#fff)}
  .sb-gfill.foam:before{top:-9px;height:18px;background:radial-gradient(circle at 40% 40%,#fff 0 4px,transparent 5px),radial-gradient(circle at 60% 55%,#fff 0 3px,transparent 4px),color-mix(in srgb,var(--c) 35%,#fff)}
  .sb-garn{position:absolute;inset:0;z-index:4;pointer-events:none}
  .sb-straw{position:absolute;left:58%;top:-26%;width:7%;height:72%;border-radius:8px;rotate:16deg;z-index:-1;
    background:repeating-linear-gradient(180deg,#ff4d6d 0 12%,#fff 12% 24%);box-shadow:inset -3px 0 0 rgba(0,0,0,.12);animation:sbIn .45s cubic-bezier(.2,1.5,.4,1) backwards .1s}
  .sb-slice{position:absolute;left:-14%;top:-6%;width:48%;rotate:-18deg;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25));animation:sbIn .45s cubic-bezier(.2,1.5,.4,1) backwards .3s}
  @keyframes sbIn{from{scale:0;opacity:0}}
  .sb-gl.bye{transition:opacity .4s;opacity:0}
  .sb-done{position:absolute;left:130px;top:790px;display:flex;gap:22px;z-index:4}
  .sb-cup{position:relative;translate:none;width:80px;aspect-ratio:281/416}

  .m7-c.hint,.ik-bin.hint,.pz-bed.hint{animation:m7Hint .8s ease-in-out infinite}
  @keyframes m7Hint{50%{filter:drop-shadow(0 0 22px #fff59d) brightness(1.12);scale:1.07}}
  /* ikki */
  .ik-scene{position:absolute;inset:0;z-index:3}
  .ik-scene.bye{transition:opacity .35s;opacity:0}
  .ik-bin{position:absolute;top:500px;height:400px;border-radius:50px;background:rgba(255,255,255,.75);border:8px solid #fff;box-shadow:0 14px 0 var(--kD),0 26px 40px rgba(0,0,0,.22);
    cursor:pointer;animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards;overflow:visible}
  .ik-bin.hot{background:rgba(255,250,200,.95)}
  .ik-bin.yay{animation:trJump .45s}
  .ik-bin.bad{animation:badShake .5s}
  .ik-im{position:absolute;left:18px;right:18px;top:18px;bottom:96px;border-radius:36px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#fff}
  .ik-im img{width:100%;height:100%;object-fit:cover}
  .ik-im img.fit{object-fit:contain;padding:14px;box-sizing:border-box}
  .ik-lab{position:absolute;left:0;right:0;bottom:16px;text-align:center}
  .ik-lab b{font:700 54px var(--font);color:var(--kD)}
  .ik-pile{position:absolute;left:0;right:0;top:0;height:0;z-index:3}
  .ik-it{position:absolute;width:110px;height:110px;translate:-50% -50%;animation:m7In .35s backwards}
  .ik-card{position:absolute;left:830px;top:250px;width:290px;height:290px;translate:-50% -50%;border-radius:50%;background:#fff;border:8px solid var(--kB);
    box-shadow:0 12px 0 var(--kD),0 22px 30px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;z-index:6;animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards;cursor:grab}
  .ik-card .media img{animation:wob 3s ease-in-out infinite}
  .ik-card.in{transition:scale .3s;scale:.4}
  /* poliz */
  .pz-scene{position:absolute;inset:0;z-index:3}
  .pz-bed{position:absolute;width:300px;height:300px;translate:-50% -50%;cursor:pointer;animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards}
  .pz-bed.bad{animation:badShake .5s}
  .pz-mnd{position:absolute;left:0;bottom:0;width:300px;z-index:2;pointer-events:none;filter:drop-shadow(0 10px 8px rgba(0,0,0,.25))}
  .pz-veg{position:absolute;left:50%;bottom:55px;width:190px;height:190px;translate:-50% 0;z-index:1;transform-origin:50% 100%;animation:pzSway 2.4s ease-in-out infinite alternate;transition:bottom .45s cubic-bezier(.2,1.4,.4,1)}
  @keyframes pzSway{from{rotate:-5deg}to{rotate:5deg}}
  .pz-veg.up{bottom:190px;animation:none}
  .pz-veg.fly{bottom:auto;translate:-50% -50%;z-index:9;animation:none;transition:none}
  .pz-veg.inb{width:120px;height:120px;z-index:1}
  .pz-bask{position:absolute;width:340px;height:230px;translate:-50% -50%;z-index:4;pointer-events:none}
  .pz-bask>img{position:absolute;left:0;bottom:0;width:100%;z-index:2;filter:drop-shadow(0 14px 14px rgba(0,0,0,.3))}
  .pz-bask.yay>img{animation:trJump .45s}
  .pz-pile{position:absolute;inset:0;z-index:3}
  /* boya */
  .by-scene{position:absolute;inset:0;z-index:3}
  .by-scene:before{content:'';position:absolute;left:100px;top:180px;width:1460px;height:520px;border-radius:60px;background:rgba(255,255,255,.7);border:8px solid #fff;box-shadow:0 18px 40px rgba(0,0,0,.18)}
  .by-o{position:absolute;width:240px;height:240px;translate:-50% -50%;animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards;transition:scale .3s}
  .by-o>div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
  .by-grey{filter:grayscale(1) brightness(1.25) contrast(.75);opacity:.9}
  .by-col{clip-path:circle(0% at 50% 50%);transition:clip-path .9s ease-out}
  .by-o.done .by-col{clip-path:circle(75% at 50% 50%)}
  .by-o.cur{scale:1.12}
  .by-o.cur:before{content:'';position:absolute;inset:-18px;border-radius:50%;border:8px dashed #ffb300;animation:f4Glow 1s ease-in-out infinite alternate}
  .by-o.hot{filter:drop-shadow(0 0 26px #fff59d)}
  .by-scene.alive .by-o{animation:wob 2.4s ease-in-out infinite}
  .by-p{z-index:6;cursor:grab}
  .by-p .media img{filter:drop-shadow(0 6px 6px rgba(0,0,0,.3))}
  .by-fly{z-index:9;animation:none}
  /* boqish */
  .bo-scene{position:absolute;inset:0;z-index:3}
  .bo-scene.bye{transition:opacity .35s;opacity:0}
  .bo-an{position:absolute;width:320px;height:320px;translate:-50% -50%;cursor:pointer;animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards;display:flex;align-items:center;justify-content:center}
  .bo-an .media img{filter:drop-shadow(0 12px 10px rgba(0,0,0,.25))}
  .bo-an.hot{filter:drop-shadow(0 0 26px #fff59d)}
  .bo-an.no{animation:badShake .5s}
  .bo-an.yum{animation:boYum .35s ease-in-out 3}
  @keyframes boYum{50%{scale:1.06 .94}}
  .bo-bub{position:absolute;z-index:5;right:-30px;top:-70px;width:120px;height:120px;border-radius:50%;background:#fff;border:6px solid var(--kB);display:flex;align-items:center;justify-content:center;
    box-shadow:0 8px 0 var(--kD);animation:bump 1.4s ease-in-out infinite}
  .bo-bub b{font:700 72px var(--font);color:var(--kD)}
  .bo-bub.ok{animation:m7In .4s;border-color:#22b573;box-shadow:0 8px 0 #157a4c}
  .bo-cap{position:absolute;left:50%;bottom:-70px;translate:-50% 0;white-space:nowrap;padding:6px 22px;border-radius:30px;background:#fff;color:var(--kD);font:700 38px var(--font);box-shadow:0 6px 0 rgba(0,0,0,.15)}
  .bo-f{z-index:6;cursor:grab;border-radius:50%;background:rgba(255,255,255,.85);border:6px solid #fff;box-shadow:0 10px 0 rgba(0,0,0,.12)}
  .bo-f.sel{box-shadow:0 0 0 8px #ffd43b,0 0 30px #fff59d;scale:1.1}
  .bo-f.eat{transition:scale .3s,opacity .3s;scale:.2;opacity:0}
  /* yoqoldi */
  .yq-scene{position:absolute;inset:0;z-index:3}
  .yq-an{z-index:4}
  .yq-an.hide{visibility:hidden}
  .yq-an.rin{animation:yqRunIn 1.1s cubic-bezier(.25,.8,.4,1) backwards}
  .yq-an.rin .media img,.yq-an.away .media img,.yq-an.back .media img{animation:uyRun .2s ease-in-out infinite}
  .yq-an.away{animation:yqAway 1.2s ease-in forwards}
  .yq-an.back{animation:yqBack 1.3s cubic-bezier(.3,.9,.4,1)}
  .yq-an.hi .media{animation:uyHop .6s cubic-bezier(.3,1.6,.5,1)}
  .yq-dust{position:absolute;width:10px;height:10px;z-index:4;pointer-events:none}
  .yq-dust i{position:absolute;width:90px;height:90px;margin:-45px;border-radius:50%;background:rgba(205,190,155,.9);animation:yqDust 1.6s ease-out infinite}
  .yq-dust i:nth-child(2){left:-60px;top:14px;animation-delay:.25s;scale:.8}
  .yq-dust i:nth-child(3){left:60px;top:10px;animation-delay:.5s;scale:.7}
  @keyframes yqRunIn{0%{transform:translateX(var(--fx))}20%{transform:translateX(calc(var(--fx)*.8)) translateY(-30px)}40%{transform:translateX(calc(var(--fx)*.55))}
    60%{transform:translateX(calc(var(--fx)*.3)) translateY(-30px)}80%{transform:translateX(calc(var(--fx)*.08))}90%{transform:translateY(-22px)}100%{transform:none}}
  @keyframes yqAway{0%{transform:none}15%{transform:translateY(-40px)}100%{transform:translateX(var(--fx))}}
  @keyframes yqBack{0%{transform:translateX(var(--fx))}25%{transform:translateX(calc(var(--fx)*.6)) translateY(-50px)}50%{transform:translateX(calc(var(--fx)*.3))}
    72%{transform:translateX(calc(var(--fx)*.06)) translateY(-50px)}86%{transform:translateY(0) scale(1.08,.92)}100%{transform:none}}
  @keyframes yqDust{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(1.6) translateY(-30px)}}
  .yq-night{position:absolute;inset:-130px 0 0 0;background:radial-gradient(circle at 50% 40%,rgba(20,30,80,.96),rgba(5,8,30,.99));z-index:8;display:flex;align-items:center;justify-content:center;animation:yqIn .6s ease-out backwards}
  .yq-night i{font-size:220px;font-style:normal;animation:bump 1.6s ease-in-out infinite}
  .yq-night.bye{transition:opacity .6s;opacity:0}
  @keyframes yqIn{from{opacity:0}}
  .yq-opts{position:absolute;left:120px;right:380px;top:640px;height:250px;display:flex;gap:40px;justify-content:center;z-index:5}
  .yq-opts .card{flex:0 0 250px;animation:dropIn .6s cubic-bezier(.2,1.5,.4,1) backwards}
  .yq-opts .card .media{padding:20px}
  /* vaziyat */
  .vz-scene{position:absolute;inset:0;z-index:3}
  .vz-card{position:absolute;left:600px;top:500px;width:720px;height:620px;translate:-50% -50%;border-radius:56px;background:#fff;border:10px solid #fff;
    box-shadow:0 16px 0 var(--kD),0 30px 50px rgba(0,0,0,.28);animation:m7In .55s cubic-bezier(.2,1.5,.4,1) backwards;display:flex;align-items:center;justify-content:center}
  .vz-img{max-width:92%;max-height:92%;object-fit:contain}
  .vz-card.hot{box-shadow:0 0 0 12px #ffd43b,0 30px 50px rgba(0,0,0,.28)}
  .vz-card.ok{box-shadow:0 0 0 12px #22c55e,0 16px 0 var(--kD),0 30px 50px rgba(0,0,0,.28)}
  .vz-o{z-index:6;cursor:grab;border-radius:40px;background:rgba(255,255,255,.9);border:7px solid #fff;box-shadow:0 10px 0 var(--kD),0 18px 26px rgba(0,0,0,.2)}
  .vz-o.work{z-index:9;background:transparent;border-color:transparent;box-shadow:none}
  .vz-o.work.swing{animation:vzSwing .45s ease-in-out 4;transform-origin:70% 80%}
  .vz-o.work.hop{animation:vzHop .45s ease-in-out 3}
  @keyframes vzSwing{0%,100%{rotate:0deg}50%{rotate:-35deg}}
  @keyframes vzHop{50%{translate:-50% calc(-50% - 40px)}}
  .vz-cap{position:absolute;left:50%;bottom:-46px;translate:-50% 0;white-space:nowrap;padding:8px 30px;border-radius:40px;background:#22b573;color:#fff;font:700 46px var(--font);border:6px solid #fff;animation:m7In .4s}
  .uy-scene{position:absolute;inset:0;z-index:3}
  .uy-scene.bye{transition:opacity .35s;opacity:0}
  .uy-home{position:absolute;border-radius:46px;border:9px solid #fff;overflow:hidden;background:#cfe9b8;box-shadow:0 14px 0 var(--kD),0 26px 40px rgba(0,0,0,.25);
    animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards;cursor:pointer;transition:filter .2s}
  .uy-home.hot{filter:brightness(1.12) saturate(1.15)}
  .uy-home.yay{animation:trJump .45s}
  .uy-home.hint{animation:m7Hint .8s ease-in-out infinite}
  .uy-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .uy-lab{position:absolute;left:50%;top:14px;translate:-50% 0;padding:4px 30px 8px;border-radius:40px;background:rgba(255,255,255,.92);box-shadow:0 6px 0 rgba(0,0,0,.15);white-space:nowrap}
  .uy-lab b{font:700 46px var(--font);color:var(--kD)}
  .uy-card{position:absolute;left:830px;top:240px;width:260px;height:260px;translate:-50% -50%;border-radius:50%;background:#fff;border:8px solid var(--kB);
    box-shadow:0 12px 0 var(--kD),0 22px 30px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;z-index:7;animation:m7In .5s cubic-bezier(.2,1.5,.4,1) backwards;cursor:grab}
  .uy-card .media img{animation:wob 3s ease-in-out infinite}
  /* uydagi hayvon: left/top — oyoq nuqtasi */
  .uy-an{position:absolute;translate:-50% -100%;z-index:5;pointer-events:none}
  .uy-an.fly{z-index:8}
  .uy-f{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center}
  .uy-f img{max-width:100%;max-height:100%;object-fit:contain;transform-origin:50% 100%;filter:drop-shadow(0 8px 4px rgba(0,0,0,.28))}
  .uy-an.run .uy-f img{animation:uyRun .22s ease-in-out infinite}
  .uy-an.live{animation:uyPace var(--pd,6s) ease-in-out var(--dl,0s) infinite}
  .uy-an.live .uy-f img{animation:uyBob var(--bd,1.3s) ease-in-out var(--dl,0s) infinite}
  .uy-an.hi .uy-f{animation:uyHop .6s cubic-bezier(.3,1.6,.5,1)}
  .uy-an.joy .uy-f{animation:uyHop .6s cubic-bezier(.3,1.6,.5,1) 3}
  @keyframes uyRun{0%,100%{rotate:-6deg}50%{rotate:6deg}}
  @keyframes uyBob{0%,100%{transform:scale(1,1) rotate(0)}30%{transform:scale(1.03,.96) rotate(-3deg)}65%{transform:scale(.98,1.03) rotate(3deg)}}
  @keyframes uyPace{0%,100%{transform:translateX(0)}25%{transform:translateX(26px)}50%{transform:translateX(0)}75%{transform:translateX(-26px)}}
  @keyframes uyHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-70px)}70%{transform:translateY(4px)}}
  .is-ov{position:absolute;pointer-events:none;z-index:2}
  .is-clip{position:absolute;overflow:hidden}
  .is-spr{position:absolute;transition:transform .16s cubic-bezier(.3,1.4,.5,1)}
  .is-spr.out{transition:none}
  .is-tool{z-index:9!important;cursor:grab;touch-action:none;transition:none}
  .is-tool.is-yay{animation:vzHop .45s ease-in-out 3}
  .vz-card.is-bump{animation:isBump .25s}
  @keyframes isBump{40%{transform:translateY(6px) scale(1.01,.985)}}
  .is-ring{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:8px solid #ffd43b;box-shadow:0 0 0 4px #fff;z-index:8;pointer-events:none;animation:isRing 1s ease-out infinite}
  .is-ring.off{display:none}
  @keyframes isRing{0%{transform:scale(.5);opacity:1}100%{transform:scale(1.3);opacity:0}}
  .is-p{position:absolute;width:16px;height:10px;margin:-5px 0 0 -8px;border-radius:3px;z-index:10;pointer-events:none}
  .is-p.dust{width:8px;height:8px;border-radius:50%}
  .is-p.dirt{width:14px;height:12px;border-radius:50%}
  .is-p.dirt.big{width:30px;height:24px;margin:-12px 0 0 -15px;background:#6b4426;translate:-50% -50%}
  .is-p.leaf{width:22px;height:10px;border-radius:50% 0}
  .is-p.hay{width:28px;height:4px}
  .is-p.curl{width:22px;height:22px;border-radius:50%;border:5px solid;box-sizing:border-box}
  .is-cut{position:absolute;width:9px;margin-left:-4px;border-radius:0 0 5px 5px;background:linear-gradient(90deg,#3b2412,#6b4426 50%,#3b2412);transition:height .25s,width .4s,margin .4s}
  .is-cut.done{width:16px;margin-left:-8px}
  .is-crack{position:absolute;inset:0;overflow:visible}
  .is-crack path{fill:none;stroke:#3b2412;stroke-width:7;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .3s,stroke-width .4s}
  .is-crack path.wide{stroke-width:14}
  .is-shine{position:absolute;left:12%;top:30%;width:70%;height:42%;border-radius:40%;opacity:calc(var(--k,0)*.75);transition:opacity .4s;
    background:radial-gradient(closest-side,rgba(255,244,214,.95),rgba(255,236,190,.6) 60%,rgba(255,236,190,0));mix-blend-mode:screen}
  .is-hole{position:absolute;width:34px;height:16px;margin:-8px 0 0 -17px;border-radius:50%;background:#2b190c;opacity:0;transition:opacity .4s}
  .is-hole.on{opacity:.9}
  .is-pit{position:absolute;width:150px;height:62px;translate:-50% -50%;border-radius:50%;background:radial-gradient(#2b190c,#4e3019 60%,#6b4426);
    scale:calc(.25 + var(--k,0)*.85);opacity:calc(var(--k,0)*1.4);transition:scale .4s,opacity .3s}
  .is-pile{position:absolute;width:110px;height:60px;translate:-50% -100%;border-radius:50% 50% 8px 8px / 100% 100% 8px 8px;background:radial-gradient(circle at 50% 80%,#8a5a33,#5b3a1e);
    transform-origin:50% 100%;scale:var(--k,0);transition:scale .4s}
  .is-soil{position:absolute;width:120px;height:48px;translate:-50% -50%;border-radius:50%;background:radial-gradient(#4e3019,rgba(78,48,25,.6) 60%,rgba(78,48,25,0));animation:m7In .35s}
  .is-load{position:absolute;width:150px;height:70px;translate:-50% -100%;border-radius:50% 50% 10px 10px / 100% 100% 10px 10px;
    background:repeating-linear-gradient(70deg,#f7d046 0 6px,#e8b923 6px 10px,#fff07a 10px 13px);transform-origin:50% 100%;scale:var(--k,0);transition:scale .4s}
  .is-clump{position:absolute;left:4%;top:72%;width:70px;height:40px;border-radius:50%;background:repeating-linear-gradient(60deg,#f7d046 0 5px,#e8b923 5px 9px);rotate:-30deg}
/* </M7css> */
/* <M8css> */
  /* --- Musiqa asboblari: uxla, orkestr --- */
  .ux-scene,.ok-scene{position:absolute;inset:0;z-index:3}
  .ux-scene.bye,.ok-scene.bye{transition:opacity .35s;opacity:0}
  .mz-note{position:absolute;z-index:40;pointer-events:none;font-style:normal;color:#7b3fe4;text-shadow:0 3px 0 #fff,0 0 10px #fff;animation:mzNote 2.4s ease-out forwards}
  .ux-it{position:absolute;translate:-50% 0;display:flex;align-items:flex-end;justify-content:center;cursor:pointer;transform-origin:50% 100%}
  .ux-it img{max-width:100%;max-height:100%;object-fit:contain;display:block;filter:drop-shadow(0 8px 6px rgba(0,0,0,.25));transition:filter .6s;pointer-events:none}
  .ux-it.sleep{animation:uxBreath 3s ease-in-out infinite}
  .ux-it.sleep img{filter:grayscale(1) brightness(.8) contrast(.9) drop-shadow(0 8px 6px rgba(0,0,0,.2))}
  .ux-z{position:absolute;right:-6px;top:-10px;font-size:46px;animation:uxZ 2s ease-in-out infinite;pointer-events:none}
  .ux-it:not(.sleep) .ux-z{display:none}
  .ux-it.nope{animation:jzNo .5s}
  .ux-it.hint img{filter:grayscale(.4) brightness(1) drop-shadow(0 0 18px #fff36b)}
  .ux-it.awake{animation:uxWake .7s cubic-bezier(.2,1.6,.4,1)}
  .ux-it.joy{animation:uxPlay .5s ease-in-out infinite alternate}
  .ok-an{position:absolute;translate:-50% -50%;transform-origin:50% 100%;animation:dropIn .6s cubic-bezier(.2,1.6,.4,1) backwards}
  .ok-an .ok-body{height:100%;width:auto;display:block;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35));pointer-events:none;transition:filter .4s}
  .ok-an.cur .ok-body{filter:drop-shadow(0 0 26px #fff6a8) drop-shadow(0 12px 10px rgba(0,0,0,.35))}
  .ok-an.cur{animation:okCur 1s ease-in-out infinite alternate}
  .ok-an.hot .ok-body{filter:drop-shadow(0 0 30px #fff36b)}
  .ok-an.no{animation:opNo .6s}
  .ok-an.play{animation:uxPlay .32s ease-in-out infinite alternate}
  .ok-ins{position:absolute;width:190px;height:190px;translate:-50% -50%;z-index:30;pointer-events:none}
  .ok-ins img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 6px rgba(0,0,0,.3))}
  .ok-an>.ok-ins{left:50%;top:62%;width:72%;height:auto;aspect-ratio:1}
  .ok-bub{position:absolute;width:120px;height:96px;translate:-50% -50%;border-radius:50px;background:#fff;border:6px solid var(--kB);display:grid;place-items:center;cursor:pointer;z-index:35;
    box-shadow:0 7px 0 var(--kD),0 12px 20px rgba(0,0,0,.2);animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards}
  .ok-bub::after{content:'';position:absolute;left:14px;bottom:-24px;border:14px solid transparent;border-top:22px solid #fff;rotate:20deg}
  .ok-bub svg{width:52px;height:52px;fill:var(--kB)}
  .ok-scene.show .ok-an .ok-body{filter:drop-shadow(0 0 20px rgba(255,240,160,.9)) drop-shadow(0 12px 10px rgba(0,0,0,.35))}
  @keyframes mzNote{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-220px) translateX(40px) rotate(20deg) scale(1.1);opacity:0}}
  @keyframes uxBreath{50%{transform:scaleY(.97)}}
  @keyframes uxZ{0%,100%{transform:translateY(0);opacity:.9}50%{transform:translateY(-14px);opacity:.5}}
  @keyframes uxWake{0%{transform:scale(1)}40%{transform:translateY(-40px) scale(1.15)}100%{transform:none}}
  @keyframes uxPlay{from{transform:rotate(-4deg) translateY(0)}to{transform:rotate(4deg) translateY(-10px)}}
  @keyframes okCur{to{transform:translateY(-12px)}}
  .jz-card.ok-card{top:790px}

  /* --- Oshxona: oshpaz --- */
  .op-scene{position:absolute;inset:0;z-index:3}
  .op-scene.bye{transition:opacity .35s;opacity:0}
  .op-chef{position:absolute;translate:-50% -50%;transform-origin:50% 100%;animation:dropIn .6s cubic-bezier(.2,1.6,.4,1) backwards}
  .op-chef img{height:100%;width:auto;display:block;filter:drop-shadow(0 14px 10px rgba(0,0,0,.3));pointer-events:none}
  .op-chef.hot img{filter:drop-shadow(0 0 24px #fff36b) drop-shadow(0 14px 10px rgba(0,0,0,.3))}
  .op-chef.no{animation:opNo .6s}
  .op-chef.yay{animation:opYay .6s}
  .op-chef.joy{animation:opYay .6s ease-in-out 3}
  .op-bub{position:absolute;width:150px;height:120px;translate:-50% -50%;border-radius:60px;background:#fff;border:7px solid var(--kB);display:grid;place-items:center;cursor:pointer;
    box-shadow:0 8px 0 var(--kD),0 14px 24px rgba(0,0,0,.2);z-index:5}
  .op-bub::after{content:'';position:absolute;left:18px;bottom:-30px;border:18px solid transparent;border-top:26px solid #fff;rotate:20deg}
  .op-bub svg{width:64px;height:64px;fill:var(--kB)}
  .op-bub.pop{animation:dropIn .5s cubic-bezier(.2,1.6,.4,1)}
  .op-tray{position:absolute;left:1240px;top:735px;width:780px;height:120px;translate:-50% 0;border-radius:24px 24px 60px 60px;
    background:linear-gradient(#c98a4b,#9a5f2b);border:6px solid #6b3e17;box-shadow:0 12px 0 #5a3312,0 22px 30px rgba(0,0,0,.3)}
  .op-it{position:absolute;top:640px;width:200px;height:200px;translate:-50% -50%;border-radius:40px;background:#fff;border:7px solid var(--kB);z-index:6;cursor:grab;
    display:grid;place-items:center;box-shadow:0 10px 0 var(--kD),0 18px 28px rgba(0,0,0,.25);animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards}
  .op-it .media{width:164px;height:164px;display:grid;place-items:center}
  .op-it .media img{max-width:164px;max-height:164px;object-fit:contain}
  .op-it.hint{animation:m7Hint .8s ease-in-out infinite}
  .op-it.fly{background:transparent;border-color:transparent;box-shadow:none;z-index:30;transition:background .3s,border-color .3s}
  .op-it.held{scale:var(--held,.8);transition:scale .3s}
  .op-it.bye{transition:opacity .35s,scale .35s;opacity:0;scale:.3}
  @keyframes opNo{20%,60%{rotate:-5deg}40%,80%{rotate:5deg}}
  @keyframes opYay{40%{transform:translateY(-40px) scale(1.04)}}
  .op-ekran{position:absolute;width:420px;height:420px;translate:-50% -50%;border-radius:40px;background:#f4f7fb;border:12px solid var(--kB);overflow:hidden;z-index:8;display:grid;place-items:center;
    box-shadow:0 12px 0 var(--kD),0 22px 34px rgba(0,0,0,.3);animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards}
  .op-ekran img{width:100%;height:100%;object-fit:contain}

  /* --- Sport: bayram --- */
  .sp-scene{position:absolute;inset:0;z-index:3;touch-action:none}
  .sp-scene>*{position:absolute;translate:-50% -50%}
  .sp-scene img{display:block;width:100%;pointer-events:none}
  .sp-card{height:400px;border-radius:48px;background:#f4f7fb;border:12px solid var(--kB);overflow:hidden;cursor:pointer;box-shadow:0 14px 0 var(--kD),0 26px 34px rgba(0,0,0,.28);
    animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;transition:scale .3s,opacity .3s}
  .sp-card img{height:100%;object-fit:contain}
  .sp-card.hint{animation:m7Hint .8s ease-in-out infinite}
  .sp-card.win{scale:1.12;z-index:5}
  .sp-scene .bye{opacity:0;scale:.3;transition:scale .3s,opacity .3s}
  .sp-item{z-index:20;cursor:grab;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3));touch-action:none}
  .sp-item.lock{pointer-events:none}
  .sp-item.sp-go::before,.sp-swim.sp-go::before{content:'';position:absolute;inset:-34px}
  .sp-item.sp-go img,.sp-swim.sp-go img{animation:spPul .8s ease-in-out infinite}
  .sp-bat{z-index:18;transform-origin:20% 90%;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3));transition:left .6s,top .6s}
  .sp-bat.sw{animation:spSw .4s}
  .sp-scene>.sp-board{translate:none;display:grid;border:18px solid #7a4520;border-radius:18px;box-shadow:0 18px 30px rgba(0,0,0,.35);margin:-18px 0 0 -18px;animation:dropIn .5s backwards}
  .sp-board i{background:#f6e3bd}.sp-board i.q{background:#b5763c}
  .sp-obj{z-index:12;cursor:pointer;transform-origin:50% 100%;transition:rotate .3s cubic-bezier(.3,1.5,.5,1);filter:drop-shadow(0 14px 10px rgba(0,0,0,.3))}
  .sp-obj.osma{transform-origin:50% 0}
  .sp-obj.sp-go img{animation:spPul 1s ease-in-out infinite}
  .sp-obj.shk{animation:spShk .5s}
  .sp-pow{z-index:30;aspect-ratio:1;background:radial-gradient(#fff 20%,#ffd83d 45%,#ff7a1a 70%);clip-path:polygon(50% 0,61% 28%,90% 12%,74% 40%,100% 52%,73% 62%,86% 92%,58% 74%,46% 100%,38% 73%,8% 86%,27% 58%,0 45%,28% 36%,14% 8%,41% 27%);animation:spPow .45s forwards;pointer-events:none}
  .sp-swim{z-index:12;cursor:pointer;animation:spBob 1.6s ease-in-out infinite}
  .sp-drop{aspect-ratio:1;border-radius:50%;background:#dff6ff;border:3px solid #7cc9ee;animation:spDrop .6s ease-out forwards;pointer-events:none;z-index:14}
  .sp-medal{font-size:340px;line-height:1;text-align:center;animation:dropIn .7s cubic-bezier(.2,1.6,.4,1),spBob 1.6s .7s ease-in-out infinite;filter:drop-shadow(0 18px 14px rgba(0,0,0,.3))}
  @keyframes spPul{50%{transform:scale(1.09)}}
  @keyframes spSw{40%{transform:rotate(38deg)}}
  @keyframes spShk{20%{transform:rotate(-13deg)}50%{transform:rotate(9deg)}75%{transform:rotate(-5deg)}}
  @keyframes spPow{from{scale:.2}60%{scale:1.1;opacity:1}to{scale:1.2;opacity:0}}
  @keyframes spBob{50%{transform:translateY(14px)}}
  @keyframes spDrop{to{transform:translate(var(--dx),-70px);opacity:0}}
  .sp-swim::after{content:'';position:absolute;left:4%;right:22%;bottom:-16px;height:46px;border-radius:50%;background:radial-gradient(closest-side,#f2fdff 55%,#9fe6fb 80%,transparent)}
  .sp-scene>.sp-sb{left:40px;top:10px;translate:none;display:flex;align-items:center;gap:14px;padding:10px 18px;border-radius:70px;background:#fff;border:7px solid #ffd23d;box-shadow:0 9px 0 #d99a0b,0 18px 24px rgba(0,0,0,.25);z-index:40;animation:dropIn .5s backwards;pointer-events:none;white-space:nowrap}
  .sp-sb i{width:92px;height:92px;border-radius:50%;background:#bfe2ff center/cover;border:6px solid #2d86f0}
  .sp-sb i.r{background-color:#ffe0c2;border-color:#f0702d}
  .sp-sb b{font:800 66px/1 Fredoka,Nunito,sans-serif;color:#23355c;min-width:46px;text-align:center}
  .sp-sb u{text-decoration:none;font:800 54px/1 Fredoka,sans-serif;color:#8a97b5}
  .sp-sb b.up{animation:spUp .6s cubic-bezier(.2,1.8,.4,1)}
  .sp-hand{font-size:110px;line-height:1;margin:60px 0 0 30px;z-index:60;pointer-events:none;filter:drop-shadow(0 8px 6px rgba(0,0,0,.35))}
  .sp-keep{z-index:11;pointer-events:none;transform-origin:50% 90%;filter:drop-shadow(0 14px 8px rgba(0,0,0,.28))}
  .sp-keep>img{animation:spBob 1.1s ease-in-out infinite}
  .sp-keep.yay{animation:spYay .7s}.sp-keep.no{animation:spShk .6s}.sp-keep.sw{animation:spHit .4s}
  .sp-keep.atk,.sp-obj.fen>img.atk{animation:spAtk .7s}
  .sp-keep.kick{animation:spHit .5s}
  .sp-keep.lunge{animation:spLunge .5s}
  .sp-scene>.sp-arr{height:60px;translate:0 -50%;transform-origin:0 50%;z-index:16;pointer-events:none;background:linear-gradient(90deg,rgba(255,225,77,0),#ffe14d);clip-path:polygon(0 30%,86% 30%,86% 0,100% 50%,86% 100%,86% 70%,0 70%)}
  .sp-item.nudge{animation:spShk .4s}
  .sp-item.in{z-index:10}
  .sp-item.far{scale:.68;transition:scale .5s}.sp-scene .sp-item.far.bye{scale:.2}
  .sp-racket{z-index:21;pointer-events:none;transform-origin:30% 90%;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3))}
  .sp-racket.sw{animation:spSw .35s}
  .sp-mark{aspect-ratio:1;border-radius:50%;border:10px solid #ffe14d;background:rgba(255,240,120,.25);z-index:9;pointer-events:none;animation:spMark 1s linear forwards}
  .sp-obj.sway{animation:spSway 2.4s ease-in-out infinite}
  .sp-obj.fen{cursor:default}.sp-obj.fen.sway{animation:spStep 1.9s ease-in-out infinite}
  .sp-obj.r{pointer-events:none}
  .sp-obj>img.shk{animation:spShk .5s}.sp-obj.osma>img{transform-origin:50% 0}
  .sp-spot{position:absolute;width:130px;height:130px;translate:-50% -50%;border-radius:50%;background:radial-gradient(closest-side,#fff 22%,#ffe14d 26% 56%,#ff5a3c 60% 86%,rgba(255,90,60,.35) 90%);cursor:pointer;z-index:5;box-shadow:0 0 40px #ffe14d;animation:spSpot var(--ms) linear forwards}
  .sp-spot::before{content:'';position:absolute;inset:-34px}
  .sp-item.brd::before{inset:-20px!important}
  .sp-item.brk{animation:spBrk .65s forwards}
  .sp-mat{aspect-ratio:3.4;border-radius:50%;background:radial-gradient(closest-side,#ffd75a 62%,#e5484d 64% 88%,#b5282e 90%);z-index:4;box-shadow:0 12px 0 rgba(0,0,0,.18);pointer-events:none}
  .sp-obj.push img{animation:spPush .25s}
  .sp-swim.rq{z-index:11;pointer-events:none}
  .sp-rope{height:22px;z-index:8;pointer-events:none;background:repeating-linear-gradient(90deg,#ef4a3d 0 56px,#24508a 56px 60px,#fff 60px 116px,#24508a 116px 120px)}
  .sp-cell{aspect-ratio:1;z-index:14;cursor:pointer}
  .sp-cell::after{content:'';position:absolute;inset:34%;border-radius:50%;background:rgba(47,191,91,.75)}
  .sp-cell.sp-go::after{inset:5%;border-radius:22px;background:rgba(255,225,77,.45);border:8px solid #ffe14d;animation:spPul .9s infinite}
  .sp-cell.bad{animation:spShk .4s}
  .sp-dona{z-index:15;pointer-events:none;filter:drop-shadow(0 8px 6px rgba(0,0,0,.35));animation:dropIn .4s backwards}
  .sp-dona svg{display:block;width:100%}.sp-dona.lol{animation:spYay .6s}
  .sp-medal.kubok{font-size:290px;z-index:50}
  @keyframes spUp{40%{scale:1.9;color:#ff7a1a}}
  @keyframes spYay{30%,70%{transform:translateY(-46px)}50%{transform:none}}
  @keyframes spHit{40%{transform:rotate(-14deg) translateX(-22px)}}
  @keyframes spAtk{35%{transform:translateX(-120px) rotate(-6deg)}55%{transform:translateX(-120px)}}
  @keyframes spLunge{35%,55%{transform:translate(var(--hx),var(--hy))}}
  @keyframes spMark{from{scale:1.9;opacity:.35}to{scale:.75;opacity:1}}
  @keyframes spSway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
  @keyframes spStep{0%,100%{transform:translateX(0)}50%{transform:translateX(-70px)}}
  @keyframes spSpot{0%{scale:.3}12%{scale:1.1}20%{scale:1}100%{scale:.5;opacity:.7}}
  @keyframes spBrk{30%{scale:1.35}to{scale:1.5;transform:translateY(260px);opacity:0}}
  @keyframes spPush{50%{transform:translateX(26px) rotate(3deg)}}

  /* --- Milliy taomlar: pishir --- */
  .ps-scene{position:absolute;inset:0;z-index:3;touch-action:none}
  .ps-scene>*{position:absolute;translate:-50% -50%}
  .ps-scene img{display:block;width:100%;pointer-events:none}
  .ps-card{height:370px;border-radius:48px;background:#fff;border:12px solid var(--kB);cursor:pointer;display:grid;place-items:center;box-shadow:0 14px 0 var(--kD),0 26px 34px rgba(0,0,0,.28);
    animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;transition:scale .3s,opacity .3s}
  .ps-card img{width:330px;height:310px;object-fit:contain}
  .ps-card.hint{animation:m7Hint .8s ease-in-out infinite}
  .ps-card.win{scale:1.1;z-index:5}
  .ps-scene .bye{opacity:0;scale:.3;transition:scale .3s,opacity .3s}
  .ps-pot{z-index:5;transform-origin:50% 100%;animation:dropIn .6s cubic-bezier(.2,1.6,.4,1) backwards;filter:drop-shadow(0 18px 12px rgba(0,0,0,.3))}
  .ps-pot.hop{animation:psHop .35s}
  .ps-mini{z-index:7;pointer-events:none}.ps-mini img{max-height:74px;object-fit:contain}
  .ps-tray{left:830px;top:835px;width:820px;height:90px;border-radius:24px 24px 50px 50px;background:linear-gradient(#c98a4b,#9a5f2b);border:6px solid #6b3e17;box-shadow:0 12px 0 #5a3312;z-index:7}
  .ps-mas{z-index:20;cursor:grab;touch-action:none;animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;filter:drop-shadow(0 10px 7px rgba(0,0,0,.3))}
  .ps-mas img{max-height:165px;object-fit:contain}
  .ps-go{cursor:pointer}.ps-go img{animation:spPul .8s ease-in-out infinite}
  .ps-go::before{content:'';position:absolute;inset:-26px}
  .ps-bug{width:60px;height:60px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0));z-index:25;opacity:0;animation:psBug 1.8s ease-out;pointer-events:none}
  .ps-dish,.ps-fin{z-index:30;filter:drop-shadow(0 18px 14px rgba(0,0,0,.35))}
  .ps-dish{animation:psDish .8s cubic-bezier(.2,1.5,.4,1) both}
  .ps-fin{animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards}
  @keyframes psHop{40%{transform:scale(1.05,.95)}70%{transform:scale(.97,1.04)}}
  @keyframes psYel{25%,75%{transform:rotate(-24deg)}50%{transform:rotate(20deg)}}
  @keyframes psBug{0%{opacity:0;transform:scale(.6)}25%{opacity:1}100%{opacity:0;transform:translateY(-230px) scale(2.6)}}
  @keyframes psDish{from{scale:.1;transform:translateY(60px)}}
  .ps-tag{width:230px;padding:10px 10px 14px;border-radius:34px;background:#fff;border:8px solid #ffd23d;box-shadow:0 10px 0 #d99a0b,0 18px 22px rgba(0,0,0,.25);animation:dropIn .5s backwards;pointer-events:none;z-index:4}
  .ps-tag img{height:150px;object-fit:contain}
  .ps-tag p{margin:10px 0 0;display:flex;justify-content:center;gap:12px}
  .ps-tag i{width:32px;height:32px;border-radius:50%;background:#e3e8f2;border:4px solid #b9c3d8}
  .ps-tag i.hozir{background:#ffe14d;border-color:#e8a20c;animation:spPul .8s infinite}
  .ps-tag i.ok{background:#2fbf5b;border-color:#1d8a3f}
  .ps-ich{width:395px;height:56px;border-radius:50%;z-index:6;scale:0;transition:scale .4s;box-shadow:inset 0 8px 12px rgba(0,0,0,.3)}
  .ps-mini.ps-go{pointer-events:auto;z-index:15}.ps-mini.ps-xom img{max-height:none}
  .ps-mini.qizar{filter:sepia(.75) saturate(2.6) hue-rotate(-12deg) brightness(.86);transition:filter 1.2s}
  .ps-mini.suzar{animation:spBob 1.1s ease-in-out infinite}
  .ps-mas.lock{pointer-events:none}
  .ps-mas.ps-tilim{aspect-ratio:1}.ps-scene .ps-tilim img{position:absolute;inset:0;height:100%;object-fit:contain;animation:none}
  .ps-doska{z-index:4;pointer-events:none;animation:dropIn .45s cubic-bezier(.2,1.5,.4,1) backwards;filter:drop-shadow(0 22px 14px rgba(0,0,0,.3))}
  .ps-cut{z-index:10;aspect-ratio:1.1;filter:drop-shadow(0 10px 6px rgba(0,0,0,.3))}
  .ps-scene .ps-cut img{position:absolute;inset:0;height:100%;object-fit:contain;transition:transform .18s;animation:none}
  .ps-pichoq{z-index:22;pointer-events:none;transform-origin:90% 20%;filter:drop-shadow(0 14px 8px rgba(0,0,0,.35))}
  .ps-pichoq.ur{animation:psUr .2s}
  .ps-xamir{z-index:8;pointer-events:none;filter:drop-shadow(0 8px 5px rgba(0,0,0,.25))}
  .ps-oqlov{z-index:20;filter:drop-shadow(0 14px 8px rgba(0,0,0,.35))}.ps-oqlov.ps-go img{animation:none}
  .ps-scene>.ps-choz{translate:none;z-index:9;pointer-events:none;filter:drop-shadow(0 8px 5px rgba(0,0,0,.25))}
  .ps-uch{z-index:12;touch-action:none;filter:drop-shadow(0 10px 6px rgba(0,0,0,.3))}
  .ps-mas.tugdi{animation:psTug .5s cubic-bezier(.2,1.7,.4,1)}
  .ps-sixcha{height:20px;z-index:9;pointer-events:none}
  .ps-sixcha i{position:absolute;inset:0 -30px 0 0;border-radius:4px 20px 20px 4px;background:linear-gradient(#f2f5fa,#8f9bb0);border:3px solid #4a5568;clip-path:polygon(0 0,96% 0,100% 50%,96% 100%,0 100%)}
  .ps-lid,.ps-mangal,.ps-chomich,.ps-kuza,.ps-tuz{z-index:18;animation:dropIn .5s backwards;filter:drop-shadow(0 12px 8px rgba(0,0,0,.3))}
  .ps-lid{touch-action:none}.ps-lid.lock{pointer-events:none}.ps-lid.dam{animation:psDam .26s infinite}
  .ps-mangal{transform-origin:50% 100%}.ps-mangal.ish{animation:psYel .35s ease-in-out}
  .ps-pot.olov{animation:psOlov .35s}
  .ps-chomich.ps-go img,.ps-kuza.ps-go img,.ps-tuz.ps-go img,.ps-mangal.ps-go img{animation:none}
  .ps-kuza{transform-origin:40% 45%;transition:rotate .25s}
  .ps-suv{width:24px;height:90px;border-radius:14px;background:linear-gradient(90deg,#8fdcff,#e6f8ff,#62c3f2);z-index:17;opacity:0;transition:opacity .15s;pointer-events:none}
  .ps-tuz{rotate:165deg}.ps-tuz.sil{animation:spShk .25s}
  .ps-don{width:12px;height:12px;border-radius:3px;background:#fff;box-shadow:0 0 4px #9fb4d0;z-index:17;animation:psDon .6s ease-in forwards;pointer-events:none}
  .ps-six{z-index:9;transition:filter .4s}.ps-six.agdar{animation:psAgdar .6s}
  .ps-kosa{z-index:12;animation:dropIn .5s backwards;filter:drop-shadow(0 14px 8px rgba(0,0,0,.3))}
  .ps-nur{aspect-ratio:1;z-index:26;border-radius:50%;background:repeating-conic-gradient(rgba(255,231,120,.75) 0 12deg,transparent 12deg 24deg);-webkit-mask:radial-gradient(closest-side,#000 30%,transparent);mask:radial-gradient(closest-side,#000 30%,transparent);animation:spin 14s linear infinite;pointer-events:none}
  .ps-mehmon{z-index:4;animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;pointer-events:none}.ps-mehmon.yay{animation:psMeh .6s}
  .ps-fin{cursor:pointer}.ps-scene.fin .ps-fin.taom>img{filter:drop-shadow(0 0 12px rgba(255,220,80,.95))}
  .ps-fin.boing{animation:psTug .5s cubic-bezier(.2,1.7,.4,1)}
  .ps-fin.choynak{transition:rotate .4s,transform .4s}.ps-fin.choynak.quy{rotate:-32deg;transform:translateY(-70px)}
  .ps-scene>.jz-done{left:830px;top:860px}
  @keyframes psUr{50%{transform:rotate(-16deg) translateY(34px)}}
  @keyframes psTug{0%{transform:scale(.5,1.2)}50%{transform:scale(1.22,.85)}}
  @keyframes psDam{50%{transform:translateY(-12px) rotate(2deg)}}
  @keyframes psOlov{50%{filter:brightness(1.3) drop-shadow(0 -10px 26px #ff9a2e)}}
  @keyframes psDon{to{transform:translateY(50px);opacity:.2}}
  @keyframes psAgdar{50%{transform:translateY(-110px) rotateX(180deg)}}
  @keyframes psMeh{30%,70%{transform:translateY(-26px)}}

  /* --- Transport: yersuv, shoshil --- */
  .ys-scene,.yr-scene{position:absolute;inset:0;z-index:3}
  .ys-scene.bye{opacity:0;transition:opacity .35s}
  .ys-scene img,.yr-scene img{display:block;width:100%;pointer-events:none}
  .ys-zone{position:absolute;left:0;width:1600px;cursor:pointer;border-radius:26px;border:7px dashed transparent;transition:background .2s}
  .ys-zone.hot,.ys-zone:hover{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.85)}
  .ys-zone.hint{animation:ysHint .9s ease-in-out infinite}
  .ys-it{position:absolute;left:1370px;top:350px;width:330px;translate:-50% -50%;z-index:20;cursor:grab;touch-action:none;animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;filter:drop-shadow(0 14px 10px rgba(0,0,0,.3))}
  .ys-it::before{content:'';position:absolute;left:50%;top:50%;width:400px;height:400px;translate:-50% -50%;border-radius:50%;z-index:-1;background:radial-gradient(circle at 34% 28%,#fff 0 10%,rgba(255,255,255,.62) 34%,rgba(186,232,255,.72));border:9px solid #fff}
  .ys-it img{max-height:310px;object-fit:contain}
  .ys-it.ozi{transition:width .5s}.ys-it.ozi::before{display:none}
  .ys-it.lock{pointer-events:none}
  .ys-go{position:absolute;left:0;translate:-50% -50%;z-index:6;pointer-events:none;animation:ysGo linear infinite;filter:drop-shadow(0 9px 6px rgba(0,0,0,.25))}
  .ys-go img{animation:ysBob .5s ease-in-out infinite alternate}
  .ys-go.suv img{animation:ysSuv 1.4s ease-in-out infinite alternate}
  .ys-go.osmon img{animation:ysOsm 1.8s ease-in-out infinite alternate}
  .ys-go.flip img{scale:-1 1}
  @keyframes ysGo{from{left:2210px}to{left:-290px}}
  @keyframes ysBob{to{transform:translateY(-5px)}}
  @keyframes ysSuv{from{transform:rotate(-3deg)}to{transform:translateY(-9px) rotate(3deg)}}
  @keyframes ysOsm{to{transform:translateY(-20px)}}
  @keyframes ysHint{50%{background:rgba(255,240,120,.5);border-color:#ffe14d}}
  .yr-scene>*{position:absolute;translate:-50% -50%}
  .yr-vic{z-index:8;animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3))}
  .yr-vic.olov{transform-origin:50% 100%}.yr-vic.olov img{animation:yrOlov .35s ease-in-out infinite alternate;transform-origin:50% 100%}
  .yr-vic.shosh img{animation:yrShosh .5s linear infinite}
  .yr-go{cursor:pointer}
  .yr-go::before{content:'';position:absolute;left:50%;top:50%;width:118%;min-width:150px;aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:10px dashed #ffe14d;box-shadow:0 0 30px #ffe14d;background:rgba(255,240,120,.2);z-index:-1;animation:spRing 1.4s linear infinite}
  .yr-vic.uch{scale:0;opacity:0;transition:scale .45s,opacity .45s}
  .yr-vic.mit{width:90px!important;transition:width .6s;z-index:30}
  .yr-card{height:210px;border-radius:38px;background:#fff;border:9px solid var(--kB);z-index:20;cursor:pointer;display:grid;place-items:center;box-shadow:0 10px 0 var(--kD),0 18px 28px rgba(0,0,0,.28);
    animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;transition:scale .3s,opacity .3s}
  .yr-card img{width:210px;height:170px;object-fit:contain}
  .yr-card.hint{animation:m7Hint .8s ease-in-out infinite}
  .yr-card.win{scale:1.15}
  .yr-scene .bye{opacity:0;scale:.3}
  .yr-car{z-index:12;filter:drop-shadow(0 14px 9px rgba(0,0,0,.3))}
  .yr-car img{animation:ysBob .16s ease-in-out infinite alternate}
  .yr-car.osmon img{animation:ysOsm 1.2s ease-in-out infinite alternate}
  .yr-car.suv img{animation:ysSuv 1.2s ease-in-out infinite alternate}
  .yr-car.yer.tur img{animation:none}
  .yr-car.hop{animation:opYay .4s}
  .yr-tom{width:26px;height:26px;border-radius:50%;background:#8fdcff;border:4px solid #3a9fe0;z-index:25;pointer-events:none}
  .yr-scene>.yr-yer{translate:none;height:120px;border-radius:30px;z-index:4;transition:width .9s ease-in-out;background:repeating-linear-gradient(#8a5528 0 14px,#6b3f1b 14px 24px,#a56a35 24px 30px);box-shadow:inset 0 0 0 6px #5a3414}
  .yr-nihol,.yr-par{z-index:9;animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards;filter:drop-shadow(0 10px 8px rgba(0,0,0,.28))}
  @keyframes yrOlov{from{transform:scale(1,.92) skewX(-4deg)}to{transform:scale(.95,1.08) skewX(4deg)}}
  @keyframes yrShosh{0%,100%{transform:translate(-26px,0) rotate(-3deg)}50%{transform:translate(26px,-8px) rotate(4deg)}}

  /* --- Uy jihozlari: fonarik, jihozla --- */
  .fn-scene,.jz-scene{position:absolute;inset:0;z-index:3}
  .fn-scene.bye,.jz-scene.bye{transition:opacity .35s;opacity:0}
  .jz-it{position:absolute;translate:-50% -50%}
  .jz-it>img{display:block;width:100%;height:auto;filter:drop-shadow(0 10px 8px rgba(0,0,0,.25));pointer-events:none}
  .jz-it>i{position:absolute;pointer-events:none;font-style:normal}
  .fn-scene .jz-it{cursor:pointer}
  .jz-it.nope{animation:jzNo .5s}
  .jz-it.found{animation:jzFound 1s ease-in-out;z-index:205!important}
  .jz-it.joy{animation:jzJoy .6s ease-in-out 2}
  .jz-it.land{animation:jzLand .45s}
  .fn-dark{position:absolute;left:0;right:0;top:-130px;bottom:0;z-index:200;pointer-events:none;transition:opacity .5s;
    background:radial-gradient(circle at var(--x) calc(var(--y) + 130px),rgba(10,12,40,0) 0,rgba(10,12,40,0) 135px,rgba(8,10,32,.62) 185px,rgba(5,7,24,.95) 250px)}
  .fn-ring{position:absolute;left:var(--x);top:var(--y);width:290px;height:290px;translate:-50% -50%;border-radius:50%;z-index:201;pointer-events:none;transition:opacity .4s;
    box-shadow:0 0 0 5px rgba(255,236,150,.45),0 0 50px 8px rgba(255,226,110,.35),inset 0 0 70px rgba(255,230,120,.35)}
  .fn-scene.lit .fn-dark,.fn-scene.day .fn-dark,.fn-scene.lit .fn-ring,.fn-scene.day .fn-ring{opacity:0}
  .fn-sw{position:absolute;left:1190px;top:330px;width:130px;height:130px;translate:-50% -50%;z-index:210;border-radius:32px;border:8px solid #fff;cursor:pointer;
    background:linear-gradient(#fff0a0,#f5b800);font-size:70px;line-height:1;box-shadow:0 0 40px 12px rgba(255,220,90,.85);animation:m7Hint .8s ease-in-out infinite}
  .fn-sw.on{animation:none;box-shadow:0 0 90px 40px rgba(255,236,140,.9)}
  .jz-spot{position:absolute;translate:-50% -50%;border:7px dashed #fff;border-radius:32px;background:rgba(255,255,255,.45);z-index:150;
    box-shadow:0 0 0 5px rgba(255,180,30,.9),0 0 34px rgba(255,255,255,.95);animation:jzSpot 1.1s ease-in-out infinite}
  .jz-spot.hot{background:rgba(255,236,120,.6)}
  .jz-card{position:absolute;top:855px;width:196px;height:196px;translate:-50% -50%;border-radius:38px;background:#fff;border:7px solid var(--kB);z-index:160;cursor:grab;
    display:grid;place-items:center;box-shadow:0 10px 0 var(--kD),0 18px 28px rgba(0,0,0,.25);animation:dropIn .5s cubic-bezier(.2,1.6,.4,1) backwards}
  .jz-card .media{width:156px;height:156px;display:grid;place-items:center}
  .jz-card .media img{max-width:156px;max-height:156px;object-fit:contain}
  .jz-card.hint{animation:m7Hint .8s ease-in-out infinite}
  .jz-card.dragging{z-index:300;cursor:grabbing}
  .alive .jz-soat{animation:jzTick 1s ease-in-out infinite alternate}
  .alive .jz-parda{transform-origin:50% 0;animation:jzSway 2.4s ease-in-out infinite alternate}
  .alive .jz-changyutgich{animation:jzVac 1.6s ease-in-out infinite alternate}
  .alive .jz-kir{animation:jzHum .16s linear infinite alternate}
  .alive .jz-stol,.alive .jz-stul,.alive .jz-javon,.alive .jz-kitob-javon,.alive .jz-divan,.alive .jz-kreslo{animation:jzBob 1.8s ease-in-out infinite alternate}
  .jz-tv{left:4%;top:4%;width:92%;height:75%;border-radius:8px;overflow:hidden;display:grid;place-items:center;
    background:linear-gradient(120deg,#ff6b9a,#ffd43b,#5fe0a2,#6aa6ff,#c58cff,#ff6b9a);background-size:400% 400%;animation:jzTv 3s linear infinite}
  .jz-tv b{font-size:70px;animation:jzBob 0.5s ease-in-out infinite alternate}
  .jz-drum{left:48%;top:59%;width:58%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;opacity:.8;animation:jzSpin .7s linear infinite;
    background:conic-gradient(rgba(255,255,255,.85) 0 14%,rgba(110,190,255,.55) 14% 50%,rgba(255,255,255,.85) 50% 64%,rgba(110,190,255,.55) 64%)}
  .jz-fire{top:-7%;font-size:46px;translate:-50% 0;animation:jzFire .3s ease-in-out infinite alternate}
  .jz-air{left:15%;width:70%;top:100%;height:12px;border-radius:8px;background:rgba(110,190,255,.95);box-shadow:0 0 10px rgba(110,190,255,.8);animation:jzAir 1.35s linear infinite}
  .jz-snow{font-size:36px;animation:jzAir 1.6s linear infinite}
  .jz-cat{left:60%;top:-16%;font-size:84px;animation:jzBob 1.2s ease-in-out infinite alternate}
  @keyframes jzSpot{50%{scale:1.06;background:rgba(255,255,255,.48)}}
  @keyframes jzNo{20%,60%{rotate:-6deg}40%,80%{rotate:6deg}}
  @keyframes jzFound{30%{transform:scale(1.25)}60%{transform:scale(1.15) rotate(-4deg)}}
  @keyframes jzJoy{50%{transform:translateY(-26px) scale(1.05)}}
  @keyframes jzLand{40%{transform:scale(1.08,.9)}100%{transform:none}}
  @keyframes jzTick{from{rotate:-5deg}to{rotate:5deg}}
  @keyframes jzSway{from{transform:skewX(-3deg)}to{transform:skewX(3deg)}}
  @keyframes jzVac{from{transform:translateX(-60px)}to{transform:translateX(60px)}}
  @keyframes jzHum{from{transform:translateX(-2px)}to{transform:translateX(2px)}}
  @keyframes jzBob{to{transform:translateY(-8px)}}
  @keyframes jzTv{to{background-position:400% 0}}
  @keyframes jzSpin{to{rotate:360deg}}
  @keyframes jzFire{from{transform:scale(1,1)}to{transform:scale(1.15,1.3)}}
  @keyframes jzAir{from{transform:translateY(0);opacity:.95}to{transform:translateY(90px);opacity:0}}
  .jz-feast{animation:jzPop .6s cubic-bezier(.2,1.6,.4,1) backwards}
  .jz-steam{left:50%;top:-30%;width:40px;height:70px;translate:-50% 0;border-radius:50%;border-left:7px solid rgba(255,255,255,.85);filter:blur(1px);animation:jzSteam 1.8s ease-in-out infinite}
  .jz-steam.s2{left:36%;animation-delay:-.9s}
  .jz-tea{left:16%;top:8%;width:68%;height:20%;border-radius:50%;background:radial-gradient(#d9822b,#a4561a);box-shadow:inset 0 3px 6px rgba(0,0,0,.25)}
  .jz-soup{left:10%;top:3%;width:80%;height:22%;border-radius:50%;background:radial-gradient(#ffb347,#e0761f);box-shadow:inset 0 3px 6px rgba(0,0,0,.25)}
  @keyframes jzPop{from{transform:scale(0) translateY(-40px);opacity:0}}
  @keyframes jzSteam{0%{transform:translateY(10px) scaleX(1);opacity:0}30%{opacity:.9}100%{transform:translateY(-60px) scaleX(-1);opacity:0}}
  /* dasturxon: doimiy bezaklar, final (bosiladigan taomlar, choy quyish, ✔) */
  .jz-deco{animation:jzPop .6s cubic-bezier(.2,1.6,.4,1) backwards}
  .jz-tap{cursor:pointer}
  .fin .jz-tap>img{filter:drop-shadow(0 0 10px rgba(255,236,120,.95)) drop-shadow(0 10px 8px rgba(0,0,0,.25))}
  .jz-it.boing{animation:jzBoing .55s cubic-bezier(.2,1.6,.4,1)}
  .jz-it.pour{transform-origin:70% 80%;animation:jzPour 1.4s ease-in-out}
  .jz-stream{position:absolute;width:12px;transform-origin:50% 0;border-radius:6px;background:linear-gradient(#c8742a,#a4561a);z-index:120;pointer-events:none;animation:jzStream 1.3s ease-in-out forwards}
  .jz-it.refill .jz-tea{animation:jzFill .8s ease-out}
  .jz-done{position:absolute;left:830px;top:860px;translate:-50% -50%;width:150px;height:150px;border-radius:50%;background:#2fbf5b;color:#fff;font:900 90px/150px sans-serif;text-align:center;cursor:pointer;z-index:300;
    box-shadow:0 9px 0 #1d8a3f,0 16px 26px rgba(0,0,0,.3);animation:jzPop .6s cubic-bezier(.2,1.6,.4,1) backwards,jzPulse 1.2s ease-in-out .6s infinite alternate}
  @keyframes jzBoing{40%{transform:translateY(-34px) scale(1.12)}100%{transform:none}}
  @keyframes jzPour{20%,80%{transform:rotate(-28deg)}100%{transform:none}}
  @keyframes jzStream{0%{scale:1 0;opacity:1}25%,80%{scale:1 1;opacity:1}100%{scale:1 1;opacity:0}}
  @keyframes jzFill{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}
  @keyframes jzPulse{to{transform:scale(1.08)}}

/* </M8css> */`,
  setup(ctx){pool(ctx);const G=ctx.G;document.documentElement.classList.toggle('notext',!!G.noText);
    if(G.noText){const t0=ctx.task;ctx.task=(text,audio)=>{const t=t0('',audio);t.classList.add('bq-spk');return t}}},
  decor(d){const G=window.GAME;if(G.decor===false)return;for(let i=0;i<6;i++){const c=document.createElement('img');c.className='cl2';c.src='img/bulut.webp';Object.assign(c.style,{top:(Math.random()*900)+'px',width:(180+Math.random()*240)+'px',animationDuration:(35+Math.random()*40)+'s',animationDelay:(-Math.random()*60)+'s'});c.onerror=()=>c.remove();d.appendChild(c)}},
  async level(lv,ctx,i){
    if(lv.bg)ctx.bg(lv.bg);
    await intro(lv,i,ctx);
    const m=document.getElementById('mascot');if(m)m.style.visibility=(lv.type==='play'&&/shar|tush/.test(lv.mode||'shar'))?'hidden':'';
    if(lv.type==='play'||MODES[lv.mode])await MODES[lv.mode||'shar'](lv,ctx);
    else await ({learn,task})[lv.type](lv,ctx);
  }
});
})();
