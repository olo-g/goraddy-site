

(()=>{const v=window.visualViewport,H=document.documentElement,B=document.body;if(!v)return;let was='';
const f=()=>{const y=v.scale<1.01&&H.scrollHeight<=H.clientHeight+1?Math.max(0,Math.round(v.offsetTop)):0,h=Math.round(v.height),k=y?y+','+h:'';
  if(y&&y+h<H.clientHeight-1)scrollTo(0,y);/* 밀린 채로 새로 열면 사파리가 높이를 두 번 뺀 값(265 대신 180)을 준다. 제자리로 한 번 굴리면 바로잡힌다 */
  if(k===was)return;was=k;B.style.transform=y?`translateY(${y}px)`:'';B.style.height=y?h+'px':'';H.style.setProperty('--vis',h+'px');H.classList.toggle('lifted',!!y)};
v.addEventListener('resize',f);v.addEventListener('scroll',f);addEventListener('resize',f);addEventListener('load',()=>{f();setTimeout(f,600)});
new MutationObserver(f).observe(B,{attributes:true,attributeFilter:['class']});f()})();

;

const Q = [
{k:'home',t:'내가 살고 싶은 집',n:'집',o:[


 {v:'gosi',off:1,t:'고시원',s:'누우면 발이 책상 밑으로 들어갑니다.',c:0,m:35},
 {v:'base',off:1,t:'반지하 월세',s:'창밖으로 신발이 지나갑니다.',c:500,m:45},
 {v:'parents',off:1,t:'부모님 집',s:'월세는 없습니다. 대신 결혼은 언제 하냐고 물어보십니다.',c:0},
 {v:'rent',off:1,t:'원룸 월세',s:'침대에서 냉장고 문이 열립니다.',c:1000,m:65},
 {v:'van',off:1,t:'캠핑카',s:'주소 쓰는 칸에서 멈칫합니다.',c:9000,m:20},
 {v:'local',off:1,t:'지방 광역시 아파트',s:'방이 세 개입니다. 놀러 올 친구는 전부 서울에 있습니다.',c:40000,own:1},
 {v:'jeonse',off:1,t:'서울 아파트 전세',s:'2년마다 집주인 전화를 기다립니다.',c:73600},
 {v:'yard',t:'전원주택',s:'바비큐는 봄에 한 번 합니다. 풀은 매주 뽑습니다.',c:60000,own:1},
 {v:'jeju',t:'제주 바다 앞 집',s:'한 달은 바다를 보고, 두 달째부터는 배송비를 봅니다.',c:80000,own:1},
 {v:'metro',t:'신도시 새 아파트',s:'헬스장은 단지 안에, 회사는 한 시간 밖에 있습니다.',c:92000,own:1,cap:1},
 {v:'hanok',t:'북촌 한옥',s:'대문 앞에서 모르는 사람이 사진을 찍고 있습니다.',c:120000,own:1,cap:1},
 {v:'shoph',t:'상가주택',s:'1층에서 월세를 받고 위층에 삽니다.',c:130000,own:1,cap:1},
 {v:'seoul',t:'서울 30평대 아파트',s:'방 셋에 화장실 둘입니다. 다들 아는 그 구조입니다.',c:136000,own:1,cap:1},
 {v:'city',t:'서울 단독주택',s:'층간소음이 없습니다. 눈은 직접 치웁니다.',c:191000,own:1,cap:1},
 {v:'river',t:'한강 보이는 아파트',s:'손님이 오면 창문부터 보여 줍니다.',c:261000,own:1,cap:1},
 {v:'pangyo',t:'판교 단독주택',s:'집 한가운데에 마당이 있습니다.',c:280000,own:1,cap:1},
 {v:'gang',t:'강남 재건축 아파트',s:'재건축은 곧 된다고 합니다. 10년 전에도 그랬습니다.',c:345000,own:1,cap:1},
 {v:'pent',t:'펜트하우스',s:'불꽃축제 날에 친척이 모입니다.',c:1000000,own:1,cap:1},
 {v:'mansion',t:'대저택',s:'대문에서 현관까지 차로 갑니다.',c:3000000,own:1,cap:1},

 {v:'deep',far:1,t:'바다 밑 집',s:'창밖이 전부 바다입니다. 빨래는 안 마릅니다.',c:18000000,own:1,cap:1},
 {v:'mind',far:1,t:'뇌 연결 가상 세계',s:'머릿속은 대저택이고, 몸은 캡슐에 누워 있습니다.',c:87000000,own:1,cap:1},
 {v:'mars',far:1,t:'화성 집',s:'마당이 넓습니다. 나가려면 우주복을 입어야 합니다.',c:1340000000,own:1,cap:1},

 {v:'share',off:1,g:3,t:'셰어하우스',s:'방은 내 것이고, 냉장고는 한 칸만 내 것입니다.',c:200,m:55},
 {v:'oktop',off:1,g:3,t:'옥탑방 월세',s:'옥상이 통째로 마당입니다. 엘리베이터는 없습니다.',c:1000,m:40},
 {v:'house',off:1,g:3,t:'지방 단독주택',s:'관리실이 없습니다. 고장은 전부 직접 고칩니다.',c:42000,own:1}]},
{k:'job',t:'내가 하고 싶은 일',n:'하는 일',o:[
 {v:'none',t:'백수',s:'출근을 안 해도 됩니다. 월급도 안 들어옵니다.',p:0},
 {v:'alba',t:'편의점 알바',s:'폐기 도시락으로 식비를 아낄 수 있습니다.',p:200},
 {v:'small',t:'중소기업 직원',s:'면접에서 가족 같은 회사라고 했습니다.',p:260},
 {v:'gov',t:'공무원',s:'잘릴 걱정은 없습니다. 민원 전화는 매일 옵니다.',p:300},
 {v:'rider',t:'배달 라이더',s:'비 오는 날에 제일 바쁩니다.',p:320},
 {v:'work',off:1,t:'지금 하던 일',s:'내일도 똑같이 출근합니다.',get p(){return wage()}},
 {v:'shop',t:'가게 사장',s:'사장인데 알바보다 적게 가져가는 달이 있습니다.',c:8000,p:350},
 {v:'big',t:'대기업 직원',s:'부모님이 벌써 친척들에게 말씀하셨습니다.',p:550},
 {v:'doc',t:'의사',s:'명절마다 친척들이 아픈 데를 보여 줍니다.',p:1500},
 {v:'tuber',t:'백만 유튜버',s:'초등학생 장래 희망 3위입니다. 1위는 운동선수입니다.',p:2500},
 {v:'land',t:'건물주',s:'조물주 위에 건물주라는 말이 있습니다.',p:6000},
 {v:'chair',t:'재벌 회장',s:'재미없는 농담을 해도 다들 웃습니다.',p:200000},

 {v:'paint',g:2,t:'화가',s:'개인전 첫날은 아는 얼굴뿐입니다. 둘째 날부터가 진짜입니다.',p:50},// 미술 연 603만 원, 2024 예술인 실태조사(2023년)
 {v:'singer',g:2,t:'가수',s:'친구 결혼식마다 축가를 부릅니다. 축의금은 따로 냅니다.',p:92},// 상위 1%를 뺀 가수 연 1,100만 원, 국세청(2021년)
 {v:'farmer',g:2,t:'농부',s:'해 뜨기 전에 출근합니다. 점심은 밭에서 제일 맛있습니다.',p:98},// 농업소득 연 1,170만 7,000원, 2025년 농가경제조사
 {v:'toon',g:2,t:'웹툰 작가',s:'일주일을 그립니다. 독자는 3분 만에 다 봅니다.',p:300},// 연 4,268만 원, 2024 웹툰산업 실태조사
 {v:'astro',g:2,t:'우주비행사',s:'출근길이 하늘 쪽으로 400킬로미터입니다. 해가 하루에 열여섯 번 뜹니다.',p:1240}],// 나사 공고 연 16만 4,395달러(2026년)
 ord:['none','paint','singer','farmer','alba','small','toon','gov','rider','shop','big','astro','doc','tuber','land','chair']},
{k:'mate',t:'같이 살고 싶은 사람',n:'함께 살 사람',o:[
 {v:'solo',t:'혼자',s:'치킨 한 마리를 시키면 이틀을 먹습니다.'},
 {v:'friends',t:'친구 셋이 모여 살기',s:'우정은 설거지통 앞에서 시험에 드는 겁니다.'},
 {v:'ai',t:'휴대폰 속 AI 연인',s:'싸울 일이 없습니다. 구독료는 매달 나갑니다.',m:3},
 {v:'cyborg',t:'사이보그 연인',s:'자기 전에 충전기를 꽂아 줘야 합니다.',m:60},
 {v:'single',t:'내가 버는 외벌이',s:'월급 하나로 둘이 삽니다.'},
 {v:'dual',t:'같이 버는 배우자',s:'월급이 두 번 들어옵니다. 카드값도 두 번 나갑니다.'},
 {v:'landlord',t:'건물주 배우자',s:'월세를 내는 쪽에서 받는 쪽이 됩니다.'},
 {v:'heir',t:'재벌 2세 배우자',s:'드라마라면 곧 돈 봉투를 받을 차례입니다.'}]},
{k:'wed',t:'내가 하고 싶은 결혼식',n:'결혼식',o:[
 {v:'paper',t:'혼인신고만',s:'구청에서 10분이면 끝납니다.',c:0},
 {v:'small',t:'스몰웨딩',s:'하객은 줄었는데 견적은 별로 안 줄었습니다.',c:3000},
 {v:'avg',t:'남들만큼',s:'하객은 밥이 맛있었는지만 기억합니다.',c:5900},
 {v:'hotel',t:'호텔에서 성대하게',s:'식장 꽃은 그날 저녁에 치웁니다.',c:12000},
 {v:'top',t:'재벌가 결혼식',s:'하객 절반은 처음 보는 사람입니다.',c:80000}]},
{k:'kids',t:'아이는 몇 명?',n:'자녀',o:[
 {v:0,t:'없음',s:'명절마다 언제 낳을 거냐고 물어봅니다.'},
 {v:1,t:'한 명',s:'휴대폰 사진이 전부 아기 사진이 됩니다.'},
 {v:2,t:'두 명',s:'뭐든지 두 개씩 사야 합니다. 하나만 사면 싸웁니다.'},
 {v:3,t:'세 명',s:'온 식구가 택시 한 대에 못 탑니다.'},
 {v:5,t:'다섯 명',s:'애국자시네요. 이 말을 평생 듣게 됩니다.'}]},
{k:'edu',t:'우리 아이 키우기',n:'양육 방식',o:[
 {v:'free',t:'자유 방목',s:'학원비가 안 듭니다. 방학이 아주 깁니다.',c:22000},
 {v:'avg',t:'남들만큼',s:'태권도와 피아노는 기본입니다.',c:36500},
 {v:'cram',t:'학원 순회공연',s:'아이가 부모보다 늦게 집에 옵니다.',c:52000},
 {v:'abroad',t:'조기 유학',s:'아이 얼굴을 영상통화로 봅니다.',c:90000},
 {v:'royal',t:'스위스 기숙학교',s:'같은 반에 진짜 왕자가 있습니다.',c:300000}]},
{k:'pet',t:'같이 살 동물',n:'반려동물',o:[
 {v:'none',t:'없음',s:'검은 옷을 마음 놓고 입을 수 있습니다.',c:0},
 {v:'turtle',t:'거북이',s:'주인보다 오래 살 수도 있습니다.',c:900},
 {v:'cat',t:'고양이',s:'캣타워를 사 주면 포장 상자에 들어갑니다.',c:1656},
 {v:'dog',t:'강아지',s:'비가 와도 산책은 나가야 합니다.',c:2430},
 {v:'both',t:'고양이와 강아지',s:'둘이 친해질 수도 있고, 아닐 수도 있습니다.',c:4086},
 {v:'cats',t:'고양이 다섯',s:'소파는 포기하셔야 합니다.',c:8280},
 {v:'horse',t:'말 한 마리',s:'아파트 주차장에는 등록이 안 됩니다.',c:29000}]},
{k:'car',t:'내가 타고 다닐 것',n:'이동 수단',o:[
 {v:'bus',t:'버스와 지하철',s:'앉아서 가면 운이 좋은 날입니다.',c:0,m:0},
 {v:'bike',t:'자전거',s:'비가 오면 버스를 탑니다.',c:30,m:0},
 {v:'used',t:'중고 경차',s:'에어컨을 켜면 언덕에서 느려집니다.',c:600,m:25},
 {v:'sedan',t:'무난한 국산차',s:'주차장에서 남의 차 문을 당겨 보게 됩니다.',c:4000,m:40},
 {v:'sport',t:'빨간 스포츠카',s:'퇴근길 강변북로에서는 경차와 속도가 같습니다.',c:18000,m:120},
 {v:'driver',t:'기사 딸린 세단',s:'뒷자리에서 잘 수 있습니다.',c:15000,m:450},
 {v:'yacht',t:'요트',s:'한 해에 몇 번 못 탑니다. 정박료는 매달 냅니다.',c:50000,m:200},
 {v:'jet',t:'전용기',s:'공항에서 줄을 안 섭니다.',c:700000,m:15000}]},
{k:'life',t:'평소 씀씀이',n:'생활비',o:[
 {v:.7,t:'숨만 쉬기',s:'마트 마감 세일 시간을 외우고 있습니다.'},
 {v:1,t:'평균만큼',s:'외식은 월급날에만 합니다.'},
 {v:1.8,t:'나를 아끼는 편',s:'힘든 날에는 뭘 하나 삽니다.'},
 {v:3,t:'백화점 VIP',s:'주차 요원이 이름을 압니다.'},
 {v:15,t:'재벌처럼',s:'가격표를 안 봅니다.'}]},
{k:'ex',multi:1,t:'절대 포기 못 하는 것',n:'포기 못 하는 것',o:[
 {v:'gym',t:'안 가는 헬스장',s:'등록만 하고 안 갑니다.',m:7},
 {v:'sub',t:'구독 서비스 열두 개',s:'다 결제하고 하나만 봅니다.',m:18},
 {v:'fan',t:'덕질과 취미',s:'같은 앨범을 열두 장 삽니다.',m:30},
 {v:'coffee',t:'커피와 배달',s:'배달비가 밥값만큼 나옵니다.',m:40},
 {v:'bag',t:'명품 가방',s:'비가 오면 가방부터 가립니다.',m:40},
 {v:'trip',t:'매년 해외여행',s:'다녀오면 카드값이 석 달 갑니다.'},
 {v:'parents',t:'부모님 용돈',s:'절반은 반찬으로 돌아옵니다.',m:50},
 {v:'golf',t:'골프',s:'공은 매번 잃어버립니다.',m:80}]},
{k:'live',t:'몇 살까지 살까?',n:'수명',o:[
 {v:85,t:'85세',s:'요즘 평균쯤 됩니다.'},{v:100,t:'100세',s:'칠순 잔치를 하고도 30년을 더 삽니다.'},{v:120,t:'120세',s:'기네스북에서 전화가 옵니다.'},{v:1000,g:2,t:'영원히',s:'생일 케이크에 초를 다 꽂으면 다음 생일입니다.'},{v:150,off:1,t:'150세',s:'아직 아무도 못 해 본 나이입니다.'/* 12-28에 '영원히'로 바꿨다. 그 전에 고른 기록이 열리게 남긴다 */}]},
{k:'ret',t:'몇 살까지 일할까?',n:'은퇴',o:[
 {v:40,t:'40세',s:'월요일 아침에 브런치를 먹습니다.'},{v:50,t:'50세',s:'명함부터 버립니다.'},{v:60,t:'60세',s:'정년까지 다닌 사람이 주변에 많지 않습니다.'},{v:65,t:'65세',s:'국민연금이 나올 때까지 일합니다.'},{v:75,t:'75세',s:'회사에서 나이가 제일 많습니다.'},{v:90,t:'90세',s:'지팡이를 짚고 출근합니다.'},{v:110,t:'110세',s:'신입 사원이 증손주 친구입니다.'},{v:130,t:'130세',s:'회사보다 오래 다녔습니다.'},
 {get v(){return LIFE-1},get t(){return EVER()?'영원히':'눈 감기 직전까지'},get s(){return EVER()?'정년이 없습니다. 퇴직금은 계속 쌓입니다.':'퇴사 사유는 별세입니다.'}}]},
{k:'old',t:'내가 꿈꾸는 노후',n:'노후',o:[
 {v:'farm',t:'시골 텃밭',s:'상추를 이웃에게 나눠 주고도 남습니다.',c:3000,m:-30},
 {v:'park',t:'동네 공원 벤치',s:'장기판 옆자리는 먼저 온 사람이 임자입니다.',m:0},
 {v:'robot',t:'로봇 간병인',s:'같은 말을 열 번 해도 화내지 않습니다.',c:5000,m:30},
 {v:'silver',t:'고급 실버타운',s:'밥이 하루 세 번 나옵니다. 설거지는 안 합니다.',m:300},
 {v:'cruise',t:'평생 크루즈',s:'집보다 배에서 자는 날이 많습니다.',m:600},
 {v:'villa',t:'별장과 주치의',s:'감기만 걸려도 의사가 집으로 옵니다.',c:200000,m:2500},

 {v:'choir',g:3,t:'복지관 합창단',s:'소프라노는 서른 명이고, 테너는 한 명입니다.',m:.4},
 {v:'camper',g:3,t:'캠핑카 전국 일주',s:'어제는 속초, 오늘은 통영입니다. 빨래가 밀립니다.',c:8600,m:100},
 {v:'space',g:3,t:'우주 요양원',s:'무릎이 안 아픕니다. 걸을 일이 없습니다.',c:9350000,m:137000}],
 ord:['farm','park','choir','camper','robot','silver','cruise','villa','space']}
];

const NOWHOMES=[
 {v:'parents',t:'부모님 집',s:'월세는 없습니다. 대신 결혼은 언제 하냐고 물어보십니다.',has:0},
 {v:'gosi',t:'고시원',s:'누우면 발이 책상 밑으로 들어갑니다.',has:0},
 {v:'base',t:'반지하 월세',s:'창밖으로 신발이 지나갑니다.',has:500},
 {v:'rent',t:'원룸 월세',s:'침대에서 냉장고 문이 열립니다.',has:1000},
 {v:'jeonse',t:'아파트 전세',s:'2년마다 집주인 전화를 기다립니다.',has:40000},
 {v:'local',t:'이미 내 집 아파트',s:'방이 세 개입니다. 놀러 올 친구는 전부 서울에 있습니다.',has:40000,own:1},

 {v:'share',t:'셰어하우스',s:'방은 내 것이고, 냉장고는 한 칸만 내 것입니다.',has:200},
 {v:'oktop',t:'옥탑방 월세',s:'옥상이 통째로 마당입니다. 엘리베이터는 없습니다.',has:1000},
 {v:'house',t:'이미 내 집 단독주택',s:'관리실이 없습니다. 고장은 전부 직접 고칩니다.',has:42000,own:1}];
NOWHOMES.ord=['parents','gosi','share','base','oktop','rent','jeonse','local','house'];

;

const CHECKED='2026년 12월 23일';
const freshC=()=>({st:'single',area:'cap',own:'never',acct:'0',head:'y',sp:300,work:'emp',ten:'3',job:'office'});
const CQ=[
 ['st','결혼',[['single','미혼'],['soon','1년 안에 결혼 예정'],['married','기혼']]],
 ['area','사는 곳',[['cap','서울·경기·인천'],['etc','그 외 지역']]],
 ['own','집을 가져 본 적',[['never','한 번도 없음'],['past','지금은 없음'],['now','지금 있음']]],
 ['head','세대주',[['y','세대주'],['n','세대원 (부모님 집 등)']]],
 ['acct','청약통장',[['0','없음'],['0.5','1년 미만'],['1','1~2년'],['3','2~5년'],['7','5~10년'],['12','10~15년'],['15','15년 이상']]],
 ['work','일하는 형태',[['emp','회사원 (고용보험 가입)'],['self','자영업'],['free','프리랜서'],['none','쉬는 중']]],
 ['ten','고용보험 가입 기간',[['0.5','1년 미만'],['1','1~3년'],['3','3~5년'],['5','5~10년'],['10','10년 이상']]],
 ['job','하는 일',[['office','사무·회계·행정'],['dev','개발·IT·데이터'],['make','디자인·콘텐츠·미디어'],['sales','영업·판매·상담'],['pro','전문직·연구·교육'],['field','생산·건설·운전·설비'],['care','돌봄·의료·요식·서비스']]]];
const N9='https://nhuf.molit.go.kr/FP/',LINK={
 acct:N9+'FP07/FP0701/FP07010101.jsp',dream:N9+'FP07/FP0701/FP07010301.jsp',score:N9+'FP07/FP0702/FP070207.jsp',rule:'https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=292055',apply:'https://www.applyhome.co.kr',
 did:N9+'FP05/FP0503/FP05030101.jsp',newBuy:N9+'FP05/FP0503/FP05030601.jsp',baby:N9+'FP05/FP0503/FP05030801.jsp',youthRent:N9+'FP05/FP0502/FP05020301.jsp',newRent:N9+'FP05/FP0502/FP05020401.jsp',
 save:'https://www.kinfa.or.kr/financialProduct/youthFutureSavings.do',happy:'https://www.myhome.go.kr/hws/portal/cont/selectHappyHouseView.do',lh:'https://www.lh.or.kr/menu.es?mid=a10401020400',guar:'https://www.gov.kr/portal/rcvfvrSvc/dtlEx/161300000103',leave:'https://www.gov.kr/portal/rcvfvrSvc/dtlEx/999000000008',card:'https://www.gov.kr/portal/rcvfvrSvc/dtlEx/149200000026',
 work24:'https://www.work24.go.kr',bok:'https://www.bokjiro.go.kr',nps:'https://www.nps.or.kr',hf:'https://www.hf.go.kr',wed:'https://www.newsis.com/view/NISX20260804_0003736206',birth:'https://www.ibabynews.com/news/articleView.html?idxno=158653',marry:'https://www.segye.com/newsView/20261222511252',
 bokAI:'https://www.ajunews.com/view/20260818123908045',keis:'https://www.dailian.co.kr/news/view/1684234',stan:'https://digitaleconomy.stanford.edu/news/canariesaug26/',rejob:'https://www.news1.kr/economy/employment-labor/6368189',old:'https://www.khan.co.kr/article/202612161658001'};
const lk=(k,t)=>`<a href="${LINK[k]}" target="_blank" rel="noopener">${t}</a>`;
const GOVSITE={acct:'주택도시기금',dream:'주택도시기금',newBuy:'주택도시기금',newRent:'주택도시기금',baby:'주택도시기금',rule:'주택공급 규칙',apply:'청약홈',save:'서민금융진흥원',leave:'정부24',card:'정부24',work24:'고용24',bok:'복지로',nps:'국민연금공단',hf:'한국주택금융공사',wed:'소비자원 조사 보도',marry:'관련 보도',rejob:'관련 보도',old:'관련 보도'};
const mAdd=(d,m)=>new Date(d.getFullYear(),d.getMonth()+m,1),ym=d=>`${d.getFullYear()}년 ${d.getMonth()+1}월`,MAN=n=>num(n)+'만 원';

const JOB={
 office:{n:'사무·회계·행정',r:'정해진 양식의 문서, 전표, 집계, 회의록이 가장 먼저 자동화돼요. 한국은행도 회계·경리 사무를 AI에 많이 노출되면서 도움은 덜 받는 쪽으로 분류했어요.',to:'숫자를 만드는 사람에서 숫자가 맞는지 책임지고 부서를 설득하는 사람으로. 결산 검토, 내부통제, 예산 조율, 계약 검수가 그 자리예요.',w:['2주 동안 하는 일을 30분 단위로 적고 "양식이 정해진 일"에 표시해요.','표시한 일 가운데 가장 잦은 하나를 AI와 스프레드시트로 자동화해요.','줄어든 시간과 잡아낸 오류를 숫자로 적어 팀에 공유해요.','결산 검토나 예산 조율처럼 판단이 들어가는 일 하나를 맡겠다고 제안해요.']},
 dev:{n:'개발·IT·데이터',r:'2022년 6월부터 4년 동안 청년 일자리는 정보서비스에서 31.4%, 프로그래밍·SI에서 16.6% 줄었어요. 명세대로 만드는 일과 신입 채용이 먼저 줄었어요.',to:'무엇을 만들지 정하고, 나온 결과를 검증하고, 장애와 보안을 책임지는 쪽으로. 특정 산업(의료, 제조, 금융)의 규정과 데이터를 아는 개발자가 유리해요.',w:['지금 맡은 서비스에서 테스트, 배포, 장애 대응 중 가장 약한 곳을 골라요.','AI로 만든 코드를 검증하는 절차(테스트, 리뷰 기준)를 팀 문서로 만들어요.','실제 사용자 한 명의 문제를 끝까지 해결하고 전후 수치를 남겨요.','그 기록으로 이력서를 고치고, 관심 산업의 실무자 세 명을 만나 봐요.']},
 make:{n:'디자인·콘텐츠·미디어',r:'시안, 배너, 요약 글처럼 수량으로 납품하는 일의 단가가 먼저 내려가요. 청년 일자리도 출판에서 27.4% 줄었어요.',to:'한 장을 잘 만드는 사람에서 무엇을 왜 만들지 정하고 끝까지 책임지는 사람으로. 브랜드 기준, 기획, 촬영 현장, 고객과의 조율이 남아요.',w:['최근 작업 열 개를 "시킨 대로"와 "내가 정한 것"으로 나눠요.','AI로 시안 시간을 줄이고, 남는 시간은 문제 정의와 고객 인터뷰에 써요.','작업 하나를 결과 수치(문의, 판매, 체류 시간)까지 추적해 사례로 써요.','건당 요금 대신 월 단위 계약을 고객 한 곳에 제안해요.']},
 sales:{n:'영업·판매·상담',r:'단순 문의 응대와 안내 전화가 먼저 자동화돼요. 사람에게는 화난 고객, 큰 금액, 예외 처리가 남아요.',to:'응대 건수보다 관계와 문제 해결로 평가받는 자리로. 기업 고객 관리, 기술 영업, 현장 컨설팅이 가까워요.',w:['지난달 상담을 "자동으로 끝날 것"과 "내가 있어서 된 것"으로 나눠요.','고객 기록 정리와 제안서 초안은 AI에 맡기고 통화와 방문을 늘려요.','어려운 사례 다섯 개를 해결 과정까지 글로 남겨요.','단가가 높거나 재계약이 있는 상품군으로 옮길 수 있는지 상사와 이야기해요.']},
 pro:{n:'전문직·연구·교육',r:'자료 조사와 초안 작성이 빨라져 보조 인력 채용이 먼저 줄어요. 의사와 교수처럼 책임지는 자리는 AI의 도움을 받는 쪽으로 분류돼요.',to:'자격과 서명, 대면 판단이 필요한 일의 비중을 높이는 쪽으로. 후배를 키우는 역할도 같은 방향이에요.',w:['내 업무에서 법적 책임이나 서명이 붙는 일의 비율을 적어요.','조사와 초안은 AI로 하고, 틀린 곳을 찾는 점검표를 만들어요.','대면 상담, 강의, 현장 업무를 주 1회 늘려요.','내 분야의 질문 스무 개에 답하는 글이나 강의안을 만들어요.']},
 field:{n:'생산·건설·운전·설비',r:'화면 밖에서 일하는 직업은 지금의 생성형 AI에 덜 노출돼요. 대신 로봇과 자율주행이 더 느리지만 큰 변수예요.',to:'기계를 조작하는 사람에서 기계를 고치고 점검하고 안전을 책임지는 사람으로. 설비보전, 전기, 안전관리 자격이 가까워요.',w:['회사에 새로 들어올 자동화 설비가 무엇인지 확인해요.','설비보전, 전기, 안전관리 가운데 지금 일과 겹치는 자격 하나를 골라요.','국민내일배움카드로 야간이나 주말 과정을 신청해요.','몸을 덜 쓰는 점검이나 교육 업무를 1년 안에 맡을 수 있는지 물어요.']},
 care:{n:'돌봄·의료·요식·서비스',r:'사람 곁에서 하는 일은 AI로 대체되기 어려워요. 일자리보다는 낮은 임금과 몸이 상하는 게 더 걱정이에요.',to:'같은 현장에서 자격, 관리, 교육으로 단가를 올리는 쪽으로. 간호·요양의 상위 자격, 매장 관리, 직접 운영이 있어요.',w:['지금 자격에서 한 단계 위 자격과 임금 차이를 확인해요.','근무표, 재고, 기록 업무를 AI와 앱으로 줄여요.','국민내일배움카드로 상위 자격 과정을 신청해요.','허리와 손목처럼 먼저 닳는 곳의 검진을 예약하고, 관리 업무로 갈 시기를 정해요.']}};

function consult(x){
 const a=S.a,c=S.c,pair=isPair(a),now=new Date(),age=S.age,G=gross(S.pay),Gs=c.st==='married'||pair?gross(c.sp):0,mine=G/12,both=G+Gs,cur=c.st==='married'?both:G,h=opt('home'),noHome=c.own!=='now',first=c.own==='never',cap=c.area==='cap',young=age<=34,acct=+c.acct,ten=+c.ten;
 const ages=d=>age+(d-now)/31557600000|0,wedPlan=pair&&c.st!=='married';

 let W=mAdd(now,c.st==='soon'?7:22);if(wedPlan)while(![0,1,6,7].includes(W.getMonth()))W=mAdd(W,1);
 const baby=a.kids?mAdd(now,36):null,buyY=x.p.buy,buyD=mAdd(now,buyY*12),buys=h.c>=20000&&1;

 const P=[],add=(s,n,amt,why,how,k,ck='공식')=>P.push({s,n,amt,why,how,k,ck});
 const dream=young&&noHome&&G<=7000;
 dream?add(1,acct?'청년 주택드림 청약통장으로 전환':'청년 주택드림 청약통장','2년 이상 넣으면 연 4.5%, 월 2만~100만 원',`만 34세 이하, 무주택, 연소득 7,000만 원 이하예요.${age===34?' 올해가 마지막 기회예요.':''}`,acct?'지금 통장의 가입 기간과 회차를 그대로 인정받고 바꿔요. 은행 한 번 방문이면 돼요.':'신분증과 소득 서류를 가지고 은행에서 만들어요. 공공분양은 한 달 25만 원까지만 인정돼요.','dream')
  :noHome&&add(1,acct?'주택청약종합저축 유지':'주택청약종합저축','월 25만 원까지 공공분양 납입액으로 인정',acct?'이미 쌓은 가입 기간이 가장 값진 부분이에요. 해지하면 0으로 돌아가요.':age>34?'청년 통장은 만 34세까지라 일반 통장이 맞아요.':'연소득이 7,000만 원을 넘어 청년 통장 대신 일반 통장이 맞아요.','급한 돈이 필요하면 해지하지 말고 통장을 담보로 빌리는 방법부터 은행에 물어요.','acct');
 if(noHome&&c.head==='y'&&G<=7000)add(1,'청약저축 소득공제','1년에 낸 돈 300만 원까지 40%를 소득에서 공제','무주택 세대주이고 총급여 7,000만 원 이하예요.','은행에 무주택확인서를 다음 해 2월 말까지 내요. 이 서류를 안 내서 못 받는 사람이 많아요.','acct');
 if(young&&c.work!=='none'&&G<=7500)add(2,'청년미래적금',G<=6000?`월 50만 원씩 3년이면 정부가 최소 108만 원을 보탬`:'정부 기여금은 없고 이자에 세금이 없음',`만 34세 이하, 총급여 ${G<=6000?'6,000만':'7,500만'} 원 이하예요. 가구 중위소득 200% 이하 조건도 함께 봐요.`,`2026년 모집은 끝났고 다음 모집은 2027년 1분기 예정이에요.${G<=3600?' 중소기업에 다니면 기여금이 두 배(12%)예요.':''}`,'save');
 if(noHome&&young&&!pair&&c.st!=='married'&&cur<=5000&&age>=19)add(1,'청년 버팀목 전세대출','보증금 3억 원 이하, 최대 1억 5,000만 원, 연 2.2~3.3%','만 19~34세 무주택, 연소득 5,000만 원 이하예요.','순자산 3억 4,500만 원 이하여야 해요. 잔금일과 전입일 중 빠른 날부터 3개월 안에 신청해요.','youthRent');
 if(noHome&&age>=19&&age<=39&&c.st==='single'&&G/12<=640)add(1,'행복주택과 청년 전세임대','행복주택은 시세의 60~80%','19~39세 미혼 무주택이에요. 소득과 자산 기준은 공고마다 확인해야 해요.','마이홈에서 지역을 정해 알림을 켜요. 전세임대는 한도가 수도권 1억 2,000만 원이에요.','happy');
 if(noHome&&G<=6000&&['rent','jeonse'].includes(a.home))add(2,'전세보증금 반환보증 보증료 지원','보증료 최대 40만 원','보증금 3억 원 이하이고 소득이 기준 안일 때 받아요.','전세 계약을 하면 바로 보증에 가입하고 영수증으로 신청해요.','guar');
 if(noHome&&first){const lim=1205;add(acct>=(cap?1:.5)&&ten>=5?1:2,'생애최초 특별공급','추첨으로 뽑아 가점이 낮아도 가능','평생 집을 가진 적이 없어요.',`청약 1순위와 소득세 5년 납부가 필요해요.${ten<5?' 지금은 납부 기간이 모자랄 수 있어요.':''}${c.st==='single'?' 혼자면 전용 60㎡ 이하 추첨 물량만 돼요.':''}${both/12>lim?' 소득이 기준을 넘으면 부동산 자산이 적을 때 추첨 물량을 노려요.':''}`,'rule')}
 if(pair&&noHome){const lim=c.sp>0?1205:1055,m=both/12;add(c.st==='married'?1:2,'신혼부부 특별공급','혼인신고 뒤 7년 동안 지원 가능',m<=lim?`두 사람 소득이 세전 월 ${MAN(m)}으로 기준(3인 이하 ${c.sp>0?'맞벌이 160%':'140%'}, 약 ${MAN(lim)}) 안이에요.`:`두 사람 소득이 세전 월 ${MAN(m)}이라 기준 약 ${MAN(lim)}을 넘어요. 부동산 자산이 적으면 추첨 물량에 지원할 수 있어요.`,'부부가 각자 신청해도 돼요. 배우자가 혼인 전에 당첨된 이력은 문제 삼지 않아요.','rule');
  const okB=both<=8500||Math.min(G,Gs)<=6000,okR=both<=7500||Math.min(G,Gs)<=5000;
  add(okR?2:3,'신혼부부 전세대출 (버팀목)',`최대 ${cap?'2억 5,000만':'1억 6,000만'} 원, 연 1.9~3.3%`,okR?both<=7500?'부부 합산 연소득이 7,500만 원 이하예요.':'합산 소득은 기준을 넘지만 한 사람의 소득이 5,000만 원 이하라 그 사람 이름으로 신청할 수 있어요.':`합산 ${MAN(both)}이고 두 사람 모두 5,000만 원을 넘어요.`,`보증금 ${cap?'4억':'3억'} 원 이하 집이어야 해요. 결혼 3개월 전부터 돼요.`,'newRent');
  if(first)add(okB&&h.c<=60000?2:3,'신혼부부 구입대출 (디딤돌)','최대 3억 2,000만 원, 연 2.55~3.85%',!okB?`합산 ${MAN(both)}이고 두 사람 모두 6,000만 원을 넘어요.`:h.c>60000?`집값 6억 원까지만 돼요. 고른 집(${won(h.c)})은 넘어요.`:both<=8500?'부부 합산 연소득이 8,500만 원 이하예요.':'합산 소득은 넘지만 한 사람의 소득이 6,000만 원 이하라 그 사람 이름으로 신청할 수 있어요.','순자산 5억 1,100만 원 이하, 전용 85㎡ 이하여야 해요.','newBuy')}
 if(a.kids&&noHome){const L=pair&&c.sp>0?20000:13000,q=pair?both:G,ok=q<=L&&(L===13000||Math.max(G,Gs)<=13000);
  add(2,'신생아 특별공급','민영 85㎡ 이하 물량의 10%, 추첨','임신 중에도 지원할 수 있어요. 두 살이 되기 전까지예요.','청약 1순위가 먼저 필요해요. 그래서 통장은 아이보다 먼저예요.','rule');
  add(ok&&h.c<=90000?2:3,'신생아 특례 구입대출','최대 4억 원, 연 1.8~4.5%',ok?h.c<=90000?'소득 기준 안이고 집값도 9억 원 이하예요.':`소득은 맞지만 집값 9억 원까지만 돼요. 고른 집은 ${won(h.c)}이에요.`:'소득이 기준(1억 3,000만 원, 맞벌이 2억 원)을 넘어요.','출산하고 2년 안에 신청해요. 특별공급과 달리 임신 중에는 안 돼요.','baby')}
 if(a.kids>=2&&noHome)add(2,'다자녀 특별공급','미성년 자녀 2명부터','둘째가 태어나면 해당해요.','신혼부부와 다자녀 중 배점이 유리한 쪽을 골라요.','rule');
 if(wedPlan){const eoy=now.getFullYear()===2026&&c.st==='soon';add(2,'혼인지원금 100만 원','한 사람에 50만 원, 부부 100만 원','2027년 1월 1일부터 혼인신고한 부부가 대상이에요. 소득은 보지 않아요.',`2027년 하반기부터 신청받을 예정이고 근거 법은 아직 확인되지 않았어요.${eoy?' 2026년 안에 신고하면 대신 세액공제 50만 원씩을 받아요. 내는 세금이 적으면 2027년 신고가 나을 수 있어요.':''}`,'marry','예정');
  add(2,'혼인·출산 증여공제','부모님이 주는 돈 1억 원까지 증여세 없음 (기본 5,000만 원과 별도)','혼인신고 앞뒤 2년, 또는 출산 뒤 2년 안에 받는 돈이에요.','결혼과 출산을 합쳐 평생 1억 원이에요. 부모와 조부모에게 각각 1억 원씩이 아니에요. 세금이 없어도 신고해 둬요.','marry','보도')}
 if(a.kids){add(2,'출산 지원금','2027년 출생: 첫째 1,000만, 둘째 1,200만, 셋째부터 1,500만 원','소득과 관계없이 모든 출생아가 대상이에요.','2027년 7월 시행 예정이고 1월생부터 소급해요. 지금 제도의 부모급여와 합쳐 비교하면 첫 2년 총액은 비슷하니, 지원금 때문에 출산 시기를 옮길 이유는 없어요.','birth','예정');
  if(c.work==='emp')add(2,'육아휴직 급여','첫 3개월 최대 월 250만, 다음 3개월 200만, 그 뒤 160만 원',ten>=1?'고용보험 180일 조건을 채웠어요.':'고용보험에 180일 이상 들어 있어야 해요. 이직 직후라면 날짜를 세어 봐요.','휴직이 끝나고 12개월 안에 신청해요. 부모가 모두 쓰면 첫 6개월 상한이 올라가요.','leave')}
 add(c.work==='none'||c.work==='emp'?1:2,'국민내일배움카드','5년 동안 300만~500만 원의 훈련비',G/12>=300&&age<45&&c.work==='emp'?'대기업에 다니면서 월 300만 원 이상이면 제외돼요. 중소기업이면 돼요.':'직장인도 재직 중에 쓸 수 있어요.','고용24에서 신청해요. K-디지털 트레이닝 가운데 AI 캠퍼스 과정은 자부담이 없어요.','card');
 if(c.work==='none')add(1,'국민취업지원제도','월 60만 원씩 6개월, 부양가족 1명에 10만 원 추가',age<=34?'만 34세까지는 가구 중위소득 120% 이하면 청년 특례를 신청할 수 있어요.':'가구 중위소득 60% 이하, 재산 4억 원 이하, 최근 2년 안에 100일 이상 일한 경험이 필요해요.','고용24에서 모의 진단을 먼저 해요.','work24');
 if(c.work==='self')add(1,'자영업자 고용보험','폐업하면 월 109만~202만 원을 120~210일','직원 50명 미만 사업주는 스스로 들 수 있어요.','폐업 전 2년 가운데 1년 이상 냈어야 받아요. 어려워진 뒤에 들면 늦어요. 소상공인은 보험료 환급도 확인해요.','work24','보도');
 if(age>=40)add(1,'중장년내일센터','무료 경력 상담과 재취업 지원','만 40세부터예요.','회사를 나온 뒤보다 다니는 동안 가는 편이 나아요. 재직 중 이용 조건은 1350에 물어요.','work24','보도');
 if(age<60)add(1,'국민연금 빈 기간 채우기','안 낸 기간을 최대 119개월까지 나중에 납부','휴직, 실직, 학업으로 비어 있는 달이 있으면 채울 수 있어요.','보험료율이 2027년 10%에서 해마다 0.5%p씩 올라 2033년 13%가 돼요. 채울 생각이면 이른 해가 싸요. 공단에서 내 기록부터 봐요.','nps','보도');
 if(age>=50||a.hp)add(age>=55&&h.own?1:2,'주택연금','살던 집에 살면서 매달 연금','부부 가운데 한 사람이 55세 이상이면 가입해요.','공시가격 12억 원 이하 집이 대상이에요. 늦게 들수록 한 달 금액이 커져요.','hf','보도');
 const CK={공식:'공식 확인',보도:'보도 확인',예정:'시행 예정'},card=p=>`<li><div><h4>${p.n}</h4><b>${p.amt}</b></div><div><p>${p.why}</p><p>${p.how}</p></div><div class="src"><span class="${p.ck==='예정'?'soon':''}">${CK[p.ck]}</span>${lk(p.k,'자세히')}</div></li>`,grp=s=>P.filter(p=>p.s===s);

 const sc=(ag,ac,fam,wedAt)=>{const st=Math.min(30,wedAt??30),n=ag>=st?Math.min(32,2+2*Math.floor(ag-st)):0;return (c.own==='now'?0:n)+Math.min(35,5+fam*5)+(ac<=0?0:ac<1?2:Math.min(17,2+Math.floor(ac)))},wAt=pair?ages(W):null;
 const s0=sc(age,acct,c.st==='married'?1:0,c.st==='married'?Math.min(age,30):null),s5=sc(age+5,acct+5,(pair?1:0)+Math.min(a.kids,1+(a.kids>1)),pair?Math.min(30,wAt):null);
 const need1=cap?24:6,left1=Math.max(0,need1-acct*12),rank1=mAdd(now,left1);

 const E=[],ev=(d,t,p,k)=>{if(d<mAdd(now,0))d=mAdd(now,0);E.push([d,t,p,k])},Q1=new Date(now.getMonth()>=2?now.getFullYear()+1:now.getFullYear(),1,1);
 ev(now,'지출과 예상 연금 확인',`최근 석 달 지출을 적어요. 이 설계는 한 달 ${MAN(x.nowM)}으로 봤어요. 국민연금공단에서 예상 연금도 조회해요.`,'nps');
 if(noHome)ev(now,acct?dream?'청약통장 전환':'청약통장 점검':'청약통장 만들기',acct?`가입 기간은 지키고 자동이체를 공공분양 인정 한도인 월 25만 원에 맞춰요.${x.left<25?' 지금은 여유가 적으니 낼 수 있는 만큼만 넣어요.':''}`:`자동이체는 월 ${x.left>=60?'25만':'10만'} 원으로 시작해요. 통장은 금액보다 시작한 날짜가 중요해요.`,dream?'dream':'acct');
 if(c.st==='soon'&&now.getFullYear()===2026)ev(now,'혼인신고를 올해 할지 내년에 할지 결정','12월 31일까지면 세액공제 50만 원씩, 1월 1일부터면 지원금 50만 원씩(예정)이에요. 세금을 충분히 내고 있으면 확정된 올해가 안전해요.','marry');
 if(noHome&&c.head==='y'&&G<=7000)ev(Q1,'무주택확인서 내기','2월 말까지 은행에 내야 청약저축 공제를 받아요.','acct');
 if(young&&G<=7500&&c.work!=='none')ev(new Date(2027,1,1)>now?new Date(2027,1,1):Q1,'청년미래적금 공고 확인',`1분기 모집 예정이에요. 월 ${MAN(Math.max(10,Math.min(50,Math.round(x.left*.5/10)*10)))}으로 시작해요. 3년 뒤 만기라 ${wedPlan?'신혼집 보증금':'다음 이사 비용'}으로 쓰기 좋아요.`,'save');
 ev(mAdd(now,1),'하는 일 점검',JOB[c.job].w[0]);ev(mAdd(now,3),'자동화 하나 끝내기',JOB[c.job].w[1]);ev(mAdd(now,6),'훈련 신청','국민내일배움카드를 만들고, 지금 하는 일과 이어지는 과정 하나만 골라요.','card');
 if(noHome&&left1)ev(rank1,'청약 1순위 도달',`${cap?'서울과 경기 일부 규제지역 기준 2년이에요. 규제가 없는 수도권은 1년이면 돼요.':'비수도권 기준 6개월이에요.'} 민영은 예치금도 채워요(전용 85㎡ 이하: 서울·부산 300만, 광역시 250만, 그 밖 200만 원).`,'rule');
 if(wedPlan){const m=k=>mAdd(W,k),half=opt('wed').c*share(a);if(a.wed!=='paper'){ev(m(-12),'예식장 세 곳 견적',`${W.getMonth()+1}월은 비수기예요. 평균 비용이 비수기 1,954만, 성수기 2,156만 원이고 가장 싼 달은 1월(1,913만 원)이에요. 최소 보증 인원과 취소 위약금을 계약서로 확인해요.`,'wed');ev(m(-9),'촬영·드레스·메이크업 계약','사진 파일값, 추가 피팅비, 당일 도우미비가 총액에 들어 있는지 물어요.','wed')}
  ev(m(-6),'신혼집 조건 정하기',`두 사람의 돈과 빚을 모두 꺼내 놓고 정해요. 전세대출은 결혼 3개월 전부터 신청할 수 있어요.`,'newRent');ev(m(-2),'신혼집 계약과 대출 신청','잔금일과 전입일 중 빠른 날부터 3개월 안이에요. 확정일자와 반환보증 가입까지 같은 주에 끝내요.','newRent');
  ev(W,a.wed==='paper'?'혼인신고':'예식과 혼인신고',`내 몫 ${MAN(half)}. 신고한 날부터 신혼부부 특별공급 7년이 시작돼요. 소득이 높아 손해 볼까 봐 신고를 미룰 이유는 대부분 사라졌어요.`,'rule')}
 if(baby){ev(mAdd(baby,-10),'임신 준비와 휴직 계획','둘이 언제 얼마나 쉴지 먼저 정해요. 난임 시술 지원은 소득 기준이 없어졌고, 시술 전에 보건소에 신청해요.','leave');ev(mAdd(baby,-6),'신생아 특별공급 노리기','임신 확인서로 지원할 수 있는 때예요.','apply');ev(baby,'출생신고와 지원금 한 번에','주민센터나 정부24에서 출생신고를 하며 함께 신청해요. 사는 지역의 추가 지원금도 물어요.','bok');if(noHome&&pair)ev(mAdd(baby,18),'신생아 특례대출 마감 전 점검','출산하고 2년이 지나면 신청할 수 없어요.','baby')}
 if(buys&&noHome){ev(mAdd(buyD,-12),`${h.t}, 1년 전 점검`,`모아야 할 현금은 ${won(x.cash)}이에요. ${x.lim&&h.v!=='jeonse'?`수도권 규제지역 대출은 이 가격대에서 최대 ${won(x.lim)}이에요.`:'대출 한도는 그때 규칙으로 다시 봐요.'} 모자라면 집을 바꾸는 편이 미루는 것보다 쉬워요.`,'hf');ev(buyD,h.v==='jeonse'?'전세 입주':`${h.t} 마련`,h.v==='jeonse'?'등기부를 계약일과 잔금일에 두 번 확인해요.':'취득세, 중개보수, 이사비는 집값과 별도예요. 잔금 전에 금액을 받아 따로 준비해요.','hf')}
 for(const [y,t,p,k] of [[45,'경력 중간 점검','지금 일을 60세까지 할 수 있는지 판단해요. 업무를 완전히 바꿔 재취업하면 하던 일을 이어 간 사람보다 첫 시급이 10.4% 낮았어요. 업종보다 업무를 이어 가세요.','rejob'],[50,'퇴직 3년 전 준비','가장 오래 다닌 직장을 떠나는 평균 나이가 53세예요. 중장년내일센터 상담, 자격 하나, 예전 동료 열 명에게 연락하기.','old'],[55,'연금 받을 순서 정하기','퇴직연금, 개인연금, 국민연금을 언제부터 받을지 정해요. 집이 있으면 주택연금 금액도 조회해요.','hf']])if(age<y&&a.ret>y-3)ev(mAdd(now,(y-age)*12),`${y}세, ${t}`,p,k);
 ev(mAdd(now,Math.max(1,(a.ret-age)*12)),`${a.ret}세, 은퇴`,`${a.ret<65?`국민연금까지 ${65-a.ret}년이 비어 있어요. 이 기간의 생활비가 따로 있어야 해요.`:'국민연금과 바로 이어져요.'} 건강보험이 지역가입으로 바뀌는지 먼저 확인해요.`,'nps');
 E.sort((p,q)=>p[0]-q[0]);S.plan=E.map(e=>[+e[0],e[1],e[2]]);
 const yrs=[...new Set(E.map(e=>e[0].getFullYear()))],cal=(L)=>L.map(y=>`<div class="yr"><h4>${y}년<small>${age+Math.max(0,y-now.getFullYear())}세</small></h4><ol>${E.filter(e=>e[0].getFullYear()===y).map(e=>`<li><b>${e[0].getMonth()+1}월</b><div><strong>${e[1]}</strong><p>${e[2]}${e[3]?' '+lk(e[3],GOVSITE[e[3]]||'자세히'):''}</p></div></li>`).join('')}</ol></div>`).join('');

 const wc=wedPlan?opt('wed').c*share(a):0,gap=Math.max(0,wc+x.nowM*3-S.save),ready=x.left>0?mAdd(now,Math.ceil(gap/x.left)):null;
 const wedTxt=!wedPlan?'':`<section><h3>결혼은 ${ym(W)}을 기준으로 잡았어요</h3><p>${a.wed==='paper'?`혼인신고만 하면 결혼식 비용이 없으니 날짜는 신혼집에 맞추면 돼요.`:gap<=0?`지금 모은 돈으로 결혼식 내 몫 ${MAN(wc)}과 석 달 생활비를 모두 낼 수 있어요. 돈 때문에 미룰 이유는 없어요.`:ready?`결혼식 내 몫 ${MAN(wc)}과 비상금 석 달 치를 채우는 때는 ${ym(ready)}이에요. ${ready<=W?'예식보다 먼저라 일정이 맞아요.':'예식보다 늦어요. 예식 규모를 줄이거나 날짜를 그 뒤로 옮기는 편이 빚으로 시작하는 것보다 나아요.'}`:'지금은 매달 남는 돈이 없어 결혼 비용을 모을 수 없어요. 날짜보다 고정비를 먼저 정리해야 해요.'}</p><p>예식장은 1년 전부터 보면 여유가 있어요(업계 통설이고 공식 통계는 없어요). 비수기 평일 대관료는 성수기 주말 점심의 69% 수준이에요. ${lk('wed','한국소비자원 조사 보도')}</p><p><b>혼인신고는 언제?</b> ${both>8500?`두 사람 연소득을 합치면 약 ${MAN(both)}이에요. ${Math.min(G,Gs)<=6000?'합산 기준은 넘지만 한 사람 기준으로 정책대출을 받을 수 있어 미룰 이유가 작아요.':'정책대출 소득 기준을 넘어요. 신고를 미뤄도 각자 기준에 걸릴 수 있으니, 청약과 증여공제 일정에 맞추는 것이 나아요.'}`:`두 사람 연소득을 합쳐도 약 ${MAN(both)}이라 신혼부부 구입대출 소득 기준 안이에요. 예식 전후로 바로 신고해도 불리하지 않아요.`}</p></section>`;

 const pays=[250,250,250,200,200,200,160,160,160,160,160,160].map((m,i)=>Math.min(m,i<6?mine:mine*.8)),six=[250,250,300,350,400,450].reduce((q,m)=>q+Math.min(m,mine),0),tot=pays.reduce((q,v)=>q+v,0);
 const kidTxt=!a.kids?'':`<section><h3>아이가 태어나는 해의 현금</h3>${c.work==='emp'?`<p>육아휴직을 1년 쓰면 급여는 모두 약 ${MAN(tot)}, 한 달 평균 ${MAN(tot/12)}이에요. 지금 월급보다 한 달 ${MAN(Math.max(0,S.pay-tot/12))} 적으니 <b>휴직 전에 ${MAN(Math.max(0,S.pay-tot/12)*12)}</b>을 따로 모아 둬요.</p>${pair&&c.sp>0?`<p>아이가 생후 18개월이 되기 전에 부모가 모두 휴직하면 첫 6개월 상한이 올라 내 급여가 ${MAN(six)}이 돼요. 혼자 쓸 때(${MAN(pays.slice(0,6).reduce((q,v)=>q+v,0))})보다 ${MAN(six-pays.slice(0,6).reduce((q,v)=>q+v,0))} 많아요.</p>`:''}<p class="fine">통상임금을 세전 월급과 같다고 본 계산이에요. 수당이 많으면 더 적어요. ${lk('leave','정부24 육아휴직 급여')}</p>`:`<p>육아휴직 급여는 고용보험에 든 사람만 받아요. ${c.work==='none'?'취업 뒤 180일을 채우고 출산하는 순서가 유리해요.':'프리랜서와 자영업자를 위한 육아수당은 예산만 통과했고 조건은 아직 공고되지 않았어요.'} 쉬는 동안 쓸 석 달 생활비 ${MAN(x.nowM*3)}을 먼저 마련해요.</p>`}<p>아이의 첫 2년에 받는 지원금은 첫째 기준 2,200만 원 안팎이에요. 이 설계서의 비용에는 넣지 않았으니 받는 만큼 여유예요.</p></section>`;

 const J=JOB[c.job],old=age>=50,D=[[1,120,120],[3,150,180],[5,180,210],[10,210,240],[99,240,270]].find(q=>ten<q[0])[old?2:1],day=Math.max(66048,Math.min(68100,mine*10000*12/365*.6)),ui=day*D/10000,mon=S.save/x.nowM,low=need(a,{quit:age+10,after:.7}),f50=freeAge(a,S.pay+50),f0=freeAge(),hi=['office','dev','make','sales'].includes(c.job),goalM=hi?12:6;
 const jobTxt=`<section><h3>${age<30?'첫 경력을 어떻게 쌓을지가 가장 급해요':age<50?'같은 일을 하면서 역할을 옮겨야 할 때예요':'업종은 바꿔도 하던 업무는 이어 가세요'}</h3>
 <p>${J.r}</p><p><b>옮겨 갈 곳.</b> ${J.to}</p>
 <p>${age<30?'젊을수록 영향이 커요. 미국 자료에서 AI에 많이 노출된 직업의 22~25세 고용은 기대치보다 19% 낮았고, 원인은 해고보다 신규 채용 감소였어요. 그래서 짧은 강좌를 여러 개 듣는 것보다, 월급이 조금 적어도 선배에게 배우면서 AI를 쓰는 자리가 나아요.':age<50?'경력자에게는 청년과 같은 감소가 나타나지 않았어요. 설명하기 어려운 경험이 쌓인 직업에서는 오히려 고용이 늘었어요. 그 경험을 AI로 검증하고 전달하는 역할이 유리해요.':'오래 일한 사람이 업무를 완전히 바꿔 재취업하면 첫 시급이 하던 일을 이어 간 사람보다 10.4% 낮았고, 10년 넘게 다닌 사람은 손해가 더 컸어요. 같은 업무를 다른 업종이나 작은 회사에서 이어 가는 길부터 찾아요.'}</p>
 <h4>앞으로 12주</h4><ol class="weeks">${J.w.map((t,i)=>`<li><b>${i*3+1}~${i*3+3}주</b><span>${t}</span></li>`).join('')}</ol>
 <p><b>12주 뒤 판단 기준.</b> 줄인 시간이나 늘어난 결과를 숫자 하나로 말할 수 있으면 계속해요. 맡은 일이 그대로면 회사 안에서 옮길 자리를 찾고, 6개월 뒤에도 같으면 이직을 준비해요.</p>
 <p class="fine">근거: ${lk('bokAI','한국은행 2026년 8월 분석')}은 4년 동안 줄어든 청년 일자리 28만 5,000개 가운데 94%가 AI에 많이 노출된 업종이라고 봤어요. ${lk('keis','한국고용정보원')}은 청년 인구 감소의 영향도 커서 AI 탓으로 단정하기 어렵다고 봐요. 해외 수치는 ${lk('stan','스탠퍼드 디지털경제연구소')}, 재취업 임금은 ${lk('rejob','보도')}이에요. 옮겨 갈 곳과 12주 계획은 이 자료를 바탕으로 한 제안이에요.</p></section>
 <section><h3>일이 줄어드는 시대에 버티는 구조</h3><p>직업 하나를 맞히는 것보다, 일이 한동안 끊겨도 무너지지 않게 만드는 편이 확실해요. 나의 숫자로 계산했어요.</p>
 <div class="figs"><div><b>${mon>=1?num(Math.floor(mon))+'개월':'한 달 미만'}</b><span>모은 돈으로 버티는 기간. 목표는 ${goalM}개월, ${MAN(x.nowM*goalM)}</span></div><div><b>${c.work==='emp'?MAN(ui):'없음'}</b><span>${c.work==='emp'?`비자발적으로 그만둘 때 구직급여 총액 (${D}일, 2026년 기준)`:'구직급여. 고용보험에 들어 있지 않아요'}</span></div><div><b>+${MAN(Math.max(0,low-need(a)))}</b><span>10년 뒤 월급이 30% 줄 때 지금부터 더 필요한 월급</span></div><div><b>${f50===null?'그래도 불가':f50+'세'}</b><span>한 달 50만 원을 더 벌 때 은퇴 나이 (지금은 ${ageTxt(f0)})</span></div></div>
 <ul class="tips"><li><b>고정비부터 낮춰요.</b> ${c.work==='emp'?`구직급여는 한 달 200만 원 안팎이에요. 지금 지출 ${MAN(x.nowM)}에서 ${x.nowM>200?MAN(x.nowM-200)+'을 언제든 줄일 수 있게':'모자라는 달이 없게'} 약정과 할부를 정리해요.`:`수입이 0원인 달에도 나가는 돈이 ${MAN(x.nowM)}이에요. 약정과 할부부터 정리해요.`}</li>
 <li><b>두 번째 수입은 지금 하는 일에서 만들어요.</b> 새로운 부업보다 ${({office:'작은 가게의 장부와 지원금 서류 정리',dev:'동네 병원이나 공장의 반복 업무 자동화',make:'고객 한 곳의 콘텐츠를 매달 맡는 계약',sales:'작은 회사의 거래처 관리 대행',pro:'강의, 자문, 원고',field:'주말 점검과 수리',care:'방문 서비스나 소규모 수업'})[c.job]}처럼 이미 아는 일이 빨라요. 회사원이면 겸업 규정을 먼저 봐요.</li>
 <li><b>회사를 나오면 신청은 바로 해요.</b> 구직급여는 그만둔 다음 날부터 12개월 안에 다 받아야 해요. 늦게 신청하면 남은 날이 사라져요.${c.work==='emp'?' 급여 일수를 절반 넘게 남기고 재취업해 1년을 다니면 남은 금액의 절반을 받아요.':''}</li>
 <li><b>돈과 관계없는 역할을 하나 둬요.</b> 일주일에 하루, ${a.kids?'아이와 동네에서':a.pet!=='none'?'반려동물과 이웃 사이에서':'동네나 모임에서'} 나를 기다리는 자리를 만들어요. 일이 줄어도 일정이 남는 사람이 덜 흔들려요. 통계가 아니라 제 의견이에요.</li></ul></section>`;

 const top=[[now,],...E].slice(1,4),A0=grp(1),B0=grp(2),X0=grp(3),stale=now>new Date(2027,5,30);
 const form=`<section class="cq"><h3>정확도를 높이는 질문</h3><p>고르는 대로 아래 일정과 제도가 바뀌어요. 답은 이 기기에만 남아요.</p><div class="edit">${CQ.filter(q=>q[0]!=='ten'||c.work==='emp').map(([k,t,o])=>`<label for="c-${k}">${t}<select id="c-${k}" data-cq="${k}">${o.map(([v,n])=>`<option value="${v}" ${c[k]===v?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}${pair||c.st==='married'?`<label for="c-sp">배우자 월급 (세후)<select id="c-sp" data-cq="sp">${[0,150,200,250,300,350,400,500,600,800,1200].map(v=>`<option value="${v}" ${+c.sp===v?'selected':''}>${v?num(v)+'만 원':'소득 없음'}</option>`).join('')}</select></label>`:''}</div></section>`;
 return {form,now:A0.length,main:`${stale?`<section><p><b>이 제도 정보는 ${CHECKED} 기준이에요.</b> 시간이 지났으니 금액과 조건을 공식 페이지에서 꼭 다시 확인하세요.</p></section>`:''}
 <section><h3>가장 먼저 할 일 세 가지</h3><ol class="three">${top.map(e=>`<li><strong>${e[1]}</strong><p>${e[2]}</p>${e[3]?lk(e[3],GOVSITE[e[3]]||'자세히'):''}</li>`).join('')}</ol></section>
 <section><h3>연도별 일정</h3><p>고른 삶에서 거꾸로 계산했어요. 날짜는 목표이고, 하나가 밀리면 뒤도 함께 옮기면 돼요.</p><div class="cal">${cal(yrs.slice(0,3))}</div>${yrs.length>3?`<details id="later"><summary>${yrs[3]}년부터 은퇴까지</summary><div class="cal">${cal(yrs.slice(3))}</div></details>`:''}<div class="row"><button id="ics">캘린더 파일로 받기</button></div><p id="icsmsg" aria-live="polite"></p></section>
 <section><h3>나에게 해당하는 제도</h3><p>입력한 내용으로 가린 것이라 "가능성이 높음"까지만 말할 수 있어요. 세전 연소득은 약 ${MAN(G)}으로 봤어요. 자산과 가구 소득은 신청 전에 따로 확인하세요.</p>${A0.length?`<h4>지금 신청하거나 준비할 수 있는 것</h4><ul class="prog">${A0.map(card).join('')}</ul>`:''}${B0.length?`<h4>때가 되면 해당하는 것</h4><ul class="prog">${B0.map(card).join('')}</ul>`:''}${X0.length?`<details id="nope"><summary>지금 계획으로는 안 되는 것과 이유</summary><ul class="prog">${X0.map(card).join('')}</ul></details>`:''}<p class="fine">${CHECKED} 확인. "공식 확인"은 정부나 기관 페이지, 법령 원문에서 읽은 것이고 "보도 확인"은 언론 보도로 확인한 것이에요. "시행 예정"은 예산은 통과했지만 법령이나 세부 공고가 남은 것이에요.</p></section>
 ${noHome?`<section><h3>청약은 ${s0>=60?'가점으로 승부할 수 있어요':'가점보다 추첨과 특별공급이 먼저예요'}</h3><p>지금 가점은 84점 만점에 약 <b>${s0}점</b>, 계획대로면 5년 뒤 약 <b>${s5}점</b>이에요. ${age<30&&c.st!=='married'?'무주택 기간은 만 30세나 혼인신고부터 세기 때문에 지금은 0점이에요. ':''}${s0<60?'가점은 시간이 지나야 오르니, 그동안은 추첨으로 뽑는 생애최초'+(pair?', 신혼부부':'')+(a.kids?', 신생아':'')+' 물량을 봐요.':''}</p><p>${buys&&h.v!=='jeonse'?h.c>150000?`고른 집은 ${won(h.c)}이라 규제지역에서 대출이 최대 ${won(x.lim)}까지예요. 이 집만 기다리기보다 6억~9억 원대 공공분양이나 경기도 새 아파트에서 시작해 옮겨 가는 길이 현실적이에요.`:`고른 집은 ${won(h.c)}이에요. ${h.c<=60000?'정책대출을 쓸 수 있는 가격대라 무리한 대출 없이 갈 수 있어요.':'신생아 특례대출은 9억 원, 디딤돌은 6억 원까지라는 점을 기억하고 동네를 골라요.'}`:'집을 살 계획이 아니어도 통장은 유지해요. 나중에 마음이 바뀌어도 가입 기간은 되돌릴 수 없어요.'}</p><p class="fine">${lk('score','가점 계산표')}, ${lk('rule','주택공급에 관한 규칙')}. 규제지역은 서울 전역과 경기 일부예요. 통장 점수의 세부 구간은 청약홈에서 정확히 계산하세요.</p></section>`:''}
 ${wedTxt}${kidTxt}${jobTxt}`};
}

function icsFile(){const f=t=>{const d=new Date(t);return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`},esc=t=>t.replace(/<[^>]+>/g,'').replace(/([,;\\])/g,'\\$1');
 const fold=l=>{const o=[];let s='',n=0;for(const ch of l){const b=new TextEncoder().encode(ch).length;if(n+b>72){o.push(s);s=' ';n=1}s+=ch;n+=b}o.push(s);return o.join('\r\n')};
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//life-birdseye//KO',...(S.plan||[]).flatMap(([t,a,b],i)=>['BEGIN:VEVENT',`UID:life-${i}-${t}@birdseye`,`DTSTAMP:${f(Date.now())}T000000Z`,`DTSTART;VALUE=DATE:${f(t)}`,fold('SUMMARY:'+esc(a)),fold('DESCRIPTION:'+esc(b)),'END:VEVENT']),'END:VCALENDAR'].join('\r\n')}

;



let LIFE=85;const EVER=()=>LIFE>=1000,lifeT=()=>num(LIFE);const sync=()=>{LIFE=S.a.live||85};
const BASE=176, RENT0=20, SECOND=101, OLD1=198, OLD2=298, WAGE=1.07, LOAN=.03, COLLEGE=1330;

const wage=()=>S.pay||200;
const EX_SHORT={trip:'해외여행',coffee:'커피와 배달',fan:'덕질',parents:'부모님 용돈',golf:'골프',gym:'헬스장',bag:'명품 가방',sub:'구독 서비스'};
const freshA=()=>({home:'parents',job:'work',mate:'solo',wed:'paper',kids:0,edu:'avg',pet:'none',car:'bus',life:1,ex:[],old:'park',live:85,ret:60});


const fresh=()=>({v:4,c:freshC(),step:-1,cast:0,me:0,now:'rent',age:31,pay:300,save:3000,a:freshA(),done:{},keep:'',hist:[],end:'',view:'',u:'',uh:[],got:0});
let S=fresh();
const qOf=k=>Q.find(q=>q.k===k), opt=(k,a=S.a)=>qOf(k).o.find(o=>o.v===a[k]);
const num=n=>Math.round(n).toLocaleString('ko-KR');
const won=n=>{n=Math.round(n);if(n<0)return '−'+won(-n);let e=Math.floor(n/10000),m=n%10000;if(!e)return num(n)+'만 원';m=Math.round(m/100)*100;if(m===10000){e++;m=0}return `${num(e)}억${m?' '+num(m)+'만':''} 원`};
const j=(w,a,b)=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return w+(c>0?a:b)}; // 받침에 맞는 조사
const isPair=a=>['dual','single','landlord','heir'].includes(a.mate);
const share=a=>a.mate==='dual'?.5:a.mate==='landlord'?.1:a.mate==='heir'?.01:1;
const CATS=['집','결혼식','자녀','반려동물','이동 수단','생활비','포기 못 하는 것','노후','국민연금','주택연금','하는 일','연인'];

function pension(a,R){const y=Math.max(0,Math.min(R,60)-Math.min(26,S.age)),b=Math.min(gross(wage())/12,637);return y<10?0:.43*(319+b)/2*Math.min(40,y)/40*(a.mate==='dual'?2:1)}
const canHP=a=>{const h=opt('home',a);return !!h.own&&h.c<=170000}; // 공시가격 12억 원 이하만 가입

function plan(a,R=a.ret,age=S.age){
  const two=isPair(a),N=Math.max(LIFE,R)-age,W=R-age,rows=Array.from({length:N},()=>CATS.map(()=>0)),ev=[];
  const put=(y,c,v)=>{if(y<N||c!==2)rows[Math.max(0,Math.min(N-1,y))][c]+=v};
  const h=opt('home',a),split=a.mate==='friends'?1/3:1,buy=Math.min(10,Math.max(1,W-1));
  if(h.c){put(buy,0,h.c*split);if(h.v==='jeonse')put(N-1,0,-h.c*split);ev.push([age+buy,h.m?'보증금':h.v==='jeonse'?'전세 입주':h.t+' 마련',0])}
  if(h.m)for(let y=0;y<N;y++)put(y,0,h.m*12*split);
  if(opt('job',a).c)put(1,10,opt('job',a).c);
  if(two){const w=opt('wed',a);put(2,1,w.c);ev.push([age+2,w.v==='paper'?'혼인신고':'결혼식',1])}
  for(let k=0;k<a.kids;k++){const b=3+k*2;for(let y=0;y<18;y++)put(b+y,2,opt('edu',a).c/18);for(let y=19;y<23;y++)put(b+y,2,COLLEGE);ev.push([age+b,`${NTH[k]} 태어남`,2])}
  const p=opt('pet',a);for(let y=0;y<15;y++)put(y,3,p.c/15);
  const c=opt('car',a);if(c.c)for(let y=0;y<W;y+=10)put(y,4,c.c);
  const m=qOf('ex').o.reduce((s,o)=>s+(a.ex.includes(o.v)?(o.m||300*(two?2:1)/12):0),0),lv=(opt('mate',a).m||0)*12;
  for(let y=0;y<W;y++){put(y,4,(c.m||0)*12);put(y,5,living1(a)*12);put(y,6,m*12)}
  if(lv)for(let y=0;y<N;y++)put(y,11,lv);
  const o=opt('old',a);if(o.c&&N>W)put(W,7,o.c);
  for(let y=W;y<N;y++)put(y,7,((two?OLD2:OLD1)+o.m)*12);
  const pen=pension(a,R);if(pen)for(let y=Math.max(0,65-age);y<N;y++)put(y,8,-pen*12);
  if(a.hp&&canHP(a))for(let y=Math.max(buy,70-age);y<N;y++)put(y,9,-Math.min(h.c,120000)*.003078*12*split);
  ev.push([R,'은퇴',7]);
  return {rows,ev:ev.sort((x,y)=>x[0]-y[0]),W,N,buy,pen};
}
const NTH=['첫째','둘째','셋째','넷째','다섯째'];
const memo=new Map();
function cost(a,R=a.ret,age=S.age){const k=JSON.stringify([a,R,age,wage(),LIFE,S.me|0]);if(!memo.has(k)){if(memo.size>4000)memo.clear();const p=plan(a,R,age);memo.set(k,{...p,year:p.rows.map(r=>r.reduce((s,v)=>s+v,0)),cat:CATS.map((_,i)=>p.rows.reduce((s,r)=>s+r[i],0))})}return memo.get(k)}

const living1=a=>(BASE-(opt('home',a).m?RENT0:0)+(isPair(a)?SECOND:0))*a.life;
const total=(a,R)=>cost(a,R).cat.reduce((s,v)=>s+Math.max(0,v),0);


function sim(a,pay,o={}){const p=cost(a,o.R??a.ret),s=share(a),loan=o.loan??LOAN,bal=[];let b=S.save,int=0;
  for(let i=0;i<p.N;i++){const g=b<0?b*loan:b*(o.r||0);int-=g;let inc=i<p.W?pay*12:0;if(o.quit&&S.age+i>=o.quit)inc*=o.after;if(o.gap===i)inc=0;if(o.grow)inc*=(1+o.grow)**i;b+=g+inc-p.year[i]*s+(o.add?.[i]||0);bal.push(b)}
  return {bal,int,end:b}}
const needs=new Map();
function need(a=S.a,o={}){const key=JSON.stringify([a,o,S.age,wage(),S.save,LIFE,S.me|0]);if(needs.has(key))return needs.get(key);if(needs.size>6000)needs.clear();
  let lo=0,hi=1000,v=0;if(sim(a,0,o).end<0){while(sim(a,hi,o).end<0&&hi<1e9)hi*=2;for(let i=0;i<44;i++){const m=(lo+hi)/2;sim(a,m,o).end<0?lo=m:hi=m}v=hi}needs.set(key,v);return v}

function freeAge(a=S.a,pay=wage(),o={}){for(let R=S.age+1;R<=Math.max(100,LIFE);R++)if(sim(a,pay,{...o,R}).end>=0)return R;return null}

const CK={home:[0],job:[10],mate:[11],wed:[1],kids:[2],pet:[3],car:[4],life:[5],ex:[6],old:[7]};
const part=(k,a=S.a)=>(CK[k]||[]).reduce((s,i)=>s+Math.max(0,cost(a).cat[i]),0);
const priceOf=(k,o,a=S.a)=>part(k==='edu'?'kids':k,{...a,[k]:k==='ex'?[o.v]:o.v});
const spend=(a=S.a,on=null)=>Object.keys(CK).reduce((s,k)=>s+(!on||on[k]?part(k,a):0),0);
const help=(a=S.a,on=null)=>spend(a,on)*(1-share(a));

const jobPay=(a=S.a)=>opt('job',a).p,earn=(a=S.a)=>jobPay(a)*12*Math.max(0,a.ret-S.age);
const short=n=>{n=Math.max(0,n);const t=(x,u)=>(x<10?String(Math.round(x*10)/10):num(x))+u;return n<1?'0원':n>=1e8?t(n/1e8,'조 원'):n>=9950?t(n/1e4,'억 원'):num(Math.max(1,Math.round(n/100)*100||Math.round(n)))+'만 원'};
const balance=(a,pay)=>sim(a,pay).bal;
function net(g){ // 세전 연봉 → 세후 월급. 본인만 공제하는 어림값
  const mo=g/12,ins=(Math.min(mo,637)*.0475+mo*(.03595+.004724+.009))*12;
  const d=g<=500?g*.7:g<=1500?350+(g-500)*.4:g<=4500?750+(g-1500)*.15:g<=10000?1200+(g-4500)*.05:Math.min(2000,1475+(g-10000)*.02);
  const b=Math.max(0,g-d-150-ins);let t=0,p=0;
  for(const [u,r] of [[1400,.06],[5000,.15],[8800,.24],[15000,.35],[30000,.38],[50000,.4],[100000,.42],[1e12,.45]]){if(b>p)t+=(Math.min(b,u)-p)*r;p=u}
  const cr=Math.min(t<=130?t*.55:71.5+(t-130)*.3,g<=3300?74:g<=7000?66:g<=12000?50:20);
  return (g-ins-(t-cr)*1.1)/12;
}
function gross(n){let lo=0,hi=1e7;for(let i=0;i<60;i++){const m=(lo+hi)/2;net(m)<n?lo=m:hi=m}return hi}
const steps=(a=S.a)=>Q.filter(q=>(q.k!=='wed'||isPair(a))&&(q.k!=='edu'||a.kids));

const ASK=['home','job','mate','wed','kids','pet','car','live','old'];
const usable=q=>q.k==='ret'?q.o.filter((o,i)=>o.v>=S.age+3&&(i===q.o.length-1||o.v<LIFE-1)):q.o;

function cuts(a=S.a,limit=4){const now=need(a),c=[];for(const q of steps(a)){if(q.multi){for(const e of a.ex)c.push({k:'ex',t:EX_SHORT[e]+' 끊기',a:{...a,ex:a.ex.filter(x=>x!==e)}});continue}
  if(q.k==='mate'||q.k==='kids'||q.k==='live')continue;let b;for(const o of usable(q)){if(o.v===a[q.k])continue;const x={...a,[q.k]:o.v},n=need(x);if(n<now-1&&(!b||n>b.n))b={k:q.k,v:o.v,t:q.k==='ret'?(o.v===LIFE-1?o.t+' 일하기':`은퇴를 ${o.t}로 미루기`):`${q.n}: ${o.t}`,a:x,n}}if(b)c.push(b)}
  if(!a.hp&&canHP(a))c.push({k:'hp',t:'집을 물려주지 않고 주택연금 받기',a:{...a,hp:1}});
  return c.map(x=>({...x,d:now-need(x.a)})).filter(x=>x.d>=1).sort((x,y)=>y.d-x.d).slice(0,limit)}

function trim(goal,max=40){let a=S.a;for(let i=0;i<max&&need(a)>goal;i++){const c=cuts(a,99).filter(x=>x.k!==S.keep&&!(x.k==='ret'&&x.v>65))[0];if(!c)break;a=c.a}return a}
const diff=(a,b)=>[...Q.filter(q=>!q.multi&&a[q.k]!==b[q.k]&&steps(a).includes(q)).map(q=>`${q.n}: ${opt(q.k,a).t} → ${opt(q.k,b).t}`),...a.ex.filter(e=>!b.ex.includes(e)).map(e=>EX_SHORT[e]+' 끊기'),...(b.hp&&!a.hp&&canHP(b)?['집은 주택연금으로 돌려 노후에 쓰기']:[])];

function raise(a=S.a){if(sim(a,wage()).end>=0)return 0;let lo=0,hi=1;if(sim(a,wage(),{grow:1}).end<0)return null;for(let i=0;i<40;i++){const m=(lo+hi)/2;sim(a,wage(),{grow:m}).end<0?lo=m:hi=m}return hi}

const rand=L=>L[Math.random()*L.length|0];
function anyLife(){const a=freshA();for(const q of Q)if(ASK.includes(q.k))a[q.k]=rand(q.o.filter(o=>!o.off)).v;if(!isPair(a))a.wed='paper';return a}
const nowList=()=>NOWHOMES.ord.map(v=>NOWHOMES.find(o=>o.v===v));


const genOf=o=>o.g||(o.far?1:0);
const evn=g=>[...JSON.stringify([4,Q.map(q=>[q.k,q.o.filter(o=>genOf(o)<=g).map(o=>o.v)])])].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7),EVN=evn(3),EVN2=evn(2),EVN1=evn(1),EVN0=evn(0);// 고른 것을 이름(v)으로 적어 두어서 그대로 이어 간다
function revive(v){if(!v||typeof v!=='object'||!v.a)return fresh();const n=(x,d)=>Number.isFinite(x)?x:d,f=fresh(),keep={age:Math.max(20,Math.min(60,n(v.age,f.age))),pay:Math.max(0,n(v.pay,f.pay)),save:Math.max(0,n(v.save,f.save)),me:Math.max(0,Math.min(7,n(v.me,0)|0)),now:NOWHOMES.some(o=>o.v===v.now)?v.now:f.now,got:v.got??(v.pay!=null&&v.pay!==f.pay||v.step>0&&v.step<steps().length)?1:0/* got이 없던 때의 기록 */};
  if(![EVN,EVN2,EVN1,EVN0].includes(v.ev))return {...f,...keep};return {...f,...v,...keep,a:{...freshA(),...v.a},c:{...freshC(),...v.c},done:v.done||{},hist:v.hist||[],u:typeof UNITS!=='undefined'&&unitOf(v.u)?v.u:'',uh:Array.isArray(v.uh)?v.uh.filter(k=>unitOf(k)).slice(-8):[]}}

;




const IN=k=>S.now===k,TINY=()=>['gosi','base','rent','share','oktop'].includes(S.now),HUGE=a=>['pent','mansion'].includes(a.home),FOLKS=a=>1+(isPair(a)||a.mate==='cyborg'?1:0)+a.kids;
const RX=[

['job',a=>IN('share')&&a.job==='chair','회장님도 아침에는 화장실 줄을 섭니다.'],
['job',a=>IN('share')&&a.job==='none','하우스메이트가 다 출근하면 거실이 전부 내 것입니다.'],
['job',a=>IN('oktop')&&a.job==='farmer','옥상 상추부터 시작합니다.'],
['mate',a=>IN('share')&&a.mate==='friends','같이 사는 사람이 둘 더 늘었습니다.'],
['mate',a=>IN('share')&&isPair(a),'신혼집 거실에 모르는 사람이 앉아 있습니다.'],
['mate',a=>IN('oktop')&&a.mate==='heir','엘리베이터를 찾다가 그냥 돌아갈 뻔했습니다.'],
['pet',a=>IN('oktop')&&a.pet==='horse','말이 계단을 못 올라옵니다.'],
['pet',a=>!TINY()&&a.pet==='horse'&&['yard','jeju','hanok','city','pangyo','mansion'].includes(a.home),'마당 풀을 안 뽑아도 됩니다. 말이 다 먹습니다.'],
['kids',a=>!a.kids&&S.age>=45,'명절에 세뱃돈이 조금만 나갑니다.'],
['mate',a=>a.mate==='single'&&a.job==='none','둘 다 출근을 안 합니다. 알람도 안 맞춥니다.'],
['pet',a=>IN('oktop')&&a.pet==='dog','산책은 옥상에서 합니다. 한 바퀴에 20초 걸립니다.'],
['pet',a=>IN('share')&&['cat','cats','both'].includes(a.pet),'하우스메이트가 밥을 한 번 더 줍니다. 고양이가 자꾸 커집니다.'],
['car',a=>IN('house')&&['used','sedan','sport'].includes(a.car),'내 집 앞인데 늘 다른 차가 서 있습니다.'],
['old',a=>a.old==='choir'&&a.job==='singer','은퇴한 가수라서 자꾸 솔로를 맡습니다.'],
['old',a=>a.old==='choir'&&a.job==='chair','합창단에서도 회장을 맡았습니다.'],
['old',a=>a.old==='camper'&&a.home==='mars','화성은 어디에 세워도 빈자리입니다.'],
['old',a=>a.old==='camper'&&a.home==='deep','캠핑을 하려면 먼저 물 밖으로 나가야 합니다.'],
['old',a=>a.old==='camper'&&a.car==='bus','평생 버스를 탔습니다. 운전 연수부터 받습니다.'],
['old',a=>a.old==='space'&&a.job==='astro','은퇴했는데 다시 회사로 올라갑니다.'],
['old',a=>a.old==='space'&&a.home==='mars','화성보다 지구에 가까워서 면회가 편합니다.'],
['job',a=>a.home==='mars'&&a.job==='alba','화성에 하나뿐인 편의점입니다. 손님도 거의 없습니다.'],
['job',a=>a.home==='mars'&&a.job==='astro','집이 화성이라 재택근무입니다.'],
['job',a=>a.home==='mars'&&a.job==='farmer','화성에서 감자를 심습니다. 영화에서는 잘 자랐습니다.'],
['job',a=>HUGE(a)&&a.job==='paint','벽이 넓어서 자기 그림을 다 걸 수 있습니다.'],
['old',a=>a.old==='farm'&&a.job==='farmer','은퇴했는데 다시 밭으로 갑니다.'],
['car',a=>a.car==='jet'&&a.job==='astro','전용기가 회사 로켓보다 느립니다.'],
['kids',a=>a.home==='mars'&&a.kids>0&&a.kids<4,'아이에게 지구가 어디 있는지 가르쳐야 합니다.'],
['pet',a=>a.home==='mind'&&['dog','both'].includes(a.pet),'산책도 누워서 다녀옵니다.'],
['pet',a=>a.home==='deep'&&['cat','cats','both'].includes(a.pet),'고양이가 하루 종일 창밖의 물고기를 봅니다.'],
['car',a=>a.home==='mars'&&a.car==='bus','화성에는 아직 버스 노선이 없습니다.'],
['car',a=>a.home==='deep'&&['used','sedan','sport','driver'].includes(a.car),'바다 밑에는 달릴 길이 없습니다. 세워만 둡니다.'],
['job',a=>IN('gosi')&&a.job==='chair','옆방 사람이 우리 회사 신입 사원입니다.'],
['job',a=>TINY(a)&&a.job==='land','건물이 있는데 본인은 월세로 삽니다.'],
['job',a=>IN('parents')&&a.job==='none'&&S.age<35,'부모님이 출근하실 때 아직 자고 있습니다.'],
['job',a=>HUGE(a)&&a.job==='alba','그 집에서 편의점으로 출근합니다. 이웃들은 점주인 줄 압니다.'],
['job',a=>HUGE(a)&&a.job==='none','이런 집에 살면 백수라고 안 부릅니다. 투자자라고 부릅니다.'],
['mate',a=>a.mate==='cyborg'&&IN('gosi'),'콘센트가 하나라서 휴대폰과 번갈아 충전합니다.'],
['mate',a=>a.mate==='cyborg'&&IN('parents'),'어머니가 밥을 두 그릇 차리셨습니다. 아직 말씀을 못 드렸습니다.'],
['mate',a=>a.mate==='heir'&&a.job==='none','드라마에서 많이 본 조합입니다.'],
['mate',a=>a.mate==='dual'&&a.job==='none','한 명은 출근하고 한 명은 배웅합니다.'],
['mate',a=>IN('parents')&&isPair(a),'신혼집이 부모님 집입니다. 배우자에게는 시댁이거나 처가입니다.'],
['mate',a=>IN('parents')&&a.mate==='friends','친구 둘이 온다고 부모님께는 아직 말씀 안 드렸습니다.'],
['mate',a=>TINY(a)&&a.mate==='friends','셋이 누우면 화장실 갈 때 한 명을 밟습니다.'],
['mate',a=>HUGE(a)&&['landlord','heir'].includes(a.mate),'집도 있고 배우자도 부자입니다. 더 고를 것이 없습니다.'],
['wed',a=>IN('parents')&&['hotel','top'].includes(a.wed),a=>`결혼식은 ${a.wed==='top'?'재벌가처럼':'호텔에서'} 하고 신혼집은 부모님 집입니다.`],
['wed',a=>HUGE(a)&&a.wed==='paper','이런 집에 살면서 혼인신고만 합니다. 부자는 이렇게 됩니다.'],
['wed',a=>a.mate==='landlord'&&a.wed==='hotel','건물이 있는데 식장을 따로 빌렸습니다.'],
['wed',a=>a.mate==='heir'&&a.wed==='paper','배우자 집에서 전화가 계속 옵니다.'],
['kids',a=>a.kids===3&&TINY(a),a=>`방 하나에서 ${FOLKS(a)+(a.mate==='friends'?2:0)}명이 잡니다.`],
['kids',a=>a.kids===2&&TINY(a),'집이 좁아서 숨바꼭질이 금방 끝납니다.'],
['kids',a=>a.kids>0&&a.kids<4&&a.mate==='cyborg','아이가 왜 한 명만 충전하냐고 물어봅니다.'],
['kids',a=>a.kids>0&&a.kids<4&&a.mate==='solo','혼자 키우면 화장실도 문을 열고 갑니다.'],
['kids',a=>a.kids>0&&a.kids<4&&a.mate==='ai','AI가 자장가는 불러 줍니다. 기저귀는 못 갑니다.'],
['kids',a=>a.kids>0&&a.kids<4&&a.mate==='friends','아이에게 같이 사는 이모 삼촌이 둘 생겼습니다.'],
['pet',a=>TINY(a)&&a.pet==='horse','집주인에게는 아직 말하지 않았습니다.'],
['pet',a=>TINY(a)&&a.pet==='cats','방 하나에 고양이가 다섯입니다. 집주인은 모릅니다.'],
['car',a=>a.car==='jet'&&TINY(a),'집보다 비행기가 큽니다.'],
['car',a=>a.car==='jet'&&a.job==='alba','비행기에서 내려 편의점으로 출근합니다.'],
['car',a=>a.car==='bus'&&a.job==='chair','회장님이 버스를 타면 비서도 같이 탑니다.'],
['car',a=>a.car==='used'&&a.job==='chair','회장님 차가 제일 작아서 임원들이 차를 못 바꿉니다.'],
['car',a=>IN('parents')&&a.car==='sport','부모님 집 앞에 스포츠카를 세워 둡니다. 동네가 다 압니다.'],
['car',a=>TINY(a)&&a.car==='driver','기사님 집이 더 넓습니다.'],
['car',a=>a.pet==='horse'&&a.car==='bus','말이 있는데 버스를 탑니다.'],
['car',a=>a.kids>=2&&a.car==='sport',a=>`두 명이 타는 차입니다. 식구는 ${FOLKS(a)}명입니다.`],
['car',a=>a.kids===2&&a.car==='bike','앞에 하나, 뒤에 하나 태우고 달립니다.'],
['car',a=>a.home==='metro'&&a.car==='bus','광역버스는 만석이라 두 대쯤 보내고 탑니다.'],
['old',a=>a.old==='robot'&&['ai','cyborg'].includes(a.mate),'연인도 간병인도 충전이 필요합니다.'],
['old',a=>a.old==='cruise'&&a.car==='yacht','요트를 타다가 더 큰 배로 갈아탑니다.'],
['old',a=>a.old==='silver'&&a.kids>=3,a=>`아이 ${a.kids}명이 면회 순서를 정했습니다.`],
['old',a=>EVER()&&a.old==='robot','로봇이 먼저 고장 납니다. 그때는 이쪽이 간병합니다.'],
['old',a=>EVER()&&a.old==='silver','신입 어르신들에게 식당 자리를 알려 줍니다.'],
['old',a=>a.old==='villa'&&['gosi','base'].includes(a.home),'평생 아껴서 마지막에 별장을 샀습니다.']];
const sayOf=(k,o,a=S.a)=>{const r=RX.find(r=>r[0]===k&&r[1](a)),d=o.s||'';return r?typeof r[2]==='function'?r[2](a):r[2]:d};
const nowSay=o=>o.s||'';

const TALK={
home:{gosi:['me. 누우면 발이 벽에 닿네.','off. 저기요, 조용히 좀 해 주세요.'],base:['me. 지금 밤이야?','off. 아니요, 오후 두 시예요.'],parents:['me~ 엄마, 나 왔어.','mom. 언제 나간다고 했지?'],rent:['me~ 그래도 내 방이다.','off. 옆집인데요, 소리가 다 들려요.'],local:['me. 다들 언제 놀러 올래?','off. 서울 올라오면 연락해.'],jeonse:['me. 벌써 2년이 됐어?','off. 보증금 5천만 원 올릴게요.'],
 yard:['me~ 상추가 잘 자랐네.','off. 어제 고라니가 먹던데요.'],jeju:['me~ 창문 열면 바다야.','off. 나 이번 주말에 가도 돼?'],metro:['me~ 새집 냄새 난다.','off. 회사까지는 얼마나 걸려?'],hanok:['me. 저기, 여기 집인데요.','man. 사진 한 장만 찍을게요.'],shoph:['me~ 나도 이제 건물주다.','boss. 사장님, 화장실 물 새요.'],seoul:['me. 이게 서울 평균이라고요?','boss. 네, 대출 상담은 이쪽입니다.'],city:['me~ 이제 밤에 뛰어도 된다.','off. 감이 담 밖으로 떨어졌어요.'],river:['me~ 집에서 한강이 보여.','off. 저 다리는 이름이 뭐야?'],pangyo:['me~ 집 안에 마당이 있어.','off. 유리창은 누가 닦아?'],gang:['me. 녹물이 나오는데요.','off. 그래서 비싼 거예요.'],pent:['me~ 여기서 불꽃축제가 다 보여.','off. 우리 친척인 거 알지?'],mansion:['me. 현관까지 멀어요?','staff. 차로 모시겠습니다.'],deep:['me~ 택배는 문 앞에 두세요.','off. 문 앞이 바다인데요.'],mind:['me~ 여기서는 내가 집주인이야.','off. 밥은 먹고 누워 있는 거지?'],mars:['me. 치킨 배달되나요?','off. 네. 일곱 달 걸려요.']},
job:{none:['me. 내일부터 출근 안 해요.','mom. 회사에서 잘렸니?'],alba:['me. 봉투 필요하세요?','co. 아니요. 아, 주세요.'],small:['me. 저 먼저 퇴근하겠습니다.','boss~ 벌써? 우린 가족이잖아.'],gov:['me. 그건 옆 창구입니다.','man. 옆에서 여기로 가래요.'],rider:['me. 문 앞에 두고 갑니다.','man. 벨 누르지 말라고 썼는데요.'],shop:['me~ 어서 오세요. 첫 손님이세요.','mom~ 엄마야.'],big:['me. 엄마, 나 붙었어.','mom~ 이모한테 벌써 말했다.'],doc:['me. 그냥 감기입니다.','old. 인터넷에는 큰 병이라던데요.'],tuber:['me~ 오늘은 먹방입니다.','co. 식었어요. 다시 찍을게요.'],land:['me~ 월세 들어왔다.','co. 사장님, 천장에서 물 새요.'],chair:['me. 내 농담이 재미없었나?','staff~ 아닙니다, 회장님. 하하.'],paint:['me~ 하얀 캔버스가 제일 좋아.','mom. 그럼 아직 안 그린 거니?'],singer:['me~ 한 곡만 더 할게요.','man. 세 곡 전에도 그러셨어요.'],farmer:['me~ 토마토가 빨개졌다.','old. 새가 먼저 알더라.'],toon:['me. 오늘은 배경만 그리면 돼.','co. 배경이 전쟁터인데요.'],astro:['me. 엄마, 나 내일 우주 가.','mom. 겉옷 챙겨라. 춥다.']},
mate:{solo:['me. 치킨 한 마리 주세요.','off. 젓가락은 몇 개 드릴까요?'],friends:['me. 오늘 설거지 누구야?','f. 어제는 내가 했어.'],ai:['me~ 오늘 힘들었어.','mate~ 고생했어. 결제일은 25일이야.'],cyborg:['me. 내 말 듣고 있어?','mate. 잠깐만, 업데이트 중이야.'],single:['me~ 나만 믿어.','mate~ 믿지. 근데 카드값 봤어?'],dual:['me~ 우리 월급날이 두 번이야.','mate. 카드값 나가는 날도 두 번이야.'],landlord:['me~ 첫눈에 반했어요.','mate. 저한테요, 건물한테요?'],heir:['me~ 여기 떡볶이 맛있어.','mate. 이건 어떻게 먹는 거야?']},
wed:{paper:['me. 벌써 끝났어?','mate~ 응. 국밥 먹으러 가자.'],small:['me. 작게 하기로 했잖아.','mate. 이게 작게 한 거래.'],avg:['me~ 와 주셔서 감사합니다.','off. 뷔페는 몇 층이에요?'],hotel:['me. 이 꽃은 다 어떻게 해?','mate~ 이모들이 벌써 챙기셨어.'],top:['me. 저 헬기에는 누가 탔어?','mate. 케이크가 타고 왔대.']},
kids:{0:['me~ 주말에는 늦잠 자야지.','off. 손주는 언제 보여 줄 거니?'],1:['me~ 눈이 나를 닮았네.','gran. 아니다, 우리 집 얼굴이다.'],2:['kid. 쟤가 먼저 그랬어.','kid2. 아니야, 쟤가 먼저야.'],3:['me. 꽃병 누가 깼어?','kid. 우리 아니야.'],5:['off~ 애국자시네요.','me. 그 말 오늘만 세 번째예요.']},
pet:{none:['me. 고양이 영상이나 봐야지.'],turtle:['me. 너는 몇 살까지 사니?','pet. 너보다는 오래.'],cat:['me~ 비싼 캣타워 사 왔어.','pet. 나는 상자가 좋은데.'],dog:['me. 비 오는데 꼭 나가야 돼?','pet! 산책!'],both:['me. 둘이 사이좋게 지내.','pet. 쟤는 언제 가?'],cats:['me. 내 자리는 어디야?','pet. 바닥.'],horse:['me~ 같이 엘리베이터 타자.','man. 저는 다음 거 탈게요.']},
car:{bus:['me. 저 이번에 내려요.','off. 저도 내려요.'],bike:['me~ 차 안 막히고 좋네.','off. 잠시만요, 지나갈게요.'],used:['me. 에어컨 켜니까 안 올라가네.','off. 뒤차인데요, 먼저 갈게요.'],sedan:['me~ 새 차 냄새 난다.','off. 비닐은 언제 뜯을 거야?'],sport:['me. 지금 시속 몇이야?','off. 20이요. 자전거가 앞질렀어요.'],driver:['me. 오늘 길이 막히네요.','car. 네, 한숨 주무세요.'],yacht:['me* 멀미 나.','off. 아직 출발 안 했습니다.'],jet:['me. 늦어서 죄송해요.','off. 괜찮습니다. 사장님 비행기예요.']},
live:{85:['me~ 이만하면 많이 살았지.','off. 요즘은 다들 그만큼 살아요.'],100:['me. 생일 초가 몇 개야?','off. 케이크가 안 보여요.'],120:['me. 막내가 몇 살이더라?','off. 올해 여든이요.'],1000:['me. 주민등록증 사진이 900년 됐어.','off. 본인 맞으세요?'],150:['me. 나 젊을 때는 말이야.','off. 본 사람이 아무도 없어요.']},
old:{farm:['me~ 상추 좀 가져가.','old. 어제도 줬잖아.'],park:['me. 한 수만 물러 줘.','old. 아까도 물러 줬어.'],robot:['me. 내가 이 얘기 했나?','robot. 네, 오늘 네 번째입니다.'],silver:['me. 반장은 누가 됐어?','old. 투표 다시 하자던데.'],cruise:['me. 오늘이 무슨 요일이지?','old~ 몰라. 밥 먹으러 가자.'],villa:['me. 라면 하나만 먹을까?','old. 의사 선생님이 보고 계셔.']}};

const TALKIF=[
['job','none',()=>!S.pay,['me. 오늘도 집에 있을 거예요.','mom. 그럼 빨래 좀 널어라.']],
['mate','dual',a=>a.job==='none',['me~ 잘 다녀와.','mate. 설거지는 해 놔.']],
['kids',0,()=>S.age>=45,['me~ 주말에는 늦잠 자야지.','off. 토요일에 등산 간다며.']],
['pet','horse',()=>IN('oktop'),['me~ 조금만 더 올라와 봐.','man. 말이 1층에 앉았는데요.']],
['pet','horse',a=>!['metro','seoul','gang','river','pent'].includes(a.home),['me~ 오늘부터 여기가 네 집이야.','man. 벌써 방에 들어갔는데요.']],
['live',120,a=>!a.kids,['me. 여보세요? 누구세요?','off. 기네스북입니다. 아직 계시죠?']]];
const talkOf=(k,v,now,a=S.a)=>!now&&TALKIF.find(t=>t[0]===k&&t[1]===v&&t[2](a))?.[3]||TALK[k]?.[v]||(k==='home'?[now?'me. 지금은 여기 살아요.':'me~ 여기서 살고 싶다.']:[]);

const SHOUT={
home:{rent:'me! 독립이다!!',pangyo:'me! 쿵! 유리였네!',deep:'me! 아뿔싸! 창문 열 뻔했다!',mind:'me! 앗! 나도 복근이 있다!'},
job:{tuber:'me! 아뿔싸! 녹화 안 눌렀다!',toon:'me! 아뿔싸! 오늘이 마감!'},
mate:{solo:'me! 닭 다리 두 개 다 내 거!!'},
wed:{avg:'me! 아뿔싸! 반지 어디 갔지?'},
car:{bus:'me! 아뿔싸! 반대로 탔다!',sedan:'me! 아뿔싸! 벌써 긁었다!'},
live:{100:'me! 앗! 초가 케이크보다 많다!'}};
const mixOf=(k,v,L)=>SHOUT[k]?.[v]?[SHOUT[k][v]]:L;

const OFF9=Object.fromEntries([
['옆방','저기요, 조용히 좀 해 주세요.','작년에도 그러셨잖아요.','라면 물 올렸는데 드실래요?','계란은 누가 가져와요?'],
['옆집','옆집인데요, 소리가 다 들려요.'],
['이웃','아니요, 오후 두 시예요.','어제 고라니가 먹던데요.','감이 담 밖으로 떨어졌어요.','애국자시네요.','요즘은 다들 그만큼 살아요.','창문 쪽으로 오세요.','그거 가로등이에요.','저쪽에서도 구경하고 있어요.','혼자 다 쓰실 거예요?'],
['친구','서울 올라오면 연락해.','나 이번 주말에 가도 돼?','회사까지는 얼마나 걸려?','저 다리는 이름이 뭐야?','유리창은 누가 닦아?','그래도 집은 있잖아.','어디로 갈 건데?','어제랑 똑같아. 젖었어.','너 아직도 거기 살아?','짐 안 싸서 좋겠다.'],
['엄마','밥은 먹고 누워 있는 거지?','손주는 언제 보여 줄 거니?','방 좀 치워라.','그게 언제인데?','이번 달에는 나간다며.','그럼 밥값을 내.','거기 운동기구 넣어 놨는데.'],
['집주인','보증금 5천만 원 올릴게요.','다음 달부터 5만 원 올릴게요.','저희가 들어와서 살려고요.','계약 연장하실 거죠?','그럼 10만 원 올릴게요.','보증금 확인했습니다.'],
['부동산','그래서 비싼 거예요.'],['친척','우리 친척인 거 알지?'],['택배 기사','문 앞이 바다인데요.'],['치킨집','네. 일곱 달 걸려요.','젓가락은 몇 개 드릴까요?'],['하객','뷔페는 몇 층이에요?'],
['승객','저도 내려요.'],['뒷사람','잠시만요, 지나갈게요.'],['뒤차','뒤차인데요, 먼저 갈게요.'],['친구','토요일에 등산 간다며.'],['기네스북','기네스북입니다. 아직 계시죠?'],['친구','비닐은 언제 뜯을 거야?'],['옆자리','20이요. 자전거가 앞질렀어요.'],['선장','아직 출발 안 했습니다.'],['기장','괜찮습니다. 사장님 비행기예요.'],
['손주','케이크가 안 보여요.','본 사람이 아무도 없어요.'],['첫째','올해 여든이요.'],['공무원','본인 맞으세요?'],
['관리실','누워 있는 몸은 그대로입니다.','몇 년째인지 물어보셔야죠.','두 번째 분은 내년에 오십니다.'],['지구','20분 전에 뭐라고 하셨어요?'],['은행','은행입니다. 매달 1일에 뵙겠습니다.'],['모르는 사람','축하드립니다.']].flatMap(([n,...T])=>T.map(t=>[t,n])));

const TYPE9=['한방파','욜로파','신중파','저축파','눈치파','느긋파','친절파','깜빡파'];
const HELLO=['me~ 인생은 한 방이지.','me~ 일단 놀고 생각하자.','me. 비 온다고 해서요.','me. 저금은 조금 했어요.','me. 저요?','me~ 천천히 해요.','me. 뭐 드시겠어요?','me. 열쇠를 어디 뒀더라.'];

Object.assign(TALK.home,{share:['me. 화장실 줄이 길네요.','co. 저는 어제부터 섰어요.'],oktop:['me~ 하늘이 제일 가깝다.','pal. 여름에는 해도 제일 가까워.'],house:['me. 비가 새는데요.','man. 이 집이 저보다 나이가 많네요.']});
Object.assign(TALK.old,{choir:['me. 어디까지 불렀지?','old. 아직 시작 안 했어.'],camper:['me~ 오늘은 바다 앞에서 자자.','old. 어제 그 바다잖아.'],space:['me. 면회는 언제 와?','old. 로켓표가 없대.']});
for(const [k,L] of Object.entries({home:{share:'me! 누가 내 샴푸 썼어?!'},old:{space:'me! 앗! 틀니가 떠다닌다!'}}))SHOUT[k]={...SHOUT[k],...L};

const today=()=>{const q=typeof location!=='undefined'&&/[?&]day=(\d{4})-(\d\d)-(\d\d)/.exec(location.search);return q?new Date(+q[1],q[2]-1,+q[3],12):new Date()};
const season=(d=today())=>d.getMonth()===11?'eve':d.getMonth()===0?'jan':d.getFullYear()===2027&&d.getMonth()===1&&d.getDate()<=7?'seol':'';
const TRAILER=[
 ...(season()?[['roof','me pal','me:hop fx:firework',season()==='eve'?'me~ 내년에는 돈 좀 모아야지.':'me~ 올해는 돈 좀 모아야지.','pal. 작년에도 그 말 했어.']]:[]),
 ['bank','me boss','me:hop','me. 이 집 사려면 얼마나 필요해요?','boss. 월급이 얼마신데요?'],
 ['wed','me mate','fx:petals','me. 이 봉투에는 이름이 없네.','mate. 그게 제일 많이 들었어.'],
 ['office','me boss','','me. 저 먼저 퇴근하겠습니다.','boss~ 벌써? 우린 가족이잖아.'],
 ['home','me cat','cat:hop box@1.2,.7:drop','me~ 비싼 캣타워 사 왔어.','cat. 나는 상자가 좋은데.'],
 ['ward','me mate kid','me:hop','me~ 눈이 나를 닮았네.','mate~ 우는 것도 닮았어.'],
 ['park','me old','','me. 한 수만 물러 줘.','old. 아까도 물러 줬어.']];

;

const CAST={p1b:['p1b',0.74],p1k:['p1k',1.3],p1t:['p1t',1.72],p1y:['p1y',1.76],p1m:['p1m',1.74],p1o:['p1o',1.68],p2b:['p2b',0.74],p2k:['p2k',1.27],p2t:['p2t',1.62],p2y:['p2y',1.65],p2m:['p2m',1.63],p2o:['p2o',1.55],p3b:['p3b',0.74],p3k:['p3k',1.3],p3t:['p3t',1.72],p3y:['p3y',1.76],p3m:['p3m',1.74],p3o:['p3o',1.68],p4b:['p4b',0.74],p4k:['p4k',1.27],p4t:['p4t',1.62],p4y:['p4y',1.65],p4m:['p4m',1.63],p4o:['p4o',1.55],dad:['dad',1.76],mom:['mom',1.64],gran:['gran',1.52],waiter:['waiter',1.78],farm:['farm',1.7],rich:['rich',1.62],bench:['bench',1.32],dance:['dance',1.66],robot:['robot',2],cat:['cat',0.62],dog:['dog',0.6],both:['both',0.75],horse:['horse',2.5],turtle:['turtle',0.6],tree1:['tree1',4],tree2:['tree2',4],pine:['pine',4],divi:['divi',3]};
const CREDIT=[["AI 연인", "Tentoonstelling Vrijgezellenmachines in Amsterdams Stedelijk Museum Robot An (Anefo 928-8958)", "https://commons.wikimedia.org/wiki/File:Tentoonstelling_Vrijgezellenmachines_in_Amsterdams_Stedelijk_Museum_Robot_An%2C_Bestanddeelnr_928-8958.jpg", "네덜란드 국립기록원, CC0"], ["고양이", "Een jonge poes bij een vaas met rozen (Anefo 191-0295)", "https://commons.wikimedia.org/wiki/File:Een_jonge_poes_bij_een_vaas_met_rozen%2C_Bestanddeelnr_191-0295.jpg", "네덜란드 국립기록원, CC0"], ["강아지", "English Bulldog posing in profile", "https://commons.wikimedia.org/wiki/File:English_Bulldog_posing_in_profile.jpg", "Wikimedia Commons, CC0"], ["고양이와 강아지", "Poes en hond dierendag (Anefo 904-2266)", "https://commons.wikimedia.org/wiki/File:Poes_en_hond_dierendag%2C_Bestanddeelnr_904-2266.jpg", "네덜란드 국립기록원, CC0"], ["말", "Russellshepherd", "https://commons.wikimedia.org/wiki/File:Russellshepherd.jpg", "Wikimedia Commons, Public domain"], ["거북이", "Schildpad aan lijn (Anefo 254-5103)", "https://commons.wikimedia.org/wiki/File:Schildpad_aan_lijn%2C_Bestanddeelnr_254-5103.jpg", "네덜란드 국립기록원, CC0"], ["가로수", "Boom in het verkeer (Anefo 932-9286)", "https://commons.wikimedia.org/wiki/File:Boom_in_het_verkeer%2C_Bestanddeelnr_932-9286.jpg", "네덜란드 국립기록원, CC0"], ["마당 나무", "Boom in de herfst (Anefo 189-0893)", "https://commons.wikimedia.org/wiki/File:Boom_in_de_herfst%2C_Bestanddeelnr_189-0893.jpg", "네덜란드 국립기록원, CC0"], ["소나무 역을 맡은 전나무", "Kerstboom op Dam in Amsterdam (Anefo 929-4736)", "https://commons.wikimedia.org/wiki/File:Kerstboom_op_Dam_in_Amsterdam%2C_Bestanddeelnr_929-4736.jpg", "네덜란드 국립기록원, CC0"], ["제주 바람을 맡은 나무", "Aruba Divi-divi boom (Anefo 516030 028)", "https://commons.wikimedia.org/wiki/File:Aruba_Divi-divi_boom%2C_Bestanddeelnr_516030_028.tif", "네덜란드 국립기록원, CC0"]];

const FACES=[['p1y','p1m','p1o'],['p2y','p2m','p2o'],['p3y','p3m','p3o'],['p4y','p4m','p4o'],['dad','dad','p3o'],['mom','p4m','p4o'],['waiter','p1m','p1o'],['rich','rich','gran']];
const face9=(me,y)=>FACES[(me|0)%8][y<42?0:y<65?1:2];


const staff9=(me,Y)=>face9(me,Y)==='waiter'?'p3y':'waiter';/* 일곱째 얼굴은 웨이터 그림이라 직원이 다른 사람이다 */
const apart9=(me,Y,t,y)=>'p'+(t%4+1)+(y<42?'y':y<65?'m':'o')===face9(me,Y)&&y>=20?t+2:t;

const mom9=(me,y)=>y>=42?face9(me,y)==='p4o'?'p2o':'p4o':face9(me,y)==='mom'?'p2m':'mom';
const dad9=(me,y)=>y>=42?face9(me,y)==='p1o'?'p3o':'p1o':face9(me,y)==='dad'?'p1m':'dad';

;












const ALBA=200,RAISE=1.3,SALARY=['small','gov','big','work'];
const LINES9=[['home','집'],['wed','결혼식'],['kids','아이'],['car','탈것'],['life','생활비'],['old','노후'],['pet','동물'],['job','가게 여는 돈'],['mate','연인'],['ex','취미']];

const nowHome=()=>{const n=NOWHOMES.find(o=>o.v===S.now)||NOWHOMES[0];return {...qOf('home').o.find(o=>o.v===n.v),...n}};
const worthOf=h=>h.has||0;
let BK=null;
function book(a=S.a){const key=JSON.stringify([a,S.now,S.age,S.pay,S.save,LIFE]);if(BK?.key===key)return BK;
  const A=S.age,R=Math.min(a.ret<A+3?A+5:a.ret,LIFE),N=LIFE-A,W=Math.max(1,R-A),h=opt('home',a),h0=nowHome(),job=opt('job',a),car=opt('car',a),pet=opt('pet',a),old=opt('old',a),two=isPair(a),sh=share(a),cut=a.mate==='friends'?1/3:1;
  const out=Array.from({length:N},()=>({})),inn=Array.from({length:N},()=>0),put=(i,k,v)=>{if(i>=0&&i<N&&v)out[i][k]=(out[i][k]||0)+v};

  const stay=h.v===h0.v,move=stay?0:h.own||h.c>=9000?Math.min(Math.max(3,Math.min(10,50-A)),Math.max(1,W-1)):1,wed=2,carAt=Math.min(4,Math.max(1,W-1)),gone=two&&EVER()?Math.max(3,90-A):N+1,promo=Math.min(W-1,Math.max(2,Math.round((EVER()?Math.min(W,40):W)*.45))),gap=[2,1].find(g=>A+3+g*(a.kids-1)<=47)||0,adopt=a.kids>0&&!gap,born=Array.from({length:a.kids},(_,k)=>3+k*gap),worth=stay?0:worthOf(h0);
  const price=stay?0:h.c*cut,home=Math.max(0,price-worth);
  put(move,'home',home);if(worth>price&&move<N)inn[move]+=worth-price;
  for(let i=0;i<N;i++){
    if(h.m&&i>=move)put(i,'home',h.m*12*cut);
    inn[i]+=i>=W?0:i===0?S.pay*12:job.p*12*(SALARY.includes(job.v)&&i>=promo?RAISE:1);
    if(i<W){const rent=i<move?h0.m||0:0,room=(i<move?h0.m:h.m)?RENT0:0;put(i,'life',((BASE+(two&&i>=wed&&i<gone?SECOND:0)-room)*a.life+rent)*12);put(i,'ex',qOf('ex').o.reduce((s,o)=>s+(a.ex.includes(o.v)?(o.m||25*(two?2:1))*12:0),0));if(car.m&&i>=carAt)put(i,'car',car.m*12)}
    else put(i,'old',((two&&i<gone?OLD2:OLD1)+(old.m||0))*12);
    if(i>=1&&i<gone&&opt('mate',a).m)put(i,'mate',opt('mate',a).m*12);
    if(i>=5&&i<20)put(i,'pet',(pet.c||0)/15)}
  for(let i=carAt;i<W&&car.c;i+=10)put(i,'car',car.c);
  put(1,'job',job.c||0);if(two)put(wed,'wed',opt('wed',a).c);if(W<N)put(W,'old',old.c||0);
  for(const b of born){for(let y=0;y<18;y++)put(b+y,'kids',opt('edu',a).c/18);for(let y=19;y<23;y++)put(b+y,'kids',COLLEGE)}
  const pen=pension(a,R);for(let i=Math.max(0,65-A);i<N;i++)inn[i]+=(i<gone?pen:pension({...a,mate:'solo'},R))*12;
  const year=out.map(r=>Object.values(r).reduce((s,v)=>s+v,0));let help=0;if(two)for(let i=wed;i<Math.min(N,gone);i++){const v=year[i]*(1-sh);inn[i]+=v;help+=v}
  const bal=[S.save];for(let i=0;i<N;i++)bal.push(bal[i]+inn[i]-year[i]);
  const sum=Object.fromEntries(LINES9.map(([k])=>[k,out.reduce((s,r)=>s+(r[k]||0),0)])),total=year.reduce((s,v)=>s+v,0),income=inn.reduce((s,v)=>s+v,0);

  const shown=nice(total),years=shown/(ALBA*12);
  return BK={key,a,A,R,N,W,h,h0,stay,move,wed,carAt,promo,gone,born,adopt,worth,help,pen,out,inn,year,bal,sum,total,income,shown,years,low:Math.min(...bal),high:Math.max(...bal)}}

function nice(n){const u=n<1e6?100:n<1e8?1e4:n<1e9?1e5:1e6;return Math.round(n/u)*u}

function money(n){n=Math.round(n);if(n<0)return '−'+money(-n);const t=Math.floor(n/1e8),e=Math.floor(n%1e8/1e4),m=n%1e4;return [t?num(t)+'조':'',e?num(e)+'억':'',!t&&m?num(m)+'만':''].filter(Boolean).join(' ')+(n?' 원':'0원')}
const yearsT=y=>y<1?'1년이 안 걸립니다':num(y)+'년';

function lines9(B=book()){const L=LINES9.map(([k,t])=>[k,t,B.sum[k]<1e6?Math.round(B.sum[k]/100)*100:nice(B.sum[k])]).filter(l=>l[2]>0),d=B.shown-L.reduce((s,l)=>s+l[2],0);L.sort((x,y)=>y[2]-x[2]);if(L[0])L[0][2]+=d;return L.sort((x,y)=>y[2]-x[2])}


const near9=v=>Math.sign(v)*(Math.abs(v)<1e4?Math.round(Math.abs(v)/100)*100:nice(Math.abs(v)));
function purse9(B=book()){const J=opt('job',B.a),first=S.pay*12,up=SALARY.includes(J.v)?Math.max(0,B.W-B.promo):0,work=J.p*12*(Math.max(0,B.W-1)+up*(RAISE-1)),back=B.stay||B.move>=B.N?0:Math.max(0,B.worth-(B.h.c||0)*(B.a.mate==='friends'?1/3:1)),pens=B.income-first-work-B.help-back,k=(J.t.charCodeAt(J.t.length-1)-44032)%28;
  const L=[['모은 돈',S.save,''],['올해 월급',first,`지금 월급 ${num(S.pay)}만 원, 열두 달치`],[`${J.t}${k>0&&k!==8?'으로':'로'} 버는 돈`,near9(work),`${B.A+1}세부터 ${num(B.R)}세까지, 한 달 ${money(J.p)}${up?', 승진 후 30% 인상':''}`,1],['배우자가 내는 돈',near9(B.help),'',1],['이사하고 남는 돈',near9(back),'지금 집값에서 새 집값을 뺀 금액',1],['국민연금',near9(pens),'65세부터',1]].filter(l=>l[1]>0);
  L.push(['이 인생에 드는 돈',-B.shown,'견적서 합계']);const d=near9(B.bal[B.N])-L.reduce((s,l)=>s+l[1],0),top=L.filter(l=>l[3]).sort((x,y)=>y[1]-x[1])[0];if(top&&Math.abs(d)<=top[1]*.05)top[1]+=d;L.end=L.reduce((s,l)=>s+l[1],0);return L}

;


const Sound=(()=>{const SONG={pick:'music/pick.m4a',life:'music/life.m4a',result:'music/result.m4a'},NEXT={pick:'life',life:'result'},OFF=/[?&]reel=1/.test(location.search);
let a=null,on=true,want='pick',now='',tm=0,touched=false;const got={},at={};try{on=localStorage.getItem('mylife-sound')!=='0'}catch{}

const load=k=>got[k]??=fetch(SONG[k]).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mp4'}))).catch(()=>{delete got[k];return ''});
const fade=(to,ms,end)=>{clearInterval(tm);const v=a.volume,t0=performance.now();tm=setInterval(()=>{const q=Math.min(1,(performance.now()-t0)/ms);a.volume=v+(to-v)*q;if(q===1){clearInterval(tm);end?.()}},40)};
const play=()=>a.play().then(()=>fade(1,500)).catch(()=>{});
const go=async()=>{if(!touched||!on||document.hidden)return;const k=want;if(now===k){if(a.paused)play();else fade(1,300);return}
  const u=await load(k);if(!u||want!==k||now===k||!on||document.hidden)return;
  const swap=()=>{if(want!==k||!on)return go();if(now)at[now]=a.currentTime;now=k;a.src=u;a.loop=true;a.currentTime=at[k]||0;a.volume=0;play();if(NEXT[k])load(NEXT[k])};
  now&&!a.paused?fade(0,500,swap):swap()};

const HUSH=()=>'data:audio/wav;base64,'+btoa('RIFF\x44\x03\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x40\x1f\0\0\x01\0\x08\0data\x20\x03\0\0'+'\x80'.repeat(800));
const touch=()=>{if(OFF||!on)return;if(!touched){touched=true;a=new Audio(HUSH());a.play().catch(()=>{})}if(now!==want||a.paused)go()};
document.addEventListener('click',touch,{capture:true});
document.addEventListener('visibilitychange',()=>{if(!a)return;if(document.hidden){clearInterval(tm);a.pause()}else go()});
const icon=()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>${on?'':'<path d="M3 3l18 18"/>'}</svg>`;
return {has:!OFF,icon,get on(){return on},get now(){return a&&!a.paused?now:''},get label(){return on?'음악 끄기':'음악 켜기'},play(){},to(k){if(k===want)return;want=k;go()},
  flip(){on=!on;try{localStorage.setItem('mylife-sound',on?'1':'0')}catch{}if(on)touch();else if(a)fade(0,250,()=>a.pause())}}})();

;


const PACE={read:n=>1100+n*75,tap:450};
const Show=(()=>{
const $=i=>document.getElementById(i),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const snd=k=>document.body.classList.contains('intro')||Sound.play(k);// 첫 화면의 예고편은 소리 없이
let L=[],timers=[],topY=90,lowY=600;


const KIND={'!':'yell','~':'warm','.':'flat','*':'panic','(':'think'};
const n2=x=>x.toFixed(1),poly=P=>'M'+P.map(([x,y])=>n2(x)+' '+n2(y)).join('L')+'Z';
const SHAPE={
 yell(w,h,s){const n=Math.max(14,Math.min(24,Math.round((w+h)/16))),P=[];for(let i=0;i<n*2;i++){const t=i/(n*2)*6.2832-.1,k=i%2?.86:1.13+((s*(i+3)*37)%17)/110;P.push([w/2+Math.cos(t)*w/2*k*1.02,h/2+Math.sin(t)*h/2*k*1.08])}return poly(P)},
 warm(w,h){const r=Math.min(26,h/2);return `M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`},
 flat(w,h){const r=9;return `M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`},
 panic(w,h,s){const P=[],m=Math.round((w+h)/7);const per=2*(w+h);for(let i=0;i<m;i++){let d=i/m*per,x,y,nx=0,ny=0;if(d<w){x=d;y=0;ny=-1}else if((d-=w)<h){x=w;y=d;nx=1}else if((d-=h)<w){x=w-d;y=h;ny=1}else{x=0;y=h-(d-w);nx=-1}const k=(i%2?4.5:-2)+((s*i)%3);P.push([x+nx*k,y+ny*k])}return poly(P)},
 think(w,h){const n=Math.max(8,Math.round((w+h)/26)),P=[];for(let i=0;i<n;i++){const t=i/n*6.2832;P.push([w/2+Math.cos(t)*w*.47,h/2+Math.sin(t)*h*.44])}let d='M'+n2(P[0][0])+' '+n2(P[0][1]);for(let i=1;i<=n;i++){const [x,y]=P[i%n],[a,b]=P[i-1],r=Math.hypot(x-a,y-b)*.56;d+=`A${n2(r)} ${n2(r)} 0 0 1 ${n2(x)} ${n2(y)}`}return d+'Z'}};
let seed=3;

let PLAN=null;
function cue(Q){drop9();if(!Q.length)return;PLAN={Q:[...Q],i:0,B:null,keep:calm()};try{document.fonts.load('600 18px "Pretendard Variable"',Q.join('')).catch(()=>{})}catch{}}

function drop9(){for(const b of PLAN?.B||[])if(!L.includes(b))b.el.remove();PLAN=null}
const LINE=/^([a-z]+\d*)([!~.*(]) ([^]+)$/;
function bubble(line,life=0){if(!LINE.test(line)||!$('bubs'))return;if(PLAN?.Q[PLAN.i]!==line){hush();cue([line])}if(!PLAN.B)seat();const b=PLAN.B[PLAN.i++];if(!b)return;

  if(!PLAN.keep)for(const o of L.filter(o=>o.who===b.who))gone(o);L.push(b);b.el.removeAttribute('aria-hidden');place();requestAnimationFrame(()=>b.el.classList.add('on'));snd('pop_'+b.k);if(life)later(()=>gone(b),life);return b}
function born(line){const [,who,mood,text]=line.match(LINE),k=KIND[mood]||'flat',el=document.createElement('div'),tag=who==='off'&&typeof OFF9!=='undefined'&&OFF9[text]||'';el.className='bub '+k+(tag?' tagged':'');el.setAttribute('aria-hidden','true');el.innerHTML='<div><svg aria-hidden="true"><g class="dk" transform="translate(60 63)"><path/><path/></g><g transform="translate(60 60)"><path class="tl"/><path class="sh"/></g></svg>'+(tag?'<b></b>':'')+'<span></span></div>';el.querySelector('span').textContent=text;if(tag)el.querySelector('b').textContent=tag;
  return {who,k,el,tag,s:seed=(seed*7+5)%31,tl:el.querySelector('.tl')}}

function forms(b){const up=b.el.classList.contains('on'),el=up?b.el.cloneNode(true):b.el;/* 떠 있는 말은 몸짓 중이라 크기가 다르게 재어진다. 가만히 있는 사본으로 잰다 */if(up){el.classList.remove('on');b.el.parentNode.append(el)}const sp=el.querySelector('span'),F=[],cs=getComputedStyle(sp),pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);el.style.width=el.style.maxWidth='';const W0=parseFloat(getComputedStyle(el).maxWidth)||232;
  for(const k of [1,.74,.56]){el.style.width='';el.style.maxWidth=W0*k+'px';const r=document.createRange();r.selectNodeContents(sp);let x0=1e9,x1=-1e9;const tops=new Set(),z=el.getBoundingClientRect().width/(el.offsetWidth||1)||1;for(const q of r.getClientRects()){x0=Math.min(x0,q.left);x1=Math.max(x1,q.right);tops.add(Math.round(q.top))}if(x1<x0)continue;const w=Math.ceil((x1-x0)/z+pad)+1;if(F.some(f=>Math.abs(f.w-w)<8)||tops.size>3)continue;F.push(shape(b,{w,n:tops.size}))}
  if(!F.length)F.push(shape(b,{w:el.offsetWidth,n:1}));if(up)el.remove();b.F=F;return b}
function shape(b,f){const el=b.el;el.style.maxWidth='none';el.style.width=f.w+'px';f.h=el.offsetHeight;f.d=SHAPE[b.k](f.w,f.h,b.s);const p=el.querySelector('.sh');p.setAttribute('d',f.d);let x=0,y=0;try{const r=p.getBBox();x=Math.max(0,-r.x,r.x+r.width-f.w);y=Math.max(0,-r.y,r.y+r.height-f.h)}catch{}const j=b.k==='yell'?.05:0;f.px=x+f.h*j;f.py=y+f.w*j*.6;f.up=b.tag?13:0;return f}

function wear(b,f){b.f=f;b.w=f.w;b.h=f.h;b.px=f.px;b.py=f.py;b.el.style.maxWidth='none';b.el.style.width=f.w+'px';b.el.querySelector('.sh').setAttribute('d',f.d);b.el.querySelectorAll('.dk path')[1].setAttribute('d',f.d)}
function gone(b){L=L.filter(x=>x!==b);b.el.classList.add('off');setTimeout(()=>b.el.remove(),240)}
const hush=()=>{for(const b of [...L])gone(b);drop9()};

const ray=(x,y,ux,uy,D,f)=>{let t=0;for(const [p,d,a,b] of [[x,ux,f[0],f[2]],[y,uy,f[1],f[3]]]){if(Math.abs(d)<1e-6)continue;const q=Math.min((a-p)/d,(b-p)/d);t=Math.max(t,q)}return Math.max(0,Math.min(D,t))},ROOT=9;
const tailOf=(x,y,w,h,k,mx,my,f)=>{const cx=x+w/2,cy=y+h/2;let ex,ey,nx,ny;

  if(k==='yell'||k==='think'){const D=Math.hypot(mx-cx,my-cy)||1;nx=(mx-cx)/D;ny=(my-cy)/D;const R=.95/Math.hypot(nx/(w/2),ny/(h/2));ex=cx+nx*R;ey=cy+ny*R}

  else{const r=k==='warm'?Math.min(26,h/2):9,out=[Math.max(x-mx,mx-x-w,0),Math.max(y-my,my-y-h,0)],side=out[0]>out[1]*1.6,mid=(v,a,b)=>a>b?(a+b)/2:Math.max(a,Math.min(b,v)),pull=v=>Math.max(-16,Math.min(16,v*.25));nx=side?(mx<cx?-1:1):0;ny=side?0:(my<cy?-1:1);ex=side?(nx<0?x:x+w):mid(mx+pull(cx-mx),x+r+ROOT,x+w-r-ROOT);ey=side?mid(my+pull(cy-my),y+Math.min(r,h*.3)+ROOT,y+h-Math.min(r,h*.3)-ROOT):(ny<0?y:y+h)}
  const D=Math.hypot(mx-ex,my-ey)||1,ux=(mx-ex)/D,uy=(my-ey)/D,gap=f?ray(ex,ey,ux,uy,D,f):D;return {ex,ey,ux,uy,nx,ny,gap,tx:ex+ux*gap,ty:ey+uy*gap,lean:ux*nx+uy*ny}};
/* 카메라가 다가가는 동안에만 꼬리를 이만큼에서 끊는다. 자리를 정할 때는 이보다 가까이 앉힌다 */const TAIL=120;
const cross=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));

const cuts=(x0,y0,x1,y1,r)=>{let a=0,b=1;for(const [p,d,lo,hi] of [[x0,x1-x0,r[0],r[2]],[y0,y1-y0,r[1],r[3]]]){if(Math.abs(d)<1e-6){if(p<lo||p>hi)return false;continue}const q=(lo-p)/d,z=(hi-p)/d;a=Math.max(a,Math.min(q,z));b=Math.min(b,Math.max(q,z))}return a<b};

const meet=(a,b)=>{const L=t=>[t.ex-t.ux*8,t.ey-t.uy*8,t.tx+t.ux*4,t.ty+t.uy*4],[x0,y0,x1,y1]=L(a),[p0,q0,p1,q1]=L(b),s=(x,y,u,v,p,q)=>(u-x)*(q-y)-(v-y)*(p-x);return s(x0,y0,x1,y1,p0,q0)*s(x0,y0,x1,y1,p1,q1)<0&&s(p0,q0,p1,q1,x0,y0)*s(p0,q0,p1,q1,x1,y1)<0};
const folk=(W,H)=>(SC()?.people()||[]).map(p=>({n:p.n,f:[p.f[0]*W-3,p.f[1]*H-3,p.f[2]*W+3,p.f[3]*H+3],b:[p.b[0]*W,p.b[1]*H,p.b[2]*W,p.b[3]*H],u:p.up9?[p.up9[0]*W,p.up9[1]*H,p.up9[2]*W,p.up9[3]*H]:0}));

function mouth9(who,W,H,P){const p=who==='off'?null:SC()?.head(who);if(!p||!isFinite(p[0]+p[1])||p[0]<-.02||p[0]>1.02)return null;const mx=Math.max(10,Math.min(W-10,p[0]*W)),my=(p[2]??p[1]+.03)*H,m=P.map(o=>[Math.hypot((o.f[0]+o.f[2])/2-mx,(o.f[1]+o.f[3])/2-my),o]).sort((q,z)=>q[0]-z[0])[0],o=m&&m[0]<40?m[1]:null;return {mx,my,top:p[1]*H,f:o?.f||null,o}}

let KEY='',ms9=0;const W9=7,eye9=()=>has3()?Scene3D.goal9().split(',').slice(0,6).join():'',key9=(W,H)=>[W,H,topY,lowY,eye9()].join();
function seat(){const box=$('bubs'),W=box.clientWidth,H=box.clientHeight;if(!PLAN)return;if(!PLAN.B){PLAN.B=PLAN.Q.map(born);box.append(...PLAN.B.map(b=>b.el));PLAN.B.forEach(forms)}const go=()=>settle(PLAN,W,H);if(has3())Scene3D.rest9(go);else go();KEY=key9(W,H)}

try{document.fonts?.addEventListener?.('loadingdone',()=>{for(const b of PLAN?.B||[]){if(!b.to||!b.el.isConnected/* 이미 걷힌 말 */)continue;const n=b.F.indexOf(b.f),o=b.f,cx=b.to.x+o.w*b.to.z/2;forms(b);wear(b,b.F.find(f=>f.n===o.n)||b.F[Math.min(n,b.F.length-1)]);b.to.x=cx-b.w*b.to.z/2;if(b.x!==undefined)b.x=b.to.x}})}catch{}
function place(){if(!L.length){KEY='';return}const box=$('bubs'),W=box.clientWidth,H=box.clientHeight;if(PLAN?.B&&key9(W,H)!==KEY)seat();
  const now=performance.now(),k=has3()&&!calm()?Math.max(.001,Math.min(50,now-ms9)/1000):0/* 지난 시간(초). 0이면 바로 옮긴다 */;ms9=now;const P=folk(W,H);for(const b of L)if(b.to)draw(b,W,H,P,k)}
function draw(b,W,H,P,k){const g=b.to;if(b.x===undefined)Object.assign(b,{x:g.x,y:g.y,z:g.z});else for(const q of ['x','y','z']){/* 용수철처럼: 천천히 떠나 천천히 선다 */const d=b[q]-g[q],v=b.v9??={x:0,y:0,z:0},e=Math.exp(-W9*k),t9=(v[q]+W9*d)*k;if(!k||Math.abs(d)<(q==='z'?.002:.2)&&Math.abs(v[q])<(q==='z'?.01:2)){b[q]=g[q];v[q]=0}else{b[q]=g[q]+(d+t9)*e;v[q]=(v[q]-W9*t9)*e}}
  const {x,y,z}=b,w=b.w*z,h=b.h*z,m=b.off9?null:mouth9(b.who,W,H,P),mx=m?m.mx:b.side>0?W+30:-30,my=m?m.my:y+h*.62;
  b.el.style.transform=`translate(${n2(x)}px,${n2(y)}px) scale(${z})`;

  const t=tailOf(x,y,w,h,b.k,mx,my,m?.f),len=(m?Math.max(9,Math.min(TAIL,t.gap)):14)/z,X=(t.ex-x)/z,Y=(t.ey-y)/z,tx=X+t.ux*len,ty=Y+t.uy*len;b.tip=m?[x+tx*z,y+ty*z]:null;b.mouth=m?[mx,my]:null;b.root=[t.ex,t.ey];b.face=m?.f;
  const {nx,ny}=t,g9=(b.k==='yell'?12:8)+Math.min(3,len*.04),r9=b.k==='yell'?Math.min(b.w,b.h)*.22:4,ix=X-nx*r9,iy=Y-ny*r9,cx=X+nx*len*.5,cy=Y+ny*len*.5,d=b.k==='think'?[[.3,5.5],[.8,3.4]].map(([q,r])=>{const x=X+t.ux*len*q,y=Y+t.uy*len*q;return `M${n2(x-r)} ${n2(y)}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0`}).join(''):(s=>`M${s(ix,iy,g9)}L${s(X,Y,g9)}Q${s(cx,cy,g9*.42)} ${s(tx,ty,.9)}L${s(tx,ty,-.9)}Q${s(cx,cy,-g9*.42)} ${s(X,Y,-g9)}L${s(ix,iy,-g9)}Z`)((x,y,o)=>n2(x-ny*o)+' '+n2(y+nx*o));
  if(b.d9!==d){b.d9=d;b.tl.setAttribute('d',d);b.el.querySelector('.dk path').setAttribute('d',d)}

  if(!b.ox9){b.ox9=1;b.el.style.setProperty('--ox',n2(Math.max(-10,Math.min(110,tx/b.w*100)))+'%');b.el.style.setProperty('--oy',n2(Math.max(-15,Math.min(125,ty/b.h*100)))+'%')}}

function settle(Z9,W,H){const B=Z9.B,F=has3()&&Scene3D.rect?.(),P=folk(W,H),Z=SC()?SC().plates().map(r=>[r[0]*W-4,r[1]*H-4,r[2]*W+4,r[3]*H+4,r[4]]):[],bx=$('bubs').getBoundingClientRect(),AR=[...document.querySelectorAll('.ar')].map(e=>e.getBoundingClientRect()).filter(r=>r.width).map(r=>[r.left-bx.left-3,r.top-bx.top-3,r.right-bx.left+3,r.bottom-bx.top+3]);
  const M=B.map(b=>mouth9(b.who,W,H,P)),near=M.find(m=>m),stay=(i,j)=>{if(Z9.keep)return true;for(let k=i+1;k<=j;k++)if(B[k].who===B[i].who)return false;return true};
  const spots=(b,i,sizes)=>{const m=M[i],off=!m,C=[],was=b.to&&L.includes(b)?b.to:null;
    for(const z of sizes)for(const f of was?[b.f]:b.F){const w=f.w*z,h=f.h*z,px=f.px*z,py=f.py*z,up=f.up*z,edge=off?16:8,x0=edge+px,x1=Math.max(x0,W-w-px-edge),y0=topY+py+up,y1=Math.max(y0,lowY-h-py),nx=off?2:9,ny=Math.max(2,Math.min(44,Math.ceil((y1-y0)/11)));
      const at=(x,y)=>{x=Math.max(x0,Math.min(x1,x));y=Math.max(y0,Math.min(y1,y));const me=[x-px*.5,y-py*.5-up,x+w+px*.5,y+h+py*.5];let c=(1-z)*900+(f.n-1)*12+(f.n>2?45:0),t=null;
        for(const o of P){const q=cross(me,o.f),k=cross(me,o.b);if(q>0)c+=20000+q*10;if(k>0)c+=(o===m?.o?20:60)+k*.05;if(o.u&&cross(me,o.u)>0)c+=170}
        for(const q of Z){const k=cross(me,q);/* 사건의 팻말은 꼭 피하고, 가게 간판은 되도록 */if(k>40)c+=q[4]?900+k*.35:90+k*.03}
        for(const q of AR)if(cross(me,q)>0)c+=4000;if(F)c+=cross(me,[F[0]*W,F[1]*H,F[2]*W,F[3]*H])*.012;
        if(m){t=tailOf(x,y,w,h,b.k,m.mx,m.my,m.f);const g=t.gap;/* 가까이 앉는 것이 먼저다 */c+=Math.abs(x+w/2-m.mx)*.25+(g<7?(7-g)*14:0)+Math.max(0,g-24)*2.4+Math.max(0,g-56)*8;if(t.lean<.82)c+=(.82-t.lean)*420;/* 입보다 아래는 되도록 비운다 */if(y>m.top)c+=80;if(y+h*.5>m.my+4)c+=340;if(y>m.my+24)c+=330;
          for(const o of P)if(o!==m.o&&!(m.mx>o.f[0]&&m.mx<o.f[2]&&m.my>o.f[1]&&m.my<o.f[3])/* 말의 얼굴 앞에 선 사람 */){if(cuts(t.ex,t.ey,t.tx,t.ty,o.f))c+=6000;/* 끝이 다른 얼굴에 더 가까우면 그 사람 말로 보인다 */if(Math.hypot((o.f[0]+o.f[2])/2-t.tx,(o.f[1]+o.f[3])/2-t.ty)<Math.hypot(m.mx-t.tx,m.my-t.ty))c+=1500}}
        else{const left=x<W/2-w/2;c+=(near&&left===(near.mx<W/2)?70:0)+Math.abs(y+h/2-(near?near.top-10:H*.4))*.35;if(x>x0+1&&x<x1-1)c+=300}
        if(was)c+=Math.hypot(x-was.x,y-was.y)*4+Math.abs(z-was.z)*900;
        C.push({c,x,y,z,f,w,h,px,py,up,t,side:x>W/2-w/2?1:-1,r:[x-px*.6,y-py*.6-up,x+w+px*.6,y+h+py*.6]})};
      if(was)at(was.x,was.y);if(m)for(const d of [0,-.3,.3])at(m.mx-w/2+d*w,m.top-h-22);for(let q=0;q<=ny;q++)for(let k=0;k<nx;k++)at(x0+(x1-x0)*k/(nx-1),y0+(y1-y0)*q/ny)}

    C.sort((p,q)=>p.c-q.c);const N={},out=[];for(const c of C){const k=((c.y-topY)/19|0)+','+((c.x+c.w/2)/W*3|0)+c.f.n;if((N[k]=(N[k]||0)+1)<=(c.c<400?2:1))out.push(c);if(out.length>=140)break}return out};

  const pair=(p,q,i,j)=>{let c=0;if(stay(i,j)){const ox=Math.min(p.r[2],q.r[2])-Math.max(p.r[0],q.r[0])+6,oy=Math.min(p.r[3],q.r[3])-Math.max(p.r[1],q.r[1])+6;if(ox>0&&oy>0)c+=5000+Math.min(ox,oy)*40;if(p.t&&cuts(p.t.ex,p.t.ey,p.t.tx,p.t.ty,q.r))c+=3000;if(q.t&&cuts(q.t.ex,q.t.ey,q.t.tx,q.t.ty,p.r))c+=3000;/* 꼬리끼리 엇갈리면 누구 말인지 헷갈린다 */if(p.t&&q.t&&meet(p.t,q.t))c+=4000}
    const ov=(Math.min(p.y+p.h,q.y+q.h)-Math.max(p.y,q.y))/Math.min(p.h,q.h);if(ov>.5){if(q.x+q.w/2<=p.x+p.w/2+20)c+=2600;else c+=Math.max(0,p.y-q.y)*4}else if(q.y+q.h/2<=p.y+p.h/2)c+=2600;/* 뒷말이 왼쪽에 앉으려면 앞말보다 온전히 아래여야 한다. 조금만 걸쳐도 왼쪽부터 읽힌다 */else if(q.x+q.w/2<p.x+p.w/2&&q.y<p.y+p.h+2)c+=2600;return c};
  const solve=sizes=>{const S=B.map((b,i)=>spots(b,i,sizes)),n=B.length;if(n<2)return {c:S[0][0].c,g:[S[0][0]]};let best={c:1e12,g:null};const T=(i,j)=>S[i].map(p=>S[j].map(q=>pair(p,q,i,j))),T01=T(0,1),T12=n>2?T(1,2):0,T02=n>2&&stay(0,2)?T(0,2):0;
    for(let i=0;i<S[0].length;i++){const a=S[0][i].c;if(a>=best.c)break;for(let j=0;j<S[1].length;j++){const e=a+S[1][j].c;if(e>=best.c)break;const c=e+T01[i][j];if(c>=best.c)continue;if(n<3){best={c,g:[S[0][i],S[1][j]]};continue}for(let k=0;k<S[2].length;k++){const u=c+S[2][k].c;if(u>=best.c)break;const v=u+T12[j][k]+(T02?T02[i][k]:0);if(v<best.c)best={c:v,g:[S[0][i],S[1][j],S[2][k]]}}}}return best};
  let best=solve([1]);if(best.c>2500){const q=solve([.88,.78]);if(q.c<best.c-600)best=q}
  B.forEach((b,i)=>{const g=best.g[i];if(b.f!==g.f)wear(b,g.f);b.off9=!M[i];b.side=g.side;b.to={x:g.x,y:g.y,z:g.z}});Z9.cost=Math.round(best.c)}

let ctx=null,Q=[],run=0;const R=(a,b)=>a+Math.random()*(b-a);
const FXK={
 coins:(W,H)=>spray(44,()=>({x:R(0,W),y:R(-H*.6,-10),vx:R(-20,20),vy:R(160,320),g:260,s:R(7,13),k:'coin',c:Math.random()<.5?'#d9a93f':'#c4912c',w:R(3,8)})),
 bills:(W,H)=>spray(30,()=>({x:R(W*.2,W*.8),y:H*.5,vx:R(-220,220),vy:R(-420,-150),g:300,s:R(12,18),k:'rect',c:'#8fb07f',w:R(2,6)})),
 paper:(W,H)=>spray(26,()=>({x:R(0,W),y:R(-H*.5,-10),vx:R(-50,50),vy:R(90,190),g:20,s:R(12,20),k:'page',c:'#fffdf6',w:R(1,4)})),
 cards:(W,H)=>spray(24,()=>({x:W/2,y:H*.5,vx:R(-260,260),vy:R(-380,-100),g:420,s:R(10,15),k:'page',c:Math.random()<.5?'#a83a2a':'#f4ebdd',w:R(2,7)})),
 confetti:(W,H)=>spray(70,i=>({x:i%2?-6:W+6,y:H*.62,vx:(i%2?1:-1)*R(60,340),vy:R(-520,-200),g:430,s:R(6,11),k:'rect',c:['#c8392b','#e3a83a','#4f9a7a','#f4ebdd','#5f8fb0'][i%5],w:R(2,8)})),
 petals:(W,H)=>spray(36,()=>({x:R(0,W),y:R(-H*.6,0),vx:R(10,60),vy:R(50,120),g:0,s:R(5,9),k:'oval',c:Math.random()<.5?'#e8a79c':'#f3cfc4',w:R(1,3)})),
 leaves:(W,H)=>spray(36,()=>({x:R(W*.2,W*.8),y:H*.55,vx:R(-240,240),vy:R(-420,-120),g:420,s:R(8,14),k:'oval',c:Math.random()<.5?'#8fae63':'#b9cb8c',w:R(2,5)})),
 hearts:(W,H)=>spray(14,()=>({x:R(W*.15,W*.85),y:R(H*.5,H*.75),vx:R(-14,14),vy:R(-150,-70),g:0,s:R(9,17),k:'heart',c:Math.random()<.6?'#c8392b':'#e0917f',w:0,l:R(1.4,2.4)})),
 notes:(W,H)=>spray(12,()=>({x:R(W*.2,W*.8),y:R(H*.4,H*.6),vx:R(-30,30),vy:R(-120,-60),g:0,s:R(10,16),k:'note',c:'#fff6e4',w:0,l:R(1.5,2.6)})),
 rain:(W,H)=>spray(110,()=>({x:R(-40,W),y:R(-H*2.2,0),vx:50,vy:R(620,820),g:0,s:R(10,18),k:'drop',c:'#6f93ab',w:0,l:4})),
 snow:(W,H)=>spray(60,()=>({x:R(0,W),y:R(-H*.8,0),vx:R(-20,20),vy:R(60,130),g:0,s:R(2.5,5),k:'dot',c:'#ffffff',w:0,l:5})),
 splash:(W,H)=>spray(50,()=>({x:W/2+R(-50,50),y:H*.62,vx:R(-190,190),vy:R(-460,-160),g:720,s:R(4,8),k:'dot',c:Math.random()<.5?'#a9cbd3':'#e6f1f2',w:0,l:1.6})),
 /* 불씨가 꼬리를 끌고 올라가 한 번 번쩍하고, 빠르기가 다른 줄기로 터져 처지면서 꺼진다. 큰 것은 금빛 수양버들 */
 firework:(W,H)=>{const Z=Math.min(1.25,W/390),P=[['#ffd27a','#fff1cf'],['#ff7a5c','#ffd9b0'],['#9fd8e6','#ffffff'],['#ffc14d','#ffe9b8'],['#f59ac0','#ffe3ee'],['#ffd27a','#ff8b5e']];
  for(let j=0;j<8;j++)later(()=>{const big=j%4===3,x=W*[.3,.72,.48,.5,.2,.82,.6,.36][j]+R(-14,14),y=topY+(H*.4-topY)*(big?.25:[.3,.12,.55,.2,.5,.42,.08,.3][j]),[c,c2]=P[j%6],up=.55,y0=H*.62;spray(1,()=>({x:x+R(-12,12),y:y0,vx:0,vy:(y-y0)/up,g:0,s:2.4,k:'ray',tl:.16,c:'#ffe9b8',w:0,l:up}));
   later(()=>{const n=big?64:46;spray(1,()=>({x,y,vx:0,vy:0,g:0,s:(big?210:150)*Z,k:'flash',c,w:0,l:.4}));spray(n,i=>{const a=i*2.39996,q=Math.sqrt((i+.5)/n),v=(big?560:430)*Z*(.25+.75*q)*R(.9,1.08);return {x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:big?95:70,s:big?2.6:R(2,3.1),k:'ray',tl:big?.3:.17,c:i%3?c:c2,w:0,l:big?R(1.5,2):R(.85,1.25),drag:2.6,tw:i%4===0}})},up*1000-30)},j*430+(j?R(0,140):0))},
 flash:()=>{for(let j=0;j<2;j++)later(()=>snd('snap'),j*520+120)}
};// FXK 끝
function spray(n,f){if(calm()||!ctx)return;for(let i=0;i<n;i++)Q.push({l:3.4,t:0,a:R(0,6),...f(i)});if(Q.length>420)Q=Q.slice(-420);if(!run)run=requestAnimationFrame(tick0)}
let t9=0;function tick0(ms){const c=ctx.canvas,d=Math.min(.05,(ms-t9)/1000||.016);t9=ms;const p=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*p)||c.height!==Math.round(H*p)){c.width=W*p;c.height=H*p}ctx.setTransform(p,0,0,p,0,0);ctx.clearRect(0,0,W,H);
  Q=Q.filter(q=>{q.t+=d;q.vy+=q.g*d;if(q.drag){q.vx*=1-q.drag*d;q.vy*=1-q.drag*d}q.x+=q.vx*d;q.y+=q.vy*d;q.a+=q.w*d;if(q.t>q.l||q.y>H+30&&q.vy>0)return false;
    ctx.save();ctx.globalAlpha=Math.min(1,(q.l-q.t)*3);ctx.translate(q.x,q.y);ctx.fillStyle=q.c;const s=q.s,f=Math.abs(Math.cos(q.a));ctx.beginPath();
    if(q.k==='coin'){ctx.ellipse(0,0,s*Math.max(.18,f),s,0,0,7);ctx.fill();ctx.strokeStyle='#a5761d';ctx.lineWidth=1.4;ctx.stroke()}
    else if(q.k==='flash'){const g=ctx.createRadialGradient(0,0,0,0,0,s);g.addColorStop(0,'#fffbe8');g.addColorStop(.18,q.c);g.addColorStop(1,q.c+'00');ctx.globalAlpha=(1-q.t/q.l)*.75;ctx.fillStyle=g;ctx.arc(0,0,s,0,7);ctx.fill()}
    else if(q.k==='ray'){const v=Math.hypot(q.vx,q.vy)||1,L=Math.min(v*q.tl,q.t*v*1.4)+s,ux=q.vx/v,uy=q.vy/v,g=ctx.createLinearGradient(0,0,-ux*L,-uy*L);if(q.tw&&q.t>q.l*.55)ctx.globalAlpha*=Math.random()<.5?.25:1;g.addColorStop(0,q.c);g.addColorStop(1,q.c+'00');ctx.strokeStyle=g;ctx.lineWidth=s*(1-.5*q.t/q.l);ctx.lineCap='round';ctx.moveTo(0,0);ctx.lineTo(-ux*L,-uy*L);ctx.stroke();ctx.beginPath();ctx.arc(0,0,s*.62,0,7);ctx.fillStyle='#fffaf0';ctx.fill()}
    else if(q.k==='rect'){ctx.rotate(q.a);ctx.fillRect(-s/2,-s*.3*f,s,s*.6*Math.max(.2,f))}
    else if(q.k==='page'){ctx.rotate(Math.sin(q.a)*.8);ctx.fillRect(-s*.5,-s*.65*Math.max(.2,f),s,s*1.3*Math.max(.2,f));ctx.fillStyle='#0002';for(let i=0;i<3;i++)ctx.fillRect(-s*.32,(-.3+i*.27)*s*f,s*.64,1.4)}
    else if(q.k==='oval'){ctx.rotate(q.a);ctx.ellipse(0,0,s,s*.5*Math.max(.3,f),0,0,7);ctx.fill()}
    else if(q.k==='drop'){ctx.strokeStyle=q.c;ctx.lineWidth=1.8;ctx.moveTo(0,0);ctx.lineTo(1.5,s);ctx.stroke()}
    else if(q.k==='heart'){ctx.moveTo(0,s*.9);ctx.bezierCurveTo(-s*1.5,-s*.1,-s*.7,-s*1.1,0,-s*.35);ctx.bezierCurveTo(s*.7,-s*1.1,s*1.5,-s*.1,0,s*.9);ctx.fill()}
    else if(q.k==='note'){ctx.ellipse(-s*.3,s*.5,s*.42,s*.3,-.4,0,7);ctx.fill();ctx.fillRect(s*.02,-s*.7,2.2,s*1.2);ctx.fillRect(s*.02,-s*.7,s*.5,s*.22)}
    else{ctx.arc(0,0,s,0,7);ctx.fill()}ctx.restore();return true});
  run=Q.length?requestAnimationFrame(tick0):(ctx.clearRect(0,0,W,H),0)}
const fx=k=>{const c=$('fx');if(!c||calm())return;ctx=ctx||c.getContext('2d');FXK[k]?.(c.clientWidth,c.clientHeight)};

const has3=()=>window.__has3d===true,SC=()=>has3()?Scene3D:window.__flat;
const later=(f,ms)=>{const t=setTimeout(()=>{timers=timers.filter(x=>x!==t);f()},ms);timers.push(t);return t};
const clear=()=>{TK=null;timers.forEach(clearTimeout);timers=[];hush()};

function parse(s,prev){const acts=[],props=[],o={set:s[0]||prev?.set||'home',cast:(s[1]||prev?.cast?.join(' ')||'me').split(' ').filter(Boolean),fx:[],bubs:[],cap:''};
  for(const t of (s[2]||'').split(' ').filter(Boolean)){if(t==='!'){o.quake=1;continue}if(t.startsWith('fx:')){o.fx.push(t.slice(3));continue}const m=t.match(/^([a-z]+)(\d*)(=[^@]+)?(@[-\d.,]+)?:(\w+)$/);if(!m)continue;const n=m[1]+m[2]+(m[3]||'').replace(/_/g,' ');if(m[4]){const [x,z,y]=m[4].slice(1).split(',').map(Number);props.push([n,x,z,y||0])}acts.push([n,m[5],!!m[4]])}
  for(const b of s.slice(3))b[0]==='='?o.cap=b.slice(1):o.bubs.push(b);return {...o,acts,props}}
let NOW=null;

const flat=o=>o.set==='home'?true:(typeof SETS!=='undefined'&&SETS[o.set]?.m===0);

const near=(o,w,i)=>{if(o.cast.length<4||w==='off'||!o.cast.includes(w))return 'near';const p=o.bubs.slice(0,i).map(who1).reverse().find(x=>x!==w&&o.cast.includes(x))||o.cast.find(x=>x!==w),a=o.cast.indexOf(w),b=o.cast.indexOf(p);return o.cast.slice(Math.min(a,b),Math.max(a,b)+1)};
let side=1,SETN='';const who1=b=>b.match(/^[a-z]+\d*/)[0];
function shot(o,k,cut){if(!has3())return;const C9=typeof SETS!=='undefined'&&SETS[o.set]?.cam;/* 무대가 볼거리인 곳은 물러서서 담는다 */if(C9)return Scene3D.look({m:1,on:o.cast,...C9,w:cut?5.4:3},cut);const m=flat(o)?0:1,P=o.props.map(p=>'$'+p[0]),yaw=[.5,.36,.62][side%3],on=k==='wide'?[o.set==='home'?'home':'set',...o.cast,...P]:k==='mid'||k==='near'?[...o.cast,...P]:k;
  Scene3D.look({m,yaw,pi:.36,on,gap:k==='wide'?.05:k==='mid'?o.cast.length>4?.12:.45:.24,min:k==='wide'?0:k==='mid'?4.4:3.5,w:cut?5.4:3},cut)}

let TK=null;
const readOf=b=>PACE.read(b.replace(/^[a-z]+\d*[!~.*(] /,'').length);

function talk(L,{lead=0,each,last,done}={}){cue(L);const me=TK={i:0,at:0};const go=()=>{if(TK!==me)return;if(me.i>=L.length){TK=null;return done?.()}const i=me.i++,b=L[i];me.at=performance.now();each?.(b,i);bubble(b);if(me.i>=L.length)last?.();me.t=later(go,readOf(b))};me.go=go;me.t=later(go,lead)}

function tap(){if(!TK)return false;if(TK.at&&performance.now()-TK.at>PACE.tap){clearTimeout(TK.t);TK.go()}return true}
function play(o,{last,done}={}){timers.forEach(clearTimeout);timers=[];hush();NOW=o;const sn=o.set+(menuOn()?Math.random():'');if(sn!==SETN)side++;SETN=sn;if(!has3())return talk(o.bubs,{lead:200,last,done});
  const T=calm()?0:Scene3D.until();shot(o,'wide',true);if(!calm())for(const [n,k,p] of o.acts)Scene3D.play(n,k,Math.max(0,T-260)+(p?0:220));
  const boom=o.acts.some(a=>/^(drop|fall|faint)$/.test(a[1]));if(boom&&!calm())later(()=>snd('thud'),T+260);if(o.quake&&!calm())later(()=>{Scene3D.shakeCam();snd('thud')},T+200);if(o.acts.some(a=>/^(fly|blow|pass|passl)$/.test(a[1])))later(()=>snd('whoosh'),T);
  o.fx.forEach((k,i)=>later(()=>fx(k),T+120+i*260));

  talk(o.bubs,{lead:T+320,each:(b,i)=>shot(o,i?near(o,who1(b),i):'mid',false),last,done})}
const menuOn=()=>document.body.classList.contains('intro');
const end=()=>{clear();Q=[];NOW=null;SETN=''};

const marks=()=>L.filter(b=>b.x!==undefined).map(b=>{const sp=b.el.querySelector('span'),cs=getComputedStyle(sp),sh=getComputedStyle(b.el.querySelector('.sh')),n=sp.firstChild,rows=[];if(n){const r=document.createRange();let y=null;for(let i=0;i<n.length;i++){r.setStart(n,i);r.setEnd(n,i+1);const q=r.getClientRects()[0];if(!q||!q.width&&n.data[i]===' ')continue;if(y===null||Math.abs(q.top-y)>8){rows.push('');y=q.top}rows[rows.length-1]+=n.data[i]}}
  return {x:b.x,y:b.y,z:b.z,w:b.w,h:b.h,k:b.k,d:b.f.d,tail:b.d9||'',rows:rows.map(s=>s.trim()),tag:b.tag,fill:sh.fill,line:sh.stroke,lw:parseFloat(sh.strokeWidth)||0,ink:cs.color,size:parseFloat(cs.fontSize),lh:parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.3,weight:cs.fontWeight}});
return {marks,art:{KIND,SHAPE},set:o=>{clear();NOW=o;cue(o?.bubs||[])},cue,bubble,hush,place,fx,parse,play,talk,tap,talking:()=>!!TK,shot,end,clear,later,gone,lanes:(a,b)=>{topY=a;lowY=b},get now(){return NOW},busy:()=>L.length,

cover:()=>{const box=$('bubs'),W=box.clientWidth,H=box.clientHeight,P=folk(W,H);window.__P9=P;return L.map(b=>{const z=b.z||1,r=[b.x,b.y,b.x+b.w*z,b.y+b.h*z];return {r,px:b.px*z,py:b.py*z,tipXY:b.tip,mouth:b.mouth,root:b.root,k:b.k,who:b.who,t:b.el.textContent,z,/* 꼬리 끝에서 입까지, 얼굴 테두리까지의 거리(점) */tip:b.tip&&Math.round(Math.hypot(b.tip[0]-b.mouth[0],b.tip[1]-b.mouth[1])),face:Math.round(P.reduce((s,p)=>s+cross(r,[p.f[0]+3,p.f[1]+3,p.f[2]-3,p.f[3]-3]),0)),body:Math.max(0,...P.map(p=>cross(r,p.b)/Math.max(1,(p.b[2]-p.b[0])*(p.b[3]-p.b[1])))),edge:Math.round(Math.max(0,b.px*z-r[0],r[2]+b.px*z-W))}})}}})();

;

const ageTxt=f=>f===null?`${Math.max(100,LIFE)}세까지 불가`:f+'세';
const ro=w=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return w+(c===0||c===8?'로':'으로')};
const KEEP=[['home','집'],['kids','아이와 교육'],['car','탈것'],['pet','반려동물'],['life','평소 생활'],['ex','취향'],['ret','은퇴 시기'],['old','노후']];

const WAGE_AGE=[[20,271],[30,397],[40,469],[50,445],[60,293]];
function report(){
  const a=S.a,s=share(a),n=need(),pay=wage(),p=cost(a),f=freeAge(),R=a.ret,h=opt('home'),two=isPair(a),N=v=>num(v)+'만 원';
  const mine=p.cat.map(v=>v*s),sum=mine.reduce((x,y)=>x+Math.max(0,y),0),order=CATS.map((c,i)=>[c,mine[i]]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]);
  const nowM=((p.rows[0][5]+p.rows[0][6])/12+(opt('mate').m||0)+(opt('car').m||0)+(h.m||0)*(a.mate==='friends'?1/3:1)+opt('pet').c/180)*s,left=pay-nowM;
  const S1=sim(a,n),bal=S1.bal,low=Math.min(...bal),lowAge=S.age+bal.indexOf(low),neg=balance(a,pay).findIndex(v=>v<-1),debt=Math.max(0,-bal[p.buy]);
  const ok=n<=pay,B=ok?a:trim((n+pay)/2),C=ok?a:trim(pay),nC=need(C),same=Math.abs(need(B)-nC)<1;
  const bands=[];for(let i=0;i<p.N;i+=5){const e=Math.min(i+5,p.N);bands.push([S.age+i,S.age+e-1,p.rows.slice(i,e).reduce((x,r)=>x+r.reduce((q,v)=>q+Math.max(0,v),0),0)*s/(e-i)/12,p.ev.filter(v=>v[0]>=S.age+i&&v[0]<S.age+e)])}
  const mx=Math.max(...bands.map(b=>b[2])),peak=bands.find(b=>b[2]===mx);

  const lower=k=>cuts(a,99).find(c=>c.k===k),T=[];
  for(const [k,t] of [['home','집을'],['car','이동 수단을'],['edu','아이 교육을']])if(lower(k))T.push([k,`${t} ${ro(opt(k,lower(k).a).t)} 바꾸면`,lower(k).a]);
  T.push(['life','생활비를 10% 줄이면',{...a,life:a.life*.9}]);if(R<75)T.push(['ret',`${R+5}세까지 일하면`,{...a,ret:R+5}]);if(lower('hp'))T.push(['hp','집을 주택연금으로 돌리면',{...a,hp:1}]);if(a.mate==='single')T.push(['mate','배우자도 같이 벌면',{...a,mate:'dual'}]);
  for(const e of a.ex)T.push(['ex',EX_SHORT[e]+' 끊으면',{...a,ex:a.ex.filter(x=>x!==e)}]);
  const eff=T.map(t=>[...t,n-need(t[2])]).filter(t=>t[3]>=1).sort((x,y)=>y[3]-x[3]).slice(0,7),best=eff[0],small=eff.filter(t=>t[0]==='ex').at(-1);

  const keepL=LIFE,longer=()=>{LIFE=keepL+10;const v=need();LIFE=keepL;return v};
  const shock=[S.age<53&&R>53?['53세에 회사를 나와 그 뒤 월급이 3분의 2로 줄면',need(a,{quit:53,after:.66}),'가장 오래 다닌 직장을 떠나는 평균 나이가 53.0세예요. 정년은 이 계획의 가정이지 보장이 아니에요.']:0,
   R-S.age>6?['5년 뒤 1년을 못 벌면',need(a,{gap:5}),'실직이나 병, 가족 돌봄으로 쉬게 되는 때가 살다 보면 한 번쯤 와요.']:0,
   S1.int>100?['대출 이자가 1%p 오르면',need(a,{loan:LOAN+.01}),'지금 이자가 물가보다 3%p 높다고 보고 계산했어요.']:0,
   [`${LIFE+10}세까지 살면`,longer(),'오래 살면 좋은 일이지만, 버는 기간은 그대로인데 쓰는 기간만 늘어나요.']].filter(Boolean).sort((x,y)=>y[1]-x[1]);

  const house=Math.min(h.c,debt/s*(a.mate==='friends'?3:1)),lim=h.cap?(h.c<=150000?60000:h.c<=250000?40000:20000):0;

  const top3=order.slice(0,3).map(x=>x[0]),want=S.keep&&KEEP.find(k=>k[0]===S.keep),keepCat={home:'집',kids:'자녀',car:'이동 수단',pet:'반려동물',life:'생활비',ex:'포기 못 하는 것',old:'노후'}[S.keep],rank=keepCat?order.findIndex(x=>x[0]===keepCat)+1:0;
  const read=[`돈이 가는 순서로 보면 ${top3[0]}, ${top3[1]||''}${top3[2]?', '+top3[2]:''} 순으로 살기로 했어요. ${order[0][0]==='집'?`평생 쓰는 돈의 ${num(order[0][1]/sum*100)}%가 집으로 가요. ${order[0][1]/sum>.4?'이 계획은 집을 어떻게 하느냐로 거의 정해져요. 커피나 구독을 줄여서 풀리는 문제가 아니에요.':'집이 가장 크지만 전체의 40%를 넘지는 않아요. 큰 항목 두세 개를 함께 봐야 답이 나와요.'}`:order[0][0]==='생활비'?'큰 물건보다 매달의 생활이 가장 커요. 한 번의 결단보다 매달 조금씩 덜 쓰는 습관이 더 크게 작동하는 구조예요.':`보통은 집이나 생활비가 가장 큰데 이 계획은 ${j(order[0][0],'이','가')} 가장 커요. 남과 다른 계획이라 남들의 재테크 조언이 잘 맞지 않아요.`}`,
   want?(S.keep==='ret'?'끝까지 지키고 싶은 것으로 은퇴 시기를 골랐어요. 시간을 고른 셈이니, 아래 안에서는 물건과 생활을 먼저 줄였어요.':rank&&rank<=2?`끝까지 지키고 싶은 것으로 고른 ${want[1]}에 실제로도 ${rank===1?'가장':'두 번째로'} 많은 돈을 써요. 마음과 예산이 같은 방향이에요.`:rank?`끝까지 지키고 싶은 것은 ${want[1]}인데 돈으로는 ${order.length}개 항목 중 ${rank}번째예요. 이 차이가 이 설계서에서 가장 먼저 볼 부분이에요. 덜 중요한 곳에 더 쓰고 있을 가능성이 커요.`:`끝까지 지키고 싶은 것으로 ${j(want[1],'을','를')} 골랐는데, 지금 계획에는 거기에 쓰는 돈이 거의 없어요.`):'',
   a.ret<65?`은퇴부터 국민연금이 나오는 65세까지 ${65-Math.max(a.ret,S.age)}년은 벌지도 받지도 않는 기간이에요. 이때 ${a.mate==='dual'?'두 사람이':'매달'} 쓰는 돈을 모두 미리 모아야 해서, 은퇴를 앞당길수록 필요한 월급이 가파르게 올라요.`:`은퇴가 65세 이후라 연금이 없는 기간이 없어요. 이것만으로 계획이 훨씬 튼튼해졌어요.`].filter(Boolean);
  const g=gross(pay)/12,w=WAGE_AGE.filter(x=>x[0]<=S.age).at(-1);
  const planCard=(t,x,pick)=>{const d=diff(a,x);return `<div class="${pick?'pick':''}"><h4>${t}</h4><b class="n">월 ${N(need(x))}</b><span>지금 월급으로 은퇴: ${ageTxt(freeAge(x))}</span><ul>${(d.length?d:['바꾸지 않음']).map(i=>`<li>${i}</li>`).join('')}</ul></div>`};
  const ask=[want?`${j(want[1],'을','를')} 지키는 대신 없어져도 괜찮은 건 뭔가요?`:'다 가질 수 없다면 마지막까지 남길 하나는 뭔가요?',h.c>=50000?`${h.t}에서 정말 갖고 싶은 건 동네인가요, 넓이인가요, 이사 안 가도 되는 안정감인가요?`:'지금 사는 곳에서 딱 하나만 바꾼다면 뭘 바꾸고 싶나요?',two?'한 사람이 1년 동안 못 벌게 되면 뭐부터 줄일까요?':'석 달을 쉬게 되면 누구에게 먼저 연락할까요?',a.ret<=60?'은퇴하고 첫 월요일에 뭘 할 건가요? 그 일, 은퇴 전에는 정말 못 하나요?':'일을 줄이면서 오래 하려면 어떤 방법이 있을까요?'];
  const V=consult({p,nowM,left,lim,cash:Math.max(0,h.c*(a.mate==='friends'?1/3:1)*s-debt)});
  const rows=(L,m)=>L.map(([c,v,hot,sm,txt])=>`<div class="bar"><span>${c}</span><div><i class="${hot?'hot':''}" style="width:${Math.max(1,v/m*100)}%"></i>${sm?`<small>${sm}</small>`:''}</div><b>${txt}</b></div>`).join('');
  return `<div class="rp">
  <section><h2>${ok?'지금 월급으로 이 삶을 살 수 있어요':`이 삶에는 매달 ${N(n-pay)}이 더 필요해요`}</h2>
   <p>${S.age}세, ${S.pay?'':'지금 월급이 없어 최저임금으로 계산, '}세후 월급 ${N(pay)}, 모은 돈 ${S.save?won(S.save):'없음'}, ${R}세 은퇴를 기준으로 했어요. ${best?`<b>${best[1]}</b> 필요한 월급이 ${N(best[3])} 줄어요. 고른 것 중 가장 큰 한 수예요.`:''}</p>
   <div class="figs"><div><b>${N(n)}</b><span>필요한 월급, 세후</span></div><div><b>${won(sum)}</b><span>${LIFE}세까지 내 몫의 비용</span></div><div><b>${S1.int>1?won(S1.int):'0원'}</b><span>그중 별도로 내는 대출 이자</span></div><div><b>${ageTxt(f)}</b><span>지금 월급으로 은퇴할 수 있는 나이</span></div></div></section>${V.form}${V.main}
  <section><h3>고른 삶을 돈으로 읽으면</h3>${read.map(t=>`<p>${t}</p>`).join('')}
   <div class="bars">${rows(order.map(([c,v],i)=>[c,v,!i,'',won(v)]),order[0][1])}</div>
   <p class="fine">${w[0]}${w[0]===60?'대 이상':'대'} 임금근로자의 세전 평균은 월 ${w[1]}만 원이에요(2024년). 지금 월급은 세전으로 약 ${N(g)}이라 평균의 ${num(g/w[1]*100)}%예요. 평균은 높은 연봉이 끌어올린 값이라 전체 중위소득은 288만 원이에요.</p></section>
  <section><h3>돈이 가장 많이 드는 때는 ${peak[0]}~${peak[1]}세예요</h3><p>5년씩 묶은 한 달 평균이고, 내 몫만 셌어요.</p><div class="bars">${rows(bands.map(b=>[`${b[0]}~${b[1]}세`,b[2],b===peak,b[3].map(e=>`${e[0]}세 ${e[1]}`).join(', '),`월 ${N(b[2])}`]),mx)}</div></section>
  <section><h3>${low<-1?`필요한 월급을 벌어도 ${lowAge}세에 빚이 ${won(-low)}까지 가요`:'필요한 월급을 벌면 빚을 지는 때가 없어요'}</h3><p>${low<-1?`큰 지출이 저축보다 먼저 오기 때문이에요. 갚는 동안 이자로 ${won(S1.int)}을 내요(물가를 뺀 값).`:'큰 지출이 저축 속도를 앞지르지 않아요.'} ${neg>=0?`지금 월급 그대로라면 ${S.age+neg}세에 처음 통장이 비게 돼요.`:'지금 월급 그대로여도 통장이 비는 해가 없어요.'}</p><svg id="balsvg" role="img" aria-label="나이별 통장 잔액"></svg>
   ${lim&&house>100?`<p><b>${house>lim?'이 집은 월급이 되어도 대출이 안 나올 수 있어요.':'빌려야 하는 돈은 지금 대출 한도 안에 있어요.'}</b> ${s<1||a.mate==='friends'?'함께 사는 사람 몫까지 합쳐 ':''}빌려야 하는 돈은 ${won(house)}인데, 수도권 규제 지역에서 ${h.c<=150000?'15억 원 이하':h.c<=250000?'15억 원 초과 25억 원 이하':'25억 원 초과'} 집을 살 때 주택담보대출은 한 집에 최대 ${won(lim)}이에요. 소득과 집값 비율에 따라 더 줄어요.${house>lim?` 그대로라면 현금이 ${won(house-lim)} 더 있어야 하니, 사는 시기를 늦추거나 집을 바꾸는 쪽을 먼저 보세요.`:''}</p>`:''}</section>
  <section><h3>${best?`한 가지만 바꾼다면 ${j(({home:'집',car:'탈것',edu:'아이 교육',life:'생활비',ret:'은퇴 시기',hp:'집의 마지막 쓰임',mate:'맞벌이',job:'하는 일',pet:'반려동물',old:'노후',ex:'취향'})[best[0]],'이에요','예요')}`:'더 바꿀 것이 없어요'}</h3>${best&&small&&small!==best?`<p>${EX_SHORT[a.ex.find(e=>small[1].startsWith(EX_SHORT[e]))]}을(를) 끊어서 얻는 효과의 ${num(best[3]/small[3])}배예요. 작은 즐거움부터 끊을 필요는 없어요.</p>`:''}<div class="bars">${best?rows(eff.map((t,i)=>[t[1],t[3],!i,(x=>x===null||t[0]==='ret'?'':`지금 월급으로 ${x}세 은퇴${f?`, ${f-x>0?f-x+'년 빨라짐':'그대로'}`:''}`)(freeAge(t[2])),`월 −${N(t[3])}`]),best[3]):''}</div></section>
  <section><h3>${ok?'인생안':same?'두 가지 인생안':'세 가지 인생안'}</h3><p>${ok?'이미 감당할 수 있는 계획이라 줄일 것이 없어요.':`효과가 큰 것부터 차례로 낮췄어요. 함께 살 사람과 아이 수는 돈이 정할 일이 아니어서 그대로 뒀어요.${want?` 지키기로 한 ${want[1]}도 건드리지 않았어요.`:''}`}</p><div class="plans">${ok?planCard('지금 계획',a,1):planCard('꿈 그대로',a)+(same?'':planCard('절충안',B,1))+planCard(nC<=pay+1?'지금 월급으로 되는 안':'최대한 줄인 안',C,same)}</div>${!ok&&nC>pay+1?`<p>${want?want[1]+'을(를) 지키면 ':''}나머지를 모두 줄여도 월 ${N(nC-pay)}이 모자라요. 여기서부터는 수입을 늘려야 풀려요.</p>`:''}</section>
  <section><h3>계획대로 안 될 때</h3><p>가장 아픈 것부터 적었어요. 필요한 월급이 얼마나 늘어나는지예요.</p><div class="shock">${shock.map(x=>`<div><b>+${N(Math.max(0,x[1]-n))}</b><div><h4>${x[0]}</h4><p>${x[2]}</p></div></div>`).join('')}</div></section>
  <section><h3>${two?'함께 살 사람과':'스스로'} 답해 볼 질문</h3><ol class="ask">${ask.map(q=>`<li>${q}</li>`).join('')}</ol></section>
  <section><h3>계산 방법과 한계</h3><p class="fine">모든 금액은 오늘 물가예요. 월급은 물가만큼만 오르고, 저축은 물가만큼만 불고, 빚에는 물가보다 연 3% 높은 이자가 붙는다고 봤어요. 결혼은 2년 뒤, 첫째는 3년 뒤부터 2년 터울, 집은 늦어도 10년 뒤에 사요. 생활비는 평균의 ${Math.round(S.a.life*100)}%로 잡았어요. 집은 팔지 않고 남는 것으로 뒀어요. 부동산 세금, 집값 변동, 상속, 정부 지원금(위 제도 목록), 의료비가 크게 드는 경우는 넣지 않았어요. ${LIFE}세까지 산다고 봤어요.${LIFE>=120?' 확인된 최장수 기록은 122세예요.':''} 국민연금은 26세부터 은퇴나 60세까지 냈다고 본 어림값이에요. 참고용 추정이며 재무 상담이나 투자 권유가 아니에요. 제도는 수시로 바뀌니 신청 전에 공고를 꼭 확인하세요.</p><div class="row"><button id="closerp">농담으로 돌아가기</button></div></section></div>`.replace(/([가-힣]+)을\(를\)/g,(_,w)=>j(w,'을','를'));
}

function teaser(){const a=S.a,s=share(a),h=opt('home'),p=cost(a),b=balance(a,wage()),neg=b.findIndex(v=>v<-1),n=need(),debt=Math.max(0,-sim(a,n).bal[p.buy]),low=S.age+b.indexOf(Math.min(...b.slice(0,-1)));
  const nowM=((p.rows[0][5]+p.rows[0][6])/12+(opt('car').m||0)+(h.m||0)*(a.mate==='friends'?1/3:1)+opt('pet').c/180)*s,V=consult({p,nowM,left:wage()-nowM,lim:h.cap?(h.c<=150000?60000:h.c<=250000?40000:20000):0,cash:Math.max(0,h.c*(a.mate==='friends'?1/3:1)*s-debt)});
  const L=[S.age<53&&a.ret>53?'53세에 회사를 나오게 되면':'1년 동안 못 벌게 되면',V.now?`지금 챙길 수 있는 나라 지원 ${V.now}개`:'나한테 맞는 나라 지원','이번 달에 할 일 세 가지'];
  return `<div class="tease"><h3>이 인생, 진짜로 사는 법</h3><p class="one">${neg===0?'지금 월급이면 올해부터 통장이 비어요.':neg>0?`지금 월급이면 ${S.age+neg}세에 통장이 바닥나요.`:`지금 월급으로 돼요. 제일 빠듯한 때는 ${low}세예요.`}</p><ul>${L.map((t,i)=>`<li><span>${t}</span><i style="width:${[38,46,31][i]}%" role="img" aria-label="가려져 있어요"></i></li>`).join('')}</ul><button class="go" data-open="1" id="peek">${S.view==='report'?'다시 보기':'가린 것 보기'}</button><small>990원인데 시험판이라 지금은 그냥 열려요</small></div>`}
function drawBalance(){const v=document.getElementById('balsvg');if(!v)return;const W=v.clientWidth,H=270,A=balance(S.a,need()),B0=balance(S.a,wage()),floor=Math.min(...A,-1)*2.2-Math.max(...A)*.3,B=B0.map(k=>Math.max(k,floor)),all=[...A,...B,0],lo=Math.min(...all),hi=Math.max(...all),L=4,Rr=4,t=34,b=30,x=i=>L+(W-L-Rr)*i/(A.length-1),y=k=>t+(H-t-b)*(1-(k-lo)/((hi-lo)||1));
  const line=(d,c,w,da="")=>`<path d="M${d.map((k,i)=>x(i).toFixed(1)+' '+y(k).toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-dasharray="${da}"/>`;
  const r=S.a.ret-S.age,ticks=[...new Set([0,Math.round((A.length-1)/3),Math.round((A.length-1)*2/3),A.length-1])];
  v.setAttribute('viewBox',`0 0 ${W} ${H}`);v.innerHTML=`<path d="M${L} ${y(0)}H${W-Rr}" stroke="var(--line)" stroke-width="1.5"/>${r<A.length?`<path d="M${x(r)} ${t}V${H-b}" stroke="var(--line)" stroke-dasharray="3 5"/>`:''}`+line(B,'var(--grey)',2.5,'7 5')+line(A,'var(--ink)',3)+(r<A.length?`<text x="${Math.min(W-60,x(r)+6)}" y="${H-b-6}">은퇴</text>`:'')+ticks.map((i,k)=>`<text x="${x(i)}" y="${H-8}" text-anchor="${k===0?'start':k===ticks.length-1?'end':'middle'}">${S.age+i}세</text>`).join('')+`<text x="${L}" y="16" font-weight="700">필요한 월급을 벌 때</text><text x="${W-Rr}" y="16" text-anchor="end" font-weight="700" style="fill:var(--hot)">${S.pay?'지금 월급':'최저임금'}일 때</text>`}

;

const LASTC=w=>(w.charCodeAt(w.length-1)-44032)%28,toward=w=>{const c=LASTC(w);return w+(c===0||c===8?'로':'으로')};
const HOMEN={gosi:'고시원',base:'반지하',rent:'원룸',parents:'부모님 집',jeonse:'전셋집',local:'내 집 아파트',metro:'신도시 아파트',seoul:'서울 아파트',river:'한강 아파트',gang:'강남 아파트',mind:'가상 세계',share:'셰어하우스',house:'단독주택'},homeN=o=>HOMEN[o.v]||o.t.replace(/ (월세|전세)$/,'');

const R_NOW={gosi:['me. 내년에는 꼭 나간다.','off. 작년에도 그러셨잖아요.'],base:['me. 여기는 전화가 또 안 터지네.','off. 창문 쪽으로 오세요.'],rent:['me. 내일이 월세 날이네.','off. 다음 달부터 5만 원 올릴게요.'],parents:['off. 방 좀 치워라.','me. 알았어. 나갈 때 치울게.'],jeonse:['me. 이 집 살기 좋은데.','off. 저희가 들어와서 살려고요.'],local:['me. 이번 달 관리비가 또 올랐네.','off. 그래도 집은 있잖아.']};

const R_STAY={gosi:['off. 라면 물 올렸는데 드실래요?','me~ 김치는 제가 가져갈게요.'],base:['me. 오늘은 해가 좀 들어오네.','off. 그거 가로등이에요.'],rent:['off. 계약 연장하실 거죠?','me. 월세 5만 원만 깎아 주세요.'],parents:['off. 이번 달에는 나간다며.','me~ 엄마 밥이 맛있어서.']};

const R_FAR={deep:[['바다 밑으로 이사했습니다.','me~ 창밖 좀 봐. 물고기야.','mate. 쟤들도 우리를 보는데.','off. 저쪽에서도 구경하고 있어요.'],['바다 밑에서','me. 오늘 밖에 날씨 어때?','off. 어제랑 똑같아. 젖었어.']],
 mind:[['가상 세계로 이사했습니다.','me~ 여기서는 배도 안 나왔어.','mate. 누워 있는 몸은 그대로야.','off. 누워 있는 몸은 그대로입니다.'],['가상 세계에서','me. 나 몇 시간째 누워 있지?','off. 몇 년째인지 물어보셔야죠.']],
 mars:[['화성으로 이사했습니다.','me~ 우리가 이 동네 첫 주민이야.','mate. 두 번째는 언제 온대?','off. 두 번째 분은 내년에 오십니다.'],['화성에서','me. 여보세요? 잘 들리세요?','off. 20분 전에 뭐라고 하셨어요?']]};

const R_JOB={none:[()=>S.pay?'회사를 그만두었습니다.':'일을 하지 않기로 했습니다.','home','me mom','me:hop','me~ 이제 알람 안 맞춰도 돼.','mom. 그럼 시장이나 같이 가자.'],alba:['편의점에서 일을 시작했습니다.','mart','me man','','man. 여기서 로또 1등 나왔어요?','me. 나왔으면 제가 샀죠.'],small:[y=>y>=40&&S.pay?'중소기업으로 옮겼습니다.':'중소기업에 들어갔습니다.','office','me boss','boss:hop','boss~ 오늘 회식 있는 거 알지?','me( 어제도 했는데.'],work:['하던 일을 계속했습니다.','office','me boss','boss:hop','boss~ 오늘 회식 있는 거 알지?','me( 어제도 했는데.'],gov:[y=>y>=58?'임기제 공무원이 되었습니다.':'공무원이 되었습니다.','office','me man','','man. 담당자 바꿔 주세요.','me. 제가 담당자입니다.'],rider:['배달 일을 시작했습니다.','street','me man','scooter@-1.5,.6:pop','man. 치킨이 왜 식었어요?','me. 주소를 옆 동네로 쓰셨던데요.'],shop:['가게를 열었습니다.','shop','me mom','me:hop','me~ 어서 오세요.','mom~ 엄마 또 왔다.'],big:[y=>y>=40&&S.pay?'대기업으로 옮겼습니다.':'대기업에 들어갔습니다.','office','me co','me:hop','co. 사원증은 목에 거시면 돼요.','me~ 집에 갈 때도 하고 갈게요.'],doc:['의사가 되었습니다.','ward','me old','','old. 무릎이 아파서 왔어요.','me. 지금 허리를 짚고 계신데요.'],tuber:['구독자가 백만 명이 되었습니다.','tv','me co','','co. 한 그릇만 더 먹을게요.','me. 이게 세 그릇째예요.'],land:['건물을 물려받았습니다.','street','me co','','co. 사장님, 보일러가 안 돼요.','me. 네, 지금 갑니다.'],chair:['회장이 되었습니다.','office','me staff','','me. 오늘은 각자 먹지.','staff. 네, 회장님. 어디로 모실까요?'],
 paint:['화가가 되었습니다.','atelier','me man','','man. 이건 뭘 그린 건가요?','me. 지금 거꾸로 들고 계세요.'],singer:['가수로 데뷔했습니다.','studio','me co','mic@.95,.75:pop','co. 오늘 관객이 열두 명이래요.','me~ 어제보다 두 명 늘었네.'],farmer:['농사를 시작했습니다.','garden','me old','','old. 새벽 다섯 시인데 이제 나와?','me. 알람이 지금 울렸어요.'],toon:['웹툰 연재를 시작했습니다.','comic','me co','','co. 작가님, 마감이 어제였어요.','me. 지금 보내고 있어요.'],astro:['우주비행사가 되었습니다.','orbit','me co','me:float co:float','co. 저기 한국이 보여요.','me. 집에 불을 켜 놓고 왔네.']};


const rankOf=(v,y,from)=>from>=45?'팀장':v==='gov'?y<45?'팀장':'과장':y<40?'과장':y<52?'부장':'임원';
const callOf=r=>r==='임원'?'이사':r;
const R_UP={small:(B,y)=>[`${j(rankOf('small',y,B.A+1),'이','가')} 되었습니다.`,'office','me co','me:hop',`co. ${callOf(rankOf('small',y,B.A+1))}님도 야근하세요?`,'me. 응. 이제 수당도 안 나와.'],big:(B,y)=>[`${j(rankOf('big',y,B.A+1),'이','가')} 되었습니다.`,'office','me co','me:hop',`co. ${callOf(rankOf('big',y,B.A+1))}님, 점심 뭐 드실래요?`,'me. 아무거나. 너희 먹고 싶은 거.'],gov:(B,y)=>[`${j(rankOf('gov',y,B.A+1),'이','가')} 되었습니다.`,'office','me co','me:hop',`co. ${rankOf('gov',y,B.A+1)}님, 민원 전화 왔어요.`,'me. 화장실 갔다고 해 줘.'],
 alba:()=>['점장이 되었습니다.','mart','me boss','','me. 월급도 오르나요?','boss. 이름표부터 바꾸자.'],rider:()=>['배달 5만 건을 채웠습니다.','street','me man','scooter@-1.5,.6:pop','me. 이 동네 비밀번호는 다 외웠어요.','man. 저희 집 것도요?'],shop:B=>[`가게가 ${B.promo-1}년째입니다.`,'shop','me man','','man. 여기 아직 있네요?','me~ 네, 아직 있습니다.'],doc:()=>['텔레비전에 나왔습니다.','ward','me old','','old. 방송 보고 왔어요.','me. 예약은 내년입니다.'],tuber:()=>['구독자가 줄기 시작했습니다.','tv','me co','','co. 요즘은 짧은 것만 봐요.','me. 이게 제일 짧은 건데.'],land:()=>['세입자가 바뀌었습니다.','street','me co','','co. 월세 좀 깎아 주세요.','me. 그 말 하고 나간 분이 많아요.'],paint:(B,y)=>['그림이 처음으로 다 팔렸습니다.','atelier','me pal','me:hop','pal. 제일 큰 그림은 누가 샀어?',y<62?'me. 우리 엄마.':'me. 내 동생.'],singer:()=>['노래가 노래방에 나왔습니다.','studio','me pal','mic@.95,.75:pop','pal~ 네 노래 내가 불러 봤어.','me. 몇 점 나왔어?'],farmer:()=>['햅쌀을 온 동네에 돌렸습니다.','garden','me pal','','pal. 쌀 사 본 지가 언제더라.','me~ 내년에도 사지 마.'],toon:()=>['첫 작품을 완결했습니다.','comic','me co','me:hop','co. 벌써 다음 작품을 물어요.','me. 오늘은 그냥 좀 잘게요.'],astro:()=>['우주에서 200일을 보냈습니다.','orbit','me co','me:float co:float','me. 키가 3센티미터 컸어요.','co. 내려가면 다시 줄어요.'],chair:()=>['회사가 신문에 나왔습니다.','office','me staff','paper@1.3,.7:pop','staff. 회장님, 기사가 나왔습니다.','me. 좋은 기사야?'],none:B=>[`일을 쉰 지 ${B.promo-1}년이 되었습니다.`,'park','me pal','','pal. 너는 좋겠다.',B.bal[B.promo]<0?'me. 통장 보면 그런 말 못 해.':'me. 응. 좋긴 해.']};
const R_WED={paper:['혼인신고를 했습니다.','gu','me mate staff','','staff. 여기에 이름을 써 주세요.','mate~ 떨려서 잘못 썼어.'],small:['스몰웨딩을 했습니다.','garden','me mate','fx:petals','mate. 왜 안 불렀냐고 전화 왔어.','me. 나도 세 통 받았어.'],avg:['결혼했습니다.','wed','me mate','fx:petals','mate. 방금 나간 분 누구야?','me. 나는 네 친구인 줄 알았어.'],hotel:['호텔에서 결혼했습니다.','hotel','me mate','fx:petals','me. 밥값이 한 명에 얼마라고?','mate. 많이 먹고 가자.'],top:['재벌가 결혼식을 올렸습니다.','castle','me mate','fx:petals','me. 내 친구들은 어디 있어?','mate. 경호원이 못 들어오게 했대.']};
const R_MATE={friends:['친구 둘과 같이 살기 시작했습니다.','home','me f f2','','f. 내 요구르트 누가 먹었어?','f2. 이름 안 써 놨잖아.'],ai:['AI와 사귀기 시작했습니다.','home','me robot','','me~ 오늘은 뭐 할까?','robot. 먼저 약관에 동의해 주세요.'],cyborg:['사이보그와 살기 시작했습니다.','home','me mate','','me. 아침에 왜 대답 안 했어?','mate. 충전 중이었어.']};
const R_CAR={bike:['자전거를 샀습니다.','street','me pal','','me~ 이제 교통비가 안 들어.','pal. 내일 비 온대.'],used:['중고 경차를 샀습니다.','street','me pal','used@-1.3,1:arrive','me~ 그래도 내 차야.','pal. 창문은 손으로 내려?'],sedan:['차를 샀습니다.','street','me man','sedan@-1.3,1:arrive','me. 잠깐 세워 둔 건데요.','man. 여기 주차하시면 안 됩니다.'],sport:['스포츠카를 샀습니다.','street','me pal','sport@-1.2,1:arrive','pal. 트렁크에 가방이 안 들어가.','me. 안고 타면 돼.'],driver:['기사님이 생겼습니다.','taxi','me staff','','me. 천천히 가 주세요.','staff. 네, 어차피 막힙니다.'],yacht:['요트를 샀습니다.','sea','me pal','','me~ 바람 좋다.','pal. 기름값이 얼마라고 했지?'],jet:['전용기를 샀습니다.','air','me pal','','pal. 내 자리는 어디야?','me~ 아무 데나 앉아. 다 비었어.']};
const R_PET={turtle:['거북이를 데려왔습니다.','turtle','me. 밥 안 먹어?','turtle. 내일 먹을게.'],cat:['고양이를 데려왔습니다.','cat','me. 어디 갔지? 야옹아.','cat. 네 뒤에.'],dog:['강아지를 데려왔습니다.','dog','me. 방금 산책하고 왔잖아.','dog! 또!'],both:['고양이와 강아지를 데려왔습니다.','both','me. 소파는 누가 뜯었어?','both. 쟤가 그랬어.'],cats:['고양이가 다섯 마리가 되었습니다.','cat cat2 cat3','me. 밥 준 지 10분 됐는데.','cat. 나는 못 먹었어.'],horse:['말을 샀습니다.','man horse','me~ 같이 산책 갈까?','man. 저기요, 여기 인도인데요.']};
const R_OLD={farm:['텃밭을 샀습니다.','garden','me old','','old. 그거 잡초 아니야?','me. 물을 제일 많이 줬는데.'],park:['매일 공원에 나갑니다.','park','me old','','old. 오늘은 일찍 나왔네.','me. 집에 있으니까 눈치 보여서.'],robot:['간병 로봇을 들였습니다.','home','me robot','','me. 내 안경 어디 있어?','robot. 쓰고 계십니다.'],silver:['실버타운에 들어갔습니다.','dinner','me old','','old. 새로 오셨어요?','me~ 네, 잘 부탁드려요.'],cruise:['크루즈를 탔습니다.','ice','me old','','me. 여기는 어느 나라야?','old~ 밥 먹고 물어보자.'],villa:['별장을 샀습니다.','beach','me staff','','me. 재채기 한 번 했는데.','staff. 의사 선생님 오셨습니다.']};


const R_ALONE=['동창회에 갔습니다.','dinner','me staff','','staff. 일행은 언제 오세요?','me. 제가 끝까지 남은 사람입니다.'];
const R_EVER=B=>{const a=B.a,y=Math.round((999-B.A)*365/1e4);return a.mate==='ai'?['오늘도 AI와 잘 지냅니다.','home','me robot','','me~ 우리 만난 지 며칠이지?',`robot. ${y}만 일쯤 됩니다.`]:a.mate==='cyborg'?['오늘도 둘이 잘 지냅니다.','home','me mate','','me. 배터리 또 갈았어?','mate. 응. 이제 부품이 단종이래.']:a.pet==='turtle'?['거북이와 아침을 먹습니다.','home','me turtle','','me. 이제 밥 먹을 거야?','turtle. 생각해 볼게.']:a.old==='robot'&&B.R<999?['로봇과 나란히 늙었습니다.','home','me robot','','robot. 무릎에서 소리가 납니다.','me. 네 무릎이야, 내 무릎이야?']:['공원에서 옛 친구를 만났습니다.','park','me old','','old~ 이게 몇 년 만이야.','me. 지난번이 300년 전이지?']};
const R3={'me. 제가 끝까지 남은 사람입니다.':'staff~ 그럼 고기는 구워 드릴게요.','mate. 응. 이제 부품이 단종이래.':'me. 중고 장터부터 보자.','turtle. 생각해 볼게.':'me. 900년째 생각만 하네.','me. 네 무릎이야, 내 무릎이야?':'robot~ 둘 다입니다.','me. 지난번이 300년 전이지?':'old. 그때 빌려 간 만 원은?',
'me. 지금 거꾸로 들고 계세요.':'man~ 어쩐지 마음에 들더라고요.','me~ 어제보다 두 명 늘었네.':'co~ 한 명은 어제도 온 분이에요.','me. 알람이 지금 울렸어요.':'old~ 와서 새참부터 먹어.','me. 지금 보내고 있어요.':'co. 지금 그리고 계시죠?','me. 집에 불을 켜 놓고 왔네.':'co. 90분 뒤에 또 지나가요.','me. 우리 엄마.':'pal~ 두 번째로 큰 건 나야.','me. 내 동생.':'pal~ 두 번째로 큰 건 나야.','me. 몇 점 나왔어?':'pal. 62점.','me~ 내년에도 사지 마.':'pal. 그럼 모내기는 도와줄게.','me. 오늘은 그냥 좀 잘게요.':'co~ 네, 내일 여쭤볼게요.','co. 내려가면 다시 줄어요.':'me. 그럼 여기서 재 주세요.','mate. 쟤들도 우리를 보는데.':'me. 커튼부터 사자.','off. 저쪽에서도 구경하고 있어요.':'me. 커튼부터 사야겠네요.','off. 어제랑 똑같아. 젖었어.':'me. 우산은 두고 나갈게.','mate. 누워 있는 몸은 그대로야.':'me. 그 얘기는 하지 말자.','off. 누워 있는 몸은 그대로입니다.':'me. 그 얘기는 하지 마세요.','off. 몇 년째인지 물어보셔야죠.':'me. 밥은 누가 먹여 줬어요?','mate. 두 번째는 언제 온대?':'me. 일단 떡부터 돌리자.','off. 두 번째 분은 내년에 오십니다.':'me. 떡을 누구한테 돌리죠?','off. 20분 전에 뭐라고 하셨어요?':'me. 잘 들리냐고요.','off. 작년에도 그러셨잖아요.':'me. 올해는 진짜예요.','off. 창문 쪽으로 오세요.':'me. 지금 창문에 붙어 있어요.','off. 다음 달부터 5만 원 올릴게요.':'me. 벽에서 물 새는 건요?','me. 알았어. 나갈 때 치울게.':'off. 그게 언제인데?','off. 저희가 들어와서 살려고요.':'me. 지난달에 도배했는데요.','off. 그래도 집은 있잖아.':'me. 집만 있어.','off. 어디로 갈 건데?':'me. 그걸 지금 고르는 중이야.',
'me~ 김치는 제가 가져갈게요.':'off. 계란은 누가 가져와요?','off. 그거 가로등이에요.':'me. 그래도 따뜻해 보이네.','me. 월세 5만 원만 깎아 주세요.':'off. 그럼 10만 원 올릴게요.','me~ 엄마 밥이 맛있어서.':'off. 그럼 밥값을 내.',
'mom. 그럼 시장이나 같이 가자.':'me. 짐 드는 거였구나.','me. 나왔으면 제가 샀죠.':'man. 그럼 저도 한 장만 주세요.','me( 어제도 했는데.':'boss~ 오늘은 2차도 있어.','me. 제가 담당자입니다.':'man. 그럼 과장님 바꿔 주세요.','me. 주소를 옆 동네로 쓰셨던데요.':'man. 아, 저 이사했죠.','mom~ 엄마 또 왔다.':'me. 엄마, 돈은 안 내도 돼.','me~ 집에 갈 때도 하고 갈게요.':'co. 저도 첫 달에는 그랬어요.','me. 지금 허리를 짚고 계신데요.':'old. 허리도 아파요.','me. 이게 세 그릇째예요.':'co. 반찬은 안 세셨네요.','me. 네, 지금 갑니다.':'co. 지난주에도 그러셨는데요.','staff. 네, 회장님. 어디로 모실까요?':'me. 각자 먹자니까.',
'me. 응. 이제 수당도 안 나와.':'co. 그럼 저는 승진 안 할래요.','me. 아무거나. 너희 먹고 싶은 거.':'co. 그럼 초밥이요.','me. 화장실 갔다고 해 줘.':'co. 오늘만 세 번째인데요.','boss. 이름표부터 바꾸자.':'me. 이름표 값은 누가 내요?','man. 저희 집 것도요?':'me. 1234잖아요.','me~ 네, 아직 있습니다.':'man~ 그럼 늘 먹던 걸로요.','me. 예약은 내년입니다.':'old. 그때는 다 낫겠네요.','me. 이게 제일 짧은 건데.':'co. 그럼 제목만 올릴까요?','me. 그 말 하고 나간 분이 많아요.':'co. 그럼 보일러라도요.','me. 좋은 기사야?':'staff. 사진은 잘 나왔습니다.','me. 통장 보면 그런 말 못 해.':'pal. 그래도 낮잠은 자잖아.','me. 응. 좋긴 해.':'pal. 그럼 오늘은 네가 사.',
'mate~ 떨려서 잘못 썼어.':'staff. 벌써 세 장째입니다.','me. 나도 세 통 받았어.':'mate. 세 통이면 적네.','me. 나는 네 친구인 줄 알았어.':'mate. 밥은 두 번 드셨어.','mate. 많이 먹고 가자.':'me. 벌써 세 접시째야.','mate. 경호원이 못 들어오게 했대.':'me. 축의금은 받았대?','f2. 이름 안 써 놨잖아.':'f. 그럼 냉장고에도 이름 쓴다.','robot. 먼저 약관에 동의해 주세요.':'me. 몇 쪽인데?','mate. 충전 중이었어.':'me. 나보다 많이 자네.',
'pal. 내일 비 온대.':'me. 우산도 샀어.','pal. 창문은 손으로 내려?':'me. 운동도 되고 좋잖아.','man. 여기 주차하시면 안 됩니다.':'me. 여기 저희 집 앞인데요.','me. 안고 타면 돼.':'pal. 그럼 문은 누가 닫아?','staff. 네, 어차피 막힙니다.':'me. 그럼 걸어갈까요?','pal. 기름값이 얼마라고 했지?':'me. 그 얘기는 육지에서 하자.','me~ 아무 데나 앉아. 다 비었어.':'pal. 그럼 창가로 할게.',
'turtle. 내일 먹을게.':'me. 어제도 그랬잖아.','cat. 네 뒤에.':'me. 언제부터?','dog! 또!':'me. 신발이나 좀 말리자.','both. 쟤가 그랬어.':'me. 둘 다 이리 와.','cat. 나는 못 먹었어.':'me. 너는 두 번 먹었어.','man. 저기요, 여기 인도인데요.':'me. 그럼 차도로 가요?',
'me. 물을 제일 많이 줬는데.':'old. 그래서 제일 잘 컸네.','me. 집에 있으니까 눈치 보여서.':'old. 나도 그래서 나왔어.','robot. 쓰고 계십니다.':'me. 그럼 이건 누구 거야?','me~ 네, 잘 부탁드려요.':'old. 고스톱은 치시죠?','old~ 밥 먹고 물어보자.':'me. 아까도 먹었잖아.','staff. 의사 선생님 오셨습니다.':'me. 벌써?',
'me. 상 말고 기저귀 주세요.':'staff. 그건 부서가 달라요.','me. 이제 같이 사는 거야.':'kid. 그럼 내 방은?','me. 벌써 둘째가 찢었어.':'kid. 처음부터 찢어져 있었어.','me. 응. 이제 편해.':'off. 짐 안 싸서 좋겠다.','off. 거기 운동기구 넣어 놨는데.':'me. 그럼 그 위에서 잘게.','off. 보증금 확인했습니다.':'me. 저도 통장 확인했습니다.','mate. 아직은 은행 집이지.':'me. 화장실은 우리 거야.','off. 은행입니다. 매달 1일에 뵙겠습니다.':'me. 네, 오래오래 뵙겠네요.','mate~ 이제 커튼만 사면 돼.':'me. 커튼이 제일 비싸.','off. 혼자 다 쓰실 거예요?':'me. 네, 방마다 잘 거예요.','off. 축하드립니다.':'me. 감사합니다. 누구세요?',
'me. 저는 많이 힘들었습니다.':'boss~ 또 필요하시면 오세요.','boss. 지금 무슨 일 하세요?':'me. 그걸 물어보실 줄 알았어요.','me. 잘했다. 등록금이 얼마니?':'kid. 앉아서 들으세요.','old. 나는 이걸로 손주 용돈 줘.':'me. 나는 치킨 먹을래.'};

const R_WITH={share:'co',oktop:'pal',house:'man'};
Object.assign(R_NOW,{share:['co. 내 우유 누가 마셨어요?','me. 저는 두유만 마셔요.'],oktop:['me~ 여기서 고기 구워 먹자.','pal. 아래층에서 벌써 올라온대.'],house:['man. 이건 새로 바꾸셔야 해요.','me. 작년에 바꾼 건데요.']});
Object.assign(R_STAY,{share:['co. 저 취직해서 방 빼요.','me. 그 방이 남향이죠?'],oktop:['pal. 여기는 올 때마다 5층이네.','me. 덕분에 무릎이 튼튼해.']});
Object.assign(R_OLD,{choir:['복지관 합창단에 들어갔습니다.','chorus','me old','me:hop','old. 입만 벙긋하지 말고 불러.','me. 내가 부르면 다들 멈추던데.'],camper:['캠핑카로 전국 일주를 떠났습니다.','camper','me old','','me. 여기 어제 그 휴게소 아니야?','old. 그 옆 휴게소야.'],space:['우주 요양원에 들어갔습니다.','spaceward','me old','me:float old:float','me. 여기 밥은 언제 나와?','old~ 방금 네 뒤로 떠내려갔어.']});
Object.assign(R3,{'me. 저는 두유만 마셔요.':'co. 두유도 제 건데요.','pal. 아래층에서 벌써 올라온대.':'me. 두 근은 더 사 와야겠네.','me. 작년에 바꾼 건데요.':'man. 그럼 제가 바꾼 거네요.','me. 그 방이 남향이죠?':'co. 축하부터 해 주세요.','me. 덕분에 무릎이 튼튼해.':'pal. 나는 숨차서 말도 못 해.','me. 내가 부르면 다들 멈추던데.':'old. 그럼 계속 벙긋해.','old. 그 옆 휴게소야.':'me~ 그럼 우동 맛은 다르겠네.','old~ 방금 네 뒤로 떠내려갔어.':'me. 그럼 국은 놓쳤네.'});

let tipped=0;const Guide9={up:0,
  seen(){try{return tipped||localStorage.getItem('recapguide1')}catch{return tipped}},
  open(rc){if(!rc||this.seen())return;const b=document.createElement('button'),m=rc.querySelector('.money'),fit=()=>b.style.bottom=m.offsetHeight-22+'px',say=document.getElementById('bubs');b.id='tip9';b.setAttribute('aria-label','화면 왼쪽을 누르면 앞 장, 오른쪽을 누르면 다음 장이 나옵니다. 누르면 시작합니다.');b.innerHTML='<span><i class="ar9 l"></i>앞 장</span><span><i class="ar9 r"></i>다음 장</span><small>화면 왼쪽과 오른쪽을 눌러 넘깁니다.</small>';b.onclick=b.onpointerup=()=>this.shut();rc.append(b);fit();if(window.ResizeObserver){this.ro=new ResizeObserver(fit);this.ro.observe(m)}say.style.opacity=0;this.up=1},

  shut(){if(!this.up)return false;tipped=1;try{localStorage.setItem('recapguide1','1')}catch{}this.off();return true},
  off(){this.up=0;this.ro?.disconnect();document.getElementById('tip9')?.remove();const s=document.getElementById('bubs');if(s)s.style.opacity=''},
  key(e){if(!this.up||e.target.closest?.('#skip')||!/^(Arrow|Enter|Escape| )/.test(e.key))return false;e.preventDefault();return this.shut()}};
const NTH9=['첫째','둘째','셋째','넷째','다섯째'];

const SMALL9=['gosi','base','rent','share','oktop','van'],homeAt=(B,i)=>i>=B.move?B.h.v:B.h0.v;

const upName=a=>[...SALARY,'alba'].includes(a.job)?'승진':['shop','tuber','land','none'].includes(a.job)?a.job==='none'?'쉬는 중':'일':'잘된 날';

function deck(B=book()){const a=B.a,two=isPair(a),co=two||a.mate==='cyborg'?'mate':'',D=[],by=co||'off',add=(k,i,w,t,b,o={})=>{if(i>=0&&i<=B.N)D.push({k,i,w,t,b,...o})};
  const h0=homeN(B.h0),h=homeN(B.h),debt=B.bal[Math.min(B.N,B.move+1)]<-100;
  add('now',0,99,`지금은 ${h0}에 삽니다.`,['home','me'+(R_WITH[B.h0.v]?' '+R_WITH[B.h0.v]:''),'',...(R_NOW[B.h0.v]||['me. 이사 가고 싶다.','off. 어디로 갈 건데?'])],{axo:1,home:B.h0.v});
  {const [t,...b]=R_JOB[a.job]||R_JOB.small;add('job',1,99,typeof t==='function'?t(B.A+1):t,b)}
  if(two){const [t,...b]=R_WED[a.wed];add('wed',2,90,t,b)}else if(R_MATE[a.mate]){const [t,...b]=R_MATE[a.mate];add('mate',2,80,t,b)}

  if(a.kids){const n=a.kids,ks=Array.from({length:n},(_,i)=>'kid'+(i?i+1:'')).join(' '),other=two?'mate':B.A+B.born[n-1]<50?'mom':'pal',i9=B.born[n-1],many=['','','둘','셋','','다섯'][n];add('kid',i9,90,!B.adopt?n>1?`${NTH9[n-1]}가 태어났습니다.`:'아이가 태어났습니다.':n>1?`아이 ${many}을 입양했습니다.`:'아이를 입양했습니다.',[B.adopt?'home':'ward',`me ${other} ${ks}${n===5?' staff':''}`,'me:hop',...(n===5?['staff~ 나라에서 상 줘야 돼요.','me. 상 말고 기저귀 주세요.']:B.adopt?['me~ 오늘부터 우리 식구야.',`${other}~ 어서 와. 배고프지?`]:{1:['me. 왜 우는 거야?',`${other}. 나도 오늘 처음 봤어.`],2:['kid. 얘는 언제 가?','me. 이제 같이 사는 거야.'],3:[`${other}. 첫째 옷을 셋째까지 입히자.`,'me. 벌써 둘째가 찢었어.']}[n])])}
  if(B.stay)add('home',Math.min(10,Math.max(2,B.W-1)),99,`여전히 ${h}에 삽니다.`,['home','me','','off. 너 아직도 거기 살아?','me. 응. 이제 편해.'],{axo:1,home:a.home});
  else if(R_FAR[a.home]){const [m,l]=R_FAR[a.home],i=Math.min(B.move+6,B.W-1),alone9=a.mate==='solo'&&!a.kids;add('home',B.move,99,m[0],['home','me'+(co?' mate':''),'',alone9?m[1].replace('우리가','내가'):m[1],co?m[2]:m[3]],{axo:1,home:a.home});if(i-B.move>1)add('live',i,89,`${l[0]} ${i-B.move+1}년째 살고 있습니다.`,['home','me','',l[1],l[2]],{axo:1,home:a.home})}
  else add('home',B.move,99,a.home==='parents'?'부모님 집에 들어갔습니다.':B.h.own?`${j(h,'을','를')} 샀습니다.`:`${toward(h)} 이사했습니다.`,['home','me'+(co?' mate':''),'',...(a.home==='parents'?['me~ 엄마, 내 방 그대로 있어?','off. 거기 운동기구 넣어 놨는데.']:!B.h.own?['me. 짐은 이게 다예요.','off. 보증금 확인했습니다.']:debt?co?['me~ 이제 우리 집이야.','mate. 아직은 은행 집이지.']:['me~ 이제 내 집이다.','off. 은행입니다. 매달 1일에 뵙겠습니다.']:['me~ 대출 없이 샀어.',co?'mate~ 이제 커튼만 사면 돼.':a.mate==='solo'&&!a.kids?'off. 혼자 다 쓰실 거예요?':'off. 축하드립니다.'])],{axo:1,home:a.home});
  if(R_STAY[B.h0.v]&&B.move>7)add('stay',6,86,`아직 ${h0}에 삽니다.`,['home','me'+(R_WITH[B.h0.v]?' '+R_WITH[B.h0.v]:''),'',...R_STAY[B.h0.v]],{axo:1,home:B.h0.v});
  if(B.promo>3&&R_UP[a.job]){const [t,...b]=R_UP[a.job](B,B.A+B.promo);add('up',B.promo,SALARY.includes(a.job)?87:45,t,b)}
  if(R_CAR[a.car]){const [t,...b]=R_CAR[a.car];add('car',B.carAt,opt('car',a).c>=1e4?82:opt('car',a).c>=3000?50:30,t,b)}
  if(R_PET[a.pet]){const [t,c,...b]=R_PET[a.pet];if(a.pet==='both'&&SMALL9.includes(homeAt(B,5)))b[0]=b[0].replace('소파는','이불은');add('pet',5,a.pet==='horse'?55:42,t,[a.pet==='horse'?'park':'home','me '+c,'',...b])}

  let up9=-1,dn9=-1;for(let i=1;i<=B.N;i++){if(B.bal[i-1]>=0&&B.bal[i]<0&&dn9<0)dn9=i;if(B.bal[i-1]<0&&B.bal[i]>=0)up9=i}
  if(up9>0)add('clear',up9,88,'빚을 다 갚았습니다.',['bank','me boss','me:jump','boss~ 그동안 감사했습니다.','me. 저는 많이 힘들었습니다.']);
  if(dn9>0&&![B.move+1,B.wed+1,B.carAt+1,2].includes(dn9))add('broke',dn9,84,'통장이 바닥났습니다.',['bank','me boss','','me. 대출 되나요?','boss. 지금 무슨 일 하세요?']);
  if(a.kids)add('college',B.born[0]+19,60,`${a.kids<2?'아이가':B.adopt?'아이들이':'첫째가'} 대학에 들어갔습니다.`,['home',`me kid${two?' mate':''}`,'kid:jump','kid~ 저 붙었어요.','me. 잘했다. 등록금이 얼마니?']);

  {const [t,...b]=R_OLD[a.old]||R_OLD.park,late=B.R<60&&['silver','robot','cruise','choir','space'].includes(a.old),i9=late?60-B.A:B.W,head=late||a.job==='none'?'':a.old==='park'?'은퇴했습니다. ':'은퇴하고 ';if(i9<B.N&&!(EVER()&&i9>=B.N-1))add('old',i9,99,head+t,b,{tag:head?'은퇴':'노후'})}

  if(B.pen&&(B.R<=66||D.length<5))add('pen',65-B.A,20,'국민연금이 나오기 시작했습니다.',['bank','me old','','me~ 드디어 받는다.','old. 나는 이걸로 손주 용돈 줘.']);
  if(EVER()){const [t,...b]=R_ALONE,[u,...c]=R_EVER(B);if(a.mate==='ai')R3[c[4]]='me. 선물은 뭐 갖고 싶어?';add('alone',150-B.A,96,t,b);add('ever',999-B.A,99,u,c)}

  const T=[];for(const s of D.sort((x,y)=>y.w-x.w)){if(T.length>=8)break;if(s.w<90&&T.some(x=>x.i===s.i))continue;T.push(s)}
  for(const s of D)if(T.length<5&&!T.includes(s))T.push(s);// 쉰 살이 넘어 시작하면 일이 적다. 그때는 같은 해의 일도 담는다

  const rank={job:1,wed:2,mate:2,kid:3,home:4};T.sort((x,y)=>x.i-y.i||(rank[x.k]||5)-(rank[y.k]||5));T.push({k:'graph',i:B.N,t:`${B.A}세부터 ${lifeT()}세까지 내 통장`,b:null});
  for(const s of T)if(s.b&&R3[s.b.at(-1)])s.b=[...s.b,R3[s.b.at(-1)]];
  return T.map((s,n)=>({...s,n,y:B.A+s.i,title:s.k==='graph'?s.t:`${B.A+s.i}세, ${s.t}`}))}

const beatsOf=s=>{let t=650;return (s.b||[]).slice(3).filter(b=>/^[a-z]+\d*[!~.*(] /.test(b)).map(b=>{const at=t;t+=900+b.length*62;return at}).concat(t)};
const spanOf=(D,s)=>s.k==='graph'?6600:Math.max(4200,beatsOf(s).at(-1)+700);

function sceneOf(s,B=book()){const a=B.a,o=Show.parse(s.b),ages=B.born.filter(b=>b<=s.i).map(b=>s.i-b),y=B.A+s.i,v={...a,home:s.home||(s.i>=B.move?a.home:B.h0.v),me:S.me,y,young:B.A,ages,ex:[]};
  if(s.axo){const wed=!isPair(a)||s.i>=B.wed,on={home:1,mate:s.k!=='now'&&wed,kids:s.k!=='now'&&ages.length>0,pet:s.i>=5&&s.i<20},

    huddle=1+(on.mate?a.mate==='friends'?2:isPair(a)||a.mate==='ai'||a.mate==='cyborg'?1:0:0)+(on.kids?ages.length:0)>=4||v.home==='river'/* 테라스에 모여 서서 강을 등진다 */;return {o,a:{...v,wed:'paper',at:'',axo:true,life:1,on,huddle}}}
  return {o,a:{...v,axo:0,night:typeof SETS==='undefined'?0:SETS[o.set]?.n,on:{},show:{set:o.set,cast:o.cast,props:o.props}}}}


const balAt=(B,x)=>{const i=Math.max(0,Math.min(B.N,Math.floor(x))),q=Math.min(1,Math.max(0,x-i));return i>=B.N?B.bal[B.N]:B.bal[i]+(B.bal[i+1]-B.bal[i])*q};
const rangeOf=(B,x)=>{let lo=0,hi=0;for(let i=0;i<=Math.min(B.N,Math.floor(x));i++){lo=Math.min(lo,B.bal[i]);hi=Math.max(hi,B.bal[i])}const v=balAt(B,x);lo=Math.min(lo,v);hi=Math.max(hi,v,1);if(hi<-lo*.12)hi=-lo*.12;if(-lo<hi*.05)lo=-hi*.05;return [lo,hi]};

const breakOf=B=>{const M=Math.max(1000,...B.bal.slice(0,Math.max(4,Math.min(B.move,Math.ceil(B.N*.35)))).map(Math.abs))*1.15;return Math.max(...B.bal.map(Math.abs))>M*4?M:0};
const squash=(M,q,lo,hi)=>{if(!M||!q)return v=>v;const top=Math.min(M,hi),bot=Math.min(M,-lo),room=(top+bot)*1.5,f=x=>x>M*1.05?1+(Math.min(1,room/(x-M))-1)*q:1,u=f(hi),d=f(-lo);return v=>v>M?M+(v-M)*u:v<-M?-M+(v+M)*d:v};

const FOLD=.76,foldAt=B=>B.N>300?100-B.A:0,foldX=(B,i)=>{const K=foldAt(B);return !K?i/B.N:i<=K?FOLD*i/K:FOLD+(1-FOLD)*(i-K)/(B.N-K)},unfold=(B,x)=>{const K=foldAt(B);return !K?x*B.N:x<=FOLD?x/FOLD*K:K+(x-FOLD)/(1-FOLD)*(B.N-K)};
function curve(B,at,[lo,hi],{w,h,l=0,t=0,r=0,b=0,M=0,q=0}){const u=squash(M,q,lo,hi),X=i=>l+(w-l-r)*foldX(B,i),Y=v=>t+(h-t-b)*(1-(u(v)-u(lo))/(u(hi)-u(lo)||1)),P=[];for(let i=0;i<=Math.floor(at);i++){const v0=B.bal[i-1],v1=B.bal[i];if(M&&i)for(const m of v1>v0?[-M,M]:[M,-M])if((v0-m)*(v1-m)<0)P.push([X(i-1+(m-v0)/(v1-v0)),Y(m)]);P.push([X(i),Y(v1)])}if(at<B.N)P.push([X(at),Y(balAt(B,at))]);
  const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'),z=Y(0),e=P.at(-1);return {d,area:d+`L${e[0].toFixed(1)} ${z.toFixed(1)}L${P[0][0].toFixed(1)} ${z.toFixed(1)}Z`,z,e,X,Y}}

;


const UNITS=[
 ['cvs',ALBA,'편의점 월급','','2027년 최저임금으로 한 달 일한 값',7,(a,B)=>rich9(a)?1.6:a.job==='alba'?1.6:1],
 ['priv',75,'이등병 월급','','한 달 75만 원 기준',7,(a,B)=>rich9(a)||B.A<30?1.5:1],
 ['serg',150,'병장 월급','','한 달 150만 원 기준',7,(a,B)=>B.A<30?1.5:1],
 ['gov9',213.3,'9급 공무원 첫 월급','','한 달 213만 3,000원 기준',7,(a,B)=>a.job==='gov'?1.8:1],
 ['sme',307,'중소기업 월급','','평균 한 달 307만 원 기준',6,(a,B)=>a.job==='small'?1.8:1],
 ['pocket',3,'초등학생 용돈','','한 달 3만 원 기준',5,(a,B)=>a.kids?1.6:1],
 ['paper',15.9,'폐지 모아 번 돈','','한 달 15만 9,000원 기준',2,()=>0/* 12-29부터 안 뽑는다. 예전 링크의 번호가 밀리지 않게 줄은 둔다 */],
 ['my',0,'지금 내 월급','','한 푼도 안 쓰고 모을 때',0,()=>1],
 ['big',613,'대기업 월급','','평균 한 달 613만 원 기준',1.1,(a,B)=>a.job==='big'?1.6:1],
 ['doc',2376,'의사 월급','','평균 한 달 2,376만 원 기준',.8,(a,B)=>a.job==='doc'?2:1],
 ['tube',11042,'상위 1% 유튜버 수입','','평균 한 달 1억 1,042만 원 기준',.6,(a,B)=>a.job==='tuber'?2.5:1],
 ['boss',85488,'회장님 월급','','10대 그룹 총수 평균 한 달 8억 5,488만 원 기준',1,(a,B)=>B.shown<25e4?2:1],
 ['lotto',206000,'로또 1등','번','한 번 20억 6,000만 원, 세금 떼기 전',4,(a,B)=>rich9(a)?2:1],
 ['chick',2.3,'치킨','마리','한 마리 2만 3,000원 기준',4,()=>1],
 ['bung',.1,'붕어빵','개','한 개 1,000원 기준',4,(a,B)=>a.job==='shop'?1.5:1],
 ['jja',.7808,'짜장면','그릇','서울 평균 한 그릇 7,808원 기준',4,(a,B)=>a.kids?1.3:1],
 ['kim',.3923,'김밥','줄','서울 평균 한 줄 3,923원 기준',4,()=>1],
 ['kal',1.0115,'칼국수','그릇','서울 평균 한 그릇 1만 115원 기준',3,()=>1],
 ['cup',.12,'컵라면','개','한 개 1,200원 기준',4,(a,B)=>rich9(a)?1.6:1],
 ['claw',.1,'인형 뽑기','판','한 판 1,000원 기준',3,(a,B)=>a.kids?1.5:1],
 ['metro',.155,'지하철','번','기본요금 1,550원 기준',4,(a,B)=>a.car==='bus'?2:['jet','yacht','driver'].includes(a.car)?1.6:1],
 ['bow',10,'세뱃돈','번','한 번 10만 원 기준',4,(a,B)=>a.kids?1.6:1],
 ['gift',10,'축의금','번','한 번 10만 원 기준',3,(a,B)=>a.wed==='paper'?1:['hotel','top'].includes(a.wed)?3:2],

 ['apt',136000,'서울 아파트','채','서울 30평대 평균 한 채 13억 6,000만 원 기준',9,(a,B)=>B.shown>=1e7?1:0]],UNIT0=23;
const rich9=a=>['jet','yacht','driver'].includes(a.car)||['mansion','pent','deep','mind','mars'].includes(a.home);
const unitOf=k=>UNITS.find(u=>u[0]===k),wonOf=u=>u[0]==='my'?S.pay:u[1];

const many=n=>n>=1e8?(n<1e9?Math.round(n/1e7)/10:num(Math.round(n/1e8)))+'억':n>=1e5?num(Math.round(n/1e4))+'만':n>=10?num(Math.round(n)):String(Math.round(n*10)/10);

function gauge9(k,shown){const u=unitOf(k),w=u&&wonOf(u);if(!w)return null;const n=shown/w;
  if(u[3]){const t=many(n);return {k,n,year:false,sub:`${u[2]} ${t}${/[만억]$/.test(t)?' ':''}${u[3]}`,since:u[4]}}
  const y=n/12,mm=Math.round(n),t=y>=10?`${many(y)}${y>=1e5?' ':''}년`:mm>=12?`${Math.floor(mm/12)}년${mm%12?` ${mm%12}개월`:''}`:n>=2?`${mm}개월`:`${Math.round(n*365/12)}일`;
  const old=y>=10&&sinceOf(Math.round(y));return {k,n,year:!!old,sub:`${u[2]}으로 ${t}`,since:old||u[4]}}

const fits9=(u,shown)=>{const w=wonOf(u);if(!w)return false;const n=shown/w;return u[3]?n>=1&&n<1e10:n*30>=1&&n/12<1e6};

function pickUnit(B,tap){const h=S.uh||[],L=UNITS.filter(u=>(tap||u[0]!=='my')&&fits9(u,B.shown)&&!h.includes(u[0])).map(u=>[u,(u[0]==='my'?6:u[5])*u[6](B.a,B)]);let r=Math.random()*L.reduce((s,x)=>s+x[1],0);const u=(L.find(x=>(r-=x[1])<0)||L[0])?.[0][0]||'cvs';S.uh=[...h,u].slice(-8);return S.u=u}

;


const SITE='https://olo-g.com/life/';

const PAY=0,AD=0;
const FACE9='"Pretendard Variable","Apple SD Gothic Neo","Noto Sans KR",sans-serif';

const DAWN={gold:['#faeed6','#dda83f','#23211f'],teal:['#ecdcb4','#2d5d63','#fff6e6'],coral:['#f6d7a6','#b04a37','#fff6e6'],leaf:['#f1ebc9','#52704a','#fff6e6'],night:['#e6c3a4','#22344f','#fff6e6'],plum:['#f0d9c4','#6d3f55','#fff6e6']},DAWNS=Object.keys(DAWN);

const big9=n=>money(n>=1e5?Math.round(n/1e4)*1e4:n);
const FARD={deep:'teal',mind:'plum',mars:'coral'},dawnOf=a=>FARD[a.home]||DAWNS[Math.max(0,qOf('home').o.findIndex(o=>o.v===a.home))%DAWNS.length];
const KIDN={1:'아이 한 명',2:'아이 두 명',3:'아이 세 명',5:'아이 다섯 명'};
const rowName=(k,a,m)=>({home:()=>{const o=opt('home',a);return o.t+(!m||!o.c?'':a.mate==='friends'?' (셋이 나눈 값)':m<=o.c-2e4?' (지금 집값 빼고)':'')},wed:()=>'결혼식',kids:()=>KIDN[a.kids]||'아이',car:()=>opt('car',a).t,life:()=>'평생 생활비',etc:()=>'그 밖에',old:()=>opt('old',a).t,pet:()=>opt('pet',a).t,job:()=>'가게 여는 돈',mate:()=>opt('mate',a).t,ex:()=>'포기 못 하는 것'})[k]();

const LOOK9=['home','job','mate','wed','kids','pet','car','edu','old'];

const SINCE=[[-298000,'인류가 처음 나타난 뒤'],[-9700,'빙하기가 끝난 뒤'],[-2333,'단군이 나라를 세운 뒤'],[-57,'신라가 생긴 뒤'],[918,'고려가 생긴 뒤'],[1443,'한글이 만들어진 해'],[1392,'조선이 생긴 해'],[1592,'임진왜란 때'],[1776,'정조가 왕이 된 해'],[1861,'대동여지도가 나온 해'],[1899,'첫 기차가 다닌 해'],[1919,'3·1 운동 때'],[1945,'광복된 해'],[1970,'경부고속도로가 뚫린 해'],[1988,'서울 올림픽 때'],[2002,'월드컵 4강 때']].sort((a,b)=>a[0]-b[0]);
const sinceOf=y=>{const e=SINCE.find(([k])=>today().getFullYear()-k<=y);return e?`${e[1]}부터 모아도 부족한 돈`:''};


const rows9=B=>{const L=lines9(B),O=opt('old',B.a),old=L.find(l=>l[0]==='old')?.[2]||0,more=Math.min(old,Math.round(((O.c||0)+(O.m||0)*12*(B.N-B.W))/100)*100);
  const P=[...L.filter(l=>l[0]!=='life'&&l[0]!=='old').map(l=>[l[0],l[2]]),...(more>0?[['old',more]]:[])].sort((x,y)=>y[1]-x[1]),rest=P.slice(3).reduce((s,r)=>s+r[1],0);return [...P.slice(0,3),...(rest?[['etc',rest]]:[]),['life',B.shown-P.reduce((s,r)=>s+r[1],0)]].filter(r=>r[1]>0)};
const cardOf=({me,a,y=40,shown,rows,u='cvs'})=>{const g=gauge9(u,shown)||gauge9('cvs',shown);return {me,a,y,shown,rows,u:g.k,years:Math.round(shown/(ALBA*12)),dawn:dawnOf(a),lead:'이 인생을 살려면',big:big9(shown),sub:g.sub,since:g.since}};
const myCard=(B=book())=>cardOf({u:S.u&&fits9(unitOf(S.u),B.shown)?S.u:pickUnit(B),me:S.me,a:Object.fromEntries(LOOK9.map(k=>[k,B.a[k]])),y:B.A<42?40:55,shown:B.shown,rows:rows9(B)});

const viewOf9=v=>({...freshA(),...v.a,me:v.me,y:v.y,ages:[11,9,7,5,3].slice(0,v.a.kids),wed:'paper',ex:[],at:'',axo:true,snap:1,on:{home:1,mate:1,kids:1,pet:1,car:1}});

function versus(f,m){const d=f.shown-m.shown,x=Math.abs(d),r=Math.max(f.shown,m.shown)/Math.max(1,Math.min(f.shown,m.shown)),big=d>0?'친구 인생이':'내 인생이';return !x?'친구 인생과 값이 같습니다.':r>=3?`${big} ${num(Math.round(r))}배 비쌉니다.`:`${big} ${money(x)} 더 비쌉니다.`}


const hash9=o=>{let h=7;for(const c of JSON.stringify(o))h=(h*31+c.charCodeAt(0))|0;return (h>>>0)%4093},tagOf=(U,g)=>hash9(['c2',U.map(u=>u[0]),LINES9.map(l=>l[0]),LOOK9.map(k=>qOf(k).o.filter(o=>genOf(o)<=g).map(o=>o.v))]),TAG9=tagOf(UNITS,3),TAG2=tagOf(UNITS,2),TAG1=tagOf(UNITS,1),TAG0=tagOf(UNITS.slice(0,UNIT0),0);// TAG2: 지금 집 셋과 노후 셋을 더하기 전에 퍼진 링크. TAG1: 새 일 다섯을 더하기 전에 퍼진 링크. TAG0: 비싼 집 셋과 '서울 아파트' 단위를 더하기 전에 퍼진 링크. 모두 목록 끝에 더해서 번호가 그대로다
const SIZE9=(g=3)=>[8,...LOOK9.map(k=>qOf(k).o.filter(o=>genOf(o)<=g).length),1e6,9,...Array(5).fill([LINES9.length+2,1e6,9]).flat(),g?UNITS.length:UNIT0],MOD9=99991n;
const pack9=(Z,D,tag)=>{let n=1n;Z.forEach((z,i)=>{n=n*BigInt(z)+BigInt(D[i])});n=n*4093n+BigInt(tag);return (n*MOD9+n%MOD9).toString(36)},unpack9=(s,Z,tag)=>{let n=0n;for(const c of s)n=n*36n+BigInt(parseInt(c,36));const q=n%MOD9;n/=MOD9;if(n%MOD9!==q||Number(n%4093n)!==tag)return null;n/=4093n;const D=[];for(const z of [...Z].reverse()){D.unshift(Number(n%BigInt(z)));n/=BigInt(z)}return n===1n?D:null};
const four=(v,lim=1e4)=>{let e=0;v=Math.round(v);while(v>=lim){v=Math.round(v/10);e++}return [v,Math.min(8,e)]};
const ROWK=[...LINES9.map(l=>l[0]),'etc'];
const encodeLife=v=>'c'+pack9(SIZE9(),[v.me%8,...LOOK9.map(k=>Math.max(0,qOf(k).o.findIndex(o=>o.v===v.a[k]))),...four(v.shown,1e6),...[0,1,2,3,4].flatMap(i=>{const r=v.rows[i];return r?[1+ROWK.indexOf(r[0]),...four(r[1],1e6)]:[0,0,0]}),UNITS.findIndex(u=>u[0]===(v.u==='my'?'cvs':v.u))],TAG9);
function readLife(h){try{const m=/^#?c([0-9a-z]{20,64})$/.exec(h||'');if(!m)return null;const D=unpack9(m[1],SIZE9(),TAG9)||unpack9(m[1],SIZE9(2),TAG2)||unpack9(m[1],SIZE9(1),TAG1)||unpack9(m[1],SIZE9(0),TAG0);if(!D)return null;const a={},n=LOOK9.length;LOOK9.forEach((k,i)=>a[k]=qOf(k).o[D[1+i]].v);const shown=D[n+1]*10**D[n+2],rows=[];for(let i=0;i<5;i++){const [k,v,e]=D.slice(n+3+i*3,n+6+i*3);if(k)rows.push([ROWK[k-1],v*10**e])}
  if(!shown||!rows.length||Math.abs(rows.reduce((s,r)=>s+r[1],0)-shown)>shown*.01||!isPair(a)&&a.wed!=='paper')return null;/* 줄의 합은 늘 총액이다. 여섯 자리에서 잘린 차이는 제일 큰 줄의 것이다 */rows.reduce((x,r)=>r[1]>x[1]?r:x)[1]+=shown-rows.reduce((s,r)=>s+r[1],0);const u=UNITS[D.at(-1)];if(u[0]==='my'||!fits9(u,shown))return null;return cardOf({me:D[0],a,shown,rows,u:u[0]})}catch{return null}}


const ROW9=60,ROWY=1568;let photo9=null;// 재는 단위만 바꿀 때 사진은 다시 찍지 않는다
async function drawCard(v){const W=1080,H=1920,[c0,c1,ink]=DAWN[v.dawn],n=v.rows.length;
  await Promise.race([Promise.all([600,700,800].map(w=>document.fonts.load(`${w} 80px "Pretendard Variable"`,v.lead+v.big+v.sub+v.since+v.rows.map(r=>rowName(r[0],v.a,r[1])+money(r[1])).join('')+'내인생 시뮬레이터'))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});await needPics(v);if(has9())await Scene3D.prep(viewOf9(v)).catch(()=>{});// 동물 그림까지 다 와야 찍는다
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),fit=(s,w,z,max)=>{do x.font=`${w} ${z}px ${FACE9}`;while(x.measureText(s).width>max&&(z-=2)>24);return z};
  const y0=ROWY-n*ROW9,P=photo9?.k===JSON.stringify([v.a,v.me,v.y,n,has9()])?photo9.P:has9()?Scene3D.photo(viewOf9(v),{set:'home',cast:[],acts:[],bubs:[]},{w:W,h:H,on:['me','mate','kids','pet'],air:[c0,c1],top:.445,low:1-(y0-24)/H,toys:0,cam:{m:1,yaw:.3,pi:v.a.home==='river'?.24:.1,gap:.1,min:1.75*(v.a.home==='mind'?1.5:1)*H/(y0-24-.445*H),k:.86,F:5.5}}):flatPhoto(v,W,H,c0,c1,(y0-30)/H,((y0-30)/H-.475)/1.1/* 얼굴이 제목 뒤 하늘에 묻히지 않는 키 */);photo9={k:JSON.stringify([v.a,v.me,v.y,n,has9()]),P};x.drawImage(P.c,0,0);
  const rgba=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))},${a})`,g=x.createLinearGradient(0,0,0,H*.485);g.addColorStop(0,c1);g.addColorStop(.88,rgba(c1,.93));g.addColorStop(1,rgba(c1,0));x.fillStyle=g;x.fillRect(0,0,W,H*.485);
  const g2=x.createLinearGradient(0,y0-80,0,y0-12);g2.addColorStop(0,rgba(c0,0));g2.addColorStop(1,c0);x.fillStyle=g2;x.fillRect(0,y0-80,W,H-y0+80);
  x.textBaseline='alphabetic';x.textAlign='left';x.fillStyle=ink;const text=[],put=(t,X,Y,w,z,max)=>{z=fit(t,w,z,max);x.fillText(t,X,Y);text.push([X,Y-z*.82,X+x.measureText(t).width,Y+z*.16]);return z};
  x.globalAlpha=.85;put('내인생 시뮬레이터',72,292,600,36,460);if(SITE){x.textAlign='right';x.font=`600 36px ${FACE9}`;x.fillText(SITE.replace(/^https?:\/\/|\/$/g,''),W-72,292);x.textAlign='left'}x.globalAlpha=1;
  put(v.lead,72,384,700,64,W-144);const z=fit(v.big,800,268,W-132),Y=400+z*.88;put(v.big,62,Y,800,268,W-132);const z2=fit(v.sub,800,104,W-140),Y2=Y+34+(/,/.test(v.big)?z*.13:0)+z2*.9;put(v.sub,70,Y2,800,104,W-140);x.globalAlpha=.9;put(v.since,72,Y2+60,600,42,W-144);x.globalAlpha=1;

  x.fillStyle='#23211f';v.rows.forEach(([k,m],i)=>{const yy=y0+ROW9*(i+.72);x.textAlign='right';const t=money(m),zr=fit(t,700,42,520),w=x.measureText(t).width;x.fillText(t,W-72,yy);text.push([W-72-w,yy-zr*.82,W-72,yy+zr*.16]);x.textAlign='left';put(rowName(k,v.a,m),72,yy,600,42,W-180-w);x.fillStyle='rgba(35,33,31,.22)';x.fillRect(72,y0+ROW9*i-2,W-144,2);x.fillStyle='#23211f'});
  c.info={faces:P.faces,who:P.who,text,W,H,top:Y2+80,tap:[Y,Y2+76],rows:y0};return c}
const has9=()=>window.__has3d===true&&!Scene3D.lost();

const stillCut=(n,a)=>{const me=a.me|0,Y=a.y??30,b=n.replace(/\d+$/,''),i=+(n.match(/\d+$/)||[1])[0]-1,age=y=>y<4?'b':y<13?'k':y<20?'t':y<42?'y':y<65?'m':'o',P={f:[me+1+i,Y],kid:[me+[2,3,1,0,2][i%5],a.ages?.[i]??8],boss:[me+2,52],co:[me+[3,1,2][i%3],31],old:[me+[1,3,2,4][i%4],75],pal:[me+3,Y],man:[me+2,42]}[b];return b==='me'?face9(me,Y):b==='mate'?a.mate==='landlord'?me%2?'dad':'rich':a.mate==='ai'?'robot':'p'+((me+1)%4+1)+age(a.mate==='cyborg'?30:Y):P?'p'+(apart9(me,Y,P[0],P[1])%4+1)+age(P[1]):b==='mom'?mom9(me,Y):CAST[b]?b:b==='staff'?staff9(me,Y):'mom'};
const folk9=v=>v.o?v.o.cast:['me',...(isPair(v.a)||v.a.mate==='cyborg'||v.a.mate==='ai'?['mate']:v.a.mate==='friends'?['f','f2']:[]),...Array.from({length:v.a.kids},(_,i)=>'kid'+(i?i+1:''))];
const viewA=v=>v.o?v.a:viewOf9(v);
function flatPhoto(v,W,H,c0,c1,foot=.93,tall=.34){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c0);x.fillStyle=g;x.fillRect(0,0,W,H);const who=folk9(v).slice(0,5),a=viewA(v),P9=[],head={},faces=[],bodies=[],N=Math.max(2,who.length);foot*=H;tall*=H*Math.min(1,3.2/N);
  who.forEach((n,i)=>{const [f,h]=CAST[stillCut(n,a)]||CAST.p1y,im=pics9[f];if(!im)return;const hh=tall*Math.min(1.1,h/1.7),w=hh*im.width/im.height,cx=W*(i+.5+(N-who.length)/2)/N;x.drawImage(im,cx-w/2,foot-hh,w,hh);head[n]=[cx,foot-hh,foot-hh*.88];P9.push(n);faces.push([cx-hh*.06,foot-hh,cx+hh*.06,foot-hh*.84]);bodies.push([cx-w*.36,foot-hh,cx+w*.36,foot])});return {c,who:P9,head:n=>head[n],faces,bodies,plates:[]}}
const pics9={},keysOf=v=>[...new Set(folk9(v).map(n=>stillCut(n,viewA(v))))].filter(k=>CAST[k]);

const needPics=v=>Promise.all(keysOf(v).map(k=>{const f=CAST[k][0];if(has9())return Scene3D.one(k);if(pics9[f])return;return new Promise(r=>{const im=new Image();im.onload=()=>r(pics9[f]=im);im.onerror=r;im.src='cut/'+f+'.webp'})}));

;




const APT=['metro','seoul','gang','river','pent'],LAWN=['yard','jeju','city','pangyo','mansion'],FIT9=['성실','다정','알뜰'],FUN9=['배짱','느긋','엉뚱'];
const jobQ=v=>a=>a.job===v,petQ=v=>a=>a.pet===v,carQ=v=>(a,B,d)=>a.car===v&&(['yacht','jet'].includes(v)||!R_FAR[homeAt(B,d.i)]),oldQ=v=>a=>a.old===v,homeQ=(...L)=>a=>L.includes(a.home);
const ASK9=[

{id:'none',on:['job'],if:jobQ('none'),q:'월요일 아침 8시, 뭐 할까?',o:[['다시 잔다','느긋','눈을 떠 보니 해가 지고 있었습니다.','home','me mom','','me. 아침은 뭐야?','mom. 저녁 먹어라.'],['출근길을 구경한다','엉뚱','지하철역 앞에서 커피를 마셨습니다.','street','me co','co:run','me~ 좋은 아침입니다.','co! 지각이에요, 비켜 주세요!']]},
{id:'alba',on:['job'],if:jobQ('alba'),q:'마지막 남은 삼각김밥은?',o:[['내가 먹는다','알뜰','1분 뒤에 손님이 왔습니다.','mart','me man','','man. 삼각김밥 다 나갔어요?','me( 방금 나갔는데. 내 배로.'],['손님에게 권한다','다정','손님이 두 손으로 받았습니다.','mart','me man','','me~ 이거 하나 드세요.','man. 화장실 쓰러 왔는데요.']]},
{id:'small',on:['job'],if:a=>a.job==='small'||a.job==='work',q:'회식 2차, 갈까?',o:[['끝까지 간다','성실','사장님과 둘만 남았습니다.','dinner','me boss','','boss~ 오늘은 내가 산다.','me. 그거 제 카드인데요.'],['화장실 간 척한다','배짱','가방을 두고 나왔습니다.','street','me co','','co. 가방은 왜 두고 가요?','me. 그래야 있는 줄 알지.']]},
{id:'gov',on:['job'],if:jobQ('gov'),q:'11시 59분에 온 민원인은?',o:[['처리하고 먹는다','성실','점심을 오후 두 시에 먹었습니다.','office','me man','','man~ 하나만 더 여쭤볼게요.','me( 그게 일곱 번째인데.'],['번호표를 드린다','배짱','민원인이 번호표를 뽑았습니다.','office','me man','','me. 번호 되면 불러 드릴게요.','man. 저 1번인데요.']]},
{id:'rider',on:['job'],if:jobQ('rider'),q:'비가 쏟아지는데, 나갈까?',o:[['나간다','성실','빗속에 짬뽕을 배달했습니다.','street','me man','scooter@-1.5,.6:pop fx:rain','man. 국물이 왜 이렇게 많죠?','me. 조금은 빗물일 거예요.'],['집에서 시켜 먹는다','느긋','벨이 울려서 문을 열었습니다.','door','me man','','me. 비 오는데 고생하시네요.','man. 어? 여기 사셨어요?']]},
{id:'shop',on:['job'],if:jobQ('shop'),q:'단골이 깎아 달라는데?',o:[['깎아 준다','다정','다음 날 모르는 사람들이 왔습니다.','shop','me man old','','man~ 어제 그분 친구예요.','old. 나는 그 친구의 친구.'],['덤을 준다','알뜰','덤이 유명해졌습니다.','shop','me man','','man. 덤만 살 수 있어요?','me. 그건 파는 게 아닌데요.']]},
{id:'big',on:['job'],if:jobQ('big'),q:'6시 정각, 퇴근할까?',o:[['벌떡 일어난다','배짱','사무실이 조용해졌습니다.','office','me co','me:hop','me~ 내일 뵙겠습니다.','co( 이제 나도 가도 되나.'],['눈치를 본다','느긋','여덟 시까지 아무도 안 일어났습니다.','office','me boss','','me( 부장님은 언제 가시지.','boss( 다들 왜 안 가지.']]},
{id:'doc',on:['job'],if:jobQ('doc'),q:'명절에 온 친척이 아프다는데?',o:[['봐 드린다','다정','문 앞까지 줄이 생겼습니다.','home','me old pal','','old. 나는 무릎도 있는데.','pal. 줄은 여기서 서요?'],['오늘은 쉰다고 한다','배짱','다들 고개를 끄덕였습니다.','home','me old','','me. 오늘은 의사 아니에요.','old. 그럼 가족으로서 봐 줘.']]},
{id:'tuber',on:['job'],if:jobQ('tuber'),q:'악플이 하나 달렸는데?',o:[['답글을 단다','배짱','악플 단 사람이 구독을 눌렀습니다.','tv','me co','','co. 그분이 매일 오세요.','me. 욕도 매일 하시네.'],['맨 위에 고정한다','엉뚱','악플이 제일 인기 있는 댓글이 되었습니다.','tv','me co','','co. 다들 그 댓글 보러 와요.','me~ 하나만 더 써 달라고 해.']]},
{id:'land',on:['job'],if:jobQ('land'),q:'세입자 집에 물이 샌다는데?',o:[['내가 고친다','알뜰','물이 아래층까지 갔습니다.','street','me co','','co. 아까는 조금만 샜는데요.','me. 이제 어딘지 확실하네요.'],['기사님을 부른다','성실','기사님이 5초 만에 고쳤습니다.','street','me man','','man. 꼭지를 잠그시면 됩니다.','me( 말하지 말아야지.']]},
{id:'chair',on:['job'],if:jobQ('chair'),q:'구내식당 줄이 긴데, 설까?',o:[['같이 줄을 선다','다정','앞에 있던 줄이 사라졌습니다.','office','me staff','','me. 다들 어디 갔지?','staff. 갑자기 배가 부르답니다.'],['회장실에서 라면','엉뚱','화재경보기가 울렸습니다.','office','me staff','ramen@1.3,.7:pop','staff. 회장님, 대피하셔야 합니다.','me. 면이 부는데.']]},
{id:'paint',on:['job'],if:jobQ('paint'),q:'그림이 한 장 남았는데?',o:[['거꾸로 건다','엉뚱','처음으로 사람들이 멈춰 섰습니다.','atelier','me man','','man~ 이 작품은 깊이가 있네요.','me( 어제는 그냥 가시더니.'],['엄마에게 드린다','다정','엄마 집 거실에 걸렸습니다.','home','me mom','','mom~ 벽에 얼룩 가리기 딱 좋다.','me. 그거 대표작이야.']]},
{id:'singer',on:['job'],if:jobQ('singer'),q:'아무도 앙코르를 안 하는데?',o:[['그냥 더 부른다','배짱','세 곡을 더 불렀습니다.','studio','me co','mic@.95,.75:pop','co. 두 분은 막차 놓치셨대요.','me~ 그럼 두 곡만 더.'],['인사하고 내려간다','성실','양말까지 벗고 나서야 들렸습니다.','studio','me co','co:hop','co! 지금 앙코르 나왔어요!','me. 나 벌써 맨발인데.']]},
{id:'farmer',on:['job'],if:jobQ('farmer'),q:'허수아비가 부러졌는데?',o:[['내가 서 있는다','성실','새가 어깨에 앉았습니다.','garden','me old','','old. 허수아비 새로 샀나 보네.','me. 저예요.'],['새와 나눠 먹는다','다정','새가 친구들을 데려왔습니다.','garden','me old','','me~ 반은 너희 먹어.','old. 반은 벌써 먹었어.']]},
{id:'toon',on:['job'],if:jobQ('toon'),q:'마감 한 시간 전인데?',o:[['눈 오는 장면으로','엉뚱','이번 화는 전부 하얗게 나갔습니다.','comic','me co','fx:snow','co. 지금 한여름 이야기인데요.','me. 이상 기후입니다.'],['끝까지 그린다','성실','1분을 남기고 보냈습니다.','comic','me co','me:hop','co~ 다 받았어요. 수고하셨어요.','me. 다음 마감은 언제죠?','co. 내일이요.']]},
{id:'astro',on:['job'],if:jobQ('astro'),q:'우주에서 라면, 끓일까?',o:[['끓인다','엉뚱','면발이 사방으로 떠다녔습니다.','orbit','me co','me:float co:float','co. 제 이마에 계란이 붙었어요.','me. 그거 반숙이야.'],['참는다','성실','꿈에서 두 그릇을 먹었습니다.','orbit','me co','me:float co:float','co. 자면서 후루룩 하시던데요.','me. 국물은 남겼지?']]},
{id:'up',on:['up'],if:a=>['small','big','gov'].includes(a.job),q:'신입이 커피를 쏟았는데?',o:[['괜찮다고 한다','다정','셔츠가 갈색이 되었습니다.','office','me co','co:shake','co* 어떡해요, 죄송해요.','me~ 원래 갈색이야.'],['나도 쏟는다','엉뚱','둘 다 커피에 젖었습니다.','office','me co','','me~ 이제 비겼다.','co. 그거 손님 커피인데요.']]},

{id:'solo',on:['home','live'],if:(a,B,d)=>a.mate==='solo'&&!a.kids&&!R_FAR[homeAt(B,d.i)]&&!SMALL9.includes(homeAt(B,d.i)),q:'방에 벌레가 나왔는데?',o:[['내가 잡는다','배짱','휴지를 한 통 다 썼습니다.','home','me','me:run','me* 분명히 여기 있었는데.','me( 없는 게 더 무섭네.'],['방을 내준다','느긋','거실에서 자기로 했습니다.','home','me','','me. 오늘만 거기서 자.','me. 불은 끄고 자고.']]},
{id:'friends',on:['mate'],if:a=>a.mate==='friends',q:'냉장고에 친구 푸딩이 있는데?',o:[['먹는다','배짱','긴급회의가 열렸습니다.','home','me f f2','','f. 입가에 그건 뭐야?','me. 립밤.'],['쪽지를 붙인다','다정','쪽지가 냉장고를 다 덮었습니다.','home','me f f2','','f2. 답장은 읽었어?','me. 어디가 문이야?']]},
{id:'ai',on:['mate'],if:a=>a.mate==='ai',q:'AI가 자기를 사랑하냐는데?',o:[['사랑한다고 한다','다정','만족도 조사가 나왔습니다.','home','me robot','','robot. 별점으로 말씀해 주세요.','me~ 다섯 개.'],['너는 어떤지 묻는다','엉뚱','답이 열두 쪽 나왔습니다.','home','me robot','','me. 너는 나 사랑해?','robot. 장단점을 정리했습니다.']]},
{id:'cyborg',on:['mate'],if:a=>a.mate==='cyborg',q:'기념일 선물은 뭘로 할까?',o:[['꽃다발','다정','꽃다발을 주었습니다.','home','me mate','flowers@1.3,.8:pop','mate. 이건 어디에 꽂아?','me. 콘센트 말고 꽃병에.'],['보조 배터리','알뜰','처음 보는 얼굴로 웃었습니다.','home','me mate','battery@1.4,.8:pop mate:hop','mate~ 이런 선물은 처음이야.','me( 작년 꽃은 별로였구나.']]},
{id:'pair1',on:['home','live'],if:(a,B,d)=>isPair(a)&&d.i>=B.wed,q:'"나 뭐 달라진 거 없어?"',o:[['머리 잘랐네','배짱','틀렸습니다.','home','me mate','','mate. 머리는 지난달에 잘랐어.','me. 그때부터 말하고 싶었어.'],['솔직히 모르겠어','성실','집이 조용해졌습니다.','home','me mate','','me. 힌트 하나만 줘.','mate. 소파가 바뀌었잖아.']]},
{id:'pair2',on:['wed'],if:a=>a.mate==='dual'||a.mate==='single',q:'첫 설거지 내기, 뭘 낼까?',o:[['가위','배짱','졌습니다.','home','me mate','','mate~ 가위 낼 줄 알았어.','me. 다음에는 보 낼 거야.','mate. 그것도 알아.'],['바위','성실','이겼습니다.','home','me mate','me:jump','me~ 이겼다. 설거지 부탁해.','mate. 그럼 화장실 청소는 너네.']]},
{id:'landlord',on:['wed'],if:a=>a.mate==='landlord',q:'배우자 건물 1층이 비었는데?',o:[['떡볶이집','다정','저녁이 늘 떡볶이입니다.','shop','me mate','','mate. 월세를 떡볶이로 받았어?','me~ 이번 달은 순대야.'],['비워 둔다','엉뚱','동네 사람들이 궁금해합니다.','street','me man','','man. 여기는 뭐 하는 데예요?','me. 저도 아직 몰라요.']]},
{id:'heir',on:['wed'],if:a=>a.mate==='heir',q:'배우자 집에 뭘 입고 갈까?',o:[['제일 좋은 옷','성실','식당에 같은 옷이 여섯 벌 있었습니다.','dinner','me staff','','me. 그 옷은 어디서 사셨어요?','staff. 유니폼입니다.'],['늘 입던 옷','느긋','그 집 어른도 편하게 입고 나왔습니다.','dinner','me old','','old~ 이거 집에서 입는 옷이에요.','me( 그 집에서는 그렇구나.']]},
/* 재벌가 결혼식에는 친구가 못 들어왔다(R_WED) */{id:'song',on:['wed'],if:a=>a.wed!=='paper'&&a.wed!=='top',q:'축가는 누가 부를까?',o:[['내가 부른다','배짱','하객들이 휴대폰을 꺼냈습니다.','','me mate','fx:petals','mate. 2절도 하려고?','me. 3절까지 있어.'],['친구가 부른다','다정','친구가 먼저 울었습니다.','','me mate pal','','pal* 아직 시작도 안 했는데.','mate. 우리보다 더 우네.']]},
{id:'bouquet',on:['wed'],if:a=>a.wed!=='paper'&&a.wed!=='top',q:'부케는 어디로 던질까?',o:[['친구에게','다정','친구가 옆으로 피했습니다.','','me mate pal','pal:in flowers@1.6,1:drop','me~ 자, 받아.','pal. 나 벌써 세 개 있어.'],['최대한 멀리','배짱','맨 뒤의 어르신이 받았습니다.','','me mate old','old:hop','old~ 이거 나 가져도 되나?','mate~ 축하드려요.']]},
{id:'witness',on:['wed'],if:a=>a.wed==='paper',q:'증인 칸이 비었는데?',o:[['옆 사람에게 부탁','엉뚱','모르는 분이 증인이 되었습니다.','gu','me mate man','','man. 저 등본 떼러 왔는데요.','mate~ 여기 이름만 써 주세요.'],['엄마를 부른다','다정','엄마가 제일 좋은 옷을 입고 오셨습니다.','gu','me mate mom','','mom~ 사진은 어디서 찍니?','me. 정수기 앞이 제일 밝아.']]},

{id:'name',on:['kid'],if:(a,B)=>!B.adopt,q:'아이 이름은 누가 지을까?',o:[['할머니','다정','후보가 일곱 개 나왔습니다.','home','me mom','','mom. 하나도 못 버리겠다.','me. 이름은 하나만 써요.'],['내가','배짱','학교에 갔더니 같은 이름이 넷이었습니다.','classr','me kid','','kid. 부르면 넷이 대답해.','me. 그때 유행이었어.',{ages:[8]}]]},
{id:'moveout',on:['college'],if:a=>a.kids>0,q:'아이가 나가 살겠다는데?',o:[['보내 준다','다정','일요일마다 집에 옵니다.','home','me kid','kid:in boxes@1.5,.7:pop','kid~ 빨래만 하고 갈게요.','me. 저녁은 먹고 가.','kid. 그래서 온 거예요.'],['같이 살자고 한다','알뜰','방문에 쪽지가 붙었습니다.','home','me kid','','me. 밥 먹자.','kid. 문 앞에 놓아 주세요.']]},

{id:'turtle',on:['pet'],if:petQ('turtle'),q:'거북이가 안 움직이는데?',o:[['깨운다','다정','자는 게 아니었습니다.','home','me turtle','','me. 일어나, 아침이야.','turtle. 지금 뛰고 있잖아.'],['기다린다','느긋','다음 날 한 뼘 옆에 있었습니다.','home','me turtle','','me~ 많이 갔네.','turtle. 오늘은 무리했어.']]},
{id:'cat',on:['pet'],if:petQ('cat'),q:'새벽 네 시에 밥을 달라는데?',o:[['일어나서 준다','다정','다음 날은 세 시 반에 깨웠습니다.','home','me cat','cat:hop','me. 어제보다 빠르잖아.','cat. 내일은 세 시야.'],['자는 척한다','느긋','얼굴 위에 앉았습니다.','home','me cat','','cat. 눈 떨리는 거 다 봤어.','me( 들켰다.']]},
{id:'dog',on:['pet'],if:(a,B,d)=>a.pet==='dog'&&!R_FAR[homeAt(B,d.i)],q:'방금 왔는데 또 나가자는데?',o:[['또 나간다','성실','같은 이웃을 네 번 만났습니다.','park','me dog man','dog:hop','man. 오늘 자주 뵙네요.','me. 저도 집에 가고 싶어요.'],['목줄을 숨긴다','엉뚱','강아지가 목줄을 물고 왔습니다.','home','me dog','dog:jump','me. 그거 어디서 찾았어?','dog~ 네가 숨긴 데서.']]},
{id:'both',on:['pet'],if:(a,B,d)=>a.pet==='both'&&!SMALL9.includes(homeAt(B,d.i)),q:'소파에 한 자리 남았는데?',o:[['고양이를 앉힌다','느긋','강아지가 바닥에 누웠습니다.','home','me dog cat','','dog. 나는 맨날 바닥이야.','cat. 너는 소파를 먹잖아.'],['강아지를 앉힌다','다정','소파가 털로 덮였습니다.','home','me dog cat','','cat. 이 털 누구 거야?','dog~ 반은 네 거야.']]},
{id:'cats',on:['pet'],if:petQ('cats'),q:'고양이 한 마리가 안 보이는데?',o:[['이름을 부른다','다정','다른 네 마리가 왔습니다.','home','me cat cat2 cat3','cat:hop','me. 너희 말고, 나비.','cat. 우리 다 나비잖아.'],['간식 봉지를 흔든다','알뜰','여섯 마리가 왔습니다.','home','me cat cat2 cat3','cat:in cat2:in cat3:in','me. 한 마리가 많은데?','cat. 모르는 척해.']]},
{id:'horse',on:['pet'],if:(a,B,d)=>a.pet==='horse'&&!R_FAR[homeAt(B,d.i)],q:'장 보러 갈 건데, 말을 탈까?',o:[['타고 간다','배짱','마트 주차장에서 막혔습니다.','street','me man horse','','man. 차 번호를 불러 주세요.','me. 번호는 없고 이름은 있어요.'],['걸어서 간다','성실','뒤에서 발소리가 났습니다.','street','me horse','horse:hop','me. 집에 있으라니까.','horse. 당근 사러 가는 거 알아.']]},

{id:'bike',on:['car'],if:carQ('bike'),q:'오르막이 나왔는데?',o:[['끝까지 탄다','배짱','걷는 친구와 속도가 같았습니다.','hill','me pal','me:tremble','pal. 내려도 아무도 몰라.','me* 말 시키지 마.'],['내려서 끈다','느긋','자전거와 산책을 했습니다.','hill','me old','','old~ 자전거를 참 아끼네.','me. 아끼는 건 무릎이에요.']]},
{id:'used',on:['car'],if:carQ('used'),q:'시동이 안 걸리는데?',o:[['말로 달랜다','다정','세 번째에 걸렸습니다.','street','me pal','used@-1.3,1:hop','me~ 착하지, 한 번만 더.','pal. 방금 차한테 빌었어?'],['뒤에서 민다','성실','내리막이 나왔습니다.','street','me pal','used@-1.3,1:outl','pal. 차가 왜 먼저 가?','me! 잡아!!']]},
{id:'sedan',on:['car'],if:carQ('sedan'),q:'아주 좁은 자리가 하나 있는데?',o:[['거기에 세운다','배짱','문이 안 열려서 트렁크로 나왔습니다.','street','me man','sedan@-1.3,1:tremble','man. 어디로 나오셨어요?','me. 뒤로요.'],['멀리 세운다','느긋','집까지 20분을 걸었습니다.','street','me pal','','pal. 우리 차 타고 온 거 맞지?','me~ 거의 다 왔어.']]},
{id:'sport',on:['car'],if:carQ('sport'),q:'옆 차가 자꾸 쳐다보는데?',o:[['창문을 내린다','배짱','길을 물어보는 거였습니다.','street','me man','sport@-1.2,1:puff','man. 주민센터가 어디예요?','me. 저도 초행이에요.'],['앞만 본다','느긋','신호가 두 번 바뀌었습니다.','street','me man','sport@-1.2,1:puff','man. 파란불이에요.','me( 나 멋있었는데.']]},
{id:'driver',on:['car'],if:carQ('driver'),q:'기사님이 다른 길로 가는데?',o:[['말씀드린다','성실','지름길이었습니다.','taxi','me staff','','staff. 20년 다닌 길입니다.','me. 그럼 저는 자겠습니다.'],['가만히 있는다','느긋','바다가 나왔습니다.','beach','me staff','','me. 집에 가는 길 아니었어요?','staff~ 날씨가 좋아서요.']]},
{id:'yacht',on:['car'],if:carQ('yacht'),q:'선장 모자가 하나 있는데?',o:[['내가 쓴다','엉뚱','모르는 사람이 배에 탔습니다.','sea','me man','','man. 섬까지 얼마예요?','me. 저도 놀러 온 건데요.'],['구명조끼를 입는다','성실','하루 종일 안 벗었습니다.','sea','me pal','','pal. 씻을 때는 벗어.','me. 그것도 물이잖아.']]},
{id:'jet',on:['car'],if:carQ('jet'),q:'비행기에 무슨 밥을 실을까?',o:[['컵라면','알뜰','구름 위에서 물을 부었습니다.','air','me staff','','staff. 하나 더 있으십니까?','me~ 김치도 있어요.'],['엄마 도시락','다정','냄새가 조종실까지 갔습니다.','air','me staff','','staff. 기장님이 반찬을 물으십니다.','me~ 멸치볶음이요.']]},

{id:'snow',on:['home','live'],if:homeQ('yard','city','pangyo'),q:'마당에 눈이 쌓였는데?',o:[['치운다','성실','신나서 옆집 앞까지 치웠습니다.','snow','me man','fx:snow','man~ 매번 고맙습니다.','me( 어디까지가 우리 집이지?'],['녹을 때까지 둔다','느긋','봄에 택배가 하나 나왔습니다.','garden','me man','box@1.3,.7:pop','man. 이거 1월에 온 건데요.','me. 딸기였는데.']]},
{id:'hanok',on:['home','live'],if:homeQ('hanok'),q:'대문 앞에서 다들 사진 찍는데?',o:[['같이 찍는다','다정','여행 후기에 내가 나왔습니다.','street','me man','','man~ 하나, 둘, 셋.','me. 저 잠옷인데요.'],['갈 때까지 기다린다','느긋','한 시간째 집에 못 들어갔습니다.','street','me man','','me( 세 팀만 더 찍으면 되네.','man. 저기요, 줄 서신 거예요?']]},
{id:'noise',on:['home','live'],if:homeQ('metro','seoul','gang'),q:'윗집이 쿵쿵거리는데?',o:[['올라가 본다','배짱','윗집 사람도 나와 있었습니다.','door','me man','','man. 저도 그 소리 때문에요.','me. 그럼 지금 누가 뛰어요?'],['떡을 들고 간다','다정','그날 밤에 더 크게 뛰었습니다.','door','me man','','man~ 애가 떡 먹고 힘이 났어요.','me. 다음에는 죽으로 드릴게요.']]},
{id:'view',on:['home','live'],if:homeQ('river','pent'),q:'손님이 창문 앞에서 안 가는데?',o:[['커튼을 친다','엉뚱','손님이 커튼 앞에 서 있습니다.','home','me pal','','pal. 한 번만 더 열어 줘.','me. 관람 시간 끝났어.'],['라면을 끓여 준다','다정','손님이 자고 갔습니다.','home','me pal','ramen@1.3,.7:pop','pal~ 아침에는 더 예쁘네.','me. 그래서 언제 가?']]},
{id:'mansion',on:['home','live'],if:homeQ('mansion'),q:'집 안에서 길을 잃었는데?',o:[['크게 부른다','배짱','메아리가 먼저 대답했습니다.','bath','me staff','','me! 여기 어디야!!','staff. 일곱 번째 화장실입니다.'],['그 자리에서 잔다','느긋','처음 보는 방에서 일어났습니다.','home','me staff','','me. 여기도 우리 집이에요?','staff. 여기까지가 우리 집입니다.']]},
{id:'jeju',on:['home','live'],if:homeQ('jeju'),q:'친구가 또 놀러 온다는데?',o:[['오라고 한다','다정','열흘째 안 갑니다.','beach','me pal','','pal~ 오늘은 어디 데려갈 거야?','me. 공항.'],['태풍이 온다고 한다','엉뚱','친구가 하루 일찍 왔습니다.','beach','me pal','pal:in','pal~ 태풍 전에 오려고 서둘렀어.','me. 날씨가 참 맑네.']]},
{id:'shoph',on:['home','live'],if:homeQ('shoph'),q:'1층 빵집이 새벽부터 굽는데?',o:[['내려가서 산다','느긋','빵집 첫 손님은 늘 나입니다.','shop','me man','','man. 오늘도 잠옷이시네요.','me~ 아직 집 안이잖아요.'],['창문을 닫는다','성실','냄새는 계단으로 올라왔습니다.','home','me','','me( 이건 소금빵이다.','me( 지금 나가면 지는 거다.']]},
{id:'deep',on:['home','live'],if:homeQ('deep'),q:'창밖에 상어가 왔는데?',o:[['손을 흔든다','다정','다음 날 또 왔습니다.','home','me','','me~ 어제 그 상어지?','off. 오늘은 식구들이랑 왔네요.'],['불을 끄고 숨는다','엉뚱','서로 안 보이게 되었습니다.','home','me','','me( 갔나?','me( 불을 켜 볼 수도 없고.']]},
{id:'mind',on:['home','live'],if:homeQ('mind'),q:'머릿속에서 뭐 하고 놀까?',o:[['하늘을 난다','배짱','몸은 캡슐에서 떨어졌습니다.','home','me','me:float','me~ 봐, 나 날고 있어.','off. 방금 바닥으로 떨어지셨어요.'],['밀린 빨래를 한다','성실','머릿속 빨래만 다 갰습니다.','home','me','','me~ 드디어 다 갰다.','off. 진짜 빨래는 그대로입니다.']]},
{id:'mars',on:['home','live'],if:homeQ('mars'),q:'화성 마당에 뭘 심을까?',o:[['감자','알뜰','감자가 세 알 나왔습니다.','home','me','','me~ 화성에서 1등 농부다.','off. 농부가 한 분뿐입니다.'],['깃발','엉뚱','깃발이 안 펄럭입니다.','home','me','','me. 바람이 약하네.','off. 선풍기를 보내 드릴까요?']]},
{id:'alarm',on:['stay'],if:()=>TINY()&&!IN('oktop'),q:'옆방 알람이 안 꺼지는데?',o:[['문을 두드린다','배짱','옆방 사람이 인사를 했습니다.','door','me man','','man~ 깨워 주셔서 감사합니다.','me. 새벽 다섯 시예요.'],['그냥 일어난다','느긋','덕분에 아침 운동을 합니다.','park','me man','','man. 어? 옆방 분이시죠?','me. 알람 주인이시군요.']]},
{id:'dishes',on:['stay'],if:()=>IN('parents'),q:'엄마가 설거지하라는데?',o:[['지금 한다','성실','엄마가 달력에 동그라미를 쳤습니다.','home','me mom','calendar@1.4,.6:pop','mom~ 오늘이 며칠이더라.','me. 적지 마.'],['이따 한다','느긋','엄마가 조용해졌습니다.','home','me mom','','mom. 아니다. 엄마가 할게.','me* 지금 할게.']]},
{id:'clear',on:['clear'],if:()=>1,q:'빚을 다 갚았는데, 뭐 할까?',o:[['소리를 지른다','배짱','은행 안이 조용해졌습니다.','bank','me boss','me:jump','me! 끝났다!!','boss. 다음 손님 모시겠습니다.'],['영수증을 액자에','성실','벽 한가운데에 걸었습니다.','home','me pal','bill@1.4,.6:pop','pal. 이건 누구 작품이야?','me~ 내 평생 역작이지.']]},

{id:'farm',on:['old'],if:oldQ('farm'),q:'수박이 딱 하나 열렸는데?',o:[['오늘 딴다','배짱','속이 하얬습니다.','garden','me old','','old. 이건 무 아니야?','me. 수박이라고 했잖아.'],['내일 딴다','느긋','아침에 보니 없었습니다.','garden','me old','','me. 내 수박 못 봤어?','old~ 아주 달더라.']]},
{id:'park',on:['old'],if:oldQ('park'),q:'장기판에 좋은 수가 보이는데?',o:[['훈수를 둔다','배짱','어느새 내가 두고 있었습니다.','park','me old','','me. 거기 말고 왼쪽.','old. 그럼 자네가 앉아.'],['꾹 참는다','성실','벤치를 세 바퀴 돌았습니다.','park','me old','me:run','old. 왜 자꾸 끙끙대?','me( 왼쪽인데. 왼쪽.']]},
{id:'choir',on:['old'],if:oldQ('choir'),q:'솔로 할 사람을 찾는데?',o:[['손을 든다','배짱','손 든 사람이 나뿐이었습니다.','chorus','me old','me:hop','old~ 잘됐네. 반주도 맡아.','me. 피아노는 못 치는데.'],['옆 사람 손을 든다','엉뚱','옆 사람이 솔로가 되었습니다.','chorus','me old','','old. 자네가 내 손 들었지?','me~ 목소리가 아까워서.']]},
{id:'camper',on:['old'],if:oldQ('camper'),q:'길을 잘못 들었는데?',o:[['그냥 간다','느긋','모르는 마을에서 국수를 먹었습니다.','camper','me old','','old~ 여기 참 맛있네.','me. 그런데 여기가 어디야?'],['차를 돌린다','성실','나무 한 그루와 인사했습니다.','camper','me old','me:shake','old. 오라이, 오라이, 스톱.','me. 스톱이 먼저 나왔어야지.']]},
{id:'robot',on:['old'],if:oldQ('robot'),q:'로봇이 약 먹었냐고 묻는데?',o:[['지금 먹는다','성실','칭찬 스티커를 받았습니다.','home','me robot','','robot. 참 잘하셨습니다.','me~ 두 개만 더 모으면 되네.'],['먹었다고 한다','배짱','벽에 영상이 나왔습니다.','home','me robot','','robot. 3분 전 영상을 보시죠.','me. 지금 먹을게.']]},
{id:'silver',on:['old'],if:oldQ('silver'),q:'고스톱 판이 벌어졌는데?',o:[['낀다','배짱','요구르트를 스무 개 땄습니다.','dinner','me old','','old. 한 판만 더 해.','me~ 냉장고가 꽉 찼어.'],['구경만 한다','느긋','구경하다가 쫓겨났습니다.','dinner','me old','','old. 자네 표정에 다 나와.','me. 아무 말도 안 했는데.']]},
{id:'cruise',on:['old'],if:oldQ('cruise'),q:'배에서 춤 대회가 열렸는데?',o:[['나간다','배짱','파도 덕분에 1등을 했습니다.','ice','me old','me:swing','old~ 그 동작은 어디서 배웠어?','me. 넘어질 뻔한 건데.'],['응원한다','다정','응원상을 받았습니다.','ice','me old','','old. 가수보다 목소리가 컸어.','me~ 상품이 목캔디네.']]},
{id:'villa',on:['old'],if:oldQ('villa'),q:'주치의가 운동하라는데?',o:[['바닷가를 걷는다','성실','주치의가 먼저 지쳤습니다.','beach','me staff','me:march','staff. 선생님이 쉬자고 하십니다.','me~ 업고 가 드려요.'],['내일부터 한다','느긋','내일이 석 달째 안 왔습니다.','beach','me staff','','staff. 오늘도 내일부터입니까?','me~ 오늘은 발도 담갔잖아요.']]},
{id:'space',on:['old'],if:oldQ('space'),q:'창밖에 지구가 보이는데?',o:[['우리 집을 찾는다','다정','한참 만에 찾았습니다.','spaceward','me old','me:float old:float','me~ 저기 빨간 지붕이야.','old. 거기는 바다야.'],['손을 흔든다','엉뚱','한 시간 반 뒤에 또 흔들었습니다.','spaceward','me old','me:float old:float','old. 아까도 흔들었잖아.','me~ 한 바퀴 돌았으니까.']]},
{id:'secret',on:['alone'],if:()=>EVER(),q:'오래 사는 비결을 묻는데?',o:[['운동이라고 한다','엉뚱','그 운동이 유행했습니다.','dinner','me staff','','staff. 어떤 운동이요?','me. 숨쉬기요.'],['모른다고 한다','성실','아무도 안 믿었습니다.','dinner','me staff','','staff~ 역시 안 알려 주시네요.','me. 진짜 모르는데.']]}];
Object.assign(OFF9,Object.fromEntries([['이웃','오늘은 식구들이랑 왔네요.'],['관리실','방금 바닥으로 떨어지셨어요.','진짜 빨래는 그대로입니다.'],['지구','농부가 한 분뿐입니다.','선풍기를 보내 드릴까요?']].flatMap(([n,...T])=>T.map(t=>[t,n]))));

const seed9=(x,B)=>{let h=2166136261;for(const c of x+JSON.stringify([LOOK9.map(k=>B.a[k]),B.a.live,B.h0.v]))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822507);return ((h^h>>>13)>>>0)/4294967296};

const ASKLEN=60e3;
function asksOf(D,B=book()){const C=[];D.forEach((d,n)=>{if(n)for(const q of ASK9)if(q.on.includes(d.k)&&q.if(B.a,B,d))C.push([n,q,seed9(q.id,B)+(['job','pet','car'].includes(d.k)?.25:0)])});
  const want=D.reduce((s,d)=>s+spanOf(D,d),0)<ASKLEN?3:2,used=new Set();let best=[0,[]];

  const go=(from,L,s)=>{const v=L.length*10+s;if(v>best[0])best=[v,L];if(L.length>=want)return;for(let i=from;i<C.length;i++)if(!L.length||C[i][0]-L.at(-1)[0]>1)go(i+1,[...L,C[i]],s+C[i][2])};go(0,[],0);return best[1].map(([n,q])=>[n,q])}

function answer(q,i,h){const [,trait,title,set,cast,acts,...L]=q.o[i],x=typeof L.at(-1)==='object'?L.pop():{};return {k:'ans',i:h.i,y:h.y,home:h.home,title,trait,b:[set||h.b[0],cast,acts,...L],...x}}

const sceneAt=(s,B)=>{const V=sceneOf(s,B);if(s.ages)V.a.ages=s.ages;return V};

const END9=['cuts','stats','score'],ENDT={cuts:'진짜 인생4컷',stats:'숫자로 보는 내 인생',score:'내 인생 점수'};

const atOf9=(s,B)=>s.k==='now'?0:Math.min(B.N,s.i+(s.k==='clear'||s.k==='broke'?0:1));
function weave(B=book()){const D=deck(B),A=new Map(asksOf(D,B)),g=D.pop(),W=[];let bar=0;for(const [n,d] of D.entries()){const q=A.get(n);W.push({...d,bar,ask:q});if(q)W.push({k:'ans',i:d.i,hold:atOf9(d,B),y:d.y,bar,title:'',b:null});bar++}
  const i=D.at(-1).i;for(const k of END9)W.push({k,i,hold:atOf9(D.at(-1),B),y:B.A+i,bar:bar++,title:ENDT[k],b:null});W.push({...g,bar});return W.map((d,n)=>({...d,n}))}
const endOf=s=>END9.includes(s.k),SPAN9={cuts:4200,stats:5000,score:6400};
const spanAt=(D,s)=>SPAN9[s.k]||(s.k==='ans'?Math.max(3600,beatsOf(s).at(-1)+500):spanOf(D,s));


const WORKN={farmer:'밭에 나간 날',astro:'우주로 출근한 날',paint:'그림 그린 날',singer:'노래한 날',toon:'마감에 쫓긴 날',shop:'가게 문을 연 날',land:'건물을 돌아본 날',chair:'회장실에 나간 날',rider:'배달 나간 날'};
function statsOf(B=book()){const a=B.a,L=[],add=(k,t,n,u,w)=>{if(n>0)L.push({k,t,n,u,w})},two=isPair(a),red=B.bal.filter(v=>v<-50).length;
  const wy=(a.job==='none'?0:B.W-1)+(S.pay?1:0),rent=(B.h0.m?Math.min(B.move,B.W):0)*12+(B.h.m?(B.N-(B.stay?0:B.move))*12:0),old=(B.N-B.W)*365,pal=Math.max(0,Math.min(B.N,B.gone)-B.wed),pety=Math.max(0,Math.min(20,B.N)-5),cars=opt('car',a).c?Math.max(0,Math.ceil((B.W-B.carAt)/10)):0;
  add('work',WORKN[a.job]||'출근한 날',wy*260,'일',9);
  add('rent','월세 낸 횟수',rent,'번',8);
  if(!rent&&B.h.own)add('own','내 집에서 자는 밤',(B.N-B.move)*365,'일',5);
  if(a.pet==='dog'||a.pet==='both')add('walk','강아지와 산책한 날',pety*365,'일',8.5);
  else if(a.pet==='cats')add('bowl','채운 고양이 밥그릇',pety*365*5,'개',8.5);
  else if(a.pet==='cat')add('bowl','고양이 밥을 준 날',pety*365,'일',8.5);
  else if(a.pet==='horse')add('horse','말에게 당근을 준 날',pety*365,'일',8.5);
  else if(a.pet==='turtle')add('turtle','거북이와 산 날',Math.max(0,B.N-5)*365,'일',8.5);
  if(two)add('menu','둘이 저녁 메뉴를 정한 날',pal*365,'일',7.5);
  if(a.mate==='ai')add('sub','AI 구독료를 낸 횟수',(B.N-1)*12,'번',8);
  if(a.mate==='cyborg')add('plug','연인을 충전한 밤',(B.N-1)*365,'번',8);
  if(a.mate==='friends')add('dish','셋이 미룬 설거지',(Math.min(B.N,EVER()?90-B.A:B.N)-1)*365,'번',7.5);
  if(a.mate==='solo'&&!a.kids)add('tv','리모컨을 독차지한 밤',B.N*365,'번',7.5);
  if(a.kids)add('fee','아이 등록금을 낸 횟수',a.kids*8,'번',7.8);
  add('car','새로 산 '+(a.car==='bike'?'자전거':a.car==='yacht'?'요트':a.car==='jet'?'전용기':'차'),cars,a.car==='yacht'?'척':'대',cars>1?6:3);
  add('red','통장이 0원 아래였던 해',red,'년',red>9?7:4);
  add('rest',a.job==='none'?'노후에 쉰 날':'은퇴하고 쉰 날',old,'일',6);

  add('candle','케이크에 꽂은 초',(B.A+1+LIFE)*(LIFE-B.A)/2,'개',EVER()?9.5:5.5);
  return L.map(x=>({...x,w:x.w+seed9(x.k,B)*2.2})).sort((x,y)=>y.w-x.w).slice(0,4).sort((x,y)=>y.n-x.n)}


const TY=(B,n)=>S.me%8===n,ORD=['alba','small','gov','rider','farmer','toon','paint','singer','shop'],anyOf=(v,...L)=>L.includes(v);
const FITR=[
[a=>a.mate==='ai'&&a.home==='mind',16,'집도 연인도 전원만 켜면 됩니다.'],
[a=>a.job==='astro'&&(a.home==='mars'||a.old==='space'),16,'집도 회사도 하늘 위에 있습니다.'],
[a=>a.job==='singer'&&a.old==='choir',15,'은퇴하고도 노래를 부릅니다.'],
[a=>a.pet==='turtle'&&EVER(),15,'끝까지 옆에 있을 동물을 골랐습니다.'],
[a=>a.pet==='horse'&&anyOf(a.home,'yard','jeju','mansion'),14,'말이 뛸 자리가 있습니다.'],
[a=>a.mate==='cyborg'&&a.old==='robot',14,'온 식구가 충전기 하나를 같이 씁니다.'],
[a=>a.car==='yacht'&&anyOf(a.home,'jeju','deep'),14,'집 앞이 바다라 배를 댈 곳이 있습니다.'],
[a=>a.job==='farmer'&&a.home==='yard',14,'집에서 밭까지 걸어서 1분입니다.'],
[a=>a.kids>=3&&anyOf(a.home,'yard','city','pangyo','mansion'),13,'아이들이 뛰어도 아래층이 없습니다.'],
[a=>anyOf(a.pet,'dog','both')&&LAWN.includes(a.home),12,'강아지에게 마당이 생겼습니다.'],
[a=>a.job==='rider'&&a.car==='bike',12,'일할 때도 쉴 때도 두 바퀴입니다.'],
[a=>a.job==='paint'&&anyOf(a.home,'jeju','hanok','river','deep'),12,'창밖만 봐도 그릴 것이 있습니다.'],
[a=>a.old==='farm'&&a.home==='yard',11,'마당 풀을 뽑으며 텃밭 연습을 해 두었습니다.'],
/* 동물은 스무 해 뒤까지만 같이 산다(book.js) */[(a,B)=>B.W<20&&a.old==='camper'&&anyOf(a.pet,'dog','both'),11,'강아지가 조수석을 맡습니다.'],
[(a,B)=>B.W<20&&a.old==='park'&&a.pet==='dog',11,'벤치까지 산책하는 짝이 있습니다.'],
[a=>a.pet==='cats'&&a.mate==='solo'&&!a.kids,11,'소파를 고양이들에게 다 내줄 수 있습니다.'],
[a=>a.mate==='friends'&&a.kids===0,10,'설거지 당번이 셋이라 든든합니다.'],
[a=>a.old==='silver'&&a.mate==='solo',10,'같이 밥 먹을 사람이 생겼습니다.'],
[a=>a.old==='robot'&&a.mate==='solo',10,'안경을 찾아 줄 로봇이 있습니다.'],
[a=>a.wed==='paper'&&isPair(a)&&anyOf(a.car,'bus','bike','used'),10,'결혼식도 차도, 둘 다 아낄 데를 압니다.'],
[a=>a.wed==='top'&&(a.mate==='heir'||a.job==='chair'),10,'결혼식 하객 명단부터 어울립니다.'],
[a=>a.car==='bus'&&anyOf(a.home,'metro','seoul','gang'),10,'버스가 자주 오는 동네에 삽니다.'],
[a=>a.car==='bus'&&anyOf(a.job,'small','gov','big'),9,'월요일 버스를 끝까지 지켰습니다.'],
[a=>a.car==='driver'&&anyOf(a.job,'chair','land'),9,'뒷자리에 앉을 일이 많은 직업입니다.'],
[a=>a.kids>0&&a.kids<3&&anyOf(a.home,'metro','seoul','gang','shoph'),9,'아이 방이 따로 있습니다.'],
[a=>a.pet==='cat'&&anyOf(a.home,'river','pent','deep','hanok'),9,'고양이가 볼 창밖이 있습니다.'],
[a=>a.mate==='solo'&&!a.kids&&a.pet!=='none',8,'혼자 살아도 집에 누가 기다립니다.'],
[(a,B)=>TY(B,0)&&anyOf(a.job,'singer','tuber','paint','toon'),10,'한 방을 노리는 성격에 딱 맞는 일입니다.'],
[(a,B)=>TY(B,1)&&anyOf(a.car,'sport','yacht','bike'),10,'놀기 좋아하는 성격답게 놀러 갈 것부터 샀습니다.'],
[(a,B)=>TY(B,2)&&anyOf(a.job,'gov','big','doc'),10,'신중한 성격답게 든든한 일을 골랐습니다.'],
[(a,B)=>TY(B,3)&&anyOf(a.car,'bus','bike','used'),10,'아끼는 성격답게 기름값부터 아꼈습니다.'],
[(a,B)=>TY(B,4)&&anyOf(a.job,'small','big','gov'),10,'눈치가 빨라서 회식 자리를 잘 고릅니다.'],
[(a,B)=>TY(B,5)&&anyOf(a.pet,'turtle','cat'),10,'느긋한 성격과 걸음이 맞는 동물입니다.'],
[(a,B)=>TY(B,6)&&(a.kids>1||a.mate==='friends'),10,'친절한 성격 덕에 주위에 사람이 많았습니다.'],
[(a,B)=>TY(B,7)&&a.old==='robot',10,'깜빡한 열쇠는 로봇이 찾아 줍니다.'],
[a=>a.mate==='dual'&&a.job!=='none',6,'둘이 벌고 둘이 고릅니다.'],
[a=>a.mate==='single'&&a.job!=='none',6,'한 사람은 벌고 한 사람은 챙깁니다.'],
[a=>a.mate==='landlord',6,'집주인과 결혼해서 이사 걱정이 없었습니다.'],
[a=>a.mate==='heir',5,'재벌 2세도 이제 떡볶이 먹는 법을 압니다.'],
[a=>a.mate==='ai',5,'AI 연인의 약관까지 다 읽고 만났습니다.'],
[a=>a.mate==='cyborg',5,'연인의 충전기 자리부터 정해 두었습니다.'],
[()=>1,4,'하고 싶은 것끼리 모아 놓았습니다.']];
const FUNR=[
[a=>a.pet==='horse'&&APT.includes(a.home),16,'아파트에서 말을 키웁니다.'],
[a=>a.job==='none'&&anyOf(a.car,'jet','driver','yacht'),15,a=>a.car==='driver'?'나는 출근을 안 하는데 기사님은 출근합니다.':`출근할 데는 없는데 ${a.car==='jet'?'전용기':'요트'}가 있습니다.`],
[a=>a.job==='chair'&&anyOf(a.car,'bus','bike','used'),15,a=>`회장님이 ${a.car==='bus'?'버스 손잡이를 잡고':a.car==='bike'?'자전거를 타고':'경차를 몰고'} 출근합니다.`],
[a=>a.mate==='heir'&&a.wed==='paper',15,'재벌 2세와 구청에서 결혼했습니다.'],
[a=>a.car==='jet'&&ORD.includes(a.job),14,a=>`${j(opt('job',a).t,'이','가')} 전용기로 다닙니다.`],
[a=>a.home==='mars'&&a.car==='bus',14,'화성에서 버스를 기다립니다.'],
[a=>a.job==='alba'&&anyOf(a.home,'mansion','pent','gang','river'),14,'동네에서 집이 제일 좋은 알바생입니다.'],
[a=>a.pet==='turtle'&&a.car==='sport',14,'제일 느린 동물과 제일 빠른 차를 골랐습니다.'],
[a=>EVER()&&a.old==='park',14,'900년 동안 같은 벤치에 앉습니다.'],
[a=>a.wed==='top'&&anyOf(a.car,'bus','bike','used'),13,'재벌가 결혼식을 하고 버스 카드를 찍습니다.',a=>a.car==='bus'],
[a=>a.kids>=3&&a.car==='sport',13,'2인승 스포츠카에 온 식구가 낑겨 탔습니다.'],
[(a,B)=>anyOf(B.h0.v,'gosi','base','share','oktop')&&anyOf(a.job,'chair','land'),13,(a,B)=>`${homeN(B.h0)}에서 시작한 ${a.job==='chair'?'회장님':'건물주'}입니다.`],
[a=>anyOf(a.home,'deep')&&anyOf(a.car,'sedan','sport','used','bike'),13,'바다 밑에 주차 자리를 만들었습니다.'],
[a=>a.home==='mind'&&a.pet!=='none',12,'가상 세계에 누운 나를 동물이 구경합니다.'],
[a=>a.car==='yacht'&&!anyOf(a.home,'jeju','deep','river'),12,'바다도 없는데 배부터 샀습니다.'],
[a=>a.mate==='ai'&&a.kids>0,12,'아이가 AI에게 존댓말을 합니다.'],
[a=>a.mate==='friends'&&a.kids>0,12,'아이 하나에 잔소리가 셋입니다.',a=>a.kids===1],
[a=>a.job==='astro'&&anyOf(a.home,'yard','city','pangyo','hanok'),12,'우주에서 퇴근해 마당 풀을 뽑습니다.'],
[a=>HUGE(a)&&a.old==='camper',12,'그 큰 집을 두고 차에서 잡니다.'],
[a=>a.job==='tuber'&&a.old==='choir',11,'백만 명보다 합창단 서른 명이 더 떨립니다.'],
[a=>a.job==='doc'&&a.old==='robot',11,'평생 진찰하다가 로봇에게 진찰받습니다.'],
[a=>a.job==='rider'&&a.car==='driver',12,'배달하는 사람을 기사님이 모십니다.'],
[a=>a.pet==='horse'&&a.car==='bike',12,'말이 있는데 직접 페달을 밟습니다.'],
[a=>a.kids===5,11,'식탁에 늘 의자가 하나 모자랍니다.'],
[a=>a.pet==='cats'&&5>1+(a.mate==='friends'?2:a.mate==='solo'?0:1)+a.kids,10,'집에 사람보다 고양이가 많습니다.'],
[a=>a.old==='space'&&a.job!=='astro',10,'요양원에 면회를 오려면 로켓을 타야 합니다.'],
[a=>EVER(),9,'생일이 지겨울 만큼 삽니다.'],
[a=>anyOf(a.home,'deep','mind','mars'),9,'집 주소를 말하면 다들 다시 묻습니다.'],
[a=>a.job==='none',8,'명함 대신 낮잠이 있습니다.'],
[a=>a.mate==='cyborg',8,'부부 싸움을 하면 재부팅합니다.'],
[a=>a.pet==='horse',8,'동네에서 말 있는 집으로 통합니다.'],
[a=>a.old==='camper'&&a.job!=='none',7,'짐을 싸다가 은퇴 첫해가 갔습니다.'],
[(a,B)=>TY(B,0),5,'인생 한 방은 아직 오는 중입니다.'],[(a,B)=>TY(B,1),5,'일단 놀았더니 여기까지 왔습니다.'],[(a,B)=>TY(B,2),5,'우산을 챙긴 날만 비가 안 왔습니다.'],[(a,B)=>TY(B,3),5,'저금통은 끝까지 안 깼습니다.'],
[(a,B)=>TY(B,4),5,'눈치를 보다가 전부 해냈습니다.'],[(a,B)=>TY(B,5),5,'천천히 했는데 다 했습니다.'],[(a,B)=>TY(B,6),5,'남의 일까지 하느라 바빴습니다.'],[()=>1,5,'집 열쇠는 결국 못 찾았습니다.']];

function scoreOf(B=book(),T=[]){const a=B.a,side=(R,K)=>{const H=R.filter(r=>r[0](a,B)&&(!r[3]||r[3](a,B))).sort((x,y)=>y[1]-x[1]),[x,y]=H,n=T.filter(t=>K.includes(t)).length;return {n:Math.min(50,24+x[1]+Math.round((y?.[1]||0)/2)+n*2),why:typeof x[2]==='function'?x[2](a,B):x[2]}},fit=side(FITR,FIT9),fun=side(FUNR,FUN9),n=fit.n+fun.n;return {n,fit,fun}}


const TRAIT9={배짱:['일단 지르고 보는 사람','겁 없는 쪽만 골랐습니다.'],느긋:['내일의 나에게 맡긴 사람','급하지 않은 쪽만 골랐습니다.'],엉뚱:['설명서를 안 읽는 사람','엉뚱한 쪽만 골랐습니다.'],성실:['끝까지 남아 의자 치우는 사람','힘든 쪽만 골랐습니다.'],다정:['거절을 못 배운 사람','남에게 좋은 쪽만 골랐습니다.'],알뜰:['덤이라면 다 받는 사람','남는 쪽만 골랐습니다.']};

const KN9={배짱:'겁 없는',느긋:'느긋한',엉뚱:'엉뚱한',성실:'힘든',다정:'남에게 좋은',알뜰:'남는'},MIX9={배짱느긋:'일단 지르고 누워 있는 사람',배짱엉뚱:'말리면 더 하는 사람',배짱성실:'큰소리치고 밤새우는 사람',배짱다정:'오지랖에 겁이 없는 사람',배짱알뜰:'덤 더 달라고 말하는 사람',느긋엉뚱:'누워서 이상한 생각 하는 사람',느긋성실:'마감 전날만 부지런한 사람',느긋다정:'답장이 늦지만 아주 긴 사람',느긋알뜰:'세일할 때까지 기다리는 사람',엉뚱성실:'쓸데없는 일에 진심인 사람',엉뚱다정:'선물이 늘 이상한 사람',엉뚱알뜰:'빈 상자를 못 버리는 사람',성실다정:'남의 이삿짐까지 나르는 사람',성실알뜰:'영수증을 다 모으는 사람',다정알뜰:'남은 반찬을 싸 주는 사람'};
const PASS9=['팔짱 끼고 구경한 사람','물음에 하나도 답하지 않았습니다.'];
const BADGE9=[
['화성 반상회 회장','주민이 한 집뿐이라 만장일치였습니다.',a=>a.home==='mars',9],
['환기를 포기한 집주인','바다 밑에서는 창문을 못 엽니다.',a=>a.home==='deep',9],
['로그아웃이 무서운 사람','머릿속 집이 훨씬 넓습니다.',a=>a.home==='mind',9],
['자기 집에서 길 잃은 사람','대저택에는 층마다 약도가 있습니다.',a=>a.home==='mansion',7],
['모르는 사람 사진첩의 주인공','한옥 대문 앞에서 늘 같이 찍혔습니다.',a=>a.home==='hanok',7],
['제주 무료 민박 사장','친구들이 방값 대신 귤을 두고 갔습니다.',a=>a.home==='jeju',7],
['풀에게 매년 지는 집주인','마당 풀은 뽑은 다음 날 또 났습니다.',a=>anyOf(a.home,'yard','city','pangyo'),5],
['창문에게 밀린 집주인','손님들이 집주인보다 창밖을 오래 봤습니다.',a=>anyOf(a.home,'river','pent'),5],
['빵 냄새에 매일 지는 건물주','1층 빵집을 그냥 지나친 날이 없습니다.',a=>a.home==='shoph',7],
['윗집 발소리 감별사','뛰는지 걷는지 소리만 듣고 압니다.',a=>anyOf(a.home,'metro','seoul','gang'),4],
['부모님 집 최장기 투숙객','체크아웃을 계속 미뤘습니다.',(a,B)=>B.h0.v==='parents'&&B.move>=7,6],
['월요일을 이긴 사람','월요일에도 알람을 안 맞췄습니다.',a=>a.job==='none',6],
['로또는 안 사는 로또 명당 직원','당첨 문의만 받았습니다.',a=>a.job==='alba',6],
['가족 같은 회사의 진짜 가족','집보다 회사에 오래 있었습니다.',a=>a.job==='small',5],
['담당자를 바꿔도 또 나오는 담당자','전화를 돌리면 다시 내 자리였습니다.',a=>a.job==='gov',6],
['동네 공동 현관 비밀번호 박물관','어느 집 문이든 외우고 있습니다.',a=>a.job==='rider',6],
['첫 손님이 늘 엄마인 사장님','엄마는 끝까지 단골이었습니다.',a=>a.job==='shop',6],
['주말에도 사원증 거는 사람','벗으면 목이 허전했습니다.',a=>a.job==='big',5],
['명절이 제일 바쁜 의사','친척들이 번갈아 어깨를 내밀었습니다.',a=>a.job==='doc',6],
['한 입만 더 전문가','먹는 장면은 늘 다시 찍었습니다.',a=>a.job==='tuber',6],
['배관 소리에 잠 깨는 건물주','세입자보다 먼저 물 새는 소리를 들었습니다.',a=>a.job==='land',6],
['농담이 안 웃긴 줄 모르는 회장님','다들 너무 크게 웃었습니다.',a=>a.job==='chair',6],
['최고 고객이 우리 엄마인 화가','제일 큰 그림은 엄마 집에 있습니다.',a=>a.job==='paint',6],
['집에 가는 관객 붙잡는 가수','마지막 곡이 다섯 곡이었습니다.',a=>a.job==='singer',6],
['새한테 출근 도장 찍는 농부','새가 늘 먼저 와 있었습니다.',a=>a.job==='farmer',6],
['마감이 늘 어제였던 작가','그래도 연재는 끝났습니다.',a=>a.job==='toon',6],
['엄마가 겉옷 챙겨 준 우주비행사','우주는 정말 추웠습니다.',a=>a.job==='astro',6],
['리모컨 평생 독점권자','뺏어 갈 사람이 없었습니다.',a=>a.mate==='solo'&&!a.kids,6],
['혼자서 두 명분 잔소리하는 부모','혼자 키우면 잔소리도 두 배입니다.',a=>a.mate==='solo'&&a.kids>0,7],
['냉장고 이름표 발행인','요구르트에도 이름을 적었습니다.',a=>a.mate==='friends',7],
['약관 읽고 사귄 사람','아래로 끝까지 내려 봤습니다.',a=>a.mate==='ai',7],
['사랑 때문에 콘센트를 양보한 사람','내 휴대폰은 늘 1%였습니다.',a=>a.mate==='cyborg',7],
['월급날이 두 번인 부부','카드값 나가는 날도 두 번입니다.',a=>a.mate==='dual'&&a.job!=='none',4],
['카드값을 혼자 막은 사람','월급은 하나인데 카드는 두 장이었습니다.',a=>a.mate==='single'&&a.job!=='none',4],
['배우자 집에 떡볶이를 전파한 사람','이제 명절마다 떡볶이가 나옵니다.',a=>a.mate==='heir',6],
['집주인과 한 이불 덮는 사람','월세 올린다는 말을 안 듣고 삽니다.',a=>a.mate==='landlord',6],
['구청에서 결혼하고 국밥 먹은 부부','하객은 번호표 뽑은 분들이었습니다.',a=>isPair(a)&&a.wed==='paper',6],
['자기 결혼식에서 길 물어본 사람','식장이 너무 넓었습니다.',a=>a.wed==='top',6],
['반찬 전쟁 심판','아이 다섯의 젓가락을 말렸습니다.',a=>a.kids===5,8],
['양말 짝 못 맞춘 부모','세 아이의 양말이 다 비슷했습니다.',a=>a.kids===3,6],
['주차장에서 말 찾는 사람','아파트에 말이 한 마리뿐인데도 헤맸습니다.',a=>a.pet==='horse'&&APT.includes(a.home),9],
['당근값을 외우는 사람','말이 장바구니를 먼저 봅니다.',a=>a.pet==='horse',7],
['소파를 빼앗긴 집사','고양이 다섯이 소파를 나눠 가졌습니다.',a=>a.pet==='cats',7],
['고양이 집에 얹혀사는 사람','캣타워는 새것, 내 의자는 헌것입니다.',a=>a.pet==='cat',5],
['산책 때문에 이웃이 다 아는 사람','이웃들은 강아지 이름만 압니다.',a=>a.pet==='dog',5],
['고양이와 강아지의 통역사','둘 다 자기가 먼저 안 그랬다고 합니다.',a=>a.pet==='both',6],
['거북이에게 추월당한 사람','누워 있는 사이에 거북이가 지나갔습니다.',a=>a.pet==='turtle',6],
['졸다가 종점까지 간 사람','버스 기사님이 깨워 주셨습니다.',a=>a.car==='bus',4],
['기름 대신 밥을 넣는 운전자','자전거는 밥심으로 갑니다.',a=>a.car==='bike',6],
['언덕에서 에어컨 끄는 차주','경차와 서로 양보하며 올라갔습니다.',a=>a.car==='used',5],
['내 차 못 찾는 국산차 주인','주차장에 똑같은 차가 여섯 대 있었습니다.',a=>a.car==='sedan',5],
['막히는 길에서 제일 멋진 사람','시속 20킬로미터로 달렸습니다.',a=>a.car==='sport',6],
['뒷자리에서만 똑똑한 사람','길은 기사님만 압니다.',a=>a.car==='driver',6],
['멀미하는 선주','배는 샀는데 배를 못 탑니다.',a=>a.car==='yacht',7],
['지각해도 비행기가 기다리는 사람','늦는 사람이 비행기 주인이라 그렇습니다.',a=>a.car==='jet',7],
['900년 된 증명사진 주인','본인이 맞냐는 말을 제일 많이 들었습니다.',()=>EVER(),8],
['은행이 이름을 외운 사람','빚이 길어서 정이 들었습니다.',(a,B)=>B.bal.filter(v=>v<-50).length>=25,3],
['대출 문자를 구경만 한 사람','통장이 한 번도 0원 아래로 안 갔습니다.',(a,B)=>B.low>-50,4],
['상추로 인사하는 어르신','문고리마다 봉지를 걸어 두었습니다.',a=>a.old==='farm',4],
['공원 벤치에 지정석 있는 어르신','다른 사람이 앉으면 헛기침을 합니다.',a=>a.old==='park',5],
['입만 벙긋해도 박수받은 단원','옆 사람이 노래를 잘했습니다.',a=>a.old==='choir',6],
['주소 칸에 휴게소를 쓰는 사람','우편물이 늘 한발 늦었습니다.',a=>a.old==='camper',6],
['로봇에게 칭찬 스티커 받는 어르신','약을 제때 먹으면 하나씩 줍니다.',a=>a.old==='robot',5],
['실버타운 요구르트 타짜','고스톱으로 냉장고를 채웠습니다.',a=>a.old==='silver',6],
['바다에서 요일을 잃어버린 사람','배에서는 날마다 일요일입니다.',a=>a.old==='cruise',6],
['재채기 한 번에 의사 부르는 사람','의사가 옆방에서 뛰어왔습니다.',a=>a.old==='villa',6],
['지구에 두고 온 게 많은 어르신','안경도 지구에 두고 왔습니다.',a=>a.old==='space',7]];
function badgesOf(B=book(),T=[]){const n={};for(const t of T)n[t]=(n[t]||0)+1;const top=Object.entries(n).sort((x,y)=>y[1]-x[1])[0],K=Object.keys(MIX9).find(k=>k===T[0]+T[1]||k===T[1]+T[0]),one=!top?PASS9:top[1]>1||T.length<2?TRAIT9[top[0]]:[MIX9[K],`${KN9[K.slice(0,2)]} 쪽과 ${KN9[K.slice(2)]} 쪽을 골랐습니다.`];
  const L=BADGE9.filter(b=>b[2](B.a,B)).map(b=>[...b,b[3]+seed9(b[0],B)*7]).sort((x,y)=>y[4]-x[4]).slice(0,2);return [...L,one].map(([t,s])=>({t,s}))}

;


const End9=(()=>{const W=1080,H=1920,CW=458,CH=548,INK='#23211f',PAPER='#fffefa';
const skin=B=>DAWN[dawnOf(B.a)],esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),span9=B=>`${num(B.A)}세부터 ${lifeT()}세까지`;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};


function cut(src,P){const c=canvas(CW,CH),w=src.width,h=src.height,a=CW/CH;let x0=0,x1=w,y0=h*.2,y1=h*.7;let V=P.filter(p=>p.f[2]>.02&&p.f[0]<.98&&p.b[3]<1.05);/* 위층에 선 사람은 빼고 맨 앞에 선 무리만 담는다 */const lo9=Math.max(...V.map(p=>p.b[3])),tall=Math.max(...V.map(p=>p.b[3]-p.f[1]));V=V.filter(p=>p.b[3]>lo9-tall*.6);if(V.length){x0=Math.max(0,Math.min(...V.map(p=>Math.min(p.b[0],p.f[0])))*w);x1=Math.min(w,Math.max(...V.map(p=>Math.max(p.b[2],p.f[2])))*w);y0=Math.max(0,Math.min(...V.map(p=>p.f[1]))*h);y1=Math.min(h,Math.max(...V.map(p=>p.b[3]))*h)}

  const cw=Math.min(w,h*a,Math.max((x1-x0)*1.16,(y1-y0)*1.3*a,w*.58)),ch=cw/a,cx=Math.max(0,Math.min(w-cw,(x0+x1)/2-cw/2)),cy=Math.max(0,Math.min(h-ch,(y0+y1)/2-ch*.54));c.getContext('2d').drawImage(src,cx,cy,cw,ch,0,0,CW,CH);return c}

const CUTW={wed:9,mate:9,ans:8.5,kid:8,home:7.5,pet:7,car:6,old:6.5,job:6,college:4,ever:8,alone:5,live:4,up:4,now:3,stay:3,clear:3,broke:2,pen:1};
const CUTN={now:'지금',job:'일',wed:'결혼',mate:'같이 살기',kid:'아이',home:'집',live:'집',stay:'그 집',up:'승진',car:'탈것',pet:'동물',clear:'빚 끝',broke:'바닥',college:'대학',old:'노후',pen:'연금',alone:'동창회',ever:'오늘',ans:'그날의 선택'};
const rank=(q,L)=>(CUTW[q.s.k]||2)-(L.find(z=>z.s.k===q.s.k)!==q?5:0);// 같은 갈래는 하나만
function four(cuts){const L=Object.entries(cuts).map(([n,q])=>({n:+n,...q}));return [...L].sort((x,y)=>rank(y,L)-rank(x,L)).slice(0,4).sort((x,y)=>x.n-y.n)}
const tag9=q=>`${num(q.s.y)}세 ${q.s.k==='up'?upName(S.a):CUTN[q.s.k]||''}`.trim();

const meOf=x=>`cut/${CAST[face9(x.me,Math.min(x.B.A+20,60))][0]}.webp`;
const bar9=(t,q)=>`<div class="sb"><p><b>${t}</b><i><u style="--q:${q.n/50}"></u></i><em>${q.n}</em></p><small>${q.why}</small></div>`;
function page(k,x){const h=`<h2>${ENDT[k]}</h2>`;
  if(k==='cuts')return `<div class="p9 cuts" style="--c:${skin(x.B)[1]};--t:${skin(x.B)[2]}">${h}<div class="four"></div><p class="ad">${span9(x.B)}</p></div>`;
  if(k==='stats')return `<div class="p9 st9">${h}<ul>${statsOf(x.B).map((l,i)=>`<li style="--i:${i}"><span>${l.t}</span><b data-n="${l.n}">${num(l.n)}</b><em>${l.u}</em></li>`).join('')}</ul></div>`;
  const z=scoreOf(x.B,x.T);return `<div class="p9 sc9">${h}<div class="top"><img src="${meOf(x)}" alt=""><p><b data-n="${z.n}">${z.n}</b><em>점</em></p></div>${bar9('어울림',z.fit)}${bar9('재미',z.fun)}<ul class="bg9">${badgesOf(x.B,x.T).map((g,i)=>`<li style="--i:${i}"><b>${esc(g.t)}</b></li>`).join('')}</ul></div>`}

function fill(e,k,x,calm){if(k==='cuts'){const box=e.querySelector('.four'),L=four(x.cuts);box.classList.toggle('few',L.length<3);L.forEach((q,i)=>{const f=document.createElement('figure');f.style.setProperty('--i',i);const c=canvas(CW,CH);c.getContext('2d').drawImage(q.c,0,0);const t=document.createElement('figcaption');t.textContent=tag9(q);f.append(c,t);box.append(f)})}
  if(calm)return;const N=[...e.querySelectorAll('[data-n]')];if(!N.length)return;const t0=performance.now(),go=ms=>{let on=0;N.forEach((b,i)=>{if(!b.isConnected)return;const q=Math.max(0,Math.min(1,(ms-t0-200-(k==='stats'?i*260:0))/800)),v=+b.dataset.n;b.textContent=num(Math.round(v*(1-(1-q)**3)));if(q<1)on=1});if(on)requestAnimationFrame(go)};N.forEach(b=>b.textContent='0');requestAnimationFrame(go)}

const font=(w,z)=>`${w} ${z}px ${FACE9}`;
const pen=x=>{const fit=(t,w,z,max)=>{do x.font=font(w,z);while(x.measureText(t).width>max&&(z-=2)>22);return z};return {fit,
  put(t,X,Y,w,z,max=W-144,al='left'){x.textAlign=al;z=fit(t,w,z,max);x.fillText(t,X,Y);return z}}};
const round=(x,X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
const addr=()=>SITE.replace(/^https?:\/\/|\/$/g,'');
const foot=(x,Y,c=INK)=>{x.fillStyle=c;const p=pen(x);x.globalAlpha=.8;p.put('내인생 시뮬레이터',72,Y,600,36,480);p.put(addr(),W-72,Y,600,36,440,'right');x.globalAlpha=1};
const pic=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function shot(k,v){const c=canvas(W,H),x=c.getContext('2d'),p=pen(x),B=v.B,[c0,c1,ink]=skin(B);x.textBaseline='alphabetic';
  await Promise.race([Promise.all([600,700,800].map(w=>document.fonts.load(`${w} 60px "Pretendard Variable"`,'내인생 시뮬레이터0123456789,점세부터까지'+(v.s?.title||'')))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
  if(k==='scene')scene(x,p,v);
  else if(k==='cuts'){x.fillStyle=c1;x.fillRect(0,0,W,H);x.fillStyle=ink;p.put('진짜 인생4컷',72,330,800,68);x.globalAlpha=.85;p.put(span9(B),W-72,328,600,36,460,'right');x.globalAlpha=1;
    four(v.cuts).forEach((q,i,L)=>{const X=L.length%2&&i===L.length-1?(W-CW)/2:72+(i%2)*(CW+20),Y=368+(i/2|0)*(CH+20);x.fillStyle=PAPER;x.fillRect(X-6,Y-6,CW+12,CH+12);x.drawImage(q.c,X,Y);const t=tag9(q);x.font=font(700,30);const w=x.measureText(t).width+32;x.fillStyle=PAPER;round(x,X+14,Y+CH-62,w,48,12);x.fill();x.fillStyle=INK;x.textAlign='left';x.fillText(t,X+30,Y+CH-27)});foot(x,1556,ink)}
  else if(k==='stats'){sky(x,c0);x.fillStyle=INK;p.put('숫자로 보는 내 인생',72,350,800,72);x.globalAlpha=.75;p.put(span9(B),72,408,600,38);x.globalAlpha=1;statsOf(B).forEach((l,i)=>{const Y=470+i*262;x.fillStyle='#23211f30';x.fillRect(72,Y,W-144,2);x.fillStyle=INK;p.put(l.t,72,Y+68,700,46);const z=p.put(num(l.n),66,Y+198,800,136,700),w=x.measureText(num(l.n)).width;p.put(l.u,66+w+14,Y+198,700,56,200)});foot(x,1560)}
  else if(k==='score'){sky(x,c0);const z=scoreOf(B,v.T),im=await pic(meOf(v));if(im){const h=470,w=h*im.width/im.height;x.save();x.beginPath();x.rect(0,0,W,712);x.clip();x.drawImage(im,W-90-Math.min(w,340),268,w,h);x.restore()}
    x.fillStyle=INK;p.put('내 인생 점수',72,340,800,60,560);const zz=p.put(String(z.n),60,610,800,300,520),w=x.measureText(String(z.n)).width;p.put('점',60+w+16,610,800,90);x.fillStyle='#23211f30';x.fillRect(72,712,W-144,3);
    [['어울림',z.fit],['재미',z.fun]].forEach(([t,q],i)=>{const Y=800+i*140;x.fillStyle=INK;p.put(t,72,Y+20,700,38);x.fillStyle='#23211f22';round(x,232,Y-6,680,24,12);x.fill();x.fillStyle=c1;round(x,232,Y-6,680*q.n/50,24,12);x.fill();x.fillStyle=INK;p.put(String(q.n),W-72,Y+20,800,42,120,'right');x.globalAlpha=.8;p.put(q.why,72,Y+74,600,34);x.globalAlpha=1});
    badgesOf(B,v.T).forEach((g,i)=>{const Y=1096+i*136;x.fillStyle=PAPER;round(x,72,Y,W-144,116,22);x.fill();x.fillStyle='#b5382a';p.put(g.t,108,Y+76,800,50,W-216)});foot(x,1560)}
  else graph(x,p,v);
  return c}
const sky=(x,c0)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,PAPER);g.addColorStop(1,c0);x.fillStyle=g;x.fillRect(0,0,W,H)};

function scene(x,p,v){const s=W/v.W,win=H/s,foot9=Math.max(...v.people.map(q=>q.b[3]*v.H),v.H*.5),top=Math.min(v.H*.3,...v.marks.map(b=>b.y-12-(b.tag?14:0)),...v.people.map(q=>q.f[1]*v.H-16));
  let y0=foot9-1410/s;y0=Math.min(y0,top-250/s+30);y0=Math.max(Math.min(0,v.H-win),Math.min(Math.max(0,v.H-win),y0));
  const k=v.src.width/v.W;x.fillStyle='#e9ebed';x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';x.drawImage(v.src,0,Math.max(0,y0)*k,v.src.width,Math.min(win,v.H-Math.max(0,y0))*k,0,Math.max(0,-y0)*s,W,Math.min(win,v.H-Math.max(0,y0))*s);
  x.save();x.scale(s,s);x.translate(0,-y0);for(const b of v.marks){x.save();x.translate(b.x,b.y);x.scale(b.z,b.z);const d=new Path2D(b.d),t=new Path2D(b.tail);x.save();x.translate(0,3);x.globalAlpha=.17;x.fillStyle=INK;x.fill(t);x.fill(d);x.restore();x.fillStyle=b.fill;x.fill(t);x.fill(d);
      x.fillStyle=b.ink;x.font=font(b.weight,b.size);x.textAlign='center';x.textBaseline='middle';const y=b.h/2-(b.rows.length-1)*b.lh/2;b.rows.forEach((r,i)=>x.fillText(r,b.w/2,y+i*b.lh+.5));if(b.tag){x.font=font(600,13);const w=x.measureText(b.tag).width+18;x.fillStyle=INK;round(x,12,-13,w,21,9);x.fill();x.fillStyle=PAPER;x.textAlign='left';x.fillText(b.tag,21,-2)}x.restore()}x.restore();
  x.textBaseline='alphabetic';x.fillStyle=PAPER;round(x,48,1420,W-96,160,28);x.fill();x.fillStyle=INK;p.put(v.s.title,84,1490,800,50,W-168);x.globalAlpha=.75;p.put('내인생 시뮬레이터',84,1548,600,32,460);p.put(addr(),W-84,1548,600,32,440,'right');x.globalAlpha=1}

function graph(x,p,v){x.fillStyle=PAPER;x.fillRect(0,0,W,H);x.fillStyle=INK;p.put('내 인생그래프',72,340,800,68);x.globalAlpha=.75;p.put(v.s.title,72,400,600,36);x.globalAlpha=1;const bad=/^−/.test(v.bal);x.fillStyle=bad?'#c8392b':'#2f7a4a';p.put(v.bal,66,516,800,96);
  const S=v.svg,w=S.clientWidth,h=S.clientHeight||S.getBoundingClientRect().height,s=Math.min((W-144)/w,940/h),clip=id=>{const r=S.querySelector(`#${id} rect`);return ['x','y','width','height'].map(a=>+r.getAttribute(a)||0)};x.save();x.translate((W-w*s)/2,556);x.scale(s,s);
  for(const e of S.querySelectorAll('path,line,circle,text')){const n=e.tagName,cs=getComputedStyle(e),a=q=>+e.getAttribute(q)||0;x.save();const cp=/#(\w+)\)/.exec(e.getAttribute('clip-path')||'');if(cp){const r=new Path2D();r.rect(...clip(cp[1]));x.clip(r)}const F=cs.fill!=='none'&&cs.fill,L=cs.stroke!=='none'&&cs.stroke;x.lineWidth=parseFloat(cs.strokeWidth)||1;x.lineJoin=x.lineCap='round';
    if(n==='text'){x.font=font(cs.fontWeight,parseFloat(cs.fontSize)*1.22);/* 저장 그림에서는 글자가 작아 보여 조금 키운다 */x.textAlign={middle:'center',end:'right'}[cs.textAnchor]||'left';if(L){x.strokeStyle=L;x.strokeText(e.textContent,a('x'),a('y'))}x.fillStyle=F||INK;x.fillText(e.textContent,a('x'),a('y'))}
    else{const q=n==='path'?new Path2D(e.getAttribute('d')||''):new Path2D();if(n==='line'){q.moveTo(a('x1'),a('y1'));q.lineTo(a('x2'),a('y2'))}if(n==='circle')q.arc(a('cx'),a('cy'),a('r'),0,7);if(F&&n!=='line'){x.fillStyle=F;x.fill(q)}if(L){x.strokeStyle=L;x.stroke(q)}}x.restore()}
  x.restore();foot(x,1560)}
return {cut,four,page,fill,shot}})();

;




const CROWD='';
const Crowd=(()=>{
const $=i=>document.getElementById(i),KEY='dreamcrowd1',IG='https://www.instagram.com/olo_g_games',CTEE='https://ctee.kr/place/ologgames/donation',MIN=100,DAY=864e5;
const base=(()=>{const q=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).get('crowd');if(/[?&]reel=/.test(location.search))return '';if(q)return q.replace(/\/$/,'');return !navigator.webdriver&&SITE.startsWith(location.origin+'/')?CROWD:''})();

let M={};try{M=JSON.parse(localStorage.getItem(KEY))||{}}catch{}const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch{}};

async function call(path,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);let got=0;try{const r=await fetch(base+path,{method:body?'POST':'GET',body:body&&JSON.stringify(body),credentials:'omit',signal:c.signal});got=1;return {s:r.status,b:r.ok?await r.json():null}}catch{return {s:got||c.signal.aborted?0:-1,b:null}}finally{clearTimeout(t)}}

let V=null,wait=0,miss=0,going=0,seen={};
const comboOf=v=>LOOK9.map(k=>v.a[k]).join('|'),good=r=>r&&Number.isFinite(r.n)&&r.n>=MIN&&r.q&&typeof r.q==='object';
const nameOf=(k,v)=>{const o=qOf(k).o.find(o=>String(o.v)===String(v));return !o?'':k==='kids'?KIDN[o.v]||'아이 없음':k==='pet'&&o.v==='none'?'동물 없음':o.t};
const pct=(n,all)=>{const p=n/all*100;return p<1?'1% 미만':Math.min(100,Math.round(p))+'%'};
function stats(v,r){if(!good(r))return '';const li=(t,b,d='')=>`<div class="li"><span>${t}</span><b>${b}</b>${d?`<small>${d}</small>`:''}</div>`,cnt=(k,x)=>+r.q[k]?.[x]||0,top=k=>Object.keys(r.q[k]||{}).filter(x=>nameOf(k,x)).sort((x,y)=>cnt(k,y)-cnt(k,x))[0];
  const mine=['home','job','mate',...(isPair(v.a)?['wed']:[]),'kids','pet','car','old'],best=(t,k)=>{const x=top(k);return x===undefined?'':li(t,nameOf(k,x),`${pct(cnt(k,x),r.n)}가 골랐습니다.`)},same=Number.isFinite(r.same)?Math.max(0,r.same):-1;
  return `<div class="receipt they9"><h3>남들은 뭘 골랐나</h3><p class="road">${num(r.n)}명 가운데 나와 같은 사람</p>${mine.map(k=>li((k==='wed'?'결혼식: ':'')+nameOf(k,v.a[k]),pct(cnt(k,v.a[k]),r.n))).join('')}${best('제일 많이 고른 집','home')}${best('제일 많이 고른 일','job')}${same<0?'':li('나와 똑같이 고른 사람',same>=999?'999명 이상':same?num(same)+'명':'아직 없습니다')}</div>`}
const PRIV='<p class="priv9">고른 것만 모읍니다. 이름, 나이, 월급은 보내지 않습니다.</p>';
const draw=()=>{const e=$('crowd9');if(!e||!V||!base)return;let h='';try{h=stats(V,seen[comboOf(V)])}catch(x){console.error(x)}e.innerHTML=h+PRIV};

function life(v,any){V=v;draw();if(!base||miss>2)return;const k=comboOf(v);clearTimeout(wait);if(M.k===k&&M.r&&Date.now()-M.at<(good(M.r)?DAY:6e5))seen[k]=M.r;if(seen[k])return draw();
  wait=setTimeout(async()=>{const first=!any&&!M.f&&!going;if(first)going=1;const r=await call('/life',any?null:{a:Object.fromEntries(LOOK9.map(k=>[k,v.a[k]])),me:v.me,first:first?1:0});
    if(first)going=0;// 끊긴 것은 들어갔는지 알 수 없으니 보낸 것으로 친다. 두 번 세는 것보다 낫다
    if(first&&(r.b||!r.s)){M.f=k;keep()}if(!r.b){miss++;return}if(!first&&M.f===k&&r.b.same)r.b.same--;/* 전에 보낸 나 */seen[k]=r.b;if(!any){Object.assign(M,{k,r:r.b,at:Date.now()});keep()}draw()},1200)}

const CUP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10.5h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12.5 3v3"/></svg>',INSTA='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ig9g" gradientUnits="userSpaceOnUse" x1="3" y1="21" x2="21" y2="3"><stop stop-color="#feb13d"/><stop offset=".45" stop-color="#e1306c"/><stop offset="1" stop-color="#6a3bd1"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.3"/><circle class="dot" cx="17.2" cy="6.8" r="1.25"/></svg>';

const G9=[['goraddy','고!래디','https://olo-g.com/goraddy/'],['ponpon2','퐁퐁두두2','https://olo-g.com/ponpondoodoo/'],['ponpon1','퐁퐁두두','https://olo-g.com/games.html'],['aim','Aim!','https://olo-g.com/games.html']];
const us=()=>`<section class="w12 us9" id="us9"><div><a class="lg9" href="https://olo-g.com/" target="_blank" rel="noopener"><img src="us/logo.webp" width="124" height="60" alt="오로지게임즈"></a><h3>세상이 조금 더 행복해질 수 있도록</h3><p>다양하고 재밌는 콘텐츠를 만들고 있습니다.</p><ul>${G9.map(([f,t,u])=>`<li><a href="${u}" target="_blank" rel="noopener"><img src="us/${f}.webp" alt="" loading="lazy">${t}</a></li>`).join('')}</ul><nav><a class="cup9" href="${CTEE}" target="_blank" rel="noopener">${CUP}커피 사 주기</a><a class="ig9" href="${IG}" target="_blank" rel="noopener">${INSTA}인스타 팔로우</a></nav></div></section>`;
const show=life;
return {show,us,stats,on:!!base}})();

;
{
const $=i=>document.getElementById(i),KEY='dreamprice1',REELON=/[?&]reel=1/.test(location.search);if(REELON)document.documentElement.classList.add('reel1');
let has3d=false,no3=false,dl=null,FR=null,saved=null,pulled=0;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,nap=ms=>new Promise(r=>setTimeout(r,ms));

const menu=()=>S.step<0,fin=()=>S.step>=steps().length&&S.view!=='recap',inRecap=()=>S.view==='recap'&&!!RP,asking=()=>S.step>=0&&S.step<steps().length;
const LIFEAIR=['#f0f3e8','#9cc6cf'],SKYS={home:['#f3efe2','#c3cfc0'],job:['#fbf1d6','#ecd089'],mate:['#fbe9df','#eab9a3'],wed:['#fbe6e0','#e8aa9c'],kids:['#f6f0d2','#dccf8d'],pet:['#eef2dd','#bfcf9e'],car:['#e6f0f1','#a9c9d2'],old:['#f3e9e2','#cfb6a6']};

const FARSKY={deep:['#4f9aae','#cfe6e6','#8fbcc6','#dbe9e8'],mind:['#f3cfe0','#cdc9ee','#ecd6e4','#d9d8ee'],mars:['#d98d62','#f2d9bd','#e2b08e','#f0dfcd']};
const nite=v=>document.body.classList.toggle('nite',!!v);

function stand(o,a,axo){if(!has3d)return flat9(o,a);const c=axo?SKYS.home:SETS[o.set]?.c||(o.set==='home'?['#f3efe6','#b5cdd0']:LIFEAIR);Scene3D.tint(1);Scene3D.air(...(axo||o.set==='home')&&FARSKY[a.home]?.slice(0,2)||c);Scene3D.fade(a,()=>axo?Scene3D.look(a.home==='river'?{m:1,yaw:.06,pi:.26,on:['me','mate','kids','pet'],gap:.55,min:8.8,k:1}:a.huddle&&a.home!=='mind'?{m:1,yaw:-.2,pi:.2,on:['me','mate','kids','pet','co','pal','man'],gap:.55,min:FARSKY[a.home]?6.8:4.6,k:1}:{m:1,yaw:-.42,pi:.24,...(a.home==='mind'?{on:['me','mate','kids','o9'],gap:.9}:{on:['home','me','mate','kids','co','pal','man'],gap:.25}),min:5,k:.92},true):Show.shot(o,'mid',true),true)}

function leaf(d){const c=has3d&&document.querySelector('#stage canvas'),box=$('stagebox');if(!c||calm()||!d)return()=>{};document.querySelectorAll('.leaf').forEach(e=>e.remove());const o=document.createElement('canvas');o.className='leaf';o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);box.append(o);
  return()=>{const E={duration:520,easing:'cubic-bezier(.45,.05,.2,1)',fill:'both'};const off=()=>{o.remove();o.width=o.height=0}/* 아이폰은 떼어 낸 캔버스를 한참 들고 있다. 바로 비운다 */;o.animate([{transform:'none'},{transform:`translateX(${-108*d}%) rotate(${-2.5*d}deg)`}],E).onfinish=off;setTimeout(off,700);$('stage').animate([{transform:`translateX(${34*d}%)`},{transform:'none'}],{...E,fill:'none'});$('rt')?.parentNode.animate([{transform:`translateX(${70*d}px)`,opacity:0},{transform:'none',opacity:1}],{...E,fill:'none'})}}
const setOf=o=>typeof SETS==='undefined'?null:SETS[o?.set];// 3D 묶음은 화면보다 나중에 온다
function flat9(o,a){const box=$('stage'),c=setOf(o)?.c||LIFEAIR,H=box.clientHeight,v={o:o||{cast:['me']},a:a||{...S.a,me:S.me,y:S.age}},low=document.querySelector('#panel .low')?.offsetHeight||0;if(!H)return;needPics(v).then(()=>{if(has3d)return;const W2=box.clientWidth*2,foot=H-low-14,P=flatPhoto(v,W2,H*2,c[0],c[1],foot/H,Math.max(.2,Math.min(.46,(foot-190)/H))),f=q=>[q[0]/W2,q[1]/H/2,q[2]/W2,q[3]/H/2];window.__flat={head:n=>{const q=P.head(n);return q&&[q[0]/W2,q[1]/H/2,q[2]/H/2]},people:()=>P.who.map((n,i)=>({n,f:f(P.faces[i]),b:f(P.bodies[i])})),plates:()=>[]};P.c.className='flat';box.querySelector('.flat')?.remove();const g=box.querySelector('canvas');if(g)g.style.display='none';box.append(P.c);Show.place()})}

let gone9=0,cut9=0;const onGL=ok=>{clearInterval(gone9);if(ok&&cut9){cut9=0;late9=1;return}/* 돌려주면 다음 장부터 다시 3D */if(ok||!has3d)return;let k=0;gone9=setInterval(()=>{if(document.hidden||++k<6)return;clearInterval(gone9);has3d=window.__has3d=false;no3=true;cut9=1;inRecap()&&!RP.end?turn(RP.n):fin()||scene()},500)};

let reel=season()?-1:Math.random()*TRAILER.length|0,trailT=0;
function trailer(){clearTimeout(trailT);if(!menu()||!(has3d||no3)||REELON||FR)return;const o=Show.parse(TRAILER[reel=(reel+1)%TRAILER.length]),id=reel,a={...freshA(),home:'rent',mate:'dual',me:S.me,y:34,axo:0,ages:o.cast.includes('kid')?[1]:[],on:{},show:{set:o.set,cast:o.cast,props:o.props},night:setOf(o)?.n};
  (has3d?Scene3D.prep(a):Promise.resolve()).then(()=>{if(!menu()||id!==reel||FR)return;Show.set(o);pads();nite(setOf(o)?.n);stand(o,a);requestAnimationFrame(()=>requestAnimationFrame(bare));setTimeout(more9,900);o.acts.forEach(([n,k])=>has3d&&!calm()&&Scene3D.play(n,k,250));o.fx.forEach(k=>Show.later(()=>Show.fx(k),500));Show.talk(o.bubs,{lead:700,done:()=>calm()||(trailT=setTimeout(trailer,900))})})}

const cur=()=>S.cast===3?{...S.a,home:S.now}:S.a,curK=()=>S.cast===3?'home':steps()[S.step]?.k,picked=()=>S.cast===3?!!S.done.now:!!S.done[curK()];
const boxCar=(q,w)=>{const x=PICKS.X(q);return [x+w[0],0,3.2,x+w[1],w[2],5.2]};
const PULL={home:['home'],job:['job','me'],mate:['mate','me'],wed:['wed','me','mate'],kids:['kids','me','mate'],pet:['pet','me'],car:['car'],live:['me','mate','kids'],old:['old']},ALL=['home','me','mate','kids','pet','car','job'];

function pads(){const H=$('stagebox').clientHeight,low=document.querySelector('#panel .low'),t=document.querySelector('.t');if(!H)return;if(inRecap()){const a=($('rc')?.offsetTop||0)+(REELON?0:58),b=low?.offsetHeight||0,q=REELON?H*.177:0;if(has3d){Scene3D.mist(0);Scene3D.pad(Math.min(.42,(a+66)/H),(b+q+26)/H)}Show.lanes(a+8,H-b-q-8);return H}
  if(menu()){if(has3d){Scene3D.mist(0);Scene3D.pad(.31,.3)}Show.lanes(120,H*.68);return H}
  const a=Math.max(56,(t?.offsetHeight||0)+70),b=(low?.offsetHeight||0)+12;if(has3d){Scene3D.mist((a+(pulled?-4:-8))/H);Scene3D.pad((a+(pulled?58:26))/H,(b+(pulled?6:14))/H)}Show.lanes(a,H-b);return H}

function frame(k,play){pulled=1;if(!pads()||!has3d)return;const v=cur()[k],P=PICKS[k]?.[v];const see=(c,cut)=>Scene3D.look({m:1,box:c[0],yaw:c[1],pi:c[2],gap:.12,creep:1.12,slow:!cut,w:c[4],hide:P.hide},cut);
  if(P?.cam){if(play)P.cam.forEach((c,i)=>i?Show.later(()=>see(c),c[3]):see(c,true));else see(P.cam.at(-1),true)}
  else if(P?.w)see([boxCar(Scene3D.box('home')?Scene3D.half(cur().home):2.8,P.w),.3,cur().home==='river'?.3:.13],true);
  else{const z=PULL[k].filter(n=>Scene3D.has(n)),x=Object.keys(P?.now||{});Scene3D.look({m:1,yaw:k==='job'?.32:-.38,pi:cur().home==='river'?.36:.22/* 높은 층은 더 내려다본다 */,on:z.length||x.length?[...new Set([...z,...x,'me'])]:['me'],gap:.3,min:2.7,creep:1.12},true)}
  if(!play){/* 앞벽은 이미 열려 있다 */for(const [n,a] of P?.go||[])if(/^(open|sash|fold|out)/.test(a))Scene3D.play(n,a,-1e5);return}const met={};for(const [n,a,w] of P?.go||[['me','hop',250],...PULL[k].filter(n=>n!=='me').map(n=>[n,'pop',120])]){if(met[n])Show.later(()=>Scene3D.play(n,a),w);else Scene3D.play(n,a,w);met[n]=1}
  if(P?.fx)Show.later(()=>Show.fx(P.fx[0]),P.fx[1]);if(P?.say)Scene3D.alias(P.say)}
const whole=()=>Scene3D.look({m:1,yaw:-.5,pi:.42,on:ALL,gap:.2,min:5,k:.88},false);
function aimAt(){if(HUNG)return fitCard();if(menu()||inRecap()){pads();return}if(!asking()||!pads()||!has3d)return;if(GA)return Scene3D.look(GAVIEW(),false);
  if(S.cast===1||S.cast===2){const H=$('stagebox').clientHeight,T=document.querySelector('.t'),low=document.querySelector('#panel .low'),a=T.offsetTop+T.offsetHeight+62;Show.lanes(a-58,H-low.offsetHeight-8);Scene3D.pad(a/H,(low.offsetHeight+16)/H);return Scene3D.look({m:1,yaw:-.12,pi:.1,on:['me'],gap:.04,min:1.2},false)}
  if(!pulled)picked()?frame(curK()):whole()}

function scene(){if(!has3d&&!no3)return;const V=fin()?mine():menu()?FR:null;if(V)return hang(V);unhang();if(menu())return trailer();if(inRecap()||!asking())return;if(GA){if(GA.end)has3d?setLife(lifeA()):(GA.end=0,gathered());return}nite(0);const k=curK(),at=(!S.cast||S.cast===3)&&picked()?k:'',on=S.cast===3?{home:picked()}:S.cast?{}:{...S.done,now:0,wed:S.done.wed&&k==='wed'},a={y:S.age,at,...cur(),axo:true,me:S.me,on};
  if(!has3d)return flat9({cast:['me',...(on.mate?folk9({a:S.a}).slice(1):[])]},{...a,ages:on.kids?[9,7,5,3,1].slice(0,S.a.kids):[]});Scene3D.air(...(S.cast&&S.cast<3?LIFEAIR:SKYS[k]||LIFEAIR),...((k==='home'?picked():S.done.home)&&FARSKY[a.home]?.slice(2)||['#f1efe8','#d5d9d3']));Scene3D.tint(0);Scene3D.update(a,'');Scene3D.dye(at,S.cast===3?{home:1}:S.done,PICKS[at]?.[cur()[at]]?.white);aimAt();Show.place()}

let HUNG=null,made9=null,mine9=null;
const mine=()=>{const B=book(),key=()=>B.key+S.me+S.u;if(!S.u||mine9?.key!==key())mine9=(v=>Object.assign(v,{key:key()}))(myCard(B));return mine9};
const makeCard=v=>{if(made9?.v===v)return made9.p;const p=drawCard(v);p.catch(()=>{made9=null});made9={v,p};return p};

let bare9=0;const bare=()=>{clearTimeout(bare9);$('stage').style.opacity=''};
function unhang(){if(!HUNG)return;$('stage').style.opacity=0;clearTimeout(bare9);bare9=setTimeout(bare,800);HUNG=null;$('card').hidden=true;$('card').replaceChildren();document.body.classList.remove('carded')}

function fitCard(){const e=$('card'),b=$('stagebox'),W=b.clientWidth,H=b.clientHeight,low=REELON?0:document.querySelector('#panel .low')?.offsetHeight||130;if(!HUNG||!W)return;const top=menu()?10:REELON?0:44,k=REELON?Math.min(W/1080,H/1920):Math.min(W/1080,(H-low-top-4)/1350),y=REELON?(H-1920*k)/2:top+Math.max(0,H-low-top-1350*k)*.55-248*k;b.style.setProperty('--sy',y+1000*k+'px');e.classList.toggle('slim',k<W/1080-.01);e.style.transform=`translate(${(W-1080*k)/2}px,${y}px) scale(${k})`}

function tapCard(c){if(!fin()||REELON)return;c.setAttribute('aria-hidden','true');const b=document.createElement('button'),[y0,y1]=c.info.tap;b.id='unit';b.style.top=y0+'px';b.style.height=y1-y0+'px';b.setAttribute('aria-label',mine().sub+'. 누르면 다른 것으로 잽니다');b.innerHTML='<i>눌러서 바꾸기</i>';$('card').append(b)}
async function reUnit(){pickUnit(book(),1);const v=mine();store();Sound.play('stack');const c=await makeCard(v);if(HUNG&&fin()&&mine()===v){HUNG=v;$('card').replaceChildren(c);tapCard(c);const h=$('panel').querySelector('h2.hid');if(h)h.textContent=`${v.lead} ${v.big}, ${v.sub}`;$('unit').focus({preventScroll:true});readyCard()}}
function hang(v){if(HUNG===v){document.body.classList.add('carded');return fitCard()}HUNG=v;const e=$('card'),sk=DAWN[v.dawn];e.hidden=false;e.replaceChildren();document.body.classList.add('carded');for(const [k,c] of [['--s0',sk[1]],['--s1',sk[0]],['--t1',sk[2]]])document.body.style.setProperty(k,c);nite(sk[2]!=='#23211f');fitCard();makeCard(v).then(c=>{if(HUNG!==v)return;e.replaceChildren(c);tapCard(c);fitCard();if(fin())readyCard();if(has3d&&menu())setTimeout(more9,900)}).catch(err=>console.error(err))}

const val={age:v=>v+'세',pay:v=>v?num(v)+'만 원':'없음',save:v=>v?won(v):'0원'};

const use9={age:v=>`${v}세부터 드는 돈`,pay:()=>'올해 월급, 내년부터는 고른 일의 월급',save:()=>'통장의 시작 금액'};
const slider=(id,t,min,max,st)=>`<label for="${id}"><span>${t}<output id="${id}-o">${val[id](S[id])}</output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${st}" value="${S[id]}"><small class="use9" id="${id}-u">${use9[id](S[id])}</small></label>`;
const sliders=()=>`<div>${slider('pay','지금 월급 (세후)',0,1500,10)}<label class="no" for="nopay"><input type="checkbox" id="nopay" ${S.pay?'':'checked'}>지금은 월급이 없습니다</label></div>`+slider('save','모은 돈',0,50000,500);
const head2=(h,sub='',p='')=>`<div class="t"><h2>${h}<span id="pn">${sub}</span></h2><p id="say" aria-live="polite">${p}</p></div>`,low=(body,cls='')=>`<div class="tray low ${cls}">${body}</div>`;
const intro=()=>(FR?`<h1 class="hid">친구의 견적: ${FR.lead} ${FR.big}, ${FR.sub}</h1>`:'<div class="t"><h1>내인생 시뮬레이터</h1></div>')+`<nav class="low menu">${FR?'<p class="vs9">친구가 받은 견적입니다</p>':''}<button id="start">${FR?'나도 견적 받기':'시작하기'}</button><div>${saved?'<button id="resume">이어하기</button>':''}<button id="any">아무 인생</button>${Sound.has?`<button id="snd">${Sound.label}</button>`:''}</div></nav>`;
const faces9=()=>[0,1,2,3].map(i=>i*2+S.me%2);
const casting=()=>S.cast===1?head2('누구로 살아 볼까요?')+low(`<div class="sex" role="group" aria-label="성별">${['남자','여자'].map((t,i)=>`<button data-sex="${i}" id="sex${i}" aria-pressed="${S.me%2===i}">${t}</button>`).join('')}</div><div class="who" role="group" aria-label="얼굴">${faces9().map((m,i)=>`<button data-me="${m}" id="me${i}" aria-label="${TYPE9[m]}" aria-pressed="${S.me===m}"><span class="f${m}" style="background-image:url(cut/${face9(m,S.age)}.webp)"></span><b>${TYPE9[m]}</b></button>`).join('')}</div><div class="acts"><button class="go" id="next">다음</button></div>`,'now cast')
  :S.cast===2?head2('지금 내 나이와 월급')+low(`<div class="three-s me9">${slider('age','나이',20,60,1)}${sliders()}</div><div class="acts"><button class="go" id="next">다음</button></div>`,'now cast'):pickHtml('지금은 어디에 살고 있나요?',nowList(),S.done.now?S.now:null);
const SHORT={'반지하 월세':'반지하','원룸 월세':'원룸','이미 내 집 아파트':'내 집 아파트','제주 바다 앞 집':'제주 바다','신도시 새 아파트':'신도시 새집','서울 30평대 아파트':'서울 30평대','한강 보이는 아파트':'한강 아파트','강남 재건축 아파트':'강남 재건축','뇌 연결 가상 세계':'가상 세계','편의점 알바':'편의점','중소기업 직원':'중소기업','배달 라이더':'라이더','대기업 직원':'대기업','백만 유튜버':'유튜버','옥탑방 월세':'옥탑방','이미 내 집 단독주택':'내 단독주택','동네 공원 벤치':'공원 벤치','고급 실버타운':'실버타운','복지관 합창단':'합창단','캠핑카 전국 일주':'캠핑카 여행'},shortOf=o=>SHORT[o.t]||o.t;
const pickHtml=(t,U,v)=>{const on=U.find(o=>o.v===v);return head2(t,on?on.t:'')+low(`<div class="opts c${U.length>15?4:U.length!==4&&U.every(o=>shortOf(o).length<8)?3:2}" id="pick">${U.map((o,i)=>`<button data-i="${i}" id="p${i}" aria-pressed="${on===o}">${shortOf(o)}</button>`).join('')}</div><div class="acts"><button class="go" id="next" ${on?'':'disabled'}>다음</button></div>`,'ask')};
const choices=q=>{const L=q.o.filter(o=>!o.off||S.done[q.k]&&S.a[q.k]===o.v),at=v=>(q.ord.indexOf(v)+1||99);return q.ord?L.sort((x,y)=>at(x.v)-at(y.v)):L},asks=()=>steps().filter(q=>ASK.includes(q.k));
const QHOME='내가 살고 싶은 집';
function ask(){if(S.cast)return casting();const q=steps()[S.step];return pickHtml(q.k==='home'?QHOME:q.t,choices(q),S.done[q.k]?S.a[q.k]:null)}

const PICKS9=(k,v)=>has3d?PICKS[k]?.[v]:null;
function say2(L,t=200){Show.clear();Show.cue(L);L.forEach((b,i)=>Show.later(()=>Show.bubble(b),t+i*900));Show.later(Show.hush,t+5600)}
function greet(){Show.clear();if(!has3d&&!no3)return;/* 사람이 서면 그때 인사한다 */if(has3d)Scene3D.play('me','hop');Show.later(()=>Show.bubble(HELLO[S.me]),260)}
function meet(m){S.me=m;Sound.play('stack');render('me'+faces9().indexOf(m));greet()}

function take(i){const now=S.cast===3,q=now?null:steps()[S.step],o=(now?nowList():choices(q))[i],k=now?'home':q.k;if(now){S.now=o.v;S.done.now=1}else{S.a[k]=o.v;S.done[k]=1;if(k==='mate'&&!isPair(S.a)){S.a.wed='paper';delete S.done.wed}if(k==='kids'&&!S.a.kids)S.a.edu='avg'}
  Show.clear();document.querySelectorAll('#pick button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i));$('pn').textContent=o.t;$('say').textContent=now?nowSay(o):sayOf(k,o);$('next').disabled=false;pulled=1;scene();Sound.play('stack');store();const L=mixOf(k,o.v,talkOf(k,o.v,now));say2(L,(PICKS9(k,o.v)?.cam?.at(-1)[3]||0)+200/* 집은 앞벽이 열려 사람이 보일 때 말한다 */);frame(k,true)/* say2가 앞의 예약을 지우므로 카메라는 그 뒤에. 앞에 두면 집 안으로 안 들어간다 */;}
function next(){Show.clear();pulled=0;if(S.cast===2)S.got=1;if(S.cast){S.cast=(S.cast+1)%4;render();return top()}const L=steps();S.done[L[S.step].k]=1;const u=L.findIndex((q,i)=>i>S.step&&ASK.includes(q.k));if(u>=0){S.step=u;render();return top()}gather()}
function back(){Show.clear();pulled=0;if(GA){GA=null;render();return top()}if(S.cast>1){S.cast--;render();return top()}if(S.cast)return toMenu();const L=steps(),p=L.map((q,i)=>i).filter(i=>i<S.step&&ASK.includes(L[i].k)).at(-1);if(p===undefined)S.cast=3;else S.step=p;render();top()}
const keepMe=()=>({age:S.age,pay:S.pay,save:S.save,c:S.c,fr:S.fr,me:S.me,now:S.now,uh:S.uh,got:S.got});
const frOf=v=>({shown:v.shown,years:v.years,a:v.a});
function clearHash(){if(FR){S.fr=frOf(FR);FR=null;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}}}
function enter(){Show.end();clearHash();saved=null;S={...fresh(),...keepMe(),me:Math.random()*4|0/* 처음 뜨는 얼굴은 나이대 그림이 있는 앞의 넷 */,step:0,cast:1};render();top();greet()}
function toMenu(){GA=null;stopRecap();Show.end();if(!menu()){const k=keepMe();S.view=S.view==='recap'?'':S.view;saved=S;store();S={...fresh(),...k}}render();top()}
function anyOne(){Show.end();clearHash();saved=null;S={...fresh(),...keepMe(),me:Math.random()*8|0,now:rand(NOWHOMES).v};S.a=anyLife();S.rnd=1;for(const q of steps())S.done[q.k]=1;recap()}


let GA=null;const gatherHtml=()=>`<div class="ga${GA.end?' on':''}" id="ga">${head2('이제 이 인생을 살아 봅니다.')}${low('<div class="acts"><button class="go" id="live9">인생 살기</button></div>','ask')}</div>`;
const lifeA=()=>({...S.a,me:S.me,y:S.age,at:'',axo:true,on:{home:1,job:1,mate:1,kids:1,pet:1,car:1}});// 노후는 아직 먼 일이라 세우지 않는다. 세우면 앞을 가려 주인공이 안 보인다
const GAVIEW=()=>({m:1,yaw:-.42,pi:.34,on:ALL,gap:.2,min:6,k:.9});

const GAORD=()=>[[['home','nook','v1'],350,'pop'],[['o1','o2','o3','o4'],650,'pop'],[['job'],1050,'pop'],[['mate'],1350,'pop'],[['kids'],1700,'pop'],[['pet'],2000,'pop'],[['car','pad'],2250,S.a.car==='jet'?'land':'arrive']];
function gather(){if(REELON)return recap();const G=GA={at:performance.now(),end:0};render();top();Sound.play('note');if(!has3d||calm())return gathered();
  const a=lifeA();Promise.race([Scene3D.prep(a).catch(()=>{}),nap(1500)]).then(()=>{if(GA!==G||G.end||!has3d)return;setLife(a,()=>{for(const [L,,] of GAORD())for(const k of L)if(Scene3D.has(k))Scene3D.play(k,'pop',1e6)});G.on=1;

    for(const [L,t,m] of GAORD())for(const k of L)if(Scene3D.has(k))Show.later(()=>{Scene3D.play(k,m);if(k==='car')Sound.play('stack')},t);
    Show.later(()=>{for(const k of ['me','mate','kids'])if(Scene3D.has(k))Scene3D.play(k,'hop')},3000);Show.later(()=>gathered(1),3400)})}
function setLife(a,hide){Scene3D.tint(1);Scene3D.air(...FARSKY[a.home]?.slice(0,2)||SKYS.home);nite(0);pads();Scene3D.fade(a,()=>{Scene3D.look(GAVIEW(),true);hide?.()})}

function gathered(slow){const G=GA;if(!G||G.end)return;G.end=performance.now();Show.clear();if(has3d){if(G.on){if(!slow)for(const [L] of GAORD())for(const k of L)if(Scene3D.has(k))Scene3D.play(k,'pop',-1e6)}else setLife(lifeA())}else if(no3)flat9({cast:folk9({a:S.a})},{...lifeA(),ages:[9,7,5,3,1].slice(0,S.a.kids)});$('ga')?.classList.add('on');top()}
document.addEventListener('click',e=>{if(GA&&!GA.end&&performance.now()-GA.at>350&&!e.target.closest('#hd'))gathered()});

let RP=null;const RCH=()=>innerHeight<700?84:112;
const recapHtml=()=>`<div class="rc" id="rc"><div class="bars">${RP.D.filter((d,i,L)=>d.bar===undefined||d.bar!==L[i-1]?.bar).map(()=>'<i><u></u></i>').join('')}</div>${Sound.has?`<button class="snd" aria-label="${Sound.label}">${Sound.icon()}</button>`:''}<button id="skip">견적 바로 보기</button>${REELON?'':'<button id="keep">저장</button>'}${REELON?'':'<i class="ar l"></i><i class="ar r"></i>'}<div class="low money"><div class="t"><h2 id="rt" aria-live="polite"></h2><p id="rs"></p></div><p><small id="bl">통장</small><b id="bal"></b></p><svg id="cv" aria-hidden="true"><defs><clipPath id="cu"><rect/></clipPath><clipPath id="cd"><rect/></clipPath></defs><path class="fu" clip-path="url(#cu)"/><path class="fd" clip-path="url(#cd)"/><line class="ze"/><path class="lu" clip-path="url(#cu)"/><path class="ld" clip-path="url(#cd)"/><g class="ev"></g><circle r="5.5"/><g class="ax"></g></svg></div>${REELON?'':'<div id="pg"></div>'}</div>`;
function recap(){GA=null;sync();/* 고른 수명으로 셈한다. '아무 인생'은 여기까지 render()를 거치지 않고 온다 */S.u='';S.step=steps().length;S.view='recap';Show.end();unhang();nite(0);const B=book(),D=REELON?deck(B):weave(B);/* 물음과 끝 모음(play.js). 릴스에는 없다 */stopRecap();RP={B,D,pick:{},cuts:{},ask:0,n:-1,t:0,span:0,at:0,from:0,to:0,lo:-1,hi:Math.max(1,S.save),h:RCH(),go:0,ms:performance.now(),hold:0,ready:0,T0:0};render();$('cv').style.height=RP.h+'px';/* 첫 장에서 말풍선 자리를 잴 때 표의 높이가 이미 맞아야 한다 */Sound.play('note');turn(0);if(!REELON)Guide9.open($('rc'));RP.raf=requestAnimationFrame(tickR);top()}
function stopRecap(){Guide9.off();if(RP){cancelAnimationFrame(RP.raf);RP=null}}
const atOf=(s,B)=>s.hold!==undefined?s.hold:s.k==='now'?0:s.k==='graph'?B.N:Math.min(B.N,s.i+(s.k==='clear'||s.k==='broke'?0:1));


function hop(d){const R=RP;if(!R||!R.s)return;if(d>0&&R.s.ask){if(!R.ask)return R.ready?askUp():0;/* 물음이 뜨자마자 또 누른 것은 못 본 것이다 */if(R.pick[R.s.ask.id]===undefined&&performance.now()-R.ask<1100)return $('pick9')?.animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:260})}
  let n=R.n+d;if(R.D[n]?.k==='ans'&&!R.D[n].b)n+=d;turn(Math.max(0,n))}

function askUp(){const R=RP,q=R.s.ask,t=document.querySelector('.rc .t');R.ask=performance.now();R.t=R.span;t.style.minHeight=t.offsetHeight+'px';$('rt').textContent=q.q;$('rc').classList.add('asking');const e=document.createElement('div');e.id='pick9';e.setAttribute('role','group');e.setAttribute('aria-label',q.q);e.innerHTML=q.o.map((o,i)=>`<button id="pk${i}" data-pk="${i}" aria-pressed="${R.pick[q.id]===i}">${o[0]}</button>`).join('');document.querySelector('.rc .money').append(e)}
function choose(i){const R=RP;if(!R?.ask||performance.now()-R.ask<250||R.picked)return;const s=R.s,n=R.n;R.picked=1;R.pick[s.ask.id]=i;document.querySelectorAll('#pick9 button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));R.D[n+1]={...R.D[n+1],...answer(s.ask,i,s)};Sound.play('stack');setTimeout(()=>{if(RP!==R)return;R.picked=0;if(R.n===n)turn(n+1)},240)}
const traits9=R=>R.D.filter(d=>d.k==='ans'&&d.b).map(d=>d.trait);

function cutNow(R){const s=R.s;if(REELON||!s?.b||R.t<420&&R.cuts[R.n])return;const c=stage9();if(c)try{R.cuts[R.n]={c:End9.cut(c,(has3d?Scene3D:window.__flat)?.people()||[]),s}}catch(e){console.error(e)}}
const stage9=()=>has3d?document.querySelector('#stage canvas:not(.flat)'):document.querySelector('#stage .flat');
async function turn(n){const R=RP;if(!R)return;if(late9)on9();if(n>=R.D.length)return endRecap();n=Math.max(0,n);const s=R.D[n],id=++R.go,b=atOf(s,R.B);R.ready=0;let V=null;if(s.b){V=sceneAt(s,R.B);if(has3d)await Promise.race([Scene3D.prep(V.a).catch(()=>{}),nap(1500)]);else if(no3)await nap(0)}if(RP!==R||id!==R.go)return;cutNow(R);const flip=R.s&&endOf(R.s)?()=>{}:leaf(R.n<0?0:Math.sign(n-R.n));/* 끝 모음은 무대를 덮고 있어 넘길 앞 장이 없다 */if(R.ask){R.ask=0;$('pick9')?.remove();$('rc').classList.remove('asking');document.querySelector('.rc .t').style.minHeight=''}
  R.from=n===R.n+1?R.at:n?atOf(R.D[n-1],R.B):0;if(n===R.n&&!n)R.from=0;R.at=R.from;R.to=b;R.n=n;R.t=0;R.said=0;R.span=spanAt(R.D,s)+(REELON&&s.k==='graph'?600:0);R.s=s;R.o=V?.o;R.card=0;
  $('rt').textContent=s.title;$('rs').textContent=s.k==='graph'?R.B.low<=-50?`제일 적을 때 ${num(R.B.A+R.B.bal.indexOf(R.B.low))}세, ${bal9(R.B.low)}`:'':'';$('rc').classList.toggle('whole',s.k==='graph'||!!endOf(s));$('rc').classList.toggle('endp',!!endOf(s));if($('pg'))$('pg').replaceChildren();if(endOf(s))page9(R,s);Sound.to(s.k==='graph'||endOf(s)?'result':'life');/* 결산부터 다른 곡 */$('rc').classList.toggle('first',!n);Show.clear();pads();
  if(V){Show.set(V.o);stand(V.o,V.a,s.axo);if(has3d&&!calm()){for(const [m,k] of V.o.acts)Scene3D.play(m,k,120);V.o.fx.forEach(k=>Show.fx(k))}}
  R.beats=beatsOf(s);flip();
  const d=balAt(R.B,R.to)-balAt(R.B,R.from);if(n)Sound.play(s.k==='graph'?'end':balAt(R.B,R.from)>=0&&balAt(R.B,R.to)<0?'broke':d<0?'bad':s.k==='clear'?'rich':'good');
  R.ready=1;if(calm()){R.at=R.to;V?.o.bubs.forEach((b,i)=>Show.bubble(b,0,V.o.bubs[i+1]))}const nx=R.D[n+1];/* 물음이 있으면 두 결과를 다 미리 만들어 둔다 */if(s.ask&&has3d)setTimeout(async()=>{for(const i of [0,1]){if(RP!==R||id!==R.go)return;await Scene3D.prep(sceneAt(answer(s.ask,i,s),R.B).a).catch(()=>{})}},700);else if(nx?.b&&has3d)setTimeout(()=>{if(RP===R&&id===R.go)Scene3D.prep(sceneOf(nx,R.B).a).catch(()=>{})},900)}

function page9(R,s){const e=$('pg');if(!e)return;const T=traits9(R),x={B:R.B,me:S.me,T,cuts:R.cuts,D:R.D};e.innerHTML=End9.page(s.k,x);End9.fill(e,s.k,x,calm())}

const wide9=R=>{paint(R,0,{w:440,h:440});const s=$('cv'),c=s.cloneNode(true);c.removeAttribute('id');c.style.cssText='position:absolute;left:0;top:0;visibility:hidden;width:440px;height:440px';s.after(c);paint(R,0);return c};
async function keepNow(){let wide=null;const R=RP;if(!R?.s||keepNow.on)return;keepNow.on=1;try{const s=R.s,x={B:R.B,me:S.me,T:traits9(R),cuts:R.cuts,D:R.D},end=endOf(s)?s.k:s.k==='graph'?'graph':'',src=stage9();if(end==='graph')wide=wide9(R);if(!end&&!src)return toast('아직 그리는 중입니다');
  const c=await End9.shot(end||'scene',{...x,s,src,W:$('stagebox').clientWidth,H:$('stagebox').clientHeight,marks:Show.marks(),people:(has3d?Scene3D:window.__flat)?.people()||[],svg:wide,bal:$('bal').textContent}),url=c.toDataURL('image/jpeg',.9),b=atob(url.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);if(RP!==R)return;
  sheet(url,'',{url,file:new File([u],`my-life-${s.n+1}.jpg`,{type:'image/jpeg'}),alt:s.title,line:s.title})}catch(e){console.error(e);toast('그림을 만들지 못했습니다')}finally{wide?.remove();keepNow.on=0}}
const nice9=v=>Math.sign(v)*(Math.abs(v)<1e4?Math.round(Math.abs(v)/100)*100:nice(Math.abs(v))),bal9=v=>money(nice9(v));
function tickR(ms){const R=RP;if(!R)return;R.raf=requestAnimationFrame(tickR);const dt=Math.min(100,ms-R.ms);R.ms=ms;if(!R.ready||!R.s)return;const run=!R.hold&&!R.ask&&$('sheet').hidden&&!Guide9.up&&!document.hidden&&!calm();if(run)R.t+=dt;
  const whole=R.s.k==='graph',mv=whole?R.span*.42:1500,p=Math.max(0,Math.min(1,(R.t-150)/mv)),e=p*p*(3-2*p);if(!calm()){const x0=foldX(R.B,R.from),x1=foldX(R.B,R.to);R.at=e>=1?R.to:foldAt(R.B)?unfold(R.B,x0+(x1-x0)*e):R.from+(R.to-R.from)*e}
  if(run&&R.o)R.o.bubs.forEach((b,i)=>{if(R.said===i&&R.t>R.beats[i]){R.said++;Show.bubble(b,0,R.o.bubs[i+1])}});

  if(whole&&!R.card&&(p>=1||calm())&&R.t>mv+450){R.card=1;makeCard(mine()).catch(()=>{})}
  paint(R,dt);const at=R.s.bar??R.n,p9=calm()?1:Math.min(1,R.t/R.span),q9=R.s.ask?p9/2:R.s.k==='ans'?.5+p9/2:p9;/* 물음과 결과는 막대 한 칸을 나눠 쓴다 */document.querySelectorAll('.bars u').forEach((u,i)=>u.style.transform=`scaleX(${i<at?1:i>at?0:q9})`);if(run&&R.t>=R.span){if(R.s.ask)return askUp();R.ready=0;hop(1)}}

const along=d=>{const P=d.slice(1).split('L').map(s=>s.split(' ').map(Number)),L=[P[0]];for(let i=1;i<P.length;i++){const [a,b]=P[i-1],[x,y]=P[i],n=Math.ceil(Math.hypot(x-a,y-b)/3);for(let k=1;k<=n;k++)L.push([a+(x-a)*k/n,b+(y-b)*k/n])}return L};

function place9(T,x,y,{w,h,done,line,dots,f=1}){const W2=f*[...T].reduce((s,ch)=>s+(/[가-힣]/.test(ch)?11.5:ch===' '?3.5:7.5),2);let best=null;
  for(let dy=-132;dy<=140;dy+=7)for(let dx=-168;dx<=168;dx+=8){const cost=Math.abs(dy-(dy<0?-12:20))+Math.abs(dx)*.8+(dy>0?4:0);if(best&&cost>=best.cost)continue;const X=x+dx,Y=y+dy,box=[X-W2/2,Y-12*f,X+W2/2,Y+3*f];if(box[0]<1||box[2]>w-1||box[1]<1||box[3]>h-19)continue;
    if(done.some(q=>q[0]<box[2]+2&&q[2]>box[0]-2&&q[1]<box[3]+2&&q[3]>box[1]-2)||line.some(p=>p[0]>box[0]-4&&p[0]<box[2]+4&&p[1]>box[1]-4&&p[1]<box[3]+4)||dots.some(p=>p.x>box[0]-6&&p.x<box[2]+6&&p.y>box[1]-6&&p.y<box[3]+6))continue;best={cost,x:X,y:Y,box}}
  return best}

const EVN9={job:'일',wed:'결혼',mate:'같이 살기',kid:'아이',home:'집',up:'승진',car:'탈것',pet:'동물',clear:'빚 끝',broke:'바닥',college:'대학',old:'은퇴',pen:'연금',alone:'동창회',ever:'오늘'};
/* box를 주면 저장 그림에 맞는 폭과 높이로 한 번 그린다 */function paint(R,dt,box){const s=$('cv');if(!s)return;const whole=R.s.k==='graph',B=R.B,k=calm()?1:1-Math.exp(-dt/170),M9=whole?R.M??=breakOf(B):0,[lo,hi]=(([a,b])=>M9?[a,Math.max(...B.bal,M9*.12)]:[a,b])(rangeOf(B,R.at)),[lo0,hi0]=rangeOf(B,R.at),H1=whole?Math.max(220,$('rc').clientHeight-document.querySelector('.rc .t').offsetHeight-170):RCH();R.lo=Math.min(R.lo+(lo-R.lo)*k,lo0);R.hi=Math.max(R.hi+(hi-R.hi)*k,hi0);R.h+=(H1-R.h)*k;const w=box?box.w:s.clientWidth,h=box?box.h:Math.round(R.h);s.style.height=h+'px';s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const pad={w,h,l:6,r:10,t:whole?34:8,b:22,M:M9,q:R.q=whole?(R.q||0)+(1-(R.q||0))*k:0},c=curve(B,R.at,[R.lo,R.hi],pad),q=x=>s.querySelector(x),v=balAt(B,R.at);q('.fu').setAttribute('d',c.area);q('.fd').setAttribute('d',c.area);q('.lu').setAttribute('d',c.d);q('.ld').setAttribute('d',c.d);
  const rc=(id,y,hh)=>{const e=q(`#${id} rect`);for(const [a,b] of [['x',0],['y',y],['width',w],['height',Math.max(0,hh)]])e.setAttribute(a,b)};rc('cu',0,c.z);rc('cd',c.z,h-c.z);const z=q('.ze');for(const [a,b] of [['x1',6],['x2',w-10],['y1',c.z],['y2',c.z]])z.setAttribute(a,b);const o=q(':scope>circle');o.setAttribute('cx',c.e[0]);o.setAttribute('cy',c.e[1]);const neg=v<-50;$('rc').classList.toggle('neg',neg);
  const t=bal9(v);if($('bal').textContent!==t){$('bal').textContent=t;$('bal').classList.toggle('long',t.length>12)}$('bl').textContent=whole?`${num(B.A+Math.round(R.at))}세 통장`:'통장';
  const wave=y=>`M0 ${y.toFixed(1)}`+Array.from({length:Math.ceil(w/12)},(_,i)=>`q3 ${i%2?3.4:-3.4} 6 0t6 0`).join(''),stand9=x=>`M${x.toFixed(1)} 30`+Array.from({length:Math.max(1,Math.floor((h-60)/12))},(_,i)=>`q${i%2?3.4:-3.4} 3 0 6t0 6`).join(''),cuts=pad.M?[-pad.M,pad.M].filter(m=>m<0?Math.min(...B.bal)<m:Math.max(...B.bal)>m).map(m=>[c.Y(m),m]):[];

  const K9=whole?foldAt(B):0,xe9=K9?c.X(K9)-2:w-10,hit9=y=>B.bal.reduce((s,b,i)=>{const X=c.X(i),Y=c.Y(b);return s+(X>xe9-112&&X<xe9+4&&Y>y-13&&Y<y+5)},0),at8=(y,m)=>{const o=m<0?y+20:y-12,n=m<0?y-12:y+20;return hit9(o)&&hit9(n)<hit9(o)?n:o},ages=[[0,B.A],...(B.N>300?[]:[[B.W,B.R]]),...(foldAt(B)?[[foldAt(B),100]]:[]),[B.N,LIFE]].filter(([i],n,L)=>!n||c.X(i)-c.X(L[n-1][0])>34),ax=ages.map(([i,y])=>`<text x="${c.X(i).toFixed(1)}" y="${h-5}" text-anchor="${i?i===B.N?'end':'middle':'start'}">${num(y)}세</text>`).join('')+(K9?`<path class="cut" d="${stand9(c.X(K9)+9)}${stand9(c.X(K9)+15)}"/>`:'')+`<text x="${w-10}" y="${(c.z>h-40?c.z-6:c.z+14).toFixed(1)}" text-anchor="end">0원</text>`+cuts.map(([y,m])=>`<path class="cut" d="${wave(y-3)}${wave(y+3)}"/>`).join(''),g=q('.ax');if(R.ax!==ax){R.ax=ax;g.innerHTML=ax}

  const at9=R.D.filter(d=>EVN9[d.k]&&atOf(d,B)<=R.at+.01).sort((x,y)=>y.w-x.w).map(d=>{const i=atOf(d,B);return {d,x:c.X(i),y:c.Y(B.bal[Math.round(i)])}}),
    done=[[w-40,c.z-18,w,c.z+18],...(K9?[[c.X(K9)+4,24,c.X(K9)+20,h-20]]:[]),...cuts.flatMap(([y,m])=>[[0,y-7,w,y+7],[xe9-(K9?166:160),at8(y,m)-14,K9?c.X(K9):w,at8(y,m)+6]])],line=whole?along(c.d):[];
  const lead=[],ev=at9.map(({d,x,y})=>{let out=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${whole?4:2.6}"/>`;if(!whole)return out;const T=`${d.y}세 ${d.tag||(d.k==='up'?upName(B.a):EVN9[d.k])}`,p=place9(T,x,y,{w,h,done,line,dots:at9,f:box?1.22:1/* end.js가 저장 그림의 글자를 이만큼 키운다 */});if(!p)return out;done.push(p.box);const [x0,y0,x1,y1]=p.box,nx=Math.max(x0,Math.min(x1,x)),ny=Math.max(y0,Math.min(y1,y));
    if(Math.hypot(nx-x,ny-y)>14)lead.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"/>`);return out+`<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle">${T}</text>`}).join(''),all=lead.join('')+ev,e=q('.ev');if(R.ev!==all){R.ev=all;e.innerHTML=all}}
async function endRecap(){const R=RP;if(!R||R.end)return;R.end=1;R.ready=0;Show.clear();Guide9.off();if(late9)on9();if(!REELON)$('rc')?.classList.add('whole');await Promise.race([makeCard(mine()),nap(4000)]).catch(()=>{});if(RP!==R)return;if(!calm())await openEnv();if(RP!==R)return;stopRecap();Show.end();S.view='';render();top();const m=$('main'),v=document.querySelector('.env');if(REELON&&v){/* 릴스에서는 희게 거치지 않고 봉투 바탕이 바로 걷힌다 */v.animate([{opacity:1},{opacity:0}],{duration:450,delay:60,fill:'both'}).onfinish=()=>v.remove();return}m.classList.add('come');setTimeout(()=>m.classList.remove('come'),700);setTimeout(()=>document.querySelector('.env')?.remove(),60)}

async function openEnv(){document.querySelector('.env')?.remove();const e=document.createElement('div');e.className='env';e.innerHTML=`<p>견적서가 도착했습니다.</p><div class="box"><i class="back"></i><div class="pic"></div><i class="front"></i><i class="flap"></i><button id="open9" aria-label="열어 보기">견적</button></div><small>눌러서 열어 보세요</small>`;$('main').append(e);
  const pic=await Promise.race([makeCard(mine()),nap(6000)]).catch(()=>null);if(pic){const c=document.createElement('canvas');c.width=540;c.height=Math.round(540*pic.height/pic.width);c.getContext('2d').drawImage(pic,0,0,c.width,c.height);e.querySelector('.pic').append(c)}
  await nap(850);/* 앞 장을 넘긴 손짓이 봉투까지 열지 않게 */await new Promise(r=>{e.onclick=r;e.classList.add('ready');if(REELON)setTimeout(r,700)/* 릴스에서는 저절로 열린다 */});e.classList.add('open');await nap(1750);e.classList.add('full');await nap(480)}

let press=null;document.addEventListener('pointerdown',e=>{if(!inRecap()||REELON||!e.target.closest('#rc')||e.target.closest('button'))return;if(Guide9.shut())return;press={x:e.clientX,y:e.clientY,t:performance.now()};RP.hold=1;$('rc').classList.add('held')});
const lift=e=>{if(!press||!RP)return press=null;const d=e.clientX-press.x,t=performance.now()-press.t,R=RP,go=hop;press=null;R.hold=0;$('rc')?.classList.remove('held');if(e.type==='pointercancel')return;const box=$('rc').getBoundingClientRect();if(Math.abs(d)>42)go(d>0?-1:1);else if(t<320&&Math.abs(d)<12)go(e.clientX-box.left<box.width*.33?-1:1)};
document.addEventListener('pointerup',lift);document.addEventListener('pointercancel',lift);document.addEventListener('contextmenu',e=>{if(inRecap()&&!e.target.closest('#sheet')/* 띄운 그림은 길게 눌러 저장한다 */)e.preventDefault()});

const same9=()=>S.fr?.shown&&S.fr.a?versus(S.fr,mine()):'';
const result=()=>{const v=mine(),s=same9();return `<h2 class="hid">${v.lead} ${v.big}, ${v.sub}</h2>`+low(`${s?`<p class="vs9">${s}</p>`:''}<button class="go" id="brag">친구에게 보내기</button>${has3d?'<button class="lk9" id="lock">잠금화면 받기</button>':''}<div class="acts"><button id="pic">그림 저장</button>${home9()?'<button id="lnk">링크 보내기</button>':''}<button id="again">다시 고르기</button></div>`,'fin2')};

const NOTE9={home:B=>B.a.mate==='friends'?'셋이 나눈 내 몫':B.h.m?`보증금 및 월세 ${num(B.h.m)}만 원, ${lifeT()}세까지`:B.worth?`지금 집에서 나오는 ${money(B.worth)} 제외`:'집값만, 세금과 이자 제외',wed:B=>opt('wed',B.a).t,kids:()=>'18세까지 키우는 비용, 대학 등록금 및 용돈 4년치',car:B=>`10년마다 교체, ${B.R}세까지`,life:B=>`${B.A}세부터 ${B.R}세까지, 한 달 ${num(B.sum.life/B.W/12)}만 원쯤`,old:B=>`${B.R}세부터 ${lifeT()}세까지, ${opt('old',B.a).t}`,pet:()=>'사료 및 병원비 15년치',job:()=>'첫해 한 번',mate:B=>`한 달 ${num(opt('mate',B.a).m)}만 원`,ex:()=>'은퇴할 때까지'};
const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

const bill=()=>{const B=book(),my=S.got&&S.pay>0&&gauge9('my',B.shown),P9=purse9(B),L=lines9(B),yr=n=>num(Math.round(n))+'년';
  const li=(t,v,d='',k='',q=0)=>`<div class="li ${k}"><span>${t}</span><b>${v}</b>${d?`<small>${d}</small>`:''}${q?`<i style="--q:${Math.max(.006,q).toFixed(3)}"></i>`:''}</div>`,sec=(t,big,sub,rows,k='')=>`<div class="receipt b9 ${k}"><h3>${t}</h3>${big?`<p class="big9">${big}</p>`:''}${sub?`<p class="road">${sub}</p>`:''}<div>${rows}</div></div>`;
  const nm=k=>k==='home'?opt('home',B.a).t:k==='kids'?KIDN[B.a.kids]:k==='car'?opt('car',B.a).t:k==='wed'?'결혼식':k==='life'?'생활비':k==='old'?B.a.job==='none'?'노후 생활비':'은퇴 후 생활비':rowName(k,B.a);
  return sec('견적서',money(B.shown),`${B.stay?`지금도 앞으로도 ${homeN(B.h)}`:`${homeN(B.h0)}에서 ${toward(homeN(B.h))}`}${EVER()?', 1,000세까지만':''}`,L.map(([k,,v])=>li(nm(k),money(v),NOTE9[k](B),'',v/B.shown)).join('')+(B.stay&&!B.sum.home?li('집값','0원','지금 집에 계속 거주'):!B.sum.home&&B.worth?li('집값','0원',`지금 집에서 나오는 ${money(B.worth)}으로 충당`):''))
   +sec('얼마나 모아야 하나','','한 푼도 안 쓰고 모을 때',(my?li('지금 내 월급으로',my.n<120?my.sub.split('으로 ')[1]:yr(my.n/12),`월 ${num(S.pay)}만 원`,'lg'):'')+li('편의점 월급으로',yr(B.years),'월 200만 원, 2027년 최저임금 주 40시간','lg'),'r9')
   +sec('이대로 살면 내 통장은',money(P9.end).replace('−','− '),`${lifeT()}세 기준`,P9.map(([t,v,d])=>li(t,(v<0?'':'+ ')+money(v).replace('−','− '),d,v<0?'dn':'up')).join(''),'r9'+(P9.end<0?' neg9':''))};
const HOW=()=>`<details id="src"><summary>계산 방법</summary><ul><li>지금부터 ${lifeT()}세까지 드는 돈을 모두 더했습니다. 전부 오늘 물가입니다.</li><li>이자와 세금은 넣지 않았습니다. 대출을 받으면 실제로는 더 듭니다.</li><li>첫해는 지금 월급, 이듬해부터 고른 일의 월급을 받습니다. 직장인과 공무원은 한 번 승진하고 월급이 30% 오릅니다. 월급은 어림값입니다.</li><li>집은 10년 뒤에 삽니다. 마흔이 넘어 시작하면 그보다 일찍 삽니다. 그때까지 지금 집에 살고 월세도 냅니다.</li><li>아이는 두 해 간격으로 태어납니다. 마흔일곱을 넘기게 되면 간격을 줄이고, 그래도 넘으면 3년 뒤에 입양합니다.</li><li>은퇴 나이까지 3년이 안 남았으면 5년은 더 일한다고 쳤습니다.</li><li>지금 집의 보증금이나 집값은 이사할 때 돌려받는 돈이라 꿈의 집값에서 뺐습니다. 셰어하우스 200만 원, 반지하 500만 원, 원룸과 옥탑방 1,000만 원, 전세와 내 집 아파트는 4억 원, 단독주택은 4억 2,000만 원으로 치고, 남은 대출은 없다고 봤습니다.</li><li>모아 둔 돈, 배우자가 내는 돈, 국민연금은 통장에 들어오는 돈으로 쳤습니다. 합계에서는 빼지 않았습니다.</li>${EVER()?'<li>영원히는 셀 수가 없어 1,000세까지만 셈했습니다. 사람 배우자는 90세까지 함께 산다고 쳤습니다.</li>':''}<li>편의점 월급은 ${A('https://www.hrsideteam.com/minimum-wage-decision','2027년 최저임금 시급 10,700원')}(월 209시간, 세전 223만 6,300원)에서 세금과 보험료를 떼고 200만 원으로 쳤습니다. 한 푼도 안 쓰고 모을 때의 햇수입니다.</li></ul></details>
<details id="nums"><summary>자료 출처</summary><ul><li><b>집:</b> 서울 30평대는 전용 84㎡ ${A('https://www.news1.kr/amp/realestate/general/6243571','2026년 2분기 평균')}, 한강과 강남은 이촌동과 대치동 84㎡의 ${A('https://www.clien.net/service/board/park/19226526','1년 실거래 평균')}입니다. 나머지는 국토교통부 실거래 신고를 모은 표에서 봤습니다(2026년 11~12월): ${A('https://www.xn--vj4b13a.com/apt/gyeonggi/hwaseong-dongtan-gu/','신도시 84㎡')}, ${A('https://www.xn--vj4b13a.com/house/seoul/seodaemun-gu/','서울 단독주택')}, ${A('https://www.xn--vj4b13a.com/house/gyeonggi/seongnam-bundang-gu/','판교 단독주택')}, ${A('https://seoulhomes.kr/ko/properties/guide/buying-a-hanok-in-seoul/','북촌')}. 전원주택, 제주, 상가주택, 펜트하우스, 대저택은 거래 몇 건을 보고 잡은 어림값입니다. 바다 밑 집은 ${A('https://www.smithsonianmag.com/innovation/jacques-cousteaus-grandson-wants-to-build-international-space-station-of-the-sea-180975635/','해저 연구 기지를 짓는 값')}, 가상 세계는 ${A('https://www.fz-juelich.de/en/research/research-fields/information/hbp','사람 뇌를 컴퓨터로 흉내 내려던 사업의 예산')}, 화성 집은 ${A('https://www.npr.org/sections/thetwo-way/2016/09/27/495622695/this-afternoon-elon-musk-unveils-his-plan-for-colonizing-mars','한 사람을 화성에 보내는 값으로 거론된 돈')}으로 친 어림값입니다. 지금 집의 전세금과 집값 4억 원은 경기도 전세 평균과 부산 아파트 평균(2026년 11월) 근처이고, 단독주택 4억 2,000만 원은 ${A('https://www.xn--vj4b13a.com/house/daejeon/seo-gu/','대전 서구 단독 평균')}(2026년 11월, 5건) 근처입니다. 셰어하우스와 옥탑방의 보증금과 월세는 안내 글과 매물 광고를 보고 잡은 어림값입니다.</li><li><b>생활비:</b> 1인 가구 월 175만 7천 원(${A('https://eiec.kdi.re.kr/policy/materialView.do?num=291363','2025년 통계')}), 2인 가구 월 276만 8천 원(${A('https://www.yugacrew.com/crewletter/family-living-cost-2025','2025년 4분기')}).</li><li><b>결혼과 아이:</b> 집을 뺀 결혼 비용 평균 5,912만 원(듀오 2026년 보고서, ${A('https://www.wikitree.co.kr/articles/1155124','보도')}). 18세까지 약 3억 6,500만 원(${A('https://www.fnnews.com/news/202306111830505471','2023년 보도')}). 대학은 ${A('https://www.heraldk.com/article/2026042819000056070','평균 등록금 727만 원')}에 용돈 월 50만 원을 더했습니다.</li><li><b>동물:</b> 강아지 월 13만 5천 원, 고양이 월 9만 2천 원(${A('https://www.khan.co.kr/article/202602121457001/','농식품부 2025년')}), 15년입니다.</li><li><b>노후:</b> 적정 생활비 혼자 198만 원, 부부 298만 원(국민노후보장패널 2024년). 국민연금은 어림한 값입니다. 합창단은 ${A('https://www.guri.go.kr/senior/contents.do?key=8516','구리시 어르신 강좌')}의 수강료(15주에 13,000원), 캠핑카는 ${A('https://car.withnews.kr/?p=71321','2025년에 나온 7,000만~8,000만 원대 캠핑카')}의 값이고 길에서 쓰는 월 100만 원은 어림값입니다. 우주 요양원은 파는 곳이 없어서 ${A('https://www.aol.com/axioms-ceo-explains-us-70-093201590.html','우주정거장에 가는 자리 값 약 7,000만 달러')}와 ${A('https://www.nbcnews.com/mach/science/here-s-what-space-tourists-will-pay-trip-international-space-ncna1016536','나사가 2019년에 밝힌 하루 숙박비')}로 친 어림값입니다.</li><li><b>새로 더한 일:</b> 화가는 ${A('https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pSeq=21689','2024 예술인 실태조사')}의 미술 분야(2023년 연 603만 원), 가수는 ${A('https://www.ytn.co.kr/_ln/0102_202310070815293252','국세청 자료')}에서 상위 1%를 뺀 평균(2021년 연 1,100만 원), 농부는 ${A('https://www.newsis.com/view/NISX20260522_0003640975','2025년 농가경제조사')}의 농업소득(연 1,170만 7,000원), 웹툰 작가는 ${A('https://www.newsis.com/view/NISX20250102_0003018986','2024 웹툰산업 실태조사')}의 평균(연 4,268만 원), 우주비행사는 ${A('https://www.usajobs.gov/job/891970300','나사의 2026년 공고')}(연 16만 4,395달러)입니다.</li><li><b>장래 희망:</b> 초등학생 1위 운동선수, 2위 의사, 3위 크리에이터(${A('https://www.youcandonews.com/news/articleView.html?idxno=11934','교육부 2025년 조사')}).</li><li><b>재는 단위:</b> 군인 월급과 9급 첫 월급은 ${A('https://www.mpm.go.kr/mpm/info/resultPay/bizSalary/2026/','2026년 봉급표')}의 봉급, 중소기업과 대기업은 ${A('https://www.hankyung.com/article/2026022390641','2024년 평균 소득')}, 의사는 ${A('https://biz.sbs.co.kr/amp/article/20000337201','2023년 평균 보수')}, 유튜버는 ${A('https://www.khan.co.kr/article/202602162019001/','상위 1% 평균 수입')}, 회장님은 ${A('https://www.ceoscoredaily.com/page/view/2026041512585510172','10대 그룹 총수 2025년 평균 보수')}입니다. 모두 세금을 떼기 전입니다. 용돈은 ${A('https://www.insight.co.kr/news/526342','2025년 학부모 조사')}, 폐지는 ${A('https://www.etoday.co.kr/news/view/2316158','2023년 복지부 조사')}, 로또는 ${A('https://www.imaeil.com/page/view/2026122522510488758','2025년 1등 평균')}입니다. 김밥, 짜장면, 칼국수는 ${A('https://www.wikitree.co.kr/articles/1185126','2026년 11월 서울 평균')}, 치킨은 ${A('https://ceoscoredaily.com/page/view/2026100815562392484','2026년 10월 보도')}, 컵라면은 ${A('https://www.newsis.com/view/NISX20260724_0003721857','2026년 8월 값')}, 붕어빵은 ${A('https://www.hankyung.com/article/2025112822467','2025년 11월 보도')}, 인형 뽑기는 ${A('https://weekly.khan.co.kr/article/202603160600021','2026년 3월 보도')}, 지하철은 ${A('https://www.hankyung.com/article/202506196359Y','2025년 6월 요금')}, 세뱃돈은 ${A('https://v.daum.net/v/zzGkR9tWR3','2025년 중고등학생이 가장 많이 받은 돈')}, 축의금은 ${A('https://v.daum.net/v/20260516003319431','2026년 5월 조사')}입니다.</li></ul></details>`;
const editor=()=>`<details id="ed"><summary>나이, 월급, 고른 것 바꾸기</summary><div class="three-s">${slider('age','지금 나이',20,60,1)}${sliders()}</div><div class="edit"><label for="s-now">지금 집<select id="s-now" data-now="1">${nowList().map(o=>`<option value="${o.v}" ${o.v===S.now?'selected':''}>${o.t}</option>`).join('')}</select></label>${steps().filter(q=>!q.multi&&q.k!=='live').map(q=>`<label for="s-${q.k}">${q.n}<select id="s-${q.k}" data-k="${q.k}">${usable(q).map(o=>`<option value="${q.o.indexOf(o)}" ${o.v===S.a[q.k]?'selected':''}>${o.t}</option>`).join('')}</select></label>`).join('')}</div></details>`;
const credits=()=>`<details id="cr"><summary>사진 출처</summary><div class="roll"><p>사람은 AI(제미나이)로 만든 가상의 인물입니다. 동물, 나무, 로봇은 저작권이 풀린 옛 사진에서 오려 색을 입혔습니다. 글꼴은 Pretendard, 3D는 three.js입니다.</p><ul>${CREDIT.map(([w,t,u,l])=>`<li><b>${w}</b><a href="${u}" target="_blank" rel="noopener">${t}</a><small>${l}</small></li>`).join('')}</ul></div></details>`;
const board=()=>`<section class="w12"><div>${bill()}<div id="crowd9"></div>${editor()}<div class="row re"><button id="replay">리캡 다시 보기</button><button id="any">아무 인생</button></div></div></section>${Crowd.us()}<section class="w12"><div class="more9">${HOW()}${credits()}</div></section>${PAY?`<section class="w12"><div>${teaser()}</div></section>`:''}${AD?'<section class="w12 ad9" aria-label="광고"><div id="ad"></div></section>':''}<section class="w12 fine9"><p class="by9"><span>만든 사람</span> <a href="https://olo-g.com/" target="_blank" rel="noopener">오로지게임즈</a> <a href="mailto:happy@olo-g.com">happy@olo-g.com</a></p><p>나오는 사람은 모두 AI로 만든 가상의 인물입니다. 금액과 햇수는 재미로 만든 어림값입니다.</p></section>`;

function head(){const L=asks(),q=steps()[S.step],i=q?L.indexOf(q):-1,n=S.cast?S.cast-1:i+3,N=L.length+3;$('skip2')?.remove();$('hd').hidden=inRecap();$('home').textContent=asking()?'이전':'메뉴';if(!$('hd').querySelector('.snd')&&Sound.has)$('hd').insertAdjacentHTML('beforeend','<button class="snd"></button>');const sb=$('hd').querySelector('.snd');if(sb){sb.innerHTML=Sound.icon();sb.setAttribute('aria-label',Sound.label)}if(!inRecap())Sound.to(fin()?'result':'pick');$('prog').innerHTML=asking()?`<i class="seg">${Array.from({length:N},(_,k)=>`<b class="${k<=n?'on':''}"></b>`).join('')}</i>`:'';$('prog').setAttribute('aria-label',asking()?`${N}개 중 ${n+1}번째`:'');
  document.body.className=(fin()?'done':menu()?'play intro'+(FR?' fr':''):'play sim '+(inRecap()?'s-recap':'s-ask'))+(REELON?' reel':'')+(document.body.classList.contains('nite')?' nite':'')}
const store=()=>{if(REELON)return;const v=saved||S;v.ev=EVN;try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
function render(focus){if(late9&&!inRecap())on9();const open=['ed','src','nums','cr'].filter(i=>$(i)?.open);sync();if(!usable(qOf('ret')).some(o=>o.v===S.a.ret))S.a.ret=usable(qOf('ret')).map(o=>o.v).sort((x,y)=>Math.abs(x-S.a.ret)-Math.abs(y-S.a.ret))[0];
  if(S.view==='recap'&&!RP)S.view='';head();$('panel').innerHTML=menu()?intro():inRecap()?recapHtml():fin()?result():GA?gatherHtml():ask();$('board').innerHTML=fin()?board():'';$('report').innerHTML=PAY&&fin()&&S.rp?report():'';if(PAY)drawBalance();if(asking()&&!GA&&(!S.cast||S.cast===3)&&picked()){const o=S.cast?nowHome():opt(curK());$('say').textContent=S.cast?nowSay(o):sayOf(curK(),o)}
  open.forEach(i=>{if($(i))$(i).open=true});scene();store();guard();if(fin()&&!REELON)Crowd.show(mine(),S.rnd);if(focus)$(focus)?.focus({preventScroll:true})}
const top=()=>{scrollTo({top:0});const h=$('panel').querySelector('h1,h2');if(!h)return;h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})};


const home9=()=>SITE||(/^https?:$/.test(location.protocol)&&window.top===window?location.origin+location.pathname:''),link9=()=>home9()&&home9()+'#'+encodeLife(mine());
const say9=()=>{const v=mine();return `${v.lead} ${v.big}. ${v.sub}입니다. 너는 얼마야?`},text=()=>[say9(),link9()].filter(Boolean).join('\n');

let card9=null;const readyCard=()=>{const v=mine();if(card9?.v===v)return card9.p;const p=makeCard(v).then(c=>{const url=c.toDataURL('image/jpeg',.9),b=atob(url.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return {url,file:new File([u],'my-life.jpg',{type:'image/jpeg'})}});p.catch(()=>{card9=null});card9={v,p};return p};
const hand=()=>matchMedia('(pointer:coarse)').matches,shareTo=async d=>{if(!navigator.share||navigator.canShare&&!navigator.canShare(d))return false;try{await navigator.share(d);return true}catch(e){return e?.name==='AbortError'}};


const share3=async(d,plan)=>{let put=0;const t=setTimeout(()=>{put=1;plan()},3000),ok=await shareTo(d);clearTimeout(t);if(put&&ok)shut();return ok||!!put};
async function send(){let r=null;try{r=await readyCard()}catch{}if(r&&hand()&&await share3({files:[r.file],text:text()},()=>sheet(r.url)))return;if(r)return sheet(r.url);return sendLink()}
async function sendLink(){const u=link9();if(!u)return sheet('');if(hand()&&await share3({url:u},()=>sheet('',u)))return;if(await copy9(u))return toast('링크를 복사했습니다');sheet('',u)}
const copy9=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{}const e=document.createElement('textarea');e.value=t;e.setAttribute('readonly','');e.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(e);e.select();e.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}e.remove();return ok};
let tt=0;function toast(t){const e=$('toast');e.textContent=t;e.className='on';clearTimeout(tt);tt=setTimeout(()=>e.className='',2200)}

const INAPP=/Instagram|KAKAOTALK|FBAN|FBAV|Threads|Line\/|NAVER\(|; wv\)/i.test(navigator.userAgent);
function sheet(img,url=link9(),lock=null){const e=$('sheet'),f=lock&&$('lock')||(inRecap()&&$('keep'))||document.activeElement;sheet.r=lock;e.classList.toggle('inapp',INAPP);e.innerHTML=`${img?`<img alt="${lock?lock.alt:say9()}"><p>그림의 글자 없는 곳을 길게 눌러 저장${INAPP?'<small>저장이 안 되면 화면을 캡처해 주십시오.</small>':''}</p>`:''}${url&&!img?'<label for="lk">길게 눌러 복사<input id="lk" readonly></label>':''}<div class="acts">${lock&&hand()?'<button id="locksend">보내기</button>':''}${img&&(!hand()||dl)?'<button id="save">그림 저장</button>':''}${url&&img&&!lock?'<button id="lcopy">링크 복사</button>':''}<button id="shut">닫기</button></div>`;if(img)e.querySelector('img').src=img;if($('lk')){$('lk').value=url;$('lk').select()}e.hidden=false;sheet.from=f;$('shut').focus({preventScroll:true})}

let lock9=null;const LOCKJS='lock.06712bcb.js',loadLock=()=>window.Lock9?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=LOCKJS;s.onload=ok;s.onerror=()=>{s.remove();no()};document.body.append(s)});
async function getLock(){const v=mine(),key=book().key+S.me,e=$('sheet'),id=getLock.id=(getLock.id||0)+1,on=()=>!e.hidden&&getLock.id===id;sheet.from=$('lock');e.classList.toggle('inapp',INAPP);e.innerHTML='<div class="wait9" role="status"><i></i><p>잠금화면을 만드는 중입니다.</p></div><div class="acts"><button id="shut">닫기</button></div>';e.hidden=false;$('shut').focus({preventScroll:true});
  try{if(lock9?.key!==key){lock9=null;await loadLock();await nap(80);if(!on())return;const r=await Lock9.make(v,on);if(!r)return;lock9={key,...r}}if(!on())return;sheet(lock9.url,link9(),{...lock9,alt:lock9.line})}catch(err){console.error(err);if(on()){shut();toast('잠금화면을 만들지 못했습니다')}}}
async function sendLock(r){if(hand()&&await shareTo({files:[r.file],text:[r.line,home9()].filter(Boolean).join('\n')}))return;/* 그림은 이미 떠 있으니 share3를 쓰지 않는다. 쓰면 3초 넘게 보다가 취소했을 때 그림이 닫힌다 */toast('그림을 길게 눌러 저장해 주십시오')}
const shut=()=>{if($('sheet').hidden)return false;$('sheet').hidden=true;$('sheet').innerHTML='';sheet.r=null;sheet.from?.focus?.({preventScroll:true});return true};

const guard=()=>{if(REELON)return;if(!menu()&&!history.state?.in)try{history.pushState({in:1},'')}catch{}};
addEventListener('popstate',()=>{if(shut())return guard();if(menu())return;inRecap()?endRecap():$('home').click();guard()});
addEventListener('hashchange',()=>{if(!menu())return;FR=readLife(location.hash);Show.end();render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shut())return;if(GA&&!GA.end&&!e.repeat&&[' ','Enter','ArrowRight'].includes(e.key)&&performance.now()-GA.at>350){e.preventDefault();return gathered()}if(!inRecap()||e.repeat||!$('sheet').hidden||Guide9.key(e))return;if(e.key==='ArrowRight')hop(1);if(e.key==='ArrowLeft')hop(-1);if(e.key===' '&&!e.target.closest('button')){e.preventDefault();RP.hold=RP.hold?0:1}});
let step9=-1e3;document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset,id=b.id;
  if(id==='snd'){Sound.flip();b.textContent=Sound.label;return}if(b.classList.contains('snd')){Sound.flip();b.innerHTML=Sound.icon();b.setAttribute('aria-label',Sound.label);return}
  if(D.pk)return choose(+D.pk);if(id==='keep')return keepNow();if(id==='unit')return reUnit();if(id==='skip')return endRecap();if(id==='start')return enter();if(id==='any')return anyOne();if(id==='replay')return recap();
  if((id==='home'&&asking()||id==='next')&&e.timeStamp-step9<300)return;/* 빠르게 두 번 누르면 한 장을 못 보고 지나갔다 */if(id==='home'||id==='next')step9=e.timeStamp;
  if(id==='home')return asking()?back():toMenu();
  if(id==='resume'){Show.end();S=saved;saved=null;render();return top()}
  if(id==='live9')return GA?.end&&performance.now()-GA.end>250?recap():0;if(id==='next')return next();if(D.sex)return +D.sex===S.me%2?0:meet(S.me^1);if(D.me)return meet(+D.me);if(D.i)return take(+D.i);
  if(id==='again'){Show.end();S={...fresh(),...keepMe(),step:0,cast:1};render();top();return greet()}
  if(id==='brag'||id==='lnk'){if(b.dataset.on)return;b.dataset.on=1;const t=setTimeout(()=>delete b.dataset.on,1500);try{await(id==='brag'?send():sendLink())}finally{clearTimeout(t);delete b.dataset.on}return}
  if(id==='pic'){try{const r=await readyCard();sheet(r.url,'',{...r,alt:say9(),line:say9()})/* 아이폰은 그림 속 큰 글자를 길게 누르면 저장 메뉴가 안 뜬다. '보내기'로도 저장할 수 있게 한다(12-29 시뮬레이터) */}catch{toast('그림을 만들지 못했습니다')}return}
  if(id==='lock')return getLock();if(id==='locksend')return sheet.r&&sendLock(sheet.r);if(id==='shut')return shut();if(id==='lcopy')return await copy9(link9())?toast('링크를 복사했습니다'):sheet('',link9());
  if(id==='save'){const r=sheet.r||await readyCard(),name=r.file.name;if(dl)try{await dl.save({filename:name,data:r.file});return}catch{return toast('그림을 길게 눌러 저장해 주십시오')}const l=document.createElement('a');l.href=r.url;l.download=name;l.click();return}
  if(PAY){if(D.keep){S.keep=S.keep===D.keep?'':D.keep;return render(id)}if(id==='openrp'||D.open){S.rp=1;render();return $('report').scrollIntoView({behavior:calm()?'auto':'smooth'})}if(id==='closerp'){S.rp=0;render();return top()}
    if(id==='ics'){const m=$('icsmsg');try{const f=new Blob([icsFile()],{type:'text/calendar'});if(dl)await dl.save({filename:'life-plan.ics',data:f});else{const l=document.createElement('a');l.href=URL.createObjectURL(f);l.download='life-plan.ics';l.click()}m.textContent='파일을 열면 캘린더 앱에 일정이 들어갑니다.'}catch{m.textContent='이 화면에서는 파일을 저장할 수 없습니다.'}return}}});
document.addEventListener('input',e=>{const t=e.target;if(t.type==='range'){S[t.id]=+t.value;if(t.id==='pay')S.got=1;$(t.id+'-o').textContent=val[t.id](S[t.id]);$(t.id+'-u').textContent=use9[t.id](S[t.id]);if(t.id==='pay'){$('nopay').checked=!S.pay;S.c={...S.c,work:S.pay?S.c.work==='none'?'emp':S.c.work:'none'}}store()}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='nopay'){S.got=1;S.pay=t.checked?0:300;S.c={...S.c,work:t.checked?'none':'emp'};return render('nopay')}if(S.step<0)return;if(S.cast&&t.id==='age')return scene();if(t.dataset.cq){S.c={...S.c,[t.dataset.cq]:t.dataset.cq==='sp'?+t.value:t.value};return render(t.id)}if(t.dataset.now){S.now=t.value;return render(t.id)}
  if(t.dataset.k){const k=t.dataset.k;S.a={...S.a,[k]:qOf(k).o[t.value].v};if(!isPair(S.a))S.a.wed='paper';return render(t.id)}if(t.type==='range')render(t.id)});
if(PAY)new ResizeObserver(drawBalance).observe($('report'));addEventListener('resize',()=>{if(has3d||HUNG)aimAt()});
window.__life={link:()=>link9(),get fr(){return FR},get S(){return S},set S(v){S=v},get R(){return RP},render,recap,turn,mine,makeCard,view:()=>mine()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({...(saved||S),ev:EVN}));

function signs(){const f='700 40px "Pretendard Variable"',t='은행이사뉴스경로당분식점마트광고';document.fonts.load(f,t).catch(()=>{})}
let more8=0;function more9(){if(more8++||!has3d)return;Scene3D.rest();signs()}

const REEL=[{me:0,now:'rent',age:31,pay:300,save:3000,a:{home:'seoul',job:'big',mate:'dual',wed:'hotel',kids:1,pet:'none',car:'sedan',old:'farm'}},{me:5,now:'parents',age:28,pay:0,save:500,a:{home:'metro',job:'none',mate:'solo',wed:'paper',kids:0,pet:'cats',car:'bus',old:'park'}},{me:4,now:'local',age:35,pay:420,save:8000,a:{home:'yard',job:'gov',mate:'single',wed:'avg',kids:5,pet:'dog',car:'used',old:'silver'}}];
async function reel9(){Scene3D.rest();signs();for(let n=0;;n=(n+1)%REEL.length){const Z=REEL[n];S={...fresh(),...Z,a:{...freshA(),...Z.a}};sync();recap();while(RP)await nap(120);await nap(4600)}}
const start=d=>{let v=d?.a?d:null;if(!v&&!REELON)try{v=JSON.parse(localStorage.getItem(KEY))}catch{}
  S=revive(v);S.step=Math.max(-1,Math.min(S.step,steps().length));S.cast=S.step===0?S.cast||0:0;S.view='';if(S.step>=0){saved=S;S={...fresh(),...keepMe()}}
  FR=REELON?null:readLife(location.hash);try{render()}catch(e){console.error(e);S=fresh();saved=null;render()}
  up9=1;if(world9)arrive();if(window.early9&&menu()&&!REELON)enter()/* 글이 다 오기 전에 누른 단추 */};

let up9=0,world9=0,late9=0;
function on9(){if(Scene3D.lost()){late9=1;return}/* 끊긴 채로는 켜지 않는다 */late9=0;made9=card9=null;/* 오려 낸 사진으로 만든 견적은 버린다 */has3d=window.__has3d=true;window.__flat=null;const c=$('stage').querySelector('canvas:not(.flat)');if(c)c.style.display='block';$('stage').querySelector('.flat')?.remove()}
function arrive(){if(no3||has3d)return;const ok=!!window.THREE&&Scene3D.init($('stage'));if(!ok){no3=true;return scene()}
  Scene3D.watch(()=>Show.place());Scene3D.ongl(onGL);Scene3D.onpic(()=>{if(asking())scene()});Scene3D.load().then(()=>{setTimeout(more9,5000);if(inRecap()&&!REELON){late9=1;return}on9();if(REELON)return reel9();if(fin())return render();scene();if(S.cast===1)greet()})}

window.on3d=(ok=1)=>{if(ok){world9=1;if(up9)arrive()}else if(!has3d&&!no3){no3=true;if(up9)scene()}};
hot?.ready?hot.ready(start):start(hot?.data??{});
window.claude?.use?.('downloads').then(d=>{dl=d}).catch(()=>{});
}
