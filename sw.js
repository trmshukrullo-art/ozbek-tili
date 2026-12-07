/* Internetsiz ishlash: yo'l -> hash (fayllar.json), fayl keshda hash bo'yicha bir marta turadi. Xarita keshga hamma fayl yuklangach yoziladi (pwa.js), shuning uchun versiyalar aralashmaydi. */
const B=new URL('./',location).pathname,XAR=B+'fayllar.json';let M=null;
const kesh=()=>caches.open('oz');
const xar=async()=>{if(!M){const r=await (await kesh()).match(XAR);if(r)M=await r.json()}return M||{}};
addEventListener('install',e=>e.waitUntil(skipWaiting()));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('message',e=>{if(e.data==='yangi')M=null});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(B)||u.pathname===XAR)return;e.respondWith(ber(e.request,decodeURIComponent(u.pathname.slice(B.length))||'index.html'))});
async function ber(q,p){const h=(await xar())[p],r=h&&await (await kesh()).match(B+'_h/'+h);if(!r)return fetch(q);
  /* iPhone tovushni faqat bo'lak-bo'lak (206) so'raydi */
  const g=/^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range')||'');if(!g)return r;
  const b=await r.blob(),a=+g[1],z=Math.min(b.size-1,g[2]?+g[2]:b.size-1);if(a>z)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+b.size}});
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'','Content-Length':z-a+1,'Content-Range':`bytes ${a}-${z}/${b.size}`,'Accept-Ranges':'bytes'}})}
