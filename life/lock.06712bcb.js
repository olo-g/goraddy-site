

window.Lock9=(()=>{
const W=1179,H=2556,BOT=2170,SIDE=52;

const SKY={mars:['#f3d6b4','#a9472f'],deep:['#cfe6e6','#1f6478'],mind:['#f3cfe0','#7d6fae'],pent:['#dbe7ee','#3f7fa6'],hanok:['#f6e6c8','#4f8b98'],jeju:['#e8f3f0','#3f93ad']},DAY=['#eaf0ea','#4c8db0'];
const CAM={river:{min:9,pi:.1},pent:{min:8.6,pi:.1},mansion:{min:12},deep:{min:9},mind:{min:9.5},hanok:{min:8.6},yard:{min:8.4},pangyo:{min:11.8}};

const FADE={gang:[760,1240],seoul:[640,1030],river:[660,1080]};
const ADDR={mars:'화성 1번지',deep:'바다 밑 1번지',mind:'가상 세계 1번지',metro:'신도시 아파트',seoul:'서울 아파트',river:'한강 아파트',gang:'강남 아파트'};
const lineOf=B=>{const n=ADDR[B.a.home]||B.h.t;return B.stay?n:`${n}, ${2027+B.move}년 입주 예정`};
const rgba=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))},${a})`,F9='"Pretendard Variable","Apple SD Gothic Neo","Noto Sans KR",sans-serif';

const folk=P=>P.bodies.filter((r,i)=>/^(me|mate|kids?|pet)\d*$/.test(P.who[i]));

async function make(v,on=()=>true){const B=book(),k=v.a.home,[c0,c1]=SKY[k]||DAY,line=lineOf(B),a={...viewOf9(v),lock:1},who=['me','mate','kids','pet'];
  await Promise.race([document.fonts.load(`700 46px "Pretendard Variable"`,line),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});await needPics(v);await Scene3D.prep(a);if(!on()||Scene3D.lost())return null;
  const cam={m:1,yaw:0,pi:.06,gap:.1,min:7.6,k:.93,F:3,...CAM[k]},shot=(w,h,N,low)=>Scene3D.photo(a,{set:'home',cast:[],acts:[],bubs:[]},{w,h,on:who,air:[c0,c1],top:.6,low,toys:0,N,cam});

  let low=.19;for(let i=0;i<5;i++){const q=W/295,P=shot(295,640,1,low),b=folk(P).map(r=>r.map(n=>n*q)),dn=Math.max(...b.map(r=>r[3]))-BOT,out=Math.max(SIDE-Math.min(...b.map(r=>r[0])),Math.max(...b.map(r=>r[2]))-(W-SIDE));P.c.width=0;if(dn<=4&&out<=4)break;if(out>4){cam.min*=1+out/480;cam.k/=1+out/480}if(dn>4)low+=dn/H*.9}
  const P=shot(W,H,36,low),c=P.c,x=c.getContext('2d'),[f0,f1]=FADE[k]||[600,1020];
  let g=x.createLinearGradient(0,0,0,f1);g.addColorStop(0,c1);g.addColorStop(f0/f1,c1);g.addColorStop(1,rgba(c1,0));x.fillStyle=g;x.fillRect(0,0,W,f1);
  g=x.createLinearGradient(0,2180,0,H);g.addColorStop(0,'rgba(40,24,14,0)');g.addColorStop(1,'rgba(40,24,14,.34)');x.fillStyle=g;x.fillRect(0,2180,W,H-2180);

  const d=x.getImageData(300,2232,580,50).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;const lit=s/(d.length/4)>150;
  let z=48;do x.font=`700 ${z}px ${F9}`;while(x.measureText(line).width>W-200&&(z-=2)>40);x.textAlign='center';x.fillStyle=lit?'#2b2320':'#fffaf0';x.fillText(line,W/2,2272);
  const url=c.toDataURL('image/jpeg',.92),b=atob(url.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
  c.width=c.height=0;return {url,line,file:new File([u],'my-home.jpg',{type:'image/jpeg'}),bodies:folk(P),low,min:cam.min}}
return {make,lineOf}})();
