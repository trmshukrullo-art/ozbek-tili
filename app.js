/* O'yin holati, do'kon, sozlamalar va o'yinlarni ochish. Natija: o'yin (iframe) window.API (SCORM 1.2) ga yozadi. */
import * as D from './dunyo.js';
const $=s=>document.querySelector(s),N=ROYXAT.length,KEY='ozbektili-xarita',NOM=['Bahor oroli','Yoz oroli','Kuz oroli','Qiş oroli','Yulduzli orol','Çempionlar qasri'];
/* s: yulduzlar; b: qo'shimcha tanga; x: sarflangan; own: sotib olingan; w: kiyilgan; ch: ochilgan sandiqlar; tp: [kun, bugun topilgan tanga] */
const P={s:{},all:0,mute:0,m:50,v:100,vib:1,b:0,x:0,own:[],w:{h:'qiz',k:'maktab',b:'',p:''},ch:{},tp:['',0]};
try{Object.assign(P,JSON.parse(localStorage[KEY]))}catch(e){}
const save=()=>{P.mute=P.m+P.v?0:1;try{localStorage[KEY]=JSON.stringify(P)}catch(e){}};
const done=i=>P.s[i+1]!=null,qulf=i=>!(P.all||done(i)||i===0||done(i-1)),cur=()=>{for(let i=0;i<N;i++)if(!done(i))return i;return N};
const yulduz=()=>Object.values(P.s).reduce((a,b)=>a+b,0),tanga=()=>yulduz()*10+P.b-P.x;
const STAR='<svg viewBox="0 0 64 64"><path d="M32 5l8.3 17.4 19 2.5-14 13.1 3.6 18.9L32 47.6 15.1 56.9 18.7 38l-14-13.1 19-2.5z" fill="#ffc928" stroke="#b36b00" stroke-width="4" stroke-linejoin="round"/></svg>';
const COIN='<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="27" fill="#b36b00"/><circle cx="32" cy="30" r="27" fill="#ffc83d"/><circle cx="32" cy="30" r="19" fill="#ffdf7a" stroke="#e8a20c" stroke-width="3"/><path d="M32 18l3.7 7.8 8.6 1.1-6.3 5.9 1.6 8.5L32 37.2l-7.6 4.1 1.6-8.5-6.3-5.900 8.600-1.100z" fill="#f0a20c"/></svg>';

/* ---- tovush ---- */
let AC;const tone=(f,t=0,d=.2,v=.16,ty='triangle',f2)=>{if(!P.v)return;try{AC=AC||new AudioContext();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(v*P.v/100,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+d)}catch(e){}};
const kuy=a=>a.forEach((f,i)=>tone(f,i*.1,.3)),tit=n=>{if(P.vib&&navigator.vibrate)navigator.vibrate(n)};
const SES={joja:()=>[0,.13].forEach(t=>tone(2200,t,.08,.12,'sine',3000)),qozi:()=>tone(420,0,.5,.1,'sawtooth',330),mushuk:()=>tone(700,0,.4,.12,'triangle',380),pingvin:()=>tone(300,0,.2,.1,'square',520),boyogli:()=>[0,.3].forEach(t=>tone(430,t,.25,.2,'sine',360)),raketa:()=>tone(90,0,1.1,.16,'sawtooth',700),ordak:()=>[0,.18].forEach(t=>tone(560,t,.13,.1,'sawtooth',380)),robot:()=>[0,.1,.2].forEach((t,i)=>tone([880,660,1100][i],t,.08,.1,'square')),kubok:()=>kuy([523,659,784,1047]),tulki:()=>[0,.16].forEach(t=>tone(800,t,.1,.12,'triangle',500))};
/* iPhone'da kod ovoz balandligini o'zgartira olmaydi: oldindan pasaytirilgan musiqa ishlatiladi */
const VOL=(()=>{const a=new Audio;a.volume=.5;return a.volume===.5})()&&!location.search.includes('novol');
const mus=new Audio(VOL?'g/01/music.mp3':'xarita.mp3');mus.loop=true;
let fr=null,gi=0,raw=0,was=0,yangi=false,eski=0,band=false;
const music=()=>{mus.volume=P.m/100*.45;if(!P.m||fr||document.hidden||document.body.classList.contains('kirish'))mus.pause();else if(mus.paused)mus.play().catch(()=>{})};
document.addEventListener('visibilitychange',()=>{music();D.yur(!fr&&!document.hidden)});

