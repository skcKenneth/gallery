// Mathematical cover illustrations, generated locally at build time. No network or fonts.
import sharp from 'sharp'
import {mkdir, readFile} from 'node:fs/promises'
const {videos,featured} = JSON.parse(await readFile('src/data/videos.json','utf8'))
await mkdir('public/art',{recursive:true})
const shades = [
 ['071f29','114d52','8afbe0','9dcdff','ffda82'],
 ['241633','502747','ffac61','ce90ff','ffe6b0'],
 ['061b20','0c413b','73f0cb','ffba75','e2fffa'],
 ['191a38','343167','a8baff','f79b9f','fff4c0'],
 ['281428','642945','fda775','ffdf94','f7ece5'],
 ['0b1a36','2a396d','89cffa','c8acff','ffdda2'],
 ['102025','1b403a','a3e1ac','78ddce','ffd990'],
 ['17182f','202f58','61dbd1','68b3fe','fff1bd']
]
const pi=Math.PI, tau=2*pi, cos=Math.cos, sin=Math.sin
const fixed=n=>+n.toFixed(2)
const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
const palette={ 'window-bias':0,'heat-source':1,hotspot:4,'melt-pond':7,turing:2,solar:6,
 'macau-2025-26-senior':5,'macau-2024-25-senior':6,'macau-2023-24-senior':4,'macau-2022-23-senior':3 }
