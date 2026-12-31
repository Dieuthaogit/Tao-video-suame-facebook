// Bộ hình vẽ dùng lại cho mọi video. 5 màu thương hiệu của chị Thảo: FCF8F2 E8D987 E7D9C1 A8C9F2 6E7566.
// san (cam san hô) là màu nhấn thêm vào, chị Thảo đã duyệt 29/12/2026.
// chu, toc, tayXam, tayXanh là sắc đậm hơn của 5 màu đó để dễ đọc; da và má giữ tông be tự nhiên.
const M={kem:'#FCF8F2',vang:'#E8D987',be:'#E7D9C1',duong:'#A8C9F2',xam:'#6E7566',chu:'#3B4136',san:'#F0705F',ngoc:'#6E7566',da:'#FBDCC0',daDam:'#F0C09A',toc:'#454A3F',trang:'#FFFFFF',ma:'#F7A594',tayXam:'#D9574A',tayXanh:'#8DB4E4',moi:'#B4503F'};
const FONT='"Be Vietnam Pro","Segoe UI",Arial,sans-serif';
const kep=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const em=x=>{x=kep(x);return 1-Math.pow(1-x,3)};
const nay=x=>{x=kep(x);const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function o(c,x,y,rx,ry,m,r=0){c.beginPath();c.ellipse(x,y,rx,ry,r,0,7);c.fillStyle=m;c.fill()}
function hop(c,x,y,w,h,r,m){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=m;c.fill()}
function net(c,m,w){c.strokeStyle=m;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function chu(c,s,x,y,co,m,dam=800,can='center'){c.font=`${dam} ${co}px ${FONT}`;c.textAlign=can;c.textBaseline='middle';c.fillStyle=m;c.fillText(s,x,y)}
function ve(c,x,y,s,f,r=0){if(s<=0.001)return;c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()}
function giot(c,x,y,s,m='#FFFFFF',vien='#7FA8DC'){ve(c,x,y,s,()=>{c.beginPath();c.moveTo(0,-46);c.bezierCurveTo(14,-20,34,0,34,20);c.arc(0,20,34,0,Math.PI);c.bezierCurveTo(-34,0,-14,-20,0,-46);c.closePath();c.fillStyle=m;c.fill();if(vien)net(c,vien,6);c.beginPath();c.arc(0,20,19,0.4,1.4);net(c,vien||'#fff',5)})}
function tim(c,x,y,s,m){ve(c,x,y,s,()=>{c.beginPath();c.moveTo(0,30);c.bezierCurveTo(-60,-10,-34,-48,0,-20);c.bezierCurveTo(34,-48,60,-10,0,30);c.fillStyle=m;c.fill()})}
function mat(c,t,vui,k=1,m=M.chu){ // hai mắt, chớp mắt
  const chop=(t%3.1)<0.13;
  for(const d of[-1,1]){const x=d*34*k;
    if(vui||chop){c.beginPath();c.arc(x,vui?6*k:-4*k,11*k,vui?Math.PI*1.1:0.1*Math.PI,vui?Math.PI*1.9:0.9*Math.PI);net(c,m,5.5*k)}
    else{o(c,x,0,7*k,9*k,m);c.beginPath();c.moveTo(x-d*13*k,-25*k);c.lineTo(x+d*13*k,-19*k);net(c,m,5*k)}}
}
function mieng(c,vui,y,k=1){c.beginPath();if(vui){c.arc(0,y-10*k,18*k,0.15*Math.PI,0.85*Math.PI)}else{c.arc(0,y+14*k,14*k,1.2*Math.PI,1.8*Math.PI)}net(c,M.moi,5.5*k)}
function be(c,x,y,s,t,vui=true){ // bé quấn khăn, nằm nghiêng
  ve(c,x,y,s,()=>{
    c.beginPath();c.moveTo(-60,-62);c.bezierCurveTo(60,-100,215,-60,225,10);c.bezierCurveTo(215,75,40,95,-60,66);c.closePath();c.fillStyle=M.trang;c.fill();
    for(const i of[30,95,160]){c.beginPath();c.moveTo(i,-78+i*0.12);c.quadraticCurveTo(i+34,0,i-8,78-i*0.08);net(c,M.vang,7)}
    o(c,-70,0,72,70,M.da);
    c.beginPath();c.arc(-70,0,72,Math.PI*0.95,Math.PI*1.75);c.quadraticCurveTo(-60,-30,-141,10);c.fillStyle=M.toc;c.fill();
    c.save();c.translate(-62,14);
    for(const d of[-1,1]){c.beginPath();c.arc(d*22,0,9,0.1*Math.PI,0.9*Math.PI);net(c,M.chu,4.5)}
    o(c,-36,18,10,7,M.ma);o(c,36,18,10,7,M.ma);c.beginPath();c.arc(0,18,8,0.1*Math.PI,0.9*Math.PI);net(c,M.moi,4.5);c.restore();
  },-0.16)}
function me(c,x,y,s,t,{vui=true,bong=false,ao=M.san}={}){ // mẹ tóc buộc lệch, băng đô vàng
  ve(c,x,y+Math.sin(t*2)*5,s,()=>{
    c.beginPath();c.moveTo(-120,-250);c.bezierCurveTo(-165,-440,165,-440,125,-240);c.bezierCurveTo(130,-160,90,-120,0,-120);c.bezierCurveTo(-90,-120,-130,-160,-120,-250);c.fillStyle=M.toc;c.fill();
    c.beginPath();c.moveTo(-230,760);c.lineTo(-230,420);c.bezierCurveTo(-245,60,-190,-55,-62,-75);c.lineTo(62,-75);c.bezierCurveTo(190,-55,245,60,230,420);c.lineTo(230,760);c.closePath();c.fillStyle=ao;c.fill();
    c.beginPath();c.moveTo(-62,-78);c.quadraticCurveTo(0,-8,62,-78);c.closePath();c.fillStyle=M.da;c.fill();
    hop(c,-32,-150,64,92,28,M.daDam);
    o(c,0,-232,100,108,M.da);
    c.beginPath();c.moveTo(-103,-215);c.bezierCurveTo(-112,-360,112,-360,103,-215);c.bezierCurveTo(88,-285,20,-300,-20,-306);c.bezierCurveTo(-50,-280,-92,-270,-103,-215);c.fillStyle=M.toc;c.fill();
    c.beginPath();c.moveTo(-104,-292);c.quadraticCurveTo(0,-392,104,-292);net(c,M.vang,20);
    // tóc buộc vắt vai
    c.beginPath();c.moveTo(92,-190);c.bezierCurveTo(165,-150,165,-20,112,60);c.bezierCurveTo(98,20,70,-30,80,-120);c.closePath();c.fillStyle=M.toc;c.fill();hop(c,82,-150,52,20,10,M.vang);
    c.save();c.translate(0,-222);mat(c,t,vui);o(c,-58,28,17,11,M.ma);o(c,58,28,17,11,M.ma);mieng(c,vui,48);c.restore();
    if(bong){be(c,-30,150,0.92,t);
      c.beginPath();c.moveTo(-195,60);c.bezierCurveTo(-235,250,-120,275,40,250);net(c,ao==M.duong?M.tayXanh:M.tayXam,74);
      c.beginPath();c.moveTo(195,70);c.bezierCurveTo(240,220,170,262,80,246);net(c,ao==M.duong?M.tayXanh:M.tayXam,74);
      o(c,62,248,40,33,M.da)}
  })}
function tuyen(c,x,y,s,t,p=1,mau=M.san){ // tuyến sữa dạng chùm hoa
  ve(c,x,y,s,()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3+0.5,q=em(p*1.8-i*0.13);if(q<=0)continue;const X=Math.cos(a)*92*q,Y=Math.sin(a)*92*q;
    c.beginPath();c.moveTo(0,0);c.lineTo(X,Y);net(c,mau,10);for(const[k,l]of[[0,0],[24,-14],[-20,-20],[4,26]])o(c,X+k*q,Y+l*q,17*q*(1+0.06*Math.sin(t*4+i)),17*q*(1+0.06*Math.sin(t*4+i)),mau)}
    o(c,0,0,22,22,M.trang);o(c,0,0,13,13,mau)})}
function nhan(c,s,x,y,p,nen,m='#fff',co=42){ve(c,x,y,nay(p),()=>{c.font=`700 ${co}px ${FONT}`;const w=c.measureText(s).width+64;hop(c,-w/2,-co*0.95,w,co*1.9,co*0.95,nen);chu(c,s,0,2,co,m,700)})}
