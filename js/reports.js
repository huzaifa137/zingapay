/* ZingaPay js/reports.js: reports, charts, CSV export and station reconciliation. Loaded in order from index.html (classic scripts share one scope). */
/* ---- Reports, CSV, station QR, reconciliation (Patch 7) ---- */
const p2=n=>String(n).padStart(2,'0'),dk=ts=>{const d=new Date(ts);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const DAYN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DL=['Today','Yesterday','2 days ago'];
const short=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?Math.round(n/1e3)+'K':String(Math.round(n));
const lastDays=(n=7)=>[...Array(n)].map((_,i)=>{const t=Date.now()-(n-1-i)*864e5;return{k:dk(t),l:DAYN[new Date(t).getDay()]}});
const byDay=(L,f)=>lastDays().map(d=>({l:d.l,v:L.filter(x=>x.ts&&dk(x.ts)===d.k).reduce((a,x)=>a+f(x),0)}));
const barChart=(a,lab)=>{const W=300,H=120,m=Math.max(1,...a.map(d=>d.v)),w=W/a.length;return`<svg viewBox="0 0 ${W} ${H+24}" width="100%" role="img" aria-label="${esc(tr(lab))}">${a.map((d,i)=>{const h=Math.round(d.v/m*(H-16)),cx=i*w+w/2;return`<rect x="${cx-w*.32}" y="${H-h}" width="${w*.64}" height="${h}" rx="4" fill="#2f8a85"/>${d.v?`<text x="${cx}" y="${H-h-4}" text-anchor="middle" font-size="9" fill="#14222b">${short(d.v)}</text>`:''}<text x="${cx}" y="${H+15}" text-anchor="middle" font-size="10" fill="#52616b">${esc(tr(d.l))}</text>`}).join('')}<line x1="0" x2="${W}" y1="${H}" y2="${H}" stroke="#e3e8ec"/></svg>`};
const hbars=(a,f)=>{const m=Math.max(1,...a.map(x=>x.v));return a.map(x=>`<div style="margin:10px 0"><div class="row"><span class="lbl">${esc(tr(x.l))}</span><b>${f(x.v)}</b></div><div class="bar" style="margin-top:5px"><i style="width:${x.v/m*100}%;background:${x.c||'var(--teal2)'}"></i></div></div>`).join('')};
let RP=0,RD=0;
const inP=x=>!RP||(x.ts&&x.ts>=Date.now()-RP*864e5);
function csv(name,head,body){const c=v=>{v=String(v==null?'':v);if(/^[=+\-@]/.test(v)&&isNaN(v))v="'"+v;return/[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const t=[head,...body].map(r=>r.map(c).join(',')).join('\r\n');
try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast(name+' downloaded')}catch(e){toast('Could not export on this device.')}
return t}
const r2=n=>+(+n).toFixed(2);
function exp(v){const PK=Object.keys(PARTY);
if(v==='tx')return csv('zingapay-transactions.csv',['Receipt','Date','Station','Rider','Status','Amount UGX','Bonus used UGX','Flags',...PK.map(k=>PARTY[k][1]+' UGX')],allTx().filter(inP).map(x=>[x.id,x.d||x.t,STATIONS[x.st].n,x.who,TXL[x.k],x.amt,x.used||0,x.fl.join('; '),...PK.map(k=>x.sp?r2(x.sp[k]||0):'')]));
if(v==='party'){const L=S.ledger.filter(inP);return csv('zingapay-earnings-by-party.csv',['Party','Earned UGX'],PK.map(k=>[PARTY[k][1],r2(sum(L,k))]))}
if(v==='agent')return csv('zingapay-agent-report.csv',['Type','Date','Detail','Amount UGX','Commission UGX'],[...S.cashins.map(c=>['Load',c.t,c.ph,c.a,r2(c.e)]),...S.ledger.map(l=>['Swap',l.d||l.t,STATIONS[l.st].n,l.amt,r2(l.sp.agent)])]);
if(v==='station')return csv('zingapay-station-payments.csv',['Receipt','Date','Battery issued','Amount UGX','Commission UGX'],S.ledger.filter(l=>l.st===0).map(l=>[l.id||'',l.d||l.t,l.bat?l.bat.out:'',l.amt,r2(l.sp.station)]));
if(v==='recon'){const a=[];STATIONS.forEach((s,i)=>[0,1,2].forEach(o=>{const t=rstat(i,o);if(t.n||t.r)a.push([s.n,t.day,t.n,t.amt,t.r?t.r.c:'',t.r?t.r.d:'',t.r?(t.r.d?'Variance':'Matched'):'Open'])}));return csv('zingapay-reconciliation.csv',['Station','Day','ZingaPay payments','Amount UGX','Batteries issued (station log)','Difference','Status'],a)}}
const dayStr=o=>dk(Date.now()-o*864e5);
const rstat=(i,o)=>{const day=dayStr(o),L=S.ledger.filter(l=>l.st===i&&l.ts&&dk(l.ts)===day);return{day,L,r:S.recon[i+'|'+day],n:L.length,amt:L.reduce((a,l)=>a+l.amt,0),com:sum(L,'station')}};
const reconCard=()=>{const a=[];STATIONS.forEach((s,i)=>[0,1].forEach(o=>{const t=rstat(i,o);if(!t.n&&!t.r)return;a.push({ic:t.r?(t.r.d?'flag':'check'):'clock',title:s.n,sub:DL[o]+' · '+t.n+' payments · '+U(t.amt),val:t.r?(t.r.d?'Variance '+(t.r.d>0?'+':'')+t.r.d:'Matched'):'Open',cls:t.r?(t.r.d?'bad':''):'warn'})}));return`<div class="card"><h2>Daily reconciliation</h2>${rows(a)}</div>`};
