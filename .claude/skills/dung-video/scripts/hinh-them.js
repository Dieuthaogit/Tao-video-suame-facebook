// Đạo cụ và nhân vật dùng thêm cho loạt 7 video tuần 1. Toạ độ tính trên khung 1080x1920.
// Bé nhìn thẳng. kieu: ngu, mo, doi, khoc, no, cuoi. Gốc toạ độ ở giữa mặt.
function bemat(c,x,y,s,t,kieu='ngu',nga=0){ve(c,x,y+Math.sin(t*2)*4,s,()=>{
  duong(c,q=>q.ellipse(0,300,205,210,0,0,7),'#FFFDF6',6);c.save();c.beginPath();c.ellipse(0,300,202,207,0,0,7);c.clip();for(const i of[-120,-40,40,120]){c.beginPath();c.moveTo(i,90);c.quadraticCurveTo(i*1.3,300,i,520);net(c,M.vang,12)}c.restore();
  c.save();c.rotate(nga+(kieu=='doi'?Math.sin(t*2.6)*.09:0));
  for(const d of[-1,1])duong(c,q=>q.ellipse(d*152,10,26,34,0,0,7),M.daDam,5);
  duong(c,q=>q.ellipse(0,0,156,150,0,0,7),M.da,6);
  duong(c,q=>{q.moveTo(-148,-46);q.bezierCurveTo(-130,-190,130,-190,148,-46);q.quadraticCurveTo(90,-96,30,-92);q.quadraticCurveTo(4,-60,-20,-92);q.quadraticCurveTo(-90,-96,-148,-46)},'#5D473D',5);
  c.save();c.globalAlpha=.7;for(const d of[-1,1])quang(c,d*92,48,42,'#F58F7C','rgba(245,143,124,0)');c.restore();
  const chop=((t+1)%3)<.12;
  for(const d of[-1,1]){const X=d*58;
    if(kieu=='khoc'){c.beginPath();c.moveTo(X-d*-22,-18);c.lineTo(X-d*16,0);c.lineTo(X-d*-22,16);net(c,'#3F302B',7)}
    else if(kieu=='cuoi'){c.beginPath();c.arc(X,12,22,Math.PI*1.12,Math.PI*1.88);net(c,'#3F302B',8)}
    else if(kieu=='ngu'||kieu=='no'||chop){c.beginPath();c.arc(X,-6,22,Math.PI*.12,Math.PI*.88);net(c,'#3F302B',8)}
    else{o(c,X,0,21,26,'#33231E');o(c,X-6,-9,7,9,'#fff');o(c,X+7,9,4,4,'#fff')}
    if(kieu=='khoc'){const q=(t*1.1+(d>0?.5:0))%1;c.globalAlpha=1-q;giot(c,d*(96+q*18),30+q*110,.42);c.globalAlpha=1}}
  if(kieu=='khoc'||kieu=='doi'){const m=kieu=='khoc'?1+.12*Math.sin(t*14):.72+.16*Math.sin(t*5);duong(c,q=>q.ellipse(0,72,36*(kieu=='khoc'?1.15:.8),32*m,0,0,7),'#A8483B',5);o(c,0,72+15*m,20,11*m,'#F58F7C')}
  else{c.beginPath();if(kieu=='cuoi'){c.moveTo(-30,56);c.quadraticCurveTo(0,96,30,56);c.closePath();c.fillStyle='#C2554A';c.fill()}else c.arc(0,54,14,.1*Math.PI,.9*Math.PI);net(c,'#A8483B',6)}
  c.restore();
  if(kieu=='doi'){const g=Math.sin(t*3)*8;duong(c,q=>q.ellipse(104+g,112,46,42,0,0,7),M.da,5);for(let i=0;i<3;i++){c.beginPath();c.arc(76+g+i*22,100,10,.1*Math.PI,.9*Math.PI);net(c,'#D79B78',4)}}
  if(kieu=='no')for(const d of[-1,1]){ve(c,d*205,215+Math.sin(t*1.6)*4,1,()=>{for(let i=-2;i<3;i++)duong(c,q=>q.ellipse(i*17,-30+Math.abs(i)*7,10,24,i*.2,0,7),M.da,4);o(c,0,2,36,32,M.da);c.beginPath();c.arc(0,2,36,.05*Math.PI,.95*Math.PI);vien(c,4)},d*.5)}
})}
// Da kề da: bé nằm sấp trên ngực mẹ, đắp chăn
function dakeda(c,x,y,s,t,kieu='nhin'){mephim(c,x,y,s,t,{kieu,nga:.1});ve(c,x,y+Math.sin(t*1.8)*3,s,()=>{
  duong(c,q=>{q.moveTo(-70,8);q.quadraticCurveTo(-120,90,-110,170);q.lineTo(110,170);q.quadraticCurveTo(120,90,70,8);q.quadraticCurveTo(0,50,-70,8)},M.da,0);
  ve(c,16,112,1,()=>{duong(c,q=>q.ellipse(0,0,76,70,0,0,7),M.da,5);duong(c,q=>{q.moveTo(-72,-20);q.bezierCurveTo(-50,-98,72,-92,76,6);q.quadraticCurveTo(40,-34,4,-34);q.quadraticCurveTo(-40,-38,-72,-20)},'#5D473D',4);
    for(const d of[-1,1]){c.beginPath();c.arc(-14+d*25,4,11,.12*Math.PI,.88*Math.PI);net(c,'#3F302B',4.5);c.globalAlpha=.6;quang(c,-14+d*38,22,18,'#F58F7C','rgba(245,143,124,0)');c.globalAlpha=1}c.beginPath();c.arc(-14,24,8,.1*Math.PI,.9*Math.PI);net(c,'#A8483B',4)},-.12);
  duong(c,q=>{q.moveTo(-222,190);q.bezierCurveTo(-150,120,-90,176,0,172);q.bezierCurveTo(90,176,160,120,222,190);q.bezierCurveTo(240,300,215,420,190,470);q.quadraticCurveTo(0,510,-190,470);q.bezierCurveTo(-215,420,-240,300,-222,190)},'#A8C9F2',5);
  c.save();c.globalAlpha=.7;for(const[a,b]of[[-130,250],[-40,400],[60,230],[140,380],[-150,420],[30,460]])tim(c,a,b,.42,'#FFFDF8');c.restore();
  for(const d of[-1,1]){duong(c,q=>{q.moveTo(d*212,170);q.bezierCurveTo(d*250,270,d*200,340,d*70,318);q.lineTo(d*66,268);q.bezierCurveTo(d*130,272,d*160,230,d*158,184)},'#F0705F',5);duong(c,q=>q.ellipse(d*48,292,36,27,d*-.15,0,7),M.da,4)}})}
