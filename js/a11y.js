/* ZingaPay js/a11y.js: accessibility layer (Patch 9, F22). Loaded after payments.js, before app.js.
   What it does, so the next developer does not have to guess:
   1. Focus memory. render() and sheet() replace whole screens, which would drop keyboard and screen-reader focus.
      focusKey() remembers the focused control before a redraw and a11yApp()/a11ySheet() put focus back afterwards.
   2. Pop-up sheets behave as real dialogs: focus moves in, Tab stays inside, Escape closes, the page behind is
      hidden from assistive technology, and focus returns to the control that opened the sheet.
   3. enhance() adds state and names that the templates do not carry (pressed chips, current tab, decorative bars,
      slider names, a single h1 per screen, input hints). Templates stay as they are; this runs after each draw.
   Keep the rules in docs/ACCESSIBILITY.md in step with this file. */

const A11Y={open:false,key:null,step:null};
const attrSel=(n,v)=>'['+n+'="'+String(v).replace(/["\\]/g,'\\$&')+'"]';
const FKEYS=['data-do','data-k','data-st','data-a','data-tp','data-nr','data-rr','data-rs','data-fa'];

/* Describe the focused control so it can be found again after a redraw. */
function focusKey(){
  const a=document.activeElement;if(!a||a===document.body)return null;
  const root=a.closest('#sheet')?'#panel':a.closest('#nav')?'#nav':a.closest('#auth')?'#auth':a.closest('#app')?'#app':null;
  if(!root)return null;
  let sel=null;
  if(a.id)sel=attrSel('id',a.id);
  else for(const n of FKEYS)if(a.hasAttribute(n)){sel=attrSel(n,a.getAttribute(n));break}
  return{root,sel};
}
function focusRestore(k){
  if(!k||!k.sel)return false;
  const r=document.querySelector(k.root),el=r&&r.querySelector(k.sel);
  if(el&&!el.disabled&&el.offsetParent!==null||el&&el.tagName==='INPUT'){try{el.focus({preventScroll:true})}catch(e){el.focus()}return document.activeElement===el}
  return false;
}
const focusables=root=>[...root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter(e=>!e.closest('[hidden]'));

/* Names and states the templates do not carry. Safe to run many times. */
function enhance(root){
  if(!root)return;
  root.querySelectorAll('.chips button:not([role=switch])').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')?'true':'false'));
  const groups=new Set();root.querySelectorAll('.opt.on').forEach(o=>groups.add(o.parentElement));
  groups.forEach(g=>g.querySelectorAll(':scope>.opt:not([role=switch])').forEach(o=>o.setAttribute('aria-pressed',o.classList.contains('on')?'true':'false')));
  root.querySelectorAll('.bar,.stack,.spin,.line').forEach(e=>e.setAttribute('aria-hidden','true'));
  root.querySelectorAll('[data-do][role=button]').forEach(e=>{if(!e.hasAttribute('tabindex'))e.tabIndex=0});
  root.querySelectorAll('input[type=range][data-k]').forEach(r=>{
    const l=r.previousElementSibling,n=l&&l.querySelector('span');
    if(n&&!r.hasAttribute('aria-label'))r.setAttribute('aria-label',n.textContent.trim());
    r.setAttribute('aria-valuetext',r.value+'%');
  });
  const set=(id,o)=>{const e=root.querySelector('#'+id);if(e)for(const k in o)if(!e.hasAttribute(k))e.setAttribute(k,o[k])};
  set('otp',{inputmode:'numeric',autocomplete:'one-time-code',maxlength:'6'});
  set('pn',{autocomplete:'tel-national'});
  set('nm',{autocomplete:'given-name'});
  set('rf',{autocapitalize:'characters',autocomplete:'off',spellcheck:'false'});
  root.querySelectorAll('a[target=_blank]').forEach(a=>{if(!a.hasAttribute('rel'))a.rel='noopener'});
}

/* Main screen: current tab, one h1, page title, focus. */
function a11yApp(fk,focusSel){
  const app=$('#app'),nav=$('#nav'),auth=$('#auth');
  if(!S.user){enhance(auth);document.title='ZingaPay';if(!focusRestore(fk)&&focusSel){const f=auth.querySelector(focusSel);if(f)f.focus()}return}
  enhance(app);enhance(nav);
  nav.querySelectorAll('button').forEach(b=>{b.classList.contains('on')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  const t=(NAV[S.role].find(x=>x[0]===S.tab)||NAV[S.role][0]),title=tr(t[1]);
  if(!app.querySelector('h1')){const h=document.createElement('h1');h.className='sr';h.textContent=title;app.insertBefore(h,app.firstChild)}
  document.title='ZingaPay · '+(app.querySelector('h1')?app.querySelector('h1').textContent:title);
  if(A11Y.open)return; /* a sheet is on top; its own focus rules apply */
  if(!focusRestore(fk)&&fk&&document.activeElement===document.body){app.tabIndex=-1;app.focus({preventScroll:true})}
}

/* Sheets (dialogs). Called at the end of every sheet() draw. */
function a11ySheet(fk){
  const sh=$('#sheet'),p=$('#panel');
  if(!A11Y.open){A11Y.open=true;A11Y.key=fk;A11Y.step=null;hideBehind(true)}
  const h=p.querySelector('h2');
  if(h){h.id='sheet-title';h.tabIndex=-1;sh.setAttribute('aria-labelledby','sheet-title');sh.removeAttribute('aria-label')}
  else{sh.removeAttribute('aria-labelledby');sh.setAttribute('aria-label','ZingaPay')}
  p.querySelectorAll('.ok').forEach(e=>e.setAttribute('aria-hidden','true'));
  enhance(p);
  if(A11Y.step!==P.step){ /* a new step: start at its heading so a screen reader reads it */
    A11Y.step=P.step;p.scrollTop=0;
    const t=h||p.querySelector('button,input,[tabindex]');if(t){if(!t.hasAttribute('tabindex')&&t.tagName==='H2')t.tabIndex=-1;t.focus({preventScroll:true})}else{p.tabIndex=-1;p.focus({preventScroll:true})}
  }else if(!focusRestore(fk)){/* same step, control gone: keep focus inside */
    if(!p.contains(document.activeElement)){const f=focusables(p)[0];if(f)f.focus({preventScroll:true})}
  }
}
function hideBehind(on){
  ['#app','#nav','#net'].forEach(s=>{const e=$(s);if(!e)return;
    if(on){e.setAttribute('aria-hidden','true');e.setAttribute('inert','')}else{e.removeAttribute('aria-hidden');e.removeAttribute('inert')}});
}
/* Sheet closed (by any code path): give the page back and return focus to where the person was. */
function a11yClosed(){
  if(!A11Y.open)return;
  const k=A11Y.key;A11Y.open=false;A11Y.step=null;A11Y.key=null;
  hideBehind(false);
  if(!S.user)return;
  const a=$('#app');
  if(!focusRestore(k)){a.tabIndex=-1;a.focus({preventScroll:true})}
}
new MutationObserver(()=>{if(!$('#sheet').classList.contains('open'))a11yClosed()}).observe($('#sheet'),{attributes:true,attributeFilter:['class']});

/* Keyboard: Escape closes a sheet (only where it has a close or done button), Tab stays inside it. */
document.addEventListener('keydown',e=>{
  const sh=$('#sheet');if(!sh.classList.contains('open'))return;
  const p=$('#panel');
  if(e.key==='Escape'){
    const b=p.querySelector('#x,#cx,#dn');
    if(b){e.preventDefault();b.click()}
    return;
  }
  if(e.key!=='Tab')return;
  const f=focusables(p);
  if(!f.length){e.preventDefault();return}
  const first=f[0],last=f[f.length-1],cur=document.activeElement;
  if(e.shiftKey&&(cur===first||cur===p||!p.contains(cur))){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&(cur===last||!p.contains(cur))){e.preventDefault();first.focus()}
});
