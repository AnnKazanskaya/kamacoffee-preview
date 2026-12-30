(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:900px)')
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),root=document.documentElement
let vh=innerHeight,vw=root.clientWidth
/* язык */
$$('[data-l]').forEach(b=>b.addEventListener('click',()=>{const l=b.dataset.l;try{localStorage.setItem('i18nextLng',l)}catch(e){}const go=()=>{setL(l);split();fit();redo()};document.startViewTransition&&!calm?(root.classList.add('lt'),document.startViewTransition(go).finished.catch(()=>{})):go()}))
/* мобильное меню */
const mb=$('.mb'),ov=$('.ov')
const menu=on=>{mb.setAttribute('aria-expanded',on);ov.classList.toggle('on',on);ov.inert=!on;document.body.classList.toggle('lock',on);root.classList.toggle('menu-on',on)}
mb.onclick=()=>menu(!ov.classList.contains('on'));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));addEventListener('pagehide',()=>menu(false));wide.addEventListener('change',()=>menu(false))
/* фраза, которая наполняется по словам */
let words=[];const fill=$('.fill')
function split(){if(!fill)return;fill.innerHTML=fill.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');words=$$('.w',fill)}
split()
/* появление */
const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.style.setProperty('--dl',Math.round(90*Math.pow(k++,.8))+'ms');t.classList.add('in');io.unobserve(t);$$('[data-n]',t).forEach(count)})},{rootMargin:'0px 0px -12% 0px'})
$$('[data-r]').forEach(e=>io.observe(e))
function count(n){if(calm)return;const to=+n.dataset.n,t0=performance.now();(function f(t){const q=cl((t-t0)/1100);n.textContent=Math.round(to*(1-Math.pow(1-q,4)));q<1&&requestAnimationFrame(f)})(t0)}
/* звёзды */
const sc=$('.stars');let drawStars
if(sc){const c=sc.getContext('2d');let S=[];drawStars=(p=0,t=0)=>{const d=Math.min(2,devicePixelRatio||1),w=sc.clientWidth,h=sc.clientHeight;if(sc.width!==Math.round(w*d)){sc.width=w*d;sc.height=h*d;S=Array.from({length:Math.round(w*h/5200)},()=>[Math.random()*w,Math.random()*h,Math.random()**3*1.3+.35,Math.random()*6])}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);c.fillStyle='#fff';for(const s of S){c.globalAlpha=.35+.45*Math.abs(Math.sin(t/1400+s[3]));c.beginPath();c.arc(s[0],(s[1]-p*s[2]*130+h)%h,s[2],0,7);c.fill()}}}
/* кадры со стаканом */
/* кадры лежат сжатыми, рядом с текущим местом держим готовые к показу; между соседними кадрами плавный переход */
const how=$('[data-how]'),N=121;let pos=0,paint
if(how){const cv=$('canvas',how),hc=cv.getContext('2d',{alpha:false}),dir=vw*Math.min(2,devicePixelRatio||1)>1000?'d':'m',W=dir==='d'?720:540,H=W/9*16,blobs=[],bm=new Map(),wait=new Set();cv.width=W;cv.height=H;hc.fillStyle='#050505';hc.fillRect(0,0,W,H)
 let started=false,la=-1,lb=-1,lf=0,near=false
 const url=i=>`/kamacoffee-preview/assets/frames/${dir}/${String(i+1).padStart(3,'0')}.webp`
 const decode=b=>window.createImageBitmap?createImageBitmap(b):new Promise((r,j)=>{const im=new Image();im.src=URL.createObjectURL(b);im.decode().then(()=>r(im),j)})
 const feed=()=>{if(!near)return;const c=Math.round(pos);for(const[i,b]of bm)if(i%8&&Math.abs(i-c)>16){b.close&&b.close();bm.delete(i)}
  const go=i=>{if(wait.size>=4||i<0||i>=N||!blobs[i]||bm.has(i)||wait.has(i))return;wait.add(i);decode(blobs[i]).then(b=>{bm.set(i,b);paint()},()=>{blobs[i]=null}).finally(()=>{wait.delete(i);feed()})}
  for(let d=0;d<=11;d++){go(c+d);go(c-d)}for(let i=0;i<N;i+=8)go(i)}
 paint=()=>{const a=Math.min(N-1,Math.floor(pos)),n=Math.min(N-1,a+1);let x=a,y=n,f=pos-a;if(!bm.has(a)||!bm.has(n)){let b=-1,bd=999;for(const i of bm.keys()){const d=Math.abs(i-pos);if(d<bd){bd=d;b=i}}if(b<0)return;x=y=b;f=0}
  if(x===la&&y===lb&&Math.abs(f-lf)<.03)return;la=x;lb=y;lf=f;hc.globalAlpha=1;hc.drawImage(bm.get(x),0,0,W,H);if(f>.03&&y!==x){hc.globalAlpha=f;hc.drawImage(bm.get(y),0,0,W,H)}}
 how._feed=feed
 const load=()=>{if(started)return;started=true;const order=[];for(const st of[8,4,2,1])for(let i=0;i<N;i+=st)order.includes(i)||order.push(i);let q=0;const next=()=>{if(q>=order.length)return;const i=order[q++];fetch(url(i)).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{blobs[i]=b;feed()}).catch(()=>{}).finally(next)};for(let k=0;k<6;k++)next()}
 new IntersectionObserver(e=>{near=e[e.length-1].isIntersecting;if(near){load();feed()}else{for(const b of bm.values())b.close&&b.close();bm.clear();la=-1}},{rootMargin:'160% 0px'}).observe(how)}
