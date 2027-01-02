import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {videos,featured,byID,series} from '../src/gallery.mjs'
assert.equal(byID.size,videos.length,'Duplicate film ID')
assert.ok(byID.has(featured),'Unknown featured film')
const sources=new Set()
const episodes=new Set()
const asset=(url,ext)=>{
 assert.ok(/^\/(?:math-olympiad|research-blog|gallery)\/media\/[\w./-]+$/.test(url)&&!url.includes('..')&&url.endsWith(ext),String(url))
 if(url.startsWith('/gallery/'))assert.ok(existsSync('public/'+url.slice(9)),url)
}
for(const v of videos){
 // Older research articles keep their dated slugs in both language routes.
 const dated=v.kind==='research'&&v.episode&&/^20[0-9]{2}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-blog-post-[1-9][0-9]*$/.test(v.id)
 if(dated){
  assert.equal(v.source?.en,'/research-blog/writing/'+v.id+'/#research-film')
  assert.equal(v.source?.zh,'/research-blog/zh/writing/'+v.id+'/#research-film')
 }else assert.ok(/^[a-z][a-z0-9-]+$/.test(v.id),v.id)
 assert.ok(['research','collection','clip'].includes(v.kind),v.id)
 for(const field of [v.title,v.summary,v.topic,v.source])for(const lang of ['zh','en'])assert.ok(field?.[lang]?.trim(),v.id)
 for(const lang of ['zh','en'])assert.match(v.source[lang],/^\/(research-blog|math-olympiad)\//)
 if(v.paper)assert.match(v.paper,/^https:\/\//)
 if(v.episode){
  assert.equal(v.kind,'research')
  assert.equal(v.edition,'ivory-kc-v3')
  if(v.player!==undefined)assert.equal(v.player,'recorded',v.id)
  assert.match(v.episode,/^\d\d$/)
  assert.ok(!episodes.has(v.episode),v.id)
  episodes.add(v.episode)
  assert.equal(v.audio,'narrated')
  assert.equal(v.src,undefined)
  const path='/research-blog/films/ivory-kc-v3/'+v.episode+'/'
  for(const [lang,file] of [['zh','zh-Hant'],['en','en']]){
   assert.equal(v.tracks[lang],path+file+'.vtt')
   assert.equal(v.transcript[lang],path+file+'.html')
   assert.ok(v.source[lang].endsWith('/#research-film'))
  }
  if(v.references)assert.equal(v.references,path+'sources.html')
  if(v.alternate)assert.equal(v.alternate.id,v.id)
  assert.ok(Number.isFinite(v.seconds)&&v.seconds>1)
  sources.add(path)
 }
 for(const version of [v,v.alternate].filter(Boolean)){
  if(version===v&&v.episode)continue
  asset(version.src,'.mp4')
  assert.ok(!sources.has(version.src),version.src);sources.add(version.src)
  assert.ok(Number.isFinite(version.seconds)&&version.seconds>1,v.id)
  if(version.srt)asset(version.srt,'.srt')
  if(version.tracks)for(const lang of ['zh','en'])asset(version.tracks[lang],'.vtt')
 }
 let previous=-1
 const chapterSource=v.episode?v.alternate:v
 for(const c of chapterSource?.chapters||[]){
  assert.ok(c.start>previous&&c.start<chapterSource.seconds&&c.title.zh&&c.title.en,v.id)
  if(c.id)assert.ok(byID.get(c.id)?.year===v.year&&byID.get(c.id).start===c.start,c.id)
  previous=c.start
 }
 if(v.kind==='clip'){
  const group=series.find(s=>s.year===v.year)
  const n=group?.chapters.findIndex(c=>c.id===v.id)
  assert.ok(n>=0&&v.question>0,v.id)
  assert.ok(Math.abs((group.chapters[n+1]?.start??group.seconds)-v.start-v.seconds)<.2,v.id)
 }
}
console.log(videos.length+' records · '+sources.size+' media · '+series.length+' contest years')