async function poster(v,wide=false){
 const {id}=v
 const seed=[...id].reduce((n,l)=>(n*31+l.charCodeAt(0))%997,0)
 const q=v.question || 0
 const mode=id.endsWith('22-23-senior-q2')?2:id.endsWith('24-25-senior-q3')?4:palette[id]??seed%8
 const pal=shades[mode]
 const w=wide?1760:960,h=wide?632:492,s=h*.5,x=w*(wide?.73:.5)
 const svg=[`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs>
 <radialGradient id="bg" cx="${x/w}" cy=".48" r=".67"><stop stop-color="#${pal[1]}"/><stop offset="1" stop-color="#${pal[0]}"/></radialGradient>
 <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r="1.1" fill="#${pal[2]}" opacity=".22"/></pattern></defs>
 <rect width="100%" height="100%" fill="url(#bg)"/><rect width="100%" height="100%" fill="url(#dots)"/>
 <g transform="translate(${x},${s}) scale(${s/250})" stroke-linejoin="round" stroke-linecap="round" fill="none">`]
 function line(points,c=2,opacity=.75,width=1.65){
  const path=points.map(([x,y])=>fixed(x*250)+','+fixed(y*250)).join(' ')
  svg.push(`<polyline points="${path}" stroke="#${pal[c]}" stroke-width="${width}" opacity="${fixed(opacity)}"/>`)
 }
 function dot(x,y,r,c=4,o=1){
  svg.push(`<circle cx="${fixed(x*250)}" cy="${fixed(y*250)}" r="${r}" fill="#${pal[c]}" opacity="${fixed(o)}"/>`)
 }
 function ring(cx,cy,rx,ry=rx,c=2,opacity=.6,width=1.5){
  svg.push(`<ellipse cx="${fixed(cx*250)}" cy="${fixed(cy*250)}" rx="${fixed(rx*250)}" ry="${fixed(ry*250)}" stroke="#${pal[c]}" stroke-width="${width}" opacity="${fixed(opacity)}"/>`)
 }
 if(id==='window-bias'){
  for(let j=0;j<=55;j++){
   const u=j/55
   line(seq(320,t=>{
    const f=t*tau, r=.692+.115*cos(9*f+3*u)+.029*cos(26*f-u*1.5)
    return [1.35*r*cos(f)+.43*(u-.5), .73*r*sin(f)+.79*(u-.5)+.08*sin(3*f)]
   }),j<25?2:j<40?3:4,.35+.48*u,wide?1.12:1.55)
  }
 }else if(id==='heat-source'){
  for(const d of [-1,1]){
   for(let j=0;j<19;j++)ring(.60*d,0,.10+.056*j,.08+.046*j,d>0?2:3,.92-j*.033,2)
   dot(.6*d,0,5,d>0?2:3)
  }
  line([[0,-.83],[0,.83]],4,.45,1.2);dot(0,0,6)
 }else if(id==='hotspot'){
  for(let i=0;i<38;i++){
   const u=i/37
   line(seq(180,t=>{const f=t*tau;return [.78*cos(f)*(.28+u)+.51*(1-u),.65*sin(f)*(.3+u)+.17*cos(3*f+u*5)*u]}),u<.48?4:2,.9-u*.53)
  }
 }else if(id==='melt-pond'){
  for(let i=0;i<26;i++){
   const u=i/25
   line(seq(180,t=>{const f=t*tau,r=(1-.022*i)*(.99+.15*cos(4*f)+.07*sin(8*f));return [r*1.26*cos(f),r*(.83+.23*sin(3*f))*sin(f)]}),i%7?2:4,.35+.52*u)
  }
 }else if(id==='turing'){
  for(let i=-30;i<=30;i++){
   const y=i/30
   line(seq(160,t=>{const x=3.55*(t-.5);return [x,.82*y+.13*sin(10*x+4*y+sin(5*y))+.08*cos(8*y-6*x)]}),i%12?2:3,.26+.5*cos(y*1.5),2)
  }
 }else if(id==='solar'){
  for(let i=0;i<90;i++){
   const a=tau*i/90,r=.61+.25*(1+cos(7*a))/2
   line([[.39*cos(a),.39*sin(a)],[r*cos(a),r*sin(a)]],i%4?4:2,.74,2.7)
  }
  ring(0,0,.33,.33,4,.9,3);ring(0,0,.96,.96,2,.35)
 }else if(id==='macau-2025-26-senior'||/square-tile/.test(v.src)){
  for(let i=0;i<28;i++){const r=.85-.018*i;line(seq(4,t=>[r*1.34*cos(t*tau+.033*i),r*sin(t*tau+.033*i)]),2+i%3,.85,2)}
 }else if(id==='macau-2024-25-senior'||/chord/.test(v.src)){
  for(let i=0;i<44;i++)line(seq(1,t=>[.82*cos(.073*i+1.74*t),.82*sin(.073*i+1.74*t)]),2+i%3,.73)
  ring(0,0,.82,.82,4,1,3)
 }else if(id.endsWith('22-23-senior-q2')){
  for(let d=0;d<3;d++){
   svg.push(`<g transform="rotate(${120*d-9})">`)
   for(let k=0;k<22;k++){
    const t=k/21
    line(seq(130,u=>[.86*((.32+t*.15)*sin(u*tau+.44*t)+.137*sin(2*u*tau)),.86*(-.24-(.74-.13*t)*cos(u*tau))]),d+2,.34+.52*t,1.6)
   }
   dot(0,-.91,5,2+d);svg.push('</g>')
  }
  ring(0,0,.91,.91,2,.25);dot(0,0,6)
 }else if(id.endsWith('24-25-senior-q3')||/circle|triang|incircle/.test(v.src)){
  const a=.4+.01*(seed%82),x=.84*cos(a),y=.84*sin(a)
  line([[-1.32,0],[1.32,0]],4);line([[0,-.92],[0,.92]],4)
  for(let j=1;j<=25;j++){
   ring(0,0,.0336*j,.0336*j,2,.35,1)
   const f=j*pi/50
   line([[.84*cos(f),0],[.84*cos(f),-.84*sin(f)],[0,-.84*sin(f)]],3,.46)
  }
  ring(0,0,.84,.84,4,1,3);line([[0,0],[x,-y],[x,0],[0,0],[0,-y],[x,-y]],3,1,3);dot(x,-y,9)
 }else if(/log|exponent|root|function/.test(v.src)){
  line([[-1.38,.63],[1.38,.63]],4);line([[-.53,-.86],[-.53,.84]],4)
  for(let j=0;j<24;j++){
   const u=j/23, m=1.18+u*1.8+seed%5*.06
   line(seq(110,t=>{const z=-.92+t*(.92+Math.log(10)/m);return [z-.53,.63-.15*Math.exp(m*z)]}),2+Math.floor(2.5*u),.66,2)
  }
 }else if(/grid|lattice|path|count|string|permut|table/.test(v.src)){
  for(let j=-9;j<=9;j++)for(let k=-5;k<=5;k++)dot(j*.155,k*.155,(3+2.2*(1+sin(j*1.2+k*.63+q))),2+Math.abs(j*k+seed)%3,.82)
 }else{
  const count=3+seed%8, twist=1+seed%4
  for(let i=0;i<25;i++){
   const b=i/25
   line(seq(185,t=>{
    const f=t*tau+b*.4, r=.62+.23*cos(count*f+twist*b)-.19*b
    return [r*cos(f)*1.37,r*sin(f)]
   }),2+Math.floor(b*2.8),.76,1.75)
  }
 }
 svg.push('</g></svg>')
 const source=Buffer.from(svg.join(''))
 const output='public/art/'+id+(wide?'-wide':'')
 await sharp(source).webp({quality:93,effort:4}).toFile(output+'.webp')
 await sharp(source).resize({width:wide?800:432}).webp({quality:86,effort:4}).toFile(output+'-sm.webp')
}
for(const v of videos)await poster(v)
await poster(videos.find(v=>v.id===featured),true)