const howLi=how?$$('li',how):[],howPg=how?$$('.pg i',how):[]
/* меню напитков */
const bars=$$('[data-bar]').map(el=>{const tr=$('.track',el),sl=$$('.slide',el),gl=$('.glass',el),im=$$('img',gl),cnt=$('.cnt b',el),col=sl.map(s=>s.dataset.c.match(/\w\w/g).map(x=>parseInt(x,16)));let i=0
 const go=k=>{k=cl(k,0,sl.length-1);tr.scrollTo({left:k*tr.clientWidth,behavior:calm?'auto':'smooth'})}
 const upd=()=>{const p=cl(tr.scrollLeft/(tr.clientWidth||1),0,sl.length-1),a=Math.floor(p),b=Math.min(a+1,sl.length-1),f=p-a,r=Math.round(p)
  el.style.setProperty('--bg',`rgb(${col[a].map((v,j)=>Math.round(v+(col[b][j]-v)*f))})`)
  im.forEach((m,k)=>{m.style.opacity=k===a?(f<.5?1:2-2*f):k===b&&f?(f>.5?1:2*f):0;if((k===a||k===b||k===b+1)&&m.loading==='lazy')m.loading='eager'})
  gl.style.setProperty('--tilt',(calm?0:Math.sin(f*Math.PI)*(tr._v>=0?-1:1)*13)+'deg')
  if(r!==i||!cnt._){i=r;cnt._=1;cnt.textContent=String(r+1).padStart(2,'0')}}
 let last=0;tr.addEventListener('scroll',()=>{tr._v=tr.scrollLeft-last;last=tr.scrollLeft;requestAnimationFrame(upd)},{passive:true})
 $$('.rb',el).forEach(b=>b.onclick=()=>go((i+ +b.dataset.d+sl.length)%sl.length))
 tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(i+(e.key==='ArrowRight'?1:-1))}})
 let d=null;tr.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){d={x:e.clientX,l:tr.scrollLeft,i}}})
 addEventListener('pointermove',e=>{if(!d)return;if(Math.abs(e.clientX-d.x)>4)tr.classList.add('drag');tr.scrollLeft=d.l-(e.clientX-d.x)})
 addEventListener('pointerup',e=>{if(!d)return;const m=e.clientX-d.x,k=d.i-(Math.abs(m)>60?Math.sign(m):0);d=null;if(Math.abs(m)>4){go(k);setTimeout(()=>tr.classList.remove('drag'),calm?0:520)}})
 upd();return{el,tr,go,upd,idx:()=>i}})