// Người lớn tóc ngắn: bố (áo xanh), bác sĩ (bs:true, áo trắng, ống nghe). Gốc ở cổ.
function bophim(c,x,y,s,t,{kieu='mo',om=false,bs=false,nga=0,toc='#4A3830'}={}){const ao=bs?'#FFFDF8':'#8DB4E4',dam=bs?'#D9DFE6':'#6794CF';ve(c,x,y+Math.sin(t*1.7+1)*3,s,()=>{
  duong(c,q=>{q.moveTo(-130,330);q.lineTo(-150,900);q.lineTo(150,900);q.lineTo(130,330);q.closePath()},bs?'#A8C9F2':'#C9A889',5);
  duong(c,q=>{q.moveTo(-38,-60);q.lineTo(-42,24);q.lineTo(42,24);q.lineTo(38,-60)},M.daDam,4);
  duong(c,q=>{q.moveTo(-64,4);q.bezierCurveTo(-190,24,-226,70,-226,190);const h=bs?560:360;q.lineTo(-170,h);q.lineTo(170,h);q.lineTo(226,190);q.bezierCurveTo(226,70,190,24,64,4);q.quadraticCurveTo(0,60,-64,4)},ao,5);
  if(bs){duong(c,q=>{q.moveTo(-50,14);q.lineTo(0,130);q.lineTo(50,14);q.quadraticCurveTo(0,56,-50,14)},'#A8C9F2',4);c.beginPath();c.moveTo(0,130);c.lineTo(0,556);vien(c,4);c.beginPath();c.moveTo(-62,20);c.bezierCurveTo(-80,150,-60,190,-46,205);c.moveTo(62,20);c.bezierCurveTo(90,130,84,190,70,240);net(c,M.xam,9);duong(c,q=>q.ellipse(70,256,20,20,0,0,7),M.san,4);hop(c,-128,190,64,10,4,M.san)}
  else duong(c,q=>{q.moveTo(-64,4);q.lineTo(-14,58);q.lineTo(-58,84);q.closePath();q.moveTo(64,4);q.lineTo(14,58);q.lineTo(58,84);q.closePath()},'#A8C9F2',4);
  if(om)bephim(c,-6,205,.98,t);
  for(const d of[-1,1]){if(om){duong(c,q=>{q.moveTo(d*222,160);q.bezierCurveTo(d*262,260,d*200,342,d*52,320);q.lineTo(d*46,270);q.bezierCurveTo(d*120,272,d*150,230,d*158,180)},ao,5);duong(c,q=>q.ellipse(d*30,294,38,28,d*-.15,0,7),M.da,4)}
    else{duong(c,q=>{q.moveTo(d*222,150);q.bezierCurveTo(d*250,260,d*246,360,d*232,430);q.lineTo(d*176,430);q.lineTo(d*160,190)},ao,5);duong(c,q=>q.ellipse(d*204,452,30,34,0,0,7),M.da,4)}}
  c.save();c.rotate(nga);for(const d of[-1,1])duong(c,q=>q.ellipse(d*106,-140,18,26,0,0,7),M.daDam,4);
  duong(c,q=>{q.moveTo(-106,-190);q.bezierCurveTo(-110,-90,-72,-44,0,-30);q.bezierCurveTo(72,-44,110,-90,106,-190);q.bezierCurveTo(90,-290,-90,-290,-106,-190)},M.da,5);
  c.save();c.globalAlpha=.4;quang(c,-66,-92,28,'#F58F7C','rgba(245,143,124,0)');quang(c,66,-92,28,'#F58F7C','rgba(245,143,124,0)');c.restore();
  matphim(c,t+.9,kieu);c.beginPath();c.moveTo(2,-108);c.quadraticCurveTo(10,-98,0,-95);net(c,'#D08F6E',4);
  c.beginPath();if(kieu=='cuoi'){c.moveTo(-23,-78);c.quadraticCurveTo(0,-46,23,-78);c.closePath();c.fillStyle='#C2554A';c.fill()}else{c.moveTo(-18,-72);c.quadraticCurveTo(0,-59,18,-72)}net(c,'#A8483B',5);
  duong(c,q=>{q.moveTo(-114,-150);q.bezierCurveTo(-140,-330,140,-340,114,-150);q.bezierCurveTo(106,-196,96,-210,84,-218);q.quadraticCurveTo(20,-196,-50,-232);q.quadraticCurveTo(-92,-206,-114,-150)},toc,5);
  if(bs)for(const d of[-1,1]){c.beginPath();c.arc(d*46,-136,33,0,7);net(c,'#5A463C',5)}
  c.restore()})}
