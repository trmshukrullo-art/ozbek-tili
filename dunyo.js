/* Xarita: 6 sahifa (2376x1080) yonma-yon. Osmon, bulut, orol, jonzotlar — tayyor rasmlar (render/hammasi.py), harakat — CSS/JS. */
import J from './joy.js';
const W=2376,H=1080,KUN=['bahor','yoz','kuz','qish','tun','konsert'],N=25,R='r/',$=s=>document.querySelector(s),cl=(a,b,c)=>Math.max(a,Math.min(b,c)),el=(p,c,h='',s={})=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;Object.assign(e.style,s);p.append(e);return e};
const OSM=[['#3d9cf2','#a8dcff','#ffe3ee'],['#1f8df0','#7fd2ff','#fff2c9'],['#5aa7ea','#ffd9ae','#ffc98f'],['#5f9be8','#b5d8fb','#eef6ff'],['#1a1650','#4b3aa8','#b06fd0'],['#6a6ff0','#ff9ec9','#ffe0a8']];
const YUL='<svg viewBox="0 0 64 64"><path d="M32 5l8.3 17.4 19 2.5-14 13.1 3.6 18.9L32 47.6 15.1 56.9 18.700 38l-14-13.100 19-2.500z" stroke-width="5" stroke-linejoin="round"/></svg>',QUL='<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="#fff" stroke-width="3"/><rect x="4" y="10.500" width="16" height="11" rx="3" fill="#fff"/><circle cx="12" cy="16" r="2" fill="#67768e"/></svg>';
let root,xar,bul,osm=[],K=1,X=0,TX=0,vx=0,drag=null,run=true,men,hm,cb,tug=[],san=[],w={h:'qiz',k:'maktab',b:'',p:''},mi=0,kiyim=false,zoom=1,poz=0,tp;
const joy_=i=>{if(i>=N){const[x,y,u]=J.konsert.kub;return[5*W+x-250,y+30,u]}const[x,y,u]=J[KUN[i/5|0]].pad[i%5];return[(i/5|0)*W+x,y,u]};
const keng=()=>innerWidth/K;
export const joyX=i=>joy_(i)[0],orolX=k=>(k+.5)*W,qaysi=()=>cl(X/W|0,0,5);
const qis=x=>{const h=keng()/2;return cl(x,Math.min(h,W/2),6*W-Math.min(h,W/2))};
export function kamera(x,tez){TX=qis(x);vx=0;if(tez){X=TX;chiz()}}
export function olch(){K=innerHeight/H;TX=X=qis(X||W/2);chiz()}
export function yur(v){run=v;document.body.classList.toggle('toxta',!v)}
export const ekran=i=>{const[x,y]=joy_(i);return[(x-X)*K+innerWidth/2,y*K]};
function chiz(){const o=innerWidth/2/K;xar.style.transform=`scale(${K*zoom}) translate3d(${o/zoom-X}px,${zoom===1?0:(H/2/zoom-zy)}px,0)`;bul.style.transform=`scale(${K}) translate3d(${o-X*.35}px,0,0)`;const f=X/W-.5;bul.style.opacity=1-.72*cl(1-Math.abs(f-4),0,1);osm.forEach((e,k)=>e.style.opacity=k===0?1:cl(f-k+1,0,1));
  for(let k=0;k<6;k++){const v=Math.abs((k+.5)*W-X)<(W+keng())/2+200;if(sah[k].v!==v){sah[k].v=v;sah[k].style.visibility=v?'':'hidden'}}}
let sah=[],zy=H/2;
/* bosqichga yaqinlashish */
export function yaqin(i){if(i==null){zoom=1;xar.style.transition='';chiz();return}const[x,y]=joy_(i);xar.style.transition='transform .75s ease-in';zoom=1.9;zy=y-60;X=TX=x;chiz()}

