import {base, watch, art, duration, filmDuration, tag, sections, videos, byID, series, normal, keywords} from './gallery.mjs'
import {mountFilm} from './research.mjs'

const $=id=>document.getElementById(id)
const zh=document.documentElement.lang.startsWith('zh'),lang=zh?'zh':'en',other=zh?'en':'zh'
const t=(cn,en)=>zh?cn:en
const {section}=document.body.dataset
const direct=section.startsWith('watch/')
const initialTitle=document.title
const initialPath=location.pathname
const movie=$('movie'),player=$('player'),menu=$('menu'),nav=$('nav')
const absolute=path=>new URL(path,location.origin).href
const forms=$('filters'), index=videos.map(v=>({v,text:keywords(v)}))
const cards=[...document.querySelectorAll('.film-grid .card')]
let active=null,edition=false,waiting=null,copyTimer
let research=null
const focusMedia=()=>research?research.focus():movie.focus({preventScroll:true})
function removeResearch(){
 research?.close()
 research=null
 movie.parentElement.hidden=false
}
const entry=()=>history.state?.gallery||{}
function push(data,url,replace=false){
 history[replace?'replaceState':'pushState']({...history.state,gallery:data},'',url)
}
function patch(data){push({...entry(),...data},location.href,true)}
function node(type,text,cls){
 const e=document.createElement(type)
 if(text!=null)e.textContent=text
 if(cls)e.className=cls
 return e
}
function anchor(text,url,cls){
 const a=node('a',text,cls);a.href=url;return a
}
function control(text,fn,cls){
 const b=node('button',text,cls);b.type='button';b.addEventListener('click',fn);return b
}
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.hidden=false
menu.onclick=()=>{
 const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}
})
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()})
movie.addEventListener('keydown',async e=>{
 if(e.key.toLowerCase()!=='f'||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
 e.preventDefault()
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else if(movie.requestFullscreen)await movie.requestFullscreen()
  else movie.webkitEnterFullscreen?.()
 }catch{ /* Native player controls remain available. */ }
})

