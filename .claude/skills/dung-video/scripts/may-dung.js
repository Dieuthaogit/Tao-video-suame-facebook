// Máy dựng: tính thời gian theo lời đọc, vẽ từng khung hình, ghép phụ đề chạy chữ.
const FPS=30,cv=document.getElementById('c'),c=cv.getContext('2d');
let tong=0;for(const s of CANH){s.b=tong;s.moc=[];let t=0.35;for(const l of s.loi){s.moc.push(t);t+=Math.max(1.5,l.split(/\s+/).length/3.7+0.35)}s.d=s.dai??t+0.45;tong+=s.d}
function ngat(tu,co,rong){c.font=`700 ${co}px ${FONT}`;const w=c.measureText(tu.join(' ')).width;if(w<=rong)return[tu];let tot=null,lech=1e9;for(let i=1;i<tu.length;i++){const a=c.measureText(tu.slice(0,i).join(' ')).width,b=c.measureText(tu.slice(i).join(' ')).width;if(Math.abs(a-b)<lech){lech=Math.abs(a-b);tot=i}}return[tu.slice(0,tot),tu.slice(tot)]}
function phude(s,t){if(!s.loi.length)return;let i=s.moc.length-1;while(i>0&&t<s.moc[i])i--;const l=s.loi[i],b=s.moc[i],e=(s.moc[i+1]??s.d-0.45)-0.3,tu=l.split(/\s+/),co=54,h=ngat(tu,co,860);
  c.font=`700 ${co}px ${FONT}`;const kc=c.measureText(' ').width,rong=Math.max(...h.map(x=>c.measureText(x.join(' ')).width)),cao=h.length*72+44,y0=(s.quay?1440:1385)-cao/2;
  hop(c,540-rong/2-44,y0,rong+88,cao,36,'#FFFDF8');const xong=kep((t-b)/(e-b))*tu.length;let k=0;
  h.forEach((d,n)=>{let x=540-c.measureText(d.join(' ')).width/2;for(const w of d){chu(c,w,x,y0+22+36+n*72,co,k<=xong?M.chu:'#B9B5B0',700,'left');x+=c.measureText(w).width+kc;k++}})}
const ANH=new Image();ANH.src='anh-chi-thao.jpg'; // ảnh chị Thảo, chỉ cắt khung tròn, không chỉnh mặt hay dáng
// ax, ay, ar: tâm và bán kính vùng lấy trên ảnh gốc 960x960
function anhtron(x,y,r,ax,ay,ar,vien,day){o(c,x,y,r+day,r+day,vien);c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.imageSmoothingQuality='high';c.drawImage(ANH,ax-ar,ay-ar,ar*2,ar*2,x-r,y-r,r*2,r*2);c.restore()}
function canhphim(s,t){let i=s.moc.length-1;while(i>0&&t<s.moc[i]-0.12)i--;const b=i?s.moc[i]-0.12:0,e=(s.moc[i+1]??s.d+0.12)-0.12;s.quay[i](c,t-b,(t-b)/(e-b),t);nang(c,s.b+t,s.dem===i?.2:.4);dauphim(c,s,t,s.b==0);chanphim(c,s.b+t);
  phude(s,t);if(s.luu){c.font=`700 30px ${FONT}`;const w=c.measureText(s.luu).width+50;hop(c,540-w/2,1546,w,54,27,'#FFFDF8');chu(c,s.luu,540,1574,30,M.chu,700)}}
function canh(s,t){if(s.quay)return canhphim(s,t);c.fillStyle=s.nen;c.fillRect(0,0,1080,1920);
  if(!s.ket)chu(c,KENH,540,150,36,M.chu,700);
  const p=nay((t+0.15)*2.6);
  if(s.ket){}
  else if(s.so){ve(c,540,250,p,()=>{o(c,0,0,50,50,M.san);chu(c,s.so,0,3,56,'#fff')});ve(c,540,365,p,()=>chu(c,s.tieu[0],0,0,s.tieu[0].length>23?62:72,M.chu));for(let i=0;i<4;i++)hop(c,540-172+i*88,432,76,12,6,i<s.so?M.san:'rgba(46,58,89,.18)')}
  else ve(c,540,330,p,()=>{if(s.khung)hop(c,-450,-135,900,270,56,M.vang);chu(c,s.tieu[0],0,-52,s.khung?100:70,M.chu);chu(c,s.tieu[1],0,52,s.khung?74:60,s.khung||s.nen=='#A8C9F2'?M.chu:M.tayXam)});
  s.ve(c,t,s.moc);
  c.beginPath();c.moveTo(0,1920);c.lineTo(0,1560);for(let x=0;x<=1080;x+=20)c.lineTo(x,1560+Math.sin(x/170+t*1.1)*16);c.lineTo(1080,1920);c.closePath();c.fillStyle=s.song;c.fill();
  phude(s,t);
  if(s.luu){c.font=`700 30px ${FONT}`;const w=c.measureText(s.luu).width+50;hop(c,540-w/2,1487,w,54,27,'#FFFDF8');chu(c,s.luu,540,1515,30,M.chu,700)}
  if(!s.ket)chu(c,CAU_CHAN,540,1645,42,s.song=='#6E7566'?M.kem:M.chu,700)}