function dongho(c,x,y,r,t,{vung=0,toc=1}={}){ve(c,x,y,1,()=>{o(c,10,18,r+16,r+16,'rgba(80,50,30,.22)');duong(c,q=>q.arc(0,0,r+16,0,7),M.san,6);duong(c,q=>q.arc(0,0,r-6,0,7),'#FFFDF8',4);
  if(vung){c.beginPath();c.moveTo(0,0);c.arc(0,0,r-14,-Math.PI/2,-Math.PI/2+vung*Math.PI*2);c.closePath();c.fillStyle='rgba(232,217,135,.95)';c.fill()}
  for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(Math.cos(a)*(r-24),Math.sin(a)*(r-24));c.lineTo(Math.cos(a)*(r-(i%3?38:56)),Math.sin(a)*(r-(i%3?38:56)));net(c,M.chu,i%3?6:11)}
  const a=vung?vung*Math.PI*2:t*toc,b=vung?0:a/12;for(const[g,l,w]of[[b+(vung?vung*.52:1),.48,16],[a,.72,10]]){c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(g)*r*l,-Math.cos(g)*r*l);net(c,M.chu,w)}o(c,0,0,16,16,M.san)})}
function coc(c,x,y,s,t){ve(c,x,y,s,()=>{o(c,0,172,120,22,'rgba(80,50,30,.22)');c.beginPath();c.moveTo(-88,-60);c.lineTo(-72,160);c.lineTo(72,160);c.lineTo(88,-60);c.closePath();c.fillStyle='#8DBDF2';c.fill();o(c,0,-60+Math.sin(t*3)*2,88,18,'#CFE4FB');duong(c,q=>{q.moveTo(-104,-160);q.lineTo(-76,168);q.lineTo(76,168);q.lineTo(104,-160)},'rgba(255,255,255,.25)',7);duong(c,q=>q.ellipse(0,-160,104,20,0,0,7),'rgba(255,255,255,.5)',6);c.beginPath();c.moveTo(-68,-30);c.lineTo(-58,100);net(c,'rgba(255,255,255,.85)',10)})}
function cam(c,x,y,r,p){ve(c,x,y,nay(p),()=>{c.beginPath();c.arc(0,0,r,0,7);net(c,'#fff',r*.34);c.beginPath();c.moveTo(-r*.7,-r*.7);c.lineTo(r*.7,r*.7);net(c,'#fff',r*.34);c.beginPath();c.arc(0,0,r,0,7);net(c,'#D9574A',r*.2);c.beginPath();c.moveTo(-r*.7,-r*.7);c.lineTo(r*.7,r*.7);net(c,'#D9574A',r*.2)})}
function tich(c,x,y,r,p){ve(c,x,y,nay(p),()=>{o(c,0,0,r*1.14,r*1.14,'#FFFDF8');o(c,0,0,r,r,'#6F8E5E');c.beginPath();c.moveTo(-r*.45,0);c.lineTo(-r*.1,r*.36);c.lineTo(r*.5,-r*.36);net(c,'#fff',r*.22)})}
function ta(c,x,y,s,uot=true){ve(c,x,y,s,()=>{duong(c,q=>{q.moveTo(-100,-64);q.quadraticCurveTo(0,-44,100,-64);q.lineTo(96,-6);q.quadraticCurveTo(44,6,38,70);q.quadraticCurveTo(0,86,-38,70);q.quadraticCurveTo(-44,6,-96,-6);q.closePath()},'#FFFDF8',6);if(uot)o(c,0,22,28,36,'#BFD9F7');for(const d of[-1,1])hop(c,d*76-20,-50,40,22,8,M.san)})}
function tuisua(c,x,y,s,ten,{da=false,nhanNho=''}={}){ve(c,x,y,s,()=>{o(c,0,168,108,18,'rgba(80,50,30,.2)');duong(c,q=>q.roundRect(-100,-170,200,336,26),'rgba(255,255,255,.92)',6);c.save();c.beginPath();c.roundRect(-94,-40,188,200,22);c.fillStyle=da?'#EAF3FF':'#FFF3D6';c.fill();c.restore();hop(c,-100,-146,200,18,4,M.san);c.beginPath();c.moveTo(-100,-112);c.lineTo(100,-112);net(c,'#D9CDB8',5);if(ten){hop(c,-80,-22,160,nhanNho?120:84,16,'#FFFDF8');chu(c,ten,0,22,44,M.chu);if(nhanNho)chu(c,nhanNho,0,66,28,M.tayXam,700)}if(da)for(const[a,b]of[[-60,120],[52,126],[70,-60],[-66,-66]])sao(c,a,b,.32)})}
function sao(c,x,y,s,m='#7FA8DC'){ve(c,x,y,s,()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*60,Math.sin(a)*60);c.moveTo(Math.cos(a+.3)*42,Math.sin(a+.3)*42);c.lineTo(Math.cos(a)*30,Math.sin(a)*30);c.lineTo(Math.cos(a-.3)*42,Math.sin(a-.3)*42);net(c,m,11)}})}
// Tủ lạnh 2 cửa đang mở. Gốc ở giữa thân tủ, cao 900.
function tulanh(c,x,y,s,f){ve(c,x,y,s,()=>{o(c,0,470,360,34,'rgba(80,50,30,.25)');duong(c,q=>q.roundRect(-270,-450,540,905,34),'#F4F7FA',7);
  duong(c,q=>q.roundRect(-238,-420,476,250,18),'#CFE2F8',5);for(let i=0;i<16;i++)o(c,-222+i*30,-412+(i%3)*4,22,15,'#fff');sao(c,-180,-220,.45,'#fff');sao(c,190,-330,.4,'#fff');
  duong(c,q=>q.roundRect(-238,-138,476,555,18),'#EAF3FF',5);quang(c,0,-60,260,'rgba(255,248,214,.9)','rgba(255,248,214,0)');for(const Y of[70,250]){c.beginPath();c.moveTo(-234,Y);c.lineTo(234,Y);net(c,'#A8C9F2',12)}
  duong(c,q=>{q.moveTo(270,-140);q.lineTo(430,-90);q.lineTo(430,450);q.lineTo(270,420);q.closePath()},'#FFFDF8',6);for(const Y of[120,330]){duong(c,q=>{q.moveTo(284,Y);q.lineTo(420,Y+24);q.lineTo(420,Y+64);q.lineTo(284,Y+38);q.closePath()},'#A8C9F2',4)}f&&f()})}
