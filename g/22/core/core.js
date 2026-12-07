/* ============ O'ZBEK O'YINLARI v2 — umumiy dvijok (core.js) ============
   data.js  ->  window.GAME = { title, subject, grade, cover:{img|emoji}, floaters:[{img}|{emoji}], music, levels:[5] }
   game.js  ->  Game.mechanic({ name, css, level(lv, ctx, i) => Promise })
   Matnlar YANGI alifboda (Ş Ç Ğ Ö).  Daraja oralig'ida banner YÖQ — yulduz HUD ga uçadi va darhol davom etadi. */
(function(){
'use strict';
const W=1920,H=1080;
const G=window.GAME||{};
const CORE=G.coreDir||'core/';
const $=(s,r=document)=>r.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const UI={
  ok:['Barakalla!','Ajoyib!','Zör!','Juda yaxşi!','Ofarin!','Töğri!'],
  bad:['Yana urinib kör!','Öylab kör!','Boşqasini tanla!'],
  fin:['Yana urinib kör!','Yaxşi!','Yaxşi!','Juda yaxşi!','Ajoyib!','Çempion!']
};
const UZ={
  toNew(t){return String(t).replace(/[OoGg][‘'`ʻ’]/g,m=>({O:'Ö',o:'ö',G:'Ğ',g:'ğ'})[m[0]])
    .replace(/SH/g,'Ş').replace(/Sh/g,'Ş').replace(/sh/g,'ş').replace(/CH/g,'Ç').replace(/Ch/g,'Ç').replace(/ch/g,'ç')},
  toOld(t){return String(t).replace(/Ö/g,'O‘').replace(/ö/g,'o‘').replace(/Ğ/g,'G‘').replace(/ğ/g,'g‘').replace(/Ş/g,'Sh').replace(/ş/g,'sh').replace(/Ç/g,'Ch').replace(/ç/g,'ch')}
};
/* alphabet:'lat' — odatiy lotin yozuvi (o‘, g‘, sh, ch): dvijokning öz matnlari ham shunga ögiriladi */
const T=s=>G.alphabet==='old'?UZ.toNew(s):G.alphabet==='lat'?UZ.toOld(s):s;

/* ---------------- yordamchilar ---------------- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.random()*a.length|0];
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function media(it,size){
  const m=el('div','media');if(it==null)return m;
  if(typeof it==='string'||typeof it==='number')it={text:String(it)};
  if(it.img&&window.__seen)window.__seen.push([S.level,it.img]);  /* test uchun: qaysi bosqichda qaysi rasm chiqdi */
  if(it.img){const i=new Image();i.src=it.img;i.draggable=false;i.alt=it.text||'';m.appendChild(i)}
  else if(it.emoji){const e=el('div','emo',it.emoji);e.style.fontSize=(size||140)+'px';m.appendChild(e)}
  else{const e=el('div','txt lbl',T(it.text??''));e.style.fontSize=(it.size||Math.round((size||140)*.42))+'px';m.appendChild(e)}
  return m;
}
const label=it=>it==null?'':(typeof it==='object'?(it.text??it.label??it.emoji??''):String(it));
const SHAPES=['<svg viewBox="0 0 50 50"><path d="M25 5L46 43H4z" fill="currentColor"/></svg>','<svg viewBox="0 0 50 50"><path d="M25 3L47 25 25 47 3 25z" fill="currentColor"/></svg>',
  '<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="21" fill="currentColor"/></svg>','<svg viewBox="0 0 50 50"><rect x="5" y="5" width="40" height="40" rx="6" fill="currentColor"/></svg>',
  '<svg viewBox="0 0 50 50"><path d="M25 3l6.5 14 15 1.6-11.3 10.3 3.2 15L25 36.3 11.6 44l3.2-15L3.5 18.6l15-1.6z" fill="currentColor"/></svg>','<svg viewBox="0 0 50 50"><path d="M25 44S4 31 4 17a10 10 0 0 1 21-4 10 10 0 0 1 21 4c0 14-21 27-21 27z" fill="currentColor"/></svg>'];
const COIN='<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="27" fill="#d97706"/><circle cx="32" cy="30" r="27" fill="#ffc83d"/><circle cx="32" cy="30" r="20" fill="#ffdb6e" stroke="#e8a20c" stroke-width="3"/><path d="M32 17l4 8.5 9.3 1-7 6.3 2 9.2L32 37.4 23.7 42l2-9.2-7-6.3 9.3-1z" fill="#fff4c2"/><ellipse cx="22" cy="18" rx="7" ry="4" fill="#fff" opacity=".6" transform="rotate(-30 22 18)"/></svg>';
const STAR=(on,id,dark)=>`<svg class="st${on?' y':''}" viewBox="0 0 100 100"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff27a"/><stop offset=".55" stop-color="#ffc21a"/><stop offset="1" stop-color="#ff9500"/></linearGradient></defs><path d="M50 4l14 29.5 32 3.7-23.8 21.8 6.6 31.5L50 74.6 21.2 90.5l6.6-31.5L4 37.2l32-3.7z" fill="${on?`url(#g${id})`:dark?'#dfe4f0':'rgba(255,255,255,.18)'}" stroke="${on?'#b85c00':dark?'#b3bcd2':'rgba(255,255,255,.55)'}" stroke-width="5" stroke-linejoin="round"/>${on?'<path d="M30 34c8-5 16-6 22-6" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/>':''}</svg>`;
const icons={
  full:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  snd:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  again:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>',
  spk:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M18 6a8.5 8.5 0 0 1 0 12" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'
};

/* ---------------- ovoz ---------------- */
let AC=null,muted=false,music=null,voice=null;
const MV=.066;   /* fon musiqasi ovozi */
/* SCORM 1.2 / 2004: LMS bölsa natijani yuboradi (ball = yulduzlar×20), bölmasa hеç narsa qilmaydi */
const LMS=(()=>{let api=null,v=0,best=-1;
  const find=w=>{for(let i=0;w&&i<12;i++){try{if(w.API_1484_11){v=2004;return w.API_1484_11}if(w.API){v=12;return w.API}}catch(e){return null}if(w.parent===w)break;w=w.parent}return null};
  try{api=find(window)||(window.opener&&find(window.opener))}catch(e){api=null}
  const set=(a,b)=>{try{v===2004?api.SetValue(a,b):api.LMSSetValue(a,b)}catch(e){}};
  const commit=()=>{try{v===2004?api.Commit(''):api.LMSCommit('')}catch(e){}};
  if(api){try{v===2004?api.Initialize(''):api.LMSInitialize('')}catch(e){}
    if(v===2004)set('cmi.completion_status','incomplete');else set('cmi.core.lesson_status','incomplete');commit();
    let done=false;const end=()=>{if(done)return;done=true;commit();try{v===2004?api.Terminate(''):api.LMSFinish('')}catch(e){}};
    window.addEventListener('pagehide',end);window.addEventListener('beforeunload',end)}
  return{report(n){if(!api||n<best)return;best=n;const sc=n*20;
    if(v===2004){set('cmi.score.min','0');set('cmi.score.max','100');set('cmi.score.raw',String(sc));set('cmi.score.scaled',String(n/5));set('cmi.completion_status','completed');set('cmi.success_status',n>=3?'passed':'failed')}
    else{set('cmi.core.score.min','0');set('cmi.core.score.max','100');set('cmi.core.score.raw',String(sc));set('cmi.core.lesson_status',n>=3?'passed':'completed')}
    commit()}}})();
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,type='sine',v=.22,at=0,slide=0){const a=ac();if(!a||muted)return;const t=a.currentTime+at;
  const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
const SFX={
  click(){tone(880,.06,'triangle',.16);tone(1320,.05,'sine',.08,.02)},
  pop(){tone(420,.1,'sine',.25,0,1100)},
  ok(){[784,988,1175,1568].forEach((f,i)=>tone(f,.18,'triangle',.2,i*.06));tone(2093,.4,'sine',.08,.25)},
  bad(){tone(300,.16,'square',.07,0,180);tone(200,.28,'sawtooth',.08,.1,120)},
  coin(i=0){tone(1568+i*60,.09,'square',.05);tone(2093+i*80,.18,'triangle',.09,.05)},
  whoosh(){tone(200,.3,'sine',.12,0,1200)},
  star(i=0){const b=880*Math.pow(1.1225,i*2);tone(b,.3,'triangle',.22);tone(b*2,.4,'sine',.1,.06);tone(b*1.5,.3,'sine',.06,.12)},
  level(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,'triangle',.18,i*.07))},
  win(){[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>tone(f,.3,'triangle',.2,i*.12))},
  combo(n=2){[0,4,7,12].forEach((s,i)=>tone(523*Math.pow(2,(s+n)/12),.14,'square',.06,i*.05))},
  tick(){tone(1400,.03,'square',.05)},
  drop(){tone(600,.08,'sine',.08,0,300)}
};
/* shovqin (asbob tovushlari uchun): d — davomiyligi, f — filtr chastotasi */
function noise(d,v=.25,at=0,f=1200,q=1,type='bandpass'){const a=ac();if(!a||muted)return;const t=a.currentTime+at,n=a.createBufferSource(),b=a.createBuffer(1,Math.ceil(a.sampleRate*d),a.sampleRate),c=b.getChannelData(0);
  for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/c.length,2);n.buffer=b;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();g.gain.value=v;n.connect(fl).connect(g).connect(a.destination);n.start(t)}
Object.assign(SFX,{
  hit(){noise(.12,.5,0,900,.8);tone(170,.14,'sine',.3,0,90);tone(1900,.05,'triangle',.06)},   /* bolg‘a: taq! */
  chop(){noise(.16,.45,0,600,.7);tone(120,.18,'sine',.3,0,70)},                               /* bolta, ketmon */
  saw(){noise(.2,.22,0,2600,2.5);noise(.12,.12,.06,3400,3)},                                  /* arra, randa: shirr */
  dig(){noise(.22,.35,0,350,.6,'lowpass')},                                                   /* belkurak: tuproq */
  swish(){noise(.18,.18,0,1800,1.2)},                                                         /* pichan, havoda */
  pull(){tone(300,.25,'triangle',.12,0,900);noise(.1,.2,.18,1500,1)}                          /* ombur: sug‘urish */
});
function sfx(n,a){try{SFX[n]&&SFX[n](a)}catch(e){}}
/* say — ovoz tugaganda (yoki xato, yoki boshqa ovoz uni to‘xtatganda) resolve bo‘ladi.
   Muhim: yangi ovoz eskisini to‘xtatsa, eskisini kutayotgan joy ham davom etadi (aks holda o‘yin qotib qoladi). */
let voiceDone=null,pv=null,vSrc=null,vWait=[];  /* pv — maqtov ovozi; vSrc — hozir yangrayotgan so‘z */
/* telefon (ayniqsa iPhone) uchun: so‘z va maqtov ovozlari doim bitta elementdan chalinadi; ▶ bosilganda ular "ochiladi" */
const SILENT='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
let VE=null,PE=null;
function unlockAudio(){try{if(!VE){VE=new Audio();VE.preload='auto'}if(!PE){PE=new Audio();PE.preload='auto'}
  [VE,PE].forEach(a=>{if(a.src&&a.src!==SILENT)return;a.src=SILENT;const p=a.play();if(p&&p.catch)p.catch(()=>{})})}catch(e){}}
function say(src){return new Promise(res=>{if(!src||muted)return res();
  if(voiceDone&&vSrc===src){vWait.push(res);return}  /* o‘sha ovoz hali yangrayapti — qayta boshlamaymiz (ikki marta eshitilmasin) */
  /* maqtov ("Barakalla!", "Zo‘r!") yangrayotgan bo‘lsa — uni kesmaymiz: tugashini kutib (ko‘pi bilan 2 s), keyin so‘z aytiladi */
  if(pv&&!pv.paused&&!pv.ended&&pv.src!==SILENT){const p0=pv;let go=false;
    const g=()=>{if(go)return;go=true;p0.removeEventListener('ended',g);p0.removeEventListener('pause',g);if(pv===p0)pv=null;say(src).then(res)};
    p0.addEventListener('ended',g);p0.addEventListener('pause',g);setTimeout(g,2000);return}
  try{if(voice)voice.pause();if(voiceDone)voiceDone();if(pv){pv.pause();pv=null}
    const a=VE||new Audio();a.src=src;voice=a;vSrc=src;if(music)music.volume=MV*.3;
    let fin=false;const done=()=>{if(fin)return;fin=true;if(voiceDone===done){voiceDone=null;vSrc=null}const w=vWait;vWait=[];w.forEach(f=>f());if(music&&voice===a)music.volume=MV;res()};voiceDone=done;
    a.onended=a.onerror=done;
    const p=a.play();if(p&&p.catch)p.catch(done);}catch(e){res()}})}

/* ---------------- sahna ---------------- */
let scale=1,rot=false;
function fit(){const port=innerHeight>innerWidth&&matchMedia('(pointer:coarse)').matches;rot=port;
  const vw=port?innerHeight:innerWidth,vh=port?innerWidth:innerHeight,s=Math.min(vw/W,vh/H);scale=s;
  $('#stage').style.transform=`translate(-50%,-50%)${port?' rotate(90deg)':''} scale(${s})`;document.documentElement.classList.toggle('rot',port)}
/* ekran nuqtasi -> sahna koordinatasi (burilgan holatni ham hisobga oladi) */
function scr2st(cx,cy){const r=$('#stage').getBoundingClientRect();return rot?{x:(cy-r.top)/scale,y:(r.right-cx)/scale}:{x:(cx-r.left)/scale,y:(cy-r.top)/scale}}
function toStage(e){return scr2st(e.clientX,e.clientY)}
function center(n){const r=n.getBoundingClientRect();return scr2st(r.left+r.width/2,r.top+r.height/2)}
function fullscreen(){const d=document;
  if(!d.fullscreenElement){try{const p=(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen||(()=>{})).call(d.documentElement);
      const lock=()=>{try{const o=screen.orientation;if(o&&o.lock&&matchMedia('(pointer:coarse)').matches)o.lock('landscape').catch(()=>{})}catch(e){}};
      if(p&&p.then)p.then(lock).catch(()=>{});else lock()}catch(e){}}
  else(d.exitFullscreen||d.webkitExitFullscreen).call(d)}

/* ---------------- fon zarralari + effektlar (bitta rAF) ---------------- */
const GLYPHS={matematika:'1 2 3 4 5 6 7 8 9 + − × =',alifbe:'A B D E Ş Ç Ö Ğ a b o u','ona-tili':'A B Ş Ç Ö Ğ a b ! ?','ingliz-tili':'A B C a b c ! ?',
  'tabiiy-fan':'❀ ✿ ❁ ☘ ✦',musiqa:'♪ ♫ ♩ ♬',tarix:'★ ✦ ❖',informatika:'0 1 < > { }',fizika:'⚛ ✦ +',tarbiya:'✿ ★ ✦'};
let bgc,bgx,parts=[],fimgs=[],GL;
let fxc,fxx,fx=[];
function initBg(){
  bgc=$('#bg canvas');bgx=bgc.getContext('2d');GL=(GLYPHS[G.subject]||'★ ✦ + ●').split(' ');
  /* fonda yuqoriga suzuvchi rasmlar endi standart o‘chiq (user 2026-12-03); bgFloat:true bo‘lsa yoqiladi. Muqovadagilari qoladi */
  (G.bgFloat===true?G.floaters||[]:[]).forEach(f=>{if(f.img){const i=new Image();i.src=f.img;fimgs.push(i)}else if(f.emoji)fimgs.push(f.emoji)});
  for(let i=0;i<46;i++)parts.push(newPart(true));
  requestAnimationFrame(loop);
}
function newPart(init){
  const r=Math.random();let kind=r<.3?'g':r<.55?'b':r<.8?'s':'f';if(kind==='f'&&!fimgs.length)kind='b';
  return{kind,x:Math.random()*W,y:init?Math.random()*H:H+120,v:.3+Math.random()*.7,sw:Math.random()*6,sp:.004+Math.random()*.01,
    rot:Math.random()*6,vr:(Math.random()-.5)*.012,s:kind==='g'?30+Math.random()*50:kind==='b'?8+Math.random()*40:kind==='s'?6+Math.random()*12:80+Math.random()*70,
    a:kind==='f'?.38:.12+Math.random()*.22,ch:pick(GL),im:pick(fimgs),ph:Math.random()*6};
}
let lastT=0;
function loop(t){
  const dt=Math.min(3,(t-lastT)/16.7||1);lastT=t;
  bgx.clearRect(0,0,W,H);
  for(let i=0;i<parts.length;i++){const p=parts[i];p.y-=p.v*dt;p.ph+=p.sp*dt;p.rot+=p.vr*dt;const x=p.x+Math.sin(p.ph)*5*p.sw;
    if(p.y<-170){parts[i]=newPart(false);continue}
    bgx.save();bgx.translate(x,p.y);bgx.rotate(p.rot);bgx.globalAlpha=p.a;
    if(p.kind==='g'){bgx.fillStyle='#fff';bgx.font=`700 ${p.s}px Fredoka, Nunito, sans-serif`;bgx.textAlign='center';bgx.textBaseline='middle';bgx.fillText(p.ch,0,0)}
    else if(p.kind==='b'){bgx.strokeStyle='#fff';bgx.lineWidth=3;bgx.beginPath();bgx.arc(0,0,p.s,0,7);bgx.stroke();bgx.globalAlpha=p.a*.35;bgx.fillStyle='#fff';bgx.fill()}
    else if(p.kind==='s'){bgx.globalAlpha=p.a*(.5+.5*Math.sin(p.ph*8));bgx.fillStyle='#fff';const s=p.s;bgx.beginPath();bgx.moveTo(0,-s*2);bgx.quadraticCurveTo(0,0,s*2,0);bgx.quadraticCurveTo(0,0,0,s*2);bgx.quadraticCurveTo(0,0,-s*2,0);bgx.quadraticCurveTo(0,0,0,-s*2);bgx.fill()}
    else if(typeof p.im==='string'){bgx.font=`${p.s}px serif`;bgx.textAlign='center';bgx.textBaseline='middle';bgx.fillText(p.im,0,0)}
    else if(p.im&&p.im.complete&&p.im.naturalWidth)bgx.drawImage(p.im,-p.s/2,-p.s/2,p.s,p.s);
    bgx.restore()}
  fxx.clearRect(0,0,W,H);if(fx.length){fx=fx.filter(p=>p.life>0);
  for(const p of fx){p.vy+=p.g*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.life-=dt;
    fxx.save();fxx.translate(p.x,p.y);fxx.rotate(p.r);fxx.globalAlpha=Math.min(1,p.life/30);fxx.fillStyle=p.c;
    if(p.t==='star'){const s=p.w;fxx.beginPath();for(let k=0;k<10;k++){const rr=k%2?s*.45:s;fxx.lineTo(Math.cos(k*Math.PI/5-Math.PI/2)*rr,Math.sin(k*Math.PI/5-Math.PI/2)*rr)}fxx.fill()}
    else fxx.fillRect(-p.w/2,-p.h/2,p.w,p.h);fxx.restore()}}
  requestAnimationFrame(loop)
}
const CC=['#ffd43b','#ff6b6b','#4dabf7','#51cf66','#cc5de8','#ff922b','#ffffff'];
function confetti(x=W/2,y=H/2,n=120,spread=1){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(5+Math.random()*15)*spread;
  fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-9*spread,r:Math.random()*6,vr:(Math.random()-.5)*.4,w:10+Math.random()*12,h:7+Math.random()*9,c:pick(CC),life:90+Math.random()*60,g:.42,t:Math.random()<.25?'star':'rect'})}}
