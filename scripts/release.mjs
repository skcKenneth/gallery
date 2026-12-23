import {previewIndex} from './preview-index.mjs'
import {readFileSync,writeFileSync,readdirSync,existsSync,statSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {videos,base,watch,sections,art} from '../src/gallery.mjs'
const host='https://skckenneth.github.io', routes=new Set()
for(const lang of ['zh','en']){
 for(const name of ['',...Object.keys(sections),'search'])routes.add(base(lang)+(name?name+'/':''))
 for(const film of videos)routes.add(watch(lang,film))
}
const local=url=>'dist/'+decodeURIComponent(url.slice('/gallery/'.length))
for(const url of routes){
 const html=readFileSync(local(url)+'index.html','utf8')
 if(!html.includes('rel="canonical" href="'+host+url+'"')||!html.includes('hreflang="zh-Hant"')||!html.includes('hreflang="en"'))throw Error(url)
 for(const [,href] of html.matchAll(/(?:href|src|poster)="(\/gallery\/[^"]*)"/g)){
  const file=new URL(href,host).pathname
  if(!(file.endsWith('/')?routes.has(file):existsSync(local(file))))throw Error(url+' → '+file)
 }
}
for(const film of videos)if(!existsSync(local(art(film))))throw Error(film.id)
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+host+'/gallery/sitemap.xml\n')
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...routes].map(r=>'<url><loc>'+host+r+'</loc></url>').join('\n')+'\n</urlset>\n')
let revision=process.env.GITHUB_SHA
if(!revision)try{revision=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{revision='local'}
previewIndex(revision)
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(d=>d.isFile()&&d.name!=='release.json')
const bytes=files.reduce((a,d)=>a+statSync(d.parentPath+'/'+d.name).size,0)
const result={revision,html:routes.size,films:videos.length,media:videos.reduce((n,v)=>n+(v.alternate?2:1),0),bytes}
writeFileSync('dist/release.json',JSON.stringify(result))
console.log(result)