function nhietke(c,x,y,s,p,ten,m=M.san){ve(c,x,y,s,()=>{duong(c,q=>{q.roundRect(-34,-230,68,360,34)},'#FFFDF8',6);duong(c,q=>q.arc(0,150,62,0,7),m,6);const h=300*kep(p);hop(c,-14,110-h,28,h+30,14,m);for(let i=0;i<6;i++){c.beginPath();c.moveTo(46,-190+i*52);c.lineTo(i%2?62:74,-190+i*52);net(c,M.chu,6)}if(ten)chu(c,ten,0,268,46,M.chu)})}
function vikhuan(c,x,y,s,t,m='#8FA768'){ve(c,x,y+Math.sin(t*3+x)*8,s,()=>{for(let i=0;i<9;i++){const a=i*.698+Math.sin(t*2)*.08;c.beginPath();c.moveTo(Math.cos(a)*44,Math.sin(a)*44);c.lineTo(Math.cos(a)*72,Math.sin(a)*72);net(c,VIEN,12);net(c,m,7);o(c,Math.cos(a)*74,Math.sin(a)*74,9,9,m)}duong(c,q=>q.ellipse(0,0,52,48,0,0,7),m,5);for(const d of[-1,1]){o(c,d*18,-6,10,12,'#fff');o(c,d*16,-4,5,6,'#33231E');c.beginPath();c.moveTo(d*30,-24);c.lineTo(d*8,-18);net(c,'#33231E',5)}c.beginPath();c.arc(0,26,11,1.15*Math.PI,1.85*Math.PI);net(c,'#33231E',5)})}
// Hình nhìn ngang về khớp ngậm. sau=true là ngậm sâu.
function khopngam(c,x,y,s,sau,t){c.save();c.beginPath();c.roundRect(87,585,906,694,14);c.clip();ve(c,x,y,s,()=>{const L=(sau?-96:-14)+Math.sin(t*3)*4,H=sau?150:44;
  duong(c,q=>q.ellipse(L+350,210,230,150,.35,0,7),'#FFFDF6',6);c.save();c.beginPath();c.ellipse(L+350,210,228,148,.35,0,7);c.clip();for(const i of[260,350,440]){c.beginPath();c.moveTo(L+i,60);c.quadraticCurveTo(L+i+50,210,L+i-10,370);net(c,M.vang,12)}c.restore();
  duong(c,q=>{q.moveTo(L+4,-H/2-14);q.quadraticCurveTo(L-20,-H/2-46,L+14,-H/2-62);q.bezierCurveTo(L+20,-230,L+330,-260,L+345,-30);q.bezierCurveTo(L+350,130,L+180,190,L+60,H/2+66);q.quadraticCurveTo(L+4,H/2+50,L+4,H/2+14);q.lineTo(L+110,0);q.closePath()},M.da,6);
  duong(c,q=>{q.moveTo(L+56,-190);q.bezierCurveTo(L+120,-300,L+370,-250,L+348,20);q.quadraticCurveTo(L+320,60,L+290,40);q.bezierCurveTo(L+300,-80,L+200,-150,L+56,-190)},'#5D473D',5);
  duong(c,q=>q.ellipse(L+236,6,26,36,0,0,7),M.daDam,5);c.beginPath();c.arc(L+(sau?165:108),-78,20,.1*Math.PI,.9*Math.PI);net(c,'#3F302B',7);c.save();c.globalAlpha=.65;quang(c,L+140,24,44,'#F58F7C','rgba(245,143,124,0)');c.restore();
  duong(c,q=>{q.moveTo(L+2,-H/2);q.quadraticCurveTo(L+130,-H/2,L+135,0);q.quadraticCurveTo(L+130,H/2,L+2,H/2);q.closePath()},'#A8483B',4);
  duong(c,q=>{q.moveTo(-640,-300);q.quadraticCurveTo(-540,-290,-440,-262);q.bezierCurveTo(-240,-240,-120,-130,-62,-56);q.quadraticCurveTo(-30,-26,0,-20);q.quadraticCurveTo(24,0,0,20);q.quadraticCurveTo(-30,26,-62,56);q.bezierCurveTo(-120,150,-240,262,-440,272);q.quadraticCurveTo(-540,296,-640,310)},'#F7D3B4',6);
  c.beginPath();c.moveTo(-98,-92);c.quadraticCurveTo(-30,-26,0,-20);c.quadraticCurveTo(24,0,0,20);c.quadraticCurveTo(-30,26,-98,96);c.quadraticCurveTo(-120,0,-98,-92);c.fillStyle='#E79A84';c.fill();
  for(const d of[-1,1])duong(c,q=>q.ellipse(L+2,d*(H/2+8),24,15,d*(sau?-.7:-.2),0,7),'#E06A58',4)});c.restore()}