/* ---- qahramon ---- */
const qr=p=>`${R}q-${w.h}-${w.k}-${w.b}-${p}.webp`;
export function kiy(v){w={...v};[0,1,2].forEach(p=>{men.q[p].src=qr(p)});hm.innerHTML=w.p?`<img src="${R}h-${w.p}.webp" alt="">`:'';$('#kq').innerHTML=`<img src="${qr(0)}" alt=""><img src="${qr(1)}" alt="">${w.p?`<img class="hk" src="${R}h-${w.p}.webp" alt="">`:''}`}
const holatQ=p=>{poz=p;men.q.forEach((e,i)=>e.style.opacity=+(i===p))};
/* qahramon tugmaning chap yonida turadi, raqam ko'rinsin */
const turar=i=>{const[x,y]=joy_(i);return i<N?[x-128,y+8]:[x,y]};
export function joy(i){mi=i;[men.x,men.y]=turar(i);qoy(0)}
function qoy(h){men.style.transform=`translate3d(${men.x}px,${men.y}px,0)`;men.t.style.transform=`translateY(${-h}px) scaleX(${men.f||1})`;men.s.style.transform=`scale(${1-h/500})`;const s=men.f||1;hm.style.transform=`translate3d(${men.x-s*88}px,${men.y+30}px,0)`}
let sv=0;export function sevin(){sv=performance.now();for(const e of[$('#kq')]){e.classList.remove('sv');void e.offsetWidth;e.classList.add('sv')}}
/* a dan b ga sakrab boradi (orollar orasida ko'prikdan) */
export async function borsin(a,b){const P=[turar(a)],[ka,kb]=[a/5|0,b>=N?5:b/5|0];if(ka!==kb)for(let k=ka;k<kb;k++){P.push([(k+1)*W-230,622,60],[(k+1)*W,628,60],[(k+1)*W+230,622,60])}P.push(turar(b));
  const L=[];P.forEach((p,i)=>{if(!i)return;const o=P[i-1],d=Math.hypot(p[0]-o[0],p[1]-o[1]),n=Math.max(1,Math.round(d/190));for(let j=1;j<=n;j++)L.push([o[0]+(p[0]-o[0])*j/n,o[1]+(p[1]-o[1])*j/n])});
  men.f=1;holatQ(1);for(const[x,y]of L){const x0=men.x,y0=men.y,t0=performance.now(),T=L.length>5?230:330;cb.qadam();await new Promise(r=>{const f=()=>{const t=Math.min(1,(performance.now()-t0)/T);men.x=x0+(x-x0)*t;men.y=y0+(y-y0)*t;qoy(Math.sin(t*Math.PI)*85);TX=qis(men.x);t<1?requestAnimationFrame(f):r()};f()})}mi=b;holatQ(0)}

/* ---- tugmalar holati ---- */
export function holat(P,c,qulf){tug.forEach((e,i)=>{const d=P.s[i+1],q=qulf(i),t=q?'kul':i===c?'yashil':d!=null?'oltin':'yashil';e.className='tu '+t+(i===c?' joriy':'');const im=e.querySelector('img'),u=R+'t-'+t+'.webp';if(im.getAttribute('src')!==u)im.src=u;e.querySelector('b').innerHTML=q?QUL:i+1;e.querySelector('i').innerHTML=d!=null?[0,1,2].map(k=>`<s class="${k<d?'on':''}">${YUL}</s>`).join(''):''});
  san.forEach((e,k)=>{const ok=[1,2,3,4,5].every(j=>P.s[k*5+j]!=null);e.classList.toggle('tayyor',ok&&!P.ch[k]);e.querySelector('img').src=R+'s-'+(P.ch[k]?1:0)+'.webp'})}
export function ur(i,c){const e=tug[i];if(!e)return;e.classList.remove('pop','no');void e.offsetWidth;e.classList.add(c)}
export function rejim(r){kiyim=r==='kiyim'}

