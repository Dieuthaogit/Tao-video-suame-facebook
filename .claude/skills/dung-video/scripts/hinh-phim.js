// Bộ hình kiểu phim hoạt hình: cảnh nền vẽ cọ, nắng chiều, nhân vật có nét viền. Dùng cùng bảng màu M trong hinh.js.
const VIEN='#5A463C',go1='#B98A5E',go2='#9A6D47';
let hat=7;const ng=()=>(hat=(hat*16807)%2147483647)/2147483647,ngk=(a,b)=>a+(b-a)*ng();
const kho={};
function tranh(ten,f){if(!kho[ten]){const k=document.createElement('canvas');k.width=1620;k.height=2880;const x=k.getContext('2d');x.scale(1.5,1.5);hat=ten.length*977+ten.charCodeAt(0);f(x);kho[ten]=k}return kho[ten]}
function doc(c,y0,y1,ds){const g=c.createLinearGradient(0,y0,0,y1);ds.forEach(([p,m])=>g.addColorStop(p,m));return g}
function quang(c,x,y,r,m1,m2='rgba(255,255,255,0)'){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,m1);g.addColorStop(1,m2);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function vien(c,w=5){net(c,VIEN,w)}
function duong(c,f,m,w=5){c.beginPath();f(c);if(m){c.fillStyle=m;c.fill()}if(w)vien(c,w)}
function may(c,x,y,s,m1,m2,m3){ // mây bông: lớp bóng, lớp thân, lớp nắng
  const b=[];for(let i=0;i<16;i++){const u=ngk(-1,1);b.push([x+u*230*s,y-ngk(0,1)*95*s*(1-u*u),ngk(38,78)*s])}
  for(const[X,Y,r]of b)o(c,X,Y+r*0.35,r*1.25,r*0.8,m1);for(const[X,Y,r]of b)o(c,X,Y,r,r*0.8,m2);for(const[X,Y,r]of b)o(c,X-r*0.15,Y-r*0.3,r*0.62,r*0.42,m3)}
function co(c,x0,x1,y0,y1,n,ms,cao=46){for(let i=0;i<n;i++){const y=y0+(y1-y0)*Math.sqrt(i/n),x=ngk(x0,x1),h=cao*(0.4+0.9*(y-y0)/(y1-y0+1))*ngk(.6,1.2);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+4,y-h*.6,x+ngk(-6,22),y-h);net(c,ms[Math.floor(ng()*ms.length)],ngk(2.5,6))}}
function troi(c,H){ // trời chiều, mặt trời, biển; H là đường chân trời
  c.fillStyle=doc(c,0,H,[[0,'#7FB0EC'],[.38,'#A8C9F2'],[.62,'#F3E6C6'],[.82,'#F9CF9A'],[1,'#F59A7C']]);c.fillRect(-50,-50,1180,H+60);
  quang(c,760,H-95,520,'rgba(255,244,200,.95)','rgba(255,226,160,0)');
  may(c,240,330,1.25,'#93B4E2','#E9EDF6','#FFFDF6');may(c,850,560,.95,'#E8A79A','#FBDDC8','#FFF6E2');may(c,330,H-330,.75,'#EFA58F','#FCD9BC','#FFF1D6');may(c,980,220,.7,'#93B4E2','#EEF1F7','#FFFDF6');
  o(c,760,H-95,62,62,'#FFFBE6');
  c.fillStyle=doc(c,H,H+420,[[0,'#F3B79A'],[.12,'#9FC0EA'],[1,'#5F92D3']]);c.fillRect(-50,H,1180,1920-H+50);
  for(let i=0;i<90;i++){const y=H+4+Math.pow(ng(),1.6)*330,r=(y-H)/330;c.globalAlpha=.75-.4*r;hop(c,760+ngk(-1,1)*(50+r*190)-20,y,ngk(18,90)*(0.5+r),3+4*r,3,'#FFF3CF')}
  c.globalAlpha=.5;for(let i=0;i<60;i++){const y=H+20+ng()*380;hop(c,ngk(-40,1080),y,ngk(30,130),3,2,'#DCE9FA')}c.globalAlpha=1}