function rua(c,x,y,s,t){ve(c,x,y,s,()=>{duong(c,q=>{q.moveTo(-40,-330);q.lineTo(120,-330);q.quadraticCurveTo(170,-330,170,-280);q.lineTo(170,-230);q.lineTo(110,-230);q.lineTo(110,-270);q.lineTo(-40,-270);q.closePath()},'#C9D3DD',6);duong(c,q=>q.roundRect(-110,-370,72,140,16),'#A8B6C4',6);duong(c,q=>q.roundRect(20,-376,80,34,14),M.san,5);
  c.beginPath();c.moveTo(140,-228);c.quadraticCurveTo(136+Math.sin(t*9)*5,-120,140,10);net(c,'#8DBDF2',34);c.beginPath();c.moveTo(134,-220);c.lineTo(134,0);net(c,'#DCEBFC',9);
  duong(c,q=>q.ellipse(0,230,330,74,0,0,7),'#FFFDF8',6);duong(c,q=>q.ellipse(0,222,280,52,0,0,7),'#BFD9F7',4);
  for(const d of[-1,1])ve(c,140+d*62+Math.sin(t*8)*d*9,60,1,()=>{duong(c,q=>q.roundRect(d<0?-190:30,-6,160,72,20),'#F0705F',5);duong(c,q=>q.ellipse(0,20,72,44,d*.25,0,7),M.da,5);for(let i=0;i<3;i++){c.beginPath();c.moveTo(-d*10,4+i*15);c.lineTo(-d*50,4+i*15);net(c,'#D79B78',4)}},d*.12);
  for(let i=0;i<12;i++){const q=(t*.5+i/12)%1;c.globalAlpha=Math.sin(q*Math.PI)*.95;c.beginPath();c.arc(140+Math.sin(i*2.1)*170,60-q*190+Math.cos(i)*50,12+i%4*7,0,7);c.fillStyle='rgba(255,255,255,.8)';c.fill();net(c,'#8DB4E4',3);c.globalAlpha=1}})}