/* ---- zarralar: gulbarg, kapalakdek uçqun, xazon, qor, yaltiroq ---- */
let zc,zx,Z=[];const ZT=[{c:['#ffc4df','#ff9ecb','#fff'],n:22,v:34,t:'p'},{c:['#fff6b0','#ffffff'],n:14,v:-14,t:'o'},{c:['#ff7a1f','#e0391e','#ffc62e'],n:24,v:52,t:'p'},{c:['#fff'],n:60,v:62,t:'o'},{c:['#fff6a0','#bfffb0'],n:26,v:-10,t:'n'},{c:['#ff4f6d','#ffd23d','#4fb8ff','#6fd64a'],n:34,v:60,t:'p'}];
function zar(dt,t){const k=qaysi(),T=ZT[k],w=zc.width,h=zc.height;if(Z.k!==k){Z=Array.from({length:T.n},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*.8,a:Math.random()*6.28,c:T.c[Math.random()*T.c.length|0]}));Z.k=k}zx.clearRect(0,0,w,h);const u=h/400;for(const p of Z){p.y+=T.v*p.r*dt*u;p.x+=Math.sin(t*.8+p.a)*12*dt*u+(T.t==='p'?10*dt*u:0);if(p.y>h+8){p.y=-8;p.x=Math.random()*w}if(p.y<-8){p.y=h+8;p.x=Math.random()*w}if(p.x>w+8)p.x=-8;zx.fillStyle=p.c;
    if(T.t==='p'){zx.save();zx.translate(p.x,p.y);zx.rotate(p.a+t*1.4*p.r);zx.scale(1,Math.abs(Math.cos(t*2.2+p.a))*.8+.2);zx.beginPath();zx.ellipse(0,0,4.2*u*p.r,2.6*u*p.r,0,0,7);zx.fill();zx.restore()}else{zx.globalAlpha=T.t==='n'?.35+.65*Math.abs(Math.sin(t*1.5+p.a*3)):k===1?.55*Math.abs(Math.sin(t+p.a)):.9;zx.beginPath();zx.arc(p.x,p.y,(T.t==='n'?1.5:k===1?1.2:1.8)*u*p.r,0,7);zx.fill();zx.globalAlpha=1}}}

let old=0;function kadr(n){requestAnimationFrame(kadr);const dt=Math.min(.05,(n-old)/1000);old=n;if(!run)return;
  if(!drag){if(Math.abs(vx)>40){TX=X=qis(X+vx*dt);vx*=Math.pow(.03,dt);chiz()}else if(Math.abs(TX-X)>.4){X+=(TX-X)*(1-Math.pow(.002,dt));chiz()}}
  const s=(n-sv)/1000;if(s<1.2&&sv){if(poz!==1)holatQ(1);qoy(Math.abs(Math.sin(s*5.24))*70*(1-s/1.3))}else{if(sv){sv=0;holatQ(0);qoy(0)}if(poz!==1){const b=n%3800<140?2:0;if(b!==poz)holatQ(b)}}
  if(!kiyim)zar(dt,n/1000)}

