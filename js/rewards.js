/* ZingaPay js/rewards.js: tiers, the split() commission engine and demo seed data. Loaded in order from index.html (classic scripts share one scope). */
const spent=()=>S.ledger.filter(l=>l.mine).reduce((a,l)=>a+l.amt,0);
const TIERS=[['Bronze',0,0],['Silver',100000,.25],['Gold',300000,.5]];
const tier=()=>[...TIERS].reverse().find(t=>spent()>=t[1]),nextTier=()=>TIERS.find(t=>t[1]>spent());
const code=()=>'ZP'+(S.user.phone.slice(-4));
function split(a,mine){const R={...S.rates};if(mine)R.rider+=tier()[2];const o={};let t=0;for(const k in R){o[k]=a*R[k]/100;t+=o[k]}o.platform=Math.max(0,a*S.pool/100-t);if(mine&&!S.user.ref){o.platform+=o.referrer;o.referrer=0}return o}
const seed=()=>{if(!S.ledger.length)for(let i=0;i<24;i++){const a=[10000,15000,20000,25000][i%4],ts=Date.now()-i*5400000;S.ledger.push({id:'ZP-'+new Date(ts).toISOString().slice(2,10).replace(/-/g,'')+'-'+(2001+i),ref:sref(),ts,d:stamp(ts),who:['Brian O.','Fatuma N.','Peter S.'][i%3],st:i%4===3?1:i%7===0?2:0,amt:a,bike:1+i%3,t:String(19-Math.floor(i/2)).padStart(2,'0')+':'+String((i*11)%60).padStart(2,'0'),sp:split(a),bat:{out:bat(),in:bat(),pct:i===5?92:8+i%15}})}};
