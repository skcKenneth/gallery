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
 'two-thermometers':0,
 'two-networks-one-spectrum-different-alarms':5,
 'assimilating-what-you-can-observe':0,
 'when-the-fit-is-not-the-model':1,
 'sequential-nonlinear-model-discrimination':3,
 'designing-for-the-missing-sensor':7,
 'can-a-mesh-preserve-the-event':2,
 'positive-conservative-time-stepping':4,
 'one-integrator-across-the-fast-slow-boundary':0,
 'when-effective-diffusivity-stops-being-effective':3,
 'when-polynomial-chaos-crosses-a-fold':4,
 'do-more-test-time-steps-make-better-forecasts':2,
 'how-many-equilibria-did-the-optimizer-miss':5,
 'from-simulation-to-certificate':1,
 'random-stress-tests-are-not-certificates':0,
 'dimensional-equation-discovery':3,
 'intervention-calibrated-neural-odes':4,
 'when-a-reduced-ventilation-model-leaves-its-training-regime':7,
 'what-must-a-traffic-model-remember':5,
 'when-a-traffic-solver-invents-a-jam':1,
 'when-taking-turns-makes-a-system-unstable':7,
 'when-one-reactor-has-three-temperatures':4,
 'robust-cstr-safety-envelope':2,
 'when-the-timetable-lies':3,
 'the-alarm-before-the-heat':4,
 'growing-domain-turing-topology':0,
 'heterogeneous-morphoelastic-folding':5,
 'sparse-wave-blocking-excitable-media':1,
 'can-aggregate-observations-bound-an-epidemic':3,
 'when-early-warnings-cannot-tell-the-difference':7,
 'can-adhesion-alone-sort-cells-into-tissues':3,
 'when-simple-drug-release-laws-stop-being-enough':0,
 'how-noise-flips-a-genetic-switch':2,
 'tracking-mains-noise-without-losing-the-muscle-signal':7,
 'when-michaelis-menten-stops-being-valid':1,
 'when-sustainable-harvesting-becomes-a-trap':6,
 'when-more-dna-makes-the-wrong-tree-more-certain':3,
 'when-randomness-defeats-natural-selection':0,
 'when-starting-over-finds-the-target-faster':1,
 'from-pixels-to-patrols':5,
 'how-rare-is-a-flip':2,
 'when-entanglement-expires':0,
 'how-much-tail-risk-a-gaussian-model-hides':3,
 'when-an-american-put-should-be-exercised':1,
 'when-publication-count-selects-the-method':2,
 'scientific-incentives-reliability':5,
 'rough-volatility-robust-hedging':0,
 'when-treatment-spills-over':1,
 '2026-02-23-blog-post-2':3,
 '2026-01-19-blog-post-4':0,
 '2026-01-17-blog-post-1':5,
 '2026-01-10-blog-post-2':3,
 '2025-11-28-blog-post-5':1,
 '2026-02-15-blog-post-1':2,
 '2025-12-19-blog-post-4':5,
 '2025-11-22-blog-post-3':3,
 '2025-11-02-blog-post-2':0,
 '2025-10-31-blog-post-8':1,
 '2025-10-28-blog-post-7':6,
 '2025-10-25-blog-post-6':8,
 '2025-10-05-blog-post-2':0,
 '2024-12-26-blog-post-4':7,
 '2024-10-30-blog-post-2':2,
 '2025-12-26-blog-post-5':5,
 '2025-11-22-blog-post-4':0,
 '2025-11-01-blog-post-1':8,
 '2025-10-18-blog-post-5':2,
 '2025-10-11-blog-post-4':8,
 '2025-10-07-blog-post-3':1,
 '2025-10-04-blog-post-1':1,
 '2025-07-25-blog-post-3':8,
 '2025-07-24-blog-post-2':2,
 '2025-07-23-blog-post-1':0,
 '2025-02-23-blog-post-1':8,
 'macau-2025-26-senior':5,'macau-2024-25-senior':6,'macau-2023-24-senior':4,'macau-2022-23-senior':3 }