/* ---- konfetti, uchuvchi tanga ---- */
const cv=$('#fx'),cx=cv.getContext('2d');let bits=[];
function boom(x,y,n){if(!bits.length){cv.width=innerWidth;cv.height=innerHeight;requestAnimationFrame(tick)}const u=innerHeight/100;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=Math.random()*u*1.7;bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-u*.8,l:80,c:`hsl(${Math.random()*360} 90% 60%)`})}}
function tick(){cx.clearRect(0,0,cv.width,cv.height);const u=innerHeight/100;bits=bits.filter(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=u*.045;cx.globalAlpha=Math.min(1,b.l/25);cx.fillStyle=b.c;cx.fillRect(b.x,b.y,u*1.5,u);return--b.l>0});if(bits.length)requestAnimationFrame(tick)}
function tangalar(x,y,n){const r=$('#pC').getBoundingClientRect();for(let i=0;i<Math.min(n,10);i++){const e=document.createElement('div');e.className='tg';e.innerHTML=COIN;e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);const jx=(Math.random()-.5)*90*(n>1),jy=-60-Math.random()*50;
  e.animate([{transform:'scale(.3)'},{transform:`translate(${jx}px,${jy}px)`,offset:.35},{transform:`translate(${r.left+r.height/2-x}px,${r.top+r.height/2-y}px) scale(.8)`}],{duration:800+i*70,easing:'ease-in-out'}).onfinish=()=>{e.remove();tone(1050+i*60,0,.12,.1);$('#pC').classList.remove('up');void $('#pC').offsetWidth;$('#pC').classList.add('up');hud()}}}