function sparks(x,y,n=24){for(let i=0;i<n;i++){const a=i/n*Math.PI*2,s=8+Math.random()*8;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:0,vr:.2,w:8+Math.random()*10,h:0,c:pick(['#fff','#fff27a','#ffd43b']),life:30+Math.random()*20,g:.05,t:'star'})}}
/* manzara fonini silliq almashtirish (Fasllar): ctx.bg('img/bg-qish.webp'); null — standart fonga qaytadi */
function setBg(src){const bg=$('#bg');if(!bg)return;const old=[...bg.querySelectorAll('.sky.lvbg')];
  if(!src){old.forEach(o=>{o.style.opacity='0';setTimeout(()=>o.remove(),900)});$('#stage').classList.remove('lv-bg');return}
  if(old.length&&old[old.length-1].dataset.src===src)return;
  const d=el('div','sky lvbg');d.dataset.src=src;d.style.backgroundImage=`url(${src})`;d.style.opacity='0';
  bg.insertBefore(d,bg.querySelector('canvas'));$('#stage').classList.add('lv-bg');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.opacity='1'}));setTimeout(()=>old.forEach(o=>o.remove()),1000)}

/* ---------------- holat ---------------- */
let MECH=null;
const S={level:0,mist:0,rounds:0,done:0,stars:[],coins:0,streak:0};

