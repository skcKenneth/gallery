// Mount the released Research Blog player in its own document. Its chapter,
// caption and experiment controls all use the same timeline as the article.
export function mountFilm(host,film,lang,{play,time,onError}){
 const ep=film.episode
 if(!/^[0-9]{2}$/.test(ep)||!['en','zh'].includes(lang)||film.edition!=='ivory-kc-v3')throw Error('Unknown film')
 const base='/research-blog/films/ivory-kc-v3/'
 const frame=document.createElement('iframe')
 frame.id='research-player'
 frame.title=film.title[lang]
 frame.allow='autoplay; fullscreen'
 frame.allowFullscreen=true
 let ready=false,disposed=false,watch,resize,root
 function fit(){
  if(disposed||!root)return
  const expanded=root.classList.contains('rb-expanded')
  frame.classList.toggle('expanded',expanded)
  if(!expanded&&!root.ownerDocument.fullscreenElement){
   const h=Math.ceil(root.getBoundingClientRect().height)
   if(h>0)frame.style.height=h+'px'
  }
 }
 const fail=()=>{if(!disposed)onError()}
 const timeout=setTimeout(fail,18000)
 function check(){
  if(disposed||ready||!root)return
  if(!root.dataset.ready){
   if(root.childElementCount===0&&root.textContent.trim())fail()
   return
  }
  ready=true
  clearTimeout(timeout)
  watch.disconnect()
  watch=new MutationObserver(fit)
  watch.observe(root,{attributes:true,attributeFilter:['class']})
  resize=new ResizeObserver(fit)
  resize.observe(root)
  root.ownerDocument.addEventListener('fullscreenchange',fit)
  const audio=root.querySelector('audio')
  audio.addEventListener('error',fail)
  const seek=root.querySelector('.rb-seek')
  if(time>0){
   seek.value=String(Math.min(time,film.seconds-.05))
   seek.dispatchEvent(new Event('input'))
  }
  if(play)root.querySelector('.rb-play').click()
  fit()
 }
 frame.addEventListener('load',()=>{
  if(disposed)return
  root=frame.contentDocument?.getElementById('research-film')
  if(!root)return fail()
  watch=new MutationObserver(check)
  watch.observe(root,{attributes:true,childList:true})
  check()
 })
 // Only validated episode numbers and language codes enter the document.
 frame.srcdoc=`<!doctype html><html lang="${lang==='zh'?'zh-Hant':'en'}"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <link rel="stylesheet" href="${base}player.css">
 <style>
 html,body{margin:0;background:#fbf6e9}
 #research-film{margin:0;scroll-margin:0}
 #research-film:not(:fullscreen):not(.rb-expanded) .rb-header{display:none}
/* Keep the complete KC illustration visible before playback. */
html:has(link[href$="/films/ivory-kc-v3/player.css"]) #research-film .rb-stage > .rb-start:not([hidden]) {
  position: static;
  transform: none;
  display: block;
  margin: 12px auto;
  min-height: 44px;
  scroll-margin-block-start: var(--reader-header-offset, 6rem);
}
 </style>
 </head><body><div id="research-film" data-research-film="${ep}" lang="${lang}"></div>
 <script type="module" src="${base}player.mjs"></script></body></html>`
 host.append(frame)
 return {
  currentTime(){return root?.querySelector('audio')?.currentTime??time},
  focus(){frame.focus({preventScroll:true})},
  close(){
   disposed=true
   clearTimeout(timeout)
   watch?.disconnect()
   resize?.disconnect()
   root?.querySelector('audio')?.pause()
   frame.remove()
  }
 }
}
