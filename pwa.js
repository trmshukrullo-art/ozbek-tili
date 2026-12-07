/* Sayt (iPhone) varianti: bosh ekranga qo'shish yo'riqnomasi va internetsiz o'ynash uchun yuklab olish */
(()=>{const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),ilova=navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||location.hash==='#ilova';
document.head.insertAdjacentHTML('beforeend',`<style>#pw{position:fixed;left:50%;bottom:2.4vh;transform:translateX(-50%);z-index:9;padding:.5em 1.1em;border-radius:99px;background:rgba(255,255,255,.94);font-weight:600;font-size:max(13px,calc(var(--u)*3.4));white-space:nowrap;display:none;align-items:center;gap:.4em;pointer-events:none}.kirish #pw.on{display:flex}#pw svg{width:1.5em;height:1.5em}</style>`);
const el=document.createElement('div');el.id='pw';document.body.append(el);const yoz=t=>{el.innerHTML=t;el.classList.toggle('on',!!t)};
if(ios&&!ilova)yoz('Safari: <svg viewBox="0 0 24 24" fill="none" stroke="#2a8bea" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9H6v12h12V9h-2M12 15V2.500M8 6l4-3.500L16 6"/></svg> Ulaşiş → Boş ekranga qöşiş');
if(!('serviceWorker'in navigator))return;navigator.serviceWorker.register('sw.js').catch(()=>{});
if(ilova)addEventListener('load',()=>yukla().catch(()=>yoz('')));
async function yukla(){const B=new URL('./',location).pathname,c=await caches.open('oz'),j=await fetch('fayllar.json',{cache:'no-store'});if(!j.ok)return;const m=await j.clone().json(),e=await c.match(B+'fayllar.json'),em=e?await e.json():null;
  if(em&&JSON.stringify(em)===JSON.stringify(m))return;navigator.storage?.persist?.();
  const bor=new Set((await c.keys()).map(r=>new URL(r.url).pathname)),Q=new Map;for(const p in m)if(!bor.has(B+'_h/'+m[p]))Q.set(m[p],p);const L=[...Q],n=new Set(Object.values(m)).size;let d=n-L.length,xato=0;
  const ish=async()=>{for(let x;x=L.pop();){const[h,p]=x;for(let t=0;;t++)try{const r=await fetch(p+'?'+h,{cache:'no-store'});if(!r.ok)throw r.status;await c.put(B+'_h/'+h,r);break}catch(_){if(t>2){xato++;break}await new Promise(r=>setTimeout(r,1500))}d++;yoz(`Internetsiz öynaş uçun yuklanmoqda: ${d*100/n|0}%`)}};
  await Promise.all([1,2,3,4,5,6].map(ish));if(xato)return yoz('');  /* qolgani keyingi ochilishda davom etadi */
  await c.put(B+'fayllar.json',j);navigator.serviceWorker.controller?.postMessage('yangi');const k=new Set(Object.values(m).map(h=>B+'_h/'+h));for(const r of await c.keys()){const u=new URL(r.url).pathname;if(u.includes('/_h/')&&!k.has(u))await c.delete(r)}
  yoz('Tayyor! Endi internetsiz ham işlaydi');setTimeout(()=>yoz(''),5000)}
window._pw={yukla}})();