/* ---------------- maskot ---------------- */
const MS=['idle','happy','sad','win'];let mTimer=null;
function mascot(state,ms){const m=$('#mascot');if(!m)return;clearTimeout(mTimer);
  const has=m.querySelector(`img[data-s=${state}]`);MS.forEach(k=>m.classList.remove(k));m.classList.add(state);
  m.querySelectorAll('img').forEach(i=>i.classList.toggle('on',i.dataset.s===(has?state:'idle')));
  if(ms)mTimer=setTimeout(()=>mascot('idle'),ms)}

/* ---------------- tangalar, kombo, maqtov ---------------- */
function addCoins(n,from){const box=$('#hud .coins');const to=center(box.querySelector('.ci'));const k=Math.min(8,Math.max(3,n/2|0));
  for(let i=0;i<k;i++){const c=el('div','coinfly',COIN);const x0=from.x+(Math.random()-.5)*120,y0=from.y+(Math.random()-.5)*60;
    Object.assign(c.style,{left:x0-32+'px',top:y0-32+'px'});$('#stage').appendChild(c);
    setTimeout(()=>{c.style.left=to.x-32+'px';c.style.top=to.y-32+'px';c.style.scale='.6'},40+i*55);
    setTimeout(()=>{c.remove();sfx('coin',i);S.coins+=Math.round(n/k);box.querySelector('b').textContent=S.coins;box.classList.remove('bump');void box.offsetWidth;box.classList.add('bump')},760+i*55)}}