function nha(c,x,y,s,cs=true){ve(c,x,y,s,()=>{
  duong(c,q=>q.rect(-150,-190,300,190),'#EADCC2',5);c.save();c.globalAlpha=.35;for(let i=1;i<7;i++){c.beginPath();c.moveTo(-150,-190+i*27);c.lineTo(150,-190+i*27);net(c,'#A98C68',3)}c.fillStyle='#8C7A78';c.fillRect(-150,-190,95,190);c.restore();
  duong(c,q=>{q.moveTo(-195,-175);q.lineTo(-10,-330);q.lineTo(195,-175);q.closePath()},'#E06A58',6);duong(c,q=>{q.moveTo(-195,-175);q.lineTo(-10,-330);q.lineTo(-45,-175);q.closePath()},'#C25446',0);
  duong(c,q=>q.rect(70,-330,38,80),'#C9A889',5);duong(c,q=>q.roundRect(-35,-125,70,125,[34,34,0,0]),go2,5);o(c,20,-58,5,5,'#FCE9A8');
  for(const X of[-105,85]){duong(c,q=>q.rect(X-28,-125,56,56),'#FFE9A0',5);c.beginPath();c.moveTo(X,-125);c.lineTo(X,-69);c.moveTo(X-28,-97);c.lineTo(X+28,-97);vien(c,4)}
  if(cs){quang(c,85,-97,90,'rgba(255,236,160,.75)','rgba(255,236,160,0)')}})}
const ngoaitroi=()=>tranh('ngoaitroi',c=>{troi(c,980);
  duong(c,q=>{q.moveTo(-50,1010);q.quadraticCurveTo(120,905,330,985);q.lineTo(330,1100);q.lineTo(-50,1100)},'#7E9A86',0);
  ve(c,110,930,.62,()=>{duong(c,q=>{q.moveTo(-34,0);q.lineTo(-22,-210);q.lineTo(22,-210);q.lineTo(34,0);q.closePath()},'#FCF8F2',5);for(const y of[-60,-140]){c.fillStyle='#F0705F';c.fillRect(-28+(-y)*.04,y-18,56+y*.08,36)}duong(c,q=>q.rect(-20,-250,40,40),'#FFE9A0',5);duong(c,q=>{q.moveTo(-30,-250);q.lineTo(0,-285);q.lineTo(30,-250);q.closePath()},'#D9574A',5);quang(c,0,-230,120,'rgba(255,240,170,.8)','rgba(255,240,170,0)')});
  c.beginPath();c.moveTo(-50,1130);c.bezierCurveTo(250,1040,520,1160,1130,1020);c.lineTo(1130,1970);c.lineTo(-50,1970);c.closePath();c.fillStyle=doc(c,1040,1920,[[0,'#C9CF86'],[.3,'#9DB072'],[1,'#5F7D5A']]);c.fill();
  c.beginPath();c.moveTo(560,1105);c.bezierCurveTo(420,1300,760,1500,420,1970);c.lineTo(840,1970);c.bezierCurveTo(960,1500,640,1300,625,1095);c.closePath();c.fillStyle='#E7D3A8';c.fill();
  nha(c,890,1095,.95);
  co(c,-40,1120,1130,1960,1500,['#AFC07A','#8FA768','#6F8E5E','#DDD890','#7C9A66'],62);
  c.beginPath();c.moveTo(585,1115);c.bezierCurveTo(470,1300,790,1500,500,1970);c.lineTo(760,1970);c.bezierCurveTo(890,1500,640,1300,612,1110);c.closePath();c.fillStyle='rgba(243,224,184,.85)';c.fill();
  for(let i=0;i<70;i++){const x=ngk(-20,1100),y=ngk(1250,1900);if(x>430&&x<880)continue;const r=ngk(5,12);for(let k=0;k<5;k++)o(c,x+Math.cos(k*1.26)*r,y+Math.sin(k*1.26)*r,r*.7,r*.7,i%3?'#FCF8F2':'#F0705F');o(c,x,y,r*.55,r*.55,'#E8D987')}});