/* размер огромных названий под ширину */
function fit(){const cs=root.lang==='cs';$$('.big').forEach(h=>{const n=$('.in',h);n.style.cssText='--fs:100px;--sy:1';const ws=$$('b',n),m=Math.max(...ws.map(b=>{b.style.display='inline-block';const w=b.offsetWidth;b.style.display='';return w})),lh=cs?.98:.8,H=h.clientHeight,k=ws.length*lh;n.style.lineHeight=lh;const fs=Math.min((h.clientWidth-20)/m*100,H/k*1.02);n.style.cssText=`line-height:${lh};--fs:${fs}px;--sy:${cl(H/(fs*k),1,2.1)}`})}
fit();document.fonts&&document.fonts.ready.then(()=>{fit();redo()})
$$('[data-go]').forEach(b=>b.onclick=()=>{const B=bars[0];scrollTo({top:0,behavior:calm?'auto':'smooth'});B.tr.scrollTo({left:b.dataset.go*B.tr.clientWidth,behavior:'auto'})})
/* планеты */
const solar=$('[data-solar]'),orb=solar&&$('.orb',solar),pls=solar?$$('.pl',solar):[];let om=0,pc=[];const measure=()=>{if(!solar)return;om=orb.scrollWidth-vw;pc=pls.map(p=>p.offsetLeft+p.offsetWidth/2)}
/* прокрутка: всё считаем в одном кадре, значения плавно догоняют */
const items=[]
const add=(el,fn)=>el&&items.push({el,fn,v:null,on:true})
const prog=(r,h)=>cl(-r.top/(r.height-h||1))
const through=r=>cl((vh/2-(r.top+r.height/2))/(vh/2+r.height/2),-1,1)
const hero=$('[data-hero]')
add(hero,{t:r=>prog(r,vh),s:(e,v)=>{e.style.setProperty('--p',v.toFixed(4));heroP=v}});let heroP=0
if(how)add(how,{t:r=>prog(r,vh),s:(e,v)=>{e.style.setProperty('--hf',cl(v*9-1).toFixed(2));pos=cl(v/.94)*(N-1);paint();how._feed();const s=Math.min(3,Math.floor(v*4));howLi.forEach((l,i)=>{l.classList.toggle('on',i===s);l.classList.toggle('was',i<s)});howPg.forEach((g,i)=>g.style.setProperty('--f',cl(v*4-i).toFixed(3)))}})
if(solar)add(solar,{t:r=>prog(r,vh),s:(e,v)=>{const m=om;orb.style.setProperty('--x',(-m*v)+'px');pls.forEach((p,i)=>{const c=(pc[i]-m*v-vw/2)/vw;p.style.setProperty('--q',cl(c,-1,1).toFixed(3));p.style.setProperty('--a',cl(Math.abs(c)).toFixed(3))})}})
$$('[data-float],[data-spin],.land-im').forEach(e=>{const h=e.closest('section');add(h,{t:through,s:(_,v)=>e.style.setProperty('--v',v.toFixed(4))})})
$$('.prague').forEach(h=>add(h,{t:r=>cl((vh-r.top)/(vh+r.height*.4)),s:(e,v)=>$('[data-z]',e).style.setProperty('--s',v.toFixed(4))}))
$$('[data-wipe]').forEach(h=>add(h,{t:r=>{const q=(h.querySelector('.ph')||h).getBoundingClientRect();return cl((vh*.8-q.top)/(q.height*.85))},s:(e,v)=>e.style.setProperty('--w',v.toFixed(4))}))
$$('[data-land]').forEach(h=>{const f=$('.fr',h);add(h,{t:()=>{const q=f.offsetParent.getBoundingClientRect(),y=q.top+q.height*.6;return h.classList.contains('top')&&scrollY<10?1:cl((vh*1.05-y)/(vh*.42))},s:(e,v)=>f.style.setProperty('--k',v.toFixed(4))})})
$$('[data-ing]').forEach(h=>add(h,{t:r=>cl((vh-r.top)/(vh*.85)),s:(e,v)=>e.style.setProperty('--e',(1-Math.pow(1-v,3)).toFixed(4))}))
if(fill)add(fill,{t:r=>cl((vh*.86-r.top)/(vh*.42+r.height*.62)),s:(e,v)=>words.forEach((w,i)=>{const o=cl(v*words.length*1.08-i,.16,1).toFixed(2);if(w._o!==o){w._o=o;w.style.setProperty('--o',o)}})})
let raf=0,ly=scrollY;const hd=$('.hd')
let lt=0
function tick(now){raf=0;const dt=lt?Math.min(50,now-lt):16.7,k=calm?1:1-Math.exp(-dt/70);let busy=false;const job=[]
 for(const i of items){const r=i.el.getBoundingClientRect();if(r.bottom<-vh*.6||r.top>vh*1.6){if(i.v!==null&&i.done)continue}const t=i.fn.t(r),was=i.v;if(i.v===null)i.v=t;else i.v+=(t-i.v)*k;if(Math.abs(t-i.v)<.0004){i.v=t;i.done=true}else{busy=true;i.done=false}if(i.v!==was)job.push(i)}
 for(const i of job)i.fn.s(i.el,i.v)
 lt=busy?now:0;if(busy)ping()}
function ping(){raf||(raf=requestAnimationFrame(tick))}
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-ly)>6){hd.classList.toggle('up',y>ly&&y>vh*.5);ly=y}ping()},{passive:true})
const redo=()=>{measure();items.forEach(i=>i.v=null);ping()};measure();addEventListener('load',redo);addEventListener('resize',()=>{const w=root.clientWidth,ch=w!==vw;vh=innerHeight;vw=w;measure();if(ch){fit();bars.forEach(b=>{b.tr.scrollLeft=b.idx()*b.tr.clientWidth;b.upd()})}ping()})
ping()
/* звёзды мерцают и медведь следит за мышью, пока герой на экране */
if(hero){let vis=true,mx=0,tx=0,n=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting;vis&&!calm&&loop()}).observe(hero);addEventListener('pointermove',e=>{if(e.pointerType==='mouse')tx=(e.clientX/vw-.5)*-34},{passive:true});let on=false
 const loop=t=>{if(!vis){on=false;return}if(t===undefined){if(on)return;on=true}mx+=(tx-mx)*.06;const q=mx.toFixed(1);if(q!==hero._q){hero._q=q;hero.style.setProperty('--mx',q+'px')};if(n++%2===0)drawStars(heroP,performance.now());requestAnimationFrame(loop)};drawStars(0,900)}
/* демо игры на главной */
const demo=$('[data-demo]');if(demo&&window.KC){const g=new KC(demo,{demo:true});new IntersectionObserver(e=>g.run(e[0].isIntersecting&&!calm)).observe(demo);g.draw()}
const gm=$('[data-game]');if(gm&&window.KC)window.kc=new KC(gm,{})
})()