function combo(){const old=$('.combo');if(old)old.remove();if(S.streak<2)return;
  const c=el('div','combo',`🔥 x${S.streak}`);$('#stage').appendChild(c);sfx('combo',S.streak);setTimeout(()=>{c.classList.add('bye');setTimeout(()=>c.remove(),300)},1400)}
function bigText(txt,bad){const st=$('#stage');if(!bad){const f=el('div','flash');st.appendChild(f);setTimeout(()=>f.remove(),500);const b=el('div','pburst');st.appendChild(b);setTimeout(()=>b.remove(),1000)}
  const t=el('div','praise'+(bad?' bad':''),T(txt));st.appendChild(t);setTimeout(()=>t.remove(),1000)}
function praise(ok){const list=ok?UI.ok:UI.bad;const i=Math.random()*list.length|0;bigText(list[i],!ok);
  if(G.praiseVoice===false||muted||voiceDone)return;if(pv)pv.pause();const a=PE||new Audio();a.src=CORE+'voice/'+(ok?'ok':'bad')+(i+1)+'.mp3';pv=a;const p=a.play();if(p&&p.catch)p.catch(()=>{})}
function toast(txt,bad){bigText(txt,bad)}

/* ---------------- sudrash ---------------- */
function draggable(node,opt){
  node.classList.add('drag');
  node.addEventListener('pointerdown',e=>{
    if(node.classList.contains('lock'))return;e.preventDefault();ac();node.setPointerCapture(e.pointerId);
    const st=toStage(e);let hot=null;const base=node.style.transform||'';node.classList.add('dragging');sfx('pop');
    const hit=ev=>{for(const t of (opt.targets&&opt.targets())||[]){const r=t.getBoundingClientRect();if(ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom)return t}return null};
    const move=ev=>{const p=toStage(ev);node.style.transform=`${base} translate(${p.x-st.x}px,${p.y-st.y}px)`;const tg=hit(ev);if(tg!==hot){hot&&hot.classList.remove('hot');hot=tg;hot&&hot.classList.add('hot')}};
    const up=ev=>{node.removeEventListener('pointermove',move);node.removeEventListener('pointerup',up);node.removeEventListener('pointercancel',up);
      node.classList.remove('dragging');hot&&hot.classList.remove('hot');const tg=hit(ev);let keep=false;if(tg&&opt.onDrop)keep=opt.onDrop(tg,node);
      if(!keep){node.style.transition='transform .4s cubic-bezier(.2,1.5,.4,1)';node.style.transform=base;setTimeout(()=>node.style.transition='',420)}};
    node.addEventListener('pointermove',move);node.addEventListener('pointerup',up);node.addEventListener('pointercancel',up);
  });
}
function snapTo(node,target,dx=0,dy=0){const a=center(node),b=center(target);const cur=node.style.transform||'';node.style.transition='transform .3s cubic-bezier(.2,1.4,.4,1)';
  node.style.transform=`${cur} translate(${b.x-a.x+dx}px,${b.y-a.y+dy}px)`;setTimeout(()=>node.style.transition='',320)}

