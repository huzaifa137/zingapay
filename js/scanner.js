/* ZingaPay js/scanner.js: camera QR scanner. Loaded in order from index.html (classic scripts share one scope). */
/* ---- Camera QR scanner (Patch 8) ---- */
let CAM=null,CT=0;
function camStop(){CT++;if(!CAM)return;CAM.on=0;clearTimeout(CAM.h);CAM.stream.getTracks().forEach(k=>k.stop());const v=$('#cam');if(v)v.srcObject=null;CAM=null}
const camMsg=m=>{const e=$('#cm');if(e)e.textContent=m};
function loadQR(){return new Promise((ok,no)=>{if(window.jsQR)return ok();const s=document.createElement('script');s.src='vendor/jsQR.min.js';s.onload=ok;s.onerror=()=>no(new Error('qr'));document.head.appendChild(s)})}
/* Reads a QR from a video frame or an image. Uses the browser's own detector when it has one, otherwise jsQR (loaded the first time it is needed). */
async function decodeQR(src,w,h){if(window.BarcodeDetector){try{decodeQR.d=decodeQR.d||new BarcodeDetector({formats:['qr_code']});const r=await decodeQR.d.detect(src);return r.length?r[0].rawValue:null}catch(e){decodeQR.d=null}}
await loadQR();const c=decodeQR.c||(decodeQR.c=document.createElement('canvas')),x=c.getContext('2d',{willReadFrequently:true});c.width=w;c.height=h;x.drawImage(src,0,0,w,h);const im=x.getImageData(0,0,w,h),r=jsQR(im.data,w,h,{inversionAttempts:'attemptBoth'});return r?r.data:null}
const stationFrom=raw=>{const c=String(raw||'').trim().toUpperCase().replace(/^ZP:/,'');return STATIONS.findIndex(s=>s.c===c)};
function gotQR(raw){const i=stationFrom(raw);if(i<0){camMsg(tr('This QR code is not a ZingaPay station code.'));return 0}
camStop();P.st=i;P.bat=nb();P.step=1;try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}toast(tf('Station {0} found',STATIONS[i].c));sheet();return 1}
async function camStart(){const my=CT;
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return camMsg(tr('This browser cannot open the camera. Type the station code instead.'));
if(!window.isSecureContext)return camMsg(tr('The camera needs a secure (https) connection. Type the station code instead.'));
let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:PF.low?320:640},height:{ideal:PF.low?240:480}}})}
catch(e){return camMsg(tr(e&&e.name==='NotAllowedError'?'Camera permission was denied. Allow the camera in your browser settings, or type the station code.':e&&e.name==='NotFoundError'?'No camera was found on this phone. Type the station code instead.':'The camera could not start. Type the station code instead.'))}
const v=$('#cam');if(my!==CT||!v){stream.getTracks().forEach(k=>k.stop());return}
CAM={stream,on:1};v.srcObject=stream;try{await v.play()}catch(e){}camMsg(tr('Point your phone at the QR code on the station.'));
const W=PF.low?320:480,tick=async()=>{if(!CAM||!CAM.on)return;try{if(v.readyState>=2&&v.videoWidth){const s=Math.min(1,W/v.videoWidth),raw=await decodeQR(v,Math.round(v.videoWidth*s),Math.round(v.videoHeight*s));if(raw&&CAM&&CAM.on&&Date.now()>(CAM.mute||0)&&!gotQR(raw)&&CAM)CAM.mute=Date.now()+1800}}catch(e){}if(CAM&&CAM.on)CAM.h=setTimeout(tick,PF.low?400:200)};tick()}
async function scanFile(f){if(!f)return;camMsg(tr('Reading the photo...'));try{const bm=await createImageBitmap(f),s=Math.min(1,900/Math.max(bm.width,bm.height)),raw=await decodeQR(bm,Math.round(bm.width*s),Math.round(bm.height*s));if(bm.close)bm.close();if(!raw)return camMsg(tr('No QR code found in that photo. Try again or type the station code.'));gotQR(raw)}catch(e){camMsg(tr('That photo could not be read.'))}}