function go(c,x,y,w,h,n,a,b){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=doc(c,y,y+h,[[0,a],[1,b]]);c.fillRect(x,y,w,h);c.globalAlpha=.28;for(let i=0;i<n;i++){const Y=y+ng()*h;c.beginPath();c.moveTo(x+ng()*w,Y);c.bezierCurveTo(x+w*.3,Y+ngk(-8,8),x+w*.6,Y+ngk(-8,8),x+ng()*w+80,Y);net(c,ng()>.5?'#C7A877':'#FFF6E0',ngk(1.5,4))}c.restore()}
function cuaso(c,x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(ngoaitroi(),0,330,1620,1500,x-30,y-20,w+60,(w+60)*1500/1620);c.restore();
  c.beginPath();c.rect(x,y,w,h);net(c,'#FCF8F2',30);c.beginPath();c.rect(x-14,y-14,w+28,h+28);vien(c,5);c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h*.45);c.lineTo(x+w,y+h*.45);net(c,'#FCF8F2',16);
  for(const d of[-1,1]){const X=d<0?x-60:x+w+60;duong(c,q=>{q.moveTo(X,y-70);q.lineTo(X-d*190,y-70);q.bezierCurveTo(X-d*170,y+h*.3,X-d*70,y+h*.55,X-d*50,y+h*.68);q.lineTo(X-d*85,y+h+60);q.lineTo(X,y+h+60);q.closePath()},'#FBF3E2',5);c.globalAlpha=.4;for(let i=1;i<4;i++){c.beginPath();c.moveTo(X-d*i*42,y-66);c.quadraticCurveTo(X-d*i*34,y+h*.35,X-d*i*13,y+h*.66);net(c,'#C7B08C',5)}c.globalAlpha=1;hop(c,X-(d>0?64:0),y+h*.66,64,20,8,'#F0705F')}
  c.beginPath();c.moveTo(x-110,y-76);c.lineTo(x+w+110,y-76);net(c,'#E8D987',16)}
const phong=()=>tranh('phong',c=>{ // phòng khách nhỏ, cửa sổ nhìn ra biển
  c.fillStyle=doc(c,0,1500,[[0,'#BCD6F5'],[.6,'#D9E8FA'],[1,'#C9DEF7']]);c.fillRect(0,0,1080,1920);c.globalAlpha=.18;for(let i=0;i<260;i++)o(c,ngk(0,1080),ngk(0,1400),ngk(20,90),ngk(8,26),ng()>.5?'#A8C9F2':'#FFFDF6',ngk(-.4,.4));c.globalAlpha=1;
  cuaso(c,250,300,580,640);
  go(c,0,1420,1080,500,45,'#F3E6CC','#E2CDA6');hop(c,-10,1385,1100,38,0,'#FCF8F2');c.beginPath();c.moveTo(0,1385);c.lineTo(1080,1385);vien(c,4);c.fillStyle='rgba(255,236,180,.35)';c.beginPath();c.moveTo(300,1420);c.lineTo(800,1420);c.lineTo(980,1920);c.lineTo(180,1920);c.fill();
  // kệ và chậu cây
  hop(c,20,1010,170,20,6,'#E8D987');duong(c,q=>{q.moveTo(60,930);q.lineTo(150,930);q.lineTo(138,1008);q.lineTo(72,1008);q.closePath()},'#F0705F',5);for(let i=0;i<9;i++)duong(c,q=>{const a=-2.7+i*.28;q.moveTo(105,930);q.quadraticCurveTo(105+Math.cos(a)*60-14,930+Math.sin(a)*90,105+Math.cos(a)*110,930+Math.sin(a)*130);q.quadraticCurveTo(105+Math.cos(a)*50+14,930+Math.sin(a)*60,105,930)},i%2?'#8FA768':'#6F8E5E',3);
  duong(c,q=>q.roundRect(905,180,130,165,8),'#FCF8F2',7);tim(c,970,268,1.1,'#F0705F');
  quang(c,540,600,800,'rgba(255,232,170,.38)','rgba(255,232,170,0)')});