/* ---------------- DOM ---------------- */
function waveSvg(c,h){return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 ${h}' preserveAspectRatio='none'><path d='M0 ${h*.45} C 240 ${h*.15} 480 ${h*.75} 720 ${h*.45} S 1200 ${h*.15} 1440 ${h*.45} S 1800 ${h*.6} 1920 ${h*.45} V ${h} H 0 Z' fill='${c}'/></svg>`)}")`}
function levelsCount(){return Math.min(5,(G.levels||[]).length||5)}
function build(){
  document.title=T(G.title||'Öyin');document.body.innerHTML='';
  if(MECH&&MECH.css){const s=document.createElement('style');s.textContent=MECH.css;document.head.appendChild(s)}
  if(G.subject)document.documentElement.dataset.subject=G.subject;
  const st=el('div');st.id='stage';document.body.appendChild(st);
  st.insertAdjacentHTML('beforeend',`
  <div id="bg"><div class="sky"${G.bg?` style="background-image:url(${G.bg})"`:''}></div><div class="rays"></div><div class="beam b1"></div><div class="beam b2"></div>
    <canvas width="${W}" height="${H}"></canvas><div class="waves"><div class="wave w2"></div><div class="wave w1"></div></div></div>
  <div id="cover"><div class="burst"></div><div class="ring"></div><div class="ring r2"></div><button id="playBtn" aria-label="Play"></button></div>
  <div id="hud" class="hidden">
    <button class="rbtn" id="bHome">${icons.home}</button><div class="sp"></div>
    <div class="track">${Array.from({length:levelsCount()},(x,i)=>`<div class="s">${STAR(false,'h'+i)}</div>`).join('')}<div class="bar"><i></i></div></div>
    <div class="sp"></div><div class="coins"><span class="ci">${COIN}</span><b>0</b></div>
    <button class="rbtn" id="bSnd">${icons.snd}</button><button class="rbtn" id="bFull">${icons.full}</button>
  </div>
  <div id="play" class="hidden"><div id="area"></div></div>
  <div id="mascot" class="idle hidden">${G.mascot===false?'':MS.map(s=>`<img data-s="${s}" src="${CORE}mascot/${s}.webp" onerror="this.remove()">`).join('')}</div>
  <div id="final" class="hidden"><div class="burst"></div><div class="panel"><h2></h2><div class="stars"></div><div class="res"><span>${COIN}</span><b>0</b></div>
     <button class="bigbtn" id="bAgain">${icons.again}${T('Yana')}</button>${G.mascot===false?'':`<img id="mascotWin" src="${CORE}mascot/win.webp" onerror="this.remove()">`}</div></div>
  <canvas id="fx" width="${W}" height="${H}"></canvas>`);
  if(G.bg)st.classList.add('has-bg');
  /* mexanikaning öz sahnasi: MECH.decor(bgEl) — fon ustiga bezaklar; MECH.bgOff:['rays','beams','waves'] — standart qatlamlarni öçiriş */
  (MECH.bgOff||[]).forEach(k=>$$('#bg .'+(k==='beams'?'beam':k)).forEach(e=>e.style.display='none'));
  if(MECH.decor){const d=el('div','decor');$('#bg').insertBefore(d,$('#bg canvas'));MECH.decor(d,{el,W,H})}
  if(MECH.mascot===false||G.mascot===false)$('#mascot').style.display='none';else if(MECH.mascot==='right')$('#mascot').classList.add('mr');
  $$('#bg .wave').forEach((w,i)=>w.style.backgroundImage=waveSvg(i?'rgba(255,255,255,.14)':'rgba(255,255,255,.10)',260));
  /* muqova: faqat katta Play + atrofida suzib yuruvçi rasmlar */
  const cv=$('#cover');const fl=(G.floaters&&G.floaters.length?G.floaters:[G.cover||{emoji:'⭐'}]);
  [[250,250],[1670,260],[330,820],[1600,830],[960,120],[960,960]].forEach(([x,y],i)=>{const it=fl[i%fl.length];const d=el('div','fl');
    Object.assign(d.style,{left:x-110+'px',top:y-110+'px',animationDelay:(-i*1.3)+'s'});d.appendChild(it.img?Object.assign(new Image(),{src:it.img}):el('div','emo',it.emoji||'⭐'));cv.appendChild(d)});
  fxc=$('#fx');fxx=fxc.getContext('2d');mascot('idle');
  $('#playBtn').onclick=()=>{ac();unlockAudio();sfx('level');if(!document.fullscreenElement&&matchMedia('(pointer:coarse)').matches)fullscreen();start()};
  $('#bFull').onclick=()=>{sfx('click');fullscreen()};
  $('#bSnd').onclick=()=>{muted=!muted;$('#bSnd').innerHTML=muted?icons.mute:icons.snd;if(music)music.muted=muted;if(muted&&voice){voice.pause();if(voiceDone)voiceDone()}if(muted&&pv)pv.pause()};
  $('#bHome').onclick=()=>{if(G.homeUrl)location.href=G.homeUrl;else location.reload()};  /* homeUrl — mavzu sahifasiga qaytish */
  $('#bAgain').onclick=()=>{unlockAudio();sfx('pop');start()};
  fit();addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,200));document.addEventListener('keydown',e=>{if(e.key==='f'||e.key==='F')fullscreen()});
  initBg();
}
function hudStars(){$$('#hud .track .s').forEach((s,i)=>{const done=i<S.stars.length;s.classList.toggle('cur',i===S.level&&!done);
  if(done&&!s.dataset.set){s.dataset.set=1;s.innerHTML=STAR(S.stars[i],'h'+i);if(S.stars[i]){s.classList.remove('got');void s.offsetWidth;s.classList.add('got')}}})}