/* ---- ekran ---- */
function hud(){$('#pS').innerHTML=STAR+yulduz()+'/'+N*3;$('#pC').innerHTML=COIN+tanga();const c=cur();$('#bP').innerHTML='<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 3.5v17L21 12z"/></svg>'+(c<N?c+1+'. '+ROYXAT[c].t:'Çempion!')}
const chiz=()=>{D.holat(P,cur(),qulf);hud()};
let tt,sho=-1;const sarlavha=k=>{sho=k;$('#ttl').textContent=NOM[k];$('#ttl').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#ttl').classList.remove('on'),1700)};
setInterval(()=>{const k=D.qaysi();if(k!==sho&&!fr&&!band&&document.body.className==='')sarlavha(k)},250);

/* ---- o'yin ---- */
window.API={LMSInitialize:()=>'true',LMSFinish:()=>'true',LMSCommit:()=>'true',LMSGetValue:()=>'',LMSGetLastError:()=>'0',LMSGetErrorString:()=>'',LMSGetDiagnostic:()=>'',
  LMSSetValue(q,v){if(q==='cmi.core.score.raw')raw=+v;
    /* 3 bosqichli o'yin: yulduz 0,1,2,3 -> ball 0,40,60,100. Har tugatish: +5 tanga */
    if(q==='cmi.core.lesson_status'&&(v==='passed'||v==='completed')){const s=raw>=100?3:raw>=60?2:raw>=40?1:0;if(!done(gi))yangi=true;P.b+=5;P.s[gi+1]=Math.max(P.s[gi+1]||0,s);save()}return'true'}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function play(i){if(fr||band)return;band=true;gi=i;raw=0;yangi=false;was=cur();eski=tanga();kuy([523,659,784]);tit(20);D.kamera(D.joyX(i));D.ur(i,'pop');D.yaqin(i);await wait(380);$('#wipe').classList.add('on');await wait(380);
  fr=document.createElement('iframe');fr.allow='autoplay';fr.onload=()=>ulash(fr);fr.src='g/'+ROYXAT[i].n+'/index.html';$('#game').prepend(fr);$('#game').style.display='block';music();D.yur(false);await wait(250);$('#wipe').classList.remove('on');band=false}
function ulash(f){const w=f&&f.contentWindow,d=f&&f.contentDocument;if(!d||!d.getElementById('bAgain'))return;
  d.documentElement.requestFullscreen=()=>Promise.resolve();  /* katta ekran faqat xaritadan: iframe o'zi kattalashsa orqaga tugmasi yo'qoladi */
  d.head.insertAdjacentHTML('beforeend','<style>#bHome,#bFull{visibility:hidden!important}#bAgain,#bNext{vertical-align:middle}#bNext{margin-left:28px}</style>');
  const b=d.getElementById('bAgain').cloneNode(false);b.id='bNext';b.textContent='Davom ➜';b.onclick=back;d.getElementById('bAgain').after(b);
  /* sozlamadagi ovoz o'yin ichida ham ishlaydi; ilova yashirinsa tovush to'xtaydi */
  const M=w.HTMLMediaElement.prototype,pl=M.play,vo=Object.getOwnPropertyDescriptor(M,'volume'),A=new Set,q=(e,v)=>{e._v=v;vo.set.call(e,Math.min(1,v*(e.loop?P.m/50:P.v/100)))};
  Object.defineProperty(M,'volume',{configurable:true,get(){return this._v??1},set(v){q(this,v)}});
  M.play=function(){if(!VOL){if(!this.loop)this.muted=!P.v;else{if(!P.m)return Promise.resolve();if(!this._i){this._i=1;this.src=new URL('past.mp3',location.href).href}}}A.add(this);q(this,this._v??1);return pl.call(this)};
  const de=w.BaseAudioContext&&Object.getOwnPropertyDescriptor(w.BaseAudioContext.prototype,'destination')?.get,G=new WeakMap;
  if(de)Object.defineProperty(w.AudioContext.prototype,'destination',{get(){if(!G.has(this)){const g=this.createGain();g.gain.value=P.v/100;g.connect(de.call(this));G.set(this,g)}return G.get(this)}});
  d.addEventListener('visibilitychange',()=>A.forEach(a=>{if(d.hidden){a._p=!a.paused&&!a.ended;a.pause()}else if(a._p)pl.call(a).catch(()=>{})}))}
async function back(){if(!fr||band)return;band=true;$('#wipe').classList.add('on');await wait(380);fr.remove();fr=null;$('#game').style.display='none';D.yaqin(null);D.yur(true);music();
  const c=cur(),q=tanga()-eski,old=yangi&&c!==was;
  if(old)D.holat(P,-1,i=>i>was&&!done(i)&&!P.all);else chiz();  /* yangi bosqich qulfi qahramon yetib borganda ochiladi */
  D.kamera(D.joyX(gi),true);await wait(120);$('#wipe').classList.remove('on');await wait(420);
  if(q>0){D.ur(gi,'pop');D.sevin();kuy([523,659,784,1047]);const p=D.ekran(gi);boom(...p,60);tangalar(...p,Math.ceil(q/5));await wait(1300)}
  if(old){await D.borsin(was,c);chiz();D.sevin();kuy([659,784,1047,1319]);tit([30,40,30]);
    if(c<N){D.ur(c,'pop');await wait(350);boom(...D.ekran(c),70)}
    else{$('#win').style.display='grid';for(let i=0;i<6;i++)setTimeout(()=>boom(innerWidth*Math.random(),innerHeight*.4,120),i*450)}}
  hud();band=false}

/* ---- xaritadagi bosishlar ---- */
function bosildi(t,a,p){if(band||fr)return;
  if(t==='men'){kuy([784,988]);tit(15)}
  if(t==='bosqich'){if(qulf(a)){D.ur(a,'no');tone(170,0,.25,.16,'square',120);tit(40)}else play(a)}
  if(t==='sandiq'){const ok=[0,1,2,3,4].every(j=>done(a*5+j));if(ok&&!P.ch[a]){P.ch[a]=1;P.b+=50;save();D.holat(P,cur(),qulf);kuy([523,659,784,1047,1319]);boom(innerWidth/2,innerHeight*.4,90);tangalar(innerWidth*.6,innerHeight*.45,10);tit([30,30,60])}else tone(P.ch[a]?700:200,0,.2)}
  /* narsani bossa jonlanadi; kuniga 20 tagacha tanga */
  if(t==='narsa'){(SES[a]||(()=>tone(500+Math.random()*500,0,.18,.14,'triangle',900)))();tit(12);const kun=new Date().toDateString();if(P.tp[0]!==kun)P.tp=[kun,0];if(P.tp[1]<20){P.tp[1]++;P.b++;save();tangalar(...p,1)}}}

/* ---- do'kon (faqat virtual tanga) ---- */
const DK={h:['Bola',[['qiz','Qizaloq',0],['bola','Oğil bola',0]]],b:['Boş kiyim',[['','Yöq',0],['doppi','Döppi',30],['panama','Panama',40],['quloq','Quyon quloq',60],['qalpoq','Qalpoq',80],['toj','Toj',120],['fazogir','Fazogir',200]]],k:['Libos',[['maktab','Maktab',0],['pushti','Puşti',40],['yashil','Yaşil',50],['atlas','Atlas',100],['oltin','Oltin',180]]],p:['Hamroh',[['','Yöq',0],['joja','Jöja',50],['mushuk','Muşuk',70],['quyon','Quyon',90],['pingvin','Pingvin',110],['robot','Robot',150]]]};
const YOQ="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%2388a' stroke-width='6'%3E%3Ccircle cx='32' cy='32' r='18'/%3E%3Cpath d='M20 44l24-24'/%3E%3C/g%3E%3C/svg%3E";
let tabK='b';
const rasm=(t,id)=>t==='p'?`r/h-${id}.webp`:`r/q-${t==='h'?id:P.w.h}-${t==='k'?id:'maktab'}-${t==='b'?id:''}-0.webp`;
function dokon(){$('#tab').innerHTML=Object.keys(DK).map(t=>`<button class="b ${t===tabK?'g':'x'}" data-t="${t}">${DK[t][0]}</button>`).join('');
  $('#jav').innerHTML=DK[tabK][1].map(([id,n,nx])=>`<button class="it${P.w[tabK]===id?' on':''}" data-id="${id}"><i class="${id?'r'+tabK:''}" style="background-image:url(&quot;${id?rasm(tabK,id):YOQ}&quot;)"></i>${n}${!nx||P.own.includes(id)?`<b>${P.w[tabK]===id?'✔':'Kiy'}</b>`:`<b class="${tanga()<nx?'yo':''}">${COIN}${nx}</b>`}</button>`).join('')}
$('#bD').onclick=()=>{if(band)return;kuy([659,880]);dokon();document.body.className='kiyim';$('#dk').classList.add('on');D.rejim('kiyim')};
$('#dkX').onclick=()=>{$('#dk').classList.remove('on');document.body.className='';D.rejim('map');D.kamera(D.joyX(cur()))};
$('#tab').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tabK=b.dataset.t;tone(700);dokon();$('#jav').scrollTop=0}};
$('#jav').onclick=e=>{const b=e.target.closest('.it');if(!b)return;const id=b.dataset.id,nx=DK[tabK][1].find(a=>a[0]===id)[2];
  if(nx&&!P.own.includes(id)){if(tanga()<nx){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');tone(170,0,.25,.16,'square',120);return}P.own.push(id);P.x+=nx;const r=b.getBoundingClientRect();boom(r.x+r.width/2,r.y+r.height/2,70);kuy([523,659,784,1047])}else tone(800);
  P.w[tabK]=id;save();D.kiy(P.w);D.sevin();const y=$('#jav').scrollTop;dokon();$('#jav').scrollTop=y;hud()};

/* ---- sozlamalar ---- */
const seg=(e,L,v,f)=>{if(!$(e))return;$(e).innerHTML=L.map(([k,n])=>`<button class="b ${k===v?'g':'x'}" data-k="${k}">${n}</button>`).join('');$(e).onclick=x=>{const b=x.target.closest('[data-k]');if(b){tone(800);f(b.dataset.k)}}};
function soz(){for(const[e,k]of[['#rM','m'],['#rV','v']]){$(e).value=P[k];$(e).style.setProperty('--f',P[k]+'%')}
  seg('#sT',[['1','Bor'],['0','Yöq']],String(P.vib),k=>{P.vib=+k;save();tit(40);soz()})}
$('#rM').oninput=e=>{P.m=+e.target.value;save();soz();music()};$('#rV').oninput=e=>{P.v=+e.target.value;save();soz()};$('#rV').onchange=()=>kuy([784,1047]);
$('#bG').onclick=()=>{tone(800);soz();$('#soz').classList.add('on')};
/* kattalar bo'limi: ko'paytirish savoli bilan himoyalangan */
$('#bKat').onclick=()=>{const a=6+Math.random()*4|0,b=6+Math.random()*4|0,j=[a*b,a*b+a,a*b-b].sort(()=>Math.random()-.5);$('#soz').classList.remove('on');$('#kat').classList.add('on');
  $('#katI').innerHTML=`<p>${a} × ${b} = ?</p><div class="pst">${j.map(v=>`<button class="b k">${v}</button>`).join('')}</div>`;
  $('#katI').onclick=e=>{const t=e.target.closest('.b');if(!t)return;if(+t.textContent!==a*b){$('#kat').classList.remove('on');return tone(170,0,.25,.16,'square')}kat(0)}};
function kat(s){$('#katI').innerHTML=`<p>${Object.keys(P.s).length}/${N} bosqiç · ${yulduz()} yulduz</p><div class="pst"><button class="b g" data-a="all">${P.all?'Bosqiçlarni qulflaş':'Hammasini oçiş'}</button><button class="b s" data-a="del">${s?'Rostdan öçiraymi?':'Boşidan boşlaş'}</button></div>`;
  $('#katI').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;if(a==='all'){P.all=P.all?0:1;save();chiz();kat(0)}else if(!s)kat(1);else{Object.assign(P,{s:{},all:0,b:0,x:0,own:[],w:{h:P.w.h,k:'maktab',b:'',p:''},ch:{}});save();D.kiy(P.w);D.joy(0);D.kamera(0);chiz();$('#kat').classList.remove('on')}}}
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>b.closest('.dlg').classList.remove('on'));

