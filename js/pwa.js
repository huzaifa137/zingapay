/* ZingaPay js/pwa.js: install prompt, offline shell and service worker registration. Loaded in order from index.html (classic scripts share one scope). */
/* ---- Installable app and offline shell (Patch 8) ---- */
let DEFER=null,SWREG=null;
const isStandalone=()=>!!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEFER=e;if(S&&S.user&&(S.tab==='me'||S.tab==='home'))render()});
addEventListener('appinstalled',()=>{DEFER=null;toast(tr('ZingaPay is installed.'));if(S&&S.user)render()});
const instCard=()=>DEFER&&!PF.noInst&&!isStandalone()?`<div class="card row" style="gap:8px"><span style="flex:1"><b>${tr('Install ZingaPay')}</b><small class="lbl" style="display:block">${tr('Opens faster and works with a weak signal.')}</small></span><button class="chip" data-do="inst">${tr('Install')}</button><button class="lbl" data-do="noinst" aria-label="${tr('Dismiss')}">${I('x',16)}</button></div>`:'';
async function install(){if(isStandalone())return toast(tr('ZingaPay is already installed.'));if(DEFER){const d=DEFER;DEFER=null;d.prompt();try{await d.userChoice}catch(e){}render();return}P.step=19;P.dirty=0;openSh();sheet()}
function swSetup(){if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
navigator.serviceWorker.register('sw.js').then(r=>{SWREG=r;r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)toast(tr('A new version is ready. Close and reopen the app to use it.'))})});if(!PF.low&&navigator.onLine)r.update().catch(()=>{})}).catch(()=>{});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(S&&S.user&&S.tab==='me')render()})}
