const name='algospace-shell-3052920e95820c94', urls=["app.webmanifest","assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","assets/KaTeX_AMS-Regular-DMm9YOAa.woff","assets/KaTeX_AMS-Regular-DRggAlZN.ttf","assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf","assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff","assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff","assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf","assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf","assets/KaTeX_Fraktur-Bold-BsDP51OF.woff","assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","assets/KaTeX_Fraktur-Regular-CB_wures.ttf","assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff","assets/KaTeX_Main-Bold-Cx986IdX.woff2","assets/KaTeX_Main-Bold-Jm3AIy58.woff","assets/KaTeX_Main-Bold-waoOVXN0.ttf","assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf","assets/KaTeX_Main-BoldItalic-SpSLRI95.woff","assets/KaTeX_Main-Italic-3WenGoN9.ttf","assets/KaTeX_Main-Italic-BMLOBm91.woff","assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","assets/KaTeX_Main-Regular-B22Nviop.woff2","assets/KaTeX_Main-Regular-Dr94JaBh.woff","assets/KaTeX_Main-Regular-ypZvNtVU.ttf","assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf","assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff","assets/KaTeX_Math-Italic-DA0__PXp.woff","assets/KaTeX_Math-Italic-flOr_0UB.ttf","assets/KaTeX_Math-Italic-t53AETM-.woff2","assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf","assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff","assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","assets/KaTeX_SansSerif-Italic-DN2j7dab.woff","assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf","assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf","assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff","assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","assets/KaTeX_Script-Regular-C5JkGWo-.ttf","assets/KaTeX_Script-Regular-D3wIWfF6.woff2","assets/KaTeX_Script-Regular-D5yQViql.woff","assets/KaTeX_Size1-Regular-C195tn64.woff","assets/KaTeX_Size1-Regular-Dbsnue_I.ttf","assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","assets/KaTeX_Size2-Regular-B7gKUWhC.ttf","assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","assets/KaTeX_Size2-Regular-oD1tc_U0.woff","assets/KaTeX_Size3-Regular-CTq5MqoE.woff","assets/KaTeX_Size3-Regular-DgpXs0kz.ttf","assets/KaTeX_Size4-Regular-BF-4gkZK.woff","assets/KaTeX_Size4-Regular-DWFBv043.ttf","assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff","assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf","assets/Reading-BPYTsTjq.js","assets/Reading-DLVrwanO.css","assets/bash-DgJyDXW6.js","assets/cpp-DpqhPWeG.js","assets/github-dark-BQV5ugrc.js","assets/import.worker-DEECS1To.js","assets/index-BHxp3PmX.css","assets/index-DwTFlbtE.js","assets/powershell-DXrKVo3G.js","assets/python-B6Ihcp-E.js","assets/syntax.worker-4jchSMVH.js","icon-192.png","icon-512.png","index.html"].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 for(let i=0;i<urls.length;i+=8)await cache.addAll(urls.slice(i,i+8).map(x=>new Request(x,{cache:'reload',credentials:'omit',referrerPolicy:'no-referrer'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(k.startsWith('algospace-shell-')&&k!==name)await caches.delete(k)
})()))
self.addEventListener('message',e=>{if(e.data==='health')e.waitUntil((async()=>{
 const c=await caches.open(name),keys=new Set((await c.keys()).map(x=>x.url))
 e.ports[0].postMessage({ready:urls.every(x=>keys.has(x)),id:name})
})())})
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 const key=r.mode==='navigate'?new URL('index.html',self.registration.scope).href:r.url
 if(!urls.includes(key)){e.respondWith(new Response('',{status:404}));return}
 e.respondWith((async()=>{
 const c=await caches.open(name),old=await c.match(key)
 if(old)return old
 const res=await fetch(key,{credentials:'omit',referrerPolicy:'no-referrer'})
 if(res.ok)await c.put(key,res.clone())
 return res
 })())
})