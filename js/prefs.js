/* ZingaPay js/prefs.js: device preferences, language (tr/tf) and low-data mode. Loaded in order from index.html (classic scripts share one scope). */
/* ---- Device preferences (Patch 8): language and low-data mode live outside the demo data, so Reset demo keeps them ---- */
const PK='zingapay_prefs',VER='Patch 9',LANGS=[['en','English'],['lg','Luganda'],['sw','Kiswahili']];
const SUPPORT={phone:'',whatsapp:'',email:''}; /* Owner: fill these in before launch. Help shows a contact row only when a value is set. */
const OFFICE=['admin','provider','distributor','owner']; /* office screens stay in English; rider, agent and station screens are translated */
let PF;try{PF=JSON.parse(localStorage.getItem(PK))||{}}catch(e){PF={}}
const savePf=()=>{try{localStorage.setItem(PK,JSON.stringify(PF))}catch(e){}};
(()=>{const c=navigator.connection||{},nl=String(navigator.language||'en').slice(0,2).toLowerCase();
if(typeof PF.low!=='boolean')PF.low=!!(c.saveData||/(^|-)2g$/.test(c.effectiveType||''));
if(!LANGS.some(l=>l[0]===PF.lang))PF.lang=nl==='sw'||nl==='lg'?nl:'en'})();
const DICT=window.ZP_DICT||{};
const tl=(s,l)=>(DICT[l]&&DICT[l][s])||s;
const curLang=()=>(typeof S!=='undefined'&&S&&S.user&&OFFICE.includes(S.role))?'en':PF.lang;
const tr=s=>tl(s,curLang());
const tfl=(s,l,...a)=>tl(s,l).replace(/\{(\d)\}/g,(m,i)=>a[i]),tf=(s,...a)=>tfl(s,curLang(),...a),tfn=(s,...a)=>tfl(s,PF.lang,...a); /* tfn: text for a notification that lands in a rider, agent or station inbox */
const MORE={a:0,m:0,u:0},CAPN=15;
const capL=(L,k)=>PF.low&&!MORE[k]&&L.length>CAPN?L.slice(0,CAPN):L;
const moreBtn=(L,k)=>PF.low&&!MORE[k]&&L.length>CAPN?`<button class="btn ghost" data-do="more:${k}" style="margin-top:10px">${tf('Show {0} more',L.length-CAPN)}</button>`:'';
function fonts(){if(PF.low||fonts.d)return;fonts.d=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap';document.head.appendChild(l)}
function chrome(){document.documentElement.lang=curLang()||'en';document.body.classList.toggle('low',!!PF.low);fonts();const sk=document.getElementById('skip');if(sk)sk.textContent=tr('Skip to main content')}
