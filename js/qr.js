/* ZingaPay js/qr.js: self-contained station QR encoder. Loaded in order from index.html (classic scripts share one scope). */
/* Minimal QR encoder: version 1, error correction M, byte mode (up to 14 characters). */
function qrMatrix(text){const data=[...new TextEncoder().encode(text)];if(data.length>14)return null;
const bits=[],put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push((v>>i)&1)};put(4,4);put(data.length,8);data.forEach(b=>put(b,8));put(0,Math.min(4,128-bits.length));while(bits.length%8)bits.push(0);
const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0xEC;cw.length<16;p=p===0xEC?0x11:0xEC)cw.push(p);
const ex=[],lg=[];let v=1;for(let i=0;i<255;i++){ex[i]=v;lg[v]=i;v<<=1;if(v&256)v^=0x11d}for(let i=255;i<512;i++)ex[i]=ex[i-255];const mul=(a,b)=>a&&b?ex[lg[a]+lg[b]]:0;
let g=[1];for(let i=0;i<10;i++){const n=Array(g.length+1).fill(0);g.forEach((c,j)=>{n[j]^=c;n[j+1]^=mul(c,ex[i])});g=n}
const ec=Array(10).fill(0);cw.forEach(b=>{const f=b^ec[0];ec.shift();ec.push(0);for(let j=0;j<10;j++)ec[j]^=mul(g[j+1],f)});
const all=cw.concat(ec),N=21,mk=()=>[...Array(N)].map(()=>Array(N).fill(0)),F=mk();let M=mk();
const sf=(x,y,d)=>{M[y][x]=d?1:0;F[y][x]=1};
const fin=(r0,c0)=>{for(let r=-1;r<=7;r++)for(let c=-1;c<=7;c++){const y=r0+r,x=c0+c;if(y<0||x<0||y>=N||x>=N)continue;sf(x,y,r>=0&&r<=6&&c>=0&&c<=6&&Math.max(Math.abs(r-3),Math.abs(c-3))!==2)}};
fin(0,0);fin(0,N-7);fin(N-7,0);for(let i=8;i<N-8;i++){sf(i,6,i%2===0);sf(6,i,i%2===0)}
const fmt=m=>{const d=m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>(b>>i)&1;
for(let i=0;i<=5;i++)sf(8,i,g(i));sf(8,7,g(6));sf(8,8,g(7));sf(7,8,g(8));for(let i=9;i<15;i++)sf(14-i,8,g(i));
for(let i=0;i<8;i++)sf(N-1-i,8,g(i));for(let i=8;i<15;i++)sf(8,N-15+i,g(i));sf(8,N-8,1)};
fmt(0);
const base=M.map(r=>r.slice());let k=0;for(let right=N-1;right>=1;right-=2){if(right===6)right=5;for(let vt=0;vt<N;vt++)for(let j=0;j<2;j++){const x=right-j,y=((right+1)&2)===0?N-1-vt:vt;if(!F[y][x]&&k<all.length*8){base[y][x]=(all[k>>3]>>(7-(k&7)))&1;k++}}}
const MK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
const pen=m=>{let s=0;const L=[];for(let i=0;i<N;i++){L.push(m[i].join(''));L.push(m.map(r=>r[i]).join(''))}
L.forEach(t=>{const r=t.match(/0{5,}|1{5,}/g)||[];r.forEach(x=>s+=x.length-2);for(const p of['10111010000','00001011101'])for(let i=0;i+11<=t.length;i++)if(t.substr(i,11)===p)s+=40});
for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const c=m[y][x];if(c===m[y][x+1]&&c===m[y+1][x]&&c===m[y+1][x+1])s+=3}
const d=m.flat().reduce((a,b)=>a+b,0);return s+(Math.ceil(Math.abs(d*20-N*N*10)/(N*N))-1)*10};
let best=null,bs=1e9;for(let m=0;m<8;m++){M=base.map(r=>r.slice());for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&MK[m](x,y))M[y][x]^=1;fmt(m);const p=pen(M);if(p<bs){bs=p;best=M.map(r=>r.slice())}}
return best}
function qrSVG(text){const m=qrMatrix(text);if(!m)return'<p class="lbl">Code too long to draw.</p>';const n=m.length+8;let d='';m.forEach((r,y)=>r.forEach((c,x)=>{if(c)d+=`M${x+4} ${y+4}h1v1h-1z`}));return`<svg viewBox="0 0 ${n} ${n}" width="100%" shape-rendering="crispEdges" role="img" aria-label="QR code ${esc(text)}"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