const ban=()=>tranh('ban',c=>{ // mặt bàn gỗ cạnh cửa sổ, sổ tay mở
  c.fillStyle=doc(c,0,520,[[0,'#BCD6F5'],[1,'#D9E8FA']]);c.fillRect(0,0,1080,600);cuaso(c,300,-330,480,680);go(c,-10,470,1100,1460,110,'#F6EAD2','#E3CEA8');c.beginPath();c.moveTo(0,470);c.lineTo(1080,470);vien(c,6);
  c.fillStyle='rgba(255,238,185,.38)';c.beginPath();c.moveTo(330,470);c.lineTo(760,470);c.lineTo(1080,1750);c.lineTo(80,1750);c.fill();
  c.fillStyle='rgba(80,50,30,.28)';c.beginPath();c.roundRect(82,602,940,730,26);c.fill();
  duong(c,q=>q.roundRect(66,570,948,728,26),'#D9574A',6);duong(c,q=>q.roundRect(84,582,912,700,16),'#FFFBF0',4);
  c.fillStyle='rgba(180,150,110,.09)';for(let i=0;i<10;i++)c.fillRect(110,650+i*62,860,3);
  // cốc sữa và hoa
  o(c,922,505,82,26,'rgba(80,50,30,.25)');duong(c,q=>{q.moveTo(850,360);q.lineTo(990,360);q.lineTo(975,500);q.quadraticCurveTo(920,522,865,500);q.closePath()},'#A8C9F2',5);duong(c,q=>q.ellipse(920,360,70,20,0,0,7),'#FFFDF8',5);
  duong(c,q=>{q.moveTo(110,350);q.lineTo(210,350);q.quadraticCurveTo(235,440,205,510);q.lineTo(115,510);q.quadraticCurveTo(85,440,110,350)},'#FCF8F2',5);for(const[x,y,m]of[[90,230,'#F0705F'],[165,180,'#FCF8F2'],[235,245,'#E8D987'],[160,275,'#F0705F']]){c.beginPath();c.moveTo(160,350);c.quadraticCurveTo(160,300,x,y);net(c,'#6F8E5E',6);for(let k=0;k<6;k++)o(c,x+Math.cos(k*1.05)*24,y+Math.sin(k*1.05)*24,17,17,m);o(c,x,y,13,13,'#C98F3E')}});
const dem=()=>tranh('dem',c=>{c.drawImage(phong(),0,0,1080,1920);c.globalCompositeOperation='multiply';c.fillStyle='#8FA3D6';c.fillRect(0,0,1080,1920);c.globalCompositeOperation='source-over';
  c.save();c.beginPath();c.rect(265,315,550,610);c.clip();c.fillStyle=doc(c,300,940,[[0,'#3E5C97'],[.7,'#7FA3DC'],[1,'#B9CFEF']]);c.fillRect(250,300,580,640);for(let i=0;i<60;i++)o(c,ngk(250,830),ngk(300,800),ngk(1.5,4),ngk(1.5,4),'#FFF9DC');quang(c,690,440,190,'rgba(255,248,214,.85)','rgba(255,248,214,0)');o(c,690,440,54,54,'#FFFBE6');c.restore();
  c.beginPath();c.moveTo(540,300);c.lineTo(540,940);c.moveTo(250,588);c.lineTo(830,588);net(c,'#8C9CC4',16);
  quang(c,150,900,620,'rgba(255,214,130,.75)','rgba(255,214,130,0)');quang(c,540,1000,760,'rgba(255,220,150,.35)','rgba(255,220,150,0)')});
// Camera: đưa điểm (x,y) của tranh vào giữa màn hình với độ phóng z, trượt êm từ đầu tới cuối cảnh quay
function quay(c,k,a,b,f){k=kep(k);k=k*k*(3-2*k);const[x,y,z]=a.map((v,i)=>v+(b[i]-v)*k),w=540/z,h=960/z,X=kep(x,w,1080-w),Y=kep(y,h,1920-h);c.save();c.translate(540,960);c.scale(z,z);c.translate(-X,-Y);f();c.restore()}
const nen=(c,k)=>c.drawImage(k,0,0,1080,1920);
function nang(c,t,a=.55){ // hạt nắng bay và lớp nắng ấm phủ ngoài cùng
  for(let i=0;i<22;i++){const x=(i*197+t*22*(1+i%3))%1160-40,y=(i*331-t*30*(1+i%2)+4000)%1920;c.globalAlpha=(.25+.25*Math.sin(t*2+i))*a*1.6;o(c,x,y,4+i%4*2,4+i%4*2,'#FFF6CF')}c.globalAlpha=1;
  c.save();c.globalCompositeOperation='soft-light';const g=c.createLinearGradient(1080,0,0,1920);g.addColorStop(0,'rgba(255,238,170,'+a+')');g.addColorStop(1,'rgba(240,112,95,'+a*.35+')');c.fillStyle=g;c.fillRect(0,0,1080,1920);c.restore()}