function progress(){const b=$('#hud .bar i');if(b)b.style.width=Math.min(100,S.rounds?S.done/S.rounds*100:0)+'%'}

/* ---------------- kontekst ---------------- */
function makeCtx(){
  const area=$('#area');
  const ctx={
    G,W,H:H-130,area,icons,COIN,SHAPES,el,media,label,shuffle,wait,pick,sfx,say,confetti,sparks,toast,praise,draggable,snapTo,center,toStage,T,UZ,mascot,
    star:STAR,muted:()=>muted,bg:setBg,clear(){area.innerHTML=''},
    kc:i=>'k kx',
    task(text,audio){let t=area.querySelector('.task');if(!t){t=el('div','task');area.appendChild(t)}
      t.innerHTML=T(text||'');if(audio){const b=el('button','spk',icons.spk);t.appendChild(b);const go=()=>{b.classList.add('talk');say(audio).then(()=>b.classList.remove('talk'))};b.onclick=e=>{e.stopPropagation();go()};go()}return t},
    right(node,silent){S.streak++;sfx('ok');const c=node?center(node):{x:W/2,y:H/2};
      if(node){node.classList.add('ok');sparks(c.x,c.y,26)}
      confetti(c.x,c.y,silent?40:110,silent?.7:1.1);addCoins(10+(S.streak>2?5:0),c);
      if(!silent)praise(true);combo();mascot('happy',1500)},
    wrong(node,silent){S.mist++;S.streak=0;sfx('bad');const st=$('#stage');st.classList.remove('shake');void st.offsetWidth;st.classList.add('shake');
      if(node){node.classList.remove('bad');void node.offsetWidth;node.classList.add('bad');setTimeout(()=>node.classList.remove('bad'),550)}
      if(!silent)praise(false);mascot('sad',1200)},
    async rounds(list,fn){S.rounds+=list.length;progress();
      for(let i=0;i<list.length;i++){area.classList.remove('leave');ctx.clear();sfx('drop');
        await fn(list[i],i);S.done++;progress();await wait(650);
        area.classList.add('leave');sfx('whoosh');await wait(260)}
      area.classList.remove('leave');ctx.clear()},
    addRounds(n){S.rounds+=n;progress()},
    tick(){S.done++;progress()},
    choose(nodes,isRight,{once=false}={}){return new Promise(res=>{let tries=0;
      nodes.forEach((n,i)=>n.onclick=()=>{ac();if(n.classList.contains('lock'))return;
        if(isRight(i,n)){nodes.forEach(m=>m.classList.add('lock'));nodes.forEach(m=>{if(m!==n)m.classList.add('dim')});ctx.right(n);res({ok:tries===0,i})}
        else{tries++;ctx.wrong(n);n.classList.add('lock');setTimeout(()=>n.classList.add('dim','x'),420);
          if(once){nodes.forEach(m=>m.classList.add('lock'));const k=nodes.findIndex((m,j)=>isRight(j,m));if(k>=0)setTimeout(()=>nodes[k].classList.add('ok'),400);setTimeout(()=>res({ok:false,i}),1200)}}})})}
  };
  return ctx;
}

