(()=>{
'use strict';
function init(){
 const $=s=>document.querySelector(s),video=$('main video'),sing=$('.karaoke-display'),enter=$('#karaoke-focus-toggle'),exercise=$('#exercise-column'),panel=$('#karaoke-panel'),banner=$('#cancons-banner'),nav=banner?.querySelector('.mode-nav'),main=$('main');
 if(!video||!sing||!enter||!exercise||!panel||!nav||!main||video.parentElement!==sing.parentElement)return;
 const stage=video.parentElement,layout=exercise.parentElement;
 let media=stage;while(media.parentElement&&media.parentElement!==layout)media=media.parentElement;
 if(media.parentElement!==layout)return;
 const key=decodeURIComponent(location.pathname).split('/').filter(Boolean).pop()?.replace(/\.html?$/i,'');
 const quiz=document.createElement('section');quiz.id='quiz-column';quiz.className='vc-song-quiz';quiz.setAttribute('aria-label','Quiz');
 if(!window.VidCatalaSongQuiz?.mount(key,quiz))return;
 document.body.classList.add('vc-routes');main.classList.add('vc-main');layout.classList.add('vc-layout');media.classList.add('vc-media');stage.classList.add('karaoke-focus-stage','vc-stage');banner.classList.add('vc-banner');
 if(panel.parentElement!==layout)layout.append(panel);
 layout.insertBefore(quiz,exercise);
 // Preserve any original exercise introduction that sat above the grid.
 if(layout!==main)for(const el of [...main.children])if(el!==layout&&el.tagName==='P')exercise.prepend(el);
 nav.replaceChildren();nav.classList.add('vc-route-nav');
 const links={};for(const [mode,label] of [['escolta','Escolta'],['quiz','Quiz'],['exercicis','Exercicis']]){
  const a=document.createElement('a');a.className='mode-link';a.href='#'+mode;a.textContent=label;a.dataset.mode=mode;nav.append(a);links[mode]=a;
 }
 const prompt=document.createElement('p');prompt.id='karaoke-encouragement';prompt.className='karaoke-encouragement';prompt.textContent='Anima’t a cantar! Segueix la lletra.';stage.insertBefore(prompt,video);
 const exit=document.createElement('button');exit.type='button';exit.id='karaoke-focus-exit';exit.setAttribute('aria-label','Mostra els controls i l’enregistrament');
 exit.innerHTML='<svg class="record-mic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3" fill="#ffdc56" stroke="#ffdc56"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" stroke="#ffdc56"/></svg><span>Controls i enregistrament</span>';
 stage.append(exit);
 // Keep the original clickable, synchronised lyric rows where present.
 const original=stage.querySelector('#lyrics,.lyrics-scroll'),bar=document.createElement('div');
 bar.className='vc-lyric-bar';
 let lyrics=original;
 if(original){
  if(original.parentElement!==stage)original.parentElement.classList.add('vc-old-lyric-holder');
 }else{
  lyrics=document.createElement('div');
  const now=document.createElement('div'),next=document.createElement('div');lyrics.append(now,next);
  const render=()=>{now.textContent=sing.querySelector('#sing-now')?.textContent||'♪';next.textContent=sing.querySelector('#sing-next')?.textContent||''};
  new MutationObserver(render).observe(sing,{subtree:true,childList:true,characterData:true});render();
 }
 lyrics.classList.add('vc-compact-lyrics');bar.append(lyrics);
 const full=document.createElement('button');full.type='button';full.className='vc-lyrics-open';full.textContent='Lletra ▾';full.setAttribute('aria-label','Mostra tota la lletra');stage.insertBefore(bar,sing);
 const heading=stage.querySelector('.song-player-title');if(heading){const titleRow=document.createElement('div');titleRow.className='vc-title-row';stage.insertBefore(titleRow,heading);titleRow.append(heading,full)}else {stage.insertBefore(full,video)}
 const dialog=document.createElement('dialog');dialog.className='vc-lyrics-dialog';dialog.setAttribute('aria-label','Lletra de la cançó');document.body.append(dialog);
 full.onclick=()=>{
  const head=document.createElement('div');head.className='vc-lyrics-head';const title=document.createElement('h2');title.textContent='Lletra de la cançó';const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Tanca');close.onclick=()=>dialog.close();head.append(title,close);dialog.replaceChildren(head);
  const list=document.createElement('div');dialog.append(list);
  const children=original?[...original.children]:[];
  if(children.length){for(const row of children){const b=document.createElement('button');b.type='button';b.className='vc-lyric-choice';b.textContent=row.textContent.trim();if(!b.textContent)continue;if(row.classList.contains('active'))b.classList.add('active');b.onclick=()=>{row.click();dialog.close()};list.append(b)}}
  else{
   const cues=[...video.textTracks].flatMap(t=>Array.from(t.cues||[]));
   if(cues.length){for(const cue of cues){const b=document.createElement('button');b.type='button';b.className='vc-lyric-choice';b.textContent=cue.text.replace(/<[^>]*>/g,'');b.onclick=()=>{video.currentTime=cue.startTime;dialog.close();video.play().catch(()=>{})};list.append(b)}}
   else {const p=document.createElement('p');p.textContent=lyrics.textContent||'Prem el botó de reproducció per començar.';list.append(p)}
  }
  dialog.showModal();list.querySelector('.active')?.scrollIntoView({block:'center'});
 };
 const measure=()=>document.body.style.setProperty('--vc-banner-height',banner.getBoundingClientRect().height+'px');measure();new ResizeObserver(measure).observe(banner);
 function focus(){document.body.classList.add('karaoke-focus');enter.setAttribute('aria-pressed','true');measure()}
 function unfocus(){document.body.classList.remove('karaoke-focus');enter.setAttribute('aria-pressed','false')}
 enter.addEventListener('click',focus);exit.addEventListener('click',unfocus);
 const mode=()=>location.hash==='#quiz'?'quiz':location.hash==='#exercicis'?'exercicis':'escolta';
 function route(){
  const r=mode();
  for(const [k,a] of Object.entries(links)){if(k===r)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')}
  document.body.dataset.songRoute=r;exercise.hidden=r!=='exercicis';quiz.hidden=r!=='quiz';panel.hidden=r!=='karaoke';
  if(r==='karaoke')focus();else unfocus();
 }
 for(const [r,a] of Object.entries(links))a.addEventListener('click',e=>{if(location.hash==='#'+r){e.preventDefault();route()}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('karaoke-focus'))unfocus()});
 // The original song script handles audio, recording, lyric synchronisation and
 // karaoke visibility first; this listener then selects the corresponding pane.
 window.addEventListener('hashchange',route);
 route();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();