function khung(T){let i=CANH.findIndex(s=>T<s.b+s.d);if(i<0)i=CANH.length-1;const s=CANH[i],t=T-s.b;
  if(CANH[0].quay){canh(s,t);return}
  if(i>0&&t<0.4){canh(CANH[i-1],CANH[i-1].d+t);c.save();c.beginPath();const q=em(t/0.4);c.arc(540,960,1150*q,0,7);c.clip();canh(s,t);c.restore()}else canh(s,t)}
async function nhac(){ // nhạc nền tự soạn, không vướng bản quyền
  const sr=48000,a=new OfflineAudioContext(2,Math.ceil(tong*sr),sr),g=a.createGain();g.gain.value=0.5;g.connect(a.destination);
  const not=(f,t,v,d,k='sine')=>{const x=a.createOscillator(),e=a.createGain();x.type=k;x.frequency.value=f;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+0.012);e.gain.exponentialRampToValueAtTime(0.0005,t+d);x.connect(e);e.connect(g);x.start(t);x.stop(t+d)};
  const hz=n=>440*2**((n-69)/12),hop4=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]],kieu=[0,2,3,2,1,2,3,1],n=0.36;
  for(let i=0;i*n<tong-1.5;i++){const h=hop4[Math.floor(i/8)%4],t=i*n;not(hz(h[kieu[i%8]]+12),t,0.16,1.3);not(hz(h[kieu[i%8]]+24),t,0.035,0.7);if(i%8==0)not(hz(h[0]-12),t,0.2,2.8,'triangle')}
  for(const s of CANH.slice(1)){not(880,s.b,0.1,0.25);not(1320,s.b+0.07,0.08,0.3)}
  g.gain.setValueAtTime(0.5,tong-1.8);g.gain.linearRampToValueAtTime(0,tong-0.05);
  const b=await a.startRendering(),L=b.getChannelData(0),R=b.getChannelData(1),v=new DataView(new ArrayBuffer(44+L.length*4)),s=(o,x)=>[...x].forEach((q,i)=>v.setUint8(o+i,q.charCodeAt()));
  s(0,'RIFF');v.setUint32(4,36+L.length*4,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,L.length*4,true);
  for(let i=0;i<L.length;i++){v.setInt16(44+i*4,kep(L[i],-1,1)*32000,true);v.setInt16(46+i*4,kep(R[i],-1,1)*32000,true)}return v.buffer}
(async()=>{await Promise.all([500,700,800].map(w=>document.fonts.load(`${w} 40px "Be Vietnam Pro"`,'Sữa mẹ ưởậ')));await document.fonts.ready;await ANH.decode();
  const h=location.hash;
  if(h.startsWith('#xem')){ // bảng kiểm: 12 khung
    const ds=h=='#xem=tat'?CANH.flatMap(s=>s.moc.length?s.moc.map((m,i)=>s.b+(s.moc[i+1]??s.d)-.25):[s.b+2.5]):h.slice(5).split(',').map(Number),k=document.createElement('canvas');k.width=1620;k.height=Math.ceil(ds.length/6)*480;const x=k.getContext('2d');ds.forEach((T,i)=>{khung(T<0?0:T);x.drawImage(cv,(i%6)*270,Math.floor(i/6)*480,270,480)});cv.replaceWith(k);document.title='xong '+tong;console.log('TONG '+tong+' canh '+ds.length)}
  else if(h=='#dung'){await fetch('/am',{method:'POST',body:await nhac()});const N=Math.round(tong*FPS);for(let i=0;i<N;i++){khung(i/FPS);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',0.93));await fetch('/khung',{method:'POST',body:b})}await fetch('/xong',{method:'POST',body:JSON.stringify({font:document.fonts.check('700 40px "Be Vietnam Pro"'),giay:tong,khung:N,canh:CANH.map(s=>[s.b,s.d])})})}
  else khung(1)})();
