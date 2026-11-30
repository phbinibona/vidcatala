(() => {
 const video = document.querySelector('video');
 const lyrics = document.querySelector('.karaoke-display');
 const enter = document.getElementById('karaoke-focus-toggle');
 if (!video || !lyrics || !enter || video.parentElement !== lyrics.parentElement) return;
 const stage = video.parentElement;
 stage.classList.add('karaoke-focus-stage');
 const exit = document.createElement('button');
 exit.type = 'button';
 exit.id = 'karaoke-focus-exit';
 exit.textContent = '↙ Torna als controls';
 stage.appendChild(exit);
 let active = false;
 let native = false;
 function restore() {
   active = false; native = false;
   document.body.classList.remove('karaoke-focus');
   enter.setAttribute('aria-pressed','false');
   enter.focus({preventScroll:true});
 }
 function close() {
   if (!active) return;
   if (document.fullscreenElement === stage && document.exitFullscreen) {
     document.exitFullscreen().then(restore, restore);
   } else restore();
 }
 enter.addEventListener('click', async () => {
   if (active) return;
   active = true;
   document.body.classList.add('karaoke-focus');
   enter.setAttribute('aria-pressed','true');
   if (stage.requestFullscreen) {
     try { await stage.requestFullscreen(); native = document.fullscreenElement === stage; }
     catch (_) { /* Fixed viewport mode remains available on mobile. */ }
   }
   if (active) exit.focus({preventScroll:true});
 });
 exit.addEventListener('click', close);
 document.addEventListener('fullscreenchange', () => {
   if (active && native && document.fullscreenElement !== stage) restore();
 });
 document.addEventListener('keydown', e => {
   if (active && e.key === 'Escape' && !document.fullscreenElement) close();
 });
 window.addEventListener('hashchange', () => {
   if (active && location.hash !== '#karaoke') close();
 });
})();

;(()=>{const e=document.getElementById('mode-exercicis'),k=document.getElementById('mode-karaoke');if(!e||!k)return;
function updateMode(){const karaoke=location.hash==='#karaoke';e.removeAttribute('aria-current');k.removeAttribute('aria-current');(karaoke?k:e).setAttribute('aria-current','true')}
window.addEventListener('hashchange',updateMode);updateMode();
[e,k].forEach(link=>link.addEventListener('click',ev=>{ev.preventDefault();if(location.hash!==link.hash)location.hash=link.hash}));
})();
