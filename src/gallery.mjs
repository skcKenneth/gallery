import catalogue from './data/videos.json' with {type:'json'}
export const {videos,featured}=catalogue
export const byID=new Map(videos.map(v=>[v.id,v]))
export const series=videos.filter(v=>v.kind==='collection')
export const sections={
  research:{zh:'研究動畫',en:'Research',films:videos.filter(v=>v.kind==='research')},
  teaching:{zh:'數學教學',en:'Teaching',films:videos.filter(v=>v.teaching)},
  competitions:{zh:'數學競賽',en:'Competitions',films:series}
}
export const base=lang=>lang==='zh'?'/gallery/zh/':'/gallery/'
export const watch=(lang,v)=>base(lang)+'watch/'+v.id+'/'
export const art=v=>'/gallery/art/'+v.id+'.webp'
export function duration(value){
 const seconds=Math.round(value)
 return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
// The Blog clock displays whole elapsed seconds, including its final timestamp.
export const filmDuration=v=>duration(v.episode?Math.floor(v.seconds):v.seconds)
export function tag(v,lang){
 const zh=lang==='zh',yr=v.year?.replace('-',zh?'／':'/')
 if(v.kind==='collection')return zh?'澳門學界數學比賽 · '+v.chapters.filter(c=>c.id).length+' 題':'Macau · '+v.chapters.filter(c=>c.id).length+' problems'
 if(v.kind==='research')return v.topic[lang]
 return v.topic[lang]+' · '+yr+(zh?' 第 '+v.question+' 題':' Q'+v.question)
}
export const shortTitle=(v,lang)=>v.kind!=='collection'?v.title[lang]:lang==='zh'?v.year.replace('-','／')+' 高中組':v.year.replace('-','/')+' Senior Division'
export function normal(q){
 return q.normalize('NFKC').toLowerCase().replace(/[–—/]/g,'-').replace(/第\s*(\d+)\s*題/g,'q$1').replace(/\b(?:q|problem|question)\s*#?\s*(\d+)\b/g,'q$1').trim()
}
export function keywords(v){
 const terms=[...Object.values(v.title),...Object.values(v.topic),...Object.values(v.summary),...v.keywords||[],v.id]
 if(v.year)terms.push(v.year,v.year.replace('-','-20'),'澳門學界數學比賽 高中組 Macau senior competition olympiad')
 if(v.question)terms.push('q'+v.question)
 return normal(terms.join(' '))
}