function matphim(c,t,kieu){const chop=((t+1.6)%3.4)<.12;for(const d of[-1,1]){const x=d*46,y=-138;
  if(kieu=='cuoi'||kieu=='nhin'||chop){c.beginPath();if(kieu=='cuoi')c.arc(x,y+10,20,Math.PI*1.12,Math.PI*1.88);else c.arc(x,y-6,20,Math.PI*.12,Math.PI*.88);net(c,'#3F302B',6.5)}
  else{o(c,x,y,19,24,'#FFFDF8');o(c,x,y+1,15,21,'#7A5138');o(c,x,y-4,9,13,'#33231E');o(c,x,y+12,9,7,'#B98A5E');o(c,x-5,y-9,5,7,'#fff');o(c,x+6,y+9,3,3,'#fff');c.beginPath();c.moveTo(x-22,y-9);c.quadraticCurveTo(x,y-36,x+23,y-10);net(c,'#3F302B',7)}
  c.beginPath();if(kieu=='lo'){c.moveTo(x-d*20,y-54);c.lineTo(x+d*18,y-42)}else{c.moveTo(x-20,y-44);c.quadraticCurveTo(x,y-56,x+20,y-44)}net(c,'#5B4238',5.5)}}
// Mẹ tóc ngắn, áo kem, khăn choàng san hô, váy xanh. Gốc toạ độ ở cổ.
function mephim(c,x,y,s,t,{kieu='mo',om=false,bau=false,nga=0,gio=0,dem=false,kt=false}={}){ve(c,x,y+Math.sin(t*1.8)*3,s,()=>{const g=Math.sin(t*2.4)*gio;
  c.save();c.rotate(nga);duong(c,q=>{q.moveTo(-128,-175);q.bezierCurveTo(-150,-345,150,-345,130,-175);q.bezierCurveTo(140+g,-100,150+g*2,-60,128+g*2,-28);q.bezierCurveTo(60,-60,-60,-60,-122+g*2,-28);q.bezierCurveTo(-150+g,-70,-138,-110,-128,-175)},'#4E3B33',5);c.restore();
  // váy
  duong(c,q=>{q.moveTo(-118,300);q.bezierCurveTo(-150,480,-215+g*2,700,-235+g*4,860);q.quadraticCurveTo(0,905,235+g*5,850);q.bezierCurveTo(205+g*2,690,150,480,118,300);q.closePath()},'#8DB4E4',5);
  c.save();c.globalAlpha=.55;for(const[a,b]of[[-60,-120],[15,20],[75,140]]){c.beginPath();c.moveTo(a,330);c.quadraticCurveTo(a*1.4,600,b+g*4,850);net(c,'#6794CF',9)}c.restore();
  // cổ, áo kem
  duong(c,q=>{q.moveTo(-34,-60);q.lineTo(-36,20);q.lineTo(36,20);q.lineTo(34,-60)},M.daDam,4);
  duong(c,q=>{q.moveTo(-60,6);q.bezierCurveTo(-150,22,-180,70,-184,150);q.lineTo(-130,330);q.lineTo(130,330);q.lineTo(184,150);q.bezierCurveTo(180,70,150,22,60,6);q.quadraticCurveTo(0,52,-60,6)},'#FFF8EA',5);
  duong(c,q=>{q.moveTo(-62,2);q.lineTo(-8,48);q.lineTo(-52,74);q.lineTo(-92,20);q.closePath()},'#FFFDF6',4);duong(c,q=>{q.moveTo(62,2);q.lineTo(8,48);q.lineTo(52,74);q.lineTo(92,20);q.closePath()},'#FFFDF6',4);
  if(bau){duong(c,q=>{q.moveTo(-122,175);q.bezierCurveTo(-165,390,165,390,122,175)},'#FFF8EA',5);c.save();c.globalAlpha=.4;c.beginPath();c.moveTo(-95,300);c.quadraticCurveTo(0,372,100,290);net(c,'#D9BE94',14);c.restore()}
  // khăn choàng / áo khoác san hô
  for(const d of[-1,1]){duong(c,q=>{q.moveTo(d*70,10);q.bezierCurveTo(d*165,20,d*205,90,d*212,190);q.bezierCurveTo(d*218,290,d*190,350,d*150,372);q.lineTo(d*(bau?128:96),340);q.bezierCurveTo(d*140,220,d*120,110,d*70,10)},'#F0705F',5);c.save();c.globalAlpha=.5;c.beginPath();c.moveTo(d*182,120);c.quadraticCurveTo(d*200,230,d*165,330);net(c,'#C94F42',16);c.restore()}
  if(om)bephim(c,-6,205,.98,t);
  if(om||bau){const Y=bau?250:262;for(const d of[-1,1]){duong(c,q=>{q.moveTo(d*206,150);q.bezierCurveTo(d*245,250,d*200,Y+80,d*52,Y+58);q.lineTo(d*46,Y+8);q.bezierCurveTo(d*120,Y+10,d*150,Y-30,d*150,170)},'#F0705F',5);duong(c,q=>q.ellipse(d*30,Y+32,36,27,d*-.15,0,7),M.da,4);c.beginPath();c.moveTo(d*6,Y+24);c.lineTo(d*24,Y+26);c.moveTo(d*6,Y+36);c.lineTo(d*24,Y+38);net(c,'#D79B78',3)}}
  // đầu
  c.save();c.rotate(nga);
  duong(c,q=>{q.moveTo(-104,-190);q.bezierCurveTo(-108,-100,-70,-52,0,-34);q.bezierCurveTo(70,-52,108,-100,104,-190);q.bezierCurveTo(90,-290,-90,-290,-104,-190)},dem?'#F7CDA8':M.da,5);
  c.save();c.globalAlpha=.55;quang(c,-66,-96,30,'#F58F7C','rgba(245,143,124,0)');quang(c,66,-96,30,'#F58F7C','rgba(245,143,124,0)');c.restore();
  matphim(c,t,kieu);c.beginPath();c.moveTo(2,-108);c.quadraticCurveTo(9,-100,1,-97);net(c,'#D08F6E',4);
  c.beginPath();if(kieu=='lo'){c.moveTo(-13,-68);c.quadraticCurveTo(0,-77,13,-68);net(c,'#A8483B',5)}else if(kieu=='cuoi'){c.moveTo(-23,-80);c.quadraticCurveTo(0,-48,23,-80);c.closePath();c.fillStyle='#C2554A';c.fill();net(c,'#8E3D33',4)}else{c.moveTo(-18,-76);c.quadraticCurveTo(0,-62,18,-76);net(c,'#A8483B',5)}
  if(kt){duong(c,q=>{q.moveTo(-74,-112);q.quadraticCurveTo(0,-128,74,-112);q.lineTo(62,-56);q.quadraticCurveTo(0,-26,-62,-56);q.closePath()},"#BFD9F7",4);for(const i of[-88,-68]){c.beginPath();c.moveTo(-64,i);c.quadraticCurveTo(0,i+10,64,i);net(c,"#8DB4E4",3)}for(const d of[-1,1]){c.beginPath();c.moveTo(d*74,-108);c.lineTo(d*102,-132);net(c,"#8DB4E4",4)}}
  // mái
  duong(c,q=>{q.moveTo(-116,-130+g);q.bezierCurveTo(-138,-330,138,-330,118,-130+g);q.bezierCurveTo(108,-170,98,-200,86,-222);q.quadraticCurveTo(80,-196,64,-184);q.quadraticCurveTo(62,-212,44,-232);q.quadraticCurveTo(24,-194,-14,-182);q.quadraticCurveTo(-4,-208,-10,-228);q.quadraticCurveTo(-40,-190,-74,-180);q.quadraticCurveTo(-66,-200,-70,-218);q.bezierCurveTo(-96,-190,-108,-160,-116,-130+g)},'#5D473D',5);
  c.save();c.globalAlpha=.65;c.beginPath();c.moveTo(-72,-258);c.quadraticCurveTo(0,-292,74,-256);net(c,'#8E7160',11);c.restore();c.restore()})}
