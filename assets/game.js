/* KamaCosmo: те же правила, что в старой версии (победа 1000 очков, рекорд kc_best) */
(()=>{
const W=160,H=144,PY=H-16,WIN=1000,STEP=1000/60
const SP=[["..#......#..","...#....#...","..########..",".##.####.##.","############","#.########.#","#.#......#.#","...##..##..."],
["....####....",".##########.","############","###..##..###","############","...##..##...","..##.##.##..","##........##"],
["...##..##...","....####....","..########..",".##.####.##.","############",".#.#.##.#.#.","#..........#",".#........#."]]
const CUP=["..########..",".##########.","..########..","..##.##.##..","..##.##.##..","...######...","...######..."]
class KC{
 constructor(cv,o){this.cv=cv;this.c=cv.getContext('2d');this.o=o;this.state=o.demo?'playing':'idle';this.keys={};this.best=0;try{this.best=+localStorage.getItem('kc_best')||0}catch(e){}
  this.stars=Array.from({length:46},()=>[Math.random()*W,Math.random()*H,.08+Math.random()*.32]);this.reset();if(!o.demo)this.ui();this.f=0}
 reset(){this.score=0;this.level=1;this.x=W/2-6;this.b=[];this.cool=0;this.boom=[];this.wave()}
 wave(){this.e=[];for(let r=0;r<3;r++)for(let c=0;c<7;c++)this.e.push({x:14+c*18,y:16+r*13,t:r,on:true});this.d=1}
 step(){this.f++;for(const s of this.stars){s[1]+=s[2];if(s[1]>H){s[1]=0;s[0]=Math.random()*W}}
  this.boom=this.boom.filter(p=>(p.l-=1)>0&&(p.x+=p.a,p.y+=p.b,1));if(this.state!=='playing')return
  const k=this.keys,al=this.e.filter(e=>e.on)
  if(this.o.demo){const t=al.reduce((a,e)=>!a||e.y>a.y?e:a,null);if(t){const g=t.x+this.d*6;k.left=g<this.x-2;k.right=g>this.x+2;k.shoot=Math.abs(g-this.x)<7}}
  if(k.left)this.x-=1.3;if(k.right)this.x+=1.3;this.x=Math.max(2,Math.min(W-14,this.x))
  if(this.cool>0)this.cool--;if(k.shoot&&!this.cool){this.b.push({x:this.x+5.5,y:PY-2});this.cool=14}
  this.b=this.b.filter(b=>(b.y-=2.4)>-4)
  const v=.22*(1+this.level*.25)*(1+(1-al.length/21)*1.5);let edge=false
  for(const e of al){e.x+=this.d*v;if(e.x<2||e.x>W-14)edge=true}
  if(edge){this.d*=-1;for(const e of al)e.y+=4}
  for(const b of this.b)for(const e of al)if(e.on&&b.y>-4&&b.x>=e.x&&b.x<=e.x+12&&b.y>=e.y&&b.y<=e.y+8){e.on=false;b.y=-9;this.score+=[30,20,10][e.t];for(let i=0;i<9;i++)this.boom.push({x:e.x+6,y:e.y+4,a:(Math.random()-.5)*1.8,b:(Math.random()-.5)*1.8,l:16+Math.random()*12});break}
  if(this.o.demo){if(!this.e.some(e=>e.on)||al.some(e=>e.y>86))this.wave();return}
  if(al.some(e=>e.on&&e.y+8>=PY-2))return this.end('lost');if(this.score>=WIN)return this.end('won')
  if(!this.e.some(e=>e.on)){this.level++;this.wave()}}
 end(s){this.state=s;this.keys={};if(this.score>this.best){this.best=this.score;try{localStorage.setItem('kc_best',this.best)}catch(e){}}this.hud()}
 px(m,x,y,col){const c=this.c;c.fillStyle=col;m.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')c.fillRect(x+i,y+j,1.04,1.04)})}
 draw(){const c=this.c,cv=this.cv,d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const s=this.o.demo?Math.max(w/W,h/H*1.0):w/W,ox=this.o.demo?(w-W*s)/2:0;c.setTransform(d,0,0,d,0,0);c.fillStyle=this.o.demo?'#050505':'#0c0c0c';c.fillRect(0,0,w,h);c.setTransform(s*d,0,0,s*d,ox*d,0)
  c.fillStyle='#8d8a84';for(const t of this.stars)c.fillRect(t[0],t[1],.6,.6)
  const bob=Math.floor(this.f/18)%2;for(const e of this.e)e.on&&this.px(SP[e.t],e.x,e.y+(bob&&e.t===1?.5:0),['#ff4a2b','#f4efe6','#ff8a5c'][e.t])
  c.fillStyle='#ff4a2b';for(const b of this.b)c.fillRect(b.x,b.y,1.2,4);c.fillStyle='#ffd9c9';for(const p of this.boom)c.fillRect(p.x,p.y,1,1)
  const py=this.o.demo?Math.min(PY,h/s*.62):PY;this.px(CUP,this.x,py,'#f4efe6');c.fillStyle='#ff4a2b';c.fillRect(this.x+3,py+3,6,2)}
 run(on){if(on&&!this.r){let l=performance.now(),a=0;const f=t=>{a+=Math.min(100,t-l);l=t;while(a>=STEP){this.step();a-=STEP}this.draw();if(!this.o.demo)this.hud();this.r=requestAnimationFrame(f)};this.r=requestAnimationFrame(f)}else if(!on&&this.r){cancelAnimationFrame(this.r);this.r=0}}
 hud(){const s=this.state+this.score+this.best;if(s===this._h)return;this._h=s;const q=x=>document.querySelector(x);q('[data-score]').textContent=this.score;q('[data-best]').textContent=Math.max(this.best,this.score);const o=q('[data-over]');o.classList.toggle('on',this.state!=='playing');o.dataset.s=this.state}
 start(){if(this.state==='playing')return;this.reset();this.state='playing';this.hud()}
 ui(){document.querySelector('[data-start]').onclick=e=>{e.currentTarget.blur();this.start()}
  const M={ArrowLeft:'left',ArrowRight:'right',a:'left',d:'right',' ':'shoot',z:'shoot'}
  addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.target.closest('a,button')){this.start();return}const k=M[e.key];if(k&&this.state==='playing'){e.preventDefault();this.keys[k]=true}})
  addEventListener('keyup',e=>{const k=M[e.key];if(k)this.keys[k]=false});addEventListener('blur',()=>this.keys={})
  document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);b.classList.add('dn');this.keys[k]=true});for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>{b.classList.remove('dn');this.keys[k]=false});b.addEventListener('contextmenu',e=>e.preventDefault())})
  document.addEventListener('visibilitychange',()=>this.run(!document.hidden));this.run(true)}
}
window.KC=KC
})()
