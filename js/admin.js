/* ZingaPay js/admin.js: admin transaction monitor, flags, users, audit log, rates. Loaded in order from index.html (classic scripts share one scope). */
/* ---- Admin: transaction monitor and users (Patch 6) ---- */
const log=a=>{S.audit.unshift({a,t:stamp()});S.audit=S.audit.slice(0,30)};
const UI={agent:'wallet',station:'bolt',provider:'layers',distributor:'network',owner:'bike',rider:'user'},UR=Object.keys(UI);
const susp=(r,n)=>S.users.some(u=>u.role===r&&u.n===n&&u.st==='suspended');
const openSh=()=>$('#sheet').classList.add('open');
let MQ={q:'',s:'all',st:'all'},UQ={q:'',r:'all'};
function flags(x,L){const f=[];
if(x.bat&&x.bat.pct>=80)f.push('Returned battery was already '+x.bat.pct+'% charged');
if(x.k==='paid'&&x.ts&&L.some(y=>y!==x&&y.k==='paid'&&y.ts&&y.who===x.who&&y.st===x.st&&y.amt===x.amt&&Math.abs(y.ts-x.ts)<600000))f.push('Same rider, station and amount within 10 minutes');
if(x.k==='failed'&&x.ts&&L.filter(y=>y.k==='failed'&&y.ts&&y.who===x.who&&Math.abs(y.ts-x.ts)<3600000).length>=3)f.push('3 or more failed attempts within an hour');
if(S.flags[x.id])f.push('Flagged by admin: '+S.flags[x.id]);return f}
function allTx(){const L=[...S.ledger.map(l=>({...l,k:'paid',who:l.mine?S.user.name:(l.who||'Rider')})),...S.attempts.map(a=>({...a,k:a.status,who:S.user.name}))].sort((a,b)=>(b.ts||0)-(a.ts||0));L.forEach(x=>x.fl=flags(x,L));return L}
function txItems(){const q=MQ.q.trim().toLowerCase();return allTx().filter(x=>(MQ.s==='all'||(MQ.s==='flag'?x.fl.length:x.k===MQ.s))&&(MQ.st==='all'||x.st===+MQ.st)&&(!q||[x.id,x.ref,x.who,STATIONS[x.st].n,STATIONS[x.st].c,x.bat&&x.bat.in,x.bat&&x.bat.out].join(' ').toLowerCase().includes(q)))}
const TXL={paid:'Paid',pending:'Pending',failed:'Failed'};
const txList=()=>{const L=txItems();return`<div class="lbl" style="margin-bottom:4px">${L.length} of ${allTx().length} transactions</div>`+rows(capL(L,'m').map(x=>({ic:x.fl.length?'flag':ST[x.k][0],title:STATIONS[x.st].n,sub:(x.d||x.t)+' · '+esc(x.who)+' · '+U(x.amt),val:x.fl.length?'Flagged':TXL[x.k],cls:x.fl.length?'bad':ST[x.k][1],do:'tx:'+x.id})))+moreBtn(L,'m')};
function userItems(){const q=UQ.q.trim().toLowerCase();return S.users.filter(u=>(UQ.r==='all'||u.role===UQ.r)&&(!q||[u.n,u.ph,u.id].join(' ').toLowerCase().includes(q)))}
const userList=()=>{const L=userItems();return`<div class="lbl" style="margin-bottom:4px">${L.length} of ${S.users.length} users</div>`+rows(capL(L,'u').map(u=>({ic:UI[u.role],title:esc(u.n),sub:LBL[u.role]+' · +256 '+u.ph,val:u.st==='suspended'?'Suspended':'Active',cls:u.st==='suspended'?'bad':'',do:'u:'+u.id})))+moreBtn(L,'u')};
function ustats(u){if(u.role==='station'){const i=STATIONS.findIndex(s=>s.n===u.n),L=i<0?[]:S.ledger.filter(l=>l.st===i);return[['Payments',L.length],['Volume',U(L.reduce((a,l)=>a+l.amt,0))]]}
if(u.role==='agent'){const a=S.agents.find(x=>x.n===u.n);return a?[['Riders',a.riders],['Volume',U(a.vol)],['Float',U(a.float)]]:[]}
if(u.role==='rider')return[['Swaps',S.ledger.filter(l=>l.who===u.n).length]];return[]}
const attn=()=>{const L=allTx(),n=f=>L.filter(f).length;return`<div class="card"><h2>Needs attention</h2>${rows([{ic:'flag',title:'Flagged transactions',sub:'Review suspicious swaps',val:n(x=>x.fl.length),cls:n(x=>x.fl.length)?'bad':'',do:'mf:flag'},{ic:'clock',title:'Pending payments',sub:'Waiting for Salamtel',val:n(x=>x.k==='pending'),cls:'warn',do:'mf:pending'},{ic:'x',title:'Failed payments',sub:'No money moved',val:n(x=>x.k==='failed'),cls:'bad',do:'mf:failed'},{ic:'users',title:'Suspended users',sub:'Manage in Users',val:S.users.filter(u=>u.st==='suspended').length,do:'tab:users'},{ic:'help',title:'Support requests',sub:'Open requests from users',val:S.tickets.filter(t=>t.st==='open').length,cls:S.tickets.some(t=>t.st==='open')?'warn':'',do:'tk'}])}</div>`};
const auditCard=()=>`<div class="card"><h2>Recent admin actions</h2>${rows(S.audit.slice(0,5).map(a=>({ic:'shield',title:esc(a.a),sub:a.t,val:''})))}</div>`;
function adm(k){const a=k.split(':')[0],v=k.slice(k.indexOf(':')+1);
if(a==='tx'){P.step=11;P.txid=v;P.dirty=0;openSh();sheet();return 1}
if(a==='mf'){MQ.s=v;S.tab='tx';render();toTop();return 1}
if(a==='mt'){MQ.st=v;render();return 1}
if(a==='ur'){UQ.r=v;render();return 1}
if(a==='rp'){RP=+v;render();return 1}
if(a==='rd'){RD=+v;render();return 1}
if(a==='x'){exp(v);return 1}
if(a==='u'){P.step=12;P.uid=v;P.dirty=0;openSh();sheet();return 1}
if(k==='nu'){P.step=13;P.nu={n:'',ph:'',role:'agent'};P.dirty=0;openSh();sheet();return 1}
return 0}
