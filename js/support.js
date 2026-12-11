/* ZingaPay js/support.js: Find agent data, Help and support, FAQ. Loaded in order from index.html (classic scripts share one scope). */
/* ---- Find agent data (demo places; real ones come from the backend later) ---- */
const FA={'Grace N.':{area:'Wandegeya',la:.3354,lo:32.5686,d:'0.6 km',h:[7,21]},'Ivan K.':{area:'Ntinda',la:.3530,lo:32.6160,d:'2.4 km',h:[8,20]},'Sarah A.':{area:'Kisementi',la:.3346,lo:32.5878,d:'3.7 km',h:[7,22]}};
const km=(a,b,c,d)=>{const r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,h=Math.sin(x/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const fmtPh=p=>String(p).replace(/(\d{3})(\d{3})(\d{3})$/,'$1 $2 $3');
/* ---- Help and support (Patch 8) ---- */
const TOPICS=['Payment pending','Payment failed','Wrong bonus or cashback','Battery problem','Float or wallet','Something else'];
const FAQ={rider:[
["How do I pay for a swap?","Tap Pay swap or Scan QR, choose the station and the amount, then approve the prompt on your phone with your Salamtel PIN."],
["My payment is pending. What do I do?","Open Activity, tap the payment and choose Check status. If it is not approved within 2 minutes it is cancelled and no money is taken."],
["A payment failed. Was I charged?","No. Failed and pending payments never take money. Only a payment with a receipt in Activity is paid."],
["How do I get my cashback?","Every paid swap adds bonus credit. Once it reaches {0} you can move it to your Salamtel wallet from Rewards.",U(1000)],
["How do tiers work?","Silver starts at {0} spent and Gold at {1}. Higher tiers earn more cashback on each swap.",U(TIERS[1][1]),U(TIERS[2][1])],
["How do I put money in my wallet?","Ask a ZingaPay agent to load float to your Salamtel number. Use Find agent to see who is nearby."],
["How do I refer a rider?","Share your referral code from Rewards. When a friend signs up with it, you earn a share of their swaps."]],
agent:[
["How do I load a rider?","On Home, enter the rider Salamtel number and the amount, then tap Send float to rider. You earn 0.8% on each load."],
["How do I get more float?","Tap Get float on Home. The float provider approves your request and the money is added to your float."],
["How do I get paid?","You earn commission on loads and on swaps by your riders. Tap Withdraw on Home to send your earnings to your Salamtel wallet. The minimum is {0}.",U(MINPAY)]],
station:[
["How do I get paid for swaps?","Riders pay through ZingaPay and your commission is added to your earnings. Tap Withdraw on Home to send it to your Salamtel wallet."],
["How do riders find my station?","Tap Show QR on Home and print it. Riders scan it with ZingaPay to pay for a swap here."],
["What is Reconcile?","At the end of the day count the batteries you issued and compare with ZingaPay. Any difference is sent to the admin."]]};
const FAQ_OFFICE=[["How do I switch demo roles?","Open Profile and choose a role under Demo role."],["Where do users report problems?","Riders, agents and station staff use Help and support. Admin sees their requests under Needs attention on Overview."]];
const faqs=()=>FAQ[S.role]||FAQ_OFFICE;
const contactRows=()=>{const c=[];if(SUPPORT.phone)c.push(`<a class="chip" href="tel:${esc(SUPPORT.phone)}">${tr('Call support')}</a>`);if(SUPPORT.whatsapp)c.push(`<a class="chip" href="https://wa.me/${esc(SUPPORT.whatsapp.replace(/\D/g,''))}" target="_blank" rel="noopener">WhatsApp</a>`);if(SUPPORT.email)c.push(`<a class="chip" href="mailto:${esc(SUPPORT.email)}">${tr('Email')}</a>`);return c.length?`<div class="row" style="gap:8px;justify-content:flex-start;flex-wrap:wrap;margin-top:12px">${c.join('')}</div>`:''};
