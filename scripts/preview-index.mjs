import {watch,videos,tag} from '../src/gallery.mjs'
function catalogue(lang){
 return videos.map(v=>[watch(lang,v),v.title[lang],tag(v,lang)+' · '+v.summary[lang], 'film'])
}
import {mkdirSync,existsSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const site='gallery'
export function previewIndex(revision){
 for(const lang of ['zh','en']){
  const rows=catalogue(lang)
  assert(rows.length>0 && new Set(rows.map(r=>r[0])).size===rows.length,'Missing or duplicate search records')
  for(const [path,title,summary] of rows){
   assert(path.startsWith('/'+site+'/') && !path.includes('..') && title?.trim() && summary?.trim(),path)
   assert(existsSync('dist/'+path.slice(site.length+2)+'index.html'),path)
  }
  const dir='dist/'+(lang==='zh'?'zh/':'')+'search/'
  mkdirSync(dir,{recursive:true})
  writeFileSync(dir+'preview.json',JSON.stringify({schema:1,site,lang,revision,rows}))
 }
}
