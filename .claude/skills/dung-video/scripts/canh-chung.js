// Cảnh quay dùng chung cho mọi video. Mỗi video chỉ cần viết canh.js (xem mau/).
const KENH='Diệu Thảo';
const CAU_CHAN='Từ hoang mang đến bình an làm mẹ';
const LUU='Video chia sẻ thông tin, không thay lời khám của bác sĩ';
const MAY={v:[[540,960,1.02],[540,910,1.18]],r:[[540,900,1.2],[540,950,1.04]],p:[[505,940,1.12],[575,940,1.12]],l:[[575,940,1.12],[505,940,1.12]],g:[[540,850,1.24],[540,870,1.36]]};
// Một cảnh quay: nền, hình trong tranh, đường máy, chữ đè lên trên
const S=(bg,f,may='v',tren)=>(c,t,k,T)=>{const m=typeof may=='string'?MAY[may]:may;quay(c,k,m[0],m[1],()=>{if(bg)nen(c,bg());f(c,t,T,k)});tren&&tren(c,t,T)};
const ME=(bg,o={},may='v',tren,x=540,y=860,s=1.2)=>S(bg,(c,t,T)=>mephim(c,x,y,s,T,o),may,tren);
const NH=s=>(c,t)=>nhan(c,s,540,400,(t-.2)*2.4,M.san,'#fff',44);
const KHAM=S(null,(c,t,T,k)=>phongkham(c,t,k,T),[[620,1010,1.12],[760,1000,1.42]]);
const BS=(tren)=>S(phong,(c,t,T)=>bophim(c,540,850,1.18,T,{bs:true,kieu:'mo'}),'v',tren);
const SO_=(f,may='v',tren)=>S(ban,f,may,tren);
const KE=(o={})=>S(ngoaitroi,(c,t,T)=>mephim(c,540,775,1.2,T,{om:true,gio:8,kieu:'cuoi',nga:.05,...o}),[[540,860,1.34],[540,870,1.22]],(c,t)=>kenha(c,t));
const KET={ket:true,dai:3,nen:'#FCF8F2',song:'#E8D987',loi:[],ve(c,t){ve(c,540,720,nay((t-0.15)*2.2),()=>{o(c,0,0,440,440,'#A8C9F2');anhtron(0,0,390,525,405,392,'#fff',14)});
  tim(c,170,420+Math.sin(t*2.5)*12,nay((t-0.6)*2)*1.7,M.san);tim(c,925,1010+Math.sin(t*2.5+2)*12,nay((t-0.8)*2)*1.5,M.vang);
  ve(c,540,1275,nay((t-0.45)*2.4),()=>chu(c,KENH,0,0,104,M.chu));ve(c,540,1400,nay((t-0.7)*2.4),()=>chu(c,CAU_CHAN,0,0,50,M.tayXam,700))}};
const cham=(c,t,x,y,n=3,m='#fff')=>{for(let i=0;i<n;i++){const q=(t*.6+i/n)%1;c.globalAlpha=(1-q)*.8;c.beginPath();c.ellipse(x,y,90+q*170,80+q*150,0,0,7);net(c,m,9);c.globalAlpha=1}};
const hoi=(c,t)=>{for(let i=0;i<3;i++){const q=nay((t-.2-i*.25)*2.4);ve(c,[215,865,900][i],[520,470,760][i]+Math.sin(t*2+i)*10,q*[1,1.25,.8][i],()=>bant(c,'?',0,0,150,M.san,9),[-.2,.15,.25][i])}};
const giotbay=(c,t,n=8)=>{for(let i=0;i<n;i++){const q=(t*.5+i/n)%1;giot(c,540+(i%2?-1:1)*(290+(i*47)%120),1200-q*620,.9*Math.sin(q*Math.PI))}};
const huy=(c,x,y,ten,t,m=M.duong)=>ve(c,x,y,nay(t*2.4),()=>{o(c,0,0,170,170,'#FFFDF8');o(c,0,0,152,152,m);let co=84;c.font=`800 ${co}px ${FONT}`;co=Math.min(co,co*250/c.measureText(ten).width);chu(c,ten,0,4,co,M.chu)});
const tang=(c,t,x=540,y=930,s=1)=>ve(c,x,y,s,()=>{c.beginPath();c.moveTo(-300,200);c.lineTo(310,200);c.moveTo(-300,200);c.lineTo(-300,-210);net(c,M.chu,9);const p=[[-230,140],[-100,70],[40,10],[170,-80],[290,-170]],n=kep(t/1.4)*4;c.beginPath();p.forEach((a,i)=>{if(i==0)c.moveTo(...a);else if(i<=n+1){const k=kep(n-i+1),b=p[i-1];c.lineTo(b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k)}});net(c,M.san,16);p.forEach((a,i)=>i<=n&&o(c,a[0],a[1],18,18,M.san))});
