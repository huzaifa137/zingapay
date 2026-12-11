/* ZingaPay js/wallets.js: earnings, payouts, float requests, agent and fleet rows. Loaded in order from index.html (classic scripts share one scope). */
const sum=(L,k)=>L.reduce((a,l)=>a+l.sp[k],0);
const mine=()=>S.ledger.filter(l=>l.mine);
const earned=r=>sum(r==='station'?S.ledger.filter(l=>l.st===0):S.ledger,r)+(r==='agent'?S.cashins.reduce((a,c)=>a+c.e,0):0);
const paid=r=>S.payouts.filter(p=>p.r===r).reduce((a,p)=>a+p.a,0),avail=r=>earned(r)-paid(r);
const payoutCard=r=>`<div class="card"><div class="row"><h2 style="margin:0">${tr('Payouts')}</h2><span class="chip">${tf('{0} available',U(avail(r)))}</span></div>${rows(S.payouts.filter(p=>p.r===r).slice(0,3).map(p=>({ic:'out',title:tf('To Salamtel ***{0}',p.to),sub:p.t+' · '+p.ref,val:U(p.a)})))}</div>`;
const reqList=(L,btn)=>L.length?L.map(r=>`<div class="item"><div class="ib">${I('wallet')}</div><div><b>${S.agents[r.a].n}</b><small>${U(r.amt)} · ${r.t} · ${tr(r.st)}</small></div>${btn&&r.st==='pending'?`<div class="row" style="gap:6px"><button class="chip" data-do="ap:${r.id}">${tr('Approve')}</button><button class="chip" style="background:#fde8eb;color:var(--red)" data-do="dc:${r.id}">${tr('Decline')}</button></div>`:''}</div>`).join(''):'<p class="lbl">'+tr('No requests yet.')+'</p>';
const reqCard=()=>`<div class="card"><h2>${tr('Float requests')}</h2>${reqList(S.reqs.filter(r=>r.a===0).slice(0,3))}</div>`;
const agentRows=()=>{const gm=S.ledger.reduce((a,l)=>a+l.amt,0);return rows(S.agents.map((a,i)=>({ic:'users',title:a.n,sub:a.riders+' riders · '+U(i?a.vol:gm)+' volume',val:U(i?a.float:S.float)})))};
const bikeRows=()=>rows(S.fleet.map((b,i)=>{const L=S.ledger.filter(l=>l.bike===i);return{ic:'bike',title:b.plate,sub:(i?b.rider:S.user.name+' (you)')+' · '+L.length+' swaps',val:'+'+U(sum(L,'owner'))}}));