/* ---------------- oqim (bannerlarsiz) ---------------- */
async function flyStar(i,got){const slot=$$('#hud .track .s')[i];if(!slot)return;const to=center(slot);
  const s=el('div','bigstar in',STAR(got,'f'+i+'_'+Date.now()));Object.assign(s.style,{left:W/2+'px',top:H*.45+'px'});$('#stage').appendChild(s);
  if(got){sfx('level');sparks(W/2,H*.45,30);confetti(W/2,H*.45,90,1)}else sfx('whoosh');
  await wait(420);Object.assign(s.style,{left:to.x+'px',top:to.y+'px',width:'74px',height:'74px',margin:'-37px'});
  await wait(660);s.remove();if(got){sfx('star',i);sparks(to.x,to.y,18)}}
const LVC=[['#7aa7ff','#4a7ff0','#2c56b8'],['#a596ff','#7b68ee','#5440b8'],['#5fd3c8','#26a69a','#17736a'],['#ff9e93','#f0705f','#b8483a'],['#ffc861','#f0a020','#b07208']];
function lvColors(i){const c=LVC[i%LVC.length],a=$('#area');a.style.setProperty('--kA',c[0]);a.style.setProperty('--kB',c[1]);a.style.setProperty('--kD',c[2])}
let running=false;
async function start(){
  if(running)return;running=true;
  Object.assign(S,{level:0,mist:0,rounds:0,done:0,stars:[],coins:0,streak:0});
  $$('#hud .track .s').forEach((s,i)=>{delete s.dataset.set;s.innerHTML=STAR(false,'h'+i)});$('#hud .coins b').textContent='0';
  $('#cover').classList.add('hidden');$('#final').classList.add('hidden');['#hud','#play','#mascot'].forEach(s=>$(s).classList.remove('hidden'));mascot('idle');
  const src=G.music===undefined?'music.mp3':G.music;
  if(src&&!music){music=new Audio(src);music.loop=true;music.volume=MV;music.muted=muted}
  if(music){music.currentTime=0;music.volume=MV;music.play().catch(()=>{})}
  const ctx=makeCtx();if(MECH.setup)await MECH.setup(ctx);
  const lvs=(G.levels||[]).slice(0,5);
  for(let i=0;i<lvs.length;i++){
    S.level=i;S.mist=0;S.rounds=0;S.done=0;hudStars();progress();ctx.clear();lvColors(i);
    await MECH.level(lvs[i],ctx,i);
    const got=S.mist<=(S.rounds>5?2:1);S.stars.push(got);
    await flyStar(i,got);hudStars();
  }
  running=false;finish();
}
async function finish(){
  const cnt=levelsCount(),n=Math.round(S.stars.filter(Boolean).length*5/cnt);const f=$('#final');  /* 3 bosqichli öyinda ham 5 ballik baho */f.classList.remove('hidden');$('#mascot').classList.add('hidden');
  f.querySelector('h2').textContent=T(UI.fin[n]);
  const box=f.querySelector('.stars');const ns=S.stars.filter(Boolean).length;box.innerHTML=Array.from({length:cnt},(x,i)=>STAR(i<ns,'fin'+i,1)).join('');
  const cb=f.querySelector('.res b');cb.textContent='0';
  if(music)music.volume=MV*.45;
  LMS.report(n);
  const st=[...box.children];
  for(let i=0;i<cnt;i++){await wait(330);st[i].classList.add('on');if(i<ns){sfx('star',i);const c=center(st[i]);sparks(c.x,c.y,20);confetti(c.x,c.y,30,.7)}else sfx('tick')}
  const tot=S.coins;for(let k=1;k<=20;k++){cb.textContent=Math.round(tot*k/20);sfx('coin',k%5);await wait(40)}
  if(n>=3){sfx('win');confetti(W/2,H*.3,240,1.4)}
  if(G.finalAudio)say(G.finalAudio);
}

window.Game={mechanic(m){MECH=m;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build()},
  UZ,shuffle,start,_testFinal(st=[1,1,1,0,1]){$('#cover').classList.add('hidden');$('#hud').classList.remove('hidden');S.stars=st.map(Boolean);S.coins=230;hudStars();finish()}};
})();
