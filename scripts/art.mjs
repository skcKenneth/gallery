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
 'two-networks-one-spectrum-different-alarms':5,
 'assimilating-what-you-can-observe':0,
 'when-the-fit-is-not-the-model':1,
 'sequential-nonlinear-model-discrimination':3,
 'designing-for-the-missing-sensor':7,
 'can-a-mesh-preserve-the-event':2,
 'positive-conservative-time-stepping':4,
 'one-integrator-across-the-fast-slow-boundary':0,
 'when-effective-diffusivity-stops-being-effective':3,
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
 }else if(id==='two-networks-one-spectrum-different-alarms'){
  // The same six tanks. Five direct routes to one sink, then a single chain.
  for(const d of [-1,1]){
   const span=wide?1.105:1.35,hue=d<0?2:3,at=i=>[span*(i*.4-1),d*.21]
   for(let i=0;i<5;i++){
    const [x,y]=at(i),end=at(d<0?5:i+1)[0],lift=d<0 ? .55-.096*i : .34
    for(let j=0;j<=11;j++){
     const h=lift*(.41+.59*j/11)
     line(seq(92,t=>[x+(end-x)*t,y+d*h*4*t*(1-t)]),hue,.35+j*.046,j===11?2.7:1.55)
    }
    const t=.58,p=[x+(end-x)*t,y+d*lift*4*t*(1-t)]
    dot(...p,4,4)
   }
   for(let i=0;i<=5;i++){
    const p=at(i)
    ring(...p,.057,.057,hue,1,2.6);dot(...p,8,i===0||i===5?4:hue)
   }
   for(let j=1;j<5;j++)ring(...at(5),.065+j*.05,.065+j*.05,4,.54-j*.09,2)
  }
 }else if(id==='assimilating-what-you-can-observe'){
  // Six strands enter in pairs. The pairwise sums hide the internal split.
  for(let j=-1;j<=1;j++){
   const base=.54*j,scale=wide ? .943 : 1
   for(const d of [-1,1])for(let i=0;i<=14;i++){
    const f=i/14
    const P=t=>{
     const k=1-t*t*(3-2*t)
     return [(-1.38+2.36*t)*scale,base*(.94+.14*cos(t*tau))+
       d*.184*k*cos(1.84*tau*t+f*Math.min(1,9*t)*.83)+.075*sin(pi*t)*sin(t*tau+.71*j)]
    }
    line(seq(132,P),d<0?2:3,.42+.38*f,i===14?2.5:1.6)
    if(!i)dot(...P(0),7,d<0?2:3)
   }
   const y=1.08*base
   line([[.98*scale,y],[1.38*scale,y]],4,.95,3)
   for(let k=0;k<5;k++)ring(1.18*scale,y,.053+k*.043,.053+k*.043,4,.91-.17*k,2.1)
   dot(1.18*scale,y,8)
  }
 }else if(id==='when-the-fit-is-not-the-model'){
  // Twelve observations on the narrow interval. A logarithmic horizontal
  // transform makes the common fit and the opening fan legible.
  const X=s=>(wide?1.31:1.45)*(2*Math.log1p(22*s)/Math.log(45)-1),Y=y=>.704-1.04*y
  const rows=seq(11,(t,i)=>{
   const s=.02+.1*t
   return [s,1.2*s/(s+.35)+.03*(.62*sin((i+1)*2.31)+.38*cos((i+2)*1.17))]
  })
  const family=[]
  for(let r=0;r<30;r++)for(let c=0;c<30;c++){
   const k=.05+.95*(29-r)/29,v=.55+1.25*c/29
   const value=s=>v*s/(s+k)
   const loss=rows.reduce((n,[s,y])=>n+(value(s)-y)**2,0)/rows.length
   family.push({loss,value})
  }
  family.sort((a,b)=>a.loss-b.loss)
  const bundle=family.filter(m=>m.loss<=family[0].loss+.00081).sort((a,b)=>a.value(2)-b.value(2))
  bundle.forEach(({value},j)=>{
   const rim=!j||j===bundle.length-1,c=2+Math.floor(2*j/bundle.length)
   const P=t=>[X(2*t*t),Y(value(2*t*t))]
   line(seq(138,P),c,rim?1:.32,rim?4:1.48)
   if(rim){dot(...P(1),8,c);ring(...P(1),.065,.065,c,.8,2)}
  })
  for(const [s,y] of rows){dot(X(s),Y(y),9,0);dot(X(s),Y(y),5.9)}
 }else if(id==='sequential-nonlinear-model-discrimination'){
  // Three phase-plane motifs. Each bundle departs from a common ellipse.
  for(let j=0;j<3;j++)for(let i=0;i<=17;i++){
   const p=i/17,a=j*tau/3
   const P=t=>{
    const f=t*tau+.33*p,r=.51+.29*p*cos(2*f-a)+.09*p*sin(4*f+a)
    return [1.49*r*cos(f),r*sin(f)]
   }
   line(seq(208,P),2+j,.25+.59*p,i===17?3:1.5)
   if(i===17)for(const t of [.08,.58])dot(...P(t+j/6),7.8,2+j)
  }
 }else if(id==='designing-for-the-missing-sensor'){
  // The six by six synthetic network, including the eight cross-links.
  // Rings mark the seven sensors. The crossed sensor is number 30.
  const P=i=>[(i%6-Math.floor(i/6))*(wide ? .242 : .284),(i%6+Math.floor(i/6)-5)*.157]
  const sensors=[3,4,15,21,24,30,33]
  for(let i=0;i<36;i++){
   if(i%6<5)line([P(i),P(i+1)],2,.77,2.35)
   if(i<30)line([P(i),P(i+6)],3,.82,2.35)
  }
  for(const i of [1,8,15,13,20,10,17,24])line([P(i),P(i+7)],4,.63,2.4)
  for(let i=0;i<36;i++){
   const [x,y]=P(i),h=sensors.includes(i)
   dot(x,y,h?18:9,0);dot(x,y,h?9:5,h?4:2)
   if(!h)continue
   for(let j=0;j<4;j++)ring(x,y,.064+.033*j,.064+.033*j,4,.97-.23*j,j?1.7:2.7)
   if(i===30){
    dot(x,y,27,0)
    for(const d of [-1,1])line([[x-.062,y-.062*d],[x+.062,y+.062*d]],4,1,5)
   }
  }
 }else if(id==='can-a-mesh-preserve-the-event'){
  // The event mesh has 24 pilot cells, with twelve selected midpoints.
  const cuts=[0,1,2,3,4,6,7,8,9,10,11,15]
  const P=(t,f)=>[(wide?2.38:2.8)*(t-.5)+.35*(f-.5),
   .89*(f-.5)-.41*((1-f)*cos(6*pi*t)+f*cos(7*pi*t))]
  for(let j=0;j<=31;j++){
   const f=j/31
   line(seq(180,t=>P(t,f)),j<16?2:3,.37+.42*Math.abs(2*f-1),j&&j<31?1.55:3.9)
  }
  for(let j=0;j<=24;j++)line([P(j/24,0),P(j/24,1)],2,.48,1.6)
  for(const j of cuts){
   const t=(j+.5)/24
   line([P(t,0),P(t,1)],4,.78,2.2);dot(...P(t,0),5.5)
  }
 }else if(id==='positive-conservative-time-stepping'){
  // A three-component conserved state lives in a simplex. Follow its
  // inward rotation as one equal fraction moves round the cycle per step.
  const V=[[0,-.83],[1.31,.7],[-1.31,.7]]
  const P=m=>[0,1].map(k=>m.reduce((s,a,i)=>s+a*V[i][k],0))
  line([...V,V[0]],4,.92,3)
  for(let i=0;i<3;i++){
   for(let j=1;j<12;j++){
    const t=j/12
    const side=d=>P([0,1,2].map(k=>k===i?t:k===(i+d)%3?1-t:0))
    line([side(1),side(2)],2,.26,1.4)
   }
   let m=[0,1,2].map(k=>+(k===i))
   const pts=[P(m)]
   for(let k=0;k<32;k++){
    m=m.map((x,j)=>.17*x+.83*m[(j+2)%3])
    pts.push(P(m))
   }
   line(pts,i+2,.89,2.15)
   for(let j=0;j<13;j++)dot(...pts[j],9-.46*j,i+2)
  }
  dot(0,.19,6)
 }else if(id==='one-integrator-across-the-fast-slow-boundary'){
  // Stack the mass triangles along time. Each path uses the AP step
  // with h = .025 and barycentric weights (s, epsilon*c, p).
  const scale=wide ? .89 : 1
  const P=(t,s,c,p)=>[scale*(1.9*(t-.5)+.15*s-.56*c+.47*p),.16*(t-.5)-.75*s+.30*c+.65*p]
  const corner=(i,t)=>P(t,+(i===0),+(i===1),+(i===2))
  for(let i=0;i<3;i++)line([corner(i,0),corner(i,1)],3,.59,1.8)
  for(let j=0;j<=20;j++){
   const rim=j===0||j===20
   line([0,1,2,0].map(i=>corner(i,j/20)),3,rim ? .87 : .19,rim?3:1.4)
  }
  const h=.025
  for(let j=0;j<=30;j++){
   const e=.01+.99*j/30
   let s=1,c=0,p=0
   const path=[P(0,s,c,p)]
   for(let i=1;i<=160;i++){
    const z=(e*c*(1+h)+h*s)/(e+h*(s+1+e)+.6*h*h)
    s+=e*c-(e+.6*h)*z;c=z;p+=.6*h*c
    path.push(P(i/160,s,e*c,p))
   }
   const edge=!j||j===30,hue=j<16?2:4
   line(path,hue,edge?1:.44,edge?3.7:1.5)
   if(edge)for(let i=16;i<=160;i+=16)dot(...path[i],i===160?8:5,hue)
  }
  for(const i of [0,1,2])for(const t of [0,1])dot(...corner(i,t),6,3)
  ring(...corner(0,0),.063,.063,4,1,2.7);dot(...corner(0,0),8)
 }else if(id==='when-effective-diffusivity-stops-being-effective'){
  // Four slow–fast–slow periods below the harmonic comparator.
  // Its odd sine modes vanish at both absorbing faces.
  const P=(t,d,y=0)=>[(wide?2.24:2.66)*(t-.5)+.46*(d-.5),.53-.31*d-y]
  for(let j=0;j<16;j++){
   const a=j/16,b=(j+1)/16,c=j%4===0||j%4===3?3:4
   for(let k=0;k<6;k++){
    const t=a+(b-a)*k/6
    line([P(t,0,-.22),P(t,0),P(t,1)],c,.48,2)
   }
   line([P(a,0),P(a,0,-.22),P(b,0,-.22),P(b,0),P(a,0),P(a,1)],c,.97,2.7)
  }
  line([P(1,0,-.22),P(1,1,-.22),P(1,1),P(1,0)],3,.94,2.6)
  const profile=(t,d)=>{
   const time=.002+.22*(1-d)**2
   let y=0
   for(let n=1;n<=21;n+=2)y+=4*sin(n*pi*t)*Math.exp(-n*n*pi*pi*time)/(pi*n)
   return P(t,d,.99*y)
  }
  for(let i=1;i<16;i++)line(seq(52,d=>profile(i/16,d)),2,.49,1.4)
  for(let i=32;i>=0;i--){
   const d=i/32,edge=i===32||i===0
   line(seq(148,t=>profile(t,d)),edge?4:2,edge?1:.7,edge?3.5:1.7)
   if(!(i%4))for(const t of [0,1])dot(...P(t,d),4,4)
  }
 }else if(v.kind==='research'){
  // A deterministic family of projected torus knots for future research.
  // Keep research-blog URLs out of the logarithm filename matcher below.
  const n=3+2*(seed%3)
  for(let j=0;j<=27;j++){
   const d=j/27
   line(seq(240,t=>{
    const f=t*tau,r=.592+(.168+.123*d)*cos(n*f+1.17*d)
    return [1.47*r*cos(2*f),r*sin(2*f)]
   }),2+Math.floor(2.98*d),.29+.54*d,1.7)
  }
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