function khautrang(c,x,y,s){ve(c,x,y,s,()=>{for(const d of[-1,1]){c.beginPath();c.ellipse(d*190,0,64,78,0,0,7);net(c,'#8DB4E4',9)}duong(c,q=>{q.moveTo(-190,-90);q.quadraticCurveTo(0,-130,190,-90);q.lineTo(180,70);q.quadraticCurveTo(0,170,-180,70);q.closePath()},'#BFD9F7',6);for(const i of[-36,8,52]){c.beginPath();c.moveTo(-176,i);c.quadraticCurveTo(0,i+16,176,i);net(c,'#8DB4E4',5)}})}
function mattroi(c,x,y,r,t){quang(c,x,y,r*3,'rgba(255,226,130,.75)','rgba(255,226,130,0)');ve(c,x,y,1,()=>{for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.25;c.beginPath();c.moveTo(Math.cos(a)*r*1.25,Math.sin(a)*r*1.25);c.lineTo(Math.cos(a)*r*(1.6+.08*Math.sin(t*4+i)),Math.sin(a)*r*(1.6+.08*Math.sin(t*4+i)));net(c,'#F5B94A',14)}duong(c,q=>q.arc(0,0,r,0,7),'#FFD873',6)})}
function timbay(c,t,n=6){for(let i=0;i<n;i++){const q=(t*.38+i/n)%1;c.globalAlpha=Math.sin(q*Math.PI);tim(c,540+(i%2?-1:1)*(310+(i*61)%110),1200-q*620,1.25,i%2?M.vang:M.san);c.globalAlpha=1}}
// Bảng kê trong sổ: các dòng hiện dần. dau: '!' hoặc '✓'
function bangke(c,ds,t,{dau='!',tre=.5,y0=0}={}){const n=ds.length,b=n>3?158:190,Y=y0||935-(n-1)*b/2;ds.forEach((s,i)=>{const p=(t-i*tre)*2.4;if(p<=0)return;ve(c,540,Y+i*b,nay(p),()=>{hop(c,-405,-66,810,132,34,'#FBEBC4');o(c,-330,0,42,42,dau=='!'?M.san:'#6F8E5E');if(dau=='!')chu(c,'!',-330,2,58,'#fff');else{c.beginPath();c.moveTo(-349,0);c.lineTo(-335,15);c.lineTo(-310,-15);net(c,'#fff',9)}let co=46;c.font=`700 ${co}px ${FONT}`;const w=c.measureText(s).width;co=Math.min(co,co*620/w);chu(c,s,-262,2,co,M.chu,700,'left')},-.006)})}
function kenha(c,t){ve(c,835,432,nay((t-.1)*2.5),()=>{duong(c,q=>{q.roundRect(-225,-105,450,210,60)},'#FFFDF8',6);c.beginPath();c.moveTo(-120,98);c.lineTo(-150,180);c.lineTo(-40,98);c.fillStyle='#FFFDF8';c.fill();vien(c,6);hop(c,-119,86,78,14,0,'#FFFDF8');chu(c,'Bình luận',0,-46,46,M.chu,700);chu(c,'KỂ NHA',0,34,76,M.san)})}
function conDau(c,s,t,x=850,y=480){ve(c,x,y,nay((t-.15)*2.4),()=>{o(c,0,0,165,165,'#FFFDF8');o(c,0,0,150,150,M.san);let co=70;c.font=`800 ${co}px ${FONT}`;co=Math.min(co,co*240/c.measureText(s).width);chu(c,s,0,4,co,'#fff')},-.12)}
function phongkham(c,t,k,T,o1={}){nen(c,ngoaitroi());ve(c,890,905,1,()=>{duong(c,q=>q.roundRect(-46,-112,92,62,12),'#FFFDF8',5);c.fillStyle=M.san;c.fillRect(-8,-103,16,44);c.fillRect(-22,-89,44,16)});o(c,690,1408,110,18,'rgba(60,70,50,.35)');mephim(c,690+k*20,1085,.37,T,{om:true,gio:8,...o1})}
