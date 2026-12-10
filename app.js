const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const K='voltpay_v2',U=n=>'UGX '+Math.round(n).toLocaleString('en-US');
const D={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v3"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-1z"/><circle cx="16" cy="14" r="1"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',up:'<path d="M12 19V5M5 12l7-7 7 7"/>',down:'<path d="M12 5v14M19 12l-7 7-7-7"/>',swap:'<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',plus:'<path d="M12 5v14M5 12h14"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',building:'<path d="M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3"/>',sliders:'<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',del:'<path d="M21 5H9l-6 7 6 7h12z"/><path d="M13 9l4 4M17 9l-4 4"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',chev:'<path d="M9 6l6 6-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17v.01"/>'};
const I=(n,s=22)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${D[n]}</svg>`;
const PARTY={rider:['gift','Rider cashback','#0f9d7a'],agent:['wallet','Float agent','#2f7fe0'],station:['bolt','Swap station','#e08a00'],referrer:['users','Referrer','#8b5cf6'],owner:['flag','Bike owner / fleet','#e8590c'],distributor:['building','Distributor','#0e9aa7'],platform:['shield','VoltPay platform','#5b6b78']};
const STATIONS=[{n:'Wandegeya Swap Hub',d:'0.4 km'},{n:'Ntinda Power Point',d:'2.1 km'},{n:'Kisementi Station',d:'3.6 km'}];
const NAV={rider:[['home','Home','home'],['act','Activity','clock'],['rew','Rewards','gift'],['me','Profile','user']],agent:[['home','Home','home'],['act','Loads','clock'],['me','Profile','user']],station:[['home','Home','home'],['act','Payments','clock'],['me','Profile','user']],admin:[['home','Overview','chart'],['rates','Rates','sliders'],['me','Profile','user']]};
const def=()=>({user:null,role:'rider',tab:'home',pool:6,rates:{rider:2,agent:1,station:1.5,referrer:.5,owner:.5,distributor:.3},wallet:85000,bonus:4200,float:2000000,cashins:[],ledger:[]});
let S;try{S=JSON.parse(localStorage.getItem(K))||def()}catch(e){S=def()}
const toTop=()=>{scrollTo(0,0);$('#app').scrollTo(0,0)};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const now=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const spent=()=>S.ledger.filter(l=>l.mine).reduce((a,l)=>a+l.amt,0);
const TIERS=[['Bronze',0,0],['Silver',100000,.25],['Gold',300000,.5]];
const tier=()=>[...TIERS].reverse().find(t=>spent()>=t[1]),nextTier=()=>TIERS.find(t=>t[1]>spent());
const code=()=>'VP'+(S.user.phone.slice(-4));
function split(a,mine){const R={...S.rates};if(mine)R.rider+=tier()[2];const o={};let t=0;for(const k in R){o[k]=a*R[k]/100;t+=o[k]}o.platform=Math.max(0,a*S.pool/100-t);if(mine&&!S.user.ref){o.platform+=o.referrer;o.referrer=0}return o}
const seed=()=>{if(!S.ledger.length)[[0,15000],[0,20000],[1,15000],[0,12000]].forEach(([s,a],i)=>S.ledger.push({st:s,amt:a,t:`0${7+i}:${10+i*7}`,sp:split(a)}))};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2600)}
const rows=l=>l.length?l.map(x=>`<div class="item"><div class="ib">${I(x.ic)}</div><div><b>${x.title}</b><small>${x.sub}</small></div><div class="pos">${x.val}</div></div>`).join(''):'<p class="lbl">Nothing here yet.</p>';
const hdr=(lab,val,pill,acts)=>`<div class="head"><div class="greet"><div class="av">${I('user')}</div><div><b>Hi, ${S.user.name}</b><small>Welcome back to VoltPay</small></div><button class="gbtn" data-do="tab:me" aria-label="Settings">${I('sliders',20)}</button></div><div class="lab">${lab}</div><div class="amt">${val}</div><span class="pill">${pill}</span><div class="acts">${acts.map(a=>`<button class="act" data-do="${a[0]}"><span>${I(a[1])}</span>${a[2]}</button>`).join('')}</div></div>`;
const hdr2=t=>`<div class="head sm"><h1>${t}</h1></div>`;
const tiles=a=>`<div class="grid4">${a.map(t=>`<button class="tile" data-do="${t[0]}"><span>${I(t[1])}</span>${t[2]}</button>`).join('')}</div>`;
const sum=(L,k)=>L.reduce((a,l)=>a+l.sp[k],0);
const mine=()=>S.ledger.filter(l=>l.mine);
const swapRows=L=>rows(L.map(l=>({ic:'bolt',title:STATIONS[l.st].n,sub:l.t+' · '+U(l.amt),val:'+'+U(l.sp.rider)})));
const V={
rider:{
home(){const t=tier();return[hdr('Salamtel wallet',U(S.wallet),I('gift',14)+' '+U(S.bonus)+' bonus credit',[['pay','bolt','Pay swap'],['cash','down','Use bonus'],['tab:rew','users','Refer'],['tab:act','clock','History']]),
`<div><h2>Services</h2>${tiles([['pay','bolt','Pay swap'],['soon','qr','Scan QR'],['tab:rew','gift','Rewards'],['tab:rew','users','Refer'],['tab:act','clock','Activity'],['soon','wallet','Find agent'],['tab:rew','chart','Tier'],['soon','help','Help']])}</div>
<div class="card"><div class="row"><h2 style="margin:0">Your bonus rate</h2><span class="chip">${t[0]}</span></div><div class="rate"><div><span class="lbl">Per swap</span><b>${(S.rates.rider+t[2]).toFixed(2)}%</b></div><div><span class="lbl">Saved so far</span><b>${U(sum(mine(),'rider'))}</b></div><div><span class="lbl">Referrer</span><b>${S.user.ref||'None'}</b></div></div></div>
<div class="card"><div class="row"><h2 style="margin:0">Recent swaps</h2><button class="lbl" data-do="tab:act">See all</button></div>${swapRows(mine().slice(0,3))}</div>`]},
act:()=>[hdr2('Activity'),`<div class="card">${swapRows(mine())}</div>`],
rew(){const t=tier(),n=nextTier(),p=n?Math.min(100,(spent()-t[1])/(n[1]-t[1])*100):100;return[hdr2('Rewards'),
`<div class="card"><div class="lbl">Bonus credit</div><div class="amt" style="color:var(--bonus);margin:2px 0 10px">${U(S.bonus)}</div><button class="btn" data-do="cash">Move to Salamtel wallet</button></div>
<div class="card"><div class="row"><h2 style="margin:0">${t[0]} tier</h2><span class="lbl">${n?U(n[1]-spent())+' to '+n[0]:'Top tier'}</span></div><div class="bar" style="margin-top:12px"><i style="width:${p}%"></i></div></div>
<div class="card"><h2>Refer a rider</h2><p class="lbl">Share your code. When a friend signs up with it, you earn a share of their swaps.</p><div class="row" style="margin-top:12px"><b style="font-size:20px;letter-spacing:2px">${code()}</b><button class="chip" data-do="copy" style="display:flex;gap:6px;align-items:center">${I('copy',14)} Copy</button></div></div>
<div class="card"><h2>Where UGX 15,000 goes</h2>${splitHTML(split(15000,1),15000)}</div>`]}},
agent:{
home(){const L=S.ledger,ci=S.cashins.reduce((a,c)=>a+c.e,0);return[hdr('Float balance',U(S.float),I('wallet',14)+' Earned today '+U(sum(L,'agent')+ci),[['load','plus','Load rider'],['buyf','down','Buy float'],['tab:act','clock','Loads']]),
`<div class="card" id="lf"><h2>Load a rider</h2><label class="lbl" for="ph">Rider Salamtel number</label><input id="ph" type="tel" inputmode="numeric" placeholder="0752 000 000"><label class="lbl" for="am">Amount (UGX)</label><input id="am" type="number" inputmode="numeric" placeholder="20000"><button class="btn amber" data-do="send">Send float to rider</button><p class="lbl" style="margin-top:10px">You earn 0.8% per load plus ${S.rates.agent}% of every swap your riders pay.</p></div>
<div class="row" style="gap:12px"><div class="card" style="flex:1"><div class="lbl">Swap commission</div><h2 style="color:var(--bonus);margin:4px 0 0">${U(sum(L,'agent'))}</h2></div><div class="card" style="flex:1"><div class="lbl">Load commission</div><h2 style="color:var(--bonus);margin:4px 0 0">${U(ci)}</h2></div></div>`]},
act:()=>[hdr2('Loads'),`<div class="card">${rows(S.cashins.map(c=>({ic:'down',title:c.ph,sub:c.t,val:U(c.a)})))}</div>`]},
station:{
home(){const L=S.ledger.filter(l=>l.st===0);return[hdr(STATIONS[0].n,U(L.reduce((a,l)=>a+l.amt,0)),I('bolt',14)+' Commission '+U(sum(L,'station')),[['tab:act','clock','Payments'],['soon','qr','Show QR'],['soon','wallet','Payout']]),
`<div class="card"><h2>Latest payments</h2>${rows(L.slice(0,4).map(l=>({ic:'bolt',title:U(l.amt),sub:l.t+' · Salamtel',val:'+'+U(l.sp.station)})))}</div><p class="lbl center">Commission settles to your Salamtel wallet nightly.</p>`]},
act:()=>[hdr2('Payments'),`<div class="card">${rows(S.ledger.filter(l=>l.st===0).map(l=>({ic:'bolt',title:U(l.amt),sub:l.t+' · Salamtel',val:'+'+U(l.sp.station)})))}</div>`]},
admin:{
home(){const T={};S.ledger.forEach(l=>{for(const k in l.sp)T[k]=(T[k]||0)+l.sp[k]});return[hdr('Volume through VoltPay',U(S.ledger.reduce((a,l)=>a+l.amt,0)),S.ledger.length+' payments · pool '+S.pool+'%',[['tab:rates','sliders','Rates'],['reset','out','Reset demo']]),
`<div class="card"><h2>Paid out so far</h2>${rows(Object.keys(PARTY).map(k=>({ic:PARTY[k][0],title:PARTY[k][1],sub:'',val:U(T[k]||0)})))}</div>`]},
rates(){const R=S.rates,tot=Object.keys(R).reduce((a,k)=>a+R[k],0);return[hdr2('Bonus rates'),`<div class="card"><div class="stack">${Object.keys(R).concat('platform').map(k=>`<i style="flex:${k==='platform'?Math.max(0,S.pool-tot):R[k]};background:${PARTY[k][2]}"></i>`).join('')}</div>
<label class="row"><span>Total pool</span><b>${S.pool}%</b></label><input type="range" data-k="pool" min="2" max="12" step=".1" value="${S.pool}">
${Object.keys(R).map(k=>`<label class="row"><span>${PARTY[k][1]}</span><b>${R[k]}%</b></label><input type="range" data-k="${k}" min="0" max="4" step=".1" value="${R[k]}">`).join('')}
${tot>S.pool?'<p class="chip" style="background:#fde8eb;color:var(--red)">Shares exceed the pool. Raise the pool or lower a share.</p>':`<p class="lbl">Platform keeps ${(S.pool-tot).toFixed(1)}% of each swap.</p>`}</div>`]}}};
function me(){return[hdr2('Profile'),`<div class="card row"><div class="av" style="background:var(--tint);color:var(--teal)">${I('user')}</div><div style="flex:1"><b>${S.user.name}</b><div class="lbl">+256 ${S.user.phone}${S.user.ref?' · Referred by '+S.user.ref:''}</div></div></div>
<div class="card"><h2>Demo role</h2>${['rider','agent','station','admin'].map(r=>`<button class="opt ${S.role===r?'on':''}" data-do="role:${r}"><b style="text-transform:capitalize">${r}</b>${I('chev',18)}</button>`).join('')}</div>
<button class="btn ghost" data-do="out">${I('out',18)} Log out</button>`]}
function render(){save();if(!S.user)return auth(1);$('#auth').hidden=true;$('#app').hidden=false;seed();const v=V[S.role],pg=S.tab==='me'?me:(v[S.tab]||v.home);const[h,b]=pg();$('#app').innerHTML=h+`<div class="body">${b}</div>`;
const n=$('#nav');n.hidden=false;n.innerHTML=NAV[S.role].map(t=>`<button class="${S.tab===t[0]?'on':''}" data-do="tab:${t[0]}">${I(t[2])}${t[1]}</button>`).join('');
$$('#app input[type=range]').forEach(r=>r.oninput=()=>{const k=r.dataset.k;k==='pool'?S.pool=+r.value:S.rates[k]=+r.value;render()})}
const ACT={pay:()=>openPay(),soon:()=>toast('Arrives in the next patch.'),
cash(){if(S.bonus<1000)return toast('Bonus must reach UGX 1,000 to move.');S.wallet+=S.bonus;toast(U(S.bonus)+' moved to your wallet');S.bonus=0;render()},
copy(){try{navigator.clipboard.writeText(code())}catch(e){}toast('Code '+code()+' copied')},
load(){S.tab='home';render();$('#lf').scrollIntoView({behavior:'smooth'});$('#ph').focus()},
send(){const ph=$('#ph').value.trim(),a=+$('#am').value;if(ph.replace(/\D/g,'').length<9)return toast('Enter a valid rider number.');if(a<1000)return toast('Minimum load is UGX 1,000.');if(a>S.float)return toast('Not enough float. Buy more first.');S.float-=a;S.wallet+=a;S.cashins.unshift({ph,a,e:a*.008,t:now()});toast(U(a)+' sent to '+ph);render()},
buyf(){S.float+=500000;toast('Float topped up by UGX 500,000');render()},
reset(){S={...def(),user:S.user};render()},out(){S.user=null;S.tab='home';save();render()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b)return;const k=b.dataset.do;if(k.startsWith('tab:')){S.tab=k.slice(4);render();toTop()}else if(k.startsWith('role:')){S.role=k.slice(5);S.tab='home';render();toTop()}else if(ACT[k])ACT[k]()});
/* ---- Sign in ---- */
function auth(step,tmp){const a=$('#auth');a.hidden=false;$('#app').hidden=true;$('#nav').hidden=true;
a.innerHTML=`<div class="top"><div class="logo">${I('bolt',28)}</div><h1>Pay for battery swaps. Earn on every ride.</h1><p>Pay with Salamtel and get cashback on each swap.</p></div><div class="form">${step===1?`<h2>Sign in</h2><label class="lbl" for="nm">Your name</label><input id="nm" type="text" autocomplete="given-name" placeholder="e.g. Moses"><label class="lbl" for="pn">Salamtel number</label><input id="pn" type="tel" inputmode="numeric" placeholder="752 000 481"><button class="btn" id="a1">Send code</button>`:`<h2>Enter the code</h2><p class="lbl">We sent a 6-digit code to +256 ${tmp.phone}. Demo: any 6 digits work.</p><input id="otp" class="otp" type="tel" inputmode="numeric" maxlength="6" placeholder="••••••"><label class="lbl" for="rf">Referral code (optional)</label><input id="rf" type="text" placeholder="VP1234" autocapitalize="characters"><button class="btn amber" id="a2">Verify and start</button>`}</div>`;
a.querySelectorAll('input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')a.querySelector('.btn').click()});
if(step===1)$('#a1').onclick=()=>{const name=$('#nm').value.trim(),phone=$('#pn').value.replace(/\D/g,'').replace(/^0/,'');if(!name)return toast('Enter your name.');if(phone.length<9)return toast('Enter a valid Salamtel number.');auth(2,{name,phone})};
else $('#a2').onclick=()=>{const rf=$('#rf').value.trim().toUpperCase();if($('#otp').value.length<6)return toast('Enter the 6-digit code.');if(rf&&!/^VP\d{4}$/.test(rf))return toast('Check the referral code, or leave it empty.');S.user={...tmp,ref:rf};S.role='rider';S.tab='home';render()}}
/* ---- Payment sheet ---- */
const P={},useB=()=>P.bonus?Math.min(S.bonus,P.amt):0,close=()=>$('#sheet').classList.remove('open');
function openPay(){Object.assign(P,{step:1,st:0,amt:15000,bonus:false,pin:''});$('#sheet').classList.add('open');sheet()}
const splitHTML=(sp,a)=>`<div class="split">${Object.keys(PARTY).map(k=>{const v=sp[k]||0;return`<div class="s" style="--c:${PARTY[k][2]}"><span class="ib">${I(PARTY[k][0],18)}</span><span>${PARTY[k][1]}</span><b>${U(v)}</b><div class="bar"><i style="width:${Math.min(100,v/a*1000)}%"></i></div></div>`}).join('')}</div>`;
function sheet(){const p=$('#panel'),head=t=>`<div class="row" style="margin-bottom:8px"><h2 style="margin:0">${t}</h2><button id="x" aria-label="Close">${I('x')}</button></div>`;
if(P.step===1)p.innerHTML=`${head('Pay for a swap')}<p class="lbl">Choose station</p>${STATIONS.map((s,i)=>`<button class="opt ${P.st===i?'on':''}" data-st="${i}"><span><b>${s.n}</b></span><span class="lbl">${s.d}</span></button>`).join('')}
<p class="lbl" style="margin-top:14px">Amount</p><div class="chips">${[10000,15000,20000,25000].map(a=>`<button data-a="${a}" class="${P.amt===a?'on':''}">${a/1000}K</button>`).join('')}</div>
<label class="sw"><input type="checkbox" id="ub" ${P.bonus?'checked':''} ${S.bonus?'':'disabled'}><span>Use my ${U(S.bonus)} bonus credit</span></label><button class="btn" id="go">Review payment</button>`;
if(P.step===2){const sp=split(P.amt,1),pay=P.amt-useB();p.innerHTML=`${head('Review')}<div class="item"><div class="ib">${I('bolt')}</div><div><b>${STATIONS[P.st].n}</b><small>Battery swap</small></div><b>${U(P.amt)}</b></div>${useB()?`<div class="item"><div class="ib">${I('gift')}</div><div><b>Bonus credit used</b></div><b class="pos">-${U(useB())}</b></div>`:''}
<div class="item"><div class="ib">${I('wallet')}</div><div><b>You pay with Salamtel</b></div><b>${U(pay)}</b></div><p class="chip" style="margin:12px 0">You earn ${U(sp.rider)} back</p><p class="lbl">Everyone in the chain earns from this swap:</p>${splitHTML(sp,P.amt)}
<button class="btn amber" id="pay" style="margin-top:8px">Pay ${U(pay)} with Salamtel</button><button class="btn ghost" id="bk" style="margin-top:8px">Back</button>`}
if(P.step===3)p.innerHTML=`${head('Approve on Salamtel')}<div class="ussd">Salamtel Money<br>Pay <b>${U(P.amt-useB())}</b> to VoltPay (${STATIONS[P.st].n})?<br>Enter your PIN to confirm.</div><div class="pin">${[0,1,2,3].map(i=>`<i class="${i<P.pin.length?'f':''}"></i>`).join('')}</div><div class="keys">${[1,2,3,4,5,6,7,8,9,'x',0,'del'].map(k=>`<button data-k="${k}" aria-label="${k}">${k==='x'||k==='del'?I(k):k}</button>`).join('')}</div><p class="lbl center" style="margin-top:10px">Demo: any 4 digits work.</p>`;
if(P.step===4){p.innerHTML=`<div class="center"><div class="spin"></div><b>Confirming with Salamtel...</b><p class="lbl">Please keep this screen open.</p></div>`;setTimeout(done,1700)}
if(P.step===5){const e=S.ledger[0];p.innerHTML=`<div class="center"><div class="ok">${I('check',34)}</div><h2>Swap paid</h2><p class="lbl">${U(e.amt)} · ${STATIONS[e.st].n}</p><p class="chip" style="margin:8px 0">+${U(e.sp.rider)} bonus added</p></div>${splitHTML(e.sp,e.amt)}<button class="btn" id="dn" style="margin-top:8px">Done</button>`}
const q=s=>p.querySelector(s);
if(q('#x'))q('#x').onclick=close;if(q('#dn'))q('#dn').onclick=()=>{close();render()};
p.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{P.st=+b.dataset.st;sheet()});p.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{P.amt=+b.dataset.a;sheet()});
if(q('#ub'))q('#ub').onchange=e=>P.bonus=e.target.checked;
if(q('#go'))q('#go').onclick=()=>{P.step=2;sheet()};if(q('#bk'))q('#bk').onclick=()=>{P.step=1;sheet()};
if(q('#pay'))q('#pay').onclick=()=>{if(P.amt-useB()>S.wallet){close();return toast('Wallet too low. Ask an agent to load float.')}P.step=3;P.pin='';sheet()};
p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='del')P.pin=P.pin.slice(0,-1);else if(k==='x')P.pin='';else if(P.pin.length<4)P.pin+=k;if(P.pin.length===4)P.step=4;sheet()})}
function done(){const a=P.amt,u=useB(),sp=split(a,1);S.wallet-=a-u;S.bonus=S.bonus-u+sp.rider;S.ledger.unshift({st:P.st,amt:a,mine:true,t:now(),sp});P.step=5;save();sheet()}
$('#sheet').onclick=e=>{if(e.target.id==='sheet')close()};render();