function bephim(c,x,y,s,t){ve(c,x,y,s,()=>{const n=Math.sin(t*2)*2;
  duong(c,q=>{q.moveTo(-50,-64-n);q.bezierCurveTo(60,-108-n,190,-70,196,4);q.bezierCurveTo(186,72,40,94,-50,66);q.closePath()},'#FFFDF6',5);
  c.save();c.globalAlpha=.8;for(const i of[40,96,150]){c.beginPath();c.moveTo(i,-80+i*.13);c.quadraticCurveTo(i+30,0,i-8,78-i*.1);net(c,M.vang,8)}c.restore();
  duong(c,q=>q.ellipse(-68,0,70,66,0,0,7),M.da,5);duong(c,q=>{q.moveTo(-137,8);q.bezierCurveTo(-146,-84,-20,-96,-4,-26);q.quadraticCurveTo(-34,-46,-58,-42);q.quadraticCurveTo(-112,-38,-137,8)},'#5D473D',4);
  c.save();c.translate(-66,12);for(const d of[-1,1]){c.beginPath();c.arc(d*23,-4,11,.12*Math.PI,.88*Math.PI);net(c,'#3F302B',4.5);c.globalAlpha=.6;quang(c,d*36,14,17,'#F58F7C','rgba(245,143,124,0)');c.globalAlpha=1}c.beginPath();c.arc(0,15,8,.1*Math.PI,.9*Math.PI);net(c,'#A8483B',4);c.restore()},-.16)}
