// Chủ đề 2 kiểu phim hoạt hình: mỗi câu lời đọc là một cảnh quay riêng. Lời giữ nguyên bản 6.
const so=(c,k)=>{nen(c,ban())}; // sổ tay trên bàn
const CANH=[
{to:true,tieu:['Ngực NHỎ','có ít sữa không?'],
 loi:['Ngực nhỏ thì ít sữa,','có đúng không các mẹ?','Câu trả lời là không nha!'],quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1.0],[540,900,1.2],()=>{nen(c,ngoaitroi());mephim(c,520,850,1.02,T,{om:true,gio:9,kieu:'lo'})})},
 (c,t,k,T)=>{quay(c,k,[520,880,1.2],[560,860,1.32],()=>{nen(c,phong());mephim(c,540,775,1.2,T,{om:true,kieu:'lo',nga:.07})})},
 (c,t,k,T)=>{quay(c,k,[540,840,1.32],[540,880,1.22],()=>{nen(c,phong());mephim(c,540,775,1.2,T,{om:true,kieu:'cuoi',nga:-.04})});ve(c,850,470,nay((t-.15)*2.4),()=>{o(c,0,0,165,165,'#FFFDF8');o(c,0,0,150,150,M.san);chu(c,'KHÔNG',0,4,70,'#fff')},-.12)}]},
{so:1,tieu:['Kích cỡ là do mô mỡ'],
 loi:['Một. Ngực to hay nhỏ','phần lớn là do mô mỡ.','Mà mô mỡ thì không làm ra sữa.'],quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1],[540,900,1.14],()=>{so(c);momo(c,T,0)})},
 (c,t,k,T)=>{quay(c,k,[470,930,1.14],[610,930,1.14],()=>{so(c);momo(c,T,(t)*2.4)})},
 (c,t,k,T)=>{quay(c,k,[355,930,1.5],[355,930,1.75],()=>{so(c);momo(c,T,0)});nhan(c,'Phần làm ra sữa ở bên trong',540,400,(t-.2)*2.4,M.san,'#fff',44)}]},
{so:2,tieu:['Tuyến sữa mới làm ra sữa'],
 loi:['Hai. Nơi làm ra sữa là tuyến sữa.','Khi mang bầu, tuyến sữa phát triển thêm','để chuẩn bị đón con.'],quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1.05],[540,930,1.3],()=>{so(c);tuyen(c,540,925,1.5,T,kep(t/1.1))})},
 (c,t,k,T)=>{quay(c,k,[540,930,1.3],[540,930,1.12],()=>{so(c);o(c,540,925,250+t*22,250+t*22,'rgba(168,201,242,.35)');tuyen(c,540,925,1.5+.75*em(t/2),T);for(let i=0;i<7;i++){const q=(t*.5+i/7)%1;giot(c,540+Math.sin(i*2.4)*360,1190-q*480,.7*Math.sin(q*Math.PI))}});nhan(c,'Lớn dần khi mang bầu',540,400,(t-.2)*2.4,M.san,'#fff',44)},
 (c,t,k,T)=>{quay(c,k,[540,900,1.1],[540,860,1.28],()=>{nen(c,phong());mephim(c,540,860,1.12,T,{bau:true,kieu:'nhin',nga:.09});for(let i=0;i<4;i++){const q=(t*.4+i/4)%1;c.globalAlpha=Math.sin(q*Math.PI);tim(c,540+(i%2?-1:1)*(300+30*Math.sin(t*2+i)),1150-q*420,.9,i%2?M.vang:M.san);c.globalAlpha=1}})}]},
{so:3,tieu:['Con bú nhiều, sữa về nhiều'],
 loi:['Ba. Con bú thường xuyên và đúng khớp ngậm,','cơ thể mẹ càng nhận tín hiệu','để làm thêm sữa.'],quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1.02],[540,900,1.2],()=>{nen(c,phong());mephim(c,540,860,1.2,T,{om:true,kieu:'nhin',nga:.1})})},
 (c,t,k,T)=>{quay(c,k,[500,960,1.42],[545,930,1.32],()=>{nen(c,phong());mephim(c,540,860,1.2,T,{om:true,kieu:'nhin',nga:.1});for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;c.globalAlpha=(1-q)*.8;c.beginPath();c.ellipse(470,1100,90+q*170,80+q*150,0,0,7);net(c,'#FFF6CF',9);c.globalAlpha=1}})},
 (c,t,k,T)=>{quay(c,k,[540,900,1.3],[540,900,1.08],()=>{nen(c,phong());mephim(c,540,860,1.2,T,{om:true,kieu:'cuoi',nga:-.05});for(let i=0;i<9;i++){const q=(t*.55+i/9)%1,a=i*2.4;giot(c,540+(i%2?-1:1)*(265+(i*47)%110),1200-q*620,.95*Math.sin(q*Math.PI))}})}]},
{so:4,tieu:['Bú theo nhu cầu của con'],
 loi:['Bốn. Có mẹ chứa được ít sữa mỗi cữ,','con sẽ bú nhiều cữ hơn.','Mẹ cứ cho bú theo nhu cầu của con nha.'],quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1.02],[540,920,1.12],()=>{so(c);cu(c,t,99)})},
 (c,t,k,T)=>{quay(c,k,[540,950,1.12],[540,1000,1.2],()=>{so(c);cu(c,9,t)})},
 (c,t,k,T)=>{quay(c,k,[540,930,1.04],[530,880,1.18],()=>{nen(c,dem());mephim(c,540,900,1.18,T,{om:true,kieu:'nhin',nga:.08});const d=c.globalCompositeOperation;c.globalCompositeOperation='multiply';c.fillStyle='rgba(170,182,222,.28)';c.fillRect(0,0,1080,1920);c.globalCompositeOperation=d;quang(c,240,980,620,'rgba(255,214,130,.26)','rgba(255,214,130,0)')});nhan(c,'Cả hai đều bình thường',540,400,(t-.2)*2.4,M.san,'#fff',44)}],dem:2},
{tieu:['Khi nào cần GẶP','bác sĩ, tư vấn sữa mẹ?'],
 loi:['Nếu ngực không thay đổi gì khi mang bầu,','hoặc con ít tã ướt, chậm tăng cân,','mẹ gặp bác sĩ hoặc tư vấn sữa mẹ sớm nha.'],luu:'Video chia sẻ thông tin, không thay lời khám của bác sĩ',quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1.02],[540,930,1.12],()=>{so(c);dau(c,t,99,99)})},
 (c,t,k,T)=>{quay(c,k,[540,930,1.12],[540,980,1.18],()=>{so(c);dau(c,9,t,t-1)})},
 (c,t,k,T)=>{quay(c,k,[620,1010,1.12],[760,1000,1.42],()=>{nen(c,ngoaitroi());ve(c,890,905,1,()=>{duong(c,q=>q.roundRect(-46,-112,92,62,12),'#FFFDF8',5);c.fillStyle=M.san;c.fillRect(-8,-103,16,44);c.fillRect(-22,-89,44,16)});o(c,690,1408,110,18,'rgba(60,70,50,.35)');mephim(c,690+k*20,1085,.37,T,{om:true,gio:8})})}]},
{tieu:['Ngực to hay nhỏ,','đa số mẹ đều có thể đủ sữa'],
 loi:['Ngực to hay nhỏ,','đa số các mẹ đều có thể đủ sữa cho con.','Mẹ nào từng bị nói ngực nhỏ ít sữa,','kể mình nghe với nha!'],quay:[
 (c,t,k,T)=>{quay(c,k,[540,960,1.25],[540,980,1.08],()=>{nen(c,ngoaitroi());o(c,560,1640,200,30,'rgba(60,70,50,.35)');mephim(c,560,1010,.72,T,{om:true,gio:10,kieu:'nhin',nga:.06})})},
 (c,t,k,T)=>{quay(c,k,[600,900,1.05],[560,930,1.25],()=>{nen(c,ngoaitroi());mephim(c,540,900,1.12,T,{om:true,gio:10,kieu:'cuoi'});for(let i=0;i<6;i++){const q=(t*.35+i/6)%1;c.globalAlpha=Math.sin(q*Math.PI);tim(c,540+(i%2?-1:1)*(300+(i*61)%120),1200-q*640,1.4,i%2?M.vang:M.san);c.globalAlpha=1}})},
 (c,t,k,T)=>{quay(c,k,[540,850,1.24],[540,860,1.34],()=>{nen(c,ngoaitroi());mephim(c,540,775,1.2,T,{om:true,gio:8,kieu:'mo',nga:-.05})})},
 (c,t,k,T)=>{quay(c,k,[540,860,1.34],[540,870,1.22],()=>{nen(c,ngoaitroi());mephim(c,540,775,1.2,T,{om:true,gio:8,kieu:'cuoi',nga:.05})});ve(c,835,432,nay((t-.1)*2.5),()=>{duong(c,q=>{q.roundRect(-225,-105,450,210,60)},'#FFFDF8',6);c.beginPath();c.moveTo(-120,98);c.lineTo(-150,180);c.lineTo(-40,98);c.fillStyle='#FFFDF8';c.fill();vien(c,6);hop(c,-119,86,78,14,0,'#FFFDF8');chu(c,'Bình luận',0,-46,46,M.chu,700);chu(c,'KỂ NHA',0,34,76,M.san)})}]},
{nen:'#FCF8F2',song:'#E8D987',ket:true,dai:3,loi:[],
 ve(c,t){ve(c,540,720,nay((t-0.15)*2.2),()=>{o(c,0,0,440,440,'#A8C9F2');anhtron(0,0,390,525,405,392,'#fff',14)});
  tim(c,170,420+Math.sin(t*2.5)*12,nay((t-0.6)*2)*1.7,M.san);tim(c,925,1010+Math.sin(t*2.5+2)*12,nay((t-0.8)*2)*1.5,M.vang);
  ve(c,540,1275,nay((t-0.45)*2.4),()=>chu(c,KENH,0,0,104,M.chu));ve(c,540,1400,nay((t-0.7)*2.4),()=>chu(c,CAU_CHAN,0,0,50,M.tayXam,700))}}
];
function momo(c,T,p){for(const[x,R,s,ten]of[[330,205,.95,'Mô mỡ dày'],[770,150,.95,'Mô mỡ mỏng']]){duong(c,q=>q.ellipse(x,890,R,R,0,0,7),'#F3D9A8',5);c.save();c.globalAlpha=.5;for(let i=0;i<18;i++){const a=i*.349;o(c,x+Math.cos(a)*(R+118)/2,890+Math.sin(a)*(R+118)/2,(R-118)*.3,(R-118)*.3,'#FFF1CE')}c.restore();duong(c,q=>q.ellipse(x,890,118,118,0,0,7),'#FFFBF0',4);tuyen(c,x,890,s*.88,T);if(p)nhan(c,ten,x,1165,p-(x>500?.5:0),M.chu,'#fff',38)}}
function cu(c,t1,t2){[[745,6,1.02,t1,'Mẹ A: mỗi cữ nhiều, ít cữ'],[1055,8,.7,t2,'Mẹ B: mỗi cữ ít, nhiều cữ']].forEach(([y,n,s,t,ten],h)=>{if(t==99)return;chu(c,ten,130,y-85,40,h?M.tayXam:'#4F7DB8',700,'left');for(let i=0;i<n;i++)giot(c,(n==8?165:180)+i*(n==8?107:144),y+20,s*nay((t-.25-i*.1)*3),'#EAF3FF','#6794CF')});c.beginPath();c.moveTo(130,900);c.lineTo(950,900);net(c,'#E7D9C1',5)}
function dau(c,a,b,d){[['Ngực không đổi suốt thai kỳ',a,730],['Con ít tã ướt',b,925],['Con chậm tăng cân',d,1120]].forEach(([s,t,y])=>{if(t==99||t<=0)return;const p=nay(t*2.4);ve(c,540,y,p,()=>{hop(c,-400,-72,800,144,36,'#FBEBC4');o(c,-325,0,42,42,M.san);chu(c,'!',-325,2,58,'#fff');chu(c,s,-255,2,44,M.chu,700,'left')},-.008)})}