shades.push([...shades[5],shades[6][2],shades[3][3]])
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
 }else if(id==='two-thermometers'){
  // Every fourth snapshot of the noiseless two-input simulation.
  // The stored left half gives round(10,000 × (u − 1)) at 0, 1, …, 50 cm.
  const field=JSON.parse(await readFile('scripts/two-thermometers.json','utf8'))
  const point=(i,j)=>[(i-50)*.03,.46-.00026*field[j][Math.min(i,100-i)]]
  const last=field.length-1
  svg.push('<defs><linearGradient id="u" gradientUnits="userSpaceOnUse" x1="0" y1="166" x2="0" y2="-179"><stop stop-color="#6cdad6"/><stop offset=".51" stop-color="#ffe3a8"/><stop offset=".79" stop-color="#ffa268"/><stop offset="1" stop-color="#ff6477"/></linearGradient></defs>')
  for(let i=0;i<=100;i+=2){
   line(field.map((_,j)=>point(i,j)),2,i%10?.12:.27,1.2)
   const x=(i-50)*.03
   line([[x,.737],[x,i%10?.76:.796]],3,.74,1.8)
  }
  for(let j=0;j<=last;j++){
   const points=seq(100,(_,i)=>point(i,j).map(v=>fixed(250*v)).join(',')).join(' ')
   svg.push('<polyline stroke="url(#u)" opacity="'+fixed(.36+.62*j/last)+'" stroke-width="'+(j===last?4:1.85)+'" points="'+points+'"/>')
  }
  line([[-1.50,.72],[1.50,.72]],2,.96,2.5)
  for(const i of [35,65]){
   const [x,y]=point(i,last),c=i===35?4:2
   for(let k=0;k<13;k++)line([[x,y+.095+k*.06],[x,y+.119+k*.06]],c,.82,2.4)
   line([[x,-.821],[x,y]],0,1,28)
   line([[x,-.821],[x,y]],c,1,21)
   line([[x,-.821],[x,y]],0,1,15)
   line([[x,-.622],[x,y]],c,1,8)
   for(let j=0;j<6;j++)line([[x+.063,-.772+j*.081],[x+(j%2?.085:.109),-.772+j*.081]],c,.97,2.6)
   for(let j=5;j>0;j--)dot(x,y,16+j*6,c,.08)
   dot(x,y,20,0);dot(x,y,15,c);dot(x-.016,y-.015,4,0,.35)
   dot(x,.72,7,c)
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
 }else if(id==='when-polynomial-chaos-crosses-a-fold'){
  // Odd-degree partial sums of the archived Legendre expansion.
  // Only the last curve goes through all sixteen Gauss samples.
  const a=[.5240021685,.6251718181,-.0144373173,-.3523282688,.0079090512,.2815518445,
   -.0052377041,-.2485074893,.0036674405,.2317711446,-.0025567292,-.2248176259,
   .0016566082,.2252467339,-.0008356997,-.2324473280]
  const nodes=[.095012509838,.281603550779,.458016777657,.617876244403,.755404408355,.865631202388,.944575023073,.989400934992]
  const point=(x,n)=>{
   let u=1,v=x,y=a[0]+a[1]*x
   for(let k=2;k<=n;k++){
    const z=((2*k-1)*x*v-(k-1)*u)/k
    y+=a[k]*z;u=v;v=z
   }
   return [(wide?1.14:1.32)*x+.022*(8-n),1.11*(.525-y)+.023*(n-8)]
  }
  for(let j=-24;j<=24;j++)line(seq(7,(_,i)=>point(j/24,2*i+1)),2,.32,1.3)
  for(let n=1;n<=15;n+=2)line(seq(360,t=>point(2*t-1,n)),n===15?4:2,.45+.035*n,n===15?4:2)
  for(const x of nodes)for(const sign of [-1,1]){
   const p=point(sign*x,15),r=x>.90?4.6:6
   dot(...p,r+2.5,0);dot(...p,r,3)
   if(x===nodes[0])ring(...p,.068,.068,3,.98,2.7)
  }
 }else if(id==='do-more-test-time-steps-make-better-forecasts'){
  // The two phase markers turn at 20 and 84 cycles per unit time.
  // Their helices meet at every 1/64 sample, one extra turn apart.
  const X=u=>(wide?2.23:2.64)*(u-.5)
  const phase=(u,c,r=1)=>[X(u)+.19*r*cos(tau*c*u/16),-.74*r*sin(tau*c*u/16)]
  for(let j=0;j<=4;j++)ring(X(j/4),0,.19,.74,4,.44,1.8)
  for(const c of [84,20]){
   const color=c===20?2:3
   for(let j=0;j<=11;j++)line(seq(384,t=>phase(t,c,.76+.24*j/11)),color,.29+.06*j,j===11?3.8:1.5)
  }
  for(let j=0;j<=4;j++){
   const p=phase(j/4,20)
   line([[X(j/4),0],p],4,.78,2)
   dot(...p,13,0);dot(...p,8);ring(...p,.066,.066,4,.98,2.8)
  }
 }else if(id==='how-many-equilibria-did-the-optimizer-miss'){
  // Zero phase, N=80. Four minima, four saddles and the stationary
  // origin on the quartic energy map of the two-mode strip.
  const k=pi*pi,a=(k*k+480-80*k)/2,d=(.94*16*k*k+480-320*k*1.09)/2
  const u=.375*(4+k*k),v=.375*(4+16*k*k),w=.75*(4+4*k*k)
  const P=(x,y)=>[(wide ? .53 : .61)*x,.526*y]
  const A=w*w-u*v,B=d*w-a*v
  // Below the saddle the deep wells form separate closed contours.
  for(let j=0;j<13;j++){
   const E=-236+13*j,R=Math.sqrt((-B-Math.sqrt(B*B-A*(d*d+4*v*E)))/A)
   for(const sign of [-1,1])line(seq(192,t=>{
    const x=R*cos(tau*t),z=x*x,b=d+w*z
    const root=Math.sqrt(Math.max(0,b*b-v*(u*z*z+2*a*z-4*E)))
    return P(x,sign*Math.sqrt((-b+Math.sign(sin(tau*t))*root)/v))
   }),3,.86-.027*j,1.9)
  }
  for(let j=0;j<13;j++)for(const side of [-1,1])line(seq(256,t=>{
   const x=cos(tau*t),y=sin(tau*t),h=a*x*x+d*y*y,g=u*x**4+2*w*x*x*y*y+v*y**4
   const r=Math.sqrt((-h+side*Math.sqrt(h*h+4*g*(-72+5.9*j)))/g)
   return P(r*x,r*y)
  }),2,.49+.018*j,1.7)
  const cross=([x,y],z)=>{
   dot(x,y,12,0)
   for(const t of [z,z+pi/2])line([-1,1].map(s=>[x+.031*s*cos(t),y+.031*s*sin(t)]),4,1,3.6)
  }
  for(const s of [-1,1]){
   for(const p of [P(s*Math.sqrt(-a/u),0),P(0,s*Math.sqrt(-d/v))]){
    dot(...p,12,0);dot(...p,7);ring(...p,.058,.058,4,.94,2.4)
   }
   for(const t of [-1,1])cross(P(s*Math.sqrt((a*v-w*d)/A),t*Math.sqrt((u*d-w*a)/A)),pi/4)
  }
  cross([0,0],0)
 }else if(id==='from-simulation-to-certificate'){
  // The shared full P at stress one. At time t the ellipse has energy
  // V(0) exp(-2 alpha t). Follow the two endpoint matrix exponentials.
  const p=.43213333333333337,q=.39332592672538413,r=.5678666666666666,rate=.26765852035607457
  const x0=.72,y0=.98,R=Math.sqrt(p*x0*x0+2*q*x0*y0+r*y0*y0)
  const P=(t,x,y)=>[(wide ? .88 : 1)*(-.73+.344*t+.24*x),-.025*t-.315*y]
  const shell=(t,h)=>{
   const s=R*Math.exp(-rate*t),y=s*sin(h)/Math.sqrt(r-q*q/p)
   return P(t,s*cos(h)/Math.sqrt(p)-q*y/p,y)
  }
  for(let j=0;j<18;j++)line(seq(96,t=>shell(6*t,j*tau/18)),3,.43,1.4)
  for(let j=0;j<=24;j++)line(seq(136,t=>shell(j/4,t*tau)),3,j%6 ? .52 : .95,j%6?1.7:3.3)
  const ends=[[-.8475623018,2.6493424810,.5643881501,-2.8522367453],[-2.3332940367,.0228349675,2.2068349885,-.9298425301]]
  ends.forEach(([a,b,c,d],j)=>{
   const m=(a+d)/2,k=Math.sqrt((a-d)**2/4+b*c),u=m-k,v=m+k
   const path=t=>{
    const e=Math.exp(u*t),f=(Math.exp(v*t)-e)/(v-u)
    return P(t,e*x0+f*((a-u)*x0+b*y0),e*y0+f*(c*x0+(d-u)*y0))
   }
   line(seq(190,t=>path(6*t)),j?4:2,1,4.4)
   for(let i=1;i<=11;i++)dot(...path(i/2),5.6,j?4:2)
  })
  const start=P(0,x0,y0)
  dot(...start,13,0);dot(...start,8);ring(...start,.073,.073,4,1,2.4)
 }else if(id==='random-stress-tests-are-not-certificates'){
  // The H = 0.5 face. Its high-z edge has a certified value bracket.
  // The highlighted point is feasible, not an exact maximizing T.
  const point=(u,v)=>{
   const T=.4+1.6*u,z=8*v-28,r=1/(1+Math.exp(-z-40*T/(1+T)))
   const J=.6-1.5*T+3*r
   return [(wide?2.08:2.54)*(u-.5)+.72*(v-.5),-.097-.395*J+.36*(.5-v)]
  }
  for(let j=0;j<=36;j++)line(seq(90,v=>point(j/36,v)),2,j%6 ? .39 : .81,j%6?1.4:2.1)
  for(let j=0;j<=32;j++){
   const v=j/32
   line(seq(176,u=>point(u,v)),j===32?4:2,.44+.46*v,j===32?4.4:1.7)
  }
  for(let i=0;i<=8;i++){
   const p=point(i/8,1)
   dot(...p,9,0);dot(...p,5,3)
  }
  const p=point((1.2953125-.4)/1.6,1)
  const cap=-.097-.395*1.4443777214279065-.18
  for(const u of [0,1])line([point(u,1),[point(u,1)[0],cap],[p[0],cap]],4,.45,1.8)
  ring(...p,.078,.078,4,.96,2.4);dot(...p,12,0);dot(...p,8,4)
 }else if(id==='dimensional-equation-discovery'){
  // Equal phase samples on the same small-angle pendulum arc.
  // One of the 8 by 8 length/gravity powers on the mass-zero plane
  // satisfies both a+b=0 and -2b=1.
  const plane=(i,j)=>[.238*(i-4)+.042*(j-2)-.28,.132*(j-2)-.061*(i-4)-.19]
  for(let i=0;i<8;i++){
   line([plane(i,0),plane(i,7)],2,.19)
   line([plane(0,i),plane(7,i)],2,.19)
   for(let j=0;j<8;j++)dot(...plane(i,j),2.8,2,.48)
  }
  line([plane(0,6),plane(6,0)],3,.76,2.3)
  line([plane(0,2),plane(7,2)],3,.76,2.3)
  const P=(a,r=1.46)=>[.18+r*sin(a),-.714+r*cos(a)],hinge=P(0,0)
  const angle=t=>-.59*cos(pi*t)
  for(let j=1;j<=9;j++)line(seq(128,t=>P(1.18*t-.59,1.46*j/9)),2,j===9?1:.46,j===9?3.7:1.5)
  for(let j=0;j<=32;j++){
   const t=j/32,a=angle(t),col=j===24?4:2
   line([hinge,P(a)],col,j===24?1:.12+.42*t,j===24?4.6:1.5)
   line([P(a,1.50),P(a,1.55)],col,.95,2)
   dot(...P(a),4+3.2*t,col,.32+.61*t)
  }
  for(const p of [plane(4,2),hinge]){dot(...p,11,0);dot(...p,7);ring(...p,.065,.065,4,1,2.2)}
  const bob=P(angle(.75))
  dot(...bob,22,0);dot(...bob,16,4);ring(...bob,.108,.108,4,.88,2.2)
 }else if(id==='intervention-calibrated-neural-odes'){
  // Six strands close towards the mean. The horizontal radii show
  // k(.003+offset) and the diamond lies at the fixed observed value.
  const k=39.5745515928887,sx=wide?6.73:7.55
  const ellipse=(i,t)=>{
   const r=k*(.003+i/10000)
   return [sx*r*cos(tau*t),4.28*r*sin(tau*t)]
  }
  for(let i=0;i<=20;i++){
   const edge=i===0||i===20
   line(seq(184,t=>ellipse(i,t)),i===0?3:2,edge?1:.35+.012*i,edge?3.4:1.5)
  }
  for(let j=0;j<6;j++){
   const f=(2*j-5)/Math.sqrt(35/3)
   const strand=t=>{
    const s=.003+.072*(1-t)*(1-t)
    return [sx*f*s,-.43+.86*t]
   }
   line(seq(68,strand),4,.94,2.6);dot(...strand(0),5.8,4)
  }
  for(const side of [-1,1]){
   const p=i=>[side*sx*k*(.003+i/10000),0]
   line([[0,0],p(20)],4,.75,2.7)
   for(const i of [0,20]){dot(...p(i),10,0);dot(...p(i),6,i?2:3)}
  }
  const x=.16*sx
  line([[x,-.075],[x+.063,0],[x,.075],[x-.063,0],[x,-.075]],4,1,4.3)
 }else if(id==='when-a-reduced-ventilation-model-leaves-its-training-regime'){
  // Uniform rightward transport. Show the Gaussian source and the two
  // observation kernels, plus all four DEIM sites, in physical proportions.
  const s=wide?.357:.37,P=(x,y)=>[(x-4)*s,(2.5-y)*s]
  for(let j=0;j<24;j++){
   const y=(j+.5)*5/24
   line([P(0,y),P(8,y)],2,.24,1.5)
   if(j%3===1)for(const x of [.67,4.46,7.77]){
    line([P(x-.22,y+.089),P(x,y),P(x-.22,y-.089)],2,.93,2.5)
   }
  }
  for(const [x,y,w,c] of [[2.6,2.5,.42,3],[6.2,1.7,.45,4],[6.2,3.3,.45,2]]){
   const p=P(x,y)
   for(let j=1;j<=24;j++){
    const r=j/8,weight=Math.exp(-.5*r*r)
    ring(...p,s*w*r,s*w*r,c,j===8?1:.12+.66*weight,j===8?3.7:1.7)
   }
   dot(...p,11,0);dot(...p,6.8,c)
  }
  for(const i of [551,299,553,301]){
   const p=P((i%36+.5)*8/36,(Math.floor(i/36)+.5)*5/24)
   dot(...p,10,0);dot(...p,6,4);ring(...p,.057,.057,4,.84,2.4)
  }
 }else if(id==='what-must-a-traffic-model-remember'){
  // A travelling first harmonic of headway on the 24-site ring. The
  // vertical offset separates times. The upper root is the slow mode.
  const a=tau/24,c=2.5*(1-Math.tanh(-10/12)**2)/(1+Math.tanh(25/12))
  const alpha=.9*c*(1+cos(a)),X=alpha**2+4*alpha*c*(cos(a)-1),Y=4*alpha*c*sin(a)
  const u=Math.sqrt((Math.hypot(X,Y)+X)/2),growth=(u-alpha)/2,omega=Y/(4*u)
  const R=wide?1.26:1.49
  const P=(t,j)=>{
   const b=j*a
   return [R*cos(b)+.23*(t/30-.5),.26*sin(b)+.23*Math.exp(growth*t)*cos(b+omega*t)+.74*(t/30-.5)]
  }
  for(let j=0;j<24;j++)line(seq(90,t=>P(t*30,j)),3,.51,1.7)
  for(let k=30;k>=0;k--){
   const main=k%15===0
   line(seq(144,t=>P(k,t*24)),main?4:2,main?.99:.41,main?3.4:1.65)
  }
  for(let j=0;j<24;j++){
   const p=P(0,j)
   dot(...p,8.7,0);dot(...p,5.2,j===0?4:2)
  }
  const p=P(0,0)
  ring(...p,.061,.061,4,1,2.5)
 }else if(id==='when-a-traffic-solver-invents-a-jam'){
  // Equal-mass parcels slow at the exact moving front. At t=6 it
  // bisects [.68,.72]. The probe at .8 meets it two units earlier.
  const sx=wide?3.58:4.19,P=(x,t)=>[sx*(x-.87),.277*(t-3)]
  const front=t=>1-.05*t
  for(let j=12;j<=31;j++)line([P(.04*j,0),P(.04*j,6)],2,j===20?.83:.11,j===20?2.8:1.2)
  for(let j=-49;j<=19;j++){
   const m=j*.011875,arrival=-m/.095
   const start=Math.max(0,(.48-1-10*m)/.9),end=Math.min(6,(1.24-1-m/.95)/.05)
   const left=t=>P(1+10*m+.9*t,t),right=t=>P(1+m/.95+.05*t,t)
   if(m<0&&start<Math.min(6,arrival))line([left(start),left(Math.min(6,arrival))],3,.87,2.15)
   if(end>Math.max(0,arrival))line([right(Math.max(0,arrival)),right(end)],2,.72,1.9)
  }
  line([P(front(0),0),P(front(6),6)],4,1,4.8)
  for(let i=0;i<=6;i++){
   const p=P(front(i),i)
   dot(...p,i===4?12:7,0);dot(...p,i===4?8.5:4.9)
   if(i===4)ring(...p,.072,.072,4,1,2.5)
  }
  line([P(.68,6),P(.72,6)],4,1,4)
  for(const x of [.68,.72])line([P(x,5.9),P(x,6.1)],4,1,3)
 }else if(id==='when-taking-turns-makes-a-system-unstable'){
  // Paired slots joined on each dial. Inside are successive mean
  // shares with a one-step delay. Both dials use the same magnification.
  const r=wide?.655:.761,scale=3.44
  for(const [s,word] of [[-1,[1,2,3,4,1,2,3,4]],[1,[1,2,3,1,4,3,2,4]]]){
   const x=s*(r+.087),slot=(j,w=1)=>[x+r*w*sin(tau*j/8),-r*w*cos(tau*j/8)]
   for(const f of [.91,1,1.065])ring(x,0,r*f,r*f,2,f===1?.93:.39,f===1?2.4:1.5)
   for(let j=0;j<8;j++){
    const k=word.lastIndexOf(word[j])
    if(k>j)line([slot(j),slot(k)],3,.51,2)
    line([slot(j,1.07),slot(j,1.14)],2,.86,2.6)
    dot(...slot(j),12,0);dot(...slot(j),8,j<k?3:4)
   }
   const z=[.7,.7,.7,.7],A=[.7]
   for(let i=0;i<180;i++){
    const h=A[Math.max(0,i-1)]
    z[word[i%8]-1]=1/(1+Math.exp(4*(2*h-1)))
    A.push((z[0]+z[1]+z[2]+z[3])/4)
   }
   const pt=i=>[x+r*scale*(A[i]-.5),-r*scale*(A[i+1]-.5)]
   for(let i=0;i<179;i++)line([pt(i),pt(i+1)],s<0?2:4,.24+.61*(s<0?i/179:1-i/179),s<0?1.78:2.3)
   dot(...pt(0),6.5,4);dot(x,0,3.7,0)
  }
 }else if(id==='when-one-reactor-has-three-temperatures'){
  // Shifted equilibrium curve, d+4 = 2T - 4 tanh T. Three roots at
  // the same dial value, with the fold ordinates marked separately.
  const sx=wide?.555:.663,P=(T,q=1)=>[sx*T,-.5*q*(2*T-4*Math.tanh(T))]
  for(let j=1;j<25;j++)line(seq(160,v=>P(5.2*(v-.5),j/25)),j<12?2:3,.17+.51*j/25,1.58)
  for(let k=-38;k<=38;k++){
   const t=2.6*k/38
   line([P(t,0),P(t)],3,.21,1.3)
  }
  line([P(-2.6,0),P(2.6,0)],4,.9,2.6)
  const f=Math.asinh(1)
  for(const [l,h,col] of [[-2.6,-f,2],[-f,f,3],[f,2.6,2]])line(seq(96,t=>P(l+t*(h-l))),col,.99,4.3)
  for(const t of [-f,f]){
   const [x,y]=P(t)
   line([[x-.265,y],[x+.265,y]],4,.79,2)
   dot(x,y,7.4,4)
  }
  let l=1,h=2
  for(let k=0;k<50;k++){
   const t=(l+h)/2
   if(t<2*Math.tanh(t))l=t;else h=t
  }
  for(const t of [-l,0,l]){
   const p=P(t)
   dot(...p,14,0);dot(...p,8,t===0?3:4);ring(...p,.072,.072,4,1,2.6)
  }
 }else if(id==='robust-cstr-safety-envelope'){
  // Two ordered counts on the same 160-case fan. The radial spoke
  // after eight places is the cap. The two baseline lengths show yield.
  const r=wide?1.394:1.59,Y=.465
  const P=(k,m=1)=>[r*m*sin((k/160-.5)*pi*1.18),Y-1.30*m*cos((k/160-.5)*pi*1.18)]
  for(const m of [.339,.51,.65,.846,.98])line(seq(152,v=>P(v*160,m)),2,.74,1.5)
  for(let j=0;j<160;j++){
   const a=j+.5
   line([P(a,.682),P(a,.955)],j<142?2:3,j<142?.93:.36,2.46)
   line([P(a,.377),P(a,.617)],j<3?4:3,j<3?1:.47,2.24)
   if(j%10===0)line([P(j,.994),P(j,1.034)],4,.8,2.3)
  }
  for(const [k,m] of [[142,.96],[3,.635],[8,1.04]]){
   line([P(k,k===8?.269:m-.318),P(k,m)],4,1,k===8?4.4:3.3)
   dot(...P(k,m),10,0);dot(...P(k,m),6.7,4)
  }
  const w=r*.53
  for(const [j,a] of [1,1.2931507460775522/1.7930044549939572].entries()){
   const x=-w/2,y=.68+.128*j
   line([[x,y],[x+w,y]],3,.3,2.5)
   line([[x,y],[x+w*a,y]],4,1,5.9);dot(x+w*a,y,6.9,4)
  }
 }else if(id==='when-the-timetable-lies'){
  // Thirteen paths carry the group from B to A. At step 48 the
  // three rooms hold 13, 17 and 23 people, despite the empty A forecast.
  const d=wide?.808:.947
  for(let i=0;i<13;i++){
   const w=i/12
   const path=t=>[d*(1-2*t),-.484-.052*w-(.068+.296*w)*sin(pi*t)]
   line(seq(92,path),i%3===0?4:2,.6+.33*w,2.05)
   if(i%6===0){
    const [x,y]=path(.41+.235*w)
    line([[x+.071,y-.039],[x,y],[x+.071,y+.039]],4,1,4)
   }
  }
  for(const [x,y,n,c] of [[-d,-.099,13,4],[d,-.099,17,2],[0,.478,23,3]]){
   for(let j=0;j<6;j++){
    const r=.338+j*.02
    ring(x,y,r,r,c,j===1?.92:.26,j===1?3.45:1.48)
   }
   for(let i=0;i<n;i++){
    const a=i*pi*(3-Math.sqrt(5)),m=.284*Math.sqrt((i+.45)/n)
    dot(x+m*cos(a),y+m*sin(a),9.2,c)
   }
  }
 }else if(id==='the-alarm-before-the-heat'){
  // The centred positive readings of the 4 × 4 teaching example.
  // The four direct neighbours feed the high central cell. Cell 12 is missing.
  const r=wide?.397:.463,p=[0,0.8,0.3,0,0.6,2,1.4,0,0,1.2,0.15,0,0,0,0,0]
  const base=i=>[r*(i%4-(i>>2)),.166+.207*(i%4+(i>>2)-3)]
  const cap=i=>[base(i)[0],base(i)[1]-.191-.103*p[i]]
  for(let i=0;i<16;i++)for(const j of [i+1,i+4]){
   if(j>=16||j===i+1&&i%4===3)continue
   const focus=i===5||j===5
   line([base(i),base(j)],focus?3:2,focus?.97:.62,focus?4.3:2.3)
  }
  for(let i=0;i<16;i++){
   const [x,y]=base(i),a=cap(i)[1],c=i===5?4:p[i]>0?3:2
   const R=wide?.15:.175
   ring(x,y,R,.083,c,.72,1.8)
   for(let k=-1;k<=1;k+=2)line([[x+k*R,y],[x+k*R,a]],c,.83,2)
   if(i===12){
    line([[x-.074,a-.037],[x+.074,a+.037]],4,.77,2.7)
    line([[x-.074,a+.037],[x+.074,a-.037]],4,.77,2.7)
   }else{
    const n=3+Math.round(4*p[i])
    for(let j=1;j<n;j++)ring(x,y+(a-y)*j/n,R,.083,c,.29+.039*p[i],1.65)
    dot(x,a,6+3.25*p[i],c)
   }
   ring(x,a,R,.083,c,1,3.4)
  }
  for(const i of [1,4,6,9]){
   const [x,y]=cap(i),d=cap(5)[1]-y
   line(seq(34,t=>[x*(1-t),y+t*d-.154*sin(pi*t)]),4,.87,2.1)
  }
  ring(...cap(5),.114,.054,4,1,2.6)
 }else if(id==='growing-domain-turing-topology'){
  // One terminal strip at 160 cell centres, swept in depth for readability.
  // Nine marked peaks. The separate lower cosine is mode thirteen.
  const u=[20371,24574,34608,53596,84841,127802,173077,204256,208682,185539,145231,102693,68710,46397,34121,29420,30980,39145,55742,83038,121195,164999,203635,225269,221872,192278,145390,97460,60849,37999,25544,19519,17313,17729,20672,26953,38133,55951,80689,108766,132561,145255,146341,141238,136724,137582,145682,159865,175523,184595,178123,152513,114685,77588,49861,32549,22924,18062,16050,15994,17836,22311,31046,46511,71028,103938,138508,164156,174703,172719,165627,160185,159967,164958,171539,172913,161750,135791,101481,69253,45449,30490,22026,17633,15708,15476,16849,20415,27560,40579,62149,93182,129365,160978,179720,185233,183394,180612,180219,181457,179772,168757,144738,111371,77859,51576,34279,24145,18690,16076,15292,16024,18587,24008,34174,51692,78591,113307,148442,174488,187416,190571,189949,189447,188894,184189,169590,142545,107754,74434,49097,32744,23280,18240,15883,15287,16211,19042,24890,35725,54155,81978,117130,151916,177317,190139,193970,194274,193960,191737,182835,162344,130504,94624,63637,41781,28371,20882,17051,15458]
  const peaks=[8,23,42,49,68,75,95,121,147],width=wide?2.484:3.07
  const P=(i,v)=>[width*((i+.5)/160-.5)+.28*(v-.5),.213-.45*u[i]/1e5+.294*v]
  for(let j=0;j<=21;j++)line(u.map((_,i)=>P(i,j/21)),j===0?4:2,j===0?1:.31+.48*j/21,j===0?3.3:1.58)
  for(let i=0;i<160;i+=4)line([P(i,0),P(i,1)],3,.39,1.5)
  for(const i of peaks){
   const a=P(i,0)
   dot(...a,9.5,0);dot(...a,6.7,i===42?3:4)
  }
  ring(...P(42,0),.065,.065,3,1,2.9)
  line(seq(260,t=>[width*(t-.5),.719-.117*cos(13*pi*t)]),3,.94,3.7)
  for(let i=0;i<=13;i++)dot(width*(i/13-.5),.719-.117*cos(i*pi),5.5,4)
 }else if(id==='heterogeneous-morphoelastic-folding'){
  // Two independent equilibria. Depth is graphical. No interpolated solution.
  const profiles=[[-55,45391316736,2,17,-7,-173191225,1,-1,1,3721876,0,0,0,-115499,0,0,0,4252,0,0,0,-172],[-13859522745,18304002313,128022182,18639862,-44922226,-166948038,31842492,-2960941,6017968,2945318,369782,-185096,317067,-210479,224867,-53613,110583,-24976,61675,-17579,37527,-11099]]
  const w=wide?2.55:3.117,X=t=>w*(t-.5)
  const y=(u,t)=>-.091-12.23*u.reduce((s,a,j)=>s+a*sin((j+1)*pi*t),0)/1e12
  for(const [k,u] of profiles.entries()){
   const p=(t,z)=>[X(t)+.187*z,y(u,t)-.197*z]
   const c=k?2:3
   for(let j=14;j>=0;j--)line(seq(300,t=>p(t,j/14)),c,j===0?1:.4+.2*j/14,j===0?4.15:1.55)
   for(let j=0;j<=64;j++)line([p(j/64,0),p(j/64,1)],c,.51,1.45)
   for(const index of (k?[61,214]:[75,225])){
    const a=p(index/300,0)
    dot(...a,11,0);dot(...a,7.3,k?4:3)
    ring(...a,.057,.057,c,.95,2.2)
   }
  }
  for(const [i,peak] of [61/300,214/300].entries()){
   const x=X(peak),h=.772,t=.25+i*.5
   line([[X(t),y(profiles[0],t)+.061],[X(t),h+.044]],3,.56,1.9)
   line([[x,y(profiles[1],peak)+.061],[x,h]],4,.69,2.35)
   for(const j of [0,1]){
    const a=X(.125+j*.25+i*.5)
    line([[a,h],[x,h]],j?2:3,1,6.3)
    dot(a,h,7.8,4)
   }
   dot(x,h,10,0);dot(x,h,6.5,4)
  }
 }else if(id==='sparse-wave-blocking-excitable-media'){
  // Last crossing at 0.10, 0.45 and 0.80 for the two reference runs.
  // Sampled from model times 30 to 84. The rectangle marks the local pulse.
  const edge=[
   [2539024,2643871,2748574,2854124,2959934,3065565,3171027,3276329,3381478,3486483,3591349,3696084,3800912,3906798,4012508,4118049,4223430,4328657,4433737,4538676,4643481,4748159,4853563,4959368,5065002,5170470,5275781,5380942],
   [2245817,2351073,2456403,2561693,2666949,2772179,2877390,2982590,3087786,3192985,3298195,3403491,3508793,3614060,3719298,3824515,3929718,4034913,4140108,4245310,4350538,4455863,4561148,4666401,4771628,4876838,4982036,5087231],
   [1998411,2103390,2208143,2313013,2418005,2523124,2628377,2733772,2839317,2945019,3050697,3155419,3260246,3365185,3470244,3575430,3680752,3786217,3891834,3997611,4102788,4207557,4312434,4417426,4522541,4627787,4733172,4838703],
   [2539024,2643871,2748574,2854124,2959934,3065565,3171027,3276329,3228899,3127595,3099770,3081732,3103928,3190886,3299482,3427298,3557733,3681819,3796529,3909838,4021909,4132292,4241196,4348836,4457170,4564781,4671568,4777739],
   [2245817,2351073,2456403,2561693,2666949,2772179,2877390,2982590,3071156,3037048,3005004,2978954,2966491,2996122,3052655,3134349,3240053,3361531,3487796,3611113,3728314,3841020,3951047,4059500,4166734,4273215,4379230,4484954],
   [1998411,2103390,2208143,2313013,2418005,2523124,2628377,2733772,2839295,2879942,2851283,2812380,2776176,2762095,2775408,2818062,2901466,3036731,3203852,3354400,3486359,3605941,3715185,3820825,3925347,4029717,4134282,4239143]
  ]
  const X=x=>(x-34.8)*(wide?.07:.083),Y=t=>(t-57)*.0316
  const P=(j,t)=>[X(edge[j][t]/1e5),Y(30+2*t)]
  for(const x of [24,34,48])line([[X(x),Y(30)],[X(x),Y(84)]],4,.44,1.9)
  for(const [j,c] of [[0,2],[3,3]]){
   for(let i=0;i<=27;i++)line([P(j,i),P(j+2,i)],c,.66,2.35)
   for(const k of [0,2,1])line(edge[j].map((_,i)=>P(j+k,i)),c,k===1?1:.54,k===1?4.6:2.25)
   for(let k=1;k<8;k++){
    const d=k/8
    line(seq(27,(_,i)=>[P(j,i)[0]*(1-d)+P(j+2,i)[0]*d,P(j,i)[1]]),c,.28,1.5)
   }
   for(let i=0;i<=27;i+=3){
    const p=P(j+1,i)
    dot(...p,8,0);dot(...p,5.7,j?4:2)
   }
  }
  const R=(x,t)=>[X(x),Y(t)]
  for(let i=1;i<16;i++)line([R(31.5+5*i/16,45.56),R(31.5+5*i/16,52.76)],4,.5,1.65)
  line([R(31.5,45.56),R(36.5,45.56),R(36.5,52.76),R(31.5,52.76),R(31.5,45.56)],4,1,3.1)
  for(const [x,t] of [[24,32.96],[48,78.56]]){
   const p=R(x,t)
   ring(...p,.081,.081,4,1,2.8);dot(...p,8.5,0);dot(...p,5.5,4)
  }
 }else if(id==='can-aggregate-observations-bound-an-epidemic'){
  // The aggregate 19 cuts the ±2 box around (8,5,6). Integer slices of
  // the box show which allocations keep this total fixed.
  const a=wide?.324:.394
  const P=(x,y,z)=>[a*(x-y)+.075*z,.14*x+.09*y-.179*z]
  const I=[-2,-1,0,1,2]
  for(const i of I)for(const j of I){
   const c=Math.abs(i)===2&&Math.abs(j)===2
   for(const H of [k=>P(k,i,j),k=>P(i,k,j),k=>P(i,j,k)])line([H(-2),H(2)],2,c?.84:.27,c?2.7:1.35)
   for(const k of I)if(i+j+k!==0)dot(...P(i,j,k),3.4,2,.52)
  }
  for(const k of I){
   const lo=Math.max(-2,-2-k),hi=Math.min(2,2-k)
   for(const H of [i=>P(k,i,-k-i),i=>P(i,k,-k-i),i=>P(i,-k-i,k)])line([H(lo),H(hi)],3,.78,2.7)
  }
  line([P(0,0,0),P(2,-2,0)],4,1,6)
  for(const x of I)for(const y of I)if(Math.abs(x+y)<=2){
   const p=P(x,y,-x-y)
   dot(...p,11,0);dot(...p,7.8,x+y===0?4:3)
  }
  for(const k of [0,2])ring(...P(k,-k,0),.072,.072,4,1,2.7)
 }else if(id==='when-early-warnings-cannot-tell-the-difference'){
  // Equal passive correlation via rate exchange. The two normalized
  // responses to a lift of X alone split on the same scale.
  const rho=t=>(Math.exp(-.1*t)-.1*Math.exp(-t))/.9
  const c=rho(3),x=wide?-.72:-.84,r=wide?.59:.716
  const ellipse=(u,z)=>[x+r*z*cos(tau*u),-r*z*(c*cos(tau*u)+Math.sqrt(1-c*c)*sin(tau*u))]
  for(let j=1;j<=16;j++)line(seq(160,u=>ellipse(u,j/16)),j===16?4:2,.37+.57*j/16,j===16?3.65:1.82)
  for(let j=0;j<12;j++)dot(...ellipse(j/12,1),5.9,4)
  const w=wide?1.295:1.55
  const P=(t,f)=>[.015+w*t/12,.755-1.51*f(t)]
  const A=t=>Math.exp(-.1*t),B=t=>Math.exp(-t)
  for(let i=1;i<=66;i++){
   const t=i*12/66
   line([P(t,A),P(t,B)],i<17?2:3,.56,1.9)
  }
  for(const [f,k] of [[A,2],[B,3],[rho,4]])line(seq(192,u=>P(12*u,f)),k,1,3.95)
  line([P(3,rho),P(3,B)],4,.94,3)
  for(const [f,k] of [[A,2],[B,3],[rho,4]]){
   dot(...P(3,f),10,0);dot(...P(3,f),7.5,k)
  }
 }else if(id==='can-adhesion-alone-sort-cells-into-tissues'){
  // Complementary pinwheels. Identical gold seams, different perimeter tokens.
  const patterns=["BABBBAAAAAABBBAB","ABAAABBBBBBAAABA"]
  for(const [k,cells] of patterns.entries()){
   const a=wide?.277:.347,d=(k?1:-1)*(wide?.713:.876)
   const P=(i,j)=>[d+a*(i-2),a*(j-2)-.088]
   const type=(i,j)=>cells[4*j+i]==='A'?2:3
   const token=(p,c,r)=>{
    if(c===2){dot(...p,r,2);ring(...p,r/198,r/198,2,.48,1.5)}
    else line(seq(4,t=>[p[0]+r*cos(tau*t)/211,p[1]+r*sin(tau*t)/211]),3,1,r>10?3.3:2.1)
   }
   for(let j=0;j<=4;j++){
    line([P(j,0),P(j,4)],2,.42,1.75)
    line([P(0,j),P(4,j)],2,.42,1.75)
   }
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const col=type(i,j)
    token(P(i+.5,j+.5),col,wide?13:16)
    if(i<3&&col!==type(i+1,j))line([P(i+1,j),P(i+1,j+1)],4,1,4.4)
    if(j<3&&col!==type(i,j+1))line([P(i,j+1),P(i+1,j+1)],4,1,4.4)
   }
   const rim=[0,1,2,3,3,7,11,15,15,14,13,12,12,8,4,0]
   line([[d-2*a,.809],[d+2*a,.809]],4,.41,1.5)
   for(let j=0;j<16;j++){
    const p=[d+a*(j-7.5)/4,.809]
    dot(...p,7,0)
    token(p,cells[rim[j]]==='A'?2:3,wide?5:6.6)
   }
  }
 }else if(id==='when-simple-drug-release-laws-stop-being-enough'){
  // The 24 shell concentrations at the pin. Use one equal-volume receiver.
  const c=[0.97735,0.9765157,0.9748193,0.9722036,0.9685845,0.9638525,0.9578755,0.9505025,0.9415682,0.9308999,0.9183245,0.9036783,0.8868166,0.8676255,0.8460329,0.8220201,0.795632,0.7669858,0.7362766,0.7037806,0.6698535,0.6349251,0.5994903,0.5640944]
  const F=[0,0.05551871,0.10002667,0.13780065,0.17058401,0.19942004,0.22502112,0.24790952,0.26848565,0.28706619,0.30390742,0.31922043,0.33318157,0.34593991,0.35762268,0.36833942,0.37818513,0.38724277,0.39558523,0.40327688,0.41037487,0.41693017,0.42298844,0.42859072,0.43377405,0.43857194,0.44301483,0.44713042,0.45094395,0.45447854,0.45775533,0.46079374,0.46361158,0.46622527,0.46864991,0.47089943,0.47298668,0.47492354,0.47672097,0.47838912,0.47993738]
  const x=wide?-.76:-.906,r=wide?.607:.73,b=r/Math.cbrt(2)
  for(let i=0;i<c.length;i++){
   const z=(i+1)*b/24
   ring(x,0,z,z,2,(i%3===2?.98:.32)*c[i],i%3===2?2.6:1.5)
  }
  ring(x,0,r,r,3,.95,3)
  ring(x,0,b,b,4,1,2.75)
  const P=(z,t)=>[x+z*cos(t*tau),z*sin(t*tau)]
  for(let i=0;i<16;i++){
   const u=(i+.5)/16,p=P(.955*r,u)
   line([P(.875*b,u),p],4,.82,2.1)
   dot(...p,3.9,4)
  }
  const w=wide?1.33:1.64
  const Q=(i,y)=>[.012+w*i/40,.715-2.38*y],S=i=>F[8]*Math.sqrt(i/8)
  for(let i=9;i<=40;i++)line([Q(i,F[i]),Q(i,S(i))],3,.61,2)
  line([Q(0,.5),Q(40,.5)],4,.86,2.3)
  line([Q(8,0),Q(8,F[8])],4,.76,2)
  line(F.map((f,i)=>Q(i,f)),2,1,4.7)
  line(seq(110,t=>Q(40*t*t,S(40*t*t))),3,1,4.45)
  line([Q(32,S(32)),Q(32,F[32])],4,1,3)
  for(const [i,y,k] of [[8,F[8],4],[32,F[32],2],[32,S(32),3]]){
   dot(...Q(i,y),11,0);dot(...Q(i,y),7.7,k)
  }
  ring(...Q(8,F[8]),.075,.075,4,1,2.4)
 }else if(id==='how-noise-flips-a-genetic-switch'){
  // Symmetric phase portrait with true nullclines. The separate integer
  // staircase is the teaching path in units of one third.
  const a=wide?.839:1.023,P=(u,v)=>[a*(u-1.5),.513*(1.5-v)]
  const f=u=>3/(1+u*u),h=(3+Math.sqrt(5))/2,s=1.2134116628
  for(let j=0;j<16;j++)line([P(3*j/16,3*j/16),P(3*(j+.57)/16,3*(j+.57)/16)],4,.57,2.25)
  for(let i=0;i<=16;i++)for(let j=0;j<=10;j++){
   const u=3*i/16,v=3*j/10,p=P(u,v),q=P(f(v),f(u))
   const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)
   if(l<.082)continue
   const b=.096/(l+.08),c=u>v?2:3
   line([p,[p[0]+b*dx,p[1]+b*dy]],c,.6,1.65)
   dot(p[0]+b*dx,p[1]+b*dy,2.35,c,.82)
  }
  line(seq(154,t=>P(3*t,f(3*t))),2,1,4.7)
  line(seq(154,t=>P(f(3*t),3*t)),3,1,4.7)
  const path=[[8,1],[7,1],[7,2],[6,2],[5,2],[5,3],[4,3],[4,4],[3,4],[3,3],[3,4],[2,4],[2,3],[3,3],[4,3],[4,2]]
  line(path.map(([u,v])=>P(u/3,v/3)),4,.74,2.2)
  for(const [u,v] of path)dot(...P(u/3,v/3),3.25,4)
  const step=path.find(([u,v])=>(v-u)/3>.5)
  const place=P(step[0]/3,step[1]/3)
  dot(...place,8.6,0);dot(...place,5.4,4)
  for(const [u,v,c] of [[h,1/h,2],[1/h,h,3],[s,s,4]]){
   const p=P(u,v)
   dot(...p,14,0);ring(...p,.073,.073,c,1,3.25)
   if(c!==4)dot(...p,8.7,c)
  }
 }else if(id==='tracking-mains-noise-without-losing-the-muscle-signal'){
  // Original synthetic steady case, wanted tone on the second harmonic.
  // The three traces use the same amplitude scale and sample range.
  const [input,wanted,output]=[[-225062,-254035,-312121,-393412,-489189,-594366,-711286,-848877,-1017129,-1218952,-1442799,-1659514,-1825490,-1891942,-1817772,-1581953,-1191287,-680785,-106350,467971,984163,1401455,1701422,1886048,1970325,1972723,1907335,1780476,1592556,1343834,1041128,702264,356038,37355,-220827,-395820,-480750,-485396,-432189,-349102,-262202,-190573,-145155,-131246,-152824,-216066,-329841,-502364,-735076,-1016300,-1317762,-1596282,-1801139,-1885442,-1818133,-1592725,-1229740,-771879,-273365,213100,647596,1009013,1294362,1512315,1673961,1784589,1839727,1826865,1731975,1548078,1282256,958173,612823,288454,22383,-161848,-259110,-281855,-254579,-205931,-161441,-139227,-149595,-197666,-286953,-421518,-605173,-837739,-1109984,-1399791,-1671981,-1882976,-1989595,-1959548,-1780218,-1462677,-1039356,-555980,-60370,408170,825437,1182944,1482890,1729880,1922981,2051498,2096338,2036629,1859129,1566798,1183087,749971,320018,-55142,-336290,-504486,-563117,-533993,-449331,-342699,-241950,-166033,-125831,-127483,-175842,-275879,-431097,-639568,-889585,-1157344,-1408480,-1603789,-1707708,-1696888,-1565869,-1327813,-1009955,-645394,-264206,112924,476317,823848,1154114,1459320,1721180,1911990,2001053,1964471,1794830,1507141,1138517,741226,371033,74385,-121611,-213506,-219171,-170127,-101502,-43089,-14189],[148372,141717,112626,77355,51861,44359,50978,56553,40613,-13533,-110100,-236105,-362842,-453554,-474915,-408409,-257543,-48229,178000,375704,508267,557402,526418,436509,317797,198612,96917,16725,-49656,-114992,-189109,-272845,-356354,-422261,-452206,-433978,-366340,-259630,-132069,-3428,111232,205179,279593,339521,388226,422659,432423,403065,322666,189120,14937,-172873,-338491,-447054,-475276,-419181,-295996,-139323,10985,120832,171700,164961,119358,62776,21433,10478,29309,63114,89763,89251,52019,-16935,-99569,-171163,-208995,-200006,-144700,-56090,45541,139743,211994,256525,275153,273102,254097,217207,157091,67691,-52242,-194371,-339282,-459567,-526947,-521159,-437361,-289132,-105612,76576,223980,315903,349541,338891,307886,280340,270453,277387,285920,272879,216917,107972,-47151,-225137,-392373,-514758,-567668,-542644,-448707,-308228,-149211,2975,131484,229719,298917,343284,365208,362846,331167,265861,168157,48076,-75782,-180380,-245060,-258499,-223012,-154269,-76211,-12839,20144,20657,422,-20204,-20890,9781,68652,137879,190635,200720,152618,48314,-91720,-233882,-341358,-385231,-352989,-251664,-104761,55639,198618,302586,359245],[-25498,-110027,-191875,-249561,-265278,-232423,-159558,-68842,10904,54206,48382,-1207,-72282,-133043,-153344,-115695,-22081,105928,233944,326019,356458,318012,223680,101645,-14640,-97553,-133634,-126393,-92971,-56310,-36069,-41726,-70283,-109035,-141858,-156185,-147769,-121396,-87553,-56752,-34207,-17323,2791,36387,88892,156301,224444,272889,282248,242175,156779,45036,-64411,-142491,-169737,-143408,-78904,-4736,47342,53582,6840,-80607,-181060,-260823,-291677,-260346,-172664,-51133,73046,170440,222549,226533,194129,145614,101434,74803,67990,73358,78297,71671,48953,13918,-23647,-53007,-67942,-70027,-68148,-74316,-97495,-138177,-186220,-223273,-229196,-190192,-105437,10585,131349,226343,271192,256194,190075,97380,10280,-42407,-45086,-624,70904,139483,175795,161404,94911,-7973,-120237,-212952,-264735,-267930,-229557,-167079,-100993,-47274,-12555,6371,18956,35108,59852,90793,119386,135324,131980,110345,79532,53396,44537,58184,88665,120275,132578,108372,41299,-59984,-173002,-267968,-317511,-306181,-236255,-127565,-11256,80438,124824,116024,66356,1399,-49396,-63137,-31233,38186,123798,199039,241396,239629,196486]]
  const w=wide?1.24:1.55
  const P=(i,v,z)=>[(2*i/160-1)*w+.28*(z-.5),-.455+1.06*z-.202*v/1e6]
  const Q=(i,z)=>P(i,(1-z)*input[i]+z*output[i],z)
  for(let i=0;i<=160;i+=3)line([Q(i,0),Q(i,1)],i<80?3:2,.53,1.7)
  for(let i=1;i<13;i++)line(seq(160,(u,j)=>Q(j,i/13)),3,.31,1.5)
  line(input.map((v,i)=>P(i,v,0)),2,1,4.3)
  line(wanted.map((v,i)=>P(i,v,1)),3,.95,3.3)
  line(output.map((v,i)=>P(i,v,1)),4,1,3.7)
  for(const i of [20,60,100,140]){
   line([Q(i,0),Q(i,1)],4,.75,2.4)
   for(const z of [0,1]){dot(...Q(i,z),8.3,0);dot(...Q(i,z),5.2,z?4:2)}
  }
 }else if(id==='when-michaelis-menten-stops-being-valid'){
  // Project one published path onto the plane below. The height above
  // that plane is the third share in a three-part sum.
  const phase=[[1,0],[0.9561763,0.2780375],[0.9279249,0.4328362],[0.9081501,0.5202327],[0.8931298,0.5697668],[0.8808303,0.597674],[0.870112,0.6130901],[0.8603257,0.621233],[0.851098,0.6251139],[0.8422123,0.6264822],[0.8335424,0.6263604],[0.8250143,0.6253486],[0.8165849,0.6238002],[0.7999301,0.6198446],[0.7753125,0.6129841],[0.743047,0.6032008],[0.7113943,0.5930256],[0.6803657,0.5825159],[0.6499784,0.5716775],[0.6202508,0.56051],[0.5912011,0.5490135],[0.5628474,0.5371897],[0.535207,0.5250423],[0.508297,0.512577],[0.4821335,0.499802],[0.4567319,0.4867282],[0.4321062,0.4733692],[0.4082693,0.4597413],[0.3852329,0.4458642],[0.3630065,0.4317605],[0.3415983,0.417456],[0.3210143,0.4029796],[0.3012583,0.3883632],[0.282332,0.3736416],[0.2642345,0.358852],[0.2469626,0.344034],[0.2305106,0.3292291],[0.2110855,0.3108066],[0.1929064,0.2925567],[0.1759455,0.274565],[0.1601694,0.2569154],[0.1455395,0.2396884],[0.1294355,0.2196792],[0.1148374,0.200503],[0.101657,0.1822585],[0.0879478,0.1622547],[0.074294,0.1411874],[0.061231,0.1198505],[0.048129,0.097163],[0.0360237,0.074928],[0.0239499,0.0513908],[0.0125531,0.0277791],[0.001516,0.0034617],[8e-7,0.0000019]]
  const a=wide?1.22:1.48
  const P=(u,v,h)=>[.16+a*(2*u-1)-.44*v,.795-1.52*v-.38*u-1.05*h]
  const F=([u,v])=>P(u,v,Math.max(0,1-u-.15*v))
  const B=([u,v])=>P(u,v,0)
  for(let i=0;i<=10;i++){
   const t=i/10
   line([P(t,0,0),P(t,.71,0)],2,.31,1.5)
   line([P(0,.71*t,0),P(1,.71*t,0)],2,.29,1.3)
  }
  for(const q of phase)line([B(q),F(q)],3,.7,1.85)
  line(seq(118,t=>P(t,2*t/(1+2*t),0)),2,.97,3.4)
  line(phase.map(B),3,1,4)
  line(phase.map(F),4,1,4.4)
  for(const i of [0,9,21,31,43,53]){
   const p=F(phase[i]);dot(...p,10.5,0);dot(...p,6.7,4)
  }
  ring(...F(phase[0]),.079,.079,4,1,2.8)
 }else if(id==='when-sustainable-harvesting-becomes-a-trap'){
  // Matched 48-step teaching paths. Both start at 70 and first ask for 8.
  const w=wide?1.302:1.594
  const P=(t,p)=>[w*(t/24-1),.729-.01185*p]
  const K=t=>100+25*sin(pi*t/6)-(t===9||t===10?18:0)
  const path=r=>{
   const values=[70]
   for(let t=0;t<48;t++){
    const p=values[t],g=.2*p*(1-p/K(t))*(p/20-1)
    values.push(Math.max(0,p+g-(r?.8*Math.max(0,p-60):8)))
   }
   return values.map((v,i)=>P(i,v))
  }
  const q=path(0),r=path(1)
  for(let j=0;j<=12;j++)line([P(9.5+j/6,0),P(9.5+j/6,125)],4,.3,1.9)
  for(const h of [20,60])for(let j=0;j<24;j++)line([P(2*j,h),P(2*j+1.24,h)],h===60?2:3,.7,1.95)
  for(let j=1;j<=48;j++)line([q[j],r[j]],2,.41,2.2)
  line(seq(47,(u,i)=>P(i+1,K(i))),4,.85,2.6)
  line(q,3,1,4.55);line(r,2,1,4.55)
  for(const j of [0,11,23,35,47])for(const series of j?[q,r]:[q]){
   dot(...series[j],9,0);dot(...series[j],6.2,j===0?4:series===q?3:2)
  }
  for(const p of [q[0],q[23],r[23]])ring(...p,.08,.08,4,.97,2.8)
 }else if(id==='when-more-dna-makes-the-wrong-tree-more-certain'){
  // One selected quartet, two splits, 250 resamples on each side.
  const ends=[[-306,-174],[-190,119],[306,-174],[190,119]],joints=[[-90,0],[90,0]],total=250
  const d=wide?.735:.91,r=wide?.658:.809
  for(const j of [0,1]){
   const center=j?d:-d,col=j?3:4
   const scale=([a,b])=>[center+a*r/514,b*r/514]
   const nodes=joints.map(([a,b])=>scale(j?[b,a]:[a,b]))
   for(let i=0;i<total;i++){
    const k=i%5,a=tau*(Math.floor(i/5)+.25*k)/50,b=r*(.773+.055*k)
    dot(center+b*sin(a),-b*cos(a),wide?2.55:3.15,col,.48+.125*k)
   }
   for(const [i,t] of ends.entries()){
    const p=scale(t),z=nodes[j?i%2:i>>1]
    line([p,z],2,.14,15);line([p,z],2,.98,4.6)
    dot(...p,13,0);dot(...p,8.5,2)
    if(!(i%2))ring(...p,.069,.069,3,.89,2.7)
   }
   line(nodes,col,.19,22);line(nodes,col,1,8)
   for(const p of nodes){dot(...p,11,0);dot(...p,6.5,col)}
  }
 }else if(id==='when-randomness-defeats-natural-selection'){
  // One gold ticket out of 40. The 32 teaching paths stop at absorption.
  const paths=[[1,2,1,2,0],[1,1,0],[1,2,1,1,1,0],[1,2,2,3,2,1,0],[1,0],[1,2,3,5,3,1,1,1,0],[1,2,1,1,1,2,3,12,11,9,8,9,14,14,13,9,8,9,10,9,16,15,18,17,19,18,19,20,22,20,18,17,16,17,11,12,9,5,8,12,14,15,25,25,28,27,28,28,31,28,23,24,22,23,23,26,32,27,28,26,33,29,31,34,35,34,38,37,37,40],[1,2,3,4,5,6,6,8,8,4,7,4,3,2,3,5,10,10,8,10,11,10,4,7,7,6,10,9,4,4,4,5,4,4,3,4,3,4,3,2,2,0],[1,0],[1,4,2,3,3,2,1,0],[1,3,5,2,5,6,7,5,5,6,8,7,10,12,17,17,20,25,27,25,29,33,36,37,38,38,39,40],[1,2,3,2,6,6,8,6,2,0],[1,0],[1,0],[1,1,0],[1,3,3,2,2,3,2,3,5,8,8,8,7,4,4,3,4,2,2,3,8,8,6,6,3,5,7,11,9,7,6,7,4,4,6,5,4,5,5,3,1,0],[1,2,2,3,3,4,3,2,1,2,1,1,2,2,1,0],[1,1,2,0],[1,0],[1,1,4,3,4,3,5,7,4,5,4,4,1,0],[1,1,2,3,2,1,0],[1,2,4,5,7,10,3,3,4,4,4,4,1,1,1,2,1,0],[1,2,1,1,0],[1,1,0],[1,1,1,1,5,4,4,2,2,0],[1,0],[1,2,2,1,2,2,1,1,3,3,2,2,1,1,0],[1,2,1,1,3,4,5,5,7,8,8,8,8,5,6,6,6,10,9,5,7,7,6,8,6,8,6,8,13,10,13,10,8,6,4,4,5,8,7,6,7,7,10,14,19,20,19,13,12,16,13,13,16,14,17,19,18,24,28,28,27,23,22,20,22,29,33,31,33,35,34,36,39,38,38,39,40],[1,3,5,6,5,1,1,1,0],[1,1,0],[1,1,1,1,2,4,9,9,9,4,4,3,4,3,3,1,1,1,2,2,4,4,3,0],[1,2,0]]
  const cx=wide?-.887:-1.05,r=wide?.467:.593
  const P=(i,v)=>[(wide?-.234:-.25)+(wide?1.53:1.86)*i/100,.69-.0345*v]
  ring(cx,0,r,r,2,.42,2.4)
  const curve=seq(84,t=>[cx+(P(0,1)[0]-cx)*t,-r+(.6555+r)*t**5])
  line(curve,4,.3,9);line(curve,4,.88,2.5)
  for(let i=0;i<40;i++){
   const a=tau*i/40,p=[cx+r*sin(a),-r*cos(a)]
   dot(...p,i?(wide?9:11):14,0);dot(...p,i?(wide?6.5:8.6):10,i?2:4)
   if(!i)ring(...p,r*.098,r*.098,4,1,2.3)
  }
  for(const v of [0,10,20,30,40])line([P(0,v),P(100,v)],3,v%40?.19:.52,1.8)
  for(const v of [0,40])for(const a of paths)if(a.at(-1)===v){
   const path=a.map((c,i)=>P(i,c))
   path.push(P(100,v))
   line(path,v?4:3,v?.95:.58,v?3.7:2.3)
   dot(...path.at(-2),v?5.5:3.6,v?4:3)
  }
  for(const v of [0,40]){
   const p=P(100,v)
   dot(...p,11,0);dot(...p,7,v?4:3)
  }
  dot(...P(0,1),7,4)
 }else if(id==='when-starting-over-finds-the-target-faster'){
  // First and last teaching traces. Only horizontal position has a scale.
  const strokes=[[1000000,1051124,1119740,1117836,1240538,1211763,1198009,1136030,1308463,1256711,1255136,1266399,1358515,1211398,1109303,1181303,1257215,1258099,1315569,1569989,1655518,1704804,1723037,1914679,1833639,1879028,1935271,2219501,2205325,2392373,2497472,2702598,2466994,2458607,2382984,2411883,2229263,2355547,2396090,2412170,2251514,2292767,2219458,2076415,1960441,2114716,2228628,2233223,2359835,2489140,2532832,2396582,2495988,2522973,2585673,2537715,2812314,2873883,2953591,2870658,3056460,2923693,2823363,2682106,2832369,2702615,2757892,2843882,3044706,2934301,2951246,3006102,3119027,3087281,3236355,3437570,3524772,3556807,3623704,3701434,3760000],[1000000,1070801,1090526,1095926,1159037,1222396,1234312,1303911,1451864,1360283,1253833,1143304,1200359,1006344,999294,1065765,1338349,1286931,1446605,1496776,1621475,1444168,1580329,1644697,1797207,1757087,1968814,1961755,1904339,1710331,1735969,1639256,1515028,1465326,1580204,1594478,1494798,1525583,1558750,1506710,1346177,1461873,1485940,1488564,1360620,1511465,1384238,1283372,1063470,1113437,871422,859135,870509,1117423,1041465,1108950,1114826,1198031,1001058,1002473,951409,911000,739586,739160,757930,619764,417782,381311,456048,351473,402206,517187,706368,626046,732990,734374,624301,359373,266580,132781,0]]
  const f=wide?.62:.789,X=x=>f*(x-1.88),y=.076
  const back=t=>[X(3.76-2.76*t),y-.887*sin(pi*t)]
  line([[X(0),y],[X(3.76),y]],4,.25,2)
  for(const [k,s] of strokes.entries()){
   const path=s.map((z,i)=>{
    const u=i/(s.length-1),w=(k?.71:.273)*sin(pi*u)**(k?.708:1.1)*(1+.056*sin(32*u)+.024*cos(61*u+k))
    return [X(z*1e-6),y+w]
   })
   line(path,k?2:3,.14,13);line(path,k?2:3,.98,4.2)
  }
  for(let i=0;i<28;i++)line(seq(6,t=>back((i+.59*t)/28)),4,.95,3.2)
  for(const t of [.34,.73]){
   const [a,b]=back(t),angle=Math.atan2(.887*pi*cos(pi*t),f*2.76)
   const wing=h=>[a+.076*cos(angle+h),b+.076*sin(angle+h)]
   line([wing(.51),[a,b],wing(-.51)],4,1,3.4)
  }
  const start=X(1),goal=X(0),turn=X(3.76)
  for(const r of [.18,.122,.06])ring(goal,y,r,r,2,r===.18?.53:1,3.2)
  dot(goal,y,6,2);dot(start,y,14,0);ring(start,y,.06,.06,4,1,4)
  dot(turn,y,11,0);dot(turn,y,7.4,3)
  dot(...back(.51),29,4,.13);dot(...back(.51),11,4)
 }else if(id==='from-pixels-to-patrols'){
  // Transform the individual scores before summing. Budget stays at two.
  const raw=[0.8,0.2,0.55,0.55],q=[0.5000000000000001,0.058823529411764705,0.23404255319148942,0.23404255319148942],shares=[0.9523449100978375,1.088591801451011]
  const w=wide?1.31:1.62,X=i=>w*(-.93+i*.214),Y=x=>.274-1.29*x
  const pin=(p,i,ghost=false)=>{
   const k=i<2?2:3,r=ghost?.039:.046
   dot(...p,r*245,0)
   if(i<2)ring(...p,r,r,k,ghost?.58:1,ghost?2.2:4.6)
   else line(seq(4,t=>[p[0]+r*cos(tau*t),p[1]+r*sin(tau*t)]),k,ghost?.58:1,ghost?2.2:4.6)
  }
  line([[-w,Y(0)],[-.225*w,Y(0)]],2,.66,2)
  for(let i=0;i<4;i++){
   const p=[X(i),Y(raw[i])],z=[X(i),Y(q[i])],b=[X(i),Y(0)],c=i<2?2:3
   line([b,p],c,.16,16);line([b,p],c,.41,3.6);line([b,z],c,1,7)
   pin(p,i,true);pin(z,i)
  }
  const P=(j,t,old=0)=>[w*(t*.884-.053),-.645+.584*j+.136*old]
  for(const j of [0,1]){
   const i=2*j,c=j?3:2
   for(const old of [1,0]){
    const a=old?raw:q,p=P(j,0,old),z=P(j,a[i]+a[i+1],old)
    line([p,z],c,old?.11:.19,18)
    line([p,z],c,old?.52:1,old?2.8:6)
    const seam=P(j,a[i],old)
    if(!j){
     line([[seam[0],seam[1]-.044],[seam[0],seam[1]+.044]],0,1,6)
     line([[seam[0],seam[1]-.044],[seam[0],seam[1]+.044]],2,old?.63:1,2.8)
    }else pin(seam,i,old)
    pin(z,i,old)
   }
  }
  const T=t=>[w*(t-1),.692],a=T(shares[0]),b=T(shares[1])
  for(const [p,c] of [[T(0),2],[T(2),3]]){
   line([p,b],c,.2,30);line([p,b],c,1,5)
  }
  for(let i=0;i<=20;i++){
   const x=T(i/10)[0],h=i%5?.057:.117
   line([[x,.692-h],[x,.692+h]],4,i===10?1:i%5?.34:.71,2.1)
  }
  for(const [p,j] of [[a,-1],[b,1]]){
   const d=[p[0],.692+j*.098]
   line([p,d],4,.91,2.7)
   dot(...d,10,0)
   if(j<0)ring(...d,.038,.038,4,.93,2.8)
   else{dot(...d,9,4);ring(...d,.072,.072,4,.95,2.2)}
  }
 }else if(id==='how-rare-is-a-flip'){
  // The 32 recorded batches in order. Two Wilson intervals miss below.
  const counts=[80,73,84,70,75,72,71,84,79,89,80,81,75,65,66,79,92,87,65,77,76,85,90,66,74,60,86,71,54,82,82,77],ref=0.25759463869142796
  const P=(i,t)=>[(wide?1.317:1.66)*(2*i/31-1),7.18*(.25-t)]
  const rows=counts.map(k=>{
   const n=300,z=1.959963984540054,p=k/n,s=z*z/n
   const a=(p+s/2)/(1+s),h=z*Math.sqrt((p*(1-p)+s/4)/n)/(1+s)
   return [a-h,p,a+h]
  })
  const tick=([x,y],r,c)=>line([[x-r,y],[x+r,y]],c,.88,2.2)
  const w=wide?1.402:1.756,y=P(0,ref)[1]
  for(const [i,[l,m,h]] of rows.entries()){
   const col=h<ref?4:2,a=P(i,l),b=P(i,h)
   line([a,b],col,.145,wide?9:13);line([a,b],col,.88,wide?2.6:3.2)
   tick(a,.021,col)
   if(h>=ref)tick(b,.021,col)
  }
  line([[-w,y],[w,y]],3,.18,17);line([[-w,y],[w,y]],3,1,4.6)
  for(const [i,[l,m,h]] of rows.entries()){
   const col=h<ref?4:2,p=P(i,m)
   dot(...p,wide?7.7:9.3,0);dot(...p,wide?5.3:6.8,col)
   if(h<ref){
    const [x,b]=P(i,h),r=.024
    for(const s of [-1,1])line([[x-r,b-s*r],[x+r,b+s*r]],4,1,3.8)
    for(let u=b-.056;u>y+.028;u-=.045)line([[x,u],[x,u-.021]],3,.96,2.5)
   }
  }
 }else if(id==='when-entanglement-expires'){
  // Two disjoint joins. Both intermediate links have to wait one slot.
  const span=wide?1.302:1.655,y=.602,keep=0.8824969025845955,F=0.7727541984265212
  const station=i=>[span*(i/2-1),y],outer=t=>[-span*cos(pi*t),y-1.436*sin(pi*t)]
  line([station(0),station(4)],3,.29,1.7)
  for(let i=0;i<4;i++){
   const link=t=>[span*((i+t)/2-1),y-.333*sin(pi*t)]
   line(seq(52,link),3,.12,10)
   line(seq(52,link),3,.69,2.7)
  }
  for(let i=0;i<44;i++)line(seq(5,t=>outer((i+.62*t)/44)),4,.50,2.6)
  for(const s of [-1,1]){
   const half=t=>[s*span*(1-t),y-.875*sin(pi*t)]
   const run=seq(96,t=>half(t*keep))
   line(run,2,.11,24);line(run,2,.26,11);line(run,2,1,4.8)
   dot(...half(keep),7,2)
   for(let i=1;i<=4;i++)dot(...half(keep+(1-keep)*i/5),5.3-.41*i,4,1-.065*i)
  }
  for(let i=0;i<=4;i++){
   const [x,y]=station(i),joined=i%2===0,r=joined?20:13,c=joined?2:3
   dot(x,y,r,0)
   ring(x,y,r/250,r/250,c,.9,3.1)
   dot(x,y,r*.48,i===2?4:c)
  }
  const [x,top]=outer(.5),a=top+7.7*(.8-F)
  line([[-.117,top],[.117,top]],4,.91,3.5)
  line([[0,top],[0,a]],4,.8,2.4)
  dot(x,a,32,4,.12);ring(x,a,.081,.081,4,.58,2)
  dot(x,a,11.7,4)
 }else if(id==='how-much-tail-risk-a-gaussian-model-hides'){
  // Variance-matched densities. Each of the enlarged tails carries one percent.
  const w=wide?1.348:1.69,q=[2.326347874040863,2.6064635693842604],m=[2.6652142203456664,3.4488367600480845]
  const ds=[x=>Math.exp(-x*x/2)/Math.sqrt(2*pi),x=>8/(3*pi*Math.sqrt(3)*(1+x*x/3)**3)]
  const X=z=>w*(-.493+.154*z),Y=(d,z)=>.618-2.93*d(z)
  line([[X(-3.24),.618],[X(3.24),.618]],4,.57,2)
  for(const [j,d]of ds.entries()){
   const c=j+2
   const curve=seq(176,t=>[X(6.48*t-3.24),Y(d,6.48*t-3.24)])
   line(curve,c,.13,15);line(curve,c,1,4.8)
   const x=X(q[j])
   line([[x,.618],[x,.23+j*.16]],j?3:4,.88,3.1)
   if(j)line([[x-.04,.618],[x,.578],[x+.04,.618],[x,.658],[x-.04,.618]],3,1,3.2)
   else dot(x,.618,7.3,4)
  }
  const at=x=>w*(.117+.872*(x-2.20)/2.65),scale=.693/ds[0](2.20)
  for(const [i,d]of ds.entries()){
   const c=i+2,y=-.15+.804*i,z=q[i],f=m[i],P=z=>[at(z),y-scale*d(z)]
   const x=at(z),a=at(f)
   line([[at(2.2),y],[at(4.85),y]],4,.50,2)
   for(let k=0;k<45;k++){
    const t=z+(4.85-z)*(k+.5)/45
    line([[at(t),y],P(t)],c,.44,4.4)
   }
   const v=seq(141,t=>P(2.2+2.65*t))
   line(v,c,.14,11);line(v,c,1,3.9)
   line([[x,y],P(z)],4,.95,3.1)
   line([[a,y],P(f)],4,.84,2.4)
   dot(x,y,6.1,4)
   line([[a,y+.01],[a-.059,y+.103],[a+.059,y+.103],[a,y+.01]],c,1,4.8)
   dot(a,y+.068,5,c)
  }
 }else if(id==='when-an-american-put-should-be-exercised'){
  // At contact the two strokes meet. At the kink their gap is the full value.
  const w=wide?1.345:1.686,contact=71.7972,price=8.56494
  const U=[[64,36],[71.7972,28.2028],[72,28.001848],[73,27.01892],[74,26.060869],[75,25.123734],[76,24.208034],[77,23.313924],[78,22.441626],[79,21.591293],[80,20.76288],[81,19.956328],[82,19.171464],[83,18.40818],[84,17.666348],[85,16.945644],[86,16.24572],[87,15.568268],[88,14.912111],[89,14.275814],[90,13.659028],[91,13.064302],[92,12.489005],[93,11.931991],[94,11.396662],[95,10.878755],[96,10.380434],[97,9.899925],[98,9.437713],[99,8.992932],[100,8.56494],[101,8.154697],[102,7.760419],[103,7.382058],[104,7.019233],[105,6.671775],[106,6.338372],[107,6.020215],[108,5.714711],[109,5.423583],[110,5.145247],[111,4.87874],[112,4.624841],[113,4.383047],[114,4.152082],[115,3.931723],[116,3.721661],[117,3.521592],[118,3.331778],[119,3.151141],[120,2.979339],[121,2.815938],[122,2.660625],[123,2.513031],[124,2.373417],[125,2.241107],[126,2.115567]]
  const P=(s,v)=>[w*(2*(s-64)/62-1),.747-.042*v],floor=s=>P(s,Math.max(100-s,0))
  const knee=floor(100),above=P(100,price),touch=floor(contact)
  const base=[floor(64),knee,floor(126)]
  const curve=U.map(([s,v])=>P(s,v))
  for(const [s,v] of U)if(s>contact)line([floor(s),P(s,v)],3,.45,3.9)
  line(base,2,.11,15);line(base,2,.95,4)
  line(curve,3,.13,18);line(curve,3,.98,5.3)
  line([floor(64),touch],4,.94,5.3)
  line([knee,above],4,.18,16);line([knee,above],4,1,4.3)
  for(const p of [knee,above]){
   dot(...p,11,0);dot(...p,6.6,4)
  }
  dot(...touch,35,4,.14)
  ring(...touch,.092,.092,4,.77,2.1)
  dot(...touch,16,0);dot(...touch,11,4)
 }else if(id==='when-publication-count-selects-the-method'){
  // Two effort traces leaving a single stamped paper. Equal-width final compositions.
  const w=wide?1.342:1.681,ts=[0,3,6,10,14,18,25,32,40,50,65,80,100,120,140,162,179],paths=[[0.6,0.51,0.43,0.31,0.2,0.11,0.06,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05],[0.6,0.61,0.63,0.66,0.69,0.72,0.76,0.8,0.82,0.85,0.86,0.86,0.86,0.86,0.86,0.85,0.87]],fractions=[0.9302,0.4187]
  const left=-w,right=-.543*w,fold=right-.147*w
  const top=-.70,bottom=.48
  const sheet=[[left,top],[fold,top],[right,top+.247],[right,bottom],[left,bottom],[left,top]]
  line(sheet,4,.12,14);line(sheet,4,.92,3.5)
  line([[fold,top],[fold,top+.247],[right,top+.247]],4,.84,3.1)
  for(let i=0;i<3;i++){
   const y=-.469+i*.124
   line([[left+.078*w,y],[fold-.051*w+(i%2)*.07*w,y]],4,.65,2.9)
  }
  for(let i=0;i<5;i++){
   const x=left+w*(.082+i*.073)
   line([[x,.298],[x,.097]],i<3?2:4,i<3?.92:.23,10)
  }
  const P=(t,e)=>[w*(-.543+.777*t/179),-.095+1.39*(.60-e)]
  for(const [i,row]of paths.entries()){
   const curve=row.map((e,j)=>P(ts[j],e)),c=i?2:3
   line(curve,c,.11,21);line(curve,c,.98,4.7)
   const [end,y]=curve.at(-1)
   dot(end,y,7.7,c)
   const a=.334*w,b=w,h=a+(b-a)*fractions[i]
   for(const [p,q,color]of [[a,h,3],[h,b,2]]){
    svg.push(`<rect x="${fixed(p*250)}" y="${fixed(y*250-24)}" width="${fixed((q-p)*250)}" height="48" fill="#${pal[color]}" opacity=".95"/>`)
   }
   line([[h,y-.093],[h,y+.093]],0,1,3.6)
  }
  const seal=P(0,.6)
  dot(...seal,27,0);ring(...seal,.104,.104,4,.95,3)
  dot(...seal,15,4)
 }else if(id==='scientific-incentives-reliability'){
  // Six equal shares make 28 policies. Four share the same edge.
  const a=wide?.68:.87,h=a*Math.sqrt(3)/2,cx=wide?-.694:-.873
  const V=[[cx-a,h],[cx+a,h],[cx,-h]],front=[[1,0.992,0.451],[2,0.993,0.442],[3,0.994,0.342],[6,0.995,0.065]]
  const P=(n,r,k)=>[cx+a*(r-n)/6,h*(1-k/3)]
  const diamond=([x,y],d)=>{
   dot(x,y,d*351,0)
   line([[x,y-d],[x+d,y],[x,y+d],[x-d,y],[x,y-d]],4,1,4)
   dot(x,y,d*102,4)
  }
  for(let j=1;j<6;j++){
   const p=6-j
   line([P(j,p,0),P(j,0,p)],2,.33,2)
   line([P(p,j,0),P(0,j,p)],3,.34,2)
   line([P(p,0,j),P(0,p,j)],4,.26,2)
  }
  line([...V,V[0]],2,.13,15)
  line([...V,V[0]],2,.98,3.5)
  for(let n=0;n<=6;n++)for(let r=0;r<=6-n;r++){
   const k=6-n-r,m=P(n,r,k)
   if(n===0&&front.some(t=>t[0]===k))diamond(m,.062)
   else dot(...m,n===r&&r===k?10:6.4,k%2?3:2)
  }
  const pivot=P(2,2,2)
  ring(...pivot,.092,.092,4,.94,3.2)
  const Q=([k,x,y])=>[(wide?1.34:1.68)*(.155+.260*(x-.992)*1000),.662-3.37*(y-.065)]
  for(const [i,row] of front.entries()){
   const [x,y]=Q(row)
   line([[x,.765],[x,y]],3,.16,19)
   line([[x,.765],[x,y]],3,.77,3)
   if(i){
    const [l,b]=Q(front[i-1])
    line([[l,b],[l,y],[x,y]],4,.51,2.9)
   }
   diamond([x,y],.072)
   for(let j=0;j<row[0];j++)dot(x+(j-(row[0]-1)/2)*.045,.846,3.9,4)
  }
 }else if(id==='rough-volatility-robust-hedging'){
  // The edge itself does not move the holding. An overshoot resets the center.
  const w=wide?1.344:1.679,T=[50,58,53,62,63,59,49,56,45,50,57,72,61],b=12
  const P=(i,z)=>[w*(i/6-1),.035*(60.5-z)]
  let pos=T[0],start=0
  const target=T.map((z,i)=>P(i,z)),held=[target[0]],jumps=[]
  for(let i=1;i<T.length;i++){
   const move=Math.abs(T[i]-pos)>b
   if(!move&&i<T.length-1)continue
   const [l,t]=P(start,pos+b),[r,d]=P(i,pos-b)
   svg.push(`<rect x="${fixed(l*250)}" y="${fixed(t*250)}" width="${fixed((r-l)*250)}" height="${fixed((d-t)*250)}" fill="#${pal[2]}" opacity=".11"/>`)
   for(const y of [t,d])line([[l,y],[r,y]],2,.77,3.1)
   held.push(P(i,pos))
   if(move){
    jumps.push(i)
    pos=T[i];start=i
    held.push(P(i,pos))
   }
  }
  line(held,4,.14,18);line(held,4,.99,4.5)
  line(target,3,.13,14);line(target,3,1,4)
  for(const [i,p] of target.entries()){
   const jump=jumps.includes(i)
   if(jump)ring(...p,.083,.083,4,.77,2.2)
   dot(...p,jump?14:9,0)
   dot(...p,jump?9.3:5.3,jump?4:3)
  }
 }else if(id==='when-treatment-spills-over'){
  // One synthetic assignment. The arcs count treated neighbours around each unit.
  const W=wide?.972:1.209,r=wide?.35:.446,A=[1,4,9,12,15,17],edges=[]
  const N=Array.from({length:18},()=>[])
  const pt=i=>{
   const a=pi*(13/12+(i%6)/3)
   return [W*(Math.floor(i/6)-1)+r*cos(a),.681*sin(a)]
  }
  for(let i=0;i<18;i++)for(let j=1;j<=2;j++)edges.push([i,i-i%6+(i+j)%6])
  edges.push([2,6],[4,11],[8,12],[10,17])
  for(const [i,j]of edges){
   N[i].push(j);N[j].push(i)
   const a=pt(i),b=pt(j),lit=A.includes(i)||A.includes(j)
   line([a,b],lit?2:3,lit?.64:.41,lit?3.3:2.5)
  }
  for(const [i,links]of N.entries()){
   const [x,y]=pt(i),on=A.includes(i)
   const n=links.length,h=links.filter(j=>A.includes(j)).length
   dot(x,y,28,0)
   for(let j=0;j<n;j++)line(seq(12,t=>{
    const a=tau*((j+.065+.87*t)/n-.25)
    return [x+.102*cos(a),y+.102*sin(a)]
   }),j<h?2:3,j<h?.98:.39,j<h?5.8:3.4)
   if(on)dot(x,y,14.5,4)
   else ring(x,y,.045,.045,3,.94,3.1)
  }
 }else if(id==='2026-02-23-blog-post-2'){
  // One finite delay orbit and its position trace, from t = 120 to 299.9.
  const samples=[
   [84698,-272557],[-13227,-282943],[-110490,-268788],[-198636,-231199],[-269956,-173324],[-318166,-100092],[-338960,-17796],[-330394,66454],[-293069,145345],
   [-230085,211994],[-146790,260550],[-50321,286704],[51003,288071],[148399,264406],[233383,217638],[298505,151717],[338004,72279],[348318,-13837],
   [328409,-99175],[279855,-176315],[206736,-238513],[115285,-280292],[13357,-297920],[-90240,-289742],[-186511,-256339],[-267050,-200485],[-324778,-126923],
   [-354562,-41962],[-353675,47068],[-322042,132445],[-262261,206734],[-179388,263423],[-80510,297501],[25858,305894],[130510,287741],[224340,244486],
   [299138,179760],[348305,99084],[367442,9395],[354734,-81554],[311131,-165863],[240268,-236174],[148170,-286308],[42735,-311810],[-66941,-310339],
   [-171346,-281887],[-261378,-228787],[-329139,-155533],[-368626,-68393],[-376268,25123],[-351241,116917],[-295561,199002],[-213916,264198],[-113272,306757],
   [-2281,322869],[109463,310999],[212249,272037],[297098,209231],[356545,127922],[385295,35088],[380696,-61254],[342984,-152747],[275274,-231415],
   [183302,-290360],[74940,-324366],[-40476,-330351],[-152949,-307652],[-252690,-258096],[-330962,-185854],[-380855,-97095],[-397889,544],[-380423,98617],
   [-329804,188601],[-250268,262638],[-148585,314217],[-33481,338746],[85107,333957],[196890,300115],[292115,240014],[362423,158747],[401576,63274],
   [406016,-38170],[375187,-136795],[311594,-224016],[220603,-292199],[109986,-335328],[-10742,-349529],[-131138,-333422],[-240736,-288251],[-329955,-217794],
   [-390936,-128052],[-418236,-26732],[-409318,77411],[-364776,175336],[-288309,258505],[-186403,319619],[-67790,353262],[57307,356371],[178047,328520],
   [283913,271970],[365627,191493],[415963,93967],[430391,-12209],[407480,-117846],[349036,-213759],[259967,-291566],[147860,-344421],[22343,-367608],
   [-105741,-358961],[-225273,-319068],[-325819,-251236],[-398543,-161223],[-436983,-56747],[-437628,53176],[-400237,159017],[-327873,251556],[-226652,322690],
   [-105230,366134],[25944,377976],[155516,357025],[272217,304933],[365837,226069],[428120,127157],[453496,16701],[439577,-95749],[387381,-200427],
   [301256,-288199],[188521,-351360],[58840,-384302],[-76602,-384008],[-206060,-350335],[-318253,-286036],[-403338,-196546],[-453783,-89524],[-465032,25808],
   [-435914,139461],[-368762,241549],[-269227,323147],[-145798,377067],[-9082,398487],[129104,385381],[256757,338709],[362727,262355],[437691,162809],
   [474979,48616],[471163,-70363],[426372,-183808],[344301,-281833],[231898,-355848],[98782,-399308],[-43582,-408282],[-182868,-381814],[-306953,-322021],
   [-404972,-233930],[-468273,-125061],[-491180,-4783],[-471503,116499],[-410746,228247],[-313987,320705],[-189459,385751],[-47846,417598],[98631,413311],
   [237266,373076],[355966,300204],[444311,200865],[494470,83569],[501892,-41567],[465724,-163701],[388897,-272202],[277888,-357580],[142177,-412307],
   [-6566,-431476],[-155480,-413241],[-291620,-358990],[-403088,-273254],[-480068,-163331],[-515695,-38665],[-506669,89971],[-453557,211413],[-360760,315073],
   [-236150,391863],[-90396,434982],[63940,440514],[213487,407784],[345221,339437],[447599,241234],[511573,121568],[531391,-9256],[505114,-139911],
   [434802,-259041],[326351,-356240],[189000,-422963],[34539,-453262],[-123692,-444320],[-271960,-396709],[-397325,-314367],[-488771,-204278],[-538177,-75883],
   [-541043,59736],[-496892,190821],[-409334,305958],[-285766,395071],[-136750,450294],[24893,466661],[185177,442551],[330162,379845],[447167,283796],
   [525876,162592],[559257,26655],[544186,-112261],[481737,-242091],[377110,-351513],[239189,-430926],[79796,-473288],[-87325,-474731],[-247687,-434915],
   [-387317,-357085],[-493968,-247815],[-558203,-116455],[-574227,25673],[-540412,166257],[-459458,293071],[-338170,395033],[-186892,463172],[-18620,491401],
   [152108,477064],[310464,421182],[442618,328397],[536946,206591],[585059,66221],[582547,-80588],[529384,-221101],[429945,-343077],[292648,-435836],
   [129237,-491183],[-46218,-504123],[-218529,-473309],[-372701,-401190],[-495237,-293822],[-575324,-160369],[-605787,-12319],[-583738,137518],[-510839,276123],
   [-393181,391403],[-240770,473237],[-66678,514357],[114074,510982],[285810,463171],[433553,374846],[544336,253482],[608341,109474],[619772,-44752],
   [577382,-195830],[484598,-330614],[349238,-437322],[182857,-506556],[-242,-532118],[-184230,-511560],[-353118,-446425],[-492146,-342140],[-589074,-207582],
   [-635263,-54311],[-626452,104421],[-563142,254837],[-450573,383830],[-298289,480099],[-119329,535128],[70892,543930],[255896,505497],[419574,422917],
   [547585,303143],[628619,156412],[655398,-4635],[625331,-166051],[540760,-313807],[408774,-435005],[240610,-518998],[50702,-558313],[-144555,-549304],
   [-328218,-492497],[-484258,-392576],[-598967,-258012],[-662163,-100348],[-668100,66804],[-615987,228946],[-510076,371965],[-359312,483354],[-176578,553294],
   [22409,575505],[220436,547808],[400285,472341],[546224,355416],[645390,206997],[688930,39852],[672787,-131559],[598081,-292349],[471025,-428503],
   [302408,-528086],[106676,-582278],[-99298,-586142],[-297664,-539074],[-471137,-444891],[-604505,-311541],[-685968,-150437],[-708188,24529],[-668949,198196],
   [-571370,355460],[-423653,482591],[-238390,568413],[-31493,605274],[179168,589717],[375301,522811],[539776,410099],[658130,261153],[719840,88765],
   [719266,-92167],[656160,-265944],[535712,-417433],[368115,-533382],[167700,-603560],[-48281,-621643],[-261138,-585785],[-452350,-498809],[-605176,-368009],
   [-706134,-204549],[-746186,-22508],[-721559,162355],[-634087,333977],[-491075,477393],[-304683,580027],[-90893,632775],[131856,630799],[344249,573976],
   [527765,466948],[666297,318765],[747571,142126],[764240,-47720],[714547,-234312],[602501,-401417],[437543,-534441],[233749,-621682],[8635,-655343],
   [-218346,-632217],[-427472,-554004],[-600464,-427207],[-722094,-262616],[-781528,-74381],[-773299,121215],[-697803,307190],[-561287,467345],[-375323,587664],
   [-155826,657521],[78298,670595],[306777,625443],[509717,525671],[669337,379668],[771535,199915],[807142,1910],[772744,-197192],[671004,-380082],
   [510449,-530810],[304747,-636152],[71548,-686748],[-169023,-677919],[-396093,-610107],[-589848,-488883],[-733264,-324521],[-813615,-131124],[-823608,74595],
   [-762045,274787],[-633942,452031],[-450120,590842],[-226279,679002],[18330,708608],[262558,676775],[485168,585929],[666690,443651],[791124,262068],
   [847367,56811],[830201,-154350],[740777,-353070],[586533,-522037],[380563,-646459],[140511,-715335],[-112939,-722400],[-357826,-666702],[-572812,-552733],
   [-739044,-390099],[-841816,-192726],[-871881,22350],[-826282,236481],[-708633,431045],[-528825,589069],[-302183,696684],[-48165,744309],[211294,727492],
   [453667,647332],[657789,510451],[805706,328471],[884271,117030],[886319,-105582],[811318,-320037],[665432,-507669],[461006,-652082],[215519,-740555],
   [-49906,-765131],[-312305,-723326],[-548849,-618400],[-738827,-459135],[-865476,-259131],[-917468,-35627],[-889931,192009],[-784893,403994],[-611127,581855],
   [-383409,710020],[-121256,777139],[152727,777069],[414787,709441],[642074,579751],[814634,398959],[917179,182568],[940454,-50721],[882065,-280666],
   [746719,-487264],[545821,-652491],[296513,-761836],[20215,-805546],[-259203,-779469],[-517466,-685473],[-731999,-531356],[-883914,-330227],[-959683,-99398],
   [-952356,141144],[-862190,370503],[-696648,568710],[-469764,718446],[-200952,806508],[86645,824944],[368129,771763],[618992,651177],[817250,473310],
   [945386,253375],[991911,10357],[952401,-234667],[829902,-460394],[634684,-647154],[383367,-778589],[97508,-843045],[-198231,-834573],[-478196,-753489],
   [-717954,-606429],[-896434,-405848],[-997800,-168974],[-1012867,83695],[-939932,330221],[-784941,549154],[-560988,721392],[-287200,831804],[12885,870511],
   [313328,833758],[588008,724296],[812894,551241],[968161,329343],[1039957,77730],[1021647,-181785],[914421,-426649],[727202,-635542],[475886,-790209],
   [181997,-877000],[-129150,-888036],[-430602,-821926],[-696090,-683963],[-902327,-485765],[-1031064,-244313],[-1070727,19519],[-1017461,282830],[-875486,522720],
   [-656744,718284],[-379878,852393],[-68653,913132],[250067,894832],[548613,798618],[800908,632405],[984756,410302],[1083816,151421],[1089072,-121809],
   [999648,-385647],[822903,-617137],[573800,-796081],[273634,-906753],[-51776,-939216],[-374284,-890208],[-665830,-763502],[-900882,-569683],[-1058692,-325308],
   [-1125151,-51476],[-1094059,228050],[-967693,488965],[-756619,708554],[-478786,867627],[-158004,952132],[178078,954345],[500329,873589],[780645,716389],
   [994409,496017],[1122679,231393],[1153887,-54575],[1084886,-337040],[921243,-591434],[676760,-795591],[372300,-931627],[34009,-987429],[-308894,-957707],
   [-626620,-844526],[-891391,-657241]
  ]
  const cx=wide?-.69:-.86,h=wide?5.43:6.92,W=wide?1.34:1.66
  const P=([z,v])=>[cx+h*z/1e7,-h*v/1e7]
  const position=(i,z)=>[W*(.076+.934*(i-474)/40),-5.34*z/1e7]
  // Hermite segments display the sampled positions with their measured slopes.
  const dense=seq(2570,(_,j)=>{
   const i=Math.min(513,Math.floor(j/5)),t=j/5-i
   const [z,v]=samples[i],[x,u]=samples[i+1],a=.35*v
   const b=3*(x-z)-2*a-.35*u,d=2*(z-x)+a+.35*u
   return [z+t*(a+t*(b+t*d)),(a+t*(2*b+3*t*d))/.35]
  })
  const A=dense.map(P),trace=dense.slice(2370).map(([z],i)=>position(i/5+474,z))
  for(let i=0;i<2570;i+=80)line(A.slice(i,i+81),2,.26+.65*i/2570,2.55)
  dot(cx,0,5.7,2)
  line(trace,2,.14,17)
  line(trace,2,.96,4.2)
  const a=494*5,b=a+50
  line(A.slice(a,b+1),4,.86,4.4)
  const rail=-.804
  line([[trace[a-2370][0],rail],[trace[b-2370][0],rail]],4,.70,2.7)
  for(const k of [a,b]){
   const p=A[k],q=trace[k-2370],c=k===b?4:3
   line([[q[0],rail],q],c,.45,2.1)
   dot(q[0],rail,4.9,c)
   for(const point of [p,q]){
    dot(...point,25,c,.17)
    dot(...point,14,0)
    dot(...point,9.3,c)
   }
  }
 }else if(id==='2026-01-19-blog-post-4'){
  // Coastal cross-section. Three 1 m lifts plus an alternative fourth.
  const W=wide?1.32:1.68
  const P=([x,y])=>[W*x,y]
  const draw=(points,...style)=>line(points.map(P),...style)
  const bezier=(a,b,c,d)=>seq(30,t=>a.map((v,j)=>(1-t)**3*v+3*(1-t)**2*t*b[j]+3*(1-t)*t*t*c[j]+t**3*d[j]))
  const crest=bezier([-1.02,.074],[-.71,.12],[-.72,-1.026],[-.405,-.505])
  const lip=bezier(crest.at(-1),[-.322,-.38],[-.335,-.212],[-.394,-.199])
  const hollow=bezier(lip.at(-1),[-.473,-.37],[-.676,-.093],[-.462,.077])
  const beach=bezier(hollow.at(-1),[-.406,.119],[-.276,-.155],[-.184,.016])
  for(let j=1;j<=29;j++){
   const u=j/29,h=.074+.79*u
   if(j<12){
    const [x,y]=hollow[Math.floor(1.62*j)]
    const f=j/12
    const q=[-.405-.229*f,-.505+.492*f]
    draw(bezier([-1.02,h],[-.71,h+.051],[-.72,-1.026+.63*f],q).concat(
     bezier(q,[-.322-.291*f,-.38+.425*f],[x-.014,y-.052],[x,y])),2,.88-.19*f,2.37)
   }else{
    const f=(j-12)/17
    const q=[-.57+.041*f,.03+.619*f]
    draw(bezier([-1.02,h],[-.705,h+.051],[-.72,-.145+.759*f],q).concat(
     bezier(q,[-.458,.18+.495*f],[-.29,-.128+.737*f],[-.184,.058+.63*f])),3,.73-.34*f,2.1)
   }
  }
  draw(crest.concat(lip,hollow,beach),2,.99,5.9)
  for(let j=0;j<13;j++){
   const t=j/12
   const p=[-.425+.223*t,-.61-.231*sin(pi*t)+.35*t]
   dot(...P(p),1.7+3.75*sin(7*j)**2,2,.72)
  }
  for(const [a,h] of [[-.39,.36],[-.32,.56],[-.26,.43]]){
   for(const k of [-1,0,1])draw(seq(28,t=>[a+.074*k*t*t,.74-h*t*(1-.26*Math.abs(k))]),2,.96,k?2.8:4)
   draw([[a,.74-h],[a,.67-h]],4,.99,6)
  }
  for(let j=0;j<4;j++){
   const y=.755-.378*j,h=y-.36,c=j===3?3:4
   draw([[-.16,y],[-.16,h],[-.016,h],[-.016,y],[-.16,y]],c,.96,3.9)
   for(let k=0;k<5;k++)draw([[-.146,y-.04-.055*k],[-.032,y-.11-.055*k]],c,.35,1.6)
  }
  draw([[-.518,.776],[.029,.776]],4,.91,3)
  // 4% discounted totals in millions at 2, 3, 4 m with marsh. Vertical log scale.
  const totals=[[1646.635089,175.455504,220.000063],[5070.54194,822.107864,341.716336]]
  const Q=(k,z)=>P([.18+.397*k,.543-.375*Math.log(z/175)])
  for(const z of [200,500,1000,2000,5000])line([Q(-.15,z),Q(2.11,z)],3,.23,1.4)
  for(let k=0;k<3;k++){
   line([Q(k,150),Q(k,5700)],3,.27,1.3)
   for(let j=0;j<k+2;j++)draw([[.15+.397*k,.846-.046*j],[.21+.397*k,.846-.046*j]],3,.86,3.6)
  }
  for(const [j,total] of totals.entries()){
   const points=total.map((z,k)=>Q(k,z)),color=j?3:2
   line(points,color,.14,12)
   line(points,color,.96,4.7)
   for(const [k,[x,y]] of points.entries()){
    const best=k===j+1
    if(best)ring(x,y,.079,.079,4,.99,3.3)
    dot(x,y,best?11:8.6,best?4:color)
   }
  }
 }else if(id==='2026-01-17-blog-post-1'){
  // Count 100 teaching clocks in a 100 min co-rotating frame after one day.
  // Radius separates periods at the phase wrap. It does not encode altitude.
  const W=wide?1.21:1.54,H=.69,tilt=-.277
  const spin=(x,y,a)=>[x*cos(a)-y*sin(a),y*cos(a)+x*sin(a)]
  const face=(a,r=1)=>spin(W*r*cos(a),-H*r*sin(a),tilt)
  for(const r of [.86,1,1.14])line(seq(300,t=>face(t*tau,r)),2,r===1?.63:.38,r===1?2.5:1.45)
  for(let k=0;k<24;k++){
   const a=(k+.5)*tau/24,major=k%6===0
   line([face(a,.82),face(a,1.16)],2,major?.72:.48,major?3:1.6)
  }
  // Project a wire globe. Only show the near hemisphere.
  const R=.515
  const globe=(a,b)=>{
   const x=cos(a)*cos(b),y=sin(a),z=cos(a)*sin(b)
   const [v,w]=spin(y,z,.32)
   return [...spin(x*R,v*R,.33),w]
  }
  function meridian(path,weight){
   let visible=[]
   for(const [x,y,z] of path){
    if(z>=0)visible.push([x,y])
    else{if(visible.length>1)line(visible,2,weight,1.82);visible=[]}
   }
   if(visible.length>1)line(visible,2,weight,1.82)
  }
  for(let k=0;k<28;k++)meridian(seq(200,t=>globe((t-.5)*pi,k*pi/14)),.59)
  for(let k=-7;k<=7;k++)meridian(seq(400,t=>globe(k*pi/16,t*tau)),k===0?.96:.62)
  for(const [r,o,w] of [[R+.038,.2,1.7],[R,.2,14],[R,.99,3.8]])ring(0,0,r,r,2,o,w)
  const clock=i=>{
   const period=96+8*i/99
   return face(tau*1440*(1/period-.01),1.117-.234*i/99)
  }
  for(const k of [0,99]){
   const [x,y]=clock(k),[u,v]=clock(k?98:1),a=Math.atan2(y-v,x-u)
   line(seq(42,t=>[x+.062*cos(a+4.23*(t-.5)),y+.062*sin(a+4.23*(t-.5))]),4,.98,3.1)
  }
  for(const [lo,hi,c] of [[0,49,2],[50,99,3]]){
   const arc=seq(196,t=>clock(lo+t*(hi-lo)))
   line(arc,c,.19,13)
   line(arc,c,.71,2.5)
   for(let k=lo;k<=hi;k++){
    const end=k===0||k===99,[x,y]=clock(k)
    dot(x,y,end?6.7:4.6,end?4:c)
   }
  }
 }else if(id==='2026-01-10-blog-post-2'){
  // Single-lane baseline. 60 vehicles at 28 s, ordered clockwise. Positions in mm.
  const mm=[1041603,1016590,991547,966400,941038,915343,889246,862806,836239,809855,783939,758642,733956,709756,685859,662077,638249,614267,590076,565670,541075,516334,491489,466576,441623,416647,391658,366664,341666,316667,291667,266667,241668,216668,191668,166668,141668,116668,91668,66668,41668,16668,-8332,-33332,-58332,-83332,-108332,-133332,-158332,-183332,-208332,-233332,-258332,-283332,-308332,-333332,-358332,-383332,-408332,-433332]
  const R=wide?.55:.708,C=wide?-.747:-.955
  const road=(x,r=R)=>{
   const a=(x-mm[0]/1000)*tau/1500-pi/2
   return [C+r*cos(a),r*sin(a)]
  }
  for(const r of [R-.068,R+.068])ring(C,0,r,r,2,.69,2.1)
  for(const [j,x] of mm.entries()){
   line([road(x/1000-5.3),road(x/1000+5.3)],j===0?4:2,j===0?1:.9,j===0?10:6.7)
  }
  // A large car icon follows the tangent at the top. The two measured sweeps start at 730 m.
  const strokes=(pts,c=4,w=3.2,o=.98)=>line(pts.map(([x,y])=>[C+x*R,y*R]),c,o,w)
  for(const side of [-1,1]){
   const stroke=(p,c,w,o)=>strokes(p.map(([x,y])=>[x,side*y]),c,w,o)
   stroke([[-.535,0],[-.53,.205],[-.445,.26],[.31,.26],[.489,.225],[.54,.135],[.54,0]])
   stroke([[-.295,.20],[-.226,.152],[.093,.152],[.236,.206],[-.295,.20]],4,2,.83)
   stroke([[-.484,.141],[-.47,.212]],3,6.6)
   stroke([[.477,.114],[.439,.172]],4,5.1)
   for(const x of [-.36,.277])stroke([[x-.069,.281],[x+.069,.281]],2,4.9)
   for(let k=0;k<3;k++)stroke([[-.74-.042*k,.084+.077*k],[-.58,.084+.077*k]],3,2.8,.91-.21*k)
  }
  strokes([[-.37,-.161],[-.276,-.114],[-.276,.114],[-.37,.161],[-.37,-.161]],4,2.5)
  strokes([[.132,-.12],[.257,-.178],[.29,-.09],[.29,.09],[.257,.178],[.132,.12],[.132,-.12]],4,2.8)
  for(const side of [-1,1]){
   const lane=side<0?.57:-.56,c=side<0?3:4
   strokes([[-side*.42,lane],[side*.42,lane]],c,4)
   strokes([[side*.286,lane-.088],[side*.42,lane],[side*.286,lane+.088]],c,4)
  }
  // The two arrows above are symbolic. Outer sweeps use x(28) and the final minimum.
  const paths=[
   [0,730000,3,732199,5,733713,7,735267,9,736859,11,738490,13,740158,15,741864,18,744491,22,748119,26,751884,30,755782],
   [0,705000,2,707151,4,709221,6,711228,8,713187,11,716056,14,718869,22,726240,31,734549,35,738304,39,742115,43,745991,46,748943,50,752944,53,755994],
   [0,680000,5,685543,9,689899,13,694158,15,696248,18,699338,23,704379,28,709309,33,714164,41,721851,52,732446,56,736345,60,740282,64,744265,68,748297,72,752384,75,755486],
   [0,655000,10,666116,17,673812,23,680291,29,686634,35,692841,38,695897,42,699930,49,706896,60,717713,72,729527,77,734502,81,738516,85,742567,89,746658,93,750794,97,754975],
   [4,634452,18,650017,27,659936,31,664297,35,668620,42,676081,46,680282,50,684440,54,688556,58,692635,66,700704,78,712676,92,726655,97,731695,102,736777,107,741908,111,746052,116,751287,120,755521],
   [27,635032,37,646076,45,654816,53,663434,61,671913,68,679217,76,687446,85,696588,97,708674,111,722792,117,728896,122,734022,127,739191,132,744409,137,749680,142,755009],
   [49,634424,57,643184,65,651850,73,660403,80,667790,87,675090,95,683339,103,691510,115,703688,131,719949,137,726100,143,732299,149,738555,154,743818,160,750200,165,755576],
   [72,634834,79,642426,86,649945,93,657387,100,664752,107,672044,114,679276,122,687482,133,698710,150,716089,157,723307,163,729541,169,735828,175,742175,181,748588,187,755071],
   [94,634095,101,641630,107,648035,113,654389,120,661741,127,669033,134,676275,152,694760,163,706046,171,714293,178,721556,185,728878,192,736270,198,742670,204,749133,210,755662],
   [117,634399,122,639749,128,646127,134,652461,140,658754,146,665010,153,672268,170,689792,181,701123,190,710435,198,718770,205,726122,212,733540,219,741034,226,748608,232,755169],
   [140,634673,150,645282,161,656832,172,668278,188,684824,201,698266,210,707617,218,715985,226,724423,234,732944,241,740478,248,748091,255,755785],
   [163,634928,172,644441,182,654926,192,665341,206,679857,219,693338,229,703757,238,713201,246,721666,254,730211,262,738846,270,747580,277,755306],
   [185,634115,193,642554,202,651989,211,661377,224,674890,238,689447,249,700943,258,710417,267,719973,276,729629,284,738305,292,747077,300,755947],
   [208,634358,223,650111,242,669922,261,689739,268,697081,275,704459,282,711882,288,718287,294,724735,300,731229],
   [231,634601,243,647198,260,664954,273,678529,283,689008,292,698493,300,706979],
   [254,634847,264,645341,278,659986,300,683030]
  ]
  const marks=[0,22,41,60,78,97,115,133,152,170,188,206,224,242,260,278],fit=[732.41225497,-2.55983797]
  const W=wide?1.344:1.707
  const map=(k,x)=>[W*(.051+.943*k/300),.013*(695-x)]
  const events=[]
  for(const [i,p] of paths.entries()){
   const pts=[]
   for(let j=0;j<p.length;j+=2){
    const q=map(p[j],p[j+1]/1000)
    if(p[j]===marks[i])events.push([q,p[j+1]/1000])
    pts.push(q)
   }
   line(pts,i===0?4:2,i===0?1:.72,i===0?5.3:2.62)
  }
  const A=events[0][1],B=events.at(-1)[1]
  for(const [end,c] of [[mm[0]/1000,4],[B,3]]){
   line(seq(68,t=>road(A+t*(end-A),R+.117)),c,.93,4.5)
   dot(...road(end,R+.117),6.3,c)
  }
  dot(...road(A,R+.117),5.1,2)
  ring(C,-R,.045,.045,4,.99,2.5)
  const fitAt=t=>map(t*10,fit[0]+t*fit[1])
  line([fitAt(0),fitAt(28)],3,.17,16)
  line([fitAt(0),fitAt(28)],3,.98,3.4)
  for(const [i,[p]] of events.entries()){
   dot(...p,9,0,.86)
   dot(...p,6.2,i===0?4:3)
  }
 }else if(id==='2025-11-28-blog-post-5'){
  // Two roofs. Each outlined slot requests 1 kWh over five minutes.
  const C=wide?1.034:1.318,F=wide?.80:1
  const r=.126
  ring(0,-.516,r,r,4,.99,4)
  ring(0,-.516,r-.033,r-.033,2,.75,1.55)
  for(let j=0;j<16;j++){
   const angle=tau*j/16
   const ray=t=>[t*cos(angle),-.516+t*sin(angle)]
   line([ray(.173),ray(j%2?.235:.292)],4,.97,j%2?2.1:3.5)
  }
  const S=wide?.395:.463
  const Q=s=>[2*S*(s-24)/24,.642-S*((s-24)/12)**2]
  for(const side of [-1,1]){
   const P=(u,v)=>[side*C+F*u,v]
   const roof=(pts,c=side<0?2:3,w=3.5,o=.97)=>line(pts.map(([u,v])=>P(u,v)),c,o,w)
   const c=side<0?2:3
   roof([[-.368,-.062],[0,-.366],[.368,-.062]],c,4.5)
   roof([[-.292,-.122],[-.292,.249],[.292,.249],[.292,-.122]])
   roof([[-.062,.249],[-.062,.033],[.062,.033],[.062,.249]],c,2.7)
   for(const j of [-1,1]){
    const u=j*.182
    roof([[u-.042,.015],[u+.042,.015],[u+.042,.102],[u-.042,.102],[u-.042,.015]],c,2)
   }
   // A tilted solar array on the sloping roof.
   const panel=(a,b)=>[-side*(.035+.241*a),-.37+.199*a-.108*b]
   roof([panel(0,0),panel(1,0),panel(1,1),panel(0,1),panel(0,0)],4,2.6)
   for(let j=1;j<4;j++)roof([panel(j/4,0),panel(j/4,1)],4,1.7)
   roof([panel(0,.5),panel(1,.5)],4,1.7)
   for(let j=0;j<4;j++){
    const q=panel((j+.5)/4,1)
    roof([[q[0]-.094*side,q[1]-.282],[q[0]-.017*side,q[1]-.051]],4,2.55,.96-.125*j)
   }
   for(let j=0;j<3;j++){
    const x=-.359+.247*j
    if(j<2)roof([[x,.41],[x+.223,.41],[x+.223,.59],[x,.59],[x,.41]],c,3.1)
    if(j===0||side>0){
     roof([[x+.041,.5],[x+.182,.5]],4,14)
     for(let h=1;h<5;h++)roof([[x+.007+.042*h,.475],[x+.007+.042*h,.525]],0,1.25,.48)
    }
   }
   const gap=side<0?1:2,u=-.349+.247*gap
   roof([[u,.667],[u,.725],[u+.201,.725],[u+.201,.667]],c,3)
   const [x,y]=Q(side<0?12:36)
   line([[x,y],[x,.642],[0,.642],[0,y],[x,y]],c,.93,3)
   for(let j=1;j<10;j++){
    line([[x,y+S*j/10],[x*j/10,.642]],c,.57,1.65)
    line([[x*j/10,y],[0,y+S*j/10]],c,.38,1.65)
   }
   line([[x,y],[0,.642]],c,.51,1.65)
  }
  const price=seq(174,t=>Q(24*(.13+1.74*t)))
  line(price,4,.17,14)
  line(price,4,.99,4.6)
  line([Q(12),Q(36)],4,.98,2.7)
  for(const solar of [12,36]){
   const p=Q(solar)
   dot(...p,16,0)
   dot(...p,9,4)
   ring(...p,.075,.075,4,.98,2.6)
  }
  dot(...Q(24),6.2,4)
 }else if(id==='2026-02-15-blog-post-1'){
  // Same five fictitious parcel stops, same three discs. The second ruler adds the field penalty.
  const nodes=[[1,1.4],[1.3,6],[3.2,6.6],[6.8,6],[7,2],[3,2.3]],zones=[[1.2,3.5,0.4],[3.8,1,0.35],[2.5,4.2,0.3]]
  const plans=[[[0,4,3,1,2,5,0],24.025228,27.5944773],[[0,3,2,1,4,5,0],26.2127272,26.7594862]]
  const R=wide?.634:.786,Y=wide?-.104:-.132
  for(const [j,[order,km,cost]] of plans.entries()){
   const X=(j?1:-1)*(wide?.736:.928),P=([x,y])=>[X+R*(x/4-1),Y+R*(1-y/4)]
   const c=j?2:4
   for(let k=0;k<9;k++){
    line([P([k,0]),P([k,8])],2,.18,1.45)
    line([P([0,k]),P([8,k])],2,.18,1.45)
   }
   for(const [a,b,r] of zones){
    const [x,y]=P([a,b]),radius=r*1.25*R/4
    for(let n=1;n<=9;n++){
     const t=n*.037
     ring(x,y,radius+t*R/4,radius+t*R/4,3,.58*Math.exp(-t*t/.045),2.4)
    }
    for(let k=-2;k<=2;k++){
     const q=k*.37,h=Math.sqrt(1-q*q)
     line([-h,h].map(t=>[x+radius*(q+t)/Math.SQRT2,y+radius*(q-t)/Math.SQRT2]),3,.72,1.8)
    }
    ring(x,y,radius,radius,3,.99,3.1)
   }
   const path=order.map(i=>P(nodes[i]))
   line(path,c,.16,13)
   line(path,c,.98,4.3)
   // Bridge crossing paths without adding an extra stop.
   const bridge=j?3:4
   line(path.slice(bridge,bridge+2),0,1,10.5)
   line(path.slice(bridge,bridge+2),c,.98,4.3)
   for(let k=0;k<6;k++){
    const [a,b]=path[k],[x,y]=path[k+1],angle=Math.atan2(y-b,x-a)
    const f=(j?[.29,.38,.49,.295,.45,.485]:[.57,.38,.36,.43,.723,.47])[k]
    const polar=(u,v)=>[a+f*(x-a)+u*cos(angle)-v*sin(angle),b+f*(y-b)+u*sin(angle)+v*cos(angle)]
    line([polar(-.022,-.028),polar(.021,0),polar(-.022,.028)],c,.98,3.05)
   }
   for(const p of nodes.slice(1)){
    dot(...P(p),13.2,0)
    dot(...P(p),8.6,c)
   }
   const [x,y]=path[0]
   dot(x,y,22,0)
   const parcel=[[-.065,-.035],[0,-.07],[.065,-.035],[.065,.035],[0,.07],[-.065,.035],[-.065,-.035]]
   const box=pts=>line(pts.map(([u,v])=>[x+u,y+v]),4,1,3)
   box(parcel);box([parcel[0],[0,0],parcel[2]]);box([[0,0],parcel[4]])
   const l=X-R*.95,scale=1.9*R/29,row=wide?.651:.732
   const stick=(d,y)=>[l+scale*d,y]
   for(const [k,d] of [km,cost].entries()){
    const y=row+k*.111,color=k?3:c
    line([stick(0,y),stick(29,y)],2,.22,2)
    line([stick(0,y),stick(d,y)],color,.93,5.4)
    dot(...stick(d,y),6.4,color)
   }
  }
 }else if(id==='2025-12-19-blog-post-4'){
  // A schematic solar wing over an energy ledger from the one-minute model replay.
  const W=wide?1.32:1.68
  const sun=[W*.762,-.566]
  for(const [r,o,l] of [[.129,.2,18],[.131,.95,3.6],[.093,.82,2.25]])ring(...sun,r,r,4,o,l)
  for(let i=0;i<24;i++){
   const a=tau*i/24,q=r=>[sun[0]+r*cos(a),sun[1]+r*sin(a)]
   line([q(.173),q(i%2?.23:.313)],4,i%2?.69:.98,i%2?2.2:3.7)
  }
  // Rear stabilizer, twin propellers and two rows of cells on each half-wing.
  const F=(x,y)=>[W*(-.267+.664*x-.278*y),-.514-.181*x+.905*y]
  const stroke=(points,c=2,o=.98,w=3.3)=>line(points.map(([x,y])=>F(x,y)),c,o,w)
  stroke([[-.027,.025],[-.012,.491],[.012,.491],[.027,.025]],3,.87,3.4)
  stroke([[-.248,.409],[.248,.409],[.282,.496],[-.282,.496],[-.248,.409]],2,.97,3.4)
  stroke([[0,.449],[0,.512],[.039,.429],[.039,.365],[0,.449]],4,.98,2.9)
  for(const side of [-1,1]){
   const U=(x,y)=>[side*x,y+.117*x]
   stroke([U(.04,-.124),U(.94,-.124),U(1,-.066),U(1,.089),U(.04,.117),U(.04,-.124)])
   for(let j=0;j<11;j++){
    const a=.055+.0799*j,b=a+.0716
    for(let k=0;k<2;k++){
     const y=-.107+.10*k,h=.083
     const c=(j===7&&side>0||j===3&&side<0)?4:k?3:2
     stroke([U(a,y),U(b,y),U(b,y+h),U(a,y+h),U(a,y)],c,.94,1.92)
     stroke([U(a+.012,y+h/2),U(b-.012,y+h/2)],c,c===4?.94:.65,6.8)
    }
   }
   stroke([U(.449,-.135),U(.456,-.222),U(.47,-.228),U(.478,-.135)],4,.99,3.1)
   stroke([U(.368,-.25),U(.559,-.211)],3,1,3.6)
   dot(...F(...U(.462,-.231)),4.9,4)
  }
  stroke([[-.038,-.207],[0,-.285],[.038,-.207],[.038,.119],[0,.258],[-.038,.119],[-.038,-.207]],4,.98,3.4)
  stroke([[0,-.239],[0,.147]],4,.72,1.98)
  dot(...F(0,-.285),5.6,4)
  // [minute, charge in thousandths of a percent, cumulative spill in Wh].
  const knots=[
   [0,50000,0],[16,49306,0],[121,45855,0],[134,45790,0],[146,45505,0],[360,39400,0],
   [377,38784,0],[393,38593,0],[410,38834,0],[426,39475,0],[443,40586,0],[459,42028,0],
   [476,43968,0],[493,46309,0],[511,49247,0],[529,52599,0],[545,55902,0],[563,59957,0],
   [581,64341,0],[600,69290,0],[624,75943,0],[648,82933,0],[673,90518,0],[703,99883,0],
   [704,100000,99],[736,100000,5063],[788,100000,13380],[808,100000,16444],[826,100000,19101],[854,100000,23083],
   [872,100000,25494],[893,100000,28100],[912,100000,30249],[931,100000,32184],[951,100000,33972],[971,100000,35473],
   [989,100000,36608],[1008,100000,37549],[1026,100000,38187],[1043,100000,38558],[1062,100000,38702],[1063,99999,38702],
   [1080,99742,38702],[1098,99566,38702],[1200,96720,38702],[1320,93202,38702],[1349,92043,38702],[1440,89437,38702]
  ]
  const Q=(t,v)=>[W*(-.994+1.665*t/1440),.862-.0116*v]
  const charge=knots.map(([t,s])=>Q(t,s/2000))
  const ledger=knots.map(([t,s,h])=>Q(t,s/2000+h/1000))
  for(const v of [0,25,50])line([Q(0,v),Q(1440,v)],2,v===50?.49:.23,1.5)
  for(const t of [360,720,1080])line([Q(t,0),Q(t,53)],2,.28,1.5)
  const first=knots.findIndex(([t])=>t===703)
  for(let t=711;t<1440;t+=15){
   const i=knots.findIndex(k=>k[0]>=t)
   const [a,s,h]=knots[i-1],[b,u,m]=knots[i],f=(t-a)/(b-a)
   const v=(s+f*(u-s))/2000
   line([Q(t,v),Q(t,v+(h+f*(m-h))/1000)],3,.71,2.45)
  }
  line(ledger.slice(first),3,.98,4.3)
  line(charge,2,.19,15)
  line(charge,2,.99,5.3)
  for(const [i,[t]] of knots.entries())if([0,393,704,1062,1440].includes(t))dot(...charge[i],6.7,4)
  dot(...ledger.at(-1),6.7,3)
  const x=W*.866,w=W*.088,y=Q(0,50)[1],b=Q(0,0)[1]
  line([[x-w,y],[x+w,y],[x+w,b],[x-w,b],[x-w,y]],2,.98,3.9)
  line([[x-w*.34,y],[x-w*.34,y-.053],[x+w*.34,y-.053],[x+w*.34,y]],2,.98,3.3)
  const end=charge.at(-1)
  line([end,[x+w,end[1]]],4,.95,2.5)
  for(let i=1;i<16;i++){
   const u=x-w+2*w*i/16
   line([[u,end[1]+.021],[u,b-.021]],2,.72,2.15)
  }
 }else if(id==='2025-11-22-blog-post-3'){
  // Orthographic patch about RA 6 deg, dec 28 deg. Only the ten marked stars enter the tree.
  const marked=[[8650,340.750417,30.221389,2.94],[8775,345.94375,28.082778,2.42],[8781,346.190417,15.205278,2.49],[15,2.097083,29.090556,2.06],[39,3.309167,15.183611,2.83],[337,17.432917,35.620556,2.06],[553,28.66,20.808056,2.64],[603,30.975,42.329722,2.26],[617,31.793333,23.4625,2],[622,32.385833,34.987222,3]]
  const background=[
   [3.650833,20.206667,4.8],[4.272917,38.681667,4.61],[4.582083,36.785278,4.52],[5.280417,37.968611,5.18],[7.012083,17.893056,5.06],
   [7.057083,44.394444,5.17],[7.530417,29.751667,5.23],[9.194167,44.488611,5.13],[9.220417,33.719444,4.36],[9.63875,29.311667,4.37],
   [9.832083,30.860833,3.27],[11.834583,24.267222,4.06],[12.244583,16.940556,5.07],[12.453333,41.078889,4.53],[14.188333,38.499444,3.87],
   [14.301667,23.4175,4.42],[17.00375,43.941944,5.03],[17.778333,31.424722,5.16],[17.863333,21.034722,4.66],[17.915,30.089722,4.51],
   [18.437083,24.583611,4.65],[19.866667,27.264167,4.76],[20.280833,28.738056,5.23],[20.585,45.528889,4.88],[21.914167,45.406667,4.83],
   [22.870833,15.345833,3.62],[24.199167,41.405556,4.09],[24.8375,44.386111,4.98],[25.145,40.576944,4.94],[25.446667,42.613611,4.95],
   [25.624167,20.268611,5.24],[28.270417,29.578889,3.41],[29.337917,17.8175,5.1],[29.482083,23.596111,4.79],[32.122083,37.859167,4.82],
   [32.355417,25.939722,4.98],[33.092917,30.303056,4.94],[33.305417,44.231667,4.83],[34.7375,28.6425,5.03],[38.025833,36.147222,5.15],
   [340.12875,44.276389,4.46],[340.365417,10.831389,3.4],[340.369167,40.225556,5.25],[341.022917,41.819167,5.08],[341.673333,12.172778,4.19],
   [341.632917,23.565556,3.95],[342.500833,24.601667,3.48],[343.008333,43.3125,4.94],[345.480417,42.326111,3.62],[345.65125,42.757778,5.1],
   [346.778333,25.468333,4.76],[350.159167,23.740278,4.6],[350.769167,12.313889,5.08],[351.345,23.404167,4.4],[352.28875,12.760556,4.55],
   [352.8225,39.236389,5.22],[353.488333,31.325278,4.98],[354.534167,43.268056,4.29],[355.102083,44.333889,4.14],[355.843333,10.331389,5.06],
   [355.997917,29.361667,4.93],[358.122083,19.120278,5.08],[359.439583,25.141389,4.66]
  ]
  const links=[[[0,1],[1,2],[1,3],[3,4]],[[5,9],[6,8],[7,9],[8,9]]]
  const R=wide?.614:.788,C=wide?-.757:-.941,degree=pi/180,z=R/sin(31*degree)
  const vector=(a,d)=>[cos(d*degree)*cos((a-6)*degree),cos(d*degree)*sin((a-6)*degree),sin(d*degree)]
  const project=([x,y,v])=>[C+z*y,z*(sin(28*degree)*x-cos(28*degree)*v)]
  const coord=(a,d)=>project(vector(a,d))
  const rim=(theta,r=R)=>[C+r*cos(theta),r*sin(theta)]
  ring(C,0,R,R,2,.92,2.8)
  ring(C,0,R*1.046,R*1.046,2,.58,1.65)
  for(let k=0;k<72;k++){
   const a=k*tau/72
   line([rim(a,R*1.016),rim(a,R*(k%6?1.052:1.103))],k%6?2:4,k%6?.65:.99,k%6?1.65:2.65)
  }
  const crop=p=>p.filter(([x,y])=>Math.hypot(x-C,y)<R)
  for(let k=-3;k<=4;k++){
   const curve=crop(seq(280,t=>coord(10*k,-5+65*t)))
   if(curve.length>1)line(curve,2,k===0?.51:.24,k===0?1.85:1.27)
  }
  for(let k=0;k<=5;k++){
   const curve=crop(seq(300,t=>coord(-36+84*t,10*k)))
   if(curve.length>1)line(curve,2,.28,1.31)
  }
  for(const [a,d,m] of background)dot(...coord(a,d),1.18+(5.25-m)*.97,2,.76)
  const vectors=marked.map(([,a,d])=>vector(a,d))
  for(const [group,tree] of links.entries())for(const [a,b] of tree){
   const p=vectors[a],q=vectors[b],theta=Math.acos(p.reduce((s,v,i)=>s+v*q[i],0))
   const arc=seq(48,t=>project(p.map((x,i)=>(x*sin((1-t)*theta)+q[i]*sin(t*theta))/sin(theta))))
   const pair=a===1&&b===3,c=pair?4:group?3:2
   line(arc,c,.18,11)
   line(arc,c,.99,pair?4.7:3.52)
  }
  const pane=vectors.map(project)
  for(const [i,[hr,a,b,m]] of marked.entries()){
   const [x,y]=coord(a,b),pair=hr===15||hr===8775,c=pair?4:i<5?2:3
   const nearest=Math.min(...pane.map(([u,v],j)=>i===j?Infinity:Math.hypot(x-u,y-v)))
   const radius=Math.min(pair?.093:.049+.016*(3-m),nearest*(pair?.53:.412))
   dot(x,y,radius*305,c,.12)
   dot(x,y,radius*168,c,.32)
   if(pair)ring(x,y,radius*.72,radius*.72,4,.97,2.1)
   for(const t of [0,pi/2])line([-1,1].map(k=>[x+k*radius*cos(t),y+k*radius*sin(t)]),c,.99,pair?3.15:2.36)
   dot(x,y,radius*106,c)
  }
  // Branch heights in degrees, with cuts for two and three clusters.
  const order=[6,8,5,7,9,3,4,2,0,1],merges=[[6,8,3.93286466],[0,1,5.01361997],[7,9,7.42436271],[5,12,12.46068181],[3,4,13.95185881],[2,11,15.82535115],[10,13,21.60958277],[14,15,25.58458719],[16,17,46.92453902]]
  const W=wide?1.326:1.695,y=h=>.69-.0305*h
  const at=i=>W*(.986-.923*order.indexOf(i)/9)
  const tree=marked.map((_,i)=>[at(i),y(0),i<5?2:3])
  for(const [i,j,h] of merges){
   const [a,b,c]=tree[i],[u,v,d]=tree[j]
   const col=c===d?c:4
   line([[a,b],[a,y(h)],[u,y(h)],[u,v]],col,.16,10)
   line([[a,b],[a,y(h)],[u,y(h)],[u,v]],col,.97,3.75)
   tree.push([(a+u)/2,y(h),col])
  }
  for(const i of [6,7]){
   const level=y((merges[i][2]+merges[i+1][2])/2)
   for(let k=0;k<14;k++)line([[W*(.018+.073*k),level],[W*(.066+.073*k),level]],4,.77,2.57)
  }
  for(const [i] of marked.entries()){
   const pair=i===1||i===3
   dot(at(i),y(0),pair?8.2:6.25,pair?4:i<5?2:3)
   if(pair)ring(at(i),y(0),.052,.052,4,.94,2.15)
  }
 }else if(id==='2025-11-02-blog-post-2'){
  // The unitless chord y = 3 through the radius-five disk, sampled at 2, 3 and 9 points.
  const R=wide?.629:.792,C=wide?-.748:-.945
  const pos=(x,y)=>[C+x*R/5,-y*R/5]
  for(let k=-4;k<=4;k++){
   const z=Math.sqrt(25-k*k)
   line([pos(k,-z),pos(k,z)],2,.25,1.45)
   line([pos(-z,k),pos(z,k)],2,.25,1.45)
  }
  for(const [f,o,w] of [[1.062,.27,1.65],[1,.21,12],[1,.98,3.7]])ring(C,0,R*f,R*f,2,o,w)
  const orbit=(a,r)=>[C+R*r*cos(a),R*r*sin(a)]
  for(let i=0;i<60;i++){
   const a=i*tau/60
   line([orbit(a,1.024),orbit(a,i%5?1.049:1.091)],2,i%5?.44:.92,i%5?1.42:2.6)
  }
  line([pos(-4,3),pos(0,0),pos(0,3)],4,.97,3.85)
  line([pos(-.50,3),pos(-.50,2.50),pos(0,2.50)],4,.97,2.55)
  dot(...pos(0,0),7.2,4)
  const mark=(p,edge,large=false)=>{
   const r=large?.048:.041
   dot(...p,r*250,0)
   if(edge)ring(...p,r,r,4,.99,3.58)
   else dot(...p,large?7.55:6.48,2)
  }
  line([pos(-5.45,3),pos(5.45,3)],3,.84,3.2)
  line([pos(-4,3),pos(4,3)],2,.96,4.25)
  for(let k=-4;k<=4;k++)mark(pos(k,3),Math.abs(k)===4,true)
  // An orbital glyph below the measured triangle. Its size carries no spatial scale.
  const craft=(x,y)=>pos(.86*x+.37*y,-2.52+.37*x-.86*y)
  const outline=(pts,c,w=2.7)=>line(pts.map(([x,y])=>craft(x,y)),c,.98,w)
  outline([[-.52,-.57],[.52,-.57],[.52,.57],[-.52,.57],[-.52,-.57]],4,3.45)
  for(const s of [-1,1]){
   outline([[s*.52,0],[s*.86,0]],4)
   outline([[s*.86,-.414],[s*2.74,-.414],[s*2.74,.414],[s*.86,.414],[s*.86,-.414]],3)
   for(let j=1;j<5;j++)outline([[s*(.86+.376*j),-.414],[s*(.86+.376*j),.414]],3,1.75)
   outline([[s*.86,0],[s*2.74,0]],3,1.75)
   for(const y of [-.2,.2])line([craft(s*.9,y),craft(s*2.7,y)],3,.31,7.6)
  }
  ring(...craft(0,0),.042,.042,4,.92,1.84)
  dot(...craft(0,0),5.6,4)
  // The distance is sqrt(9 + x²). Open points sit exactly on the threshold.
  const W=wide?1.302:1.653,L=x=>W*(.543+.112*x)
  const Q=x=>[L(x),-.192-.258*(Math.hypot(3,x)-3)]
  const curve=seq(224,t=>Q(8*t-4))
  for(let k=-3;k<=3;k++)line([[L(k),Q(4)[1]],Q(k)],3,.46,1.83)
  line([Q(-4),Q(4)],4,.93,2.8)
  line(curve,2,.21,13)
  line(curve,2,.99,4.17)
  for(let k=-4;k<=4;k++)mark(Q(k),Math.abs(k)===4)
  for(const [i,n] of [1,2,8].entries()){
   const row=x=>[L(x),.146+.289*i]
   line([row(-4),row(4)],3,.91,2.7)
   for(let k=0;k<=n;k++)mark(row(8*k/n-4),k===0||k===n)
  }
 }else if(id==='2025-10-31-blog-post-8'){
  // Exact two-mode heat profiles. Faint curves precede the final measurement.
  const W=wide?1.341:1.693,T=0.35,k=0.1,B=0.75,n=14
  const temp=(x,s,t)=>Math.exp(-k*pi*pi*t)*sin(pi*x)+s*B*Math.exp(-4*k*pi*pi*t)*sin(tau*x)
  const P=(x,u)=>[W*(2*x-1),.373-.774*u]
  const profile=(s,t)=>seq(256,x=>P(x,temp(x,s,t)))
  for(let i=0;i<=16;i++){
   const x=i/16
   line([P(x,0),P(x,1.52)],2,i%4?.082:.16,1.45)
  }
  line([P(0,0),P(1,0)],4,.46,2.1)
  for(let i=0;i<n;i++)for(const s of [1,-1]){
   line(profile(s,i*T/n),s>0?2:3,.27+.26*i/n,i?1.74:2.73)
  }
  for(const s of [1,-1]){
   const c=s>0?2:3,pts=profile(s,T)
   line(pts,c,.19,14)
   line(pts,c,1,5.1)
  }
  // Center probe, both predictions coincide. The gold bracket measures their separation at x=1/4.
  const mid=P(.5,temp(.5,1,T))
  const bulb=[0,.368],top=mid[1]+.169
  line([[0,mid[1]],[0,top]],4,.96,2.7)
  const glass=seq(40,t=>[-.043*cos(pi*t),top-.043*sin(pi*t)])
  line([[-.043,.289],...glass,[.043,.289]],4,.98,3)
  for(let j=0;j<5;j++){
   const y=top+.037+.047*j
   line([[.059,y],[j%2?.084:.106,y]],4,.85,2.1)
  }
  ring(...bulb,.087,.087,4,.99,3.5)
  dot(...bulb,12.8,4,.98)
  line([bulb,[0,top+.062]],4,.99,5.2)
  dot(...mid,17,0,.88)
  dot(...mid,8.8,4)
  ring(...mid,.081,.081,4,.99,2.8)
  const [a,b]=[1,-1].map(s=>P(.25,temp(.25,s,T))),x=a[0]-.085
  line([[x+.042,a[1]],[x,a[1]],[x,b[1]],[x+.042,b[1]]],4,.98,3.9)
  for(const [j,p] of [a,b].entries()){
   dot(...p,13,0,.93)
   dot(...p,8.7,j?3:2)
  }
  // Two heat strips on identical scales. Opacity encodes the final temperature.
  for(const [j,s] of [1,-1].entries()){
   const y=.632+j*.178,c=j?3:2
   for(let i=0;i<112;i++){
    const u=(i+.5)/112,x=W*(2*u-1)
    line([[x,y-.052],[x,y+.052]],c,.12+temp(u,s,T),W*3.58)
   }
   line([[-W,y-.075],[W,y-.075],[W,y+.075],[-W,y+.075],[-W,y-.075]],c,.68,1.89)
   for(const u of [.25,.5])line([[W*(2*u-1),y-.072],[W*(2*u-1),y+.072]],4,.97,3.7)
  }
 }else if(id==='2025-10-28-blog-post-7'){
  // Empty resource well and a bead passing to the visitor under the model's accounting rule.
  const W=wide?1.329:1.676
  const world=([x,y])=>[W*x,y]
  const draw=(pts,...style)=>line(pts.map(world),...style)
  const cx=-.664,y=-.081,r=.337,h=.168
  const lip=(a,dy=0,k=1)=>[cx+k*r*cos(a),y+dy+k*h*sin(a)]
  for(let i=0;i<6;i++){
   const u=i/5
   draw(seq(80,t=>lip(t*pi,.615*u,.91)),3,.36+.4*u,i===5?3:1.91)
  }
  for(let i=0;i<=12;i++){
   const a=i*pi/12
   draw([lip(a,.045,.91),lip(a,.615,.91)],3,i%12?.41:.94,i%12?1.9:3.25)
  }
  for(const v of [0,.061])draw(seq(128,t=>lip(t*tau,v)),3,.94,3.3)
  for(let i=1;i<=5;i++){
   const k=1-i*.117
   draw(seq(120,t=>lip(t*tau,0,k)),2,.86-.112*i,2.4)
  }
  for(let j=0;j<40;j++){
   const a=tau*j/40
   draw([lip(a,.001),lip(a,.036)],3,.83,1.64)
  }
  const courier=t=>[cx+.487*t,y-.036*t-.713*sin(pi*t)]
  draw(seq(128,courier),4,.23,2.9)
  for(let j=0;j<15;j++)draw(seq(5,t=>courier((j+.51*t)/15)),4,.87,2.8)
  const bead=world(courier(.527))
  for(const [v,o] of [[23,.14],[16,.34],[10,.99]])dot(...bead,v,4,o)
  const visitor=world([-.126,y-.036])
  const body=[[-.105,0],[.077,-.099],[.044,0],[.077,.099],[-.105,0]]
  ring(...visitor,.146,.146,2,.29,2)
  line(body.map(([a,b])=>[visitor[0]+a,visitor[1]+b]),2,.98,4.8)
  dot(...visitor,4.2,4)
  // Thirty-eight successive requests. Teal encodes n, gold is the unchanging extra half.
  const start=5,steps=38
  const chart=(j,v)=>[W*(.041+.941*j/(steps-1)),.236-.184*v]
  const series=Array.from({length:steps},(_,i)=>Math.max(0,(start+.5)*.92**i-.5))
  for(let j=0;j<=5;j++)line([chart(0,j),chart(steps-1,j)],2,.25,1.37)
  for(const [i,v] of series.entries()){
   if(v>0)line([chart(i,0),chart(i,v)],3,.64,4.65)
   line([chart(i,v),chart(i,v+.5)],4,.91,4.65)
  }
  const stock=series.map((v,i)=>chart(i,v)),available=series.map((v,i)=>chart(i,v+.5))
  line(stock,3,.99,3.1)
  line(available,4,.99,3.1)
  for(const i of [0,29,37]){
   dot(...stock[i],6.25,3)
   dot(...available[i],6.25,4)
  }
  // Enlarge the final half unit. The first 8 percent of that strip is 0.04.
  const lo=.043,hi=.982,unit=t=>W*(lo+t*(hi-lo))
  const row=t=>[unit(t),.659]
  const half=chart(steps-1,.25),leader=half[0]+.046
  line([[leader,stock.at(-1)[1]],[leader,available.at(-1)[1]]],4,.98,2.55)
  line([[leader,half[1]],[leader+.038,half[1]],[leader+.038,.402],[unit(.5),.402],[unit(.5),.551]],4,.83,2.38)
  svg.push('<g stroke-linecap="butt">')
  line([row(0),row(1)],4,.29,27)
  line([row(0),row(.08)],4,1,27)
  svg.push('</g>')
  for(let i=0;i<=25;i++){
   const x=unit(i/25)
   line([[x,.603],[x,.715]],0,.87,2.15)
  }
  line([[unit(0),.763],[unit(0),.827],[unit(.08),.827],[unit(.08),.763]],4,.99,3.4)
 }else if(id==='2025-10-25-blog-post-6'){
  // The same eight people, with all eleven links from three layers drawn together.
  const W=wide?1.316:1.676
  const nodes=[[-.964,-.324],[-.58,-.324],[-.414,.089],[-.012,.238],[.372,.101],[.717,-.057],[.016,-.777],[.972,-.344]]
  const point=i=>[W*nodes[i][0],nodes[i][1]]
  const edges=[[[0,1],[1,2],[2,3],[3,4],[4,5],[5,7]],[[1,6],[2,6],[4,6]],[[6,7],[3,6]]],colors=[2,5,3]
  for(const [k,group]of edges.entries())for(const [a,b]of group){
   const p=point(a),q=point(b),lit=k===0||a===1||b===7
   if(lit)line([p,q],colors[k],.17,15)
   line([p,q],colors[k],lit?.99:.42,lit?4.6:2.1)
  }
  for(const [i,c]of [6,2,2,2,2,2,5,4].entries()){
   const [x,y]=point(i),r=i===7?.096:i===0?.076:.056
   if(i===1||i===6)ring(x,y,.105,.105,4,.76,2.25)
   dot(x,y,250*(r+.015),0)
   ring(x,y,r,r,c,.99,3.85)
   dot(x,y,i===0?12:7.5,c)
  }
  const note=[W*(-.964-.58)/2,-.324]
  const mail=pts=>line(pts.map(([x,y])=>[note[0]+x,note[1]+y]),4,.99,3.25)
  line([[note[0]-.069,note[1]],[note[0]+.069,note[1]]],0,1,32)
  mail([[-.094,-.062],[.094,-.062],[.094,.062],[-.094,.062],[-.094,-.062]])
  mail([[-.094,-.062],[0,.016],[.094,-.062]])
  // One slot per round. Four pause symbols show two waits at each of two layer changes.
  const race=[[0,0,0,0,0,0],[0,-1,-1,1,-1,-1,2]]
  const slot=(j,row)=>[W*(-.96+j*.26),.548+row*.238]
  for(const [row,steps]of race.entries()){
   for(const [j,k]of steps.entries()){
    const [x,y]=slot(j,row),width=W*.222
    const frame=[[x,y-.061],[x+width,y-.061],[x+width,y+.061],[x,y+.061],[x,y-.061]]
    if(k<0){
     line(frame,4,.73,2.1)
     for(const sign of [-1,1]){
      const u=x+width*(.5+sign*.074)
      line([[u,y-.028],[u,y+.028]],4,.93,3.25)
     }
    }else{
     line(frame,colors[k],.94,2.6)
     const end=x+width*.776
     line([[x+width*.224,y],[end,y]],colors[k],.98,3.9)
     line([[end-.045,y-.031],[end,y],[end-.045,y+.031]],colors[k],.98,3.9)
    }
   }
   const [a,y]=slot(steps.length,row)
   ring(a+.044,y,.046,.046,4,.99,2.7)
   dot(a+.044,y,5.5,4)
  }
 }else if(id==='2025-10-05-blog-post-2'){
  // Rotate the drawing to put the base and wrist on a horizontal line. Lengths are unchanged.
  const [a,b,c]=[1,0.8,0.6],[u,v,w]=[0.785,0.524,-0.524]
  const D=Math.hypot(a+b*cos(v),b*sin(v)),phi=u+v+w-Math.atan2(a*sin(u)+b*sin(u+v),a*cos(u)+b*cos(u+v))
  const X=(a*a-b*b+D*D)/(2*D),Y=Math.sqrt(a*a-X*X)
  const scale=wide?.741:.848
  const P=(x,y)=>[scale*(x-(D+b-a)/2),-scale*y]
  const base=P(0,0),wrist=P(D,0),tip=P(D+c*cos(phi),c*sin(phi))
  for(const [center,r,col]of [[base,a,2],[wrist,b,3]]){
   const [x,y]=center
   const arc=(angle,offset=0)=>[x+(r+offset)*scale*cos(angle),y+(r+offset)*scale*sin(angle)]
   ring(x,y,r*scale,r*scale,col,.16,12)
   ring(x,y,r*scale,r*scale,col,.96,3.55)
   ring(x,y,(r-.071)*scale,(r-.071)*scale,col,.39,1.65)
   for(let i=0;i<72;i++){
    const angle=tau*i/72
    line([arc(angle,.018),arc(angle,i%6?.046:.089)],col,i%6?.53:.98,i%6?1.47:2.96)
   }
  }
  for(let j=0;j<14;j++)line([P(j*D/14,0),P((j+.58)*D/14,0)],4,.6,2.1)
  line([P(X,Y),P(X,-Y)],4,.46,2.2)
  function bar(p,q,col,r){
   const [x,y]=p,dx=q[0]-x,dy=q[1]-y,len=Math.hypot(dx,dy)
   const loc=(t,k)=>[x+t*dx-k*dy/len,y+t*dy+k*dx/len]
   line([p,q],0,.98,2*r*250+4)
   line([p,q],col,.25,2*r*250)
   for(const s of [-1,1])line([loc(0,s*r),loc(1,s*r*.76)],col,.98,3.15)
   line([loc(.21,0),loc(.79,0)],col,.81,2.1)
   for(const k of [.23,.30,.70,.77])line([loc(k,-r*.46),loc(k,r*.46)],col,.83,1.55)
  }
  function bearing([x,y],r,col){
   dot(x,y,250*r,0)
   ring(x,y,r,r,col,.99,3.8)
   ring(x,y,r*.69,r*.69,col,.6,1.85)
   dot(x,y,r*81,4)
  }
  for(const [sign,col] of [[-1,2],[1,3]]){
   const elbow=P(X,sign*Y)
   bar(base,elbow,col,.055)
   bar(elbow,wrist,col,.051)
   bearing(elbow,.085,col)
  }
  bar(wrist,tip,4,.046)
  bearing(base,.104,2);bearing(wrist,.095,3)
  const [tx,ty]=tip
  ring(tx,ty,.083,.083,4,.96,2.76)
  dot(tx,ty,11,0);dot(tx,ty,6.55,4)
  const aim=(t,z)=>[tx+t*cos(phi)+z*sin(phi),ty-t*sin(phi)+z*cos(phi)]
  for(const [ink,width]of [[0,11.5],[4,4.42]]){
   line([aim(.096,0),aim(.248,0)],ink,.99,width)
   line([aim(.181,-.05),aim(.248,0),aim(.181,.05)],ink,.99,width)
  }
 }else if(id==='2024-12-26-blog-post-4'){
  // Equal area, ten seconds after opening the valve. Dashed lines show the initial surfaces.
  const W=wide?1.33:1.685,lo=.556,Y=h=>lo-.221*h
  const initial=[6,2],levels=[4.5,3.5],centers=[-.593*W,.593*W],radius=.38*W
  const pipe=[[centers[0],lo],[centers[0],.775],[centers[1],.775],[centers[1],lo]]
  line(pipe,3,.75,28)
  line(pipe,0,1,20)
  line(pipe,2,.36,6)
  for(const side of [-1,1])for(const k of [.186,.349,.512]){
   const u=side*k*W
   line([[u-.036,.749],[u,.775],[u-.036,.801]],4,.98,3.2)
  }
  dot(0,.775,29,0)
  ring(0,.775,.102,.102,4,.99,3.6)
  for(let i=0;i<6;i++){
   const a=i*tau/6
   line([[0,.775],[.095*cos(a),.775+.095*sin(a)]],4,.89,2.6)
  }
  dot(0,.775,6.8,4)
  for(const [i,cx]of centers.entries()){
   const a=cx-radius,b=cx+radius,h=levels[i],y=Y(h),col=i?2:3
   const wall=[[a,-.842],[a,lo],[b,lo],[b,-.842]]
   const segment=(l,r,height,color,alpha,weight)=>line([[l,height],[r,height]],color,alpha,weight)
   for(let j=0;j<48;j++){
    const t=(j+.5)/48
    segment(a+.01,b-.01,y+t*(lo-y),col,.325-.21*t,250*(lo-y)/48+.3)
   }
   // Low ripples are surface reflections, separate from the level gauge.
   for(let j=0;j<15;j++){
    const z=y+(j+1)*(lo-y)/16
    for(let k=0;k<3;k++){
     const u=a+radius*(.12+.56*k+.25*sin(4*j+2*k+i)),r=radius*(.14+.23*cos(j*7+k)**2)
     const x=Math.max(a+.047,Math.min(u,b-r-.054))
     segment(x,x+r,z,col,.21+.25*cos(j+2*k)**2,1.7)
    }
   }
   const top=Y(initial[i])
   for(let j=0;j<10;j++){
    const end=i===0&&j===4?.22:.77
    segment(a+radius*(j+.12)/5,a+radius*(j+end)/5,top,4,.74,2.35)
   }
   segment(a,b,y,col,.26,16)
   segment(a,b,y,col,1,4.7)
   line(wall,0,1,13)
   line(wall,4,.95,4.25)
   for(let j=0;j<=12;j++){
    const sign=i?1:-1,edge=cx+radius*sign
    segment(edge-sign*.004,edge+sign*(j%2?.032:.061),Y(j/2),4,j%2?.58:.99,j%2?1.5:2.8)
   }
   const pin=cx+(i?-1:1)*radius
   line([[pin,y],[0,y]],4,.51,1.9)
   dot(pin,y,6.4,col)
   dot(cx,lo,16.1,0)
   ring(cx,lo,.055,.055,col,.98,3.3)
   dot(cx,lo,6,col)
  }
  const upper=Y(levels[0]),lower=Y(levels[1])
  line([[0,upper],[0,lower]],4,.99,3.7)
  for(const y of [upper,lower])line([[-.049,y],[.049,y]],4,.99,3.7)
  // Original side elevation of a small cabin launch. The waterline anchors the hull.
  const ship=(pts,w=3.65,col=4,o=.99)=>line(pts.map(([x,y])=>[centers[0]+x*radius,upper+y]),col,o,w)
  ship([[-.78,-.127],[-.61,-.012],[.48,-.012],[.68,-.071],[.805,-.151],[-.78,-.127]],4.2)
  for(let j=0;j<4;j++)ship([[-.726+.041*j,-.108+.023*j],[.705-.055*j,-.123+.023*j]],4.6,4,.41)
  ship([[-.438,-.141],[-.438,-.264],[.198,-.264],[.33,-.145]])
  ship([[-.492,-.273],[.252,-.273]],4.6)
  ship([[-.112,-.273],[-.112,-.462]],3.15)
  ship([[-.112,-.46],[.155,-.414],[-.112,-.371],[-.112,-.46]],3.1,2)
  for(let j=0;j<3;j++)ship([[-.35+j*.183,-.203],[-.27+j*.183,-.203]],7.5,2)
  for(let j=0;j<4;j++)ship([[-.41+.14*sin(j),.042+.043*j],[.415-.05*j,.042+.043*j]],3.35,4,.57-.108*j)
 }else if(id==='2024-10-30-blog-post-2'){
  // Keyboard in transit from right to left. Each filled package represents one other item.
  const W=wide?1.35:1.685,counts=[14,15],first=-17,gain=9
  const sky=(x,y)=>[x*W,y],arc=(fn,color,alpha,width)=>line(seq(80,fn),color,alpha,width)
  const planetY=-.312,r=.515
  dot(0,planetY,250*r,3,.245)
  ring(0,planetY,r,r,3,.99,3.46)
  ring(0,planetY,r+.034,r+.034,3,.49,1.85)
  for(const [x,y,s]of [[-.12,-.33,.084],[.225,-.283,.04],[.294,-.227,.022],[-.236,.24,.094],[.067,.344,.064]]){
   ring(x,planetY+y,s,s*.56,3,.6,2.4)
   arc(t=>[x+s*cos(pi*t),planetY+y+.56*s*sin(pi*t)],3,.63,3.3)
  }
  for(let j=0;j<8;j++){
   const h=j<4?-.298-.038*j:.25+.049*(j-4),a=Math.sqrt(r*r-h*h)
   arc(t=>[(t*2-1)*a,planetY+h+.025*(1-(t*2-1)**2)],3,.3,1.7)
  }
  const crate=(i,j)=>sky((i?1:-1)*(.949-.138*(j%3)),.24-.194*Math.floor(j/3))
  for(const [i,m]of counts.entries()){
   const col=i?3:2
   for(let j=0;j<m;j++){
    const [x,y]=crate(i,j),s=.072
    const edge=pts=>line(pts.map(([u,v])=>[x+s*u,y+s*v]),col,.96,2.7)
    edge([[-1,-.53],[0,-1],[1,-.53],[1,.5],[0,1],[-1,.5],[-1,-.53]])
    edge([[-1,-.53],[0,-.04],[1,-.53]])
    edge([[0,-.04],[0,1]])
    line([[x-.04,y+.001],[x-.04,y+.026]],col,.41,7)
   }
  }
  // A short orbital path leads to the vacant position at the top of the left pile.
  const [toX,toY]=crate(0,counts[0])
  const route=t=>[toX*(2*t-1),toY-.397*sin(pi*t)]
  for(let i=1;i<22;i++)line([route(i/23),route((i+.61)/23)],4,.84,2.48)
  const [u,z]=route(.958)
  line([[u+.005,z-.084],[u,z],[u+.079,z-.009]],4,.99,3.6)
  ring(toX,toY,.072,.072,4,.7,2.3)
  const key=(x,y)=>sky(x,y-.314)
  const rect=(x,y,w,h,col,alpha,width)=>line([key(x,y),key(x+w,y),key(x+w,y+h),key(x,y+h),key(x,y)],col,alpha,width)
  const width=.984
  for(let j=0;j<15;j++)line([key(-.484,-.193+j*.028),key(.484,-.193+j*.028)],0,1,9)
  rect(-width/2,-.211,width,.432,4,.98,4.6)
  for(let j=0;j<3;j++)for(let i=0;i<11;i++){
   const x=(i-5)*.082-.028+j*.012-.012
   rect(x,-.16+.089*j,.054,.056,4,.93,2.46)
  }
  for(const x of [-.436,-.334,.276,.378])rect(x,.109,.071,.062,4,.91,2.6)
  rect(-.216,.109,.432,.062,4,.99,3)
  // Signed margin from Alice's viewpoint. Two runs of nine cross the zero marker.
  const mark=j=>W*(-.92+1.84*j/(2*gain)),y=.665
  for(const j of [0,gain]){
   const a=mark(j),b=mark(j+gain),col=j===0?2:3
   line([[a,y],[b,y]],col,.23,18)
   line([[a,y],[b,y]],col,.99,4.9)
   line([[a+.012,y-.198],[b-.023,y-.198]],col,.96,3.62)
   line([[b-.092,y-.24],[b-.023,y-.198],[b-.092,y-.156]],col,.96,3.62)
  }
  for(let j=0;j<=2*gain;j++){
   const x=mark(j),h=j===-first?.141:j%gain===0?.096:.042
   line([[x,y-h],[x,y+h]],j===-first?4:j<=gain?2:3,.96,j===-first?4.7:2.67)
  }
  for(const j of [0,gain,2*gain]){
   const x=mark(j)
   dot(x,y,17,0)
   ring(x,y,.06,.06,j===gain?4:j?3:2,.99,3.8)
   dot(x,y,7.1,4)
  }
 }else if(id==='2025-12-26-blog-post-5'){
  // Each book represents one reader. The four step heights are the unchanged room means.
  const rooms=[1,1,2,4],means=[20,40,60,80],scores=[20,40,40,80,80,80,80,80]
  const W=wide?1.34:1.688,X=k=>W*(k/4-1),Y=v=>.49-.015*v
  let j=0
  for(const [k,n]of rooms.entries()){
   const x=X(j),end=X(j+n),y=Y(means[k]),col=k<2?2:3
   for(let t=0;t<24;t++){
    const z=y+(.49-y)*(t+.5)/24
    line([[x+.018,z],[end-.018,z]],col,.065+.12*(1-t/24),250*(.49-y)/24+.3)
   }
   line([[x,y],[end,y]],col,.99,4.35)
   line([[x,.49],[x,y]],col,.75,2.45)
   line([[end,.49],[end,y]],col,.75,2.45)
   j+=n
  }
  line([[X(0),.49],[X(8),.49]],4,.77,2.9)
  for(let i=0;i<32;i++)line([[X(i/4),Y(50)],[X((i+.59)/4),Y(50)]],4,.87,2.75)
  for(const [i,v]of scores.entries()){
   const x=X(i+.5),y=Y(v),col=v>50?3:2
   if(i===2||i===3){
    const s=i===2?1:-1,h=Y(60)
    dot(x,h,16.5,0)
    ring(x,h,.061,.061,4,.89,2.4)
    line([[x,h+s*.061],[x,y-s*.094]],0,.96,9.3)
    line([[x,h+s*.061],[x,y-s*.094]],4,.99,3.45)
    const head=[[x-.041,y-s*.137],[x,y-s*.095],[x+.041,y-s*.137]]
    line(head,0,.98,8.75)
    line(head,4,.99,3.55)
   }
   dot(x,y,22,0)
   ring(x,y,.075,.075,col,.99,4.1)
   dot(x,y,9.1,4)
   // Bound pages, curved spines and a bookmark.
   const a=.093*W,b=.608
   for(const side of [-1,1]){
    const page=t=>[x+side*a*t,b-.068*sin(t*1.89)]
    for(const v of [0,.128,.161])line(seq(16,t=>{const [u,z]=page(t);return [u,z+v]}),col,v===.161?.68:.95,2.85)
    const [u,z]=page(1)
    line([[u,z],[u,z+.128]],col,.99,3.22)
    for(const h of [.037,.073])line(seq(10,k=>{const [u,z]=page(.19+k*.061);return [u,z+h]}),col,.62,1.64)
   }
   line([[x,b],[x,b+.159]],4,.95,2.96)
   line([[x+a*.55,b+.096],[x+a*.55,b+.214],[x+a*.72,b+.183],[x+a*.86,b+.206],[x+a*.86,b+.084]],4,.93,2.58)
  }
 }else if(id==='2025-11-22-blog-post-4'){
  // Equinox teaching example. Project the true east and up coordinates at equal scale.
  const W=wide?1.35:1.7,C=-.5*W,r=.477*W,B=.126
  const lat=22.1987*pi/180,hour=-45*pi/180
  const sky=h=>[C-r*sin(h),B-r*cos(h)*cos(lat)]
  const [x,z]=sky(hour)
  line([[C-r,B],[C+r,B]],3,.62,2.68)
  line(seq(144,j=>sky((j-.5)*pi)),4,.76,3.41)
  for(let k=-6;k<=6;k++){
   const [u,v]=sky(k*pi/12)
   dot(u,v,k===-3?1:k%3?3.8:6.2,4)
  }
  line([[C,B],[C,.657]],3,.89,8)
  line([[C-.196,.657],[C+.196,.657]],3,.99,6)
  line([[C-.253,.704],[C+.253,.704]],3,.68,2.3)
  for(const j of [-1,0,1]){
   const p=j*.098,q=-Math.tan(hour)*p/cos(lat)
   const a=.74-Math.abs(j)*.18
   line([[C+p,B+q],[C+p+a*(x-C),B+q+a*(z-B)]],4,j?.49:.9,j?2.2:3.23)
  }
  // Two orthogonal directions spanning the panel. Its 3D normal follows the Sun.
  const e=-sin(hour),n=-cos(hour)*sin(lat),up=cos(hour)*cos(lat),d=Math.hypot(e,up)
  const module=(u,v)=>[C+r*(u*up-v*n*e)/d,B+r*(u*e+v*n*up)/d]
  for(let j=0;j<18;j++){
   const v=(j-8.5)*.054
   line([module(-.559,v),module(.559,v)],0,1,7.3)
   line([module(-.559,v),module(.559,v)],2,.24,5.3)
  }
  for(let j=0;j<=6;j++){
   const u=.56*(j/3-1)
   line([module(u,-.488),module(u,.488)],2,j%6?.78:.99,j%6?2:4.3)
  }
  for(let j=0;j<=4;j++){
   const v=.488*(j/2-1)
   line([module(-.56,v),module(.56,v)],2,j%4?.72:.99,j%4?2.1:4.3)
  }
  ring(C,B,.045,.045,4,.99,3.52)
  dot(C,B,5.6,4)
  dot(x,z,29,0)
  dot(x,z,20,4)
  for(let k=0;k<14;k++){
   const a=tau*k/14,D=k%2?.138:.179
   line([[x+.105*cos(a),z+.105*sin(a)],[x+D*cos(a),z+D*sin(a)]],4,.99,3.01)
  }
  // Independent repricing of the rounded report totals. Equal tariff, different fees.
  const prices=[0.74,0.85,0.92],amounts=[[-3174.0787885646314,2432.6427782002247,6000.556502505147],[-6430.40392058736,-823.6823538224962,2744.231370482419]]
  const X=p=>W*(.135+.84*(p-prices[0])/(prices[2]-prices[0])),Y=v=>-v*.000114
  line([[X(prices[0]),-.784],[X(prices[0]),.79]],4,.74,2.7)
  line([[X(prices[0]),0],[X(prices[2]),0]],4,.85,3.02)
  for(let j=1;j<=18;j++){
   const x=X(prices[0]+j/100),h=j%2?.016:.032
   line([[x,-h],[x,h]],4,.77,1.7)
  }
  const pivot=X(prices[1])
  for(let j=0;j<20;j++)line([[pivot,-.76+j*.076],[pivot,-.716+j*.076]],4,.82,2.34)
  for(const [i,values]of amounts.entries()){
   const pts=prices.map((p,k)=>[X(p),Y(values[k])]),col=i?3:2
   line(pts,col,.18,18)
   line(pts,col,.99,4.9)
   const [u,v]=pts[1]
   dot(u,v,20.1,0)
   ring(u,v,.071,.071,col,.98,3.65)
   dot(u,v,7.55,4)
  }
 }else if(id==='2025-11-01-blog-post-1'){
  // Five petals and three model types. Circle, diamond and triangle match the film.
  const W=wide?1.344:1.699,colors=[4,6,5]
  const y0=-.071
  const petal=(angle,t,q)=>{
   const a=.427*sin(pi*t)**.68*(1-.148*cos(2*pi*t))
   const b=.201*sin(tau*t)*(1-.37*cos(tau*t))*q
   return [a*cos(angle)-b*sin(angle),y0+a*sin(angle)+b*cos(angle)]
  }
  for(let j=0;j<5;j++){
   const a=tau*j/5-.41*pi
   for(let k=0;k<10;k++)line(seq(66,t=>petal(a,t,k/10)),3,.18,5.2)
   line(seq(82,t=>petal(a,t,1)),3,.94,3.13)
   for(const q of [-.61,-.33,.33,.61])line(seq(42,t=>petal(a,.044+t*.36,q)),6,.63,1.9)
  }
  dot(0,y0,29,0)
  ring(0,y0,.121,.121,6,.96,3.5)
  for(let k=0;k<18;k++){
   const a=tau*k/18,r=k%2?.151:.105,x=r*cos(a),y=y0+r*sin(a)
   line([[0,y0],[x,y]],4,.88,2.2)
   dot(x,y,4.13,4)
  }
  dot(0,y0,14,4)
  const badge=(x,y,i,r)=>{
   if(!i)ring(x,y,r,r,colors[i],.99,4.18)
   else line(seq(i===1?4:3,t=>[x+r*cos(tau*t-pi/2),y+r*sin(tau*t-pi/2)]),colors[i],.99,4.18)
  }
  function insect(x,y,i,a,s){
   const col=colors[i],P=(u,v)=>[x+s*(u*cos(a)-v*sin(a)),y+s*(u*sin(a)+v*cos(a))]
   const path=(pts,color,width,alpha=.99)=>line(pts.map(([u,v])=>P(u,v)),color,alpha,width)
   for(const side of [-1,1]){
    for(let j=0;j<3;j++)path([[.18-.27*j,0],[.32-.48*j,.49*side],[.51-.66*j,.66*side]],col,2.03,.92)
    path([[.46,.05*side],[.7,.29*side],[.88,.28*side]],col,2.45)
    dot(...P(.88,.28*side),3.6,col)
   }
   const h=i===1?.244:.301
   path(seq(42,t=>[-.34+.56*cos(tau*t),h*sin(tau*t)]),col,3.45)
   for(let j=1;j<=4;j++){
    const u=-.87+.18*j,v=h*Math.sqrt(1-((u+.34)/.56)**2)
    path([[u,-v],[u-.046,0],[u,v]],col,4.9)
   }
   for(const side of [-1,1]){
    const wing=t=>[-.246+.384*cos(tau*t)-.071*sin(tau*t),side*(.545-.292*cos(tau*t)+.204*sin(tau*t))]
    path(seq(46,wing),2,2.95)
    path([[.1,.18*side],wing(.46)],2,1.79,.74)
   }
   dot(...P(.11,0),s*85,0)
   dot(...P(.11,0),s*62,col)
   dot(...P(.46,0),s*52,0)
   ring(...P(.46,0),s*.194,s*.194,col,.99,2.7)
   for(const side of [-1,1])dot(...P(.49,.084*side),2.98,4)
  }
  insect(-.697*W,-.156,0,.188,.316)
  insect(0,-.757,1,pi/2,.189)
  insect(.697*W,-.156,2,pi-.188,.316)
  badge(-.697*W,-.642,0,.08)
  badge(.34,-.757,1,.086)
  badge(.697*W,-.642,2,.098)
  // Both bars use the same count scale, including the narrow 41-count stripe.
  const counts=[[1121,41,5009],[1123,0,5347]],max=counts[1].reduce((s,n)=>s+n,0)
  const X=n=>W*.927*(2*n/max-1)
  for(const [j,group]of counts.entries()){
   let n=0
   const y=.589+j*.214
   for(const [i,v]of group.entries()){
    if(!v)continue
    const x=X(n),end=X(n+v)
    svg.push(`<rect x="${fixed(x*250)}" y="${fixed((y-.065)*250)}" width="${fixed((end-x)*250)}" height="32.5" fill="#${pal[colors[i]]}" opacity=".92"/>`)
    n+=v
   }
  }
  const ends=counts.map(row=>X(row.reduce((a,b)=>a+b,0)))
  line([[ends[0],.661],[ends[0],.696],[ends[1],.696],[ends[1],.731]],4,.95,2.81)
  const seam=X(counts[0][0]+counts[0][1]/2)
  line([[seam,.403],[seam,.515]],6,.99,2.64)
  badge(seam,.35,1,.065)
 }else if(id==='2025-10-18-blog-post-5'){
  // Ten writes on a 5 by 5 plan. Each filled crown contains five tree markers.
  const writes=[[2,5,5],[7,10,10],[1,15,15],[3,20,20],[1,25,20],[6,30,25],[0,35,30],[3,40,30],[8,45,35],[4,50,40]],W=wide?1.348:1.702
  const L=-.509*W,r=.458*W,s=2*r/5
  const cell=k=>[L+s*(k%5-2),s*(Math.floor(k/5)-2)]
  for(let j=0;j<6;j++){
   const u=-r+j*s
   line([[L+u,-r],[L+u,r]],4,.54,2.17)
   line([[L-r,u],[L+r,u]],4,.54,2.17)
  }
  for(let k=0;k<25;k++){
   const [x,y]=cell(k),occupied=writes.filter(([target])=>target===k).length
   const local=(points,c,w,alpha)=>line(points.map(([u,v])=>[x+s*u,y+s*v]),c,alpha,w)
   if(!occupied){
    local([[-.314,-.346],[.315,-.346],[.315,-.092],[-.045,-.092],[-.045,.31],[-.314,.31],[-.314,-.346]],4,2.15,.35)
    local([[.098,.052],[.315,.052],[.315,.31],[.098,.31],[.098,.052]],4,1.8,.32)
    continue
   }
   dot(x,y,79*s,2,.19)
   const shape=seq(70,t=>{
    const a=t*tau-pi/2,q=.316+.043*cos(5*a+pi/2)
    return [q*cos(a),q*sin(a)]
   })
   local(shape,2,2.7,.98)
   for(let i=0;i<5;i++){
    const a=tau*i/5-pi/2,u=x+s*.197*cos(a),v=y+s*.197*sin(a)
    line([[x,y],[u,v]],2,.7,1.88)
    dot(u,v,15*s,4)
   }
   if(occupied>1){
    const arc=a=>[x+s*.432*cos(a),y+s*.432*sin(a)]
    line(seq(40,t=>arc(-1.27+5.42*t)),3,.99,3.63)
    local([[-.403,-.317],[-.227,-.367],[-.245,-.189]],3,3.43,.99)
   }
  }
  // Outline of a tree above the graph. Only the small white marks on the plan are counted.
  const tree=(u,v)=>[W*(.312+.134*u),-.398+.259*v]
  const branch=points=>line(points.map(([a,b])=>tree(a,b)),2,.99,3.62)
  const crown=seq(100,t=>{
   const h=t*tau-pi/2,q=.77+.051*cos(7*h)+.049*sin(9*h)
   return tree(q*cos(h),-.262+q*.852*sin(h))
  })
  line(crown,2,.26,12.4)
  line(crown,2,.98,3.61)
  branch([[0,.84],[0,-.491]])
  branch([[0,-.122],[-.353,-.412]])
  branch([[0,.165],[.458,-.19]])
  branch([[0,.262],[-.376,.054]])
  branch([[-.502,.84],[.502,.84]])
  // Dashed counter and solid stored total coincide until the first overwrite.
  const X=i=>W*(.115+.084*i),Y=n=>.709-.02836*n
  for(let j=0;j<=10;j++){
   const y=Y(j*5)
   line([[X(0),y],[X(10),y]],4,j?.19:.78,j?1.53:2.95)
   line([[X(j),Y(0)],[X(j),Y(0)+.042]],4,.89,2.31)
  }
  line([[X(0),Y(0)],[X(0),Y(50)]],4,.78,2.95)
  const count=[[0,0,0],...writes]
  for(let j=1;j<=10;j++){
   const a=count[j-1],b=count[j],x=X(j)
   if(a[2]===b[2]){
    line([[x,Y(b[1])],[x,Y(b[2])]],3,.85,2.8)
    line([[X(j-1),Y(a[2])],[x,Y(b[2])]],3,.32,19)
    ring(x,Y(b[2]),.065,.065,3,.99,3.18)
   }
   for(const t of [.03,.53]){
    const p=u=>[X(j-1+u),Y(a[1]+u*(b[1]-a[1]))]
    line([p(t),p(t+.29)],3,.97,3.2)
   }
  }
  const chart=count.map(([,c,v],k)=>[X(k),Y(v)])
  line(chart,2,.98,4.75)
  for(const [x,y]of chart)dot(x,y,7.71,2)
  dot(X(10),Y(50),10,3)
  ring(X(10),Y(50),.067,.067,3,.99,2.37)
  ring(X(10),Y(40),.067,.067,2,.99,2.37)
 }else if(id==='2025-10-11-blog-post-4'){
  // Two stations after the transfer and before the six requests. The bike is the episode emblem.
  const W=wide?1.348:1.698,[a,b,m,bays,rides,demand]=[5,4,3,8,4,6]
  const f=wide?.926:1
  const P=(x,y)=>[f*x,-.211+f*y]
  const path=(pts,c,w,o=.99)=>line(pts.map(([u,v])=>P(u,v)),c,o,w)
  for(const s of [-1,1]){
   const x=s*.726
   for(let j=0;j<16;j++){
    const a=j*tau/16
    path([[x,.052],[x+.417*cos(a),.052+.417*sin(a)]],2,1.51,.54)
   }
   for(const [r,w,c]of [[.446,6,4],[.414,2.8,2],[.044,3.4,4]])ring(...P(x,.052),r*f,r*f,c,.98,w)
  }
  const rear=[-.726,.052],front=[.726,.052],crank=[-.104,.096],seat=[-.313,-.465],head=[.412,-.499]
  path([rear,seat,crank,rear],5,7.3)
  path([seat,head,[.479,-.309],crank],5,8)
  path([front,[.479,-.309],head,[.372,-.606],[.587,-.653]],5,7)
  path([[.587,-.653],[.688,-.64],[.658,-.559]],4,6.2)
  path([seat,[-.353,-.576]],5,7)
  path([[-.51,-.597],[-.282,-.587],[-.239,-.56]],4,10)
  path([[-.726,.017],[-.104,.011]],4,2.25)
  path([[-.726,.085],[-.104,.182]],4,2.25)
  ring(...P(...crank),.087*f,.087*f,4,.98,3.8)
  path([[-.18,.205],crank,[-.028,-.013]],4,4)
  for(const [x,y]of [[-.18,.205],[-.028,-.013]])path([[x-.055,y],[x+.055,y]],4,3.71)
  for(const [x,y]of [rear,front,crank])dot(...P(x,y),6.7,4)
  // Four filled rider marks, then two unserved outlines.
  for(let j=0;j<demand;j++){
   const x=(j-2.5)*.226,col=j<rides?5:6
   ring(x,.384,.039,.039,col,.99,3.07)
   line([[x-.067,.535],[x-.052,.47],[x,.451],[x+.052,.47],[x+.067,.535]],col,.98,3.67)
   if(j<rides){
    dot(x,.384,6.21,col)
    line([[x,.474],[x,.522]],col,.94,8.6)
   }
  }
  // Solid gold tokens moved left. The three matching empty bays are outlined on the right.
  const spacing=.098*W
  for(let side=0;side<2;side++)for(let i=0;i<bays;i++){
   const x=W*(side?.26:-.946)+i*spacing,y=.706
   const moved=side?i>=b&&i<b+m:i>=a-m&&i<a
   const col=moved?4:side?3:5
   line([[x-.39*spacing,y-.039],[x-.39*spacing,y+.093],[x+.39*spacing,y+.093],[x+.39*spacing,y-.039]],col,.97,3.14)
   if(i<(side?b:a)){
    dot(x,y-.022,10.07,col)
    ring(x,y-.022,.052,.052,col,.99,1.8)
   }
  }
  line([[.221,.699],[-.221,.699]],4,.98,4.34)
  line([[-.132,.641],[-.221,.699],[-.132,.757]],4,.98,4.34)
 }else if(id==='2025-10-07-blog-post-3'){
  // Equilateral composition triangle. Show the moving reference and the displacement at check zero.
  const W=wide?1.342:1.694,x=-.512*W,y=.201,R=.49*W
  const V=[0,1,2].map(i=>[x-R*sin(i*tau/3),y-R*cos(i*tau/3)])
  const mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t)
  for(let i=0;i<3;i++){
   const a=V[i],b=V[(i+1)%3],c=V[(i+2)%3]
   line([a,b],4,.98,3.48)
   for(let j=1;j<6;j++)line([mix(a,b,j/6),mix(a,c,j/6)],2+i,.28,1.86)
   dot(...a,8.4,2+i)
  }
  const gaps=[24,0,12,0,6,0,3,0,1.5],limit=5,hits=[1,5]
  const orbit=t=>[x-R*.25*sin(t),y-R*.25*cos(t)]
  line(seq(144,t=>orbit(tau*t)),3,.25,13)
  line(seq(144,t=>orbit(tau*t)),3,.99,3.97)
  for(let j=0;j<4;j++)dot(...orbit(j*pi/2),8.2,3)
  const changed=[x,y-R*(.25+gaps[0]/80)]
  line([[x,y],orbit(0)],4,.83,2.6)
  line([orbit(0),changed],2,.99,5.6)
  line([[x-.044,changed[1]+.126],[x,changed[1]+.065],[x+.044,changed[1]+.126]],2,.99,3.62)
  dot(x,y,6.5,4)
  dot(...changed,16,0)
  ring(...changed,.062,.062,2,.99,3.12)
  dot(...changed,8,2)
  // Absolute gaps at sampled checks. Empty rings mark first and sustained entry.
  const X=j=>W*(.123+.103*j),Y=g=>.568-.054*g
  for(let j=0;j<18;j++){
   const v=Y(limit*(j+.5)/18)
   line([[X(0)-.037,v],[X(8)+.037,v]],3,.19,4.05)
  }
  line([[X(0)-.048,Y(0)],[X(8)+.048,Y(0)]],4,.88,2.8)
  for(let j=0;j<24;j++){
   const k=j/3
   line([[X(k),Y(limit)],[X(k+.215),Y(limit)]],4,.98,3.1)
  }
  for(const [k,gap]of gaps.entries()){
   const x=X(k),y=Y(gap),col=gap<limit?3:2
   if(gap>0)line([[x,Y(0)],[x,y]],col,.96,4.54)
   dot(x,y,12.8,0)
   dot(x,y,8.18,col)
   if(hits.includes(k))ring(x,y,.061,.061,4,.99,3.1)
   if(k===hits[1])ring(x,y,.081,.081,4,.82,2.17)
  }
  const start=X(hits[1]),end=X(8)
  line([[start,.717],[start,.776],[end,.776],[end,.717]],4,.99,3.07)
 }else if(id==='2025-10-04-blog-post-1'){
  // Two roads, one origin and destination. The schematic cars do not encode the cohort size.
  const W=wide?1.342:1.692,shares=[0.9277287187342221,0.6392336026645983]
  const road=(t,i)=>[W*(-.97+.876*t),-.205+(i?1:-1)*.478*sin(pi*t)]
  for(let i=0;i<2;i++){
   const c=i?3:2,pts=seq(88,t=>road(t,i)),[x,y]=road(.5,i)
   line(pts,c,.2,31)
   line(pts,c,.58,3.1)
   for(let j=1;j<16;j++)line([road(j/17,i),road((j+.43)/17,i)],4,.82,2.89)
   for(const t of [.27,.73]){
    const a=road(t,i),u=road(t-.048,i),b=(i?1:-1)*.478*pi*cos(pi*t),v=.876*W,L=Math.hypot(b,v)
    line([[u[0]+.035*b/L,u[1]-.035*v/L],a,[u[0]-.035*b/L,u[1]+.035*v/L]],4,.98,3.13)
   }
   const car=(path,col,width)=>line(path.map(([u,v])=>[x+u,y+v]),col,.99,width)
   car([[-.091,0],[.091,0]],0,43)
   car([[-.157,-.073],[-.097,-.089],[.105,-.089],[.161,-.06],[.161,.06],[.105,.089],[-.097,.089],[-.157,.073],[-.157,-.073]],c,3.8)
   car([[-.034,0],[.034,0]],c,16.3)
   for(const sign of [-1,1]){
    for(const side of [-1,1])car([[.074*side,.104*sign],[.119*side,.104*sign]],c,5.27)
    car([[-.139,sign*.036],[-.139,sign*.06]],c,4.11)
    car([[sign*.073,-.068],[sign*.046,-.053],[sign*.046,.053],[sign*.073,.068]],c,3.57)
    car([[.142,sign*.029],[.142,sign*.054]],4,4.27)
   }
  }
  for(const j of [0,1]){
   const [x,y]=road(j,0)
   dot(x,y,24.9,0)
   ring(x,y,.075,.075,4,.99,3.14)
   dot(x,y,8.18,4)
  }
  // The two bars use the same width. The markers correspond to the two highlighted plans.
  for(const [i,x]of shares.entries()){
   const x0=-.97*W,x1=-.094*W,cut=x0+(x1-x0)*x,y=.554+.202*i
   for(const [l,r,c]of [[x0,cut,2],[cut,x1,3]]){
    const h=.049
    svg.push(`<rect x="${fixed(l*250)}" y="${fixed((y-h)*250)}" width="${fixed((r-l)*250)}" height="${fixed(500*h)}" fill="#${pal[c]}" opacity=".93"/>`)
   }
   line([[cut,y-.074],[cut,y+.074]],4,.99,2.59)
   dot(cut,y,9.28,0)
   dot(cut,y,5.86,i?3:2)
  }
  // Vehicle-hours versus kg of CO2. The highlighted branch starts at the minimum total time.
  const cost=x=>(1000/60)*(9*x*(1+.15*x**4)+10*(1-x)*(1+.15*(1-x)**4))
  const X=h=>W*(.095+.87*(h-156)/38),Y=m=>.751-.00288*(m-960)
  const point=x=>[X(cost(x)),Y(1440-440*x)]
  for(let k=0;k<6;k++)line([[X(156),Y(960+100*k)],[X(194),Y(960+100*k)]],4,.19,1.68)
  line([[X(156),Y(1480)],[X(156),Y(960)],[X(194),Y(960)]],4,.84,2.76)
  for(let h=160;h<=190;h+=5)line([[X(h),Y(960)],[X(h),Y(960)+.034]],4,.92,2.32)
  const frontier=seq(120,t=>point(shares[1]+(1-shares[1])*t))
  line(seq(120,t=>point(shares[1]*t)),3,.71,3.97)
  line(frontier,4,.22,16)
  line(frontier,4,.99,4.69)
  const [p,q]=shares.map(point)
  for(let j=0;j<6;j++){
   const t=j/6,a=t+.088
   const map=t=>[q[0]+t*(p[0]-q[0]),q[1]+t*(p[1]-q[1])]
   line([[map(t)[0],p[1]],[map(a)[0],p[1]]],4,.87,2.36)
   line([[q[0],map(t)[1]],[q[0],map(a)[1]]],4,.87,2.36)
  }
  for(const [i,x]of shares.entries()){
   const [u,v]=point(x)
   dot(u,v,20,0)
   ring(u,v,.068,.068,4,.99,3.67)
   dot(u,v,9.43,i?3:2)
  }
 }else if(id==='2025-07-25-blog-post-3'){
  // An electric car and a charging post above two one-hour interval charts.
  const W=wide?1.35:1.71,plans=[[[0,0,0],[600,400,0],[200,800,0],[0,0,0]],[[500,0,0],[100,400,0],[0,500,300],[500,0,0]]]
  const path=(p,c=5,w=4.1)=>line(p.map(([x,y])=>[W*x,y]),c,.99,w)
  const xSun=-.86*W,ySun=-.581
  dot(xSun,ySun,22,4)
  for(let i=0;i<12;i++){
   const t=i*tau/12,s=i%2?.156:.198
   line([[xSun+.118*cos(t),ySun+.118*sin(t)],[xSun+s*cos(t),ySun+s*sin(t)]],4,.99,3.17)
  }
  path([[-.685,-.332],[-.685,-.452],[-.616,-.55],[-.447,-.596],[-.303,-.785],[-.05,-.785],[.118,-.584],[.327,-.531],[.381,-.436],[.381,-.332],[-.685,-.332]],5,5.21)
  path([[-.426,-.595],[.117,-.584]],2,3.3)
  path([[-.178,-.769],[-.186,-.373]],2,3.4)
  path([[-.133,-.521],[-.061,-.521]],4,3.1)
  path([[-.648,-.436],[-.57,-.436]],6,5.1)
  path([[.308,-.46],[.351,-.444]],4,5.1)
  for(const p of [-.465,.184]){
   const x=W*p,y=-.331
   dot(x,y,30.5,0)
   ring(x,y,.112,.112,2,.98,3.84)
   ring(x,y,.052,.052,4,.99,2.73)
   dot(x,y,5.47,2)
  }
  path([[.566,-.212],[.566,-.795],[.793,-.795],[.793,-.212]],2,4.05)
  path([[.514,-.205],[.847,-.205]],2,4.56)
  path([[.696,-.722],[.625,-.547],[.681,-.547],[.657,-.383],[.747,-.588],[.688,-.588],[.696,-.722]],4,3.75)
  path(seq(50,t=>[.566-.188*t,-.62+.213*t+.253*sin(pi*t)]),5,3.54)
  // Grid purchases below, solar used above. The hollow extension is unused solar.
  const Y=v=>.783-.000855*v
  for(const [k,slots]of plans.entries()){
   const X=j=>W*((k?.093:-.961)+.217*j)
   const peak=Math.max(...slots.map(row=>row[0]))
   for(const [j,[g,s,spill]]of slots.entries()){
    const a=X(j+.036),b=X(j+.964)
    for(const [bottom,top,c]of [[0,g,6],[g,g+s,4]])if(top>bottom){
     const y=Y(top),z=Y(bottom)
     svg.push(`<rect x="${fixed(a*250)}" y="${fixed(y*250)}" width="${fixed((b-a)*250)}" height="${fixed((z-y)*250)}" fill="#${pal[c]}" opacity=".9"/>`)
    }
    if(spill){
     const y=Y(g+s),z=Y(g+s+spill)
     line([[a,y],[a,z],[b,z],[b,y]],4,.82,2.85)
     for(let m=0;m<3;m++)line([[a+(m+.08)*(b-a)/4,y-.055],[a+(m+.87)*(b-a)/4,z+.055]],4,.78,2.23)
    }
    if(g+s)line([[a,Y(g+s)],[b,Y(g+s)]],5,.99,3.4)
    line([[X(j),Y(0)],[X(j),Y(0)+.058]],2,.89,2.72)
   }
   line([[X(4),Y(0)],[X(4),Y(0)+.058]],2,.89,2.72)
   line([[X(0),Y(0)],[X(4),Y(0)]],2,.98,3.95)
   for(let j=0;j<18;j++){
    const pts=[[X(4*j/18),Y(peak)],[X(4*(j+.575)/18),Y(peak)]]
    line(pts,0,.96,6.31)
    line(pts,2,.99,2.46)
   }
   const x=k?X(0):X(4)
   dot(x,Y(peak),14.3,0)
   ring(x,Y(peak),.048,.048,2,.99,3.72)
   dot(x,Y(peak),6.5,6)
  }
 }else if(id==='2025-07-24-blog-post-2'){
  // Original six-tier rack. Individual leaf symbols are decorative.
  const W=wide?1.334:1.668
  const x0=-.954*W,x1=-.223*W,dx=.114*W
  const tier=j=>.776-j*.265
  for(const x of [x0,x1]){
   line([[x,-.778],[x,.838]],4,.88,3.67)
   line([[x+dx,-.878],[x+dx,.765]],4,.43,2.82)
  }
  for(let i=0;i<6;i++){
   const y=tier(i)
   line([[x0,y],[x0+dx,y-.084],[x1+dx,y-.084],[x1,y],[x0,y]],2,.92,3.19)
   line([[x0,y+.03],[x1,y+.03],[x1+dx,y-.055]],4,.84,2.94)
   line([[x0+.07,y-.196],[x1-.07,y-.196]],3,.24,16)
   line([[x0+.07,y-.196],[x1-.07,y-.196]],3,.99,3.87)
   const count=5,span=(x1-x0)/count
   for(let j=0;j<count;j++){
    const center=x0+(j+.5)*span
    const leaf=(u,v)=>[center+u*span,y-.015-v]
    for(const k of [-1,1,0]){
     const side=k*.37,height=k?.089:.141
     const curve=seq(32,t=>leaf(side*(1-cos(tau*t))/2+(k?.108:.142)*sin(tau*t),height*(1-cos(tau*t))/2))
     line(curve,0,.93,7.7)
     line(curve,2,.97,2.62)
    }
   }
  }
  // Sampled ranks from the recorded column. Show an enlarged view and a separate raw ruler.
  const data=[
   [0,0.000010623997297350893],
   [20,0.000010627393751684232],
   [21,0.000010627631937926367],
   [22,0.000010747880941258528],
   [40,0.000010792531708545707],
   [60,0.000010828423072179736],
   [65,0.000010829636531217808],
   [66,0.000010952171166114332],
   [80,0.000010996684846750425],
   [100,0.000011007465694514489],
   [120,0.000011087995246836227],
   [140,0.000011180263304995388],
   [142,0.000011180764459834464],
   [143,0.00001129621842787709],
   [160,0.000011378882156635558],
   [175,0.000011381432446239891],
   [176,0.000011483510482294397],
   [180,0.000011484539839634152],
   [200,0.00001155673329906423],
   [208,0.000011558805419428041],
   [209,0.000011871787807858752],
   [219,0.000011874448569839984],
   [220,0.00001199473258774594],
   [240,0.000011998567261300036],
   [241,0.000011998836178940026],
   [242,0.000012134600016085568],
   [260,0.000012185011739512956],
   [263,0.000012185831028481946],
   [264,0.000012515791639627528],
   [274,0.000012518596738834043],
   [275,0.000021822264718882915],
   [280,0.00002182470990014806],
   [296,0.000021829730467091996],
   [297,0.00002207672841988238],
   [300,0.000022078212569692125],
   [320,0.000022237549454484163],
   [340,0.00002224465882087982],
   [341,0.00002249635158445106],
   [360,0.000022590316218490116],
   [380,0.000022611449632132675],
   [384,0.00002261347674671711],
   [385,0.00002277023821317712],
   [395,0.000022775341588096033],
   [396,0.000022869342593083467],
   [400,0.00002287139255208249],
   [417,0.00002296589456614646],
   [418,0.000023203043257261046],
   [420,0.000023204083146261066],
   [428,0.000023208243634520743],
   [429,0.000023370082175652667],
   [440,0.00002337427223969133],
   [450,0.000023378077457141397],
   [451,0.00002358775126092903],
   [460,0.000023592509094169314],
   [480,0.00002374081486023553],
   [483,0.000023742411131798135],
   [484,0.000024385293875601755],
   [494,0.000024390759224536184],
   [495,0.00002463782909915382],
   [500,0.000024640589763956633],
   [516,0.000024646258097282215],
   [517,0.000024925124357364947],
   [520,0.000024926799995977213],
   [538,0.000025030355626071024],
   [539,0.000025708112557072754],
   [540,0.000025708688623412804],
   [549,0.000025713874382469928],
   [550,0.000033594802264596075],
   [560,0.00003360027106446772],
   [571,0.0000336062955874969],
   [572,0.00003398654243587156],
   [580,0.0000339926359441523],
   [582,0.00003399415966264907],
   [583,0.000034122382392305574],
   [593,0.00003413003006418515],
   [594,0.000034233355086880786],
   [600,0.00003423739342028367],
   [615,0.00003424506686898605],
   [616,0.00003463254125501019],
   [620,0.00003463564564199972],
   [626,0.00003464030326613911],
   [627,0.000034770963187872485],
   [640,0.00003480250606717494],
   [659,0.000034812852360077665],
   [660,0.00003505418251239109],
   [670,0.00003506203902377942],
   [671,0.00003520675109724692],
   [680,0.00003521385257329693],
   [681,0.00003521464180303768],
   [682,0.000035347468074981775],
   [692,0.000035355390318936],
   [693,0.00003572047448815188],
   [700,0.00003572607820213],
   [703,0.000035728480332091146],
   [704,0.00003597762650725477],
   [720,0.000035985902366250835],
   [725,0.000035989935032704526],
   [726,0.0000363127223359039],
   [740,0.00003639959903395499],
   [747,0.00003640530967076609],
   [748,0.000036542627028403405],
   [758,0.00003655081713711029],
   [759,0.00003754051820322902],
   [760,0.00003754135940963329],
   [769,0.0000375489319640886],
   [770,0.00003792928953422366],
   [780,0.00003793546393263514],
   [791,0.00003794226575502658],
   [792,0.00003837157302383815],
   [800,0.00003837845273213466],
   [802,0.000038380173044687095],
   [803,0.00003852493939871132],
   [813,0.00003853357379276724],
   [814,0.000039576962752335694],
   [820,0.000039582284382395184],
   [824,0.00003958583293090765],
   [825,0.00004594160993449036],
   [840,0.00004595190658829251],
   [846,0.00004595732729914105],
   [847,0.00004647732298922606],
   [857,0.000046487739709605564],
   [858,0.00004666308703221275],
   [860,0.00004666517832818513],
   [868,0.00004667354538691986],
   [869,0.00004681484456325577],
   [880,0.00004682323808088252],
   [890,0.00004683086067553647],
   [891,0.000047360740177791706],
   [900,0.00004737029320815099],
   [901,0.00004737135489386546],
   [902,0.00004755003512871451],
   [920,0.00004759743703148228],
   [934,0.00004760731946677287],
   [935,0.00004793734360668868],
   [940,0.00004794271497835875],
   [945,0.000047948087553886385],
   [946,0.00004814598440649151],
   [956,0.00004815677511526521],
   [957,0.00004833841788031696],
   [960,0.00004834166752185512],
   [967,0.00004834925171820308],
   [968,0.000048848512120549584],
   [978,0.00004885946028320156],
   [979,0.000049200173001374046],
   [980,0.00004920127547684856],
   [1000,0.00004921700517292926],
   [1001,0.000049658423707219014],
   [1020,0.00004978280735372942],
   [1022,0.00004978503886600491],
   [1023,0.00004997282328670552],
   [1033,0.0000499840234353645],
   [1034,0.00005133746079074055],
   [1040,0.000051344363770542994],
   [1044,0.00005134896678849723],
   [1045,0.000051869113892955425],
   [1060,0.00005188073904735341],
   [1066,0.00005188685915217309],
   [1067,0.00005247394601550516],
   [1077,0.00005248570672777723],
   [1078,0.000052683677810203516],
   [1080,0.00005268603893052842],
   [1088,0.00005269548552857058],
   [1089,0.000054122342225416335],
   [1099,0.00005413447238414721]
  ],size=1100,cut=1034
  const X=v=>W*(.094+.86*v/.06),Y=i=>.302-1.055*i/(size-1)
  line([[X(0),Y(size-1)-.056],[X(0),Y(0)],[X(.06),Y(0)]],4,.86,2.93)
  for(let j=1;j<=6;j++){
   const x=X(j/100)
   line([[x,Y(0)],[x,Y(0)+.04]],4,.9,2.34)
  }
  for(let j=0;j<16;j++){
   const x=X(.05),a=Y(0)-1.107*j/16
   line([[x,a],[x,a-.039]],3,.95,2.83)
  }
  const pts=data.map(([i,v])=>[X(1000*v),Y(i)])
  const idx=data.findIndex(row=>row[0]===cut)
  line(pts,2,.21,15)
  line(pts.slice(0,idx),2,.99,4.53)
  line(pts.slice(idx-1,idx+1),4,.7,2.4)
  line(pts.slice(idx),3,.99,4.53)
  for(const j of [0,idx-1,idx,pts.length-1])dot(...pts[j],5.91,j<idx?2:3)
  // A magnifier links the lower ruler to the expanded horizontal scale.
  const base=.714
  line([[X(0),base],[X(.06),base]],4,.94,3.18)
  for(let j=0;j<=6;j++){
   const x=X(j/100)
   line([[x,base-.041],[x,base+.041]],4,.99,2.63)
  }
  const glass=X(0)+.004
  ring(glass,base,.122,.122,3,.99,3.84)
  line([[glass+.086,base+.086],[glass+.208,base+.19]],3,.99,5.81)
  line([[glass,base-.123],[X(0),Y(0)+.058]],3,.58,1.92)
  line([[glass+.084,base-.094],[X(.06),Y(0)+.063]],3,.58,1.92)
  line([[X(.05),base-.085],[X(.05),base+.081]],3,.99,4.41)
  for(const [,v]of [data[0],data.at(-1)])dot(X(v),base,6.01,2)
 }else if(id==='2025-07-23-blog-post-1'){
  // The sixth reservation. Six bikes parked at the destination, one still riding.
  const cap=[6,7],stock=[0,6],W=wide?1.361:1.715,K=wide?.94:1.08
  const rack=i=>(i?1:-1)*W*.887,bay=k=>.701-k*.232
  const target=[rack(1),bay(cap[1]-1)]
  for(const i of [0,1]){
   const x=rack(i),y=bay(cap[i]-1)
   line([[x,y],[x,.842]],3,.76,3.24)
   line([[x-.113,.842],[x+.113,.842]],3,.83,4.38)
   for(let k=0;k<cap[i];k++){
    const z=bay(k),special=i&&k===cap[i]-1
    dot(x,z,23.45,0)
    ring(x,z,.084,.084,special?4:2,special?1:.87,3.28)
    if(k<stock[i])dot(x,z,12.76,2)
   }
  }
  ring(...target,.121,.121,4,.98,3.15)
  for(let j=0;j<3;j++){
   const theta=-pi/2+(j-1)*.703,[x,y]=target
   line([[x+.152*cos(theta),y+.152*sin(theta)],[x+.199*cos(theta),y+.199*sin(theta)]],4,.99,3.31)
  }
  // A schematic track points to the extra return dock.
  const track=t=>[(-.887+1.774*t)*W,bay(5)-.232*t-1.012*t*(1-t)]
  for(let i=0;i<24;i++)line(seq(6,t=>track(.067+.845*(i+t*.605)/24)),4,.92,3.76)
  const [x,y]=track(.927)
  line([[x-.071,y-.074],[x,y],[x-.097,y+.025]],4,.99,4.62)
  // The frame, rider, crank and wheels share a uniform scale in both layouts.
  const p=([x,y])=>[x*K,y*K]
  const path=(v,c,w,o=1)=>line(v.map(p),c,o,w*K)
  const tire=.361,axle=.385
  for(const side of [-1,1]){
   const u=.579*side
   path([[u-.306,.75],[u+.306,.75]],2,5.04,.33)
   for(let k=0;k<12;k++){
    const a=tau*k/12+side*.151
    path([[u,axle],[u+.321*cos(a),axle+.321*sin(a)]],3,1.94,.57)
   }
   ring(u*K,axle*K,tire*K,tire*K,2,.98,5.42)
   ring(u*K,axle*K,.327*K,.327*K,2,.57,1.99)
   dot(u*K,axle*K,9.43*K,0)
   dot(u*K,axle*K,6.18*K,4)
  }
  const hip=[-.209,-.086],spindle=[-.031,.359],bar=[.405,-.083]
  const pedal=[.071,.282],back=spindle.map((v,i)=>2*v-pedal[i])
  const front=[.579,axle],rear=[-.579,axle],seat=[-.204,-.041]
  path([hip,[-.216,.149],back,[-.056,.446]],3,11.2,.8)
  path([rear,seat,spindle,rear],4,6.28)
  path([seat,[.453,.028],spindle],4,7.51)
  path([front,[.441,.028],[.404,-.085],[.511,-.124],[.549,-.083]],4,5.93)
  path([seat,[-.232,-.092]],3,5.41)
  path([[-.332,-.099],[-.122,-.099]],3,9.44)
  ring(...p(spindle),.086*K,.086*K,4,.99,4.87)
  path([back,pedal],4,4.98)
  dot(...p(spindle),5.14*K,4)
  // Helmet and bent elbow.
  const shoulder=[.074,-.397]
  const limb=(points,c,w)=>{
   path(points,0,w+7.5,.96)
   path(points,c,w)
  }
  limb([hip,[-.102,-.271],shoulder,[.144,-.434]],2,25.5)
  limb([hip,[.088,.047],[.034,.274],[.128,.293]],3,14.67)
  limb([shoulder,[.201,-.179],bar],2,12.22)
  dot(...p(bar),8.97*K,4)
  dot(...p([.226,-.522]),29.45*K,2)
  path(seq(21,t=>[.221+.136*cos(pi*(1+t)), -.535+.132*sin(pi*(1+t))]),4,7.68)
  path([[.094,-.552],[.363,-.506],[.411,-.498]],4,6.31)
  for(const [i,u]of [-.25,-.134,-.018].entries())path([[-.988+.089*i,u],[-.558-.068*i,u]],3,3.27,.72)
 }else if(id==='2025-02-23-blog-post-1'){
  // The second departure of four. The fourth arrival boards after one interval.
  const aboard=[4,5,6],waiting=[7,8,9,10],steps=[[6,3],[10,6],[12,9],[12,12]]
  const W=wide?1.373:1.728
  const path=(points,c,w,o=1)=>line(points.map(([x,y])=>[W*x,y]),c,o,w)
  const pier=(j,n)=>W*(-.524+(j-(n-1)/2)*.174)
  const boat=(j,n)=>W*(-.508+(j-(n-1)/2)*.167)
  // Pier and four waiting visitors.
  path([[-.967,-.394],[-.11,-.394]],2,5.61)
  path([[-.967,-.352],[-.11,-.352]],2,2.75,.66)
  for(const x of [-.904,-.177]){
   path([[x,-.391],[x,-.254]],2,4.69)
   path([[x-.035,-.394],[x-.035,-.477],[x+.035,-.477],[x+.035,-.394]],2,3.45)
  }
  for(const [j]of waiting.entries()){
   const x=pier(j,waiting.length)
   dot(x,-.584,17.44,2)
   ring(x,-.584,.091,.091,2,.78,2.28)
  }
  for(let j=0;j<3;j++){
   const x=-.613+.061*j
   path([[x,-.867],[x+.037,-.814],[x,-.761]],4,3.16,.45+.25*j)
  }
  // A pennant, cabin with passenger tokens and the rising bow.
  path([[-.735,.014],[-.735,-.236],[-.566,-.183],[-.735,-.124]],4,4.34)
  path([[-.87,.017],[-.204,.017]],5,6.07)
  const edge=-.135,bow=.381-.064*(edge+.415)/.37
  path([[-.816,.018],[-.873,.381],[-.415,.381],[edge,bow],[-.211,.017]],5,4.02)
  for(const [j,id]of aboard.entries()){
   const x=boat(j,aboard.length),y=.197,c=id===4?4:2
   ring(x,y,.098,.098,c,.98,3.77)
   dot(x,y,14.84,c)
   if(id===4)ring(x,y,.121,.121,4,.72,2.42)
  }
  path([[-.958,.381],[-.415,.381],[-.045,.317],[-.162,.525],[-.254,.611],[-.81,.611],[-.958,.381]],6,6.18)
  path([[-.844,.489],[-.398,.489],[-.164,.447]],6,3.13,.96)
  path([[-.73,.548],[-.374,.548]],6,2.23,.73)
  for(let k=0;k<4;k++)path(seq(96,t=>[-.98+.94*t,.663+.058*k+.017*sin(tau*(3.2*t+.23*k))]),2,3.04-.34*k,.99-.18*k)
  // Arrival and boarding staircases. Each filled cell represents one passenger interval.
  const X=i=>W*(.085+.282*i),Y=n=>.778-.128*n
  for(let j=0;j<=4;j++)line([[X(0)-.042,Y(3*j)],[X(3)+.063,Y(3*j)]],2,.29,1.78)
  for(let i=0;i<4;i++){
   const x=X(i)
   line([[x,Y(0)+.041],[x,Y(12)]],2,.3,1.87)
   line([[x,Y(0)+.041],[x,Y(0)-.025]],2,.98,3.73)
  }
  for(const [i,[a,b]]of steps.slice(0,3).entries()){
   for(let n=b+1;n<=a;n++){
    const l=X(i)+.02,r=X(i+1)-.02,t=Y(n)+.012,z=Y(n-1)-.012
    const c=n===4?4:3
    svg.push(`<rect x="${fixed(l*250)}" y="${fixed(t*250)}" width="${fixed((r-l)*250)}" height="${fixed((z-t)*250)}" fill="#${pal[c]}" opacity="${c===4?.9:.48}"/>`)
    if(c===4){
     dot((l+r)/2,(t+z)/2,9.4,0)
     dot((l+r)/2,(t+z)/2,5.11,4)
    }
   }
  }
  for(const [i,[a,b]]of steps.entries()){
   const x=X(i),x2=i===3?x+.064:X(i+1)
   const prev=i?steps[i-1]:[0,0]
   for(const [k,h]of [a,b].entries()){
    const c=k?6:2
    const start=i?prev[k]:(k?0:b)
    line([[x,Y(start)],[x,Y(h)],[x2,Y(h)]],c,.99,4.88)
   }
  }
  for(const [i,[a,b]]of steps.entries()){
   const x=X(i)
   for(const [c,y]of a===b?[[4,a]]:[[2,a],[6,b]]){
    dot(x,Y(y),10.31,0)
    dot(x,Y(y),6.77,c)
   }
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