export function qur(r,ROY,o){cb=o;root=r;osm=OSM.map(c=>el(root,'osm','',{background:`linear-gradient(${c[0]},${c[1]} 45%,${c[2]})`}));el(osm[4],'yul',Array.from({length:70},(x,i)=>`<u style="left:${i*61.8%100}%;top:${i*37.700%62}%;--s:${.2+i%5*.09}vh;animation-delay:${-i%7*.6}s"></u>`).join('')+'<em></em>');
  bul=el(root,'qat');for(let i=0;i<22;i++){const u=i%4===0,s=u?1.15:.5+i%3*.16;el(bul,'bu',`<img src="${R}b${i%3}.webp" alt="">`,{left:i*300-300+i*97%160+'px',top:(u?640+i*53%170:30+i*71%230)+'px',width:640*s+'px',opacity:u?.95:.85,animationDuration:26+i%5*9+'s',animationDelay:-i*7+'s'})}
  xar=el(root,'qat');
  KUN.forEach((k,ki)=>{const s=el(xar,'sah','',{left:ki*W+'px'}),g=J[k];sah.push(s);s.insertAdjacentHTML('beforeend',`<img class="or" src="${R}o-${k}.webp" alt="" draggable="false">`);
    if(g.par){const[x,y]=g.par;s.insertAdjacentHTML('beforeend',`<img class="par" src="${R}parrak.webp" alt="" style="left:${x}px;top:${y}px">`)}
    g.hay.forEach(([n,x,y,u,sc],j)=>{const q=u*sc*(n==='sandiq'?1.75:1.8),e=el(s,n==='sandiq'?'hay sq':'hay '+n,(n==='kapalak'?'':'<span></span>')+`<img src="${R}${n==='sandiq'?'s-0':'h-'+n}.webp" alt="" draggable="false" style="${x>W/2&&n!=='sandiq'?'--f:-1;':''}animation-delay:${-j*.7}s">`,{left:x+'px',top:y+'px',width:q+'px',height:q+'px',zIndex:y|0});e.b=n==='sandiq'?['sandiq',ki]:['narsa',n];if(n==='sandiq')san.push(e)});
    if(g.kub){const[x,y]=g.kub;el(s,'kub',`<img src="${R}kubok.webp" alt="">`,{left:x+'px',top:y+'px'}).b=['narsa','kubok']}
    if(ki<5)g.pad.forEach(([x,y,u],j)=>{const i=ki*5+j,e=el(s,'tu',`<img alt="" draggable="false"><b></b><i></i>`,{left:x+'px',top:y+'px',zIndex:y|0});e.b=['bosqich',i];tug.push(e)})});
  const[dw,y0,y1]=J.darvoza;for(let k=1;k<6;k++)el(xar,'dar',`<img src="${R}darvoza.webp" alt="">`,{left:k*W-dw/2+'px',top:y0+'px',width:dw+'px',height:y1-y0+'px'});
  hm=el(xar,'hm');men=el(xar,'men','<span></span><div>'+'<img alt="" draggable="false">'.repeat(3)+'</div>');men.s=men.children[0];men.t=men.children[1];men.q=[...men.t.children];men.b=['men'];holatQ(0);
  zc=el(root,'zq','<canvas></canvas>').firstChild;zc.width=800;zc.height=400;zx=zc.getContext('2d');
  /* surish va bosish */
  root.addEventListener('pointerdown',e=>{if(kiyim)return;drag={x:e.clientX,y:e.clientY,X,t:performance.now(),lx:e.clientX,m:0,e:e.target};vx=0;try{root.setPointerCapture(e.pointerId)}catch(_){}});
  root.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;if(Math.abs(d)>10)drag.m=1;if(drag.m){const n=performance.now();vx=vx*.6-.4*(e.clientX-drag.lx)/K/Math.max(.004,(n-drag.t)/1000);drag.t=n;drag.lx=e.clientX;TX=X=qis(drag.X-d/K);chiz()}});
  const tam=e=>{if(!drag)return;const d=drag;drag=null;if(d.m){if(performance.now()-d.t>90)vx=0;return}vx=0;let t=d.e;while(t&&t!==root&&!t.b)t=t.parentNode;if(!t||!t.b||e.type!=='pointerup')return;const r=t.getBoundingClientRect();if(t.b[0]==='men')sevin();else if(t.b[0]==='narsa'){t.classList.remove('sak');void t.offsetWidth;t.classList.add('sak')}cb.bosildi(t.b[0],t.b[1],[r.x+r.width/2,r.y+r.height/3])};
  root.addEventListener('pointerup',tam);root.addEventListener('pointercancel',tam);root.addEventListener('wheel',e=>{if(!kiyim)TX=qis(TX+(e.deltaY||e.deltaX)*1.600/K*.6),vx=0},{passive:true});
  X=W/2;olch();requestAnimationFrame(kadr);
  return Promise.all([...sah[0].querySelectorAll('img.or')].map(i=>i.decode().catch(()=>{})))}