function bant(c,s,x,y,co,m,p=1,mv='rgba(255,253,248,.95)'){ve(c,x,y,nay(p),()=>{c.font=`800 ${co}px ${FONT}`;c.lineJoin='round';c.lineWidth=co*.26;c.strokeStyle=mv;c.textAlign='center';c.textBaseline='middle';c.strokeText(s,0,0);chu(c,s,0,0,co,m)})}
// Tiêu đề cố định trên nền kem: số thứ tự, tên ý, vạch tiến độ. Chân video: sóng vàng, câu thương hiệu, tên chị.
function dauphim(c,s,t,dau){if(!s.tieu)return;const p=dau?1:nay((t+.12)*3);ve(c,540,205,p,()=>{c.save();c.shadowColor='rgba(90,70,60,.28)';c.shadowBlur=24;c.shadowOffsetY=8;hop(c,-490,-110,980,220,54,'#FCF8F2');c.restore();
  if(s.so){let co=66;c.font=`800 ${co}px ${FONT}`;const w=c.measureText(s.tieu[0]).width;co=Math.min(co,co*760/w);o(c,-405,0,58,58,M.san);chu(c,s.so,-405,4,68,'#fff');chu(c,s.tieu[0],-318,-18,co,M.chu,800,'left');for(let i=0;i<4;i++)hop(c,-318+i*96,44,82,13,6,i<s.so?M.san:'#E7D9C1')}
  else{const vua=(x,co)=>{c.font=`800 ${co}px ${FONT}`;return Math.min(co,co*900/c.measureText(x).width)};chu(c,s.tieu[0],0,s.to?-32:-42,vua(s.tieu[0],s.to?84:62),s.to?M.san:M.chu);chu(c,s.tieu[1],0,s.to?54:40,vua(s.tieu[1],s.to?62:58),s.to?M.chu:M.tayXam)}})}
function chanphim(c,T){c.beginPath();c.moveTo(0,1920);c.lineTo(0,1620);for(let x=0;x<=1080;x+=20)c.lineTo(x,1620+Math.sin(x/170+T*1.1)*14);c.lineTo(1080,1920);c.closePath();c.fillStyle=M.vang;c.fill();chu(c,CAU_CHAN,540,1695,44,M.chu,700);chu(c,KENH,540,1757,34,M.tayXam,700)}