/* ---- tugmalar ---- */
$('#bB').onclick=back;$('#bP').onclick=()=>{const c=cur();if(c<N)play(c);else{D.kamera(D.joyX(N));D.sevin();boom(innerWidth/2,innerHeight/2,120)}};
$('#bL').onclick=()=>{tone(600);D.kamera(D.orolX(Math.max(0,D.qaysi()-1)))};$('#bR').onclick=()=>{tone(750);D.kamera(D.orolX(Math.min(5,D.qaysi()+1)))};
$('#win').onclick=()=>$('#win').style.display='none';
if(location.hostname==='ilova.local'||!document.fullscreenEnabled)$('#bF').remove();else $('#bF').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
if(!matchMedia('(pointer:coarse)').matches)$('#qT').remove();
$('#bK').onclick=()=>{document.body.className='';kuy([523,659,784,1047]);music();D.sevin();D.kamera(D.joyX(cur()))};
window.orqaga=()=>{if(fr){back();return true}if($('#dk').classList.contains('on')){$('#dkX').onclick();return true}const d=document.querySelector('.dlg.on');if(d){d.classList.remove('on');return true}if($('#win').style.display==='grid'){$('#win').style.display='none';return true}return false};
addEventListener('keydown',e=>{if(e.key==='Escape')orqaga();else if(!fr&&document.body.className==='')({ArrowLeft:()=>$('#bL').click(),ArrowRight:()=>$('#bR').click()})[e.key]?.()});
addEventListener('resize',()=>D.olch());addEventListener('contextmenu',e=>e.preventDefault());

await Promise.all(['700 40px Fredoka','600 40px Fredoka'].map(f=>document.fonts.load(f,'AaŞşĞğÖÇ1'))).catch(()=>{});
await D.qur($('#w3'),ROYXAT,{bosildi,qadam:()=>tone(520+Math.random()*160,0,.12,.08,'triangle',800)});
D.kiy(P.w);D.joy(cur());D.kamera(D.joyX(cur()),true);chiz();
window._t={P,cur,D,band:()=>band};  /* sinov (oyna.py) uchun */
setTimeout(()=>$('#yuk').classList.add('off'),300);
