const get = id=>document.getElementById(id)
const frames=[
 ['FenceBreak','“That fence was already like that.”','Buck flies out as the pickets scatter'],
 ['FenceHedge','The tub takes a dive','Buck reaches the target while the tub sinks'],
 ['CanGlance','Jett checks the cargo','Jett looks down at the can'],
 ['Headwind','“Which way’s the wind?”','The scarlet range flag blows left above the pool'],
 ['Flight','Pool Party','Rider soaring toward the floating bullseye'],
 ['DoubleAir','Double Trouble','Rider leaving the blue second ramp'],
 ['TrampolineAir','Trampoline','A bounce off the backyard trampoline'],
 ['FenceJump','Fence Negotiations','A close call over the breakaway fence'],
 ['DeliveryJump','Special Delivery','A strawberry cake rides on the front tray'],
 ['Flip','“Which way is up?”','Rider upside down above the pool'],
 ['Wipeout','“I meant to do that.”','A splash just short of the target'],
 ['Victory','“Right on the money!”','Overhead view of the landing marker'],
 ['RiderFlightJett','Jett takes the wheel','Jett takes flight in the yellow tub']
]
let frame=0, timer
const dots=frames.map((item,i)=>{
 const button=document.createElement('button')
 button.setAttribute('aria-label','Show photo '+(i+1))
 button.onclick=()=>select(i)
 document.querySelector('.dots').append(button)
 return button
})
function select(i,manual=true){
 if(manual) clearInterval(timer)
 frame=(i+frames.length)%frames.length
 const [file,caption,alt]=frames[frame]
 get('shot').src=file+'.png?v=018r2'
 get('shot').alt=alt
 document.querySelector('figcaption').textContent=caption
 dots.forEach((b,j)=>b.setAttribute('aria-pressed',frame===j))
}
get('prev').onclick=()=>select(frame-1)
get('next').onclick=()=>select(frame+1)
select(0,false)
const sky=document.querySelector('canvas'),ctx=sky.getContext('2d')
let w,h,stars,bursts=[],request,last=0
function resize(){
 w=sky.width=sky.clientWidth
 h=sky.height=sky.clientHeight
 stars=Array.from({length:Math.round(w/9)},()=>[Math.random()*w,Math.random()*h,Math.random()*4+1])
}
resize()
window.addEventListener('resize',resize)
function burst(x,y,t){
 bursts.push({x,y,t,color:['#ffdb55','#ff5841','#89eaff'][Math.floor(Math.random()*3)]})
}
function draw(t){
 ctx.clearRect(0,0,w,h)
 for(const [x,y,r] of stars){
  if(w>760? x<w*.43 || (x>w*.52 && x<w*.91): x>w*.09 && x<w*.91)continue
  ctx.globalAlpha=.58+.38*Math.sin(t/600+x)
  ctx.fillStyle='#fff5b9'
  ctx.beginPath()
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4,l=j%2?r*.32:r*1.6
   ctx.lineTo(x+l*Math.cos(a),y+l*Math.sin(a))
  }
  ctx.fill()
 }
 if(t-last>1650){last=t;burst(w*(Math.random()<.5?(w<761?.08:.47):.94),90+Math.random()*h*.46,t)}
 bursts=bursts.filter(b=>t-b.t<1450)
 for(const b of bursts){
  const p=Math.max(0,(t-b.t)/1450)
  ctx.globalAlpha=1-p
  ctx.strokeStyle=b.color
  ctx.lineWidth=2.5
  for(let j=0;j<32;j++){
   const a=j*Math.PI/16,r=(j%2?72:118)*(1-(1-p)**3)
   const dx=Math.cos(a)*r,dy=Math.sin(a)*r
   ctx.beginPath()
   ctx.moveTo(b.x+dx*(.67+p*.33),b.y+dy*(.67+p*.33)+45*p*p)
   ctx.lineTo(b.x+dx,b.y+dy+45*p*p)
   ctx.stroke()
  }
 }
 request=requestAnimationFrame(draw)
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function effects(){
 document.body.classList.toggle('paused',paused)
 get('motion').textContent=paused?'▶':'Ⅱ'
 get('motion').setAttribute('aria-label',paused?'Start effects':'Pause effects')
 clearInterval(timer)
 cancelAnimationFrame(request)
 if(paused)ctx.clearRect(0,0,w,h)
 else{
  request=requestAnimationFrame(draw)
  timer=setInterval(()=>select(frame+1,false),4700)
 }
}
get('motion').onclick=()=>{paused=!paused;effects()}
effects()