function languageLink(){
 if(active&&document.body.dataset.mode==='inline'){
  $('switch').href=watch(other,active)+(edition?'?edition=original':'')
  return
 }
 const url=location.pathname.replace(base(lang),base(other))
 $('switch').href=url+location.search+location.hash
}
// Carry the recorded playhead to the other language without unpausing a lesson.
$('switch').addEventListener('click',e=>{
 if(active?.player!=='recorded'||!research||!regular(e))return
 const url=new URL(watch(other,active),location.origin)
 const time=research.currentTime()
 if(time>0){
  url.searchParams.set('t',String(Math.floor(time*1000)/1000))
  if(research.paused())url.searchParams.set('paused','1')
 }
 $('switch').href=url.href
})
function filter(restore=false){
 if(!forms)return
 const params=new URLSearchParams(location.search)
 if(restore){
  for(const input of forms.elements)if(input.name)input.value=params.get(input.name)||''
 }
 const data=new FormData(forms)
 const read=key=>String(data.get(key)||'').trim()
 const allSites=new URL(zh?'/zh/search/':'/search/',location.origin)
 if(read('q'))allSites.searchParams.set('q',read('q'))
 $('all-sites').href=allSites.href
 const words=normal(read('q')).split(/\s+/).filter(Boolean)
 const category=read('category'),topic=read('topic'),year=read('year')
 const matches=new Set(index.filter(({v,text})=>{
  if(topic&&v.topic.en!==topic||year&&v.year!==year)return false
  if(category==='research'&&v.kind!=='research'||category==='teaching'&&!v.teaching||category==='competitions'&&!v.year)return false
  return words.every(word=>/^q\d+$/.test(word)?v.question===Number(word.slice(1)):text.includes(word))
 }).map(({v})=>v.id))
 let n=0
 for(const c of cards){c.hidden=!matches.has(c.dataset.film);if(!c.hidden)n++}
 $('results').textContent=n?(zh?'共 '+n+' 條影片':n+(n===1?' film':' films')):t('未有相符影片。試試另一個課題，或清除條件。','No matches. Try another topic or reset the filters.')
 if(!restore){
  const u=new URL(location.href)
  for(const [key,value] of data)value.trim()?u.searchParams.set(key,value.trim()):u.searchParams.delete(key)
  push(entry(),u,true)
 }
 languageLink()
}
if(forms){
 forms.addEventListener('input',()=>filter())
 forms.addEventListener('submit',e=>{e.preventDefault();filter()})
 forms.addEventListener('reset',()=>setTimeout(()=>filter(),0))
 filter(true)
}
const chosenSource=()=>edition?active.alternate:active
const linkFor=()=>watch(lang,active)+(edition?'?edition=original':'')
function queryStart(){
 const num=Number(new URLSearchParams(location.search).get('t'))
 return Number.isFinite(num)&&num>0?num:0
}
function requestPlayback(){
 const promise=movie.play()
 promise?.catch(e=>{
  if(e.name!=='AbortError'&&e.name!=='NotAllowedError'&&movie.error)$('problem').hidden=false
 })
}
function jump(time,autoplay=true){
 const start=Math.min(Math.max(0,time),chosenSource().seconds-.05)
 if(movie.readyState>=1){movie.currentTime=start;waiting=null}
 else waiting=start
 if(autoplay)requestPlayback()
}
movie.addEventListener('loadedmetadata',()=>{
 if(waiting!==null){movie.currentTime=waiting;waiting=null}
})
movie.addEventListener('error',()=>{if(active&&!research&&movie.error)$('problem').hidden=false})
movie.addEventListener('canplay',()=>{$('problem').hidden=true})
$('retry').onclick=()=>{
 $('problem').hidden=true
 if(research){
  removeResearch()
  configureMedia(active,false,true,0)
  return
 }
 const time=movie.currentTime||waiting||0
 movie.load();jump(time)
}
function configureMedia(v,alternate,play,time){
 const changed=active!==v||edition!==alternate
 active=v;edition=alternate
 if(changed)removeResearch()
 if(chosenSource().episode){
  if(research)return
  waiting=null
  $('problem').hidden=true
  movie.pause()
  movie.removeAttribute('src')
  movie.replaceChildren()
  movie.load()
  movie.parentElement.hidden=true
  research=mountFilm($('native'),v,lang,{play,time,onError:()=>{$('problem').hidden=false}})
  return
 }
 const src=chosenSource().src
 if(changed||movie.getAttribute('src')!==src){
  movie.pause()
  waiting=null
  $('problem').hidden=true
  movie.replaceChildren()
  movie.poster=art(v)
  if(chosenSource().tracks){
   for(const [language,file] of Object.entries(chosenSource().tracks)){
    const track=document.createElement('track')
    track.kind='captions';track.label=language==='zh'?'繁體中文':'English'
    track.srclang=language==='zh'?'zh-Hant':'en';track.src=file
    movie.append(track)
   }
  }
  movie.src=src
 }
 if(time>0)jump(time,play)
 else if(play)requestPlayback()
}
function renderChapters(){
 const root=$('chapters');root.replaceChildren()
 const chapters=chosenSource().chapters
 if(!chapters?.length)return
 root.append(node('h2',t('影片章節','Chapters')))
 const list=node('ol')
 for(const c of chapters){
  const li=node('li')
  const seek=control('',()=>{jump(c.start);player.scrollIntoView({block:'start'});movie.focus({preventScroll:true})})
  seek.dataset.start=c.start;seek.append(node('time',duration(c.start)),node('span',c.title[lang]))
  li.append(seek)
  if(c.id)li.append(anchor(t('單題短片','Clip')+' ↗',watch(lang,byID.get(c.id))))
  list.append(li)
 }
 root.append(list)
}
movie.ontimeupdate=()=>{
 const buttons=$('chapters').querySelectorAll('button')
 let last
 for(const btn of buttons)if(movie.currentTime>=Number(btn.dataset.start))last=btn
 for(const btn of buttons)btn.classList.toggle('current',btn===last)
}
function renderResources(v){
 const r=$('resources'),media=chosenSource()
 r.replaceChildren()
 const add=(text,url,download=false)=>{
  if(!url)return
  const a=anchor(text,url)
  if(download)a.download=''
  r.append(a)
 }
 const isResearch=v.kind==='research'
 add(isResearch?t('閱讀原文','Read article'):v.question?t('返回原題','Original problem'):t('試卷與題解','Exam and solutions'),v.source[lang])
 add(t('相關論文','Related paper'),media.paper)
 add(t('參考文獻','References'),media.references)
 add(t('下載雙語字幕','Bilingual SRT'),media.srt,true)
 if(media.tracks)for(const [key,file] of Object.entries(media.tracks))add(key==='zh'?t('繁中字幕','Chinese VTT'):t('英文字幕','English VTT'),file,true)
 if(media.transcript){
  const paired=typeof media.transcript==='string',file=paired?media.transcript:media.transcript[lang]||media.transcript.en
  add(media.episode?t('完整文字稿','Transcript'):paired?t('雙語文字稿','Transcript'):t('英文文字稿','English script'),file)
 }
 if(v.kind==='clip'){
  const parent=series.find(s=>s.year===v.year)
  add(t('觀看合輯','Full film')+' · '+duration(v.start),watch(lang,parent)+'?t='+v.start)
 }
 if(v.alternate){
  const newer=v.episode?t('播放新版動畫','Play narrated edition'):t('切換至回顧版','Play recap edition')
  const btn=control(edition?newer:t('切換至初版','Play original edition'),()=>{
   configureMedia(v,!edition,true,0)
   const url=new URL(location.href)
   url.searchParams.delete('t')
   if(edition)url.searchParams.set('edition','original');else url.searchParams.delete('edition')
   push({...entry(),edition},url,true);paint()
   focusMedia()
  })
  r.append(btn)
 }
 add(t('下載 MP4','Download MP4'),media.src,true)
}
function playlist(v){
 const root=$('next')
 root.replaceChildren()
 let related
 if(section==='research'||v.kind==='research')related=sections.research.films
 else if(v.kind==='collection')related=series
 else related=videos.filter(c=>c.kind==='clip').sort((a,b)=>rank(b)-rank(a))
 function rank(c){return Number(c.topic.en===v.topic.en)*2+Number(c.year===v.year)}
 if(forms){
  const visible=cards.filter(el=>!el.hidden).map(el=>byID.get(el.dataset.film))
  if(visible.length>1)related=visible
 }
 const i=related.indexOf(v)
 if(i>=0)related=[...related.slice(i+1),...related.slice(0,i)]
 for(const next of related.filter(c=>c.id!==v.id).slice(0,4)){
  const a=anchor('',watch(lang,next),'next-clip')
  a.dataset.play=next.id
  const img=node('img');img.src=art(next);img.alt='';img.width=160;img.height=90
  const info=node('span');info.append(node('b',next.title[lang]),node('small',filmDuration(next)+' · '+next.topic[lang]))
  a.append(img,info);root.append(a)
 }
 $('playlist').hidden=!root.childElementCount
}
function paint(){
 const v=active,full=document.body.dataset.mode==='watch'
 const media=chosenSource()
 const currentTitle=(media.title||v.title)[lang]
 $('movie-title').textContent=currentTitle
 $('crumb').textContent=tag(v,lang)
 const sound=media.episode?t('英語 AI 旁白及配樂','English AI narration and music'):(media.audio||v.audio)==='music'?t('配樂','Music'):t('無聲','Silent')
 const captions=media.tracks?t('繁中及英文字幕可選','Chinese and English captions'):media.srt?t('雙語字幕檔','Bilingual subtitles'):t('英文文字稿','English script')
 const cut=media.episode?t('互動實驗','Interactive experiment'):v.alternate?(edition?t('初版','Original cut'):t('回顧版','Recap cut')):''
 $('movie-info').textContent=[media.episode?'№ '+media.episode:'',filmDuration(media),sound,captions,cut].filter(Boolean).join('　·　')
 $('story').textContent=(media.summary||v.summary)[lang]
 $('fallback').href=v.source[lang]
 $('expand').hidden=full
 $('expand').href=linkFor()
 $('return').textContent=full?t('← 返回片單','← Back to films'):t('← 繼續選片','← Back to selection')
 $('return').href=entry().origin||initialPath
 if(direct)$('return').href=base(lang)+(v.kind==='research'?'research':v.teaching?'teaching':'competitions')+'/'
 $('copy').hidden=false;$('copy-time').hidden=false;$('copied').textContent=''
 renderResources(v);renderChapters();playlist(v);languageLink()
 document.title=full?currentTitle+' · ManimGX Gallery · Kenneth Cheng':initialTitle
 document.querySelector('link[rel=canonical]').href=full?watch(lang,v):initialPath
}
function show(v,{full=false,play=true,alt=false,start=0,scroll=true}={}){
 document.body.dataset.mode=full?'watch':'inline'
 player.hidden=false
 if($('catalogue'))$('catalogue').hidden=full
 configureMedia(v,Boolean(alt&&v.alternate),play,start)
 paint()
 if(scroll){
  player.scrollIntoView({block:'start'})
  focusMedia()
 }
}
function closePlayer(){
 removeResearch()
 player.hidden=true;movie.pause();movie.removeAttribute('src');movie.replaceChildren();movie.load()
 active=null;waiting=null
 document.body.dataset.mode='browse'
 $('catalogue').hidden=false
 document.title=initialTitle;document.querySelector('link[rel=canonical]').href=initialPath
 languageLink()
}
function regular(e){return e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-play]')
 if(!a||!regular(e))return
 const v=byID.get(a.dataset.play)
 if(!v)return
 e.preventDefault()
 if(direct||document.body.dataset.mode==='watch'){location.assign(a.href);return}
 const locationBefore=entry().scroll??scrollY
 const returnID=entry().focus||v.id
 patch({mode:'inline',id:v.id,scroll:locationBefore,focus:returnID,edition:false})
 if(!direct&&location.search.includes('edition=')){
  const u=new URL(location.href);u.searchParams.delete('edition');push(entry(),u,true)
 }
 show(v)
})
$('expand').onclick=e=>{
 if(!regular(e)||direct)return
 e.preventDefault()
 const origin=location.pathname+location.search
 patch({inlineY:scrollY,edition})
 push({mode:'watch',id:active.id,origin,edition},linkFor())
 document.body.dataset.mode='watch';$('catalogue').hidden=true;paint()
 player.scrollIntoView();movie.focus({preventScroll:true})
}
$('return').onclick=e=>{
 if(direct||!regular(e))return
 e.preventDefault()
 const old=entry()
 if(old.mode==='watch'){history.back();return}
 closePlayer()
 const u=new URL(location.href);u.searchParams.delete('edition');push({},u,true)
 languageLink()
 const item=document.querySelector('a[data-play="'+old.focus+'"]')
 item?.focus({preventScroll:true})
 window.scrollTo(0,old.scroll||0)
}
async function copyFilm(atTime){
 const target=new URL(absolute(linkFor()))
 const position=research?.currentTime()??waiting??movie.currentTime
 const at=Math.floor(Math.max(0,Math.min(position,chosenSource().seconds-.05)))
 if(atTime)target.searchParams.set('t',String(at))
 const url=target.href
 clearTimeout(copyTimer)
 try{
  await navigator.clipboard.writeText(url)
  $('copied').textContent=t('已複製連結','Link copied')+(atTime?' · '+duration(at):'')
  copyTimer=setTimeout(()=>$('copied').textContent='',3500)
 }catch{
  const input=node('input');input.value=url;input.readOnly=true;input.setAttribute('aria-label',t('影片網址','Film URL'))
  $('copied').replaceChildren(t('請手動複製網址','Copy the URL manually'),input);input.focus();input.select()
 }
}
$('copy').onclick=()=>copyFilm(false)
$('copy-time').onclick=()=>copyFilm(true)
function restore(){
 if(direct){
  const v=byID.get(section.split('/')[1])
  const start=queryStart()
  const params=new URLSearchParams(location.search)
  const paused=v.player==='recorded'&&params.get('paused')==='1'
  show(v,{full:true,play:start>0&&!paused,start,alt:params.get('edition')==='original',scroll:false})
  if(!research&&start>0&&movie.paused)movie.preload='metadata'
  return
 }
 const state=entry(),v=byID.get(state.id)
 filter(true)
 if(v){
  const full=state.mode==='watch'
  show(v,{full,play:false,alt:state.edition,scroll:false})
  if(!full){
   window.scrollTo(0,state.inlineY||0)
   $('expand').focus({preventScroll:true})
  }else player.scrollIntoView()
 }else if(active)closePlayer()
}
window.addEventListener('popstate',restore)
restore()
