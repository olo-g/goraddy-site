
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
 {v:'mars',far:1,t:'화성 집',s:'마당이 넓습니다. 나가려면 우주복을 입어야 합니다.',c:1340000000,own:1,cap:1}]},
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
 {v:'villa',t:'별장과 주치의',s:'감기만 걸려도 의사가 집으로 옵니다.',c:200000,m:2500}]}
];

const NOWHOMES=[
 {v:'parents',t:'부모님 집',s:'월세는 없습니다. 대신 결혼은 언제 하냐고 물어보십니다.',has:0},
 {v:'gosi',t:'고시원',s:'누우면 발이 책상 밑으로 들어갑니다.',has:0},
 {v:'base',t:'반지하 월세',s:'창밖으로 신발이 지나갑니다.',has:500},
 {v:'rent',t:'원룸 월세',s:'침대에서 냉장고 문이 열립니다.',has:1000},
 {v:'jeonse',t:'아파트 전세',s:'2년마다 집주인 전화를 기다립니다.',has:40000},
 {v:'local',t:'이미 내 집 아파트',s:'방이 세 개입니다. 놀러 올 친구는 전부 서울에 있습니다.',has:40000,own:1}];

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
const nowList=()=>NOWHOMES;


const genOf=o=>o.g||(o.far?1:0);
const evn=g=>[...JSON.stringify([4,Q.map(q=>[q.k,q.o.filter(o=>genOf(o)<=g).map(o=>o.v)])])].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7),EVN=evn(2),EVN1=evn(1),EVN0=evn(0);// 고른 것을 이름(v)으로 적어 두어서 그대로 이어 간다
function revive(v){if(!v||typeof v!=='object'||!v.a)return fresh();const n=(x,d)=>Number.isFinite(x)?x:d,f=fresh(),keep={age:Math.max(20,Math.min(60,n(v.age,f.age))),pay:Math.max(0,n(v.pay,f.pay)),save:Math.max(0,n(v.save,f.save)),me:Math.max(0,Math.min(7,n(v.me,0)|0)),now:NOWHOMES.some(o=>o.v===v.now)?v.now:f.now,got:v.got??(v.pay!=null&&v.pay!==f.pay||v.step>0&&v.step<steps().length)?1:0/* got이 없던 때의 기록 */};
  if(![EVN,EVN1,EVN0].includes(v.ev))return {...f,...keep};return {...f,...v,...keep,a:{...freshA(),...v.a},c:{...freshC(),...v.c},done:v.done||{},hist:v.hist||[],u:typeof UNITS!=='undefined'&&unitOf(v.u)?v.u:'',uh:Array.isArray(v.uh)?v.uh.filter(k=>unitOf(k)).slice(-8):[]}}

;




const IN=k=>S.now===k,TINY=()=>['gosi','base','rent'].includes(S.now),HUGE=a=>['pent','mansion'].includes(a.home),FOLKS=a=>1+(isPair(a)?1:0)+a.kids;
const RX=[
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
['job',a=>IN('parents')&&a.job==='none','부모님이 출근하실 때 아직 자고 있습니다.'],
['job',a=>HUGE(a)&&a.job==='alba','그 집에서 편의점으로 출근합니다. 이웃들은 점주인 줄 압니다.'],
['job',a=>HUGE(a)&&a.job==='none','이런 집에 살면 백수라고 안 부릅니다. 투자자라고 부릅니다.'],
['mate',a=>a.mate==='cyborg'&&IN('gosi'),'콘센트가 하나라서 휴대폰과 번갈아 충전합니다.'],
['mate',a=>a.mate==='cyborg'&&IN('parents'),'어머니가 밥을 두 그릇 차리셨습니다. 아직 말씀을 못 드렸습니다.'],
['mate',a=>a.mate==='heir'&&a.job==='none','드라마에서 많이 본 조합입니다.'],
['mate',a=>a.mate==='heir'&&IN('gosi'),'방을 보더니 여기가 신발장이냐고 물었습니다.'],
['mate',a=>a.mate==='dual'&&a.job==='none','한 명은 출근하고 한 명은 배웅합니다.'],
['mate',a=>IN('parents')&&isPair(a),'신혼집이 부모님 집입니다. 배우자에게는 시댁이거나 처가입니다.'],
['mate',a=>IN('parents')&&a.mate==='friends','친구 둘이 온다고 부모님께는 아직 말씀 안 드렸습니다.'],
['mate',a=>TINY(a)&&a.mate==='friends','셋이 누우면 화장실 갈 때 한 명을 밟습니다.'],
['mate',a=>HUGE(a)&&['landlord','heir'].includes(a.mate),'집도 있고 배우자도 부자입니다. 더 고를 것이 없습니다.'],
['wed',a=>IN('parents')&&['hotel','top'].includes(a.wed),'결혼식은 호텔에서 하고 신혼집은 부모님 집입니다.'],
['wed',a=>HUGE(a)&&a.wed==='paper','이런 집에 살면서 혼인신고만 합니다. 부자는 이렇게 됩니다.'],
['wed',a=>a.mate==='landlord'&&a.wed==='hotel','건물이 있는데 식장을 따로 빌렸습니다.'],
['wed',a=>a.mate==='heir'&&a.wed==='paper','사돈댁에서 전화가 계속 옵니다.'],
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
['car',a=>a.kids>=2&&a.car==='bike','앞에 하나, 뒤에 하나 태우고 달립니다.'],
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
home:{gosi:['me. 누우면 발이 벽에 닿네.','off. 저기요, 조용히 좀 해 주세요.'],base:['me. 지금 밤이야?','off. 아니요, 오후 두 시예요.'],parents:['me~ 엄마, 나 왔어.','off. 언제 나간다고 했지?'],rent:['me~ 그래도 내 방이다.','off. 옆집인데요, 소리가 다 들려요.'],local:['me. 다들 언제 놀러 올래?','off. 서울 올라오면 연락해.'],jeonse:['me. 벌써 2년이 됐어?','off. 보증금 5천만 원 올릴게요.'],
 yard:['me~ 상추가 잘 자랐네.','off. 어제 고라니가 먹던데요.'],jeju:['me~ 창문 열면 바다야.','off. 나 이번 주말에 가도 돼?'],metro:['me~ 새집 냄새 난다.','off. 회사까지는 얼마나 걸려?'],hanok:['me. 저기, 여기 집인데요.','man. 사진 한 장만 찍을게요.'],shoph:['me~ 나도 이제 건물주다.','off. 사장님, 화장실 물 새요.'],seoul:['me. 이게 서울 평균이라고요?','boss. 네, 대출 상담은 이쪽입니다.'],city:['me~ 이제 밤에 뛰어도 된다.','off. 감이 담 밖으로 떨어졌어요.'],river:['me~ 집에서 한강이 보여.','off. 저 다리는 이름이 뭐야?'],pangyo:['me~ 집 안에 마당이 있어.','off. 유리창은 누가 닦아?'],gang:['me. 녹물이 나오는데요.','off. 그래서 비싼 거예요.'],pent:['me~ 여기서 불꽃축제가 다 보여.','off. 우리 친척인 거 알지?'],mansion:['me. 현관까지 멀어요?','staff. 차로 모시겠습니다.'],deep:['me~ 택배는 문 앞에 두세요.','off. 문 앞이 바다인데요.'],mind:['me~ 여기서는 내가 집주인이야.','off. 밥은 먹고 누워 있는 거지?'],mars:['me. 치킨 배달되나요?','off. 네. 일곱 달 걸려요.']},
job:{none:['me. 내일부터 출근 안 해요.','mom. 회사에서 잘렸니?'],alba:['me. 봉투 필요하세요?','co. 아니요. 아, 주세요.'],small:['me. 저 먼저 퇴근하겠습니다.','boss~ 벌써? 우린 가족이잖아.'],gov:['me. 그건 옆 창구입니다.','man. 옆에서 여기로 가래요.'],rider:['me. 문 앞에 두고 갑니다.','man. 벨 누르지 말라고 썼는데요.'],shop:['me~ 어서 오세요. 첫 손님이세요.','mom~ 엄마야.'],big:['me. 엄마, 나 붙었어.','mom~ 이모한테 벌써 말했다.'],doc:['me. 그냥 감기입니다.','old. 인터넷에는 큰 병이라던데요.'],tuber:['me~ 오늘은 먹방입니다.','co. 식었어요. 다시 찍을게요.'],land:['me~ 월세 들어왔다.','co. 사장님, 천장에서 물 새요.'],chair:['me. 내 농담이 재미없었나?','staff~ 아닙니다, 회장님. 하하.'],paint:['me~ 하얀 캔버스가 제일 좋아.','mom. 그럼 아직 안 그린 거니?'],singer:['me~ 한 곡만 더 할게요.','man. 세 곡 전에도 그러셨어요.'],farmer:['me~ 토마토가 빨개졌다.','old. 새가 먼저 알더라.'],toon:['me. 오늘은 배경만 그리면 돼.','co. 배경이 전쟁터인데요.'],astro:['me. 엄마, 나 내일 우주 가.','mom. 겉옷 챙겨라. 춥다.']},
mate:{solo:['me. 치킨 한 마리 주세요.','off. 젓가락은 몇 개 드릴까요?'],friends:['me. 오늘 설거지 누구야?','f. 어제는 내가 했어.'],ai:['me~ 오늘 힘들었어.','mate~ 고생했어. 결제일은 25일이야.'],cyborg:['me. 내 말 듣고 있어?','mate. 잠깐만, 업데이트 중이야.'],single:['me~ 나만 믿어.','mate~ 믿지. 근데 카드값 봤어?'],dual:['me~ 우리 월급날이 두 번이야.','mate. 카드값 나가는 날도 두 번이야.'],landlord:['me~ 첫눈에 반했어요.','mate. 저한테요, 건물한테요?'],heir:['me~ 여기 떡볶이 맛있어.','mate. 이건 어떻게 먹는 거야?']},
wed:{paper:['me. 벌써 끝났어?','mate~ 응. 국밥 먹으러 가자.'],small:['me. 작게 하기로 했잖아.','mate. 이게 작게 한 거래.'],avg:['me~ 와 주셔서 감사합니다.','off. 뷔페는 몇 층이에요?'],hotel:['me. 이 꽃은 다 어떻게 해?','mate~ 이모들이 벌써 챙기셨어.'],top:['me. 저분은 누구야?','mate. 나도 몰라. 일단 웃어.']},
kids:{0:['me~ 주말에는 늦잠 자야지.','off. 손주는 언제 보여 줄 거니?'],1:['me~ 눈이 나를 닮았네.','off. 아니다, 우리 집 얼굴이다.'],2:['kid. 쟤가 먼저 그랬어.','kid2. 아니야, 쟤가 먼저야.'],3:['me. 꽃병 누가 깼어?','kid. 우리 아니야.'],5:['off~ 애국자시네요.','me. 그 말 오늘만 세 번째예요.']},
pet:{none:['me. 고양이 영상이나 봐야지.'],turtle:['me. 너는 몇 살까지 사니?','pet. 너보다는 오래.'],cat:['me~ 비싼 캣타워 사 왔어.','pet. 나는 상자가 좋은데.'],dog:['me. 비 오는데 꼭 나가야 돼?','pet! 산책!'],both:['me. 둘이 사이좋게 지내.','pet. 쟤는 언제 가?'],cats:['me. 내 자리는 어디야?','pet. 바닥.'],horse:['me~ 같이 엘리베이터 타자.','off. 저는 다음 거 탈게요.']},
car:{bus:['me. 저 이번에 내려요.','off. 저도 내려요.'],bike:['me~ 차 안 막히고 좋네.','off. 잠시만요, 지나갈게요.'],used:['me. 에어컨 켜니까 안 올라가네.','off. 뒤차인데요, 먼저 갈게요.'],sedan:['me~ 새 차 냄새 난다.','off. 비닐은 언제 뜯을 거야?'],sport:['me. 지금 시속 몇이야?','off. 20이요. 자전거가 앞질렀어요.'],driver:['me. 오늘 길이 막히네요.','car. 네, 한숨 주무세요.'],yacht:['me* 멀미 나.','off. 아직 출발 안 했습니다.'],jet:['me. 늦어서 죄송해요.','off. 괜찮습니다. 사장님 비행기예요.']},
live:{85:['me~ 이만하면 많이 살았지.','off. 요즘은 다들 그만큼 살아요.'],100:['me. 생일 초가 몇 개야?','off. 케이크가 안 보여요.'],120:['me. 막내가 몇 살이더라?','off. 올해 여든이요.'],1000:['me. 주민등록증 사진이 900년 됐어.','off. 본인 맞으세요?'],150:['me. 나 젊을 때는 말이야.','off. 본 사람이 아무도 없어요.']},
old:{farm:['me~ 상추 좀 가져가.','old. 어제도 줬잖아.'],park:['me. 한 수만 물러 줘.','old. 아까도 물러 줬어.'],robot:['me. 내가 이 얘기 했나?','robot. 네, 오늘 네 번째입니다.'],silver:['me. 반장은 누가 됐어?','old. 투표 다시 하자던데.'],cruise:['me. 오늘이 무슨 요일이지?','old~ 몰라. 밥 먹으러 가자.'],villa:['me. 라면 하나만 먹을까?','old. 의사 선생님이 보고 계셔.']}};
const talkOf=(k,v,now)=>TALK[k]?.[v]||(k==='home'?[now?'me. 지금은 여기 살아요.':'me~ 여기서 살고 싶다.']:[]);

const SHOUT={
home:{gosi:'me! 아야! 또 발 찧었다!',base:'me! 앗! 벌레다!',parents:'off! 밥 먹어라!!',rent:'me! 독립이다!!',local:'me! 내 집이다!!',jeonse:'me! 5천을 더요?!',yard:'me! 아뿔싸! 고라니다!',jeju:'me! 바다다!!',metro:'me! 아뿔싸! 막차 놓쳤다!',hanok:'me! 쿵! 또 문틀에 박았다!',shoph:'me! 월세 들어왔다!!',seoul:'me! 얼마라고요?!',city:'me! 이제 뛰어도 된다!!',river:'me! 한강이다!!',pangyo:'me! 쿵! 유리였네!',gang:'me! 아뿔싸! 녹물이다!',pent:'me! 귀가 먹먹하다!!',mansion:'me! 아뿔싸! 길 잃었다!',deep:'me! 아뿔싸! 창문 열 뻔했다!',mind:'me! 앗! 나도 복근이 있다!',mars:'me! 아뿔싸! 막차가 2년 뒤다!'},
job:{none:'me! 월요일인데 늦잠이다!!',alba:'me! 어서 오세요!!',small:'me! 아뿔싸! 오늘도 회식!',gov:'me! 합격이다!!',rider:'me! 아뿔싸! 옆 동이었네!',shop:'me! 첫 손님이다!!',big:'me! 붙었다!!',doc:'me! 다음 분!!',tuber:'me! 아뿔싸! 녹화 안 눌렀다!',land:'me! 월세 들어왔다!!',chair:'staff! 회장님 오십니다!!',paint:'me! 빨간 스티커 붙었다!!',singer:'me! 앙코르다!!',farmer:'me! 풍년이다!!',toon:'me! 아뿔싸! 오늘이 마감!',astro:'me! 지구가 둥글다!!'},
mate:{solo:'me! 닭 다리 두 개 다 내 거!!',friends:'f! 오늘 설거지 누구야!!',ai:'me! 아뿔싸! 배터리 1퍼센트!',cyborg:'me! 업데이트가 세 시간?!',single:'me! 아뿔싸! 카드값!',dual:'me! 월급날이다!!',landlord:'me! 첫눈에 반했다!!',heir:'me! 이 차가 네 차라고?!'},
wed:{paper:'me! 끝났다! 국밥 먹자!',small:'me! 아뿔싸! 이모를 안 불렀다!',avg:'me! 아뿔싸! 반지 어디 갔지?',hotel:'me! 밥값이 얼마라고요?!',top:'me! 아뿔싸! 내 자리가 없다!'},
kids:{0:'me! 늦잠이다!!',1:'me! 웃었다!!',2:'kid! 내 거야!!',3:'me! 셋 다 어디 갔지?!',5:'me! 아뿔싸! 이름이 헷갈린다!'},
pet:{none:'me! 털이 없다!!',turtle:'me! 앗! 움직였다!',cat:'me! 아뿔싸! 소파!',dog:'pet! 산책!!',both:'me! 앗! 둘이 친해졌다!',cats:'me! 아뿔싸! 내 자리!',horse:'me! 문이 작다!!'},
car:{bus:'me! 아뿔싸! 반대로 탔다!',bike:'me! 아뿔싸! 오르막이다!',used:'me! 앗! 문짝!',sedan:'me! 아뿔싸! 벌써 긁었다!',sport:'me! 아뿔싸! 방지턱!',driver:'me! 앗! 졸았다!',yacht:'me! 아뿔싸! 닻을 안 올렸다!',jet:'me! 아뿔싸! 여권!'},
live:{85:'me! 아직 멀었다!!',100:'me! 앗! 초가 케이크보다 많다!',120:'me! 칠순이 반환점이다!!',1000:'me! 아뿔싸! 띠를 까먹었다!',150:'me! 아뿔싸! 띠를 까먹었다!'},
old:{farm:'me! 고라니다!!',park:'old! 장군이요!!',robot:'me! 앗! 깜짝이야!',silver:'me! 아뿔싸! 밥시간이다!',cruise:'me! 아뿔싸! 배 떠났다!',villa:'me! 아뿔싸! 라면 들켰다!'}};

let form9='';const mixOf=(k,v,L)=>{const F=[L.length>1&&'duo',SHOUT[k]?.[v]&&'yell',L.length&&'one'].filter(f=>f&&f!==form9);form9=F[Math.random()*F.length|0]||'one';return form9==='yell'?[SHOUT[k][v]]:form9==='one'?L.slice(0,1):L};

const TYPE9=['한방파','욜로파','신중파','저축파','눈치파','느긋파','친절파','깜빡파'];
const HELLO=['me~ 인생은 한 방이지.','me~ 일단 놀고 생각하자.','me. 비 온다고 해서요.','me. 저금은 조금 했어요.','me. 저요?','me~ 천천히 해요.','me. 뭐 드시겠어요?','me. 열쇠를 어디 뒀더라.'];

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

const mom9=(me,y)=>face9(me,y)==='mom'?'p2m':'mom';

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

;


const Scene3D=(()=>{
const T=window.THREE;if(T){T.ColorManagement.legacyMode=false;T.ColorManagement.enabled=true}
let ren,scene,cam,root,sun,amb,host,parts={},yaw=0,vel=0,drag=null,seen=true,still=false;
const G=new Map(),MT=new Map(),geo=(k,f)=>{if(!G.has(k))G.set(k,f());return G.get(k)};

const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function tex(draw,n=256){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n,rnd(77));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
const grain=()=>geo('grain',()=>tex((x,n,r)=>{x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<190;i++){const y=r()*n,a=r()*5,p=r()*6;x.strokeStyle=`rgba(120,82,40,${.03+r()*.13})`;x.lineWidth=.4+r()*1.5;x.beginPath();for(let k=0;k<=n;k+=16)x.lineTo(k,y+Math.sin(k/n*6.283+p)*a);x.stroke()}},512));
const brickT=()=>geo('brick',()=>tex((x,n,r)=>{x.fillStyle='#bdbdb9';x.fillRect(0,0,n,n);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){const v=205+r()*50|0;x.fillStyle=`rgb(${v},${v},${v-2})`;x.fillRect(i*32+(j%2)*16+1,j*16+1,30,14)}}));
const MAT={white:{color:'#efeeea'},ceil:{color:'#f3f2ef'},wood:{color:'#d2b48c',map:grain,s:.6},mine:{color:'#c9a679',map:grain,s:.6},walnut:{color:'#a98764',map:grain,s:.8},conc:{color:'#dcdad4'},grey:{color:'#c3c5c4'},paper:{color:'#dedbd2'},dark:{color:'#5b6063'},black:{color:'#6d7a80',roughness:.3},red:{color:'#b8493a',roughness:.3},body:{color:'#e6e6e2',roughness:.25},brick:{color:'#cfa898',map:brickT,s:.42},tile:{color:'#8b9194'},
 street:{color:'#bdbdb9',roughness:1},field:{color:'#a3ad94',roughness:1},sand:{color:'#cbc4b5',roughness:1},hill:{color:'#aab39d',roughness:1},sea:{color:'#7fa9b8',roughness:.5},water:{color:'#a9c6cc',roughness:.15},ice:{color:'#c3d3da',roughness:.25},
 glass:{color:'#a9bcc0',opacity:.26,roughness:.03,metalness:.1},acryl:{color:'#bfd3da',opacity:.38,roughness:.05},dome:{color:'#d7eaf0',opacity:.13,roughness:.08},lamp:{color:'#fffaf0',emissive:'#fff1d6',emissiveIntensity:.3},gold:{color:'#d2ab55',metalness:.5,roughness:.35},brass:{color:'#b8924c',metalness:.6,roughness:.35}};

const soft=h=>{const c=new T.Color(h),q={};c.convertLinearToSRGB();c.getHSL(q);const k=c.setHSL(q.h,q.s*.8,.13+q.l*.8);return '#'+c.getHexString(T.LinearSRGBColorSpace)};


const RV={value:-1},FO={value:0},NOINK={value:0},LEFT=.5,INKS={},PINK={},FLOOR=['street','field','sand','hill','sea','water','ice'];
function pale(m,floor,ik=NOINK){m.onBeforeCompile=q=>{q.uniforms.RV=RV;q.uniforms.INK=ik;q.uniforms.FO=FO;const put=(a,b)=>{q.fragmentShader=q.fragmentShader.replace(`#include <${a}>`,`#include <${a}>\n${b}`)};
  q.fragmentShader='uniform float RV,FO,INK;\n'+q.fragmentShader;
  put('color_fragment',`float PW=step(RV,gl_FragCoord.x)*(1.-INK);diffuseColor.rgb=mix(diffuseColor.rgb,${floor?'vec3(FLOORW)':'vec3(.80,.812,.83)*(.64+.36*sqrt(dot(diffuseColor.rgb,vec3(.3,.59,.11))))'},PW);`.replace('FLOORW','.80,.812,.83'));
  put('metalnessmap_fragment','metalnessFactor*=1.-PW;');put('emissivemap_fragment','totalEmissiveRadiance*=1.-PW;');
  q.fragmentShader=q.fragmentShader.replace('#include <fog_fragment>',`vec4 G0=gl_FragColor;\n#include <fog_fragment>\n${floor?'gl_FragColor.rgb=mix(diffuseColor.rgb*vec3(2.5,2.36,2.2),gl_FragColor.rgb,smoothstep(5.4,8.4,(vFogDepth-FO)));':''}if(PW>0.){vec4 G1=gl_FragColor;gl_FragColor=G0;float k=${floor?'(1.-smoothstep(10.,26.,(vFogDepth-FO)))*smoothstep(5.4,8.,(vFogDepth-FO))':'1.-smoothstep(14.,62.,(vFogDepth-FO))'};gl_FragColor.rgb=mix(vec3(${floor?'.60':'.69+.33*max(normal.z,0.)+.24*max(normal.y,0.)'}),gl_FragColor.rgb*vec3(.955,1.,1.05)*${floor?'.70':'1.06'},${floor?'.8':'.58'});gl_FragColor*=k;gl_FragColor=mix(G1,gl_FragColor,PW);}`)};
  m.customProgramCacheKey=()=>floor?'floor':'solid'}

const OWN=new Map(),own=(m,g)=>{const k=g+m.uuid;if(!OWN.has(k)){const c=m.clone();INKS[g]=INKS[g]||{value:0};if(m.userData.leaf)leaf(c,INKS[g]);else pale(c,m.userData.floor,INKS[g]);OWN.set(k,c)}return OWN.get(k)};
const mat=c=>{if(!MAT[c]&&!/^=/.test(c)&&!MT.has(c))MAT[c]={color:soft(c)};if(!MT.has(c)){const {map,s,...q}=MAT[c]||{color:c},m=new T.MeshStandardMaterial({roughness:.86,envMapIntensity:.25,metalness:0,...q,transparent:!!q.opacity});if(map)m.map=map();if(q.opacity)m.depthWrite=false;m.userData={s:s||1,glow:q.emissiveIntensity,floor:FLOOR.includes(c)};pale(m,FLOOR.includes(c));MT.set(c,m)}return MT.get(c)};

const grp=(...a)=>{const g=new T.Group(),f=l=>{for(const o of l)if(Array.isArray(o))f(o);else if(o&&o.isObject3D)g.add(o)};f(a);return g};
const put=(g,...a)=>{for(const o of [...grp(...a).children])g.add(o);return g};

const PIC={};

const GET={},MISS=new Set();let onpic=null;
const load1=k=>GET[k]||(GET[k]=new Promise(ok=>{const [f,h]=CAST[k],im=new Image();im.onload=()=>{const pic=k==='horse'?UNRIDE(im):im,t=new T.Texture(pic);t.encoding=T.sRGBEncoding;t.anisotropy=8;t.needsUpdate=true;PIC[k]={t,h,r:pic.width/pic.height,im:pic};soaking.push(t);ok();let hit=0;for(const n in parts)if(parts[n].miss?.includes(k)){parts[n].sig='~';hit=1}if(hit)onpic?.()};let n=0;im.onerror=()=>++n<5?setTimeout(()=>{im.src='cut/'+f+'.webp?r='+n},400*n):ok();im.src='cut/'+f+'.webp'}));
const load=()=>load1('p1y').then(()=>{try{warm()}catch(e){console.warn(e)}});
const rest=async()=>{const L=Object.keys(CAST).sort((a,b)=>/^(tree|pine|divi|horse|both)/.test(a)-/^(tree|pine|divi|horse|both)/.test(b));for(let i=0;i<L.length;i+=3)await Promise.all(L.slice(i,i+3).map(load1))};
function leaf(m,ik=NOINK){m.onBeforeCompile=s=>{s.uniforms.RV=RV;s.uniforms.INK=ik;s.fragmentShader='uniform float RV,INK;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(L)*vec3(1.,1.,.94),diffuseColor.rgb,.62);if(gl_FragCoord.x>RV)diffuseColor.rgb=mix(vec3(.55,.61,.69)+.25*L,diffuseColor.rgb,INK);}`)};m.customProgramCacheKey=()=>'t'}

const UNRIDE=im=>{const c=document.createElement('canvas');c.width=618;c.height=722;const x=c.getContext('2d'),P=(L,d)=>{x.beginPath();L.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a,b-100));if(d)x.closePath()};x.drawImage(im,0,-100);
 x.globalCompositeOperation='destination-out';P([[262,0],[262,246],[288,268],[318,306],[372,322],[430,322],[500,328],[545,346],[580,372],[618,372],[618,0]],1);x.fill();x.globalCompositeOperation='source-over';
 const B=()=>{x.beginPath();x.moveTo(284,164);x.quadraticCurveTo(315,212,372,219);x.quadraticCurveTo(470,214,552,250);x.quadraticCurveTo(562,300,540,372);x.quadraticCurveTo(490,430,440,452);x.quadraticCurveTo(395,462,352,452);x.quadraticCurveTo(300,340,284,164);x.closePath()};
 x.save();B();x.clip();x.fillStyle='#8a4a3c';x.fillRect(0,0,618,722);for(const [y,h,k] of [[250,12,'#d9c9a4'],[272,5,'#d9c9a4'],[330,26,'#5d6f64'],[366,6,'#d9c9a4'],[420,14,'#d9c9a4']]){x.strokeStyle=k;x.lineWidth=h;x.beginPath();x.moveTo(280,y);x.quadraticCurveTo(410,y+52,570,y-8);x.stroke()}
 const g=x.createLinearGradient(290,0,560,0);g.addColorStop(0,'#0007');g.addColorStop(.3,'#0000');g.addColorStop(.75,'#0001');g.addColorStop(1,'#0007');x.fillStyle=g;x.fillRect(0,0,618,722);const q=x.createLinearGradient(0,190,0,460);q.addColorStop(0,'#fff2');q.addColorStop(.4,'#0000');q.addColorStop(1,'#0008');x.fillStyle=q;x.fillRect(0,0,618,722);x.restore();return c};

const HX={horse:-.37,waiter:.146,robot:.12,dance:-.24,bench:-.08,p1y:.03,p1o:-.04,p1t:-.06,p2k:.06,p3y:.047,p3m:.035,p4y:.028,p4o:-.035,farm:.046,rich:.022};
const BIG=1.04; // 사진 배우는 세트보다 조금 크게 붙인다
function cut(k,h,flip){const p=PIC[k];if(!p){if(CAST[k]){MISS.add(k);load1(k)}return grp()}h=(h||p.h)*(/^(tree|pine)/.test(k)?1:BIG);const g=geo('pl',()=>{const q=new T.PlaneGeometry(1,1).translate(0,.5,0);for(let i=0;i<4;i++)q.attributes.normal.setXYZ(i,-.3,.62,.72);return q}),mk='cut'+k;if(!MT.has(mk)){const m=new T.MeshLambertMaterial({map:p.t,alphaTest:.5,side:T.DoubleSide,color:'#ffffff'});m.userData={s:1};if(/^(tree|pine|divi)/.test(k)){m.userData.leaf=1;leaf(m)}else m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));vec3 q=mix(vec3(L),diffuseColor.rgb,.88);diffuseColor.rgb=q*.95+.012;}`).replace(/}\s*$/,'gl_FragColor.a=1.06;}')};if(!m.userData.leaf)m.customProgramCacheKey=()=>'p';MT.set(mk,m);const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:p.t,alphaTest:.5,side:T.DoubleSide});MT.set(mk+'d',d)}
  const m=new T.Mesh(g,MT.get(mk));m.scale.set(h*p.r*(flip?-1:1),h,1);m.userData={keep:1,cut:mk+'d',hx:HX[k]||0};return m}
const at=(o,x=0,y=0,z=0,r=0,s)=>{o.position.set(x,y,z);o.rotation.y=r;if(s)o.scale.setScalar(s);return o};
const M=(g,c,x=0,y=0,z=0)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);return m};
const rot=(o,x,y,z)=>{o.rotation.set(x,y,z);return o};
const B=(w,h,d,c,x=0,y=0,z=0)=>{const m=M(geo('box',()=>new T.BoxGeometry(1,1,1)),c,x,y+h/2,z);m.scale.set(w,h,d);return m}; // y는 바닥
const C=(r0,r1,h,c,x=0,y=0,z=0,n=20)=>M(geo(`c${r0},${r1},${h},${n}`,()=>new T.CylinderGeometry(r1,r0,h,n)),c,x,y+h/2,z); // r0 아래
const S=(r,c,x=0,y=0,z=0,k=[1,1,1])=>{const m=M(geo('sph',()=>new T.SphereGeometry(1,18,12)),c,x,y,z);m.scale.set(r*k[0],r*k[1],r*k[2]);return m};
const E=(k,pts,d,c,x=0,y=0,z=0,bv=0)=>M(geo('e'+k,()=>{const g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:d,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:3});g.translate(0,0,-d/2);return g}),c,x,y,z);
const V=(...a)=>new T.Vector3(...a);
const limb=(a,b,r0,r1,c,n=10)=>{const A=V(...a),D=V(...b).sub(A),L=D.length(),m=M(geo(`l${r0},${r1},${L.toFixed(3)},${n}`,()=>new T.CylinderGeometry(r1,r0,L,n)),c);m.position.copy(A).addScaledVector(D,.5);m.quaternion.setFromUnitVectors(V(0,1,0),D.normalize());return m};
const loft=(k,rows,c,n=18)=>M(geo('loft'+k,()=>{const p=[],ix=[];rows=[rows[0],...rows,rows[rows.length-1]];rows.forEach(([y,rx,rz,ox=0,oz=0])=>{for(let i=0;i<n;i++){const t=i/n*6.28319;p.push(ox+Math.sin(t)*rx,y,oz+Math.cos(t)*rz)}});for(let r=0;r<rows.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
  for(const [r,f] of [[0,1],[rows.length-1,0]]){const q=p.length/3;p.push(rows[r][3]||0,rows[r][0],rows[r][4]||0);for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;f?ix.push(q,b,a):ix.push(q,a,b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}),c);

const tree=(x,z,H=3.5,l,seed=1)=>at(cut(seed%2?'tree1':'tree2',H*1.3,seed%4>1),x,0,z);
const pine=(x,z,H=3)=>at(cut('pine',H*1.15,x>0),x,0,z);
const F={
 bed:(c='#c9b49a',w=1.4)=>grp(B(w,.28,2,'wood'),B(w-.06,.16,1.94,'white',0,.28,0),B(w,.09,1.3,c,0,.42,.33),B(w*.72,.1,.34,'white',0,.44,-.72)),
 sofa:(c='#8c8f8a')=>grp(B(1.9,.4,.8,c),B(1.9,.42,.2,c,0,.4,-.3),[-1,1].map(s=>B(.18,.2,.8,c,s*.86,.4,0))),
 table:(w=1.4,d=.8)=>grp(B(w,.05,d,'wood',0,.7,0),[-1,1].flatMap(a=>[-1,1].map(b=>B(.05,.7,.05,'wood',a*(w/2-.06),0,b*(d/2-.06))))),
 chair:(c='wood')=>grp(B(.42,.04,.42,c,0,.43,0),B(.42,.45,.035,c,0,.47,-.2),[-1,1].flatMap(a=>[-1,1].map(b=>B(.035,.43,.035,c,a*.18,0,b*.18)))),
 shelf:(w=1,h=1.9)=>grp(B(w,.03,.3,'wood',0,h,0),B(.03,h,.3,'wood',-w/2,0,0),B(.03,h,.3,'wood',w/2,0,0),B(w,h,.02,'wood',0,0,-.14),[.35,.8,1.25,1.6].filter(y=>y<h).map((y,j)=>[B(w,.025,.28,'wood',0,y,0),[0,1,2,3,4].map(i=>B(.05,.2+(i*j)%3*.03,.18,['#8a4434','#46566b','#b98a35','#6d7a5f','#d6cfc2'][(i+j)%5],-w*.36+i*.075,y+.025,0))])),
 kitchen:(w=2)=>grp(B(w,.85,.6,'white'),B(w,.04,.62,'dark',0,.85,0),B(w*.7,.55,.34,'white',-w*.12,1.5,-.12),B(.6,1.8,.62,'grey',w/2+.32,0,0)),
 desk:()=>grp(B(1.1,.04,.55,'wood',0,.72,0),B(.04,.72,.5,'wood',-.5,0,0),B(.04,.72,.5,'wood',.5,0,0),B(.5,.32,.03,'dark',0,.86,-.12),B(.06,.1,.06,'dark',0,.76,-.12),at(F.chair('#4c4b49'),0,0,.5,3.14)),
 lamp:()=>grp(C(.13,.13,.02,'dark'),C(.012,.012,1.45,'dark'),C(.2,.12,.24,'lamp',0,1.45,0)),
 boxes:()=>grp([[0,0,0],[.55,0,.1],[.1,.42,.02],[-.55,0,.15],[.5,.42,.1]].map(([x,y,z],i)=>grp(B(.5,.42,.42,'#bd9566',x,y,z),B(.07,.425,.425,'#d8c39d',x,y,z)))),
 plant:()=>grp(C(.13,.16,.28,'white'),Array.from({length:9},(_,i)=>limb([0,.28,0],[Math.cos(i*2.4)*.26,.62+i%3*.17,Math.sin(i*2.4)*.26],.02,.045,'#6f8060',5)))
};

const BULB=[],glow=(x,y,z,I=1,d=6)=>{const l=new T.Object3D();l.position.set(x,y,z);l.userData={keep:1,I,d};return l};

const mass=(w,n,d,x,z,c='white',fh=3)=>grp(Array.from({length:n},(_,i)=>[[-.3,0,.3].map(k=>[B(w*.2,1.5,.05,'black',x+w*k,i*fh+.75,z+d/2),B(w*.2+.12,.07,.12,'white',x+w*k,i*fh+.66,z+d/2)]),[-.25,.25].map(k=>[B(.05,1.5,d*.24,'black',x+w/2,i*fh+.75,z+d*k),B(.05,1.5,d*.24,'black',x-w/2,i*fh+.75,z+d*k)]),B(w,fh-.1,d,'white',x,i*fh,z),B(w-.12,.1,d-.12,'grey',x,i*fh+fh-.1,z)]),B(w*.4,1.1,d*.45,'white',x,n*fh,z));


const ROOMS={gosi:[2.3,3,2.35,.55,.6,'grey'],base:[4.2,3.4,2.25,1.7,.42,'paper'],parents:[5,3.6,2.4,1.5,1.2,'mine'],rent:[4,3.4,2.4,1.3,1.2,'mine'],local:[6.4,4,2.6,3,1.9,'mine'],yard:[6.8,4,2.9,4.6,2.4,'wood'],metro:[6,4,2.5,2.8,1.8,'mine'],jeju:[6.4,4,2.8,5,2.3,'conc'],seoul:[5.6,3.8,2.5,2.6,1.7,'mine'],hanok:[6.6,3.8,2.6,3.6,2.1,'wood'],pent:[9,4.6,3.4,8,2.9,'conc'],mansion:[10.5,5,4,7,3.3,'conc'],jeonse:[5.6,3.8,2.5,2.6,1.7,'mine'],shoph:[5.6,3.8,2.6,2.4,1.5,'conc'],city:[6.4,4,2.7,2.2,1.5,'wood'],river:[6.4,4,2.7,5.7,2.45,'mine'],pangyo:[7.4,4.4,4.6,4.6,3.6,'conc'],gang:[5.6,3.8,2.4,2.6,1.4,'mine'],van:[6,2.2,2.3,2,.8,'mine'],deep:[6.4,4,2.7,5.6,2.3,'conc'],mind:[7.6,4.4,3.4,6.4,2.9,'conc'],mars:[6.4,4,2.7,5.4,2.2,'conc'],cube:[2.3,3,2.35,.55,.6,'white']};


const RG=(n,f)=>Array.from({length:n},(_,i)=>f(i)),RED='#c4623f';

const bow3=(x,z,r,ry,a0,a1,n,t,c)=>RG(n,i=>{const q=a0+(a1-a0)*i/n,w=a0+(a1-a0)*(i+1)/n;return limb([x,Math.sin(q)*ry,z+Math.cos(q)*r],[x,Math.sin(w)*ry,z+Math.cos(w)*r],t,t,c,6)});
const fish=(x,y,z,s,c,l=1)=>at(grp(S(.5,c,0,0,0,[1,.55,.28]),E('ftail',[[0,0],[.42,.32],[.32,0],[.42,-.32]],.06,c,.4,0,0),S(.055,'#26323a',-.32,.06,.12),B(.09,.42,.3,'white',-.08,-.21,0)),x,y,z,l>0?0:Math.PI,s);
const LAND={
 mars:ev=>{const f=ev?1:0;return [ev===1?0:C(34,34,.2,raw(RED),0,-.75,-19,60),[[-19,-25,9,3.2],[-7,-31,12,4.4],[9,-29,9,3],[22,-34,14,5]].map(([x,z,r,h],i)=>S(1,raw(i%2?'#a94f33':'#b8593a'),x,-.8,z,[r,h,5])),[[-13,-19,3,2.6],[5.5,-20,4.2,3.4],[16,-21,3,2.4]].map(([x,z,r,h],i)=>[C(r*1.25,r*.82,h,raw(i%2?'#a94f33':'#b25638'),x,-.5,z,11),C(r*.84,r*.8,.25,raw('#cf7450'),x,h-.5,z,11)]),
  [[8.7,-6.8,.9],[-8.9,7.2,.8],[9.2,6.9,.6]].map(([x,z,r])=>[C(r*1.45,r,.24,raw('#b8593a'),x,-.02,z,20),C(r*.86,r*.86,.03,raw('#8f422c'),x,.21,z,20)]),
  RG(16,i=>S(.22+(i*7%5)*.13,raw(i%2?'#8f422c':'#a9543a'),(i*5.3%25)-12.5,-.02,-8.4-(i*3.1%6),[1.3,.75,1])),

  at(grp(C(.95,.95,5.4,'white',0,1.1,0,22),C(.95,.06,2.2,'red',0,6.5,0,22),RG(4,i=>{const a=i*1.571+.6;return at(E('fin3',[[0,0],[1.15,-.9],[1.15,.3],[0,1.7]],.12,'red',0,0,0),Math.cos(a)*.85,1.2,-Math.sin(a)*.85,a)}),C(.75,.5,.7,'dark',0,.45,0,18),S(.36,'black',0,5.1,.72,[1,1,.5])),f?-1.7:-8.6,0,f?-13:-11,0,f?.8:1.15),
  [[7.4,-12,2],[12.6,-14.5,1.5]].map(([x,z,r])=>[S(r,'#d7e6e8',x,0,z,[1,.8,1]),C(r*1.06,r*1.06,.25,'white',x,0,z,26),B(r*.55,r*.5,.2,'dark',x,.1,z+r*.94)]),
  RG(3,i=>at(grp(rot(B(1.7,.06,1.1,'#3f5f86'),-.6,0,0),C(.04,.04,.7,'dark',0,-.65,0,6)),(f?4.4:2.6)+i*1.95,.75,-9.4)),

  S(.62,'#5f97c4',f?2:4.6,f?5:9.6,-20),S(.3,'#7fa56b',f?1.85:4.45,f?5.15:9.75,-19.6,[1.2,.8,.7]),S(.2,'white',f?2.3:4.9,f?4.75:9.35,-19.55,[1.6,.5,.7])]},
 deep:ev=>[ev===1?0:C(34,34,.2,raw('#d8c48e'),0,-.75,-19,60),ev===2?[RG(7,i=>fish(5.2+(i%4)*.95,1.25+(i/4|0)*.62+(i%2)*.25,-5.6-(i%2)*.4,.6,'#e58a3c')),RG(3,i=>fish(1.6+i*.8,2.1+(i%2)*.4,-5.7,.5,'#e8c14e',-1))]:0,RG(ev?6:9,i=>{const x=(ev===2?-4:-9.6)+i*(ev?3.9:2.5),z=-6.8-(i%3)*1.5,c=['#d9705a','#e0a04c','#c9688a'][i%3];return [RG(5,k=>limb([x,-.1,z],[x+(k-2)*.34,1.1+(k*3%4)*.42,z+(k%2)*.3],.11,.06,c,7)),RG(5,k=>S(.13,c,x+(k-2)*.34,1.12+(k*3%4)*.42,z+(k%2)*.3))]}),
  RG(ev?7:12,i=>{const x=-10.6+i*(ev?3.4:1.95),z=-8.8-(i*3%4);return RG(4,k=>limb([x+Math.sin(k*1.3+i)*.22,k*.95-.1,z],[x+Math.sin((k+1)*1.3+i)*.22,k*.95+.9,z],.13-k*.02,.11-k*.02,i%2?'#4f8a62':'#6fa15f',6))}),
  RG(8,i=>S(.5+(i%3)*.35,'#7d8f94',-11+i*3.2,-.1,-9.5-(i%2)*2,[1.4,.8,1])),

  at(grp(S(1,'#4c6f8c',0,0,0,[3.6,1.35,1.2]),S(1,'#d5e0e0',-.35,-.42,.1,[2.9,1,1.12]),E('wtail',[[0,-.25],[2,.5],[2.9,1.7],[3.3,1.2],[3.1,.45],[3.7,-.1],[2.2,-.35]],.35,'#4c6f8c',2.3,.15,0,.08),E('wfin',[[0,0],[.9,-1.5],[1.5,-1.4],[1,0]],.14,'#41617c',-1.2,-.55,1.05),S(.1,'#1f2a30',-2.75,.08,.86)),ev===2?1.4:ev?-2.6:-5.2,ev===2?3:ev?4.1:8.4,-11.5,.12,1.05),
  RG(9,i=>fish(ev?1.2+(i%5)*.75:3.2+(i%5)*1.15,(ev?2.3:6.2)+(i/5|0)*.85+(i%2)*.4,-7.6-(i%3)*.5,ev?.62:1,'#e58a3c')),ev?0:RG(6,i=>fish(-2.6+i*1.05,1.3+(i%3)*.5,-6.1,.55,i%2?'#e8c14e':'#e58a3c',-1)),RG(5,i=>fish(-7.8+i*1.05,(ev?1.7:2.3)+(i%2)*.55,-7.4,.75,'#e8c14e',-1))],

 mind:ev=>[[[-13,ev?2.2:3.4,-13,2.6],[12.5,ev?3:5.6,-15,3.1],[2.5,ev?4.6:9.4,-24,2.7]].map(([x,y,z,r],i)=>[S(r,'#8fbf8a',x,y,z,[1,.28,.8]),C(.15,r*.92,r*1.25,'#b79ac9',x,y-r*1.25,z,9),i===1?[C(.55,.55,2.4,'white',x,y+.6,z,14),C(.8,.02,1.4,'#e07f9c',x,y+3,z,14)]:[RG(3,k=>S(.55,'#e79ab4',x-.9+k*.9,y+1.25+(k%2)*.4,z)),RG(3,k=>C(.07,.05,1,'#8a6a5a',x-.9+k*.9,y+.3,z,6))]]),
  RG(26,i=>{const s=.28+(i*7%4)*.16,x=(i%2?1:-1)*(9.2+(i*5.7%4.4));return B(s,s,s,['#8fd6dd','#c7a9e4','#f2a9c0','#f6e0a0'][i%4],x,-1.4+(i*2.3%5.4),-7+(i*3.7%11))}),
  S(1.7,'#f6d79a',ev?-5.5:-7.5,ev?6.2:12,-26),rot(M(geo('halo3',()=>new T.TorusGeometry(2.7,.13,8,44)),'#e79ab4',ev?-5.5:-7.5,ev?6.2:12,-26),1.25,.25,0)],

 river:m9=>{const far=m9===1,y=far?-14:m9?-19:-30,k=far?2.1:1,z0=far?-96:m9?-38:-50,z1=far?-236:m9?-150:-190,mid=(z0+z1)/2,br=(x,c)=>grp(B(3.4*k,.7*k,z0-z1+16,'#d5d8d6',x,y+3.2*k,mid),RG(7,i=>B(2.2*k,3.6*k,1.6*k,'conc',x,y-.2,z0-6-i*(z0-z1-12)/6)),RG(6,i=>{const L=(z0-z1-12)/6,m=z0-6-(i+.5)*L;return RG(7,j=>{const p=t=>[x+1.9*k,y+3.7*k+Math.sin(t)*4.4*k,m+Math.cos(t)*L*.47];return limb(p(Math.PI*j/7),p(Math.PI*(j+1)/7),.3*k,.3*k,c,5)})}));
  return [B(620,.3,z0-z1,raw('#6fa6b4'),0,y-.3,mid),B(620,.5,15*k,raw('#8fae69'),0,y-.3,z0+7*k),B(620,.2,4.5*k,raw('#8a8c90'),0,y+.25,z0+9*k),RG(24,i=>B(far?1.7:2.1,far?.6:.8,1,['white','#b8493a','#46566b','#d9a93f'][i%4],-88*k+i*7.7*k,y+.46,z0+(i%2?8:10)*k)),
   RG(20,i=>S(1.7*k,i%2?'#7f9d5a':'#94a86c',-84*k+i*9.2*k,y+1.2*k,z0+3*k,[1.2,1,1])),RG(24,i=>B(7*k,.05,.5*k,'white',(i*37%150-75)*k,y+.02,z0-8-(i*23%(z0-z1-16)))),
   br(far?-60:-31,'#b8493a'),br(far?74:48,'#5f8f8a'),
   B(620,1.2,16*k,raw('#93ab70'),0,y-.3,z1-7*k),RG(46,i=>{const h=(7+(i*5.3%10))*k,x=(-110+i*4.9)*k;return [B(3.6*k,h,3.4*k,['#e4e0d5','#cfd8d9','#d9cbb4'][i%3],x,y+.9,z1-(12+(i%3)*6)*k),RG(3,j=>B(3*k,.5*k,.2*k,'black',x,y+.9+h*(.25+j*.25),z1-(10.2+(i%3)*6)*k))]}),
   [[-70,38,15],[20,60,19],[100,44,14]].map(([x,r,h])=>S(1,raw('#8ba184'),x*k,y,z1-70*k,[r*k,h*k,12])),B(1.1*k,9*k,1.1*k,'white',20*k,y+17.5*k,z1-68*k),S(1.7*k,'white',20*k,y+26*k,z1-68*k)]}};
const LANDS={deep:'#c9b98c',mind:'#cfc3e6',mars:RED};

const under=(x0,x1,z0,z1,n)=>{const w=x1-x0,x=(x0+x1)/2,d=z1-z0,z=(z0+z1)/2;return [RG(n,i=>{const y=-.5-(i+1)*2.65;return [B(w-.5,2.3,d-.5,i%2?'#9fb6bd':'#b3c5c9',x,y+.3,z),B(w,.32,d,'white',x,y-.02,z),B(w*.3,.85,.4,'white',x-w*.28+(i%2)*w*.5,y+.32,z1-.1)]}),RG(6,i=>B(.16,n*2.65,.16,'white',x0+.6+i*(w-1.2)/5,-.5-n*2.65,z1-.2))]};
const fence=(x0,x1,z0,z1,h,front)=>[B(x1-x0,h,.05,'glass',(x0+x1)/2,0,z0),B(x1-x0,.06,.08,'white',(x0+x1)/2,h,z0),[x0,x1].map(x=>[B(.05,h,z1-z0-.1,'glass',x,0,(z0+z1)/2),B(.08,.06,z1-z0-.1,'white',x,h,(z0+z1)/2)]),front?[B(x1-x0,front,.05,'glass',(x0+x1)/2,0,z1),B(x1-x0,.05,.08,'white',(x0+x1)/2,front,z1)]:0];

const pad3=(x,z,w,d)=>grp(B(w,.03,d,'#7f8488',x,.01,z),[-1,1].map(s=>[B(w-.3,.02,.1,'#e8c14e',x,.045,z+s*(d/2-.15)),B(.1,.02,d-.4,'#e8c14e',x+s*(w/2-.15),.045,z)]));
const town=(k,ev)=>{if(LANDS[k])return grp(B(900,.02,700,raw(LANDS[k]),0,k==='mind'?-60:-.5,-300),ev?LAND[k](1):0);if(k==='river')return grp(B(900,.05,700,raw('#a9b39c'),0,ev?-14.6:-30.9,-310),ev?LAND.river(1):0);const L=['felt','sand'].includes(GROUND[k]),y=k==='pent'?-46:-.13,g=k==='base'?'street':GROUND[k]==='felt'?'field':GROUND[k]==='sand'?'sand':'street',sky=(x,n,z,w=9,h=0)=>at(mass(w,n,6,0,0),x,y+h,z);
  if(k==='ice')return grp(B(900,.02,700,'ice',0,-.13,-310),[[-18,7],[3,9],[24,6]].map(([x,q])=>S(1,'ice',x,-1,-60,[9,q,6])));
  return grp(k==='base'?[B(900,.1,560,'street',0,1.42,-283.6),B(30,1.52,3.6,'paper',-17.24,0,-.7),B(30,1.52,3.6,'paper',17.24,0,-.7),B(900,.02,70,'street',0,-.13,25)]:B(900,.02,700,g,0,y,-310),
   k==='pent'?[B(40,.12,7,'conc',0,-.121,-.7),[[-34,9,-40],[-16,10,-62],[6,8,-46],[24,10,-58],[42,9,-44],[-52,10,-60]].map(([x,n,z])=>sky(x,n,z,11))]:k==='mansion'?[pine(-9,-9,7),pine(-6.6,-13,8),pine(8.6,-10,7),B(9,.1,2.4,'conc',0,-.12,2.6)]:k==='jeju'?B(900,.05,460,'sea',0,-.12,-255):L&&k!=='hanok'&&k!=='seoul'?[tree(-6,-9,5,1,3),tree(5.4,-12,6,1,2),[[-40,26,3.2],[18,46,4.4],[70,30,3.4]].map(([x,r,q])=>S(1,'hill',x,-1,-150,[r,q,8]))]:k==='hanok'?[tree(-5.6,-6,5,1,3),pine(5.4,-8,6),B(26,1.3,.4,'white',0,0,-12),B(26.6,.22,.8,'grey',0,1.3,-12)]:
   [[-15,3,-20],[-4,2,-26],[7.5,3,-24],[19,3,-20]].map(([x,n,z],i)=>sky(x,n+(k==='seoul'?1:0),z,9)))};

const TWO=['seoul','metro','local','rent','jeonse','shoph','city','river','gang'];

const UP={
 metro:y=>[at(F.sofa('#7fa0a8'),1.6,y,-1.9),C(.8,.8,.08,'#46566b',-1.2,y+.32,-.9,26),[0,2.1,4.2].map(a=>limb([-1.2+Math.cos(a)*.7,y,-.9+Math.sin(a)*.7],[-1.2+Math.cos(a)*.7,y+.34,-.9+Math.sin(a)*.7],.03,.03,'dark',5)),at(cut('p3k'),-1.2,y+.42,-.8),[.2,.5,.35].map((x,i)=>B(.24,.22,.24,['#a83a2a','#d9a93f','#7f9160'][i],x+i*.1,y+(i>1?.22:0),-1))],
 seoul:y=>[at(F.kitchen(1.8),-1.3,y,-2.2),at(F.table(1.3,.8),-.9,y,-.9),[.7,2.5].map(x=>[-.35,.35].map(d=>limb([x+d,y,-.9],[x-d,y+1.15,-.9],.02,.02,'grey',5))),[-.3,-.1,.1,.3].map(z=>limb([.7,y+1.1,-.9+z],[2.5,y+1.1,-.9+z],.01,.01,'grey',4)),['#f4ebdd','#7fa0a8','#c9877c','#d9a93f'].map((c,i)=>B(.34,.6,.02,c,.95+i*.42,y+.5,-.6))],
 river:y=>[at(piano(),1.5,y,-1.2,-.3),at(F.sofa('#8a9468'),-1.7,y,-1.8,0,1.2),B(1.2,.8,.03,'#a86a5a',-1.7,y+1.25,-2.75)],
 gang:y=>[at(F.shelf(1.2),-1.9,y,-2.3),at(F.boxes(),-.4,y,-1.6),at(F.boxes(),.9,y,-2,.4,1.2),at(F.boxes(),1.8,y,-1.2,-.3,.9),B(.7,1.3,.6,'#d8d2b4',2.2,y,-2.2)]};

const nook=k=>{const w=ROOMS[k][0];return grp(...{gosi:[at(F.desk(),.62,0,-1.45,0,.85)],cube:[],van:[],base:[at(F.shelf(1,1.5),1.5,0,-2),at(F.boxes(),1.4,0,-.5,.2,.8)],parents:[at(F.desk(),1.6,0,-2.1),at(F.shelf(.9),2.05,0,-.7,-1.57)],rent:[at(F.kitchen(1.1),1.2,0,-1.95,0,.95)],hanok:[C(.5,.5,.06,'walnut',1.5,.26,-1.1,24),C(.3,.36,.26,'walnut',1.5,0,-1.1,8),B(.6,.08,.6,'#8a4434',.7,0,-1.1),B(.6,.08,.6,'#46566b',2.3,0,-1.1)],
 yard:[B(2,.07,.85,'walnut',1.8,.7,-1.1),[1,2.6].map(x=>B(.1,.7,.7,'walnut',x,0,-1.1)),B(1.9,.06,.32,'wood',1.8,.42,-.3),[1.1,2.5].map(x=>B(.07,.42,.28,'wood',x,0,-.3))],
 metro:[B(1.9,.9,.75,'white',1.5,0,-1.1),B(2,.06,.85,'dark',1.5,.9,-1.1),[.9,1.5,2.1].map(x=>[C(.17,.17,.05,'wood',x,.62,-.35),C(.03,.03,.62,'dark',x,0,-.35,8)]),[1.1,1.9].map(x=>[C(.01,.01,.75,'dark',x,1.75,-1.1,5),C(.16,.07,.16,'lamp',x,1.6,-1.1)]),at(F.kitchen(1.1),2.05,0,-2.5,0,.9)],
 seoul:[at(F.table(1.4,.8),1.45,0,-1.2),[1.1,1.8].map(x=>at(F.chair(),x,0,-.6,PI1)),[1.75,2.4].map((x,i)=>grp(B(.6,1.8,.6,i?'#c9c4b8':'grey',x,0,-2.3),B(.03,.7,.04,'dark',x-.2,.8,-1.98)))],
 shoph:[],city:[],pangyo:[],river:[at(F.chair('#a9865c'),2.35,0,-1.1,-.9,1.25),C(.28,.28,.04,'walnut',1.65,.45,-1.2),C(.03,.03,.45,'dark',1.65,0,-1.2,8)],
 gang:[B(.72,1.6,.62,'#d8d2b4',2.3,0,-2.2),B(.03,.5,.04,'dark',2.02,.8,-1.87),at(F.table(1.1,.7),1.35,0,-1.2),C(.2,.26,.34,'#5e7f92',1.9,0,-.1,18),C(.24,.24,.02,raw('#b5642f'),1.9,.32,-.1,18)],
 deep:[],mind:[],mars:[],
 pent:[at(piano(),2.9,0,-1.3,-.35)],mansion:[]}[k]||[at(F.table(Math.min(2.2,w*.27),.8),w*.24,0,-1.7),...[-.35,.35].map(x=>at(F.chair(),w*.24+x,0,-1.15,Math.PI))])};
const PI1=Math.PI,tv=(w=1.5)=>grp(B(w*1.15,.35,.36,'walnut'),B(w,w*.56,.05,'black',0,.45,0)),

 steps3=(n,w,h,d,c,open)=>Array.from({length:n},(_,i)=>B(d,open?.07:h*(i+1),w,c,i*d,open?h*(i+1)-.07:0,0)),
 rail=(x0,x1,y,z,c='dark')=>[B(Math.abs(x1-x0),.05,.05,c,(x0+x1)/2,y+.9,z),Array.from({length:Math.round(Math.abs(x1-x0)/.3)+1},(_,i,q=Math.round(Math.abs(x1-x0)/.3))=>B(.03,.9,.03,c,x0+(x1-x0)*i/q,y,z))],
 piano=()=>grp(at(grp(E('piano',[[-.75,-.7],[.75,-.7],[.75,.1],[.35,.35],[.15,.95],[-.35,1.15],[-.75,.9]],.28,'#3c3f42').rotateX(-PI1/2)),0,.82,0),[[-.6,.55],[.6,.55],[-.3,-.8]].map(([x,z])=>C(.05,.04,.7,'dark',x,0,z,8)),B(1.3,.05,.2,'white',0,.72,.78),B(.8,.42,.32,'dark',0,0,1.3)),

 INSIDE={
 deep:()=>[at(F.sofa('#e0a04c'),-1.85,0,-1.6,0,1.2),B(2.4,.02,1.6,'#5f8fa0',-1.6,.005,-.7),at(F.lamp(),-2.95,0,-2),C(.09,.09,2.5,'brass',2.95,0,-2.3,12),C(.09,.09,2.5,'brass',2.7,0,-2.3,12),at(M(geo('valve',()=>new T.TorusGeometry(.26,.045,8,26)),'red'),2.83,1.35,-2.12),at(F.desk(),1.7,0,-2.1),B(.9,.06,.3,'white',1.4,2.45,-1.4),limb([-.2,.0,-2.5],[-.2,1.3,-2.5],.03,.03,'dark',6),limb([-.45,1.2,-2.55],[.35,1.5,-2.2],.09,.12,'brass',12)],
 mind:()=>[at(F.sofa('#f4ead8'),-2.1,0,-1.8,0,1.55),B(3.4,.02,2.2,'#e7b9cb',-1.9,.005,-.7),at(piano(),2.35,0,-1.4,-.35),[-3.4,3.4].map(x=>C(.17,.2,3.4,'white',x,0,-2.7,16)),C(.02,.02,.6,'gold',0,2.8,-.7,6),C(.8,.8,.05,'gold',0,2.75,-.7,28),RG(10,i=>S(.08,'lamp',Math.cos(i*.628)*.8,2.88,-.7+Math.sin(i*.628)*.8,[1,1.4,1])),glow(0,2.4,-.3,.9,6),RG(5,i=>B(.36,.2,.24,'gold',.35+(i%3)*.4-(i>2?-.2:0),(i/3|0)*.21,-2.5))],
 mars:()=>[at(F.bed('#c98a3a',1.2),-2.35,0,-1.6),at(F.desk(),-.75,0,-2.3),[0,1,2].map(r=>[B(1.9,.06,.5,'white',2,.45+r*.72,-2.4),RG(6,i=>S(.15,i%2?'#6f9a4f':'#8fb35f',1.25+i*.3,.62+r*.72,-2.4,[1,1.1,1])),B(1.7,.03,.1,'lamp',2,1.02+r*.72,-2.3)]),[1.03,2.97].map(x=>B(.06,2.2,.5,'grey',x,0,-2.4)),at(grp(S(.3,'white',0,1.55,0),S(.22,'gold',0,1.56,.13,[1,.85,.8]),B(.6,.7,.36,'white',0,.65,0),[-.17,.17].map(x=>B(.2,.6,.24,'white',x,.05,0)),[-.42,.42].map(x=>B(.18,.62,.2,'white',x,.7,0)),B(.24,.16,.06,'red',.1,1.05,.19)),.55,0,-2.2)],
 yard:()=>[B(1.1,.5,.8,'brick',-2.7,0,-2.3),B(.7,.75,.5,'#3f4346',-2.7,.5,-2.3),B(.42,.36,.04,'#d98a4a',-2.7,.68,-2.04),C(.09,.09,1.65,'#3f4346',-2.7,1.25,-2.4,12),Array.from({length:9},(_,i)=>rot(C(.09,.09,.5,i%2?'wood':'walnut',-1.8+(i%3)*.19,(i/3|0)*.17-.16,-2.45,10),PI1/2,0,0)),at(F.sofa('#a98764'),-1.1,0,-1.5,.25,.95)],
 jeju:()=>[B(2.2,.34,1.3,'wood',-1.7,0,-1.6),B(2.1,.1,1.2,'white',-1.7,.34,-1.6),B(.5,.14,.9,'#7fa0a8',-2.4,.44,-1.6),rot(E('surf',[[-.26,0],[.26,0],[.3,.9],[.2,1.7],[0,2.1],[-.2,1.7],[-.3,.9]],.06,'#c98a3a'),-.12,0,.06).translateX(2.95).translateY(.02).translateZ(-2.4),[0,1].map(i=>grp(B(.55,.3,.4,'#bd9566',2.3-i*.62,0,-.2),Array.from({length:6},(_,k)=>S(.085,'#d98a3a',2.12-i*.62+(k%3)*.18,.33,-.3+(k/3|0)*.18))))],
 metro:()=>[at(F.sofa('#8c8f8a'),-1.75,0,-1,PI1/2.6,1.15),at(tv(1.9),-1.3,0,-2.6),at(F.plant(),-.1,0,-2.4,0,1.2)],
 seoul:()=>[at(F.sofa('#7a5f4a'),-1.55,0,-1.9,0,1.15),B(1,.3,.5,'walnut',-1.5,0,-.75),at(F.plant(),-.1,0,-2.3,0,1.35),B(1.1,.55,.03,'#6d7a5f',-1.55,1.65,-2.66)],
 river:()=>[at(F.sofa('#d6cfc2'),-1.75,0,-1.1,PI1/2.3,1.25),B(2.3,.02,1.7,'#8397a1',-.3,.005,-1.2),at(grp([0,2.1,4.2].map(a=>limb([0,1.15,0],[Math.cos(a)*.38,0,Math.sin(a)*.38],.02,.02,'dark',5)),limb([-.12,1.1,.35],[.12,1.45,-.4],.06,.09,'white',12)),.75,0,-2)],
 gang:()=>[at(F.sofa('#7a4a30'),-1.55,0,-1.9,0,1.05),[-2.05,-1.5,-.95].map((x,i)=>B(.42,.36,.1,['#a86a5a','#b98a35','#a86a5a'][i],x,.42,-1.9)),[[-2.72,.5],[2.72,.5]].map(([x])=>B(.1,2.4,.12,'#7a3f2a',x,0,-2.58)),B(5.5,.14,.12,'#7a3f2a',0,2.24,-2.58),B(5.5,.14,.1,'#7a3f2a',0,0,-2.6),B(1.5,.07,.35,'lamp',0,2.3,-1.2),at(F.boxes(),-2.2,0,-.5,.2,.6)],
 pent:()=>[at(F.sofa('#d6cfc2'),-2.6,0,-1.9,0,1.5),at(F.sofa('#d6cfc2'),-4,0,-.5,PI1/2,1.1),B(3.4,.02,2,'#8a9488',-2.4,.005,-.8),B(1.3,.28,.7,'dark',-2.3,0,-.6),limb([-4.2,0,-2.6],[-4.2,2.3,-2.6],.03,.03,'brass',6),limb([-4.2,2.3,-2.6],[-3.1,2.5,-1.6],.03,.03,'brass',6),S(.2,'lamp',-3.1,2.4,-1.6),glow(-3.1,2.2,-1.4,.8,5)],
 mansion:()=>[[-1,1].map(s=>grp(Array.from({length:10},(_,i)=>B(.3,.19*(i+1),1.25,'white',s*(4.5-i*.3),0,-2.7)),limb([s*4.6,.95,-2.06],[s*1.7,2.8,-2.06],.045,.045,'gold',8),Array.from({length:10},(_,i)=>B(.03,.85,.03,'gold',s*(4.5-i*.3),.19*(i+1),-2.06)))),B(3.4,.16,1.3,'white',0,1.76,-2.7),rail(-1.6,1.6,1.92,-2.06,'gold'),B(1.7,1.76,.08,'walnut',0,0,-2.1),B(2.2,.03,3,raw('#8a3a2c'),0,.005,-.4),
  C(.02,.02,.7,'gold',0,3.3,-.6,6),[[.75,3.2],[.45,2.95]].map(([r,y])=>[C(r,r,.05,'gold',0,y,-.6,28),Array.from({length:10},(_,i)=>S(.075,'lamp',Math.cos(i*.628)*r,y+.13,-.6+Math.sin(i*.628)*r,[1,1.4,1]))]),glow(0,2.8,-.2,1,7),[-1,1].map(s=>grp(C(.2,.3,.7,'white',s*4.6,0,.2,16),at(F.plant(),s*4.6,.55,.2,0,1.3)))],
 hanok:()=>[Array.from({length:6},(_,i)=>at(grp(B(.55,1.25,.04,'#e9dfca'),limb([0,.15,.03],[(i%2?.1:-.1),.95,.03],.015,.01,'#5b6063',5),S(.07,i%2?'#a86a5a':'#6d7a5f',(i%2?.1:-.1),.85,.03,[1.4,1,.3])),-2.85+i*.5,0,-2.28,i%2?.22:-.22)),B(1.5,.12,.8,'#c9b27a',-1.6,0,-1.3)],
 city:()=>[at(F.sofa('#6d7a5f'),-1.9,0,-1.9,0,1.15),B(1,.32,.5,'walnut',-1.9,0,-.8),at(steps3(9,1,.3,.29,'walnut')[0]&&grp(steps3(9,1,.3,.29,'walnut')),.55,0,-2.2),limb([.5,1.1,-1.66],[2.9,3.6,-1.66],.045,.045,'walnut',8),Array.from({length:9},(_,i)=>B(.035,.85,.035,'walnut',.55+i*.29,.3*(i+1),-1.66)),at(F.lamp(),-3,0,-2.1)],
 pangyo:()=>[at(F.sofa('#c9c4b8'),-1.9,0,-.9,0,1.35),B(3,.02,2,'#8a9488',-1.8,.005,-.6),steps3(12,1.1,.24,.28,'walnut',1).map(o=>{o.position.x+=.3;o.position.z=-2.5;return o}),B(.1,2.9,.1,'white',.1,0,-3.05),limb([.3,1.1,-1.95],[3.4,3.8,-1.95],.025,.025,'dark',6),B(2.6,.14,1.6,'white',-2.35,2.75,-2.4),rail(-3.6,-1.1,2.89,-1.64),at(F.shelf(1.6,1.3),-2.6,2.89,-3),[[-.4,2.6],[.05,3.1],[-.75,3.3]].map(([x,y])=>[C(.01,.01,4.6-y,'dark',x,y,-.5,5),S(.2,'lamp',x,y,-.5)]),glow(-.4,2.6,-.3,.8,6)]};
const van=()=>at(grp(B(6,.3,2.3,'dark',0,.45,0),E('vanside',[[-3,0],[3.1,0],[3.1,.9],[2.5,1.9],[1.9,2.3],[-3,2.3]],.06,'white',0,.75,-1.1,.02),E('vanroof',[[-3,2.3],[1.9,2.3],[2.5,1.9],[3.1,.9],[3.16,.95],[2.55,2],[1.92,2.42],[-3,2.42]],2.2,'white',0,.75,0),B(.08,2.3,2.2,'white',-3,.75,0),B(5.8,.03,2.1,'mine',0,.75,0),at(F.bed('#b98a35',1.2),-2,.78,0,1.57,.95),at(F.kitchen(1.2),.5,.78,-.75,0,.85),[-1.9,2].map(x=>wheel(x,1.02,.42))),0,-.12,-.4);
function roomOf(k,ax){if(k==='van')return van();let [w,d,h,ww,wh,fl]=ROOMS[k];if(ax&&k==='base'){h=2.5;ww=3.4;wh=.82}const z=1.1,zb=z-d,sill=k==='base'?1.52:wh>2?.05:.9,sx=(w-ww)/2,W=(...a)=>B(...a),f=[];
  f.push(W(w+.3,.12,d,fl,0,-.12,z-d/2),W(.14,h,d,'white',-w/2-.07,0,z-d/2),W(.14,h,d,'white',w/2+.07,0,z-d/2),W(w+.28,.14,d,'ceil',0,h,z-d/2),
   W(w,sill,.14,'white',0,0,zb-.07),W(w,h-sill-wh,.14,'white',0,sill+wh,zb-.07),W(sx,wh,.14,'white',-(ww+sx)/2,sill,zb-.07),W(sx,wh,.14,'white',(ww+sx)/2,sill,zb-.07));
  const n=Math.max(1,Math.round(ww/1.5));for(let i=0;i<=n;i++)f.push(W(.045,wh,.06,'wood',-ww/2+ww*i/n,sill,zb));f.push(W(ww,.045,.06,'wood',0,sill+wh-.045,zb),W(ww,.045,.08,'wood',0,sill,zb));
  if(k==='gosi'||k==='cube')f.push(at(F.bed('#7d8a92',.8),-.68,0,-.8));
  else if(k==='base')f.push(at(F.bed('#8a4434',1.2),-1.35,0,-1.2));
  else if(k==='parents')f.push(at(F.bed('#46566b',1.2),-1.7,0,-1.35));
  else if(k==='rent')f.push(at(F.bed('#8a4434',1.2),-1.25,0,-1.2));
  else if(k==='hanok')f.push([-3.1,-1.8,1.8,3.1].map(x=>C(.1,.1,h,'wood',x,0,zb+.14)),[-2,-.7,.7,2].map(x=>W(.14,.18,d,'wood',x,h-.2,z-d/2)),INSIDE.hanok(),[E('hroof',[[-4.7,.16],[-4.2,.02],[-3,-.04],[3,-.04],[4.2,.02],[4.7,.16],[3.9,1.15],[4.05,1.42],[3,1.3],[-3,1.3],[-4.05,1.42],[-3.9,1.15]],4.6,'tile',0,2.74,-.75),Array.from({length:30},(_,i)=>{const x=-4.2+i*.29;return limb([x,.02+2.74+Math.max(0,Math.abs(x)-3)*.08,1.6],[x*.9,3.98,1.56],.05,.05,'tile',6)}),B(8.7,.1,4.8,'wood',0,2.62,-.75)]);
  else if(INSIDE[k])f.push(INSIDE[k]());
  else f.push(at(F.sofa('#8c8f8a'),-w*.27,0,-1.6,0,Math.min(1.3,w/5.2)),at(F.lamp(),-w*.44,0,-1.9),at(F.plant(),w*.42,0,-2.1,0,1.5));
  if(k==='gosi'&&!ax||k==='cube')for(const [x,y] of [[-2.55,0],[2.55,0],[-2.55,2.6],[0,2.6],[2.55,2.6]])f.push(W(2.5,.12,d,'grey',x,y-.12,z-d/2),W(.14,2.45,d,'white',x-1.2,y,z-d/2),W(.14,2.45,d,'white',x+1.2,y,z-d/2),W(2.5,2.45,.14,'white',x,y,zb-.07),W(2.5,.12,d,'ceil',x,y+2.42,z-d/2),at(F.bed('#dddddd',.8),x-.65,y,-.8),at(F.desk(),x+.6,y,-1.45,0,.85));

  const u=h+.14,shell=[W(w+.3,2.4,.1,'white',0,u,zb+.1),W(.14,2.4,d,'white',-w/2-.07,u,z-d/2),W(.14,2.4,d,'white',w/2+.07,u,z-d/2),W(w+.28,.14,d,'white',0,u+2.4,z-d/2)];
  const home2=y=>[at(F.sofa('#8a4434'),-1.5,y,-1.8,0,1.1),at(tv(1.3),.1,y,-2.45),at(F.kitchen(1.2),1.75,y,-2.3,0,.95),at(F.table(1.1,.7),1.5,y,-.9),at(F.lamp(),-2.5,y,-2.2)];
  if(k==='shoph')f.push(shell,ax?[home2(u),B(2.3,1,.6,'walnut',1.1,0,-1.1),B(2.4,.06,.7,'white',1.1,1,-1.1),B(.6,.42,.42,'grey',1.7,1.06,-1.1),[.5,.8,1.05].map(x=>C(.06,.08,.13,'white',x,1.06,-1)),B(2,.75,.05,'#3f4346',1.2,1.55,-2.64),Array.from({length:6},(_,i)=>B(.5,.04,.02,'white',.65+(i%2)*.95,1.68+(i/2|0)*.2,-2.6)),[-1.9,-.9].map(x=>[C(.34,.34,.04,'wood',x,.72,-1.5,24),C(.03,.03,.72,'dark',x,0,-1.5,8),at(F.chair('dark'),x-.1,0,-.95,PI1)]),[.5,1.1,1.7].map(x=>[C(.01,.01,.55,'dark',x,2.05,-1,5),C(.13,.05,.13,'lamp',x,1.93,-1)])]:[home2(0),at(F.bed('#6d7a5f',1.2),-1.8,u,-1.5),at(F.desk(),.2,u,-2.3),at(F.shelf(1.1),1.8,u,-2.5)]);
  else if(k==='city')f.push(shell,at(F.bed('#46566b',1.5),-2.1,u,-1.4),at(F.desk(),-.4,u,-2.3),rail(.4,3.1,u,-1.62,'walnut'),at(F.shelf(1.2),2.4,u,-2.6),at(F.plant(),.35,u,-2.5,0,1.1));
  else if(UP[k])f.push(shell,UP[k](u));
  else if(TWO.includes(k))f.push(W(w+.3,2.4,.1,'white',0,h+.14,z-d+.1),W(.14,2.4,d,'white',-w/2-.07,h+.14,z-d/2),W(.14,2.4,d,'white',w/2+.07,h+.14,z-d/2),W(w+.28,.14,d,'white',0,h+2.54,z-d/2),at(F.shelf(1.2),-w*.3,h+.14,-2.1),at(F.table(1.4,.8),w*.12,h+.14,-1.3),at(F.chair(),w*.12-.35,h+.14,-.7,Math.PI),at(F.lamp(),w*.4,h+.14,-2));
  return grp(f)}
const GROUND={parents:'conc',rent:'grey',jeonse:'conc',shoph:'conc',city:'felt',river:'felt',pangyo:'felt',gang:'conc',local:'felt',metro:'conc',seoul:'felt',yard:'felt',jeju:'sand',hanok:'sand',van:'felt',pent:'conc',gosi:'grey',base:'conc',mansion:'felt',cube:'white',ice:'ice',deep:'sand',mind:'white',mars:'sand'};
const NAME3={cube:'배급 주택'};

const PET=Object.fromEntries(['cat','dog','turtle','horse'].map(k=>[k,()=>cut(k)]));
const wheel=(x,z,r=.33)=>grp(rot(C(r,r,.22,'dark',x,r-.11,z,24),1.5708,0,0),rot(C(r*.62,r*.62,.235,'grey',x,r-.11,z,18),1.5708,0,0));
const carBody=(k,low,up,c,w=1.75,wb=1.35)=>grp(E(k+'a',low,w-.16,c,0,0,0,.07),E(k+'b',up,w-.34,'dark',0,0,0,.05),[-wb,wb].map(x=>[wheel(x,w/2-.1),wheel(x,-w/2+.1)]));
const CAR={
 bus:()=>grp(B(4.9,.55,1.5,'#3f7f6a',0,.3,0),B(4.9,.1,1.52,'#e9d9a8',0,.85,0),B(4.8,.85,1.42,'black',0,.95,0),[-2.4,-1.2,0,1.2,2.4].map(x=>B(.12,.87,1.5,'#3f7f6a',x,.94,0)),B(4.9,.42,1.5,'#3f7f6a',0,1.8,0),B(1.5,.24,.04,'#f4ebdd',-1.2,1.88,.76),B(.75,1.35,.05,'#cfe3e6',1.8,.42,.76),[-1.5,1.5].map(x=>[wheel(x,.72,.36),wheel(x,-.72,.36)])),
 bike:()=>grp([-.52,.52].map(x=>[M(geo('tyre',()=>new T.TorusGeometry(.33,.022,8,30)),'dark',x,.35,0),Array.from({length:6},(_,i)=>limb([x,.35,0],[x+Math.cos(i*1.047)*.32,.35+Math.sin(i*1.047)*.32,0],.004,.004,'grey',4))]),[[[-.52,.35],[-.12,.32]],[[-.12,.32],[-.22,.82]],[[-.52,.35],[-.2,.74]],[[-.12,.32],[.36,.74]],[[-.2,.74],[.36,.76]],[[.52,.35],[.33,.95]]].map(([a,b])=>limb([...a,0],[...b,0],.018,.018,'#2f5d50',7)),limb([.33,.95,-.26],[.33,.95,.26],.014,.014,'dark',6),B(.26,.05,.13,'dark',-.24,.82,0)),
 sedan:()=>carBody('sed',[[-2.2,.32],[2.2,.32],[2.22,.62],[1.9,.82],[1,.92],[-1.6,.94],[-2.2,.86]],[[-1.55,.92],[.95,.92],[.25,1.36],[-.95,1.38]],'#8397a1'),
 used:()=>grp(carBody('use',[[-1.5,.32],[1.5,.32],[1.55,.62],[1.35,.85],[.85,.92],[-1.4,.95],[-1.5,.86]],[[-1.4,.93],[.8,.92],[.35,1.5],[-1.25,1.52]],'#c9a94a',1.5,.95),B(.5,.2,.03,'#8f7a3c',.4,.55,.78),B(.34,.24,.03,'#e4ddcc',-.7,.5,.78)),
 jet:()=>grp(loft('jetb',[[-3.6,.05,.05],[-3,.35,.35],[-1.6,.62,.62],[1.8,.62,.62],[3.1,.34,.34],[3.6,.06,.06]],'white',28).rotateZ(-1.5708).translateY(0),E('jetw',[[-.9,-3.6],[-.2,-3.6],[1.1,0],[-.2,3.6],[-.9,3.6],[-.6,0]],.1,'white',0,0,0).rotateX(1.5708),E('jett',[[-3.4,0],[-2.3,0],[-3.1,1.7],[-3.7,1.7]],.1,'#46566b',0,.4,0),E('jett2',[[-3.6,-1.3],[-3.2,-1.3],[-2.7,0],[-3.2,1.3],[-3.6,1.3]],.08,'white',0,1.9,0).rotateX(1.5708),[[2.4,0],[-.9,.6],[-.9,-.6]].map(([x,z])=>[B(.07,.8,.07,'grey',x,-1.1,z),rot(C(.2,.2,.14,'dark',x,-1.05,z,16),1.5708,0,0)]),[-1,1].map(q=>rot(C(.26,.22,1.1,'grey',-1.9,.0,q*.95,18),0,0,1.5708)),Array.from({length:7},(_,i)=>[-1,1].map(q=>S(.11,'dark',-1.2+i*.5,.22,q*.56,[1,1.2,.4])))),
 sport:()=>grp(carBody('spo',[[-2.15,.26],[2.2,.24],[2.24,.42],[1.6,.62],[.7,.74],[-1.4,.84],[-2.15,.8]],[[-1.2,.78],[.7,.72],[-.05,1.08],[-.7,1.1]],'red',1.85),B(.3,.04,1.6,'dark',-2.05,1.0,0),[-.5,.5].map(z=>B(.08,.16,.05,'dark',-2.02,.86,z))),
 driver:()=>grp(carBody('drv',[[-2.7,.34],[2.7,.34],[2.72,.72],[2.3,.92],[1.4,1],[-2,1.02],[-2.7,.96]],[[-1.95,1],[1.3,1],[.65,1.46],[-1.35,1.48]],'black',1.9,1.75),at(cut('waiter'),-.6,0,1.35)),
 yacht:()=>grp(B(6.6,.07,3.4,'water'),loft('hull',[[0,2.1,.25],[.3,2.5,.6],[.85,2.8,.8]],'white',36),B(4.6,.05,1.15,'wood',-.1,.83,0),E('cabin',[[-1.2,0],[1,0],[.5,.5],[-1.1,.5]],.8,'white',-.2,.88,0,.03),B(1.2,.18,.86,'dark',-.4,1.06,0),C(.045,.03,6.4,'grey',.5,.88,0,8),limb([.5,1.75,0],[-2.1,1.7,0],.03,.03,'grey',6),E('sailm',[[0,0],[-2.5,.05],[-.15,5]],.02,'#f0ebe0',.42,1.85,0),E('sailj',[[0,0],[1.9,-.55],[.05,4.3]],.02,'#f7f4ec',.58,1.6,0))
};
const OLDP={
 park:()=>grp(at(cut('bench'),0,0,.3),tree(-1.7,-.8,3.4,0,6)),
 farm:()=>grp([0,1,2].map(r=>[B(3.2,.22,.6,'#6b4f3a',0,0,-1+r*1),Array.from({length:9},(_,i)=>S(.13,i%2?'#7f9160':'#98a873',-1.4+i*.35,.27,-1+r*1,[1,.8,1]))]),at(cut('farm'),-.6,0,.75)),
 robot:()=>grp(at(cut('bench'),.2,0,0),at(cut('robot',1.9),-1.2,0,.6)),
 silver:()=>grp(B(4,.12,3,'conc'),[-1.8,1.8].flatMap(x=>[-1.3,1.3].map(z=>B(.1,3.3,.1,'white',x,.12,z))),B(4.3,.14,2.9,'wood',0,3.42,-.35),at(cut('dance'),-.4,.12,.9),at(cut('waiter'),1.2,.12,.8)),
 villa:()=>grp(B(3.4,.16,2.4,'conc'),B(2.6,1.5,1.4,'white',-.1,.16,-.4),B(3,.14,1.9,'wood',-.1,1.66,-.3),B(1.5,1,.05,'glass',-.4,.3,.32),at(cut('bench'),-.5,0,1.7),at(cut('waiter'),1.3,0,1.4)),
 cruise:()=>grp(B(4.6,.07,2.6,'water'),E('ship',[[-2,.8],[2.2,.8],[1.7,.05],[-1.9,.05]],.8,'white',0,0,0,.04),[0,1,2].map(i=>[B(3.1-i*.45,.26,.78-i*.1,'white',-.2,.82+i*.32,0),B(3.12-i*.45,.06,.8-i*.1,'dark',-.2,1.06+i*.32,0)]),[-.9,-.2].map(x=>C(.14,.17,.5,'#8a4434',x,1.75,0)),at(cut('bench'),-1.3,0,1.8),at(cut('waiter'),.4,0,1.8))
};
const scooter=()=>grp(wheel(-.6,0,.24),wheel(.6,0,.24),B(1,.12,.3,'#4f7a74',0,.28,0),B(.6,.42,.28,'#4f7a74',-.35,.4,0),B(.5,.1,.3,'dark',-.25,.8,0),limb([.6,.24,0],[.42,1.02,0],.05,.04,'#4f7a74'),limb([.42,1.02,-.3],[.42,1.02,.3],.018,.018,'dark',6),B(.5,.5,.5,'#b98a35',-.72,.86,0));

const EXP={
 trip:(q,y,top)=>at(grp(grp(grp(rot(M(geo('fus',()=>new T.CapsuleGeometry(.2,2.2,6,16)),'white'),0,0,1.5708),E('wing',[[-.25,-1.7],[.05,-1.7],[.45,0],[.05,1.7],[-.25,1.7],[-.2,0]],.05,'white'),E('tail',[[-1.45,0],[-1.05,0],[-1.35,.6],[-1.6,.6]],.05,'#46566b',0,.12,0),B(.3,.04,1,'white',-1.3,.08,0)))),8,1.45+(top+.55-1.45)*4.27,-30,0,2.6),
 fan:(q,y)=>at(grp(B(.7,.04,.4,'white'),E('standee',[[-.14,0],[.14,0],[.16,.8],[.24,1.35],[.42,1.75],[.34,1.8],[.12,1.5],[.12,1.62],[.07,1.78],[-.07,1.78],[-.12,1.62],[-.12,1.5],[-.24,1.35],[-.24,.85],[-.16,.8]],.03,'#8c5d8a'),B(.9,.5,.02,'#d8c0d4',0,1.95,-.02)),-Math.max(q,2.2)+.5,q<2?y:0,q<2?1.8:-.1,.25),
 coffee:(q,y)=>at(scooter(),-Math.max(q,2.6)-1,y,2.1),
 parents:(q,y)=>at(grp(B(.55,.35,.42,'#8c5d63'),B(.57,.36,.07,'brass'),B(.07,.36,.44,'brass'),S(.09,'brass',0,.4,0,[1.4,.7,1])),.1,y,2.3,.3),
 golf:(q,y)=>at(grp(C(1.3,1.3,.05,'#7f9160',0,0,0,40),C(.012,.012,2,'white',.5,.05,-.3,6),E('gflag',[[0,0],[.45,-.13],[0,-.28]],.015,'#a83a2a',.5,2.03,-.3),S(.04,'white',-.35,.09,.35)),-Math.max(q,2.6)-2.6,y,2.4),
 gym:(q,y)=>at(grp(B(.75,.16,1.7,'dark'),B(.55,.02,1.5,'#6a6763',0,.16,0),[-1,1].map(s=>limb([s*.33,.1,-.6],[s*.33,1.2,-.75],.03,.03,'grey',7)),B(.7,.3,.06,'dark',0,1.15,-.75),B(.3,.55,.04,'#46566b',-.12,.68,-.7),B(.26,.45,.04,'#d6cfc2',.2,.74,-.7)),...(q>2.7?[q*.72,0,.1]:[-3.2,y,1.9]),.3),
 bag:()=>at(grp(B(.36,.3,.16,'#b5642f'),B(.3,.42,.14,'#b5642f',.36,0,.06),[0,.36].map(x=>M(geo('hand',()=>new T.TorusGeometry(.08,.012,6,16,3.14)),'dark',x,x?.42:.3,x?.06:0))),.05,0,.95,.2),
 sub:q=>at(grp(B(2.2,.4,.4,'wood'),B(2,1.15,.06,'dark',0,.5,0),Array.from({length:12},(_,i)=>B(.42,.3,.02,['#8a4434','#46566b','#6d7a5f','#b98a35','#8c5d8a'][i*3%5],-.72+(i%4)*.48,.57+(i/4|0)*.35,.035))),0,0,-1.9,0,q<2?.6:1)
};

const DESK=c=>at(F.desk(),0,0,0,0,1.05);
const JOB={
 none:()=>grp(at(F.sofa('#7d8a92'),0,0,0,-.1),C(.09,.12,.18,'#c8392b',.75,.8,.1),B(.9,.12,.5,'#b98a35',-.1,.4,.1)),
 alba:()=>grp(B(1.8,.95,.6,'white'),B(1.86,.06,.7,'#3f7f6a',0,.95,0),B(.4,.3,.3,'dark',.45,1.01,0),at(F.shelf(1.6,1.7),0,0,-1.1),B(1.8,.4,.1,'#3f7f6a',0,1.9,-1.05)),
 small:()=>grp(DESK(),B(.5,1.1,.5,'grey',.95,0,-.1),at(F.boxes(),-1,0,-.5,.2,.7)),
 gov:()=>grp(B(2,1,.55,'wood'),B(2.1,.05,.7,'white',0,1,0),B(2,.7,.03,'glass',0,1.05,.05),B(.7,.3,.05,'#46566b',0,1.95,0),[-.95,.95].map(x=>B(.05,1.25,.05,'grey',x,1,0))),
 rider:scooter,
 work:DESK,
 shop:()=>grp(B(1.9,.95,.7,'wood'),B(2,.06,.8,'white',0,.95,0),[-.95,.95].map(x=>B(.06,2.2,.06,'walnut',x,0,-.3)),Array.from({length:8},(_,i)=>rot(B(.25,.04,1.1,i%2?'#a63a2a':'white',-.875+i*.25,2.15,.1),.32,0,0)),[-.5,-.2,.1].map(x=>C(.07,.09,.15,'white',x,1.01,.1)),B(.45,.4,.35,'grey',.6,1.01,-.05)),
 big:()=>grp(DESK(),Array.from({length:7},(_,i)=>[B(.95,.4,.8,'glass',.2,i*.46,-1.2),B(1,.06,.85,'white',.2,i*.46+.4,-1.2)])),
 doc:()=>grp(at(F.bed('#dfe8e6',.9),0,0,-.1,1.57,.95),B(.9,.9,.06,'white',.1,1.4,-1),B(.56,.17,.03,'#c8392b',.1,1.77,-.95),B(.17,.56,.03,'#c8392b',.1,1.57,-.95),B(.07,1.4,.07,'grey',.1,0,-1)),
 tuber:()=>grp([0,2.1,4.2].map(a=>limb([0,1.2,0],[Math.cos(a)*.45,0,Math.sin(a)*.45],.02,.02,'dark',5)),B(.34,.24,.26,'dark',0,1.2,0),rot(C(.1,.1,.18,'black',0,1.22,.18),1.5708,0,0),at(M(geo('ringl',()=>new T.TorusGeometry(.42,.05,10,36)),'lamp'),0,1.95,0),limb([0,1.4,0],[0,1.55,0],.02,.02,'dark',5),glow(0,1.9,.4,.9,3)),
 land:()=>grp(Array.from({length:7},(_,i)=>[B(1.6,.42,1.1,'brick',0,i*.48,0),B(1.66,.06,1.16,'white',0,i*.48+.42,0),[-.5,0,.5].map(x=>B(.28,.24,.03,(i*3+x*2|0)%4?'dark':'lamp',x,i*.48+.09,.555))])),
 chair:()=>grp(C(1.5,1.5,.05,'mine',0,0,0,40),B(2.3,.8,.8,'walnut',0,.05,.1),B(2.5,.08,1,'walnut',0,.85,.1),B(.7,.16,.06,'gold',0,.93,.5),B(.75,1.7,.16,'dark',0,.05,-.75),B(.75,.14,.6,'dark',0,.5,-.5),at(cut('waiter'),1.55,0,-.3)  ),

 paint:()=>grp(limb([-.42,0,.25],[-.1,1.95,-.05],.03,.03,'wood',7),limb([.42,0,.25],[.1,1.95,-.05],.03,.03,'wood',7),limb([0,0,-.7],[0,1.8,-.08],.03,.03,'wood',7),B(.95,.05,.12,'wood',0,.72,.16),at(rot(grp(B(1.15,.85,.04,'white'),B(1.03,.3,.02,'#8fb0b8',0,.49,.025),B(1.03,.24,.02,'#c9a94a',0,.25,.025),B(1.03,.19,.02,'#6d7a5f',0,.06,.025),S(.1,'#c8392b',.27,.6,.04,[1,1,.25])),-.12,0,0),0,.78,.16),at(rot(grp(B(.8,1.05,.04,'white'),B(.3,.6,.02,'#46566b',-.12,.2,.03),B(.26,.4,.02,'#b98a35',.18,.3,.03)),-.2,0,0),-1.05,0,-.45),C(.2,.17,.5,'walnut',.95,0,.1),[['#c8392b',-.08],['#46566b',.03],['#e3b95f',.1]].map(([c,x],i)=>C(.045,.045,.12,c,.95+x,.5,.1+(i%2)*.1,12))),
 singer:()=>grp(C(1.35,1.35,.14,'walnut',0,0,0,40),C(.18,.2,.03,'dark',0,.14,.25,20),limb([0,.15,.25],[0,1.32,.25],.018,.018,'dark',7),S(.075,'grey',0,1.4,.28,[1,1.25,1]),[-1,1].map(s=>grp(B(.5,1.15,.42,'black',s*1.05,.1,-.55),rot(C(.16,.16,.05,'grey',s*1.05,.5,-.33,18),1.5708,0,0),rot(C(.11,.11,.05,'grey',s*1.05,.98,-.33,18),1.5708,0,0))),B(.55,.28,.3,'dark',.42,.14,.3)),
 farmer:()=>grp([0,1,2].map(r=>[B(2.4,.16,.36,'#7a5a3f',0,0,-.75+r*.55),Array.from({length:6},(_,i)=>S(.15,(i+r)%2?'#7f9d5a':'#9db56f',-1+i*.4,.23,-.75+r*.55,[1,.8,1]))]),at(grp(B(.7,.34,.45,'wood'),[-.2,.02,.22].map(x=>S(.12,'#b8493a',x,.38,0))),1.1,0,.75),limb([-1.3,0,.7],[-1.2,1.5,.25],.022,.022,'wood',6),B(.3,.05,.12,'grey',-1.2,1.46,.3)),
 toon:()=>grp(DESK(),at(rot(B(.62,.42,.03,'black'),-.5,0,0),0,.8,.05),at(rot(B(.56,.36,.02,'white'),-.5,0,0),0,.83,.075),at(grp(B(.95,1.45,.04,'white'),[[-.02,1.06,.8,.28],[-.22,.72,.4,.27],[.2,.72,.36,.27],[-.02,.12,.8,.52]].map(([x,y,w,h],i)=>B(w,h,.02,['#8fb0b8','#e3b95f','#b8493a','#6d7a5f'][i],x,y,.03))),-.15,.95,-.95),[0,1,2,3,4].map(i=>B(.36,.05,.28,'paper',.72+(i%2)*.03,.77+i*.05,-.05)),C(.05,.045,.12,'white',-.62,.78,.1,14)),
 astro:()=>grp(C(.95,.95,.08,'grey',0,0,0,30),C(.36,.42,1.75,'white',0,.35,0,28),C(.42,.16,.62,'white',0,2.1,0,28),C(.18,.02,.34,'#c8392b',0,2.68,0,20),C(.425,.425,.12,'#46566b',0,.9,0,28),rot(C(.15,.15,.06,'black',0,1.72,.36,20),1.5708,0,0),[0,2.09,4.19].map(a=>at(E('fin',[[0,0],[.5,-.3],[.5,.1],[0,.75]],.05,'#c8392b'),Math.cos(a)*.36,.4,Math.sin(a)*.36,-a)),C(.3,.22,.28,'dark',0,.08,0,20))
};
const BOOK=['#8a4434','#46566b','#b98a35','#6d7a5f','#d6cfc2'];
const EDU=v=>v==='abroad'||v==='royal'?at(grp([[0,.7,'#46566b'],[.55,.55,'#b98a35']].map(([x,h,c])=>grp(B(.44,h,.26,c,x,.06,0),B(.2,.35,.02,'dark',x,h+.06,-.08)))),0,0,0):v==='free'?at(grp(C(1,1,.12,'sand',0,0,0,30),C(.32,.05,.3,'sand',.3,.1,.1),B(.2,.2,.2,'#8a4434',-.4,.1,.3)),0,0,0):
 at(grp(at(F.table(1,.55),0,0,0,0,.85),at(F.chair(),0,0,.55,3.14,.85),Array.from({length:v==='cram'?26:6},(_,i)=>at(B(.34,.062,.26,BOOK[i%5]),-.2+Math.sin(i*2)*.02,.64+.031+i*.064,0,Math.sin(i*3)*.25))),0,0,0);


const AGE=y=>y<4?'b':y<13?'k':y<20?'t':y<42?'y':y<65?'m':'o',who=(t,y,f)=>cut('p'+(t%4+1)+AGE(y),0,f),self=(t,y,f)=>cut(face9(t,y),0,f),landlord=me=>cut(me%2?'dad':'rich');
const TOY={b:()=>at(grp(B(1.5,.07,.8,'wood',0,.36,0),[-1,1].flatMap(x=>[-1,1].map(z=>B(.07,.36,.07,'wood',x*.66,0,z*.32))),['#f3ede4','#f2c14e','#c9877c','#8a9468'].map((c,i)=>B(.42,.09,.34,c,-.42,.43+i*.09,0)),[[0,0],[.13,0],[.065,.11]].map(([x,y])=>S(.075,'#c8392b',.12+x,.5+y,.05)),C(.05,.05,.3,'white',.52,.43,0,16),B(.2,.03,.14,'#8a9468',.45,.43,.22)),1.15,0,3.2),
 k:()=>at(grp([-1,1].flatMap(x=>[-1,1].map(z=>limb([x*1.1,0,z*.7],[x*1.1,2.2,0],.05,.05,'#c8392b',8))),limb([-1.15,2.2,0],[1.15,2.2,0],.05,.05,'#c8392b',8),[-.5,.5].map(x=>[[-.2,.2].map(d=>limb([x+d,2.2,0],[x+d,.55,.12],.012,.012,'grey',5)),B(.5,.05,.24,'#f2c14e',x,.52,.12)])),2.9,0,3.5,-.3),
 t:()=>at(grp(EDU('cram')),-.1,0,-1)};
const isP=a=>['dual','single','landlord','heir'].includes(a.mate);

let now={};

function castCut(n,a){const me=a.me|0,Y=a.y??30,K=a.ages||[],b=n.replace(/\d+$/,''),i=+(n.match(/\d+$/)||[1])[0]-1,f=i%2;
  const P={me:[me,Y],f:[me+1+i,Y],kid:[me+[2,3,1,0,2][i%5],K[i]??8],boss:[me+2,52],co:[me+[3,1,2][i%3],31],boy:[me+[3,2,1,4][i%4],9],teen:[me+3,17],old:[me+[1,3,2,4][i%4],75],pal:[me+3,Y],man:[me+2,42],twin:[me,Y],young:[me,a.young??30]}[b];
  if(/^(me|twin|young)$/.test(b))return self(me,P[1],b==='twin');const who9=who;if(b==='mate')return a.mate==='landlord'?landlord(me):a.mate==='ai'?cut('robot',1.8):who9(me+1,a.mate==='cyborg'?30:Y);
  return P?who9(P[0],P[1],b==='twin'||b==='man'||f):b==='staff'?cut('waiter',0,f):b==='mom'?cut(mom9(me,Y)):CAST[b]?cut(b):grp()}
const WID=n=>/^(kid|boy|cat|dog|turtle|both)/.test(n)?.8:/^horse/.test(n)?2:/^(bench|dance)/.test(n)?1.3:.92;
function stage(a){const q=a.show,home=q.set==='home',W={},k=a.home,s=home?null:SETS[q.set]||SETS.street,w=home?ROOMS[k][0]:s.w||4.4,top=home?ROOMS[k][2]+(TWO.includes(k)?2.7:.3):s.h||3;
  now={fit:home?FIT[k]:w+1,top,car:0,old:0,kids:0,pet:'none',base:k==='base'};
  if(home){W.ground=[LANDS[k]||k==='river'?k+'1':k,()=>town(k,1)];W.slab=[['h',k],()=>plot(k,1)];W.home=[k,()=>roomOf(k)];if(w>3)W.nook=[k,()=>nook(k)]}
  else{W.ground=['x',()=>grp()];W.slab=[['s',q.set],()=>s.g?s.g():base(w+1.6,s.d||4.6,s.f)];W.set=[q.set,()=>s.b(a)]}
  const van=home&&k==='van',[ox,oz,oy]=home?[0,van?1.55:.62,0]:s.o||[0,.9,0],L=q.cast,sum=L.reduce((x,n)=>x+WID(n),0),fit=Math.min(1,(w+(home?0:.9))/Math.max(.1,sum));let x=ox-sum*fit/2;
  L.forEach((n,i)=>{const d=WID(n)*fit;W[n]=[[n,a.me,AGE(a.y??30),i,L.length,q.set,a.mate,k,n[0]==='k'?(a.ages||[]).map(AGE):0,0],()=>at(castCut(n,a),0,0,0)];W[n].pos=[x+d/2,oy,oz+(i%2?-.12:.1)+(fit<.8?(i%3)*.25:0)];x+=d});

  if(L.length>4){const K=L.filter(n=>/^(kid|boy|cat|dog|both|turtle)/.test(n)),up=K.filter(n=>/^(kid|boy)/.test(n)).slice(0,Math.max(0,Math.ceil((K.length*2-L.length)/2))),fr0=K.filter(n=>!up.includes(n)),pt=fr0.filter(n=>!/^(kid|boy)/.test(n)),kd=fr0.filter(n=>/^(kid|boy)/.test(n)),hf=Math.ceil(kd.length/2),fr=[...kd.slice(0,hf),...pt,...kd.slice(hf)],bk=L.filter(n=>!fr.includes(n));for(const [R,z,gap] of [[bk,oz-.55,.74],[fr,oz+.5,.7]])R.forEach((n,i)=>W[n].pos=[ox+(i-(R.length-1)/2)*gap+(R.length===bk.length&&R.length===fr.length?(R===bk?-.2:.2):0),oy,z+(i%2)*.06])}

  const in9=x=>{const m=Math.max(.45,w/2-.6);return home&&!van&&w<4.4&&Math.abs(x)<2.2?Math.max(-m,Math.min(m,x)):x};if(home&&L.length===1&&(q.props||[]).length===1){const x0=q.props[0][1],d=x0-in9(x0);if(d)W[L[0]].pos[0]=in9(-Math.sign(x0)*Math.min(.8,.25+Math.abs(d)))}
  for(const [n,px0,pz,py] of q.props||[]){const px=in9(px0),dz=van?.95:0,id=n.replace(/=.*/,''),P=PROPS[id]||PROPS[id.replace(/\d+$/,'')];if(!P)continue;W['$'+n]=[[n,px,pz,py,q.set],()=>at(grp(P(n.split('=')[1])),px,py||oy,pz+dz)]}
  return W}


const raw=c=>{if(!T||!/^#/.test(c))return c;const k='r'+c;if(!MAT[k]){const q=new T.Color(c).convertLinearToSRGB();MAT[k]={color:'#'+q.multiplyScalar(.8).getHexString(T.LinearSRGBColorSpace),roughness:1}}return k};
const base=(w,d,c='#9db077',z=0)=>grp(B(w,.26,d,raw(c),0,-.27,z),B(w+.02,.12,d+.02,'r#b57f45',0,-.4,z));raw('#b57f45');
const plot=(k,ev)=>{const w=ROOMS[k][0],g=GROUND[k],c={felt:'#94ad69',sand:'#dfc48d',conc:'#a9b582',grey:'#bdb6a4',white:'#e6e4de',ice:'ice'}[g]||'#9db077',W=ev?w+1.4:({gang:21,river:17.6,city:13.6,pangyo:14.6,hanok:14.6}[k]||w+5.4),D=ev?5.6:9.4,z=ev?-.6:.9;
  if(k==='river')return ev?grp(base(W,D,'#a9835f',z),under(-W/2,W/2,z-D/2,z+D/2,3)):grp(B(15,.26,9.4,'white',0,-.4,.9),B(14.8,.13,9.2,'wood',0,-.14,.9),under(-7.5,7.5,-3.8,5.6,11),fence(-7.4,7.4,-3.7,5.5,.95,.4));
  if(k==='mind')return ev?grp(B(W,.26,D,raw('#d9d0ea'),0,-.27,z),B(W+.02,.1,D+.02,'#7fd0da',0,-.4,z)):grp(B(17.4,.3,9.6,raw('#d9d0ea'),0,-.32,.8),B(17.5,.1,9.7,'#7fd0da',0,-.45,.8),RG(18,i=>B(.05,.02,9.5,'#7fd0da',-8.5+i,-.015,.8)),RG(10,i=>B(17.3,.02,.05,'#7fd0da',0,-.012,-3.7+i)),RG(15,i=>{const s=.4+(i*5%3)*.2;return B(s,s,s,['#d9d0ea','#7fd0da','#f2a9c0'][i%3],-8.3+i*1.19,-.75-(i*7%5)*.42,5-(i%4)*.35)}));
  if(LANDS[k])return ev?base(W+1.4,D,k==='mars'?RED:'#dfc994',z):grp(base(21,19,k==='deep'?'#dfc994':RED,-.6),k==='mars'?C(8.5,8.5,.03,raw('#d29a76'),0,-.01,1.2,56):B(17,.03,12,raw('#efe2bd'),0,-.01,1.6));
  if(k==='base')return grp(base(W,D,c,z),[-1,1].map(s=>B((W-w)/2-.2,1.5,3.6,'#b98f63',s*(w/2+.15+(W-w)/4),-.02,-.7)),[-1,1].map(s=>B((W-w)/2-.2,.1,3.6,'#9db077',s*(w/2+.15+(W-w)/4),1.46,-.7)));
  if(k==='pent'&&!ev)return grp(B(W-2.6,.26,D,'conc',0,-.27,z),B(W-2.5,.5,.06,'glass',0,0,z+D/2-.05),Array.from({length:7},(_,i)=>[B(W-2.9,.82,D-.3,'black',0,-1.2-i*1.1,z),B(W-2.6,.2,D,'white',0,-1.4-i*1.1,z)]));
  if(k==='pent')return grp(base(W,D,c,z),Array.from({length:3},(_,i)=>[B(w+.2,1.1,4.4,'white',0,-1.55-i*1.25,-1.2),B(w-.4,.7,4.44,'dark',0,-1.35-i*1.25,-1.2),B(w+.5,.12,4.8,'white',0,-.55-i*1.25,-1.2)]));
  return grp(base(W,D,c,z),k==='jeju'?B(W,.05,2,'#7fb0b8',0,-.02,z-D/2+.5):0,ev||['river','gang','pangyo'].includes(k)?0:[tree(-W/2+.9,-2.6,4,0,k==='hanok'?4:3),k==='hanok'||k==='mansion'?pine(W/2-.9,-2.4,4.2):tree(W/2-1,-2.8,3.6,0,2)],ev||['rent','gosi','parents','seoul','metro','jeonse','shoph','gang','river','city'].includes(k)===false?0:[B(W,.03,1,'#e4dfd2',0,-.015,3.6)])};
function want(a,end){if(a.show)return stage(a);const on=k=>!a.on||a.on[k],two=isP(a)&&on('mate'),W={},ai=end==='ai',home=ai?'cube':a.home,has=!!(on('home')||a.fam&&!a.row);
  const land=end==='cryo'?'ice':has?home:'yard',w=has?ROOMS[home][0]:5.6,q=w/2,tight=has&&w<3,y0=a.axo||has&&home==='pent'?0:-.12,top=!has?2.2:home==='van'?3.3:tight?5.1:ROOMS[home][2]+(TWO.includes(home)?2.7:home==='hanok'?1.6:.2);
  W.ground=[land,()=>town(land)];if(a.axo)W.slab=[[land,has],()=>has?plot(land):base(9.5,9.4,'#9db077',.9)];const ax=!!a.axo;if(has)W.home=[[home,ax],()=>roomOf(home,ax)];

  const at0=a.at||'',PK=typeof PICKS==='undefined'||!ax?null:PICKS,plus=(L,id)=>{for(const n in L||{})W[n]=[L[n].length>1?[id,n,a.me|0,AGE(a.y??30),!!a.snap,!!a.huddle,a.at!=='home']:[id,n],()=>at(grp(L[n](q,a)),0,0,0)]};
  if(PK&&has){plus(PK.home[home]?.on,home);if(at0==='home')plus(PK.home[home]?.now,home)}
  const side=tight?3.8:Math.max(q,2.6),len={bike:1.8,used:3.2,sedan:4.6,sport:4.6,driver:5.6,yacht:5.4,jet:4.6,bus:at0==='car'?5.2:0}[a.car]||0;
  now={fit:has?FIT[home]:5.2,top,car:(a.car!=='bus'||at0==='car')&&!ai&&on('car')&&len?[side+.25,side+.25+len]:0,old:!ai&&on('old')?-side-2.5:0,kids:0,pet:a.pet,base:home==='base'};
  const wed=two&&!ai&&a.wed!=='paper'&&on('wed');
  const me=a.me|0,Y=a.y??30;
  if(a.row){W.me=[['row',me],()=>at(self(me,1),0,0,.75)];return W}
  if(on('par')&&a.on)W.par=[[Y<4,a.fam,a.pov,mom9(me,Y)],()=>a.pov?a.fam==='gran'?at(cut('gran'),0,0,2.2):grp(at(cut('dad'),-.85,0,2.1),at(cut(mom9(me,Y)),.25,0,2.15),at(cut('gran'),1.35,0,2.2)):a.fam==='gran'?at(cut('gran'),.35,0,2.2):grp(at(cut('dad'),-2,0,2.1),at(cut(mom9(me,Y)),.45,0,2.1),Y<4?at(cut('gran'),-3.2,0,2.2):0)];
  if(a.debt&&on('debt')&&a.on)W.debt=['d',()=>at(grp([[0,0,1],[.95,0,.8],[.3,1,.75]].map(([x,y,s])=>[B(s*.85,s*.8,s*.7,'#bd9566',x,y*.8,0),B(.24,.3,.02,'#c8392b',x,y*.8+.25,s*.35+.01)])),4.9,0,2.4,-.2)];
  if(a.clone===2)W.clone=[['me',AGE(Y),me],()=>at(self(me,Y,1),.1,y0,2.4)];
  if(a.clone===1)W.clone=['c',()=>grp([0,1,2].map(i=>at(cut('waiter'),1.5+i*.8,y0,1.9-i*.2)))];
  if(on('toy')&&a.on)W.toy=[AGE(Y),k=>TOY[k]()];
  const ME=at0==='job'&&on('job')?[q+.1,0,2.3]:at0==='car'&&now.car?a.car==='sedan'?[Math.max(.6,q-1.2)-1.1,0,5.3]:[Math.max(.6,q-1.2)+(a.car==='used'?len*.5+.45:-len*.5-.35),0,4.5]:at0==='old'&&now.old?[-Math.max(1.2,q-1.3)+2.5,0,4.5]:at0==='pet'&&a.pet!=='horse'&&a.pet!=='none'?[.5,0,1.9]:at0==='home'&&PK?.home[home]?.me||[-.6,has?0:y0,.75];
  if(!a.pov)W.me=[[me,end,AGE(Y),ME],()=>at(grp(self(me,Y),end==='cryo'?B(1.1,2.1,.8,'acryl'):0),...ME)];
  if(two)W.mate=[[a.mate,me,end,AGE(Y)],()=>at(a.mate==='landlord'?landlord(me):who(me+1,Y),.75,has?0:y0,.7)];

  if(a.mate==='cyborg'&&on('mate'))W.mate=[['cy',me],()=>at(grp(C(.62,.55,.14,'dark',0,0,0,32),C(.5,.5,.03,'#7fc4d6',0,.14,0,32),at(who(me+1,30),0,.16,0),B(.16,1.5,.1,'grey',.62,0,-.25),B(.3,.42,.12,'dark',.62,1.3,-.25),B(.2,.1,.02,'#6fd08a',.62,1.52,-.18),limb([.62,.9,-.2],[.12,1.15,-.06],.025,.025,'#c8392b',6),glow(0,.5,.5,.6,2)),.9,has?0:y0,.6)];
  if(a.mate==='ai'&&on('mate'))W.mate=['ai',()=>at(cut('robot'),.8,has?0:y0,.6)];
  if(a.mate==='friends'&&on('mate'))W.mate=[['f',me,end,AGE(Y)],()=>grp(at(who(me+1,Y),.45,has?0:y0,.7),at(who(me+2,Y),1.4,tight?y0:has?0:y0,tight?1.5:.5))];
  if(wed)W.wed=[[a.wed,!!a.kids,y0],()=>{const front=(...g)=>at(grp(...g),.08,y0,.45);const row=(n,m)=>[-1,1].flatMap(s=>Array.from({length:n*m},(_,i)=>at(F.chair('white'),s*(1.95+(i%m)*.6),0,1.9+(i/m|0)*.6,Math.PI))),arch=c=>grp([-1,1].map(s=>B(.08,2.5,.08,'white',s*1.25,0,1.55)),B(2.6,.08,.08,'white',0,2.5,1.55),Array.from({length:c},(_,i)=>{const t=i/c;return S(.09+(i*7%5)*.018,['#efe6da','#c9877c','#8a9468','#f3ede4'][i%4],t<.3?-1.25+Math.sin(i)*.07:t<.7?-1.25+(t-.3)*6.25:1.25+Math.sin(i)*.07,t<.3?.9+t*5.6:t<.7?2.55+Math.sin(i*2)*.06:2.58-(t-.7)*5.6,1.58+Math.cos(i*3)*.06)})),
    cake=(n)=>at(grp(C(.42,.42,.7,'white',0,0,0,30),Array.from({length:n},(_,i)=>[C(.34-i*.07,.34-i*.07,.17,'#f6f0e6',0,.7+i*.17,0,30),C(.345-i*.07,.345-i*.07,.03,'#c9877c',0,.7+i*.17,0,30)]),at(grp(at(self(me,30),-.7,0,0),at(who(me+1,30),.7,0,0)),0,.7+n*.17,0,0,.3)),2.1,0,1.1);
    return a.wed==='hotel'||a.wed==='top'?front(arch(90),a.kids?0:row(3,3),cake(4),B(1.5,.02,1.9,'red',0,0,2.3),at(cut('dance'),-2.3,0,1.1)):a.wed==='avg'?front(arch(40),a.kids?0:row(2,2),cake(3)):front(cake(2))}];

  const G=a.ages||{1:[at0==='kids'?1:8],2:[9,3],3:[14,8,2],5:[17,14,8,8,2]}[a.kids]||[];
  if(G.length&&on('kids'))now.kids=G.length,W.kids=[[me,G.map(AGE)],()=>grp(G.map((y,i)=>at(who(me+[2,3,1,0,2][i],y,i%2),[1.75,-1.75,2.65,-2.6,.08][i],y0,[1.9,1.95,2.2,2.2,2.5][i])))];
  if(a.kids&&!end&&on('edu'))W.edu=[[a.edu,y0],()=>at(grp(EDU(a.edu)),3.4,y0,1.8)];
  const P=a.pet;if(P!=='none'&&on('pet'))W.pet=[P,()=>P==='cats'?grp([0,1,2,3,4].map(i=>at(cut('cat',[.62,.5,.7,.55,.6][i],i%2),-2.5+i*.62,y0,2.2+(i%2)*.25))):P==='both'?at(cut('both'),-1.2,y0,2.2):at(PET[P](),P==='horse'?-2.3:-1.15,y0,P==='horse'?1.6:2.2)];
  const lot=at0==='car'&&a.car==='sedan';if(now.car)W.car=[[a.car,home,has,ax,lot],()=>at(CAR[a.car](),ax?Math.max(.6,q-1.2):side+.25+len/2,y0+(a.car==='jet'?.78:0),lot?3.2:ax?4.3:2.4,lot?-Math.PI/2:0,a.car==='yacht'?.8:a.car==='jet'?.62:1)];
  if(now.car&&ax&&home==='river'&&!a.snap){const x=Math.max(.6,q-1.2);W.pad=[[a.car,lot],()=>lot?pad3(x,3.2,10.6,4.6):pad3(x+.2,4.3,5.6,2.3)]}

  if(PK&&at0&&on(at0)&&at0!=='home')plus(PK[at0]?.[a[at0]]?.now,at0+a[at0]);
  const jx={base:1.1,parents:1.35,rent:1.05,hanok:1.7,van:2.2}[home]||w*.24,job=!ai&&!end&&on('job')&&(a.on||a.job!=='work');
  if(job)W.job=[[a.job,home,has,ax],()=>at(JOB[a.job](),...(ax&&has?[q+1.35,y0,1.1]:!has?[2,y0,0]:tight||home==='van'?[2.35,y0,1.9]:[jx,0,-1.05]),-.12,ax?({land:.8,big:.9}[a.job]||1.05):{land:.58,big:.66,astro:.8}[a.job]||.86)];
  if(has&&(!job||tight||ax))W.nook=[home,()=>nook(home)];
  if(now.old)W.old=[[a.old,home,has,ax],()=>at(OLDP[a.old](),ax?-Math.max(1.2,q-1.3):now.old,y0,ax?4.2:now.base&&has?2.5:.7)];
  if(!ai&&on('ex'))for(const e of a.ex)W['x'+e]=[[e,home,has],()=>EXP[e](q,y0,top)];
  if(end)W.end=[end,()=>at(grp(END[end]()),0,y0,0)];if(a.snap)lineup(a,W,me,Y,G);if(a.huddle)huddle(a,W,me,Y,G,y0);

  if(a.huddle&&a.life&&home==='river'){const x=-4.95+(W.pet?({cats:1.1,horse:1.6}[a.pet]||.7)/2:0);for(const k of ['me','mate','kids','pet'])if(W[k]){const [s,f]=W[k];W[k]=[[s,'side',x],()=>grp(at(grp(f()),x,0,-.8))]}}
  return W}

function lockup(a,W,e,Z){const far=a.home;if(far==='river')W.front=[['lock',far],()=>grp(B(18,.26,7.9,'white',0,-.4,8.75),B(17.8,.13,7.7,'wood',0,-.14,8.75),fence(-8.9,8.9,4.9,12.6,.8),under(-9,9,4.8,12.7,3))];
  if(W.pet&&a.pet==='horse')W.pet=[['lock',e,Z],()=>at(grp(PET.horse()),-(e+.75),0,Z-1.1,0,.85)];
  if(W.car&&a.car!=='bus'){const c=a.car,x=Math.max(1.9,e+.75);W.car=[['lock',c,e,far],()=>c==='jet'?/* 낮은 집에서는 하늘을 날고, 높은 건물과 돔 앞에서는 마당에 세워 둔다. 건물 앞을 나는 그림은 만들지 않는다 */['yard','jeju','hanok','city','pangyo','pent','mansion'].includes(far)?at(CAR.jet(),2,7.4,Z-5.5,.35,.5):at(CAR.jet(),x+.3,.34,Z-2.6,-.95,.42):c==='yacht'?at(CAR.yacht(),x+.35,0,Z-2.5,-.95,.4):c==='bike'?at(CAR.bike(),x-.75,0,Z-1,-.75,.86):at(CAR[c](),x-.1,0,Z-2.7,-1.2,c==='driver'?.6:.7)]}}

function lineup(a,W,me,Y,G){const far=a.home,Z=far==='mansion'?10:far==='deep'||far==='mars'?6:8,fr=a.mate==='friends',M=[0],two=isP(a)||a.mate==='cyborg'||a.mate==='ai',n=G.length,big=G.map((y,i)=>[y,i]).filter(q=>q[0]>=9),wee=G.map((y,i)=>[y,i]).filter(q=>q[0]<9),line=[...(fr?['f1','me','f2']:two?['me','mate']:['me']),...big.map(q=>q[1])],d=.74,X=i=>(line.indexOf(i)-(line.length-1)/2)*d,wx=k=>(k-(wee.length-1)/2)*.62;
  for(const k of ['wed','edu','job','nook','old'])delete W[k];for(const k in W)if(/^x/.test(k))delete W[k];
  if(far==='river'){W.slab=[['snap','river'],()=>grp(B(11.3,.3,5.4,'white',-1.95,-.32,-.9),under(-7.6,3.7,-3.6,1.7,8))];W.front=[['snap','river'],()=>grp(B(18,.26,7.9,'white',8.1,-.4,8.75),B(17.8,.13,7.7,'wood',8.1,-.14,8.75),fence(-.8,17,4.9,12.6,.8),[3.6,5.2].map(x=>[B(1.3,.4,.45,'#a9835f',x,0,5.3),RG(3,j=>S(.24,j%2?'#7f9d5a':'#9db56f',x-.4+j*.4,.52,5.3))]),under(-.9,17.1,4.8,12.7,3))]}
  else if(far==='deep')W.front=[['snap',far],()=>B(30,.02,19,raw('#efe2bd'),3,.03,5)];
  else if(far==='mars')delete W.front;
  else W.front=[['snap',a.home],()=>B(30,.02,14,raw({jeju:'#dfc48d',hanok:'#dfc48d',mind:'#d9d0ea'}[a.home]||'#9db077'),0,-.03,Z+1)];
  W.me=[[me,'snap',AGE(Y),X('me'),Z],()=>at(self(me,Y),X('me'),0,Z)];
  if(fr)W.mate=[['f','snap',me,AGE(Y),Z],()=>grp(at(who(me+1,Y),X('f1'),0,Z),at(who(me+2,Y),X('f2'),0,Z))];
  else if(two)W.mate=[[a.mate,'snap',me,AGE(Y),X('mate'),Z],()=>at(a.mate==='ai'?cut('robot'):a.mate==='landlord'?landlord(me):who(me+1,a.mate==='cyborg'?30:Y),X('mate'),0,Z)];
  if(n)W.kids=[['snap',me,G.map(AGE),line.length,Z],()=>grp(G.map((y,i)=>{const k=wee.findIndex(q=>q[1]===i);return at(who(me+[2,3,1,0,2][i],y,i%2),k<0?X(i):wx(k),0,k<0?Z:Z+.75)}))];
  const e=line.length*d/2,P=a.pet;if(W.pet)W.pet=[['snap',P,e,Z],()=>P==='cats'?grp([0,1,2,3,4].map(i=>at(cut('cat',[.62,.5,.7,.55,.6][i],i%2),[-e-.3,-e-.75,e+.25,e+.7,-.35][i],0,Z+.7+(i%2)*.2))):P==='both'?at(cut('both'),-e-.45,0,Z+.5):at(PET[P](),P==='horse'?-e-.75:-e-.4,0,P==='horse'?Z-.7:Z+.6)];
  if(a.car!=='bus'&&W.car){const L={bike:1.8,used:3.2,sedan:4.6,sport:4.6,driver:5.6,yacht:5.4,jet:4.6}[a.car],s=a.car==='yacht'?.5:a.car==='jet'?.6:.86;W.car=[['snap',a.car,e,Z],()=>at(CAR[a.car](),e+.15+L*s*.3,a.car==='jet'?.5:0,Z-1.9,-.12,s)]}

  if(a.lock)lockup(a,W,e,Z);const X0=(a.lock?{mind:1}:{river:9.6,mind:1,deep:5.6})[far]||0;if(X0)for(const k of ['me','mate','kids','pet','car'])if(W[k]){const [s,f]=W[k];W[k]=[[s,far],()=>grp(at(grp(f(s)),X0,0,0))]}}

function huddle(a,W,me,Y,G,y0){const fr=a.mate==='friends',big=G.map((y,i)=>[y,i]).filter(q=>q[0]>=9),wee=G.map((y,i)=>[y,i]).filter(q=>q[0]<9),line=[...(fr?['f1','me','f2']:W.mate?['me','mate']:['me']),...big.map(q=>q[1])],X=i=>(line.indexOf(i)-(line.length-1)/2)*.7,wx=k=>(k-(wee.length-1)/2)*.6,Z=1.7,F=2.4,tag='h'+line.length+','+wee.length,half=Math.max(line.length*.7,wee.length*.6)/2;
  W.me=[[me,AGE(Y),tag],()=>at(self(me,Y),X('me'),y0,Z)];
  if(W.mate)W.mate=[[a.mate,me,AGE(Y),tag],()=>fr?grp(at(who(me+1,Y),X('f1'),y0,Z),at(who(me+2,Y),X('f2'),y0,Z)):at(a.mate==='ai'?cut('robot'):a.mate==='landlord'?landlord(me):who(me+1,a.mate==='cyborg'?30:Y),X('mate'),y0,Z)];
  if(W.kids)W.kids=[[me,G.map(AGE),tag],()=>grp(G.map((y,i)=>{const k=wee.findIndex(q=>q[1]===i);return at(who(me+[2,3,1,0,2][i],y,i%2),k<0?X(i):wx(k),y0,k<0?Z:F)}))];
  const P=a.pet;if(W.pet)W.pet=[[P,tag],()=>P==='cats'?grp([0,1,2,3,4].map(i=>at(cut('cat',[.62,.5,.7,.55,.6][i],i%2),[-1,1,-1,1,-1][i]*(half+.3+(i>>1)*.4),y0,F+(i%2)*.2))):P==='both'?at(cut('both'),-half-.45,y0,F):at(PET[P](),P==='horse'?-half-1:-half-.4,y0,P==='horse'?Z-.4:F)]}

const groupOf=k=>/^(slab|nook|o\d)$/.test(k)?'home':k==='edu'?'kids':k==='pad'?'car':/^v\d$/.test(k)?'view':k;
const END={
 ai:()=>grp([[-2.1,1.9,.6],[2.1,1.9,-.6],[3.3,1.6,-.5]].map(([x,z,r])=>at(cut('robot',2),x,0,z)),Array.from({length:14},(_,i)=>B(.6,.42,.45,'#bd9566',1.3+(i%4)*.66,(i/4|0)*.43,2.7)),Array.from({length:14},(_,i)=>B(.08,.425,.455,'#4f7a74',1.3+(i%4)*.66,(i/4|0)*.43,2.7)),[[-2.4,5.7],[.6,6.1],[2.6,5.5]].map(([x,y])=>grp(B(.5,.12,.3,'dark',x,y,.9),B(.3,.24,.26,'#bd9566',x,y-.26,.9),[-1,1].map(s=>C(.2,.2,.02,'grey',x+s*.35,y+.12,.9))))),
 lotto:()=>grp(Array.from({length:9},(_,i)=>Array.from({length:9-i},(_,j)=>B(.38,.16,.7,'gold',2.3+(j-(9-i)/2)*.4,i*.165,2.2))),Array.from({length:60},(_,i)=>{const m=C(.13,.13,.025,'gold',-4+(i*1.93%8),.01+(i%3)*.02,1.4+(i*.77%1.9));m.rotation.z=(i%5-2)*.05;return m})),
 cryo:()=>grp(Array.from({length:7},(_,i)=>at(grp(B(1.1,2.2,1,'acryl'),B(1.2,.12,1.1,'grey',0,-.06,0)),-5.2+i*1.5+(i>2?1.6:0),.06,1.9)),Array.from({length:4},(_,i)=>B(3+i*.6,.06,1.2,'ice',-5+i*3.4,.0,3.2-(i%2)*.4))),
 past:()=>grp(at(grp(C(.7,.8,.2,'white',0,0,0,30),B(.1,.5,.1,'dark',0,.2,0),rot(C(1.15,1.15,.16,'gold',0,1.75,0,48),1.5708,0,0),B(.13,1.1,.24,'white',-.24,1.28,0),[1.96,1.56].map(y=>rot(M(geo('b',()=>new T.TorusGeometry(.2,.055,8,20,3.7)),'white',.0,y,.1),0,0,-1.85))),1.8,0,2,-.25),[0,1].map(i=>at(B(.62,.07,.62,'#bd9566'),1,.04+i*.075,2.5,i*.2)))
};

function bake(g){g.updateMatrixWorld(true);const KM=new Map(),out=new T.Group(),p=V(),n=V(),N3=new T.Matrix3();g.traverse(o=>{if(o.isLight||o.userData.keep){const c=o.clone();o.matrixWorld.decompose(c.position,c.quaternion,c.scale);c.userData=o.userData;if(o.userData.cut){c.customDepthMaterial=MT.get(o.userData.cut);c.castShadow=true;c.receiveShadow=false;(out.userData.cuts=out.userData.cuts||[]).push(c)}out.add(c);return}if(!o.isMesh)return;if(!KM.has(o.material))KM.set(o.material,[[],[],[]]);const [P,Q,U]=KM.get(o.material),s=o.material.userData.s,ge=o.geometry,a=ge.attributes.position,b=ge.attributes.normal,ix=ge.index;N3.getNormalMatrix(o.matrixWorld);
   for(let i=0,L=ix?ix.count:a.count;i<L;i++){const j=ix?ix.getX(i):i;p.fromBufferAttribute(a,j).applyMatrix4(o.matrixWorld);n.fromBufferAttribute(b,j).applyMatrix3(N3).normalize();P.push(p.x,p.y,p.z);Q.push(n.x,n.y,n.z);const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);ay>.7?U.push(p.x*s,p.z*s):ax>az?U.push(p.z*s,p.y*s):U.push(p.x*s,p.y*s)}});
  for(const [m,[P,Q,U]] of KM){const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('normal',new T.Float32BufferAttribute(Q,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.computeBoundingSphere();const o=new T.Mesh(ge,m);o.castShadow=!m.transparent&&m!==MT.get('ceil')&&m!==MT.get('field');o.receiveShadow=true;if(m.transparent)o.renderOrder=2;out.add(o)}
  out.userData.box=new T.Box3().setFromObject(out);return out}

function stack(o){const out=new T.Group(),L=o.isMesh?[]:[...o.children],n=Math.min(9,L.length),cuts=[];
  if(n<3)out.add(bake(grp(o)));
  else{o.updateMatrixWorld(true);const low=new Map(L.map(c=>[c,Math.round(new T.Box3().setFromObject(c).min.y*4)]));L.sort((a,b)=>low.get(a)-low.get(b));for(let i=0;i<n;i++){const g=new T.Group();g.position.copy(o.position);g.quaternion.copy(o.quaternion);g.scale.copy(o.scale);for(const c of L.slice(Math.round(i*L.length/n),Math.round((i+1)*L.length/n)))g.add(c);out.add(bake(g))}}
  for(const g of out.children)cuts.push(...g.userData.cuts||[]);if(cuts.length)out.userData.cuts=cuts;out.userData.box=new T.Box3().setFromObject(out);return out}

const SUN=[-.62,.72,.8,.03,'#ffeed4',1.75],AIR=['#e9eff4',1.15],MAX=120;let dark=0;const BG={c0:{value:null},c1:{value:null},p0:{value:null},p1:{value:null},mist:{value:9}};let A,P1,P2,quad,qs,qc,mix,show,n=0,W0=0,H0=0,busy=0,view=null,goal=null,slow=0,last=0;
const ABS=Math.abs,hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
function targets(w,h){for(const t of [A,P1,P2])t?.dispose();const o={type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter};A=new T.WebGLRenderTarget(w,h,{...o,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});/* 깊이를 24비트로. 그냥 두면 16비트라 가까이 붙은 면이 번갈아 보이며 번쩍인다 */P1=new T.WebGLRenderTarget(w,h,{...o,depthBuffer:false});P2=new T.WebGLRenderTarget(w,h,{...o,depthBuffer:false});W0=w;H0=h}
function sample(i,frac){const isSun=i%5===0||i%5===3,a=hal(i+1,2),b=hal(i+1,3),d=V();
  if(isSun){const q=SUN,r=Math.sqrt(a)*q[3],t=b*6.2832;d.set(q[0]+Math.cos(t)*r,q[1]+Math.sin(t)*r*.6,q[2]+Math.sin(t)*r).normalize();sun.color.set(q[4]);sun.intensity=q[5]/frac*(dark?.42:1);if(dark)sun.color.set('#aebfe6')}
  else{const y=.06+.94*a,r=Math.sqrt(1-y*y),t=b*6.2832;d.set(Math.cos(t)*r,y,Math.sin(t)*r);sun.color.set(AIR[0]);sun.intensity=AIR[1]/(1-frac)*(dark?.45:1);if(dark)sun.color.set('#8c9fcf')}
  sun.position.copy(d).multiplyScalar(40);sun.shadow.needsUpdate=true;
  proj(hal(i+1,5)-.5,hal(i+1,7)-.5);ren.setRenderTarget(A);ren.clear();ren.render(scene,cam);
  mix.uniforms.a.value=A.texture;mix.uniforms.b.value=P1.texture;mix.uniforms.k.value=1/(n+1);quad.material=mix;ren.setRenderTarget(P2);ren.render(qs,qc);[P1,P2]=[P2,P1];n++}

let OLD=null;const XF={value:0};function ghost(){if(still||!A||!n||document.hidden)return;const {width:w,height:h}=A;if(!OLD||OLD.width!==w||OLD.height!==h){OLD?.dispose();OLD=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false})}const g9=S1&&S1.width===w&&S1.height===h?S1:P1;mix.uniforms.a.value=g9.texture;mix.uniforms.b.value=g9.texture;mix.uniforms.k.value=1;quad.material=mix;ren.setRenderTarget(OLD);ren.render(qs,qc);ren.setRenderTarget(null);XF.value=1;busy=1}


let S1=null,S2=null,EA=1,ease=null;function present(e=1){const {width:w,height:h}=P1;if(!S1||S1.width!==w||S1.height!==h){S1?.dispose();S2?.dispose();const o={type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false};S1=new T.WebGLRenderTarget(w,h,o);S2=new T.WebGLRenderTarget(w,h,o);e=1}
  ease.uniforms.a.value=P1.texture;ease.uniforms.b.value=S1.texture;ease.uniforms.k.value=e;quad.material=ease;ren.setRenderTarget(S2);ren.render(qs,qc);[S1,S2]=[S2,S1];show.uniforms.a.value=S1.texture;show.uniforms.o.value=(OLD||S1).texture;quad.material=show;ren.setRenderTarget(null);ren.render(qs,qc)}

let SW=5,lag=0,hot9=0;const cap9=[];let CAP=0;/* 아이폰 절전 모드는 초당 30장으로 묶는다. 겹치는 수를 줄여도 빨라지지 않으면 되돌리고 그대로 둔다 */const rate=dt=>{if(CAP)return;hot9=dt>21?hot9+1:Math.max(0,hot9-.34);if(hot9>8&&SW>2){SW=SW>3?3:2;hot9=0;cap9.length=0}if(SW<3){cap9.push(dt);if(cap9.length>24){const q=cap9.slice().sort((a,b)=>a-b)[12];if(q>30&&q<36){CAP=1;SW=5}cap9.length=0}}};// 멈춘 뒤에는 다섯 장(해 둘, 하늘빛 셋)이 한 묶음이다. 묶음 가운데에서 보여 주면 밝기가 오르내린다
let N0=0;function draw(first){if(first){n=0;N0=slow?2:SW;for(let i=0;i<N0;i++)sample(i,N0<3?.5:N0<5?1/3:.4)}else{for(let i=0;i<(slow?1:2)&&n<MAX;i++){sample(5+n-N0,.4);if((n-N0)%5===0)present(EA)}return}present(EA)}

const FIT={gosi:6.7,base:6,parents:5.8,rent:7,local:6.8,yard:7.2,metro:6.6,jeju:6.8,seoul:6.6,jeonse:6.6,shoph:6.6,city:7,river:7,pangyo:7.8,gang:6.6,hanok:7.4,pent:7.6,mansion:8.6,van:7.4,cube:6.7,deep:7,mind:8,mars:7};
let zone='home',heard=null;

function span(k){const {fit,top,car,old,kids,pet}=now,f=fit/2,c=car||[f-1,f],o=old||-f,wide=Math.max(f,kids>2?3.5:kids||pet==='horse'||pet==='cats'?3.15:0),px=pet==='horse'?-2.3:-1.15;
  return {none:[-2.9,2.3,2.2],menu:[-3.35,1.85,2.2],kids:[-Math.max(f,kids?3.6:0),Math.max(f,kids?3.9:0),top],life:[-wide,wide,top],car:[-1.3,c[1]+.9,top],old:[o-2.6,1.2,Math.max(top,3.7)],ex:[-f-1.1,f+1.1,top+.9],all:[Math.min(-wide,old?o-2.4:0),Math.max(wide,car?c[1]+.7:0),top],
    f_us:[-1.75,1.9,2.6],f_kids:[kids>1?-2.9:-1.2,2.9,2.2],f_pet:[px-1.9,px+1.9,2.2],f_car:[c[0]-.2,c[1]+.9,2.2],f_old:[o-2.5,o+2.5,3.7]}[k]||[-f,f,top]}
let PT=0,PB=0;function pad(t,b){if(Math.abs(t-PT)+Math.abs(b-PB)>.004){PT=t;PB=b;busy=1}}
const rgb=h=>{const c=new T.Color(h).convertLinearToSRGB();return new T.Vector3(c.r,c.g,c.b)};
const SKY1={};function air(c0,c1,p0,p1){const to=(k,c)=>{const v=rgb(c);if(!BG[k].value||still)BG[k].value=v;SKY1[k]=v};to('c0',c0);to('c1',c1);if(p0){to('p0',p0);to('p1',p1||p0)}busy=1}
function drift(dt){const k=1-Math.exp(-dt/260);for(const n in SKY1){const v=BG[n].value,g=SKY1[n];if(v.distanceTo(g)<.004)v.copy(g),delete SKY1[n];else v.lerp(g,k);busy=1}}


let LK=null,quake=0,HID='';function look(q,cut){LK=q;const h=(q?.hide||[]).join();if(h!==HID){HID=h;ghost()}for(const k in parts)if(!/^(ground|slab)$/.test(k))parts[k].g.visible=!q?.hide?.includes(k);yaw=vel=yaw9=0;busy=1}
const boxes=on=>{const b=new T.Box3();for(const k of on||Object.keys(parts))if(parts[k]&&(on||!/^(ground|slab)$/.test(k))&&!parts[k].g.userData.box.isEmpty()){const q=parts[k].g.userData.box;b.union(q);if(parts[k].lie){const x=(q.min.x+q.max.x)/2+parts[k].lie;b.min.x=Math.min(b.min.x,x);b.max.x=Math.max(b.max.x,x)}}return b};

function aim(w,h){const fr=Math.max(.12,1-PT-PB);
  if(LK){const b=LK.box?new T.Box3(V(...LK.box.slice(0,3)),V(...LK.box.slice(3))):boxes(LK.on),Y=(LK.yaw??-.5)*(LK.m?1:0)+yaw,pi=LK.m?LK.pi??.4:0;if(b.isEmpty())b.set(V(-1.5,0,0),V(1.5,1.8,1));const gap=LK.gap??.35;
    if(!LK.m){const x0=b.min.x-gap,x1=b.max.x+gap,y0=Math.min(b.min.y,0)-.1,H=Math.max((x1-x0)*h/w,(b.max.y+gap-y0)/fr);const spare=Math.max(0,fr*H-(b.max.y+gap-y0))*.36;return {c:V((x0+x1)/2,y0+H/2-PB*H-spare,1.1),D:H/2,Y,pi:0,F:FAR}}
    const d=V(Math.sin(Y)*Math.cos(pi),Math.sin(pi),Math.cos(Y)*Math.cos(pi)),r=V(Math.cos(Y),0,-Math.sin(Y)),u=V().crossVectors(d,r),q=V();let x0=99,x1=-99,y0=99,y1=-99;
    for(let i=0;i<8;i++){q.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z);const X=q.dot(r),Z=q.dot(u);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Z);y1=Math.max(y1,Z)}
    const H=Math.max((x1-x0+gap*2)*h/w*(LK.k||1),(y1-y0+gap*2)/fr,LK.min||0),m=b.getCenter(V()).dot(d);return {c:V().addScaledVector(r,(x0+x1)/2).addScaledVector(u,(y0+y1)/2-(PB+fr/2-.5)*H).addScaledVector(d,m),D:H/2,Y,pi,F:LK.F||26}}
  const [x0,x1,top]=span(zone),H=Math.max((x1-x0)*h/w,(top+.15)/fr);return {c:V((x0+x1)/2,H/2-PB*H,1.1),D:H/2,Y:yaw,pi:0,F:FAR}}
const EYE=1.45,FAR=9.5,NEAR=.4;let SH=0,CW=[1,1],fogFar=95;
function proj(jx,jy){if(!view)return;const {D,F}=view,[w,h]=CW,k=NEAR/F,r=D*w/h,ox=jx*2*r/w,oy=jy*2*D/h;cam.projectionMatrix.makePerspective((-r+ox)*k,(r+ox)*k,(D-SH+oy)*k,(-D-SH+oy)*k,NEAR,900);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}

let SP={c:null,D:0,Y:0,pi:0,F:0},yaw9=0,HOLD=0;
function glideCam(dt){const w=LK?.w??(LK?.slow?2.6:5.4),e=Math.exp(-w*dt),go=(x,g,v)=>{const d=x-g,t=(v+w*d)*dt;return [g+(d+t)*e,(v-w*t)*e]};view.Y+=yaw-yaw9;let v9=0;for(const k of ['x','y','z']){const [x,v]=go(view.c[k],goal.c[k],SP.c[k]);view.c[k]=x;SP.c[k]=v;v9+=ABS(v)}for(const k of ['D','Y','pi','F']){const [x,v]=go(view[k],goal[k],SP[k]);view[k]=x;SP[k]=v;v9+=ABS(v)}
  if(v9<.02&&view.c.distanceTo(goal.c)+ABS(view.D-goal.D)+ABS(view.F-goal.F)+ABS(view.Y-goal.Y)*4+ABS(view.pi-goal.pi)*4<.012){view={...goal,c:goal.c.clone()};SP={c:V(),D:0,Y:0,pi:0,F:0}}}
const stand9=()=>{const {Y,c,pi,F}=view,d=V(Math.sin(Y)*Math.cos(pi),Math.sin(pi),Math.cos(Y)*Math.cos(pi));SH=(EYE-c.y)*(1-Math.min(1,pi*5));cam.position.copy(c).addScaledVector(d,F);cam.position.y+=SH;cam.lookAt(cam.position.clone().sub(d))};

const HOP9={jump:.5,hop:.3,march:.13};let REST9=0,plays=0,PEAK9={};
const goal9=()=>{const g=goal||view;return g?[g.c.x,g.c.y,g.c.z,g.D,g.Y,g.pi].map(v=>v.toFixed(2)).join()+','+plays+Object.keys(parts).filter(k=>parts[k].g.userData.cuts).map(k=>k+parts[k].g.id).join():''};
function rest9(f){if(!view)return f();const v0=view,sv=[],bz=busy;view=performance.now()<HOLD?view:aim(...CW);stand9();PEAK9={};REST9=1;for(const k in AN){const p=parts[k],a=AN[k];if(!p||/^(out|outl|fly|blow|pass|passl)$/.test(a.kind))continue;sv.push([p.g,p.g.matrix.clone(),p.g.matrixAutoUpdate]);const [q,L]=ACT[a.kind];put3(p,HOP9[a.kind]?{}:q(L));if(HOP9[a.kind])PEAK9[k]=HOP9[a.kind]}
  try{return f()}finally{REST9=0;busy=bz;view=v0;stand9();cam.updateMatrixWorld();proj(0,0);for(const [g,m,au] of sv){g.matrix.copy(m);g.matrixAutoUpdate=au;g.matrixWorldNeedsUpdate=true}}}
function place(w,h,ease){if(!(w>0&&h>0))return 0;if(view&&!isFinite(view.D+view.c.x+view.c.y+view.Y))view=null;if(ease&&performance.now()<HOLD)goal=view||aim(w,h);else goal=aim(w,h);if(!view||!ease){view={...goal,c:goal.c.clone()};SP={c:V(),D:0,Y:0,pi:0,F:0}}else if(goal!==view)glideCam(ease);yaw9=yaw
  const {Y,D,c,pi,F}=view;stand9();FO.value=F-FAR;scene.fog.near=18+FO.value;scene.fog.far=fogFar+FO.value;
  const qk=(performance.now()-quake)/1000;if(qk<.5&&!still){const a=.09*(1-qk*2);cam.position.x+=Math.sin(qk*70)*a;cam.position.y+=Math.cos(qk*83)*a;busy=1}
  CW=[w,h];proj(0,0);for(const g of [...Object.values(parts),...DIE])for(const o of g.g.userData.cuts||[])o.rotation.y=Y;heard?.();
  return performance.now()<HOLD?1:c.distanceTo(goal.c)+Math.abs(D-goal.D)+Math.abs(F-goal.F)+Math.abs(Y-goal.Y)*4+Math.abs(pi-goal.pi)*4}


function rect(){if(!LK?.box||!view)return null;const [a,b,c,d,e,f]=LK.box,v=V(),r=[9,9,-9,-9];cam.updateMatrixWorld();proj(0,0);for(let i=0;i<8;i++){v.set(i&1?d:a,i&2?e:b,i&4?f:c).project(cam);const x=(v.x+1)/2,y=(1-v.y)/2;r[0]=Math.min(r[0],x);r[1]=Math.min(r[1],y);r[2]=Math.max(r[2],x);r[3]=Math.max(r[3],y)}return r}
function spots(){const o={};if(!view)return o;cam.updateMatrixWorld();proj(0,0);const v=V();for(const k in parts){const b=parts[k].g.userData.box;if(k==='ground'||k==='end'||b.isEmpty())continue;v.set((b.min.x+b.max.x)/2,k==='home'?b.min.y+(b.max.y-b.min.y)*.5:b.max.y,(b.min.z+b.max.z)/2).project(cam);o[k]=[(v.x+1)/2,(1-v.y)/2]}
  const heads=[];for(const k in parts)for(const c of parts[k].g.userData.cuts||[]){v.copy(c.position);v.y+=c.scale.y*.9+c.parent.position.y;v.project(cam);heads.push([(v.x+1)/2,(1-v.y)/2])}return {o,heads}}

function people(){const L=[];if(!view)return L;cam.updateMatrixWorld();proj(0,0);const v=V(),c9=Math.cos(view.Y),s9=Math.sin(view.Y);for(const k in parts){const p=parts[k];if(!p.g.visible||!p.g.userData.cuts)continue;p.g.matrixAutoUpdate&&p.g.updateMatrix();
  for(const c of p.g.userData.cuts){if(!c.visible&&!REST9||ABS(c.rotation.z)>.5/* 누운 사람 */)continue;const w=c.scale.x,h=c.scale.y,pet=w>h*.62&&!/^kid/.test(k),kid=/^kid/.test(k)&&h<.95,hx=(c.userData.hx||0)*w,hh=pet?h*.42:kid?h*.42:h*.155,hw=pet?Math.min(w*.4,h*.5)/2:kid?w*.3:h*.058;
    const box=(x0,x1,y0,y1)=>{const r=[9,9,-9,-9];for(let i=0;i<4;i++){const x=i&1?x1:x0,y=i&2?y1:y0;v.copy(c.position);v.x+=x*c9;v.z-=x*s9;v.y+=y;v.applyMatrix4(p.g.matrix).project(cam);const X=(v.x+1)/2,Y=(1-v.y)/2;r[0]=Math.min(r[0],X);r[1]=Math.min(r[1],Y);r[2]=Math.max(r[2],X);r[3]=Math.max(r[3],Y)}return r};
    const f=box(hx-hw,hx+hw,h-hh,h),up9=REST9&&PEAK9[k]?box(hx-hw,hx+hw,h,h+PEAK9[k]):0,b=box(-w*.36,w*.36,0,h);if(b[2]>0&&b[0]<1&&b[3]>0&&b[1]<1)L.push({n:k,f,b,up9})}}return L}

function plates(){const L=[];if(!view)return L;const v=V();for(const k in parts){const g=parts[k].g;if(!g.visible||!g.userData.plates)continue;for(const o of g.userData.plates){if(!o.visible||!o.parent.visible)continue;o.updateWorldMatrix(true,false);const r=[9,9,-9,-9];for(let i=0;i<4;i++){v.set(i&1?.5:-.5,i&2?.5:-.5,0).applyMatrix4(o.matrixWorld).project(cam);const X=(v.x+1)/2,Y=(1-v.y)/2;r[0]=Math.min(r[0],X);r[1]=Math.min(r[1],Y);r[2]=Math.max(r[2],X);r[3]=Math.max(r[3],Y)}r[4]=k[0]==='$'?1:0;if(r[2]>0&&r[0]<1&&r[3]>0&&r[1]<1)L.push(r)}}return L}
const BO=x=>x<.3636?7.5625*x*x:x<.7273?7.5625*(x-=.5455)*x+.75:x<.9091?7.5625*(x-=.8182)*x+.9375:7.5625*(x-=.9546)*x+.9844;

const ALIAS={kid:'kids',f:'mate',co:'co',pal:'pal'};
function head(k){if(!view)return null;let n=0,p=parts[k];if(!p){const b=k.replace(/\d+$/,'');n=+(k.match(/\d+$/)||[1])[0]-1;p=parts[b]||parts[ALIAS[k]]||parts[ALIAS[b]]||parts['$'+k]||parts[Object.keys(parts).find(x=>x.startsWith('$'+k))]}if(!p)return null;
  const v=V(),L=p.g.userData.cuts,c=L?.[Math.min(n,L.length-1)],b=p.g.userData.box;if(c){c.geometry.boundingBox;v.copy(c.position);v.y+=c.scale.y*.97;const hx=(c.userData.hx||0)*c.scale.x;v.x+=hx*Math.cos(view.Y);v.z-=hx*Math.sin(view.Y)}else if(b.isEmpty())return null;else v.set((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2);
  p.g.updateMatrix&&p.g.matrixAutoUpdate&&p.g.updateMatrix();const m=v.clone();if(c)m.y-=c.scale.y*(c.scale.x>c.scale.y*.62?.2:.092);v.applyMatrix4(p.g.matrix);m.applyMatrix4(p.g.matrix);cam.updateMatrixWorld();proj(0,0);v.project(cam);m.project(cam);/* [가로, 머리 꼭대기, 입] */return [(v.x+1)/2,(1-v.y)/2,(1-m.y)/2]}

const ez=x=>1-(1-Math.min(1,Math.max(0,x)))**3,SIN=Math.sin;
const ACT={

 openl:[t=>({h:-1,w:-2.7*sm(Math.min(1,t/2.2))}),2.2],openr:[t=>({h:1,w:2.7*sm(Math.min(1,t/2.2))}),2.2],fold:[t=>({sy:1-.995*sm(Math.min(1,t/.9))}),.9],sashl:[t=>({h:-1,sx:1-.93*sm(Math.min(1,t/2))}),2],sashr:[t=>({h:1,sx:1-.93*sm(Math.min(1,t/2))}),2],lift:[t=>({y:6.5*(.5-.5*Math.cos(t*2.1))}),6],lid:[t=>({r:-.05*ABS(SIN(t*5))*Math.max(0,1-t/2.6),y:.35*ABS(SIN(t*5))*Math.max(0,1-t/2.6)}),2.6],arrive:[t=>({x:(ez(t/1.3)-1)*12,r:t>1.15?.03*SIN((t-1.15)*18)*Math.max(0,1-(t-1.15)/.5):-.02}),1.7],zoom:[t=>({x:(ez(t/.55)-1)*14,r:-.07*ez(t/.5)*Math.max(0,1-(t-.5)/.35)}),.9],land:[t=>({x:(ez(t/1.5)-1)*10,y:(1-ez(t/1.5))*6.5,r:.2*(1-ez(t/1.5))}),1.5],
 closel:[t=>({x:(ez(t/1.5)-1)*3.4}),1.5],closer:[t=>({x:(1-ez(t/1.5))*3.4}),1.5],slim:[t=>({sx:1-.42*ez((t-.7)/.6)+.42*ez((t-2.6)/.4),sy:1+.06*ez((t-.7)/.6)-.06*ez((t-2.6)/.4)}),3.1],trek:[t=>({z:-9*Math.min(1,t/3.4),y:ABS(SIN(t*11))*.12*(t<3.4)}),3.4],stroll:[t=>({x:-2.2+(Math.min(t,6.59)%2.2)*2,y:ABS(SIN(t*8))*.07}),6.6],heave:[t=>({y:-9*(1-ez(t/1.1))}),1.1],jump:[t=>({y:ABS(SIN(t*7.6))*.8*Math.max(0,1-t/1.6)}),1.6],hop:[t=>({y:ABS(SIN(t*8))*.3*Math.max(0,1-t/.9)}),.9],shake:[t=>({r:SIN(t*24)*.17*Math.max(0,1-t)}),1],tremble:[t=>({x:SIN(t*70)*.025}),2.4],
 fall:[t=>({r:-1.45*BO(Math.min(1,t/.7)),y:.16*ez(t/.7)}),.8],faint:[t=>({r:1.45*BO(Math.min(1,t/.7)),y:.16*ez(t/.7)}),.8],fly:[t=>({y:t*t*6,x:t*1.6,r:-t*6}),1.7],blow:[t=>({x:t*t*7,y:ABS(SIN(t*4))*.9,r:-t*7}),1.4],
 sink:[t=>({y:-1.25*ez(t/1.6)}),1.6],shrink:[t=>({s:1-.6*ez(t/.7)}),.7],grow:[t=>({s:1+.55*BO(Math.min(1,t/.9))}),.9],pop:[t=>({s:Math.max(.02,1+2.7*(Math.min(1,t/.42)-1)**3+1.7*(Math.min(1,t/.42)-1)**2)}),.42],
 drop:[t=>({y:(1-BO(Math.min(1,t/.85)))*5.5}),.85],in:[t=>({x:(1-ez(t/.8))*6,y:ABS(SIN(t*13))*.13*(1-ez(t/.8))}),.8],inl:[t=>({x:(ez(t/.8)-1)*6,y:ABS(SIN(t*13))*.13*(1-ez(t/.8))}),.8],
 out:[t=>({x:t*t*4.5,y:ABS(SIN(t*13))*.14}),1.8],outl:[t=>({x:-t*t*4.5,y:ABS(SIN(t*13))*.14}),1.8],spin:[t=>({w:18.85*ez(t/1.5)}),1.5],squash:[t=>({sy:1-.55*ez(t/.25),sx:1+.35*ez(t/.25)}),.3],
 float:[t=>({y:.16*SIN(t*2.6),r:.04*SIN(t*1.9)}),4.8],march:[t=>({y:ABS(SIN(t*9))*.13,r:.05*SIN(t*9)}),2.8],nod:[t=>({r:.1*SIN(t*9)*Math.max(0,1-t/1.6)}),1.6],rise:[t=>({y:-2.6*(1-BO(Math.min(1,t/1.1)))}),1.1],bow:[t=>({r:-.6*SIN(3.1416*Math.min(1,t/1.2))}),1.2],
 pass:[t=>({x:-9+t*8.5}),2.2],passl:[t=>({x:9-t*8.5}),2.2],tip:[t=>({r:-.34*BO(Math.min(1,t/.6))}),.6],swing:[t=>({r:.2*SIN(t*5)}),3],puff:[t=>({s:1+.12*ABS(SIN(t*6))}),2.4],run:[t=>({x:SIN(t*5)*.45,y:ABS(SIN(t*16))*.14}),2.5],up:[t=>({y:1.5*ez(t/1.1)}),1.1],swap:[t=>({w:3.1416*ez(t/.7)}),.7]};
let AN={};const MX=()=>new T.Matrix4();

function put3(p,q){const b=p.g.userData.box,P=p.pos||[0,0,0],g=p.g;if(b.isEmpty())return;const px=(b.min.x+b.max.x)/2+(q.h||0)*(b.max.x-b.min.x)/2,py=b.min.y,pz=(b.min.z+b.max.z)/2,Y=view?.Y||0,s=q.s??1;
  g.matrixAutoUpdate=false;g.matrix.copy(MX().makeTranslation(px+(q.x||0)*Math.cos(Y),py+(q.y||0),pz+(q.z||0)-(q.x||0)*Math.sin(Y))).multiply(MX().makeRotationAxis(V(Math.sin(Y),0,Math.cos(Y)),q.r||0)).multiply(MX().makeRotationY(q.w||0)).multiply(MX().makeScale(s*(q.sx||1),s*(q.sy||1),s)).multiply(MX().makeTranslation(-px,-py,-pz));g.matrixWorldNeedsUpdate=true;busy=1}
function play(k,kind,wait=0){const p=parts[k]?k:parts['$'+k]?'$'+k:Object.keys(parts).find(x=>x.startsWith('$'+k))||(parts[ALIAS[k]]?ALIAS[k]:0);if(!p||!ACT[kind])return false;AN[p]={kind,t0:performance.now()+wait};if(parts[p].g.userData.cuts)plays++;if(/^(fall|faint|fly|blow|sink|shrink|grow|squash|out|outl|pass|passl|tip|up|trek|swap)$/.test(kind))parts[p].moved=1;parts[p].lie=kind==='fall'?1.75:kind==='faint'?-1.75:0;if(/^(in|inl|drop|rise|pop|pass|passl|arrive|zoom|land|closel|closer|stroll|heave)$/.test(kind))put3(parts[p],ACT[kind][0](0));if(still)AN[p].t0=-1e6;busy=1;return true}
function moves(ms){for(const k in AN){const a=AN[k],p=parts[k];if(!p){delete AN[k];continue}const t=(ms-a.t0)/1000,[f,L]=ACT[a.kind];if(t<0){busy=1;continue}put3(p,f(Math.min(t,L)));if(t>L)delete AN[k]}}
function calmDown(){AN={};for(const k in parts)parts[k].lie=parts[k].moved=0;for(const k in parts)if(!parts[k].g.matrixAutoUpdate)put3(parts[k],{})}


let MODE=0;const slabOn=()=>!!parts.slab&&(!!MODE||!parts.home&&!!parts.set),back1=x=>1+2.2*(x-1)**3+1.2*(x-1)**2,sm=x=>x*x*(3-2*x);
function pose(t){let mv=false;if(!DIE.length&&MODE!==+!!LK?.m){MODE=+!!LK?.m;mv=true}for(const k in parts){const p9=parts[k];if(k==='ground'||k==='slab'){p9.g.visible=(k==='slab'?slabOn():!slabOn())&&(still||t>=p9.t0);continue}
  const G9=p9.glide,gq=G9?1-sm(Math.min(1,Math.max(0,(t-G9.t0)/.6))):0;if(G9){mv=true;if(!gq)p9.glide=0}
  p9.g.children.forEach((g,i)=>{const p=still?1:Math.max(0,Math.min(1,(t-p9.t0-i*(p9.up?.045:p9.fast?.012:.1))/(p9.up?.42:.45)));g.visible=p>0;if(p9.up){const q=p<1?Math.max(.004,back1(p)):1;g.scale.y=q;g.position.y=p9.y0*(1-q)}else g.position.y=(1-p)**3*1.1;g.position.x=G9?G9.x*gq:0;g.position.z=G9?G9.z*gq:0;if(p<1)mv=true})}return mv}

let ink=0,want1=0;const lights=()=>{let i=0;for(const k in parts){const p=parts[k];if(!p.g.visible||performance.now()/1000<p.t0)continue;p.g.traverse(o=>{if(o.userData.I&&i<BULB.length){const b=BULB[i++];o.getWorldPosition(b.position);b.distance=o.userData.d;b.intensity=ink?o.userData.I*.75:0}})}for(;i<BULB.length;i++)BULB[i].intensity=0};
function tint(v,run){want1=v;if(!run||still||!v)ink=v;wipe(0)}
function wipe(dt){if(ink!==want1)ink=Math.min(1,ink+dt/1800);const r=ink>=1?1e6:ink<=0?-1:ink*ink*(3-2*ink)*W0;if(r!==RV.value){RV.value=r;lights();busy=1}
  for(const g in INKS){const w=PINK[g]||0,v=INKS[g].value;if(v===w)continue;INKS[g].value=still||Math.abs(w-v)<.01?w:v+Math.sign(w-v)*Math.min(Math.abs(w-v),(w>v?dt/420:dt/700));busy=1}}

function dye(k,done,white){for(const g of ['home','job','mate','wed','kids','pet','car','old','me'])PINK[g]=g===k&&done[g]?1:done[g]?LEFT:0;PINK.view=done.home?k==='home'?1:.8:0;/* 집 밖의 한강, 바다, 화성은 다음 질문에서도 알아보게 */for(const p in parts)if(/^p\d/.test(p))PINK[p]=k&&!white?1:0;busy=1}
const act=k=>{if(k)play('me',k);else calmDown()};
let was=false;function loop(ms){requestAnimationFrame(loop);if(!seen||document.hidden||!W0)return;const dt=ms-last;last=ms;wipe(Math.min(dt,250));drift(Math.min(dt,100));const t=ms/1000;falling(ms);const mv=pose(t);moves(ms);if(mv)lights();soak();if(XF.value>0){XF.value=Math.max(0,XF.value-Math.min(dt,60)/420);busy=1}if(!drag&&Math.abs(vel)>.0004){yaw=lim(yaw+vel);vel*=.9;busy=1}
  const far=place(W0,H0,still?0:Math.min(dt,50)/1000);EA=far>.012||drag||ABS(vel)>.0004?.75:.2;const go=mv||drag||busy||far>.012;if(go&&was&&dt<400)rate(dt);if(go||was){was=go;busy=0;lag=dt>55&&dt<4000?lag+(dt>400?4:1):0;if(!slow&&lag>7){slow=1;sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(1024,1024);size(host.clientWidth||W0,host.clientHeight||H0)}draw(true)}else if(n<MAX)draw(false);EA=1}
const lim=y=>Math.max(-.3,Math.min(.3,y));
function size(w,h){const p=Math.min(devicePixelRatio||1,slow?1.25:2);ren.setSize(w*p,h*p,false);targets(Math.round(w*p),Math.round(h*p));if(view&&LK)place(W0,H0,1e-4);else place(W0,H0);n=0;busy=1}
let lost9=false,ongl=null;function init(el){if(!T)return false;try{ren=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});if(!ren.capabilities.isWebGL2)return false}catch{return false}
  host=el;still=matchMedia('(prefers-reduced-motion:reduce)').matches;ren.setPixelRatio(1);ren.outputEncoding=T.LinearEncoding;ren.toneMapping=T.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.setClearColor(0,0);const envOf=()=>{const pm=new T.PMREMGenerator(ren),es=new T.Scene();es.background=new T.Color('#8f8c86');for(const [x,y,z,w,h,i] of [[0,9,0,8,8,7],[-9,4,3,5,6,3],[9,3,-4,4,6,2]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i*.96),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}ren.extensions.get('EXT_color_buffer_float');ren.extensions.get('EXT_color_buffer_half_float');return pm.fromScene(es,.03).texture};
  scene=new T.Scene();scene.fog=new T.Fog('#d4d8d8',18,95);scene.environment=envOf();cam=new T.PerspectiveCamera(30,1,1,900);root=new T.Group();scene.add(root);
  amb=new T.HemisphereLight('#ffffff','#f3efe8',.4);scene.add(amb);sun=new T.DirectionalLight('#fff',1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,top:20,bottom:-24,near:1,far:110});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun);for(let i=0;i<2;i++){const b=new T.PointLight('#fff0d8',0,6,1.6);BULB.push(b);scene.add(b)}
  qs=new T.Scene();qc=new T.Camera();quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);const o={vertexShader:vs,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false};
  mix=new T.ShaderMaterial({...o,uniforms:{a:{},b:{},k:{value:1}},fragmentShader:'varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(b,u),texture2D(a,u),k);}'});
  ease=new T.ShaderMaterial({...o,uniforms:{a:{},b:{},k:{value:1}},fragmentShader:'varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){vec4 p=texture2D(a,u),q=texture2D(b,u),d=abs(p-q)/(max(p,q)+.02);gl_FragColor=mix(q,p,mix(k,1.,smoothstep(.2,.4,max(max(d.r,d.g),max(d.b,d.a)))));}'});
  air('#f0f2f1','#c2dae7','#e9ebed','#e9ebed');show=new T.ShaderMaterial({...o,uniforms:{a:{},o:{},XF,RV,...BG},fragmentShader:`varying vec2 u;uniform sampler2D a,o;uniform float RV,XF;uniform vec3 c0,c1,p0,p1;uniform float mist;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   vec3 sr(vec3 v){return mix(v*12.92,1.055*pow(max(v,1e-5),vec3(.41667))-.055,step(.0031,v));}
   void main(){vec4 c=texture2D(a,u);if(XF>0.)c=mix(c,texture2D(o,u),XF*XF*(3.-2.*XF));c.a=min(c.a,1.);vec3 v=max(c.rgb/max(c.a,1e-4),0.);
   v*=.92;v=mix(v,1.-exp(-(v-.55)/.45)*.45,step(.55,v));v=sr(v);
   vec3 bg=RV>float(textureSize(a,0).x)*u.x?mix(c0,c1,smoothstep(.2,1.,u.y)):mix(p0,p1,smoothstep(.1,1.,u.y));
   v=mix(bg,v,c.a*(1.-.9*smoothstep(mist-.045,mist+.035,u.y)));
   v+=(h(gl_FragCoord.xy)-.5)*.006;
   gl_FragColor=vec4(clamp(v,0.,1.),1.);}`});
  const c=ren.domElement;c.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';el.append(c);

  c.addEventListener('webglcontextlost',()=>{lost9=true;ongl?.(false)});c.addEventListener('webglcontextrestored',()=>{lost9=false;scene.environment=envOf();OLD=S1=S2=null;XF.value=0;n=0;busy=1;ongl?.(true)});
  c.addEventListener('pointerdown',e=>{drag={x:e.clientX};c.setPointerCapture(e.pointerId);c.style.cursor='grabbing'});
  c.addEventListener('pointermove',e=>{if(!drag)return;const d=-(e.clientX-drag.x)*.007;yaw=lim(yaw+d);vel=d;drag.x=e.clientX});
  for(const k of ['pointerup','pointercancel'])c.addEventListener(k,()=>{drag=null;c.style.cursor='grab'});
  new ResizeObserver(()=>{if(el.clientWidth&&el.clientHeight){size(el.clientWidth,el.clientHeight);if(parts.ground){pose(performance.now()/1000);draw(true);for(let i=0;i<4;i++)draw(false)}}}).observe(el);new IntersectionObserver(e=>seen=e.at(-1).isIntersecting).observe(el);
  size(el.clientWidth||640,el.clientHeight||400);requestAnimationFrame(loop);return true}
function drop(k){root.remove(parts[k].g);parts[k].g.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()});delete parts[k]}


const FALL=.4,SWAP=.44,FOLK=.34;let DIE=[],SID='',SHOW='',READY=0,dark1=0,swapAt=0;
const toss=g=>{root.remove(g);g.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()})},bury=()=>{for(const d of DIE)toss(d.g);DIE=[]};
function die(k,t0,flat){const p=parts[k],g=p.g;g.matrixAutoUpdate&&g.updateMatrix();g.matrixAutoUpdate=false;DIE.push({g,m:g.matrix.clone(),t0,y:flat?null:p.y0||0});delete parts[k];delete AN[k]}
function falling(ms){if(swapAt&&ms>=swapAt){swapAt=0;ghost();for(const d of DIE)if(d.y===null)d.end=1;dark=dark1;lights();busy=1}if(!DIE.length)return;busy=1;DIE=DIE.filter(d=>{const p=Math.max(0,(ms-d.t0)/1000/FALL);if(d.y===null?d.end:p>=1){toss(d.g);return false}if(d.y!==null){const k=Math.max(.004,1-sm(p));d.g.matrix.copy(d.m).premultiply(MX().makeScale(1,k,1).setPosition(0,d.y*(1-k),0));d.g.matrixWorldNeedsUpdate=true}return true})}

const PRE=new Map(),soaking=[],keyOf=(a,k,sig)=>(a.axo?'x':'s')+k+sig,dress=(a,k,g)=>{if(a.axo)g.traverse(m=>{if(m.isMesh&&(m.material.userData.leaf||!m.userData.keep))m.material=own(m.material,groupOf(k))});return g},frame1=()=>new Promise(r=>{const t=setTimeout(r,60);requestAnimationFrame(()=>{clearTimeout(t);setTimeout(r)})});
function make(a,k,w){MISS.clear();const o=w[1](w[0]),miss=[...MISS];if(w.pos)o.position.set(...w.pos);const g=stack(o),L=[];g.traverse(m=>{if(m.isMesh&&m.userData.keep&&!m.userData.cut)L.push(m)});if(L.length)g.userData.plates=L;g.userData.miss=miss;return dress(a,k,g)}
async function prep(a,end){if(!parts.ground)return;const was=now,W=want(a,end),mine=now;now=was;let t=performance.now();for(const k in W){const sig=JSON.stringify(W[k][0]),id=keyOf(a,k,sig);if(parts[k]?.sig===sig||PRE.has(id))continue;if(performance.now()-t>3){await frame1();t=performance.now()}const build=()=>{const w0=now;now=mine;const g=make(a,k,W[k]);now=w0;return g};let g9=build();if(g9.userData.miss.length){await Promise.all(g9.userData.miss.map(load1));toss(g9);g9=build()}PRE.set(id,g9);PRE.get(id).traverse(o=>{const m=o.material?.map;if(m&&!soaking.includes(m))soaking.push(m)})}while(soaking.length){soak(1);await frame1()}}

const WET=new WeakSet();function soak(force){if(!force&&(DIE.length||performance.now()<READY))return;while(soaking.length){const m=soaking.shift();if(WET.has(m))continue;WET.add(m);ren.initTexture(m);if(!force)return}}

function warm(){const L=[B(1,1,1,'white'),B(1,1,1,'wood'),B(1,1,1,'field'),B(1,1,1,'glass'),B(1,1,1,'acryl'),B(1,1,1,'gold'),B(1,1,1,'lamp'),B(1,1,1,'brick'),cut('p1y'),cut('tree'),cut('divi')];if(typeof PROPS!=='undefined')L.push(PROPS.ad());const g=grp(L);g.position.y=-40;g.traverse(o=>{o.frustumCulled=false;if(o.userData.cut)o.customDepthMaterial=MT.get(o.userData.cut);if(o.isMesh)o.castShadow=o.receiveShadow=true});scene.add(g);sample(0,.4);sample(1,.4);scene.remove(g);n=0;view=null;for(const k in PIC)soaking.push(PIC[k].t)}
function update(a,end){const W=want(a,end),flow=!!(a.show||a.life),sid=a.show?a.show.set+(a.show.set==='home'?a.home:''):'axo'+(a.at===undefined||a.at===''&&!a.axo),first=!parts.ground,soft9=!first&&!still&&!a.now,turn=soft9&&SID!==sid&&!!(a.show||a.axo),ms=performance.now(),t=ms/1000,say=a.show?JSON.stringify(a.show):'',news=say!==SHOW,from={};SID=sid;SHOW=say;
  if(turn){bury();READY=ms+(SWAP+FOLK+.42)*1000;HOLD=ms+140;swapAt=ms+SWAP*1000;dark1=a.night?1:0}else{if(news)READY=ms+450;dark1=a.night?1:0;if(!swapAt)dark=dark1}
  {const g=W.ground[0].replace(/1$/,'');fogFar={pent:68,river:430,mars:150,deep:62,mind:110}[g]||95;scene.fog.color.set({mars:'#e0ab86',deep:'#7fb4c2',mind:'#ded2ea'}[g]||'#d4d8d8')}const sigs={};for(const k in W)sigs[k]=JSON.stringify(W[k][0]);
  for(const k in parts){const p=parts[k],c=p.g.userData.cuts;if(W[k]&&p.sig===sigs[k]&&!(flow&&news&&p.moved))continue;const land=/^(ground|slab)$/.test(k);if(!soft9||!flow&&!turn&&!(c&&W[k])||land&&!turn){drop(k);continue}
    if(land)die(k,ms,1);else if(!turn&&c&&W[k]&&!p.moved){from[k]=c[0].position.clone();drop(k)}else die(k,ms)}
  for(const k in W){const sig=sigs[k];if(parts[k])continue;const id=keyOf(a,k,sig),g=PRE.get(id)||make(a,k,W[k]);PRE.delete(id);const c=g.userData.cuts,folk1=!!c||k[0]==='$',land=/^(ground|slab)$/.test(k),was=from[k],up=flow&&!land,q=parts[k]={g,sig,miss:g.userData.miss,up,fast:!!a.show||/^p\d|^car$/.test(k)||k==='me',y0:folk1?Math.max(0,g.userData.box.min.y||0):0,t0:first||a.now||was?t-9:turn?t+SWAP+(folk1?FOLK:0):flow?t+(folk1?.12:0):t};if(!isFinite(q.y0))q.y0=0;
    if(was&&c){const d=was.sub(c[0].position);if(d.length()>.02)q.glide={x:d.x,z:d.z,t0:t}}if(t<q.t0)land?g.visible=false:g.children.forEach(c=>c.visible=false);root.add(g);delete AN[k]}
  for(const g of PRE.values())toss(g);PRE.clear();if(first||still){MODE=+!!LK?.m;dark=dark1}
  lights();busy=1;if(first){view=null;place(W0,H0);pose(t);draw(true);for(let i=0;i<12;i++)draw(false)}return turn}


function fade(a,aim9,cut){if(still||!parts.ground){update({...a,now:1},'');aim9?.();return snap()}ghost();update({...a,now:1},'');aim9?.();const x=XF.value,sky={...SKY1};bury();swapAt=HOLD=READY=0;dark=dark1;MODE=+!!LK?.m;view=null;pose(performance.now()/1000);place(W0,H0);draw(true);for(let i=0;i<(slow?2:4);i++)draw(false);XF.value=cut?0:x;if(cut)for(const k in sky)BG[k].value=sky[k];else Object.assign(SKY1,sky);if(cut)present();busy=0;was=false}

function shot(w,h,z='home',N=26,g=.14,raw){bury();swapAt=0;dark=dark1;XF.value=0;MODE=0;for(const k in parts)parts[k].glide=0;const lk=LK;LK=null;const k=[yaw,zone,heard,PT,PB],pv=[ink,want1],vis=(p,v)=>{if(parts[p])parts[p].g.visible=v};zone=z;yaw=0;heard=null;ink=want1=raw?0:1;RV.value=raw?-1:1e6;lights();PT=.05;PB=g;vis('wed',z==='f_us');vis('car',z==='f_car'||z==='all');vis('old',z==='f_old'||z==='all');
  for(const p in parts)parts[p].t0=-9;pose(1);ren.setSize(w,h,false);targets(w,h);view=null;place(w,h);n=0;for(let i=0;i<N;i++)sample(i,.4);present();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(ren.domElement,0,0);
  for(const p of ['wed','car','old'])vis(p,true);[yaw,zone,heard,PT,PB]=k;LK=lk;[ink,want1]=pv;RV.value=2e6;wipe(0);view=null;size(host.clientWidth||w,host.clientHeight||h);draw(true);for(let i=0;i<16;i++)draw(false);return c}


const BESTT={fall:.13,faint:.13,jump:.2,hop:.2,march:.17,shake:.06,tremble:.02,nod:.17,bow:.12,float:.6,swing:.3,run:.3,puff:.26,lift:1.5,stroll:3.2,lid:.2,trek:0,slim:1.6,out:.35,outl:.35,fly:.35,blow:.35,pass:1.05,passl:1.05};
function photo(a,o,{w,h,on,air:sky,top,low,side=[0,1],N=30,cam:cam9,toys:toy9=1}){update({...a,now:1});bury();swapAt=0;AN={};XF.value=0;const sv=[LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark];for(const k in parts){parts[k].t0=-9;parts[k].glide=0;parts[k].lie=0;put3(parts[k],{})}
  for(const [n,k] of o.acts){const p=parts[n]?n:parts['$'+n]?'$'+n:0;if(!p||!ACT[k]||k==='sink'&&o.cast.includes(n))continue;const [f,L]=ACT[k],q=f(BESTT[k]??L);if(q.y&&/^(jump|hop|march)$/.test(k))q.y*=.35;put3(parts[p],q)}
  const hid=o.cast.filter(n=>!on.includes(n)),box=boxes(on),near=k=>{const b=parts[k].g.userData.box;return b.min.x<box.max.x+1.1&&b.max.x>box.min.x-1.1},P=Object.keys(parts).filter(k=>k[0]==='$'&&!parts[k].g.userData.box.isEmpty()&&near(k)&&parts[k].g.userData.box.max.y-parts[k].g.userData.box.min.y<2.2);
  LK={m:SETS[o.set]?.m===0||o.set==='home'?0:1,yaw:.34,pi:.2,on:[...on],gap:.1};{const talk9=o.bubs.map(b=>b.match(/^[a-z]+/)[0]),q=k=>parts[k].g.userData.box,wide=L=>{const b=boxes(L);return b.max.x-b.min.x};for(const k of P.sort((a,b)=>talk9.some(t=>b.startsWith('$'+t))-talk9.some(t=>a.startsWith('$'+t))))if(talk9.some(t=>k.startsWith('$'+t))||wide([...LK.on,k])<(/^\$(sign|bigsign|screen|ad|banner)/.test(k)?3.3:2.35))LK.on.push(k)}Object.assign(LK,cam9);MODE=LK.m;heard=null;yaw=0;ink=want1=1;RV.value=1e6;BG.c0.value=rgb(sky[0]);BG.c1.value=rgb(sky[1]);BG.mist.value=9;dark=0;lights();PT=top;PB=low;pose(1);for(const n of hid)if(parts[n])parts[n].g.visible=false;
  ren.setSize(w,h,false);targets(w,h);view=null;place(w,h);const sh=(side[0]+side[1]-1)/2;if(sh){const r=V(Math.cos(view.Y),0,-Math.sin(view.Y));view.c.addScaledVector(r,-sh*view.D*2*w/h);goal=view;cam.position.addScaledVector(r,-sh*view.D*2*w/h)}
  cam.updateMatrixWorld();proj(0,0);const back9=[];for(const k in parts)for(const q of parts[k].g.userData.plates||[]){const v=V();q.getWorldPosition(v).project(cam);if((1-v.y)/2<top){q.visible=false;back9.push(q)}}/* 큰 글자 뒤에 겹치는 가게 간판은 잠깐 끈다 */
  const toys=toy9&&h>w?toysOf(a,o,box):[];for(const g of toys)scene.add(g);
  n=0;for(let i=0;i<N;i++)sample(i,.4);present();for(const q of back9)q.visible=true;for(const g of toys){scene.remove(g);g.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()})}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(ren.domElement,0,0);
  const H={};for(const b of o.bubs){const n=b.match(/^[a-z]+\d*/)[0],q=n==='off'?null:head(n);if(q&&isFinite(q[0]+q[1])&&q[0]>-.02&&q[0]<1.02)H[n]=[q[0]*w,q[1]*h]}const R=r=>[r[0]*w,r[1]*h,r[2]*w,r[3]*h],F=people().filter(p=>!hid.includes(p.n)),out={c,head:n=>H[n],faces:F.map(p=>R(p.f)),bodies:F.map(p=>R(p.b)),who:F.map(p=>p.n),plates:plates().map(R)};
  [LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark]=sv;for(const n of hid)if(parts[n])parts[n].g.visible=true;RV.value=2e6;wipe(0);view=null;size(host.clientWidth||w,host.clientHeight||h);return out}

function thing(name,w,h,{yaw:Y=.5,pi=.2,N=20}={}){const [k,v]=name.split(':'),p0=name.split('=')[0],g=k==='home'?roomOf(v,1):k==='car'?CAR[v]?.():k==='chair'?F.chair('red'):PROPS[p0]?.(name.split('=')[1]);if(!g)return null;
  bury();swapAt=0;XF.value=0;const sv=[LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark,MODE],f=bake(grp(g)),b=new T.Box3().setFromObject(f);for(const c of f.userData.cuts||[])c.visible=false;f.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
  LK={m:1,yaw:Y,pi,box:[...b.min.toArray(),...b.max.toArray()],gap:.04};MODE=1;heard=null;yaw=0;ink=want1=1;RV.value=1e6;BG.mist.value=9;dark=0;lights();PT=PB=.02;const on=root.visible;root.visible=false;scene.add(f);
  ren.setSize(w,h,false);targets(w,h);view=null;place(w,h);cam.updateMatrixWorld();n=0;for(let i=0;i<N;i++)sample(i,.4);const grab=q=>{BG.c0.value=BG.c1.value=rgb(q);present();const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(ren.domElement,0,0);return [c,x,x.getImageData(0,0,w,h)]};
  const [c,x,K]=grab('#000000'),[,,W]=grab('#ffffff'),d=K.data,e=W.data;for(let i=0;i<d.length;i+=4){let a=255-Math.max(0,(e[i]-d[i]+e[i+1]-d[i+1]+e[i+2]-d[i+2])/3);if(a<10)a=0;if(a>247)a=255;for(let j=0;j<3;j++)d[i+j]=a?Math.min(255,d[i+j]*255/a):0;d[i+3]=a}x.putImageData(K,0,0);
  scene.remove(f);f.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()});root.visible=on;[LK,yaw,heard,PT,PB,ink,want1,BG.c0.value,BG.c1.value,BG.mist.value,dark,MODE]=sv;RV.value=2e6;wipe(0);view=null;size(host.clientWidth||w,host.clientHeight||h);return c}

function toysOf(a,o,b){const L=[],y=b.min.y,z=b.max.z,put=(g,x,dz,ry,w,h)=>{const q=new T.Box3().setFromObject(g),k=Math.min(w/(q.max.x-q.min.x),h/(q.max.y-q.min.y)),r=grp(at(g,-(q.min.x+q.max.x)/2,-q.min.y,-(q.min.z+q.max.z)/2)),e=grp(at(r,x,Math.max(0,y),z+dz,ry,k)),f=bake(e);for(const c of f.userData.cuts||[])c.visible=false;L.push(f)};
  if(o.set!=='home'&&a.home!=='van')put(grp(roomOf(a.home,1)),b.min.x+(b.max.x-b.min.x>2.6?.5:b.max.x-b.min.x>1.5?.25:-.05),.62,.35,.72,.5);if(a.car!=='bus')put(grp(CAR[a.car]()),b.max.x-b.min.x>1.5?(b.min.x+b.max.x)/2+.25:b.max.x+.12,.7,-.35,.8,.42);return L}
function focus(k){if(LK){LK=null;yaw=yaw9=0;if(still)view=null;busy=1}if(k!==zone){zone=k;yaw=vel=0;busy=1}}

function snap(){bury();swapAt=HOLD=READY=0;XF.value=0;dark=dark1;MODE=+!!LK?.m;const t=performance.now()/1000;for(const k in parts){parts[k].t0=t-9;parts[k].glide=0}for(const n in SKY1){BG[n].value.copy(SKY1[n]);delete SKY1[n]}view=null;pose(t);lights();place(W0,H0);busy=1}
return {thing,one:load1,rest,goal9,rest9,onpic:f=>onpic=f,ongl:f=>ongl=f,lost:()=>lost9,photo,prep,snap,fade,/* 새 무대에 사람까지 다 나올 때까지 남은 시간(밀리초) */until:()=>Math.max(0,READY-performance.now()),eye:()=>view&&[cam.position.x,cam.position.y,cam.position.z,view.D],dying:()=>DIE.length,standing:()=>Object.entries(parts).filter(([k,p])=>/^(set|home)$/.test(k)&&p.g.children.some(g=>g.visible)).map(x=>x[0]),/* 제목 뒤로는 집이 하늘에 녹는다. y: 화면 위에서부터의 몫, 0이면 끔 */mist:y=>{const v=y?1-y:9;if(v!==BG.mist.value){BG.mist.value=v;busy=1}},half:k=>ROOMS[k][0]/2,dye,rect,plates,people,alias:o=>Object.assign(ALIAS,o),ink:k=>INKS[k]?.value||0,box:k=>parts[k]?.g.userData.box,kit:{T,B,C,S,E,M,V,geo,limb,grp,at,rot,raw,cut:(...a)=>cut(...a),who:(...a)=>who(...a),self:(...a)=>self(...a),LAND,RG,bow3,fence,F,CAR,JOB,OLDP,tree,pine,mass,wheel,mat,MT,glow,base,row:n=>PIC[n]},tint,pad,act,play,look,air,head,shakeCam:()=>{quake=performance.now();busy=1},has:k=>!!parts[k],load,pic:k=>PIC[k],init,update,focus,shot,spots,watch:f=>heard=f,stats:()=>{const t=performance.now();for(let i=0;i<20;i++)sample(i,.4);const px=new Uint8Array(4),g=ren.getContext();present();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);busy=1;return {ms:(performance.now()-t)/20,tris:ren.info.render.triangles,n}}};
})();

;


const [SETS,PROPS]=(()=>{if(!window.THREE)return [{},{}];const K=Scene3D.kit;K.raw('#dcbf85');const {T,B,C,S,E,M,limb,grp,at,rot,cut,who,F,CAR,JOB,OLDP,tree,pine,geo,MT}=K,PI=Math.PI,N=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const TEAL=['#eaf0e8','#8fbcbc'],MUST=['#f8edca','#e3b95f'],CORAL=['#fbe6d8','#e39f87'],SAGE=['#f0f2dc','#afc08b'],NIGHT=['#56688c','#1a2338'],SAND=['#f8ecd6','#d8b489'],PLUM=['#efe4ea','#b697b2'],SKYB=['#f1f5f4','#8dbfd6'],PAPER=['#f7f4ec','#e3dccb'],GREY=['#e4e6e3','#a4b0b2'];

const sign=(t,w=1.6,h=.5,bg='#f4efe2',fg='#b03a2e')=>{const k='sg'+t+bg+w;if(!MT.has(k)){const c=document.createElement('canvas'),R=Math.min(512,Math.round(220*w));c.width=R;c.height=Math.round(R*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,R,c.height);x.fillStyle=fg;const L=t.split('/');const f=c.height/L.length*.72,put=n=>x.font=`700 ${n}px "Pretendard Variable","Apple SD Gothic Neo",sans-serif`;put(40);/* 크기를 줄여 가며 여러 번 재면 멈칫한다. 40px로 한 번만 잰다 */put(Math.max(8,Math.min(f,40*R*.9/Math.max(1,...L.map(s=>x.measureText(s).width)))));x.textAlign='center';x.textBaseline='middle';L.forEach((s,i)=>x.fillText(s,R/2,c.height*(i+.54)/L.length));
  const q=new T.CanvasTexture(c);q.encoding=T.sRGBEncoding;q.anisotropy=8;const m=new T.MeshLambertMaterial({map:q,side:T.DoubleSide,emissive:'#ffffff',emissiveMap:q,emissiveIntensity:.25});m.userData={s:1};MT.set(k,m)}
  const m=new T.Mesh(geo('sgp',()=>new T.PlaneGeometry(1,1)),MT.get(k));m.scale.set(w,h,1);m.position.y=h/2;m.userData={keep:1};return grp(m)};
K.sign=sign;const signAt=(t,x,y,z,w,h,bg,fg)=>at(sign(t,w,h,bg,fg),x,y,z);
const wall=(w,h,c='white',z=-1.2,x=0)=>B(w,h,.12,c,x,0,z),room=(w,h,c='white',z=-1.2)=>grp(wall(w,h,c,z),B(.12,h,2.1,c,-w/2,0,z+1),B(w,.03,3.4,'mine',0,0,z+1.7));
const win=(x,y,z,w=1.1,h=1.1,c='dark')=>grp(B(w,h,.04,c,x,y,z),B(w+.1,.07,.1,'white',x,y-.05,z+.02),B(.05,h,.07,'white',x,y,z+.02));
const lampPost=(x,z)=>grp(C(.05,.035,3,'dark',x,0,z,8),B(.6,.05,.08,'dark',x+.25,2.95,z),S(.13,'lamp',x+.5,2.9,z));
const shopFront=(x,z,w,c,h=2.8)=>grp(B(w,h,1.2,'white',x,0,z),B(w*.8,1.4,.05,'dark',x,.25,z+.62),N(6,i=>rot(B(w/6.4,.04,.7,i%2?'white':c,x-w*.42+i*w/6,1.95,z+.85),.35,0,0)),B(w*.7,.3,.06,c,x,2.3,z+.62));
const coinG=(r=.5)=>rot(C(r,r,r*.22,'gold',0,r,0,30),PI/2,0,0);
const gold=(n=6)=>grp(N(n,i=>N(n-i,j=>B(.38,.16,.62,'gold',(j-(n-i)/2+.5)*.4,i*.165,0))));
const cloud=(x,y,z,s=1)=>grp([[0,0,1],[.8,-.1,.7],[-.8,-.12,.75],[.3,.35,.7]].map(([a,b,r])=>S(r*s*.62,'white',x+a*s*.8,y+b*s,z,[1.2,.8,.8])));
const car=(c='#8fa3a8',x=0,z=0,s=.62)=>at(grp(B(2.6,.6,1.3,c,0,.3,0),B(1.5,.55,1.15,'dark',-.1,.9,0),B(1.4,.1,1.1,c,-.1,1.42,0),[-.8,.8].flatMap(q=>[-.6,.6].map(k=>rot(C(.3,.3,.16,'black',q,.17,k,14),PI/2,0,0)))),x,0,z,0,s);
const SEA=(w=6.6,d=5.2,c='#6fa3ad')=>()=>grp(B(w,.3,d,K.raw(c),0,-.32,0),B(w+.02,.08,d+.02,'r#b57f45',0,-.4,0),N(9,i=>B(.7,.02,.05,'#d9e8e6',-w*.4+(i*1.9)%(w*.8),-.015,-d*.4+(i*1.37)%(d*.8))));
const phoneG=()=>grp(B(1.05,2.1,.14,'black'),B(.93,1.86,.03,'#cfe3e6',0,.12,.07),B(.7,.2,.02,'white',-.06,1.5,.1),B(.55,.2,.02,'#f2c14e',.12,1.2,.1),B(.7,.2,.02,'white',-.06,.9,.1));
const board9=(x,z)=>grp(B(1,.06,.8,'wood',x,.62,z),[-.4,.4].map(q=>B(.07,.62,.6,'wood',x+q,0,z)),N(9,i=>C(.06,.06,.05,i%2?'#a83a2a':'#3f7f6a',x-.3+(i%3)*.3,.68,z-.25+(i/3|0)*.24,8)));
const lettuce=(s=1)=>at(grp(N(14,i=>{const m=S(.42,i%2?'#7f9d5a':'#9db56f',Math.cos(i*2.4)*.28,.35+i*.07,Math.sin(i*2.4)*.26,[1,1.1,.45]);m.rotation.set(-.5,i*2.4,0);return m}),S(.3,'#c4d29a',0,1.15,0)),0,0,0,0,s);
const chair=c=>F.chair(c);

const litWall=(w,h,s)=>{const k='lw'+s+w+h;if(!MT.has(k)){const c=document.createElement('canvas');c.width=Math.round(w*64);c.height=Math.round(h*64);const x=c.getContext('2d');let q=s*7919+13;const r=()=>(q=(q*1103515245+12345)&2147483647)/2147483647;x.fillStyle=['#2b3854','#33415f','#26324c','#3a4560'][s%4];x.fillRect(0,0,c.width,c.height);for(let y=22;y<c.height-24;y+=44)for(let i=12;i<c.width-24;i+=36){const on=r()<.52;x.fillStyle=on?['#ffd98a','#ffe9b8','#f7b765','#cfe3e6'][r()*3.3|0]:'#18223a';x.fillRect(i,y,22,26);if(on&&r()<.3){x.fillStyle='#8a5a3a';x.beginPath();x.arc(i+11,y+13,4,0,7);x.fill();x.fillRect(i+5,y+17,12,9)}x.fillStyle='#1a233866';x.fillRect(i+10,y,2,26)}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=new T.MeshLambertMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.75});m.userData={s:1};MT.set(k,m)}const m=new T.Mesh(geo('sgp',()=>new T.PlaneGeometry(1,1)),MT.get(k));m.scale.set(w,h,1);m.position.y=h/2;m.userData={keep:1};return grp(m)};
const town=L=>grp(L.map(([x,z,w,h,s])=>grp(B(w-.3,h,1.1,'#2a3550',x,-3.2,z),B(w+.08,.08,1.48,'#34425f',x,h-3.22,z),at(litWall(w,h,s),x,-3.2,z+.7),at(rot(litWall(1.4,h,s+3),0,PI/2,0),x+w/2,-3.2,z),s%2?B(w*.3,.35,.5,'#38455f',x+w*.2,h-3.2,z):C(.02,.02,.8,'dark',x-w*.25,h-3.2,z,5))));
const SE={
peak:{w:4.8,h:3.2,c:['#f3c391','#5b6f92'],f:'#8d8f7c',b:()=>grp([[-2.6,-2.6,1.5],[-.6,-3.1,1.1],[1.4,-2.9,1.3],[3,-2.4,1.6]].map(([x,z,r])=>S(r,'#7d8b93',x,-.35,z,[1.25,.9,.6])),[[-1.9,-.9],[2,-1.1]].map(([x,z])=>S(.45,'#a7a59a',x,.05,z,[1.2,.7,1])),pine(-2.3,-1.4,2.6),N(6,i=>C(.03,.03,.7,'wood',-2.3+i*.92,0,-1.35,6)),B(4.7,.04,.04,'wood',0,.55,-1.35))},
snow:{w:4.6,h:3,c:['#eef3f5','#9fb9c9'],f:'#eef1f2',b:()=>grp(shopFront(-1.3,-1.7,2.1,'#a83a2a'),B(2.3,.14,1.5,'white',-1.3,2.82,-1.6),pine(1.9,-1.4,3),lampPost(.5,-1.5),N(7,i=>S(.28,'white',-2.2+i*.74,.02,-1+(i%3)*.25,[1.5,.45,1])))},
office:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.7),[-1.4,.1,1.6].map(x=>win(x,1.1,-1.12,1.1,1.1,'#8fb7c4')),[-1.5,1.5].map(x=>at(F.desk(),x,0,-.5,0,1)),B(.6,1.3,.5,'grey',0,0,-.85),at(F.plant(),2.1,0,-.8))},
officeN:{w:4.6,h:2.8,c:NIGHT,n:1,b:()=>grp(room(4.8,2.7,'grey'),[-1.4,.1,1.6].map(x=>win(x,1.1,-1.12,1.1,1.1,'#31486b')),[-1.5,1.5].map(x=>at(F.desk(),x,0,-.5,0,1)),K.glow(-1.5,1.2,.2,1.6,4),N(6,i=>B(.35,.05,.26,'white',1.2+(i%2)*.03,.77+i*.05,-.35)))},
roof:{w:4.6,h:2.2,c:NIGHT,n:1,f:'#8d8f93',b:()=>grp([-2.4,2.4].map(x=>B(.1,.42,3.4,'conc',x,0,0)),B(4.8,.42,.1,'conc',0,0,-1.7),/* 난간 */N(13,i=>B(.04,.5,.04,'dark',-2.4+i*.4,.42,-1.7)),B(4.86,.06,.07,'dark',0,.92,-1.7),[-2.4,2.4].map(x=>grp(N(8,i=>B(.04,.5,.04,'dark',x,.42,-1.3+i*.4)),B(.07,.06,3.4,'dark',x,.92,0))),/* 전봇대와 전깃줄 */C(.06,.05,4.4,'dark',2.95,-1.2,-2.3,8),B(1,.06,.07,'dark',2.95,2.75,-2.3),B(.7,.06,.07,'dark',2.95,2.45,-2.3),N(4,j=>N(12,i=>{const f=t=>2.9-j*.16-Math.sin(t*PI)*(.34+j*.05),a=i/12,b=(i+1)/12;return limb([2.95-a*7.4,f(a),-2.3-a*.9],[2.95-b*7.4,f(b),-2.3-b*.9],.014,.014,'dark',4)})),town([[-3.6,-4.4,1.9,2.35,1],[-1.6,-5,1.7,3.25,2],[.3,-4.6,1.8,2.05,3],[2.2,-5.2,1.9,3.65,4],[4.2,-4.5,1.8,2.55,5],[-5.6,-5.6,2,3.85,6],[6.3,-5.6,2,3.35,7],[-2.8,-7.4,2,5.0,8],[.9,-7.6,2.1,4.6,9],[4,-7.6,2,5.4,10]]),C(.36,.36,.62,'#4f7f94',-1.9,.5,-1.2),C(.38,.38,.05,'#3f6a7d',-1.9,1.12,-1.2),[-2.15,-1.65].map(x=>B(.06,.5,.06,'dark',x,0,-1.05)),at(F.chair('red'),1.6,0,-.4,-.3),K.glow(1,2.6,1.4,1.4,6))},
street:{w:4.6,h:3,c:TEAL,f:'#b9b4a4',b:()=>grp(shopFront(-1.4,-1.6,1.9,'#4f7a74'),shopFront(.7,-1.6,1.9,'#c98a3a',3.4),B(5.6,.02,1.2,'dark',0,-.005,1.75),N(5,i=>B(.5,.025,.09,'white',-2.2+i*1.1,0,1.75)),lampPost(2.2,-.3))},
cross:{w:4.8,h:2.6,c:SKYB,f:'#77797a',o:[0,.4,0],b:()=>grp(N(7,i=>B(.42,.03,3.6,'white',-2.4+i*.8,0,.3)),lampPost(-2.6,-1.6),[1.9].map(x=>grp(C(.05,.05,2.3,'dark',x,0,-1.7,8),B(.28,.7,.2,'dark',x,2.2,-1.7),S(.1,'red',x,2.72,-1.6),S(.1,'#6fae7a',x,2.4,-1.6))),car('#c98a3a',-1.5,-1.2),car('#8a4434',.6,-1.2))},
bank:{w:4.6,h:2.8,c:SAGE,b:()=>grp(room(4.8,2.7),B(3.4,1.05,.55,'wood',-.3,0,-.4),B(3.5,.06,.7,'white',-.3,1.05,-.4),rot(C(.75,.75,.2,'grey',1.6,1.1,-1.05,30),PI/2,0,0),rot(C(.2,.2,.3,'gold',1.6,1.35,-1.02,20),PI/2,0,0),signAt('은행',-.9,1.95,-1.1,1.5,.5,'#2f5d50','#f4efe2'),at(gold(3),-1.2,1.1,-.4,0,.6))},
ward:{w:4.6,h:2.6,c:TEAL,b:()=>grp(room(4.8,2.5),at(F.bed('#dfe8e6',1.1),-1.1,0,-.2,PI/2),B(.6,.18,.05,'red',1.4,1.75,-1.12),B(.18,.6,.05,'red',1.4,1.54,-1.12),C(.02,.02,1.9,'grey',.4,0,-.7,6),B(.2,.3,.08,'#bfd3da',.4,1.75,-.7),B(.5,.8,.4,'white',2,0,-.7))},
club:{w:4.6,h:3,c:PLUM,n:1,o:[0,.6,.35],b:()=>grp(B(4.6,.35,2.6,'walnut',0,0,.2),N(16,i=>C(.16,.16,2.6,i%2?'#a83a2a':'#8f2f24',-2.25+i*.3,.35,-1,8)),B(4.9,.3,.2,'#7a2a20',0,2.8,-.95),[-1.7,1.7].map(x=>grp(B(.55,1.1,.45,'black',x,.35,-.5),rot(C(.17,.17,.06,'grey',x,.75,-.27,16),PI/2,0,0),rot(C(.2,.2,.06,'grey',x,1.15,-.27,16),PI/2,0,0))),K.glow(0,2.7,1.2,2.2,6))},
classr:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.7),B(3.2,1.3,.05,'#3d5c4c',-.2,1,-1.12),B(3.3,.06,.12,'wood',-.2,.95,-1.08),[-1.5,1.4].map(x=>grp(at(F.table(.8,.5),x,0,-.3,0,.8),at(chair(),x,0,-.75,0,.8))))},
lift:{w:2.4,h:2.6,m:0,c:GREY,o:[0,.5,0],b:()=>grp(B(2.5,.1,2,'dark',0,-.1,.2),B(2.5,2.6,.08,'grey',0,0,-.85),B(.08,2.6,2,'grey',-1.25,0,.1),B(.08,2.6,2,'grey',1.25,0,.1),B(2.5,.1,2,'white',0,2.6,.1),B(2.3,.05,.06,'brass',0,1,-.78),B(.22,.7,.03,'brass',1.18,1,.5),N(3,i=>C(.12,.12,.04,'lamp',-.7+i*.7,2.55,.1,16)),K.glow(0,2.3,.8,.7,4))},
plane:{w:4.6,h:2.5,m:0,c:SKYB,o:[0,.95,0],b:()=>grp(B(5,.12,2.4,'#6f7f92',0,-.12,.2),B(5,2.4,.1,'white',0,0,-.9),N(5,i=>B(.36,.5,.04,'#a9d0e0',-2+i,1.15,-.83)),B(5,.35,.7,'grey',0,2.05,-.55),N(5,i=>grp(B(.62,.95,.16,'#46566b',-2+i,.25,-.35),B(.62,.16,.6,'#46566b',-2+i,.35,-.1),B(.36,.18,.1,'white',-2+i,1.05,-.27))))},
air:{w:5,h:3,c:SKYB,g:()=>grp(),o:[0,1.6,1.3],b:()=>grp(at(CAR.jet(),0,1.3,0,.25,.62),cloud(-2.2,.2,1,.9),cloud(2.2,.5,.6,1.1),cloud(0,-.3,1.7,1.2),cloud(-1.4,3,-1.4,.8))},
sea:{w:5.2,h:4.2,c:SKYB,g:SEA(),o:[-.2,1.1,.52],b:()=>at(CAR.yacht(),0,-.1,0,0,.85)},
isle:{w:4.4,h:3.2,c:SKYB,g:SEA(6,5.4),o:[0,.9,.24],b:()=>grp(S(1,'r#dcbf85',0,-.25,.3,[2.5,.5,1.9]),at(cut('divi',2.8),1.1,.1,-.5),B(.5,.35,.35,'#8f6a3c',-1.5,.15,.2),B(.52,.1,.37,'brass',-1.5,.45,.2))},
ice:{w:5,h:3,c:['#eef4f5','#a9cbd8'],f:'ice',o:[.6,1.3,.02],b:()=>grp([[-2,-1,1.4],[1.8,-1.3,1.9],[.2,-1.6,1]].map(([x,z,s])=>rot(B(1.2*s,1.1*s,.9*s,'ice',x,0,z),0,x,0)),at(OLDP.cruise(),-1.9,0,-.7,.3,.62))},
dinner:{w:4.4,h:2.6,m:0,c:CORAL,b:()=>grp(room(4.6,2.5,'white',-1.6),win(-1.2,1,-1.52,1.2,1),at(F.table(3.2,.8),0,0,-.45,0,.95),[-1.2,-.4,.4,1.2].map(x=>grp(C(.17,.13,.05,'white',x,.72,-.4,18),S(.1,['#c9873a','#7f9d5a','#b8493a','#e0c078'][(x*2.5+3)|0],x,.78,-.4,[1,.6,1]))),C(.02,.02,.6,'dark',0,2,-.4,6),C(.32,.14,.24,'lamp',0,1.8,-.4),K.glow(0,1.6,.3,.9,4))},
court:{w:5,h:2.6,c:SAND,b:()=>grp(room(5.2,2.5),B(4.4,.75,.8,'walnut',0,0,-.35),B(4.6,.06,.95,'walnut',0,.75,-.35),N(6,i=>grp(B(.3,.02,.22,'white',-1.9+i*.76,.82,-.25),B(.42,1.15,.08,'dark',-1.9+i*.76,.1,-.95))),B(1.1,.75,.04,'brass',0,1.45,-1.12),B(1,.65,.05,'#8a4434',0,1.5,-1.11))},
studio:{w:4.4,h:3,c:PAPER,f:'#e9e4d8',b:()=>grp(B(3.8,2.9,.05,'white',0,0,-1.1),B(3.8,.03,3.3,'white',0,0,.5),[-2,2].map(x=>grp(limb([x,0,1.2],[x,2.2,1],.03,.03,'dark',6),at(rot(C(.55,.05,.3,'white',0,0,0,8),1.1,0,x>0?.5:-.5),x*.93,2.25,1.1))),K.glow(-1.6,2.4,1.6,.8,5))},
bath:{w:3.6,h:2.8,c:TEAL,f:'#cfd9d8',b:()=>grp(B(3.8,2.7,.12,'#a9c4c4',0,0,-1.2),N(4,i=>B(3.8,.02,.13,'white',0,.5+i*.55,-1.19)),N(6,i=>B(.02,2.7,.13,'white',-1.6+i*.64,0,-1.19)),at(grp(C(.34,.42,.5,'white',0,0,0,26),C(.5,.62,.3,'white',0,.5,.05,30),C(.45,.45,.04,'#8fbccb',0,.76,.05,26),B(1.1,1,.4,'white',0,.55,-.6),rot(B(.95,1,.08,'white',0,.85,-.32),-.12,0,0)),.95,0,-.35))},
camp:{w:4.8,h:2.6,c:SAGE,f:'#8aa35c',b:()=>grp([[-1.6,-.6,'#c9743a'],[.2,-1.1,'#4f7a74'],[1.8,-.6,'#c9743a']].map(([x,z,c],i)=>at(E('tent',[[-.85,0],[.85,0],[0,1.3]],1.3,c),x,0,z,.25*(i-1))),limb([-.2,.05,.2],[.3,.12,.3],.05,.05,'walnut'),limb([.25,.05,.1],[-.15,.12,.4],.05,.05,'walnut'),S(.14,'#e08a3a',.05,.25,.25,[1,1.7,1]),tree(-2.5,-1.4,3.6),pine(2.5,-1.5,3.6))},
bus:{w:4.8,h:2.7,c:MUST,f:'#b9b4a4',b:()=>grp(B(4.4,1.75,1.3,'#4f7a74',0,.35,-.8),B(4.4,.12,1.3,'white',0,2.1,-.8),N(5,i=>B(.66,.7,.04,i%2?'#a9c9d0':'#c4dade',-1.7+i*.8,1.15,-.13)),B(4.42,.12,1.32,'#e9d9a8',0,.85,-.8),[-1.4,1.4].map(x=>rot(C(.36,.36,.2,'black',x,.26,-.15,20),PI/2,0,0)),C(.04,.04,2.2,'dark',2.35,0,.3,8),B(.5,.5,.05,'#e3b95f',2.35,2.1,.3))},
hill:{w:5,h:3.4,c:CORAL,f:'#8aa35c',o:[1.1,1.5,.02],b:()=>grp(E('ramp',[[-2.7,0],[2.7,0],[2.7,1.9]],1.7,'#8f8d86',0,0,-.6),N(4,i=>B(.4,.02,.08,'white',-1.9+i*1.2,.33+i*.42,-.6)),at(rot(grp(car('#c9a94a',0,0,.62)),0,0,.34),1.1,1.36,-.6),N(4,i=>at(rot(grp(car(['#8a4434','#46566b','#e6e6e2','#6d7a5f'][i],0,0,.42)),0,0,.34),.05-i*.75,.97-i*.265,-.6)))},
garden:{w:4.6,h:2.6,c:SAGE,f:'#8aa35c',b:()=>grp([-.9,0].map((z,r)=>[B(4.2,.2,.55,'#7a5a3f',0,0,z),N(8,i=>S(.16,i%2?'#7f9d5a':'#9db56f',-1.8+i*.52,.27,z,[1,.8,1]))]),N(9,i=>B(.08,.7,.06,'white',-2.2+i*.55,0,-1.5)),B(4.6,.07,.05,'white',0,.45,-1.48),tree(2.3,-1.4,3.4))},
wed:{w:4.8,h:3,c:CORAL,f:'#9db077',b:()=>grp([-1,1].map(s=>B(.08,2.5,.08,'white',s*1.35,0,-.3)),B(2.8,.08,.08,'white',0,2.5,-.3),N(70,i=>{const t=i/70;return S(.1+(i*7%5)*.02,['#f4ebdd','#d58878','#8fa36a','#f6e3b0'][i%4],t<.3?-1.35+Math.sin(i)*.08:t<.7?-1.35+(t-.3)*6.75:1.35+Math.sin(i)*.08,t<.3?.4+t*7.2:t<.7?2.55+Math.sin(i*2)*.07:2.55-(t-.7)*7.2,-.26+Math.cos(i*3)*.08)}),B(1.5,.03,3.2,K.raw('#b23a2d'),0,0,.6),[-1,1].flatMap(s=>N(4,i=>at(chair('white'),s*(1.7+(i%2)*.55),0,.4+(i/2|0)*.7,PI))),[-.1,.1].map(x=>0))},
truck:{w:4.8,h:2.8,c:MUST,f:'#b9b4a4',b:()=>grp(B(2.9,1.9,1.5,'white',-.7,.45,-.9),B(1.2,1.4,1.5,'#4f7a74',1.4,.4,-.9),B(.7,.55,1.52,'dark',1.5,1.1,-.9),[-1.5,.1,1.5].map(x=>rot(C(.33,.33,.2,'black',x,.22,-.15,20),PI/2,0,0)),signAt('이사',-.7,1.05,-.13,1.5,.6,'#f4efe2','#3d6a62'),at(F.boxes(),-1.9,0,.3,.2,.9))},
server:{w:4.4,h:2.8,m:0,c:NIGHT,n:1,b:()=>grp(B(4.6,.12,3,'dark',0,-.12,.2),B(4.6,2.8,.1,'dark',0,0,-1.2),N(5,i=>grp(B(.7,2.3,.6,'black',-1.8+i*.9,0,-.8),N(8,j=>B(.5,.05,.02,(i*j)%3?'#7fc4a6':'#e0a04a',-1.8+i*.9,.3+j*.25,-.49)))),K.glow(0,2,.8,1.6,5))},
shop:{w:4.6,h:3,c:SAND,f:'#b9b4a4',b:()=>grp(shopFront(0,-1.2,4,'#a83a2a',3),at(F.table(1.3,.6),1.5,0,0,0,.9),N(5,i=>S(.12,'#d09a55',1.1+i*.2,.75,0,[1.3,.8,1])))},
mart:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.6),at(JOB.alba(),1,0,-.2,0,.95),at(F.shelf(1.5,1.8),-1.4,0,-.9),B(4.8,.34,.1,'#3f7f6a',0,2.35,-1.1),B(4.8,.08,.12,'#e3b95f',0,2.27,-1.1))},
atelier:{w:4.6,h:2.8,c:SAND,b:()=>grp(room(4.8,2.7),win(-1.5,1,-1.12,1.2,1.2,'#a9c9d0'),at(JOB.paint(),1.2,0,-.3,-.15,.95),[[-.35,1.55,.7,.5,'#8fb0b8'],[.45,1.75,.5,.6,'#c98a3a']].map(([x,y,w,h,c])=>grp(B(w,h,.05,'walnut',x,y,-1.12),B(w-.1,h-.1,.03,c,x,y+.05,-1.08))),at(rot(B(.8,1,.05,'white'),-.2,0,0),-1.7,0,-.75))},
comic:{w:4.6,h:2.8,c:MUST,b:()=>grp(room(4.8,2.7),win(-1.4,1.05,-1.12,1.2,1.1,'#8fb7c4'),at(JOB.toon(),.9,0,-.15,0,1),at(F.shelf(1.1,1.8),-1.5,0,-.85))},
orbit:{w:4.6,h:2.8,c:['#dfe6ec','#7f94ad'],b:()=>grp(B(4.8,2.7,.12,'white',0,0,-1.2),B(4.8,.03,3.4,'grey',0,0,.5),rot(C(.98,.98,.08,'grey',0,1.5,-1.13,40),PI/2,0,0),rot(C(.86,.86,.08,'#1f2b40',0,1.5,-1.11,40),PI/2,0,0),rot(C(.62,.62,.03,'#4f86a8',.12,1.36,-1.05,40),PI/2,0,0),[[-.12,1.55,.2],[.28,1.3,.24],[.02,1.12,.14]].map(([x,y,r])=>rot(C(r,r,.02,'#8fa36a',x,y,-1.03,18),PI/2,0,0)),[-1.75,1.75].map(x=>grp(B(.8,1.9,.25,'grey',x,.35,-1),N(5,i=>B(.62,.24,.04,['white','#8fb7c4','white','#e3b95f','white'][i],x,.48+i*.34,-.86)))),B(4.8,.1,.12,'#c8762f',0,2.45,-1.1))},
tv:{w:4.6,h:2.8,c:PLUM,b:()=>grp(room(4.8,2.7,'#8fa3a8'),at(F.sofa('#c98a3a'),-.2,0,-.5),at(JOB.tuber(),1.9,0,.3,-.7),[-1.6,1.7].map(x=>grp(C(.03,.03,2.4,'dark',x,0,-.8,6),B(.4,.3,.3,'dark',x,2.3,-.7),B(.32,.22,.04,'lamp',x,2.34,-.54))))},
news:{w:4.4,h:2.8,m:0,c:['#dbe3e6','#5f7f92'],b:()=>grp(B(4.6,.12,3,'dark',0,-.12,.1),B(4.6,2.7,.1,'#3f5f78',0,0,-1.2),N(3,i=>B(1.2,.8,.05,'#8fb7c4',-1.5+i*1.5,1.4,-1.12)),B(2.4,.85,.6,'white',0,0,-.25),B(2.5,.08,.7,'red',0,.85,-.25),signAt('뉴스',-1.6,.25,.3,.8,.35,'#a83a2a','#fff'))},
park:{w:4.6,h:3,c:SAGE,f:'#8aa35c',b:()=>grp(tree(-1.9,-1,4.2),tree(2,-1.3,3.6,0,2),board9(0,.15),B(1.3,.4,.4,'wood',-1.7,0,.1),B(1.3,.06,.44,'walnut',-1.7,.4,.1))},
kiosk:{w:4.8,h:2.8,c:CORAL,b:()=>grp(room(5,2.7),B(5,.5,.1,'#a83a2a',0,2.1,-1.1),N(4,i=>B(.9,.5,.04,['#e3b95f','#f4ebdd','#c98a3a','#f4ebdd'][i],-1.8+i*1.2,1.5,-1.1)),B(1,2.1,.35,'white',-1.9,0,-.2),B(.82,1.4,.04,'#cfe3e6',-1.9,.55,0),N(6,i=>B(.32,.3,.02,['#c98a3a','#a83a2a','#e3b95f'][i%3],-2.08+(i%2)*.36,.62+(i/2|0)*.42,.03)))},
vault:{w:4.6,h:2.7,c:['#fbf0cc','#d9a93f'],f:'#a98764',b:()=>grp(at(gold(7),-.9,0,-.8),at(gold(5),1.4,0,-.6),N(34,i=>rot(C(.14,.14,.04,'gold',-2.2+(i*1.93%4.4),.01+(i%3)*.03,-.1+(i*.77%1.9),12),0,0,(i%5-2)*.12)))},
hall:{w:4.6,h:2.5,m:0,c:SAND,b:()=>grp(room(4.8,2.4,'white',-1.4),win(1.3,1,-1.32,1.2,.9),B(1.5,.3,.9,'walnut',-.9,0,-.5),N(10,i=>B(.12,.02,.18,i%2?'#a83a2a':'#f4ebdd',-1.4+(i%5)*.24,.31,-.7+(i/5|0)*.3)),B(1,.7,.5,'dark',1.6,0,-.9),B(.9,.55,.04,'#8fb7c4',1.6,.75,-.8),signAt('경로당',-.9,1.6,-1.32,1.3,.45,'#7a5a3f','#f4ebdd'))},
lab:{w:4.6,h:2.8,c:['#e6f0ee','#8fb5b0'],b:()=>grp(room(4.8,2.6),[-1.7,1.7].map(x=>grp(C(.45,.45,.3,'dark',x,0,-.5,24),C(.4,.4,1.5,'acryl',x,.3,-.5,24),C(.45,.45,.2,'dark',x,1.8,-.5,24),S(.24,x<0?'#e8b3a4':'#c9dcb0',x,1,-.5,[1.2,1,1]))),B(1.7,1,.06,'dark',0,1.2,-1.1),N(5,i=>B(.12,.1+i*.13,.03,'#7fc4a6',-.6+i*.28,1.3,-1.05)))},
door:{w:3.8,h:2.9,c:TEAL,b:()=>grp(B(1.3,2.5,.16,'white',.95,0,-.5),B(1,2.2,.2,'#a83a2a',.95,.02,-.48),S(.05,'gold',.58,1.05,-.34),B(1.6,.12,.9,'conc',.95,0,-.2),B(1.7,.1,.7,'tile',.95,2.55,-.35),B(.24,.4,.2,'#e3b95f',-.35,.85,-.5),C(.03,.03,.85,'dark',-.35,0,-.5,6),at(F.plant(),2.05,0,-.4,0,1.2),B(1.4,.03,1.8,'#b98a35',.95,0,1))},
beach:{w:4.8,h:2.4,c:SKYB,f:'#e3cf9f',b:()=>grp(B(6.2,.04,1.7,'#7fb0b8',0,0,-1.6),N(4,i=>B(1.2,.05,.08,'white',-2.2+i*1.5,.02,-.72)),at(cut('divi',2.8),2,0,-.6),limb([-1.8,0,-.2],[-1.8,1.9,-.3],.03,.03,'wood'),C(1,.05,.4,'#c9743a',-1.8,1.7,-.3,10))},
patch:{w:5,h:2.6,c:SAGE,f:'#8aa35c',b:()=>grp(N(28,i=>S(.23,i%2?'#9db56f':'#b9cb8c',-2.3+(i%7)*.76,.13,-1.6+(i/7|0)*.75,[1,.75,1])),at(rot(CAR.jet(),.1,.35,-.28),-.1,.55,-.5,0,.55))},
lake:{w:5,h:2.8,c:TEAL,g:SEA(6.2,5,'#7da6a0'),o:[1.3,1.6,.02],b:()=>grp(at(rot(CAR.jet(),0,.3,.75),-.6,.15,-.3,0,.6),B(2,.08,1.1,'wood',1.4,-.06,1.6),N(5,i=>limb([2.6-i*.13,0,-1.6],[2.7-i*.13,1+i%3*.3,-1.6],.02,.02,'#7f9d5a',5)))},
alley:{w:4,h:3,c:SAND,f:'#bdb8aa',b:()=>grp(B(1.1,2.7,3.2,'brick',-2,0,-.6),B(1.1,3.2,3.2,'brick',2,0,-.6),B(.6,.4,.05,'dark',-1.42,.1,.6),lampPost(1.2,-1.6),limb([-1.4,2.3,-.4],[1.4,2.4,-.4],.01,.01,'dark',4),N(5,i=>B(.32,.42,.02,['#a83a2a','#f4ebdd','#4f7a74','#e3b95f','#f4ebdd'][i],-1+i*.5,1.9,-.4)))},
line:{w:5,h:2.8,c:SAND,f:'#b9b4a4',b:()=>grp(shopFront(-1.3,-1.4,2.2,'#a83a2a'),N(7,i=>at(who(i,[31,45,52,70,33,48,18][i]),-.6+i*.52,0,-.5+(i%2)*.22)))},
crowd:{w:4.8,h:2.6,c:MUST,f:'#9db077',b:()=>grp(N(13,i=>at(i===2?cut('dad'):i===5?cut('farm'):who(i+(i/4|0),[31,45,52,72,33,48,18,60,28][i%9],i%2),-2.3+(i%7)*.77+(i>6?.35:0),i>6?.35:0,i>6?-1.3:-.65)),B(5,.35,.7,'wood',0,0,-1.3))},
moon:{w:4.4,h:3,c:['#e9e2ee','#9a88ad'],f:'#d8d2de',b:()=>grp(N(5,i=>B(.02,3,3,'white',-2+i,0,-1.4)),rot(M(geo('ring',()=>new T.TorusGeometry(1.15,.09,10,48)),'#b697b2',0,1.4,-1),0,0,0))},
taxi:{w:4.6,h:2.4,c:TEAL,f:'#b9b4a4',b:()=>grp(at(CAR.sedan(),0,0,-.7,0,.85),B(5.4,.02,2,'dark',0,-.005,-.7),lampPost(2.3,-1.7))}
};
const deer=()=>grp(at(rot(C(.32,.28,1,'#a9713f',0,0,0,16),0,0,PI/2),0,.95,0),[[-.38,-.14],[-.38,.14],[.38,-.14],[.38,.14]].map(([x,z])=>limb([x,.85,z],[x,0,z],.05,.035,'#8f5c30',6)),limb([.45,1,0],[.72,1.5,0],.13,.1,'#a9713f'),S(.19,'#a9713f',.82,1.6,0,[1.4,.9,.8]),S(.045,'black',1.06,1.62,0),[-.1,.1].map(z=>[S(.04,'black',.88,1.68,z*1.5),S(.1,'#8f5c30',.66,1.78,z*1.7,[.5,1.2,.4])]),S(.08,'white',-.52,1.05,0));
const P={sun:()=>S(.85,'#e8743a',0,.85,0),snowman:()=>grp(S(.42,'white',0,.38,0),S(.3,'white',0,.98,0),[-.1,.1].map(x=>S(.035,'black',x,1.06,.27)),limb([0,.98,.28],[0,.96,.5],.035,.008,'#d9793a',8),rot(M(geo('scarf',()=>new T.TorusGeometry(.24,.06,8,22)),'red',0,.76,0),PI/2,0,0),B(.11,.34,.05,'red',.16,.44,.36),[-1,1].map(s=>limb([s*.36,.55,0],[s*.72,.86,.05],.022,.014,'walnut',5))),
 tteok:()=>grp(C(.3,.52,.36,'white',0,0,0,28),C(.48,.48,.03,'#f3e9cf',0,.34,0,28),N(9,i=>rot(C(.12,.12,.035,'white',Math.cos(i*2.4)*.27,.36+(i%3)*.012,Math.sin(i*2.4)*.27,16),.12*(i%3-1),0,.1)),N(5,i=>B(.13,.015,.05,i%2?'#6f8f4e':'#f0c04a',Math.cos(i*1.9)*.17,.41,Math.sin(i*1.9)*.17))),dumpling:()=>grp(C(.62,.62,.12,'wood',0,0,0,28),N(8,i=>S(.15,'#f3e6cc',Math.cos(i*.785)*.36,.18,Math.sin(i*.785)*.36,[1.25,.8,.8])),S(.16,'#f3e6cc',0,.2,0)),
 book:()=>grp(B(1,1.25,.2,'#a83a2a'),B(.94,1.19,.17,'white',.05,.03,.01),B(.6,.3,.02,'#fff6e4',0,.72,.105)),phone:phoneG,coin:()=>grp(coinG(.55)),gold:()=>gold(5),
 envelope:()=>grp(B(1.1,.72,.06,'#f1e6c8'),limb([-.53,.7,.04],[0,.32,.04],.015,.015,'#b98f63',5),limb([.53,.7,.04],[0,.32,.04],.015,.015,'#b98f63',5),S(.09,'red',0,.33,.05,[1,1,.4])),
 paper:()=>grp(B(.95,1.3,.03,'white'),N(6,i=>B(.7,.04,.02,'grey',0,.25+i*.15,.025))),sign:t=>grp(at(sign(t,1.7,.75),0,.85,0),[-.7,.7].map(x=>B(.07,.95,.07,'wood',x,0,-.04))),
 banner:t=>grp(at(sign(t,3,.55,'#a83a2a','#fff6e4'),0,2.35,0),[-1.5,1.5].map(x=>C(.04,.04,2.95,'wood',x,0,0,8))),
 bigsign:t=>sign(t,1.5,1.5,'#fffaf0','#b03a2e'),screen:t=>grp(B(2.1,1.3,.1,'black',0,.5,0),at(sign(t,1.9,1.1,'#25405c','#fff6e4'),0,.6,.06),B(.1,.5,.1,'dark')),
 seat:()=>rot(at(F.chair(),0,0,0,0,1.1),0,-.5,0),box:()=>grp(B(.8,.65,.65,'#c79a66'),B(.12,.66,.66,'#e3cf9f')),boxes:()=>F.boxes(),gift:()=>grp(B(.75,.6,.6,'#c98a3a'),B(.13,.62,.62,'red'),B(.77,.13,.62,'red',0,.25,0),S(.12,'red',-.12,.66,0,[1.4,.7,1]),S(.12,'red',.12,.66,0,[1.4,.7,1])),
 bottle:()=>rot(grp(C(.16,.16,.6,'glass',0,0,0,18),C(.16,.06,.18,'glass',0,.6,0,18),C(.06,.06,.12,'wood',0,.78,0,10),C(.06,.06,.4,'white',0,.08,0,10)),0,0,.5),

 loaf:()=>grp(N(7,i=>E('loaf',[[-.42,0],[.42,0],[.42,.5],[.52,.66],[.42,.86],[.2,.94],[-.2,.94],[-.42,.86],[-.52,.66],[-.42,.5]],.15,i%6?'#f3dfb4':'#b9752f',0,0,-.55+i*.18,.03)).map(m=>grp(m)),B(.9,.34,1.32,'#e9eef0',0,.02,0),C(.05,.2,.24,'#e9eef0',0,.4,.86,10)),
 doodle:()=>grp(B(1.7,2,.07,'#f6efdd'),rot(C(.52,.52,.03,'#c4503c',.12,1.32,.05,28),PI/2,0,0),rot(C(.47,.47,.04,'#f6efdd',.12,1.32,.05,28),PI/2,0,0),[-.06,.3].map(x=>S(.055,'black',x,1.4,.09,[1,1.2,.4])),limb([-.1,1.16,.09],[.12,1.08,.09],.025,.025,'#c4503c',5),limb([.12,1.08,.09],[.36,1.18,.09],.025,.025,'#c4503c',5),[[[.12,.84],[.12,.42]],[[.12,.7],[-.2,.86]],[[.12,.7],[.46,.82]],[[.12,.42],[-.06,.12]],[[.12,.42],[.32,.12]]].map(([a,b])=>limb([...a,.07],[...b,.07],.028,.028,'#c4503c',5)),[[[-.72,.1],[-.72,.38]],[[-.4,.1],[-.4,.38]],[[-.76,.38],[-.56,.58]],[[-.56,.58],[-.36,.38]],[[-.72,.1],[-.4,.1]]].map(([a,b])=>limb([...a,.07],[...b,.07],.022,.022,'#4f7a74',5))),

 bread:()=>{const P=[[-.4,0],[.4,0],[.42,.46],[.5,.56],[.5,.72],[.42,.84],[.28,.89],[.13,.86],[0,.77],[-.13,.86],[-.28,.89],[-.42,.84],[-.5,.72],[-.5,.56],[-.42,.46]],one=(x,y,z,r=0)=>at(grp(E('bread',P,1,'#9a5524',0,0,0,.05),E('crumb',P.map(([a,b])=>[a*.84,.06+b*.86]),.04,'#f7e6bd',0,0,.56)),x,y,z,r,.4),L=[];for(const z of [.12,-.34])for(let r=0;r<5;r++)for(let i=0;i<5-r;i++)L.push(one(-.86+r*.215+i*.43,.02+r*.365,z));return at(grp(L,one(-1.2,.02,.55,.35)),.1,0,0,0,.88)},bun:()=>at(grp(E('bun',[[-.7,.3],[-.45,.1],[.1,0],[.55,.15],[.75,.35],[.55,.58],[.1,.7],[-.4,.55],[-.7,.75],[-.95,.85],[-.85,.5],[-.98,.15]],.22,'#c98f45',0,0,0,.05),S(.05,'black',.5,.42,.16)),0,.1,0),
 lotto:()=>grp(B(1.3,.8,.04,'#f6e3b0'),B(1.2,.2,.02,'red',0,.55,.03),N(6,i=>rot(C(.08,.08,.02,i%2?'#4f7a74':'#c98a3a',-.45+i*.18,.25,.04,16),PI/2,0,0))),
 chicken:()=>grp(C(.32,.42,.6,'white',0,0,0,24),C(.38,.43,.14,'red',0,.45,0,24),N(6,i=>S(.16,'#b9752f',Math.cos(i)*.22,.66,Math.sin(i)*.22,[1.2,.8,.9]))),
 trophy:()=>grp(B(.4,.2,.4,'walnut'),C(.06,.06,.25,'gold',0,.2,0),C(.12,.32,.42,'gold',0,.42,0,24),[-1,1].map(s=>M(geo('hd',()=>new T.TorusGeometry(.14,.03,8,16)),'gold',s*.33,.66,0))),cup:()=>P.trophy(),
 cake:()=>grp(C(.55,.55,.35,'white',0,0,0,30),C(.38,.38,.3,'#f0d5c4',0,.35,0,30),C(.4,.4,.05,'red',0,.63,0,30),C(.03,.03,.25,'red',0,.66,0,8),S(.05,'lamp',0,.96,0)),
 lettuce:()=>lettuce(1.45),lettuces:()=>grp(N(5,i=>at(lettuce(.45),-1+i*.5,0,0))),hair:()=>grp(S(.75,'#3b3733',0,-.35,0,[1.3,.5,.8]),N(5,i=>limb([Math.sin(i*1.3)*.08,.35*i-.05,0],[Math.sin((i+1)*1.3)*.08,.35*(i+1),0],.05-i*.008,.045-i*.008,'white',8))),
 brain:()=>grp(C(.5,.5,.12,'dark',0,0,0,28),C(.44,.44,.95,'acryl',0,.12,0,28),C(.5,.5,.12,'dark',0,1.07,0,28),N(9,i=>S(.15,'#e0a59a',Math.cos(i*2.4)*.16,.5+(i%3)*.13,Math.sin(i*2.4)*.16))),
 ramen:()=>grp(C(.42,.5,.4,'#d9b24a',0,.05,0,28),C(.46,.46,.03,'#c9663a',0,.43,0,26),N(7,i=>rot(M(geo('nd',()=>new T.TorusGeometry(.14,.022,6,18)),'#f2dc9a',Math.cos(i)*.2,.47,Math.sin(i)*.2),PI/2,0,0)),[-1,1].map(s=>limb([s*.5,.32,0],[s*.75,.34,0],.04,.04,'dark')),limb([.1,.45,0],[.75,1.3,.1],.02,.02,'walnut'),limb([.2,.45,0],[.88,1.24,.1],.02,.02,'walnut')),
 ramens:()=>grp(N(20,i=>B(.4,.12,.3,i%3?'#c9743a':'#a83a2a',-.45+(i%3)*.44,(i/3|0)*.13,0))),laptop:()=>grp(B(1.1,.06,.75,'grey'),rot(B(1.1,.75,.05,'dark',0,.05,-.4),-.25,0,0),B(1,.62,.02,'#cfe3e6',0,.14,-.36)),
 mic:()=>grp(C(.22,.22,.05,'dark'),C(.025,.025,1.3,'grey',0,.05,0,8),S(.1,'black',0,1.42,0,[1,1.3,1])),guitar:()=>at(grp(S(.4,'#a83a2a',0,.4,0,[1,1,.3]),S(.3,'#a83a2a',0,.85,0,[1,1,.35]),B(.1,1.1,.06,'walnut',0,.95,.05),B(.18,.25,.07,'dark',0,2,.05)),0,0,0),
 deer,ticket:()=>P.lotto(),drone:()=>B(.3,.2,.3,'dark'),cat2:()=>cut('cat'),tree:()=>tree(0,0,3),fire:()=>S(.3,'#e08a3a',0,.3,0,[1,1.6,1]),
 truck:()=>car('#8f8d86',0,0,.9),car:()=>car('#8a4434',0,0,.95),burger:()=>P.meal(),dog:()=>cut('dog'),sedan:()=>at(CAR.sedan(),0,0,0,0,.62),used:()=>at(CAR.used(),0,0,0,0,.9),sport:()=>at(CAR.sport(),0,0,0,0,.85),jet:()=>at(CAR.jet(),0,.75,0,0,.6),scooter:()=>JOB.rider(),bill:()=>grp(B(1.15,2.4,.05,'white'),N(11,i=>B(.85,.05,.02,i===10?'red':'grey',0,.25+i*.18,.035))),
 mirror:()=>grp(B(1,1.9,.08,'walnut'),B(.84,1.72,.03,'#c4dade',0,.09,.05)),suitcase:()=>grp(B(.75,.95,.34,'#46566b'),B(.32,.16,.06,'dark',0,.95,0),B(.77,.08,.36,'brass',0,.45,0)),shoes:()=>grp([-.17,.17].map(x=>grp(B(.24,.2,.62,'#8a5a32',x,0,0),B(.22,.24,.26,'#8a5a32',x,.16,-.16)))),
 bigshoe:()=>at(grp(B(.4,.14,1.1,'walnut'),B(.38,.26,1.02,'#9a6536',0,.13,0),B(.36,.4,.45,'#9a6536',0,.3,-.26)),0,0,0,-1.2),flowers:()=>grp(C(.05,.24,.55,'#f4ebdd',0,0,0,12),N(12,i=>S(.12,['#d58878','#e3b95f','#f4ebdd'][i%3],Math.cos(i*2.4)*.2,.62+(i%3)*.1,Math.sin(i*2.4)*.2))),
 battery:()=>grp(B(1.6,.8,.1,'dark'),B(1.44,.64,.04,'white',0,.08,.05),B(.28,.52,.04,'red',-.52,.14,.08),B(.1,.32,.1,'dark',.86,.24,0)),bar:()=>grp(B(3,.42,.1,'dark'),B(2.84,.28,.04,'white',0,.07,.05),B(1.05,.24,.04,'#4f9a62',-.88,.09,.08)),
 ad:()=>sign('광고',2,1.1,'#e3b95f','#23211f'),calendar:()=>grp(B(.9,1.1,.05,'white'),B(.9,.28,.07,'red',0,.82,0),N(12,i=>B(.12,.1,.02,'grey',-.27+(i%4)*.18,.12+(i/4|0)*.2,.035))),
 counter:()=>grp(B(1,.8,.6,'grey'),B(.8,.25,.03,'#25405c',0,.45,.31),N(6,i=>B(.55,.04,.3,'#8fb07f',0,.82+i*.05,0))),library:()=>grp(B(2.6,.2,1.3,'conc'),B(2.2,1.5,1,'white',0,.2,0),N(5,i=>C(.09,.09,1.5,'white',-1+i*.5,.2,.6,12)),E('ped',[[-1.35,0],[1.35,0],[0,.6]],1.3,'tile',0,1.7,.05)),
 pan:()=>grp(C(.7,.75,.5,'grey',0,0,0,30),C(.72,.72,.03,'#c9663a',0,.48,0,28),[-1,1].map(s=>B(.25,.08,.2,'dark',s*.85,.35,0))),fish:()=>P.bun(),glasses:()=>grp([-.3,.3].map(x=>rot(M(geo('gl',()=>new T.TorusGeometry(.24,.04,8,26)),'black',x,.3,0),0,0,0)),B(.14,.05,.05,'black',0,.28,0)),
 meal:()=>grp(C(.35,.45,.25,'white',0,0,0,24),S(.36,'#d9663a',0,.24,0,[1,.4,1]),S(.16,'#f2c14e',0,.4,0,[1,.5,1])),crown:()=>grp(C(.35,.38,.25,'gold',0,0,0,8),N(6,i=>S(.06,'red',Math.cos(i*1.05)*.36,.32,Math.sin(i*1.05)*.36))),remote:()=>grp(B(.35,1.1,.12,'black'),N(9,i=>B(.07,.07,.04,'#e6e6e2',-.1+(i%3)*.1,.25+(i/3|0)*.18,.06)),S(.05,'red',0,.95,.07)),
 toyhouse:()=>grp(B(1,.7,.8,'white'),E('th',[[-.62,0],[.62,0],[0,.5]],.95,'#a83a2a',0,.7,0),B(.2,.4,.05,'walnut',0,0,.4)),towel:()=>grp(B(1,.75,.06,'#8fb7c4'),B(1,.12,.07,'white',0,.12,0)),bell:()=>S(.4,'gold',0,.4,0),cane:()=>grp(C(.03,.03,1.2,'walnut',0,0,0,8),rot(M(geo('cn',()=>new T.TorusGeometry(.12,.03,8,14,PI)),'walnut',.12,1.2,0),0,0,0)),
 potty:()=>grp(C(.2,.3,.4,'#a86a44',0,0,0,20),N(9,i=>limb([0,.4,0],[Math.cos(i*2.4)*.35,.9+i%3*.2,Math.sin(i*2.4)*.35],.02,.05,'#7f9d5a',5))),knee:()=>grp(C(.12,.14,.7,'grey',0,0,0,14),S(.22,'#4f9a62',0,.8,0),C(.14,.16,.7,'grey',0,.9,0,14))};
SE.space=SE.moon;return [SE,P]})();

;


const PICKS=(()=>{if(!window.THREE)return {};const {T,B,C,S,E,M,limb,grp,at,rot,geo,cut,who,F,CAR,JOB,tree,pine,raw,glow,sign,self,LAND,RG,bow3}=Scene3D.kit,PI=Math.PI,N=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const signAt=(t,x,y,z,w,h,bg,fg)=>at(sign(t,w,h,bg,fg),x,y,z);
const G='#94ad69',SOIL='#a3805a',win=(x,y,z,w=.9,h=.8)=>grp(B(w+.14,h+.14,.05,'white',x,y-.07,z),B(w,h,.09,'black',x,y,z));
const cloud=(x,y,z,s=1)=>grp([[0,0,1],[.8,-.1,.7],[-.8,-.12,.75],[.3,.35,.7]].map(([a,b,r])=>S(r*s*.62,'white',x+a*s*.8,y+b*s,z,[1.2,.8,.8])));

const tower=(w,n,d,x,z,c='#d9d3c4',s=.62,no='')=>at(grp(B(w,n*1.5+.3,d,c),N(n,i=>[-.32,0,.32].map(k=>B(w*.24,.8,.06,'black',w*k,i*1.5+.55,d/2))),N(n,i=>B(w*.98,.12,.3,'white',0,i*1.5+.38,d/2+.12)),B(w*.4,.9,d*.5,'white',0,n*1.5+.3,0),no?signAt(no,0,n*1.5-.75,d/2+.3,w*.5,.75,c,'#4b5a5c'):0),x,0,z,0,s);
const parked=(c,x,z,s=.8)=>at(CAR.used(),x,0,z,PI/2,s);

const cells=(s,k,n)=>grp(N(n,j=>j+k).map(i=>grp(B(2.4,.12,3,'grey',0,i*2.6-.12,-.4),B(.12,2.5,3,'white',s*1.2,i*2.6,-.4),B(2.4,2.5,.12,'white',0,i*2.6,-1.95),at(F.bed(['#7d8a92','#8a4434','#b98a35'][i],.8),-.5,i*2.6,-.9),at(F.desk(),.6,i*2.6,-1.4,0,.8))),B(2.5,.14,3.1,'grey',0,(n+k)*2.6-.1,-.4));
const legs=(c,s)=>grp([-.19,.19].map((x,i)=>grp(B(.23,1.5,.24,c,x*1.7,.1,0),B(.5,.17,.26,s,x*1.7-.1,0,0))));
const cloth=(x,y,z,c,w=.6,h=.8)=>B(w,h,.03,c,x,y-h,z);
const gable=(k,w,h,d,c,y,z)=>E('gb'+k,[[-w/2,0],[w/2,0],[0,h]],d,c,0,y,z);
const wave=(x,z,w=1.4)=>B(w,.06,.1,'white',x,.03,z);
const stones=(x,z,n,s=1)=>grp(N(n*2,i=>S(.27,i%3?'#6d6f70':'#85878a',x+(i%n)*.42*s,.17+(i/n|0)*.34,z+(i%2)*.06,[1,.75,.8])));

const leaf=(s,w,h,c,o,y=0,z=1.2)=>grp(B(w/2,h,.12,c,s*w/4,y,z),o?o(s*w/4):0);

const balc=(s,w,c,hs=[.0,2.62],z=1.2)=>grp(B(w/2,5.3,.1,c,s*w/4,0,z),hs.map(y=>[B(w/2-.35,1.75,.09,'white',s*w/4,y+.45,z+.03),[-1,1].map(k=>B(w/4-.27,1.6,.1,'black',s*w/4+k*(w/8-.07),y+.52,z+.05)),B(w/2-.2,.09,.3,'white',s*w/4,y+.36,z+.14),B(w/2-.2,.06,.06,'grey',s*w/4,y+1.0,z+.27),N(5,i=>B(.03,.6,.03,'grey',s*w/4+(i-2)*(w/2-.4)/4,y+.42,z+.27))]));

const OPEN=a=>a.at!=='home';// 다음 질문들, 살아 보기, 견적
const water=(w,d,z)=>grp(B(w,.06,d,raw('#7fb0b8'),0,-.05,z),N(9,i=>wave(-w*.42+i*w*.105,z-d*.3+(i%3)*d*.28)));
const home={
gosi:{on:{o1:()=>at(cells(-1,0,1),-2.45,0,0),o2:()=>at(cells(1,0,1),2.45,0,0),o3:()=>grp(at(cells(-1,1,2),-2.45,0,0),at(cells(1,1,2),2.45,0,0),N(2,i=>grp(B(2.4,2.5,.12,'white',0,(i+1)*2.6,-1.95),B(2.4,.12,3,'grey',0,(i+1)*2.6-.12,-.4),at(F.bed('#dddddd',.8),-.5,(i+1)*2.6,-.9))),B(2.5,.14,3.1,'grey',0,7.7,-.4),C(.75,.75,1.2,'#d9a93f',-2.2,8.15,-.8),B(1.9,.35,1.7,'grey',-2.2,7.8,-.8)),o4:()=>grp(signAt('고/시/원',4.05,3.4,1.1,.8,3.1,'#f4ebdd','#a83a2a'),B(.3,.1,.1,'dark',3.75,5,1.05))},
 go:[['o1','closel',500],['o2','closer',500],['me','slim',500],['o3','pop',2150],['o4','pop',2500]],cam:[[[-2.6,0,-1,2.6,2.6,1.2],-.12,.12,0],[[-3.8,0,-1.9,4.4,9,1.1],-.3,.16,2300]]},
base:{on:{o1:()=>grp(B(13,1.46,1.7,raw(SOIL),0,0,-3.2),B(13,.05,1.7,'#b9b4a4',0,1.46,-3.2)),o2:()=>grp(B(4.9,2.3,3.6,'brick',0,2.64,-.7),win(-1.3,3.4,1.1,1,.9),win(1.3,3.4,1.1,1,.9),B(.8,1.7,.08,'#4f7a74',0,2.7,1.11),B(5.4,.16,4.2,'white',0,4.94,-.7),gable('ba',5.4,1.1,4,'tile',5.1,-.7),B(.5,.9,.5,'brick',1.5,5.3,-1)),o3:()=>grp(N(5,i=>B(.75,.3,.42,'conc',2.62,i*.29,1.0-i*.4+.3)))},
 now:{p1:()=>at(legs('#46566b','#8a5a32'),0,1.52,-2.75),p2:()=>at(legs('#8a4434','#5b6063'),0,1.52,-2.95)},
 go:[['p1','stroll',400],['p2','stroll',1500],['o2','pop',3500]],cam:[[[-2.1,0,-2.3,2.1,2.4,1.1],-.1,.05,0],[[-3.4,0,-2,3.4,6.1,1.1],-.3,.12,3400]]},
parents:{on:{o1:()=>grp(B(.14,2.5,3.5,'brick',-2.62,0,-.7),B(.14,2.5,3.5,'brick',2.62,0,-.7),B(5.6,.95,3.8,'brick',0,2.55,-.7),B(5.8,.1,4,raw('#6f9a78'),0,3.5,-.7),B(5.8,.42,.12,'brick',0,3.55,1.25),[-2.85,2.85].map(x=>B(.12,.42,4,'brick',x,3.55,-.7))),
  o2:()=>grp([-2.3,1.1].map(x=>C(.035,.035,1.9,'dark',x,3.6,.2,8)),limb([-2.3,5.4,.2],[1.1,5.4,.2],.012,.012,'dark',4),cloth(-1.8,5.38,.2,'#f4ebdd',.7,.9),cloth(-1,5.38,.2,'#c98a3a',.6,.7),cloth(-.3,5.38,.2,'#8a4434',.5,1),cloth(.45,5.38,.2,'#46566b',.75,.8),C(.62,.62,1.05,'#d9a93f',2,4,-1.4,24),B(1.5,.4,1.5,'conc',2,3.6,-1.4)),
  o3:()=>grp(N(5,i=>grp(S(.3,'#7a4a30',2.95+(i%3)*.55,.3,.9+(i/3|0)*.6,[1,1.05,1]),C(.2,.2,.07,'#5f3823',2.95+(i%3)*.55,.58,.9+(i/3|0)*.6,16))))},
 now:{p1:(q,a)=>at(cut(mom9(a.me,a.y??30)),.9,0,1.6),p2:()=>at(cut('dad'),1.9,0,1.3)},go:[['p1','inl',500],['p2','pop',900],['o1','pop',1850],['o2','pop',2150],['o2','swing',2600]],say:{mom:'p1'},cam:[[[-2.2,0,-1,2.6,2.4,1.6],-.2,.12,0],[[-3,0,-1.9,3.6,5.6,1.8],-.34,.2,2000]]},
rent:{on:{o1:()=>grp(B(4.3,2.4,3.4,'#d9b894',0,5.35,-.6),win(-1,6.1,1.1,1.1,1),win(1,6.1,1.1,1.1,1),B(4.5,.16,3.6,'white',0,7.75,-.6),B(.9,.5,.4,'grey',1.2,5.45,1.3)),o2:()=>grp(N(3,k=>N(7,i=>B(.85,.07,.3,'dark',(k%2?2.6+i*.28:4.3-i*.28),k*2.55+i*.36,.2))),N(2,i=>C(.05,.05,7.6,'dark',2.5+i*2,0,.5,8)),N(3,k=>B(2.2,.08,.9,'grey',3.5,(k+1)*2.55,.2))),o3:()=>signAt('원룸',-2.75,5.2,1.0,1.1,2,'#a83a2a','#fff6e4')},
 now:{p1:()=>at(grp(B(.95,2,.75,'#d8e0df'),B(.97,.03,.77,'grey',0,1.25,0),B(.05,.5,.06,'dark',-.36,.65,.4),B(.05,.35,.06,'dark',-.36,1.4,.4)),.85,0,-.1)},go:[['p1','tremble',700],['o1','pop',1800],['o2','pop',2050],['o3','pop',2300]],cam:[[[-2,0,-1,2,5.3,1.2],-.15,.1,0],[[-3.2,0,-2.2,4.4,7.9,1.2],-.3,.16,1900]]},
local:{on:{o1:()=>grp(B(4.6,5.3,3.6,'#d8cfbb',-5.6,0,-.9),N(2,i=>[-1,1].map(k=>[win(-5.6+k*1.05,i*2.65+.9,.9,1.4,1.1),B(1.7,.5,.2,'white',-5.6+k*1.05,i*2.65+.4,1.05)])),B(16,.22,4,'white',-1.2,5.42,-.8),signAt('101동',-5.6,4.95,.98,1.4,.5,'#4f7a74','#fff6e4')),o2:()=>grp(B(3.2,5.3,3.6,'#d8cfbb',4.9,0,-.9),N(2,i=>win(4.9,i*2.65+.9,.9,1.8,1.1)))},
 now:{p1:()=>grp(B(17,.03,3.4,'#8d8f93',-1,0,4),N(8,i=>B(.07,.035,2.7,'white',-8.4+i*2.1,.01,4)),parked(0,-7.4,4),parked(0,-5.2,4),parked(0,5.3,4)),p2:()=>at(CAR.sedan(),-.9,0,4,-PI/2,.75)},go:[['p2','drop',900],['me','jump',1500]],cam:[[[-3.2,0,-2,3.2,5.4,1.1],-.3,.14,0],[[-7.9,0,-1.5,6.6,5.8,5.6],-.24,.26,1300]]},
yard:{on:{o1:()=>grp(gable('ya',7.9,3.1,4.6,'#8a6a4c',2.98,-1.0),gable('yb',6.7,2.55,4.72,'#e9dfca',3.02,-1.0),[-1,1].map(s=>limb([s*4.15,2.75,1.45],[0,6.2,1.45],.1,.1,'#5f4a38',6)),B(2.3,1.15,.08,'black',0,3.35,1.4),E('ytr',[[-1.1,0],[1.1,0],[0,.95]],.08,'black',0,4.55,1.4),B(.07,1.9,.12,'white',0,3.35,1.42)),
  o2:()=>grp(B(8.4,.12,1.5,'wood',0,-.02,2.1),N(3,r=>[B(.8,.16,2.6,raw('#7a5a3f'),4.7+r*1.0,-.02,3.3),N(5,i=>S(.27,i%2?'#7f9d5a':'#9db56f',4.7+r*1.0,.25,2.3+i*.5,[1,.9,1]))]),N(13,i=>B(.12,.75,.06,'white',-6+i*.62,0,5.3)),B(7.7,.08,.05,'white',-2.3,.45,5.3)),
  o3:()=>grp(tree(-5.4,-.5,5,0,3),pine(-6.3,-2.6,5),B(.75,1.9,.75,'brick',-2.6,4.2,-1.8),at(grp(C(.42,.3,.35,'#3f4346',0,.55,0,18),[0,2.1,4.2].map(a=>limb([Math.cos(a)*.2,.55,Math.sin(a)*.2],[Math.cos(a)*.35,0,Math.sin(a)*.35],.02,.02,'dark',5))),-4.6,0,3.1))},
 now:{p1:()=>at(PROPS.deer(),3.6,0,3.1,PI),p8:()=>leaf(-1,7.1,2.95,'#e9dfca',x=>[win(x-.3,1.1,1.25,1.9,1.3),B(.5,.06,.25,'wood',x-.3,.8,1.35)]),p9:()=>leaf(1,7.1,2.95,'#e9dfca',x=>[B(1,2.1,.1,'walnut',x-1.1,.05,1.26),win(x+.7,1.1,1.25,1.3,1.3)])},say:{deer:'p1'},
 go:[['p1','inl',900],['p8','openl',2300],['p9','openr',2300]],cam:[[[-5.6,0,-2,6.6,6.6,4.6],-.36,.24,0],[[-3.5,0,-2.4,3.5,3.4,1.1],-.14,.1,2500,1.7]]},
metro:{on:{o1:()=>grp(B(6.4,2.5,3.8,'#dfe3e1',0,5.34,-.9),[-1.9,0,1.9].map(x=>win(x,6.1,1.02,1.4,1)),B(6.4,2.5,3.8,'#dfe3e1',0,7.9,-.9),[-1.9,0,1.9].map(x=>win(x,8.7,1.02,1.4,1)),B(6.5,.5,3.9,'#7f9aa6',0,10.4,-.9),B(3,1.3,2.2,'#7f9aa6',0,10.9,-.9)),
  o2:()=>grp(tower(6.4,12,3,-6.4,-2.8,'#dfe3e1',.62,'102'),tower(6.4,15,3,-10.6,-5.2,'#cdd8d8',.58,'103')),o3:()=>tower(6.4,14,3,6.4,-2.8,'#dfe3e1',.62,'105'),
  o4:()=>at(grp(C(1.9,1.9,.04,raw('#c98a5a'),0,0,0,34),B(.75,1.15,.75,'#7f9aa6',-.7,0,0),gable('mp',1.1,.6,.9,'#c9877c',1.95,0).translateX(-.7),[-1,1].map(s=>B(.06,1.9,.06,'white',-.7+s*.34,0,.34)),limb([-.35,1.1,0],[1.05,.12,0],.2,.2,'#d9a93f',8),[.4,1.3].map(x=>limb([x,0,-1],[x,1.6,-1],.04,.04,'white',6)),limb([.4,1.6,-1],[1.3,1.6,-1],.04,.04,'white',6),B(.36,.04,.2,'#8a4434',.85,.5,-1),[.7,1].map(x=>limb([x,1.6,-1],[x,.5,-1],.01,.01,'dark',4))),-4.9,0,1.7,0,1.1)},
 now:{p1:()=>grp(B(24,.03,1.7,'#77797a',0,0,4.6),N(10,i=>B(1.1,.035,.09,'white',-10.4+i*2.3,.01,4.6))),p2:()=>at(CAR.bus(),0,0,4.6),p8:()=>balc(-1,6.4,'#dfe3e1'),p9:()=>balc(1,6.4,'#dfe3e1')},
 go:[['p2','pass',500],['o2','rise',500],['o3','rise',700],['o4','pop',1100],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-7.4,0,-2,7.4,12.4,2.6],-.24,.12,0],[[-3.1,0,-2.6,3.1,2.9,1.1],-.12,.08,2600,1.7]]},
jeju:{on:{o1:()=>grp(at(M(geo('jejur',()=>{const g=new T.CylinderGeometry(2.7,4.6,1.5,4,1);g.rotateY(PI/4);return g}),'#c79a4f'),0,3.66,-.9),N(7,i=>limb([(-2.9+i*.97)*.62,4.44,1.02],[-4.6*.7+i*1.07,2.98,2.38],.03,.03,'#8f6a3c',5)),B(7,.12,.12,'#8f6a3c',0,2.98,2.28)),o2:()=>grp(stones(-6,3.4,8),stones(3.3,3.4,8)),o3:()=>grp(at(cut('divi',4.4),5,0,.4),at(cut('divi',3.4,1),-5.2,0,-.4)),
  o4:()=>grp(water(19,7,-7.3),E('halla',[[-7,0],[-4.4,.7],[-1.8,1.75],[-.6,2.0],[.7,1.95],[2,1.6],[4.6,.6],[7,0]],1.2,'#8d9c98',5.5,-.05,-11.4))},
 now:{p2:()=>at(grp(E('boat',[[-1.3,.6],[1.5,.7],[1,0],[-1.1,0]],.8,'#a8503e',0,0,0,.05),B(.7,.6,.6,'white',-.3,.6,0),limb([.5,.6,0],[.5,1.9,0],.03,.03,'dark',6)),-1.2,.02,-6),p8:()=>leaf(-1,6.7,2.8,'#85878a',x=>[N(14,i=>S(.24,i%3?'#6d6f70':'#93959a',x-1.35+(i%7)*.45,.3+(i/7|0)*1.95,1.27,[1.1,.8,.4])),win(x,1.05,1.25,1.8,1)]),p9:()=>leaf(1,6.7,2.8,'#85878a',x=>[N(14,i=>S(.24,i%3?'#6d6f70':'#93959a',x-1.35+(i%7)*.45,.3+(i/7|0)*1.95,1.27,[1.1,.8,.4])),B(1,2,.1,'#4f7a74',x-1,.02,1.28),win(x+.65,1.05,1.25,1.1,1)])},
 go:[['p2','float',300],['p8','openl',2300],['p9','openr',2300]],cam:[[[-6.6,0,-4,6.6,5,4],-.34,.26,0],[[-3.3,0,-2.6,3.3,3.1,1.1],-.1,.1,2500,1.7]]},
seoul:{on:{o1:()=>grp(N(10,i=>grp(B(6,1.15,3.8,i%2?'#d5d0c4':'#e2ded3',0,5.36+i*1.2,-.9),N(5,k=>B(.75,.62,.06,'black',-2.3+k*1.15,5.66+i*1.2,1.0)),B(6.1,.07,3.9,'white',0,6.46+i*1.2,-.9))),B(3,1.2,2,'white',0,17.4,-.9),signAt('304',0,15.9,1.12,1.7,.8,'#6d7a5f','#f4efe2')),o2:()=>grp(B(2.3,2,1.8,'white',4.9,0,1.6),B(1.7,1.1,.06,'dark',4.9,.2,2.5),signAt('부동산',4.9,1.45,2.54,2.1,.5,'#2f5d50','#f4efe2'))},
 now:{p3:()=>grp(limb([-2.4,.5,4.6],[-1.9,12.6,1.5],.07,.07,'grey',6),limb([-1.9,.5,4.6],[-1.4,12.6,1.5],.07,.07,'grey',6),B(1.2,.7,2.4,'#4f7a9a',-2.2,.25,4.9),[-1.6,-2.8].map(x=>[4.1,5.6].map(z=>rot(C(.27,.27,.16,'dark',x,.27-.08,z,16),0,0,PI/2)))),p1:()=>at(F.boxes(),-1.9,.95,4.3,0,.8),p2:()=>at(who(2,50),3.9,0,2.9),p8:()=>balc(-1,5.9,'#e2ded3'),p9:()=>balc(1,5.9,'#e2ded3')},say:{boss:'p2'},go:[['o1','rise',500],['p2','in',700],['p3','outl',2200],['p1','outl',2200],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-3.6,0,-1.5,6,18,3.4],-.3,.07,0],[[-2.9,0,-2.5,2.9,2.8,1.1],-.12,.08,2600,1.7]]},
shoph:{on:{o1:()=>grp(B(5.9,.16,3.9,'grey',0,5.2,-.9),B(3,2.1,2.6,'#c9b9a2',-1.3,5.36,-1.4),win(-1.3,6,-.08,1.6,1),B(3.2,.14,2.8,'white',-1.3,7.46,-1.4),[.55,2.7].flatMap(x=>[-2.5,.7].map(z=>B(.09,1.9,.09,'wood',x,5.36,z))),N(6,i=>B(2.5,.08,.12,'wood',1.62,7.26,-2.5+i*.64)),at(F.table(1,.7),1.6,5.36,-.9),at(F.plant(),2.4,5.36,.4,0,1.4),B(5.9,.5,.08,'white',0,5.36,1.05)),
  o2:()=>grp(N(9,i=>B(.95,.1,.42,'grey',3.45,.27+i*.3,1-i*.4)),limb([3.95,1.1,1.1],[3.95,3.9,-2.3],.03,.03,'dark',6),B(1.1,.1,1,'grey',3.45,2.85,-2.6)),o3:()=>grp(signAt('세탁',-3.25,3.6,1.1,.75,1.6,'#46566b','#f4efe2'),signAt('2층/주인집',-3.25,2.3,1.1,.75,.8,'#efe6da','#4b5a5c'))},
 now:{p1:()=>at(who(2,50),1.1,0,-.55),p2:()=>at(grp(B(.5,.9,.04,'#3f4346'),B(.4,.6,.05,'white',0,.2,0)),-2.1,0,2.2,.2),
  p7:()=>grp(N(10,i=>rot(B(.58,.05,1.2,i%2?'#a63a2a':'white',-2.6+i*.578,2.42,1.75),.4,0,0))),p8:()=>grp(leaf(-1,5.9,5.3,'#c9b9a2',x=>[B(2.6,2,.1,'black',x,.15,1.25),B(2.7,.1,.12,'wood',x,2.15,1.26),win(x,3.75,1.25,1.5,1.1)]),signAt('커피',-1.5,2.5,1.36,1.5,.5,'#5f4a38','#f4efe2')),p9:()=>leaf(1,5.9,5.3,'#c9b9a2',x=>[B(1,2.05,.12,'#5f4a38',x-.8,.05,1.25),B(1.3,2,.1,'black',x+.55,.15,1.25),win(x,3.75,1.25,1.5,1.1)])},me:[-.4,2.74,.6],say:{boss:'p1'},
 go:[['o3','pop',900],['p7','lid',500],['p7','fold',2200],['p8','openl',2500],['p9','openr',2500]],cam:[[[-3.8,0,-2,4.2,7.8,2.6],-.34,.14,0],[[-2.9,0,-2.5,2.9,5.3,1.1],-.14,.1,2700,1.7]]},
city:{on:{o1:()=>grp(at(gable('ci',4.8,1.5,7.4,'#6f5a52',0,0),0,5.38,-.9,PI/2),B(6.9,.14,1.5,'conc',0,2.72,1.8),[-3.2,3.2].map(x=>C(.13,.13,2.7,'conc',x,0,2.35,14)),N(14,i=>C(.07,.05,.5,'white',-3.3+i*.508,2.86,2.45,10)),B(6.9,.08,.16,'white',0,3.36,2.45)),
  o2:()=>grp([[-4.75,3.5],[3.55,5.9]].map(([x,w])=>[B(w,1.5,.22,'brick',x,0,5.35),B(w+.1,.12,.36,'tile',x,1.5,5.35)]),[-6.5,6.5].map(x=>[B(.22,1.5,5.4,'brick',x,0,2.7),B(.36,.12,5.5,'tile',x,1.5,2.7)])),
  o3:()=>grp([-2.85,.45].map(x=>B(.34,2.1,.42,'brick',x,0,5.35))),
  o4:()=>grp(limb([4.9,0,2.6],[4.8,2.2,2.6],.17,.1,'#6b5442',8),[[4.8,3,2.6,1.1],[4,2.7,2.7,.8],[5.6,2.7,2.5,.85],[4.9,3.8,2.5,.75]].map(([x,y,z,r])=>S(r,'#7d8f5c',x,y,z,[1.05,.8,.9])),N(12,i=>S(.12,'#d9793a',3.6+(i*.67%2.7),2.3+(i*.41%1.5),3.5-(i%3)*.12)),N(6,i=>B(.6,.05,.45,'conc',-1.2+(i%2)*.12,0,4.7-i*.55)))},
 now:{p7:()=>grp(B(3.7,.2,.7,'tile',-1.2,2.1,5.35),[-1,1].map(s=>[B(1.42,1.95,.08,'#3f6f78',-1.2+s*.73,.03,5.3),N(4,i=>B(.05,1.6,.03,'#6f98a0',-1.2+s*.73+(i-1.5)*.32,.2,5.36)),S(.07,'gold',-1.2+s*.14,1,5.4)])),p8:()=>leaf(-1,6.7,5.3,'brick',x=>[win(x,.9,1.25,2.1,1.3),win(x,3.6,1.25,1.9,1.2)]),p9:()=>leaf(1,6.7,5.3,'brick',x=>[B(1.05,2.15,.1,'walnut',x-1,.05,1.26),win(x+.65,.9,1.25,1.2,1.3),win(x,3.6,1.25,1.9,1.2)])},
 go:[['o2','rise',500],['o4','pop',1100],['p7','fold',2200],['p8','openl',2500],['p9','openr',2500]],cam:[[[-6.6,0,-2,6.6,7,5.5],-.34,.24,0],[[-3.3,0,-2.6,3.3,5.4,1.1],-.14,.1,2700,1.7]]},
river:{on:{o1:()=>grp(N(4,i=>grp(B(6-i*.13,1.12,3.7-i*.05,i%2?'#9fb6bd':'#b3c5c9',0,5.36+i*1.18,-.9),B(6.15-i*.13,.08,3.85-i*.05,'white',0,6.46+i*1.18,-.9),N(4,k=>B(.05,1.1,.05,'white',(k-1.5)*(1.75-i*.04),5.36+i*1.18,.97-i*.025)))),E('rcap',[[-2.7,0],[2.7,0],[2.7,2.2],[-2.7,.8]],3,'#b3c5c9',0,10.08,-.9)),
  o2:(q,a)=>a.snap?grp():at(grp(N(34,i=>grp(B(3.8,1.1,3.2,i%2?'#9fb6bd':'#b3c5c9',0,i*1.18,0),B(3.95,.08,3.35,'white',0,i*1.18+1.1,0))),E('rcp2',[[-1.9,0],[1.9,0],[1.9,.8],[-1.9,2.4]],2.8,'#b3c5c9',0,40.12,0)),11.4,-30,-7),
  v1:(q,a)=>grp(LAND.river(a.snap?2:0)),

  o4:(q,a)=>a.snap?grp():grp([-1,1].map(s=>grp(B(.7,.4,5.4,'#a9835f',s*6.85,-.01,.4),N(7,i=>S(.4,i%2?'#7f9d5a':'#94a86c',s*6.85,.55,-1.9+i*.78,[1,.9,1])))))},
 now:{p2:()=>signAt('38층',-4.6,-2.6,5.72,3.5,1.55,'#f4efe2','#2f4f5f'),p1:()=>at(grp(E('fery',[[-1.4,.45],[1.5,.5],[1.1,0],[-1.2,0]],.7,'white',0,0,0,.04),B(1.7,.4,.55,'black',-.1,.5,0),B(1.9,.06,.65,'white',-.1,.9,0)),-9,-29.9,-78,0,6),p8:()=>grp(B(3.2,5.3,.06,'glass',-1.66,0,1.2),N(3,i=>B(.07,5.3,.1,'white',-3.25+i*1.6,0,1.2)),[0,2.68,5.24].map(y=>B(3.25,.12,.16,'white',-1.66,y,1.2)),B(3.15,1.1,.03,'#9fb6bd',-1.66,2.8,1.16)),p9:()=>grp(B(3.2,5.3,.06,'glass',1.66,0,1.2),N(3,i=>B(.07,5.3,.1,'white',.06+i*1.6,0,1.2)),[0,2.68,5.24].map(y=>B(3.25,.12,.16,'white',1.66,y,1.2)),B(3.15,1.1,.03,'#9fb6bd',1.66,2.8,1.16))},
 go:[['o1','rise',400],['o2','rise',650],['p1','float',2600],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-7.6,-10.5,-4,10.5,12,5.6],-.42,.2,0],[[-5.6,-.6,-3.8,5.6,5.4,5.4],-.4,.32,2600,1.7]]},
pangyo:{on:{o1:()=>grp(B(4.6,.2,5,'white',-1.6,4.74,-1.1),B(5.2,2.5,5.6,'white',4.4,2.55,-.4),B(4.7,1.5,.06,'black',4.4,3.05,2.42),N(16,i=>B(.07,1.9,.12,'walnut',2.2+i*.29,2.85,2.5)),B(5.4,.14,5.8,'grey',4.4,5.05,-.4),B(.2,2.55,3.6,'white',6.85,0,-1.2),C(.09,.09,2.55,'dark',6.7,0,2.1,10)),
  o2:()=>grp(at(CAR.sedan(),5.2,0,.6,-PI/2,.92),B(3,.05,5.2,'conc',5.3,-.03,2.4)),
  o3:()=>grp(B(6.6,.12,3,raw('#dcd3bd'),-.3,-.05,-5),B(.16,3,3,'white',-3.7,0,-5),B(7,3,.16,'white',-.3,0,-6.6),at(cut('tree1',3.9),.2,0,-5),[[-1.6,.35],[-1.05,.22],[1.6,.3]].map(([x,r])=>S(r,'#9a9c98',x,r*.4,-4.4,[1.3,.7,1]))),
  o4:()=>grp(B(6.4,.75,.2,'white',-4.1,0,5.3),B(1.5,1.9,.22,'white',-6.4,0,5.3),N(6,i=>S(.38,i%2?'#7f9d5a':'#94a86c',-6.7+i*1.0,.32,4.8,[1,.85,.8])),N(5,i=>B(1.3,.06,.5,'conc',.9,-.01,4.9-i*.72)))},
 now:{p8:()=>grp(B(3.75,4.75,.12,'white',-1.9,0,1.2),N(9,i=>B(.12,4.5,.1,'walnut',-3.5+i*.22,.1,1.3)),B(1.2,3.9,.1,'black',-.75,.35,1.24)),p9:()=>grp(B(3.75,4.75,.12,'white',1.9,0,1.2),B(1.1,2.5,.12,'walnut',.75,.02,1.27),win(2.35,1.3,1.25,1,.8))},
 go:[['o1','drop',500],['o2','arrive',800],['p8','openl',2400],['p9','sashr',2400]],cam:[[[-7,0,-4,7,5.4,5.3],-.34,.27,0],[[-3.8,0,-3.2,3.8,4.8,1.1],-.1,.12,2600,1.7]]},
gang:{on:{o1:()=>grp([[-6.55,7.2],[6.55,7.2]].map(([x,w])=>[B(w,13.2,3.6,'#d9cfb2',x,0,-1),N(5,i=>[B(w,.5,.7,'#c9bc9a',x,i*2.64+.02,1),N(4,k=>B(.9,1,.06,'black',x+(k-1.5)*1.7,i*2.64+1,.83))])]),N(3,i=>[B(5.9,2.64,3.6,'#d9cfb2',0,5.28+i*2.64,-1),B(5.9,.5,.7,'#c9bc9a',0,5.3+i*2.64,1),N(3,k=>B(1.1,1,.06,'black',(k-1)*1.8,6.3+i*2.64,.83))]),B(20.6,.3,4,'#b5a888',0,13.2,-1),C(1,1,1.5,'#b5a888',-6,13.5,-1,20),B(.4,13.2,.1,'#9c8f72',3.3,0,.86),B(.3,9,.1,'#9c8f72',-3.9,4,.86),signAt('7',9,10.6,.86,1.6,1.9,'#d9cfb2','#6b5442')),
  o2:()=>signAt('경축/조합설립인가',-6.4,8.7,1.45,5.4,2,'#a83a2a','#fff6e4'),o3:()=>grp(tree(-5.6,2.6,7.4,0,3),tree(5.2,2.2,8,0,2),tree(8.4,2.6,7,0,1))},
 now:{p1:()=>grp(parked(0,-5.8,4.6,.72),parked(0,-3.9,4.6,.72),parked(0,2.9,4.6,.72),parked(0,4.7,4.6,.72)),p2:()=>rot(at(CAR.sedan(),.1,0,3.1,0,.8),0,0,0),p8:()=>balc(-1,5.9,'#d9cfb2'),p9:()=>balc(1,5.9,'#d9cfb2')},
 go:[['o2','pop',1000],['p2','shake',1300],['p2','out',2300],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-9.2,0,-2,9.2,14.6,3],-.3,.14,0],[[-2.9,0,-2.5,2.9,2.8,1.1],-.12,.08,2600,1.7]]},
jeonse:{on:{o1:()=>grp(N(4,i=>grp(B(6,1.15,3.8,i%2?'#cfd3cf':'#d9d6cc',0,5.36+i*1.2,-.9),N(4,k=>B(.9,.62,.06,'black',-2.1+k*1.4,5.66+i*1.2,1.0)),B(6.1,.07,3.9,'white',0,6.46+i*1.2,-.9))),B(2.4,.9,1.6,'white',0,10.2,-.9)),o2:()=>grp(B(2.3,2,1.8,'white',4.9,0,.6),B(1.7,1.1,.06,'dark',4.9,.2,1.5),signAt('전세/구함',4.9,1.35,1.54,2.1,.7,'#efe6da','#a83a2a'))},
 now:{p1:()=>at(F.boxes(),1.6,0,1.9)},go:[['o1','rise',600],['p1','drop',900]],cam:[[[-3.4,0,-2,6,11,2],-.3,.12,0],[[-2.9,0,-2.5,2.9,2.8,1.4],-.14,.1,2300,1.9]]},
hanok:{on:{o1:()=>grp([-1,1].map(s=>grp(B(2.2,1.9,4.6,'#efe6d2',s*5.6,0,1.2),[-1.5,0,1.5].map(z=>B(.1,1.9,.12,'wood',s*4.5,0,1.2+z)),[-.75,.75].map(z=>B(.06,1.2,1.1,'#f6f0e0',s*4.48,.4,1.2+z)),rot(E('hw',[[-1.6,.1],[-1.3,0],[1.3,0],[1.6,.1],[.25,1.05],[-.25,1.05]],5.3,'tile',0,0,0),0,0,0).translateX(s*5.6).translateY(1.9).translateZ(1.2)))),
  o2:()=>grp(N(4,i=>grp(S(.3,'#7a4a30',-3.9+i*.05,.3,2.6+i*.62,[1,1.05,1]),C(.2,.2,.07,'#5f3823',-3.9+i*.05,.58,2.6+i*.62,16))),N(5,i=>B(.7,.06,.45,'conc',.2+(i%2)*.14,0,2+i*.66)),pine(3.6,3.4,2.6)),
  o3:()=>grp([[-4.4,4.4],[4.4,4.4]].map(([x,w])=>[B(w,1.15,.3,'white',x,0,5.2),B(w+.1,.2,.55,'tile',x,1.15,5.2)]))},
 now:{p7:()=>grp([-1.7,1.7].map(x=>B(.2,1.9,.3,'wood',x,0,5.2)),E('gate',[[-2.4,.12],[-2,0],[2,0],[2.4,.12],[1.9,.75],[-1.9,.75]],1.4,'tile',0,1.9,5.2)),p1:()=>at(who(2,42),1.1,0,3.4),p2:()=>at(who(3,33,1),2.1,0,3.2),p3:()=>at(who(1,9),1.6,0,3.9),...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>grp(N(3,i=>{const x=s*(.56+i*1.1);return [B(1.06,2.5,.08,'wood',x,.02,1.2),B(.9,2.3,.09,'#f6f0e0',x,.12,1.21),N(3,k=>B(.03,2.3,.1,'wood',x-.25+k*.25,.12,1.22)),N(6,k=>B(.9,.03,.1,'wood',x,.4+k*.33,1.22))]}))]))},say:{man:'p1'},
 go:[['p1','in',400],['p2','in',550],['p3','in',700],['p1','out',2300],['p2','out',2350],['p3','out',2400],['p8','sashl',2500],['p9','sashr',2500],['p7','fold',2100]],cam:[[[-6.4,0,-1.5,6.4,4.5,5.2],-.34,.36,0],[[-3.4,-.1,-2.4,3.4,2.9,1.1],-.1,.1,2600,1.7]]},
pent:{on:{o1:()=>grp(B(3.4,.05,1.8,raw('#6fb0bd'),3.6,.0,3.9),B(3.7,.03,2.1,'white',3.6,-.01,3.9),B(9.4,.35,4.8,'white',0,3.5,-1.2),B(4,.9,2.4,'glass',1.5,3.9,-1.4),C(.05,.02,2.8,'dark',-3.4,3.85,-1.6,6))},
 now:{p1:()=>grp(cloud(-7,-3.2,4,1.5),cloud(6.6,-4.6,5,1.7),cloud(-5.4,-6.4,6,1.3)),p2:()=>grp(N(9,i=>B(1.3,2+i*1.7%3,1.3,i%2?'#cfd3cf':'#d8cfbb',-8.5+i*2.1,-10.6,7+(i%3)*1.6))),...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>grp(B(4.6,3.4,.06,'glass',s*2.33,0,1.2),N(4,i=>B(.07,3.4,.1,'white',s*(.06+i*1.52),0,1.2)),[0,3.32].map(y=>B(4.6,.1,.14,'white',s*2.33,y,1.2)))]))},go:[['home','heave',0],['slab','heave',0],['o1','heave',0],['nook','heave',0],['p8','heave',0],['p9','heave',0],['me','heave',0],['p1','float',900],['p8','sashl',2400],['p9','sashr',2400]],cam:[[[-5.2,-7.4,-2,5.2,5.4,5],-.38,.15,0],[[-4.6,0,-3,4.6,3.6,1.1],-.1,.09,2600,1.5]]},
mansion:{on:{o1:()=>grp([-1,1].map(s=>grp(B(4.6,3.6,4,'white',s*7.75,0,-1.3),[-1.2,0,1.2].map(x=>win(s*7.75+x,1,.7,.7,1.7)),B(5,.25,4.4,'white',s*7.75,3.6,-1.3),gable('mw',5,1.1,4,'tile',3.85,-1.3).translateX(s*7.75))),[-5,-3,3,5].map(x=>grp(C(.28,.23,4.1,'white',x,0,1.5),B(.75,.2,.75,'white',x,4.05,1.5))),B(11.4,.4,1.4,'white',0,4.25,1.3),E('mped',[[-5.7,0],[5.7,0],[0,2]],1.3,'#e9dfca',0,4.65,1.3),S(1,'#c9b27a',0,6.4,-1,[1.5,1.2,1.5])),
  o2:()=>grp(C(1.3,1.3,.35,'conc',0,0,7,34),C(1.15,1.15,.05,raw('#7fb0b8'),0,.33,7,34),C(.14,.1,.7,'conc',0,.35,7),C(.2,.55,.18,'conc',0,.95,7,24))},
 now:{p1:()=>grp(B(22,.26,13,raw(G),0,-.27,12.1),B(2.6,.03,13.5,'#dcd3bd',0,0,11.8),N(5,i=>[-1,1].map(s=>pine(s*2.6,6.4+i*2.5,2.8)))),p2:()=>grp([-1,1].map(s=>grp(B(.8,2.6,.8,'conc',s*1.9,0,17.6),S(.42,'gold',s*1.9,2.95,17.6),B(5,1.5,.3,'white',s*4.8,0,17.6)))),p3:()=>at(cut('waiter'),1.15,0,16.4),p4:()=>at(CAR.driver(),6.6,0,5.6,-PI/2,.85),...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>grp(B(5.4,4.1,.12,'#efe6d2',s*2.72,0,1.2),[1.75,3.75].map(x=>[win(s*x,.75,1.26,1,2),S(.5,'black',s*x,2.95,1.24,[1,.55,.12])]),B(.95,2.9,.12,'walnut',s*.5,.02,1.28))]))},say:{staff:'p3'},go:[['p3','bow',700],['p3','out',2900],['p2','fold',2900],['o1','pop',900],['p8','openl',3700],['p9','openr',3700]],cam:[[[-2.4,0,13,2.4,3.4,17.6],-.12,.16,0],[[-7.4,0,-1,7.4,6.8,11],-.16,.26,1500,2.6],[[-3.9,0,-3,3.9,4,1.1],-.08,.09,3700,1.4]]},

deep:{on:{o1:(q,a)=>{const a0=OPEN(a)?1.75:.05;return grp(OPEN(a)?0:at(M(geo('vault',()=>{const g=new T.CylinderGeometry(1,1,2.787,36,1,true,0,PI);g.rotateZ(PI/2);g.rotateX(-PI/2);return g}),'dome'),0,0,1.6,0,6.1),N(a.snap?11:8,i=>bow3(-8.4+i*2.4,1.6,6.1,6.1,a0,PI-.05,14,.09,'white')),[1.1,1.571,2.05,2.6].filter(t=>t>a0).map(t=>limb([-8.4,Math.sin(t)*6.1,1.6+Math.cos(t)*6.1],[a.snap?15.6:8.4,Math.sin(t)*6.1,1.6+Math.cos(t)*6.1],.05,.05,'white',6)),B(a.snap?24:17,.45,.4,'white',a.snap?3.5:0,-.02,-4.5),OPEN(a)?0:B(17,.22,.4,'white',0,-.02,7.7))},
  o2:()=>grp(B(6.9,.3,4.3,'#e0a04c',0,2.84,-.9),B(5.2,.75,3,'#e0a04c',0,3.14,-.9),[-1.6,0,1.6].map(x=>grp(rot(C(.27,.27,.08,'white',x,3.47,.62,20),PI/2,0,0),S(.2,'black',x,3.51,.62,[1,1,.35]))),C(.09,.09,1.3,'white',1.9,3.89,-1,10),limb([1.9,5.15,-1],[1.9,5.15,-.4],.09,.14,'red',12),[-1,1].map(s=>B(.3,2.8,4.1,'#e0a04c',s*3.5,0,-.9))),
  v1:(q,a)=>grp(LAND.deep(a.snap?2:0))},
 now:{p1:()=>at(grp(S(1,'#e8c14e',0,0,0,[1.9,.8,.8]),B(.7,.6,.5,'#e8c14e',.1,.65,0),limb([.1,1.2,0],[.1,1.7,0],.05,.05,'dark',6),B(.4,.09,.09,'dark',-.1,1.66,0),[-.9,-.1,.7].map(x=>S(.2,'black',x,.1,.72,[1,1,.5])),B(.1,.9,.9,'red',1.95,-.45,0)),2.4,5.2,-6.2,0,1),
  ...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>leaf(s,6.7,2.8,'#e0a04c',x=>[-.75,.75].map(d=>grp(rot(C(.56,.56,.1,'white',x+d,1.45,1.24,28),PI/2,0,0),S(.43,'black',x+d,1.5,1.27,[1,1,.14]))))]))},
 go:[['p1','passl',500],['p8','openl',2300],['p9','openr',2300]],cam:[[[-8.2,0,-6,8.2,9.6,7.4],-.34,.16,0],[[-3.3,0,-2.6,3.3,3.1,1.1],-.1,.09,2600,1.7]]},

mind:{on:{o1:()=>grp([-1,1].map(s=>grp(B(3.3,3,3.8,'#f4ead8',s*5.7,0,-1.4),[-.8,.8].map(x=>win(s*5.7+x,.9,.55,.75,1.5)),B(3.6,.22,4.1,'white',s*5.7,3,-1.4),C(1.05,1.05,1.5,'#f4ead8',s*5.7,3.22,-1.4,24),C(1.35,.03,2.1,'#d98aa8',s*5.7,4.72,-1.4,24),S(.14,'gold',s*5.7,6.9,-1.4))),B(8.4,.3,5,'white',0,3.56,-1),[-3.6,-1.3,1.3,3.6].map(x=>C(.22,.18,3.55,'white',x,0,1.75,16)),B(8,.3,1,'white',0,3.55,1.75),E('mdp',[[-4,0],[4,0],[0,1.5]],.9,'#f4ead8',0,3.86,1.7),C(1.7,1.7,1.1,'#f4ead8',0,3.86,-1.4,30),S(1.75,'#d98aa8',0,4.9,-1.4,[1,.95,1]),C(.06,.02,1.3,'gold',0,6.4,-1.4,8)),
  o2:(q,a)=>grp(LAND.mind(),a.snap?0:[-1,1].map(s=>[B(1.3,.05,4,'white',s*7.3,-.005,2.5),B(1.05,.05,3.7,raw('#6fc4d0'),s*7.3,.015,2.5)])),
  o9:(q,a)=>{const pod=grp(B(2.5,.34,.95,'dark',0,0,0),B(2.35,.16,.85,'#8fb9c4',0,.34,0),limb([.75,.5,0],[1.25,1.0,0],.13,.13,'#8fb9c4',10),at(rot(self(a.me|0,a.y??30),0,0,-1.38),-1.0,.62,.2),

     B(.34,.42,.34,'white',.78,.78,.02),B(.1,.2,.4,'#6fd0da',.62,.86,.05),[0,1,2].map(i=>limb([.95,1.12,-.05],[1.3+i*.12,1.75+i*.12,-.35],.028,.028,['#c8392b','#e8c14e','#46566b'][i],6)),B(.5,1.9,.4,'grey',1.6,0,-.45),B(.34,.24,.03,'#6fd08a',1.6,1.4,-.23),B(.34,.1,.03,'#e8c14e',1.6,1.15,-.23));
   if(a.snap)return at(pod,-1.75,0,7.75,.0,.98);
   return at(grp(B(6.6,.2,3.4,'conc',0,-.2,0),B(6.6,2.9,.14,'#b9b6ae',0,0,-1.65),[-1,1].map(s=>B(.14,2.9,3.4,'#a8a59e',s*3.3,0,0)),win(-2,1.3,-1.55,.7,.6),at(pod,.25,.0,.3,0,1.25),C(.17,.17,.24,'#c8392b',-2.45,0,.7,14),C(.13,.13,.2,'#e8c14e',-2.05,0,.95,14),C(.02,.02,.4,'dark',-1.2,2.5,-.3,5),S(.13,'lamp',-1.2,2.42,-.3),glow(-1,2,.7,.9,5),

     [0,1,2].map(i=>limb([1.95+i*.2,2.3,-.3],[1.7+i*.35,5.4,-1.2],.05,.05,['#c8392b','#e8c14e','#7fd0da'][i],7))),0,-5.9,6.6)}},
 now:Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>leaf(s,7.8,3.5,'#f4ead8',x=>[win(x+s*.75,.8,1.25,1.15,1.8),B(.9,2.7,.12,'walnut',s*.47,.02,1.27)])])),
 go:[['o9','tremble',500],['o1','rise',700],['p8','openl',2700],['p9','openr',2700]],cam:[[[-7.6,-5.9,-3,7.6,7,8.3],-.3,.12,0],[[-6.4,-5.7,-2.6,6.4,4.4,7],-.16,.08,2900,1.4]]},

mars:{on:{o1:(q,a)=>grp(OPEN(a)?0:(m=>{m.scale.set(1,.78,1);m.position.set(0,0,1.2);return m})(M(geo('hemi',()=>new T.SphereGeometry(8.6,40,14,0,PI*2,0,PI/2)),'dome')),N(10,i=>{const t=(OPEN(a)?PI:0)+i*PI*(OPEN(a)?1:2)/(OPEN(a)?9:10)+(OPEN(a)?0:.31),p=u=>[Math.cos(t)*Math.cos(u)*8.6,Math.sin(u)*6.7,1.2+Math.sin(t)*Math.cos(u)*8.6];return N(8,k=>limb(p(PI/2*k/8),p(PI/2*(k+1)/8),.07,.07,'white',6))}),[.42,.88].map(u=>N(OPEN(a)?18:36,k=>{const p=e=>[Math.cos(e)*Math.cos(u)*8.6,Math.sin(u)*6.7,1.2+Math.sin(e)*Math.cos(u)*8.6],s=(OPEN(a)?PI:0);return limb(p(s+k*PI/18),p(s+(k+1)*PI/18),.045,.045,'white',5)})),N(OPEN(a)?24:48,k=>{const t=(OPEN(a)?PI:0)+(k+.5)*PI/24;return at(B(1.16,.4,.3,'white'),Math.cos(t)*8.6,.18,1.2+Math.sin(t)*8.6,-t+PI/2)})),
  o2:()=>grp(B(7,.26,4.4,'white',0,2.84,-.9),(m=>{m.scale.set(3.3,1.15,2);return m})(M(geo('hemi1',()=>new T.SphereGeometry(1,30,10,0,PI*2,0,PI/2)),'white',0,3.1,-.9)),[-1,1].map(s=>B(.3,2.8,4.2,'white',s*3.5,0,-.9)),C(.05,.04,1.5,'grey',2.2,3.6,-1.2,8),at(rot(C(.1,.55,.25,'white',0,0,0,22),.7,0,-.5),2.2,5.1,-1.2),signAt('화성/1번지',-4.75,1.15,1.6,1.5,1.05,'#f4efe2','#a83a2a'),B(.1,1.2,.1,'grey',-4.75,0,1.5)),
  v1:(q,a)=>grp(LAND.mars(a.huddle?3:0))},
 now:{p1:()=>at(grp(B(1.9,.3,1.1,'white',0,.5,0),[-.75,0,.75].flatMap(x=>[-.6,.6].map(z=>rot(C(.27,.27,.2,'dark',x,.17,z,16),PI/2,0,0))),B(1.2,.05,.9,'#3f5f86',-.25,.85,0),limb([.75,.8,0],[.75,1.45,0],.04,.04,'grey',6),B(.34,.2,.2,'dark',.75,1.42,0)),4.6,0,7.2,0,1),
  ...Object.fromEntries([-1,1].map((s,j)=>['p'+(8+j),()=>leaf(s,6.7,2.8,'white',x=>[B(1.05,2.3,.1,'#d9793a',s*.54,.02,1.27),rot(C(.24,.24,.08,'black',s*.54,1.5,1.33,20),PI/2,0,0),rot(C(.62,.62,.1,'grey',x+s*.5,1.45,1.24,28),PI/2,0,0),S(.5,'black',x+s*.5,1.5,1.27,[1,1,.14])])]))},
 go:[['p1','arrive',400],['o1','pop',300],['p8','sashl',2500],['p9','sashr',2500]],cam:[[[-8.6,0,-6,8.6,8.4,9],-.34,.17,0],[[-3.3,0,-2.6,3.3,3,1.1],-.1,.09,2600,1.7]]}
};
const row=(n,f)=>N(n,f);

const X=q=>Math.max(.6,q-1.2);
const car={
bus:{now:{p1:q=>grp(C(.05,.05,2.4,'dark',X(q)-3.1,0,5.2,8),B(.55,.55,.06,'#d9a93f',X(q)-3.1,2.2,5.2),B(1.5,.07,.4,'wood',X(q)-4.2,.45,4.6),[-.6,.6].map(d=>B(.08,.45,.3,'dark',X(q)-4.2+d,0,4.6))),p2:q=>grp(row(3,i=>at(who(i+1,[52,33,72][i],i%2),X(q)-3.75-i*.75,0,5.15)))},go:[['car','arrive',250],['p2','hop',1700]],w:[-4.6,2.9,2.6]},
bike:{go:[['car','arrive',150],['me','jump',1500]],w:[-2.1,1.3,1.9]},
used:{now:{p1:q=>grp(N(5,i=>S(.14+i*.06,'#b9b6ae',X(q)-1.95-i*.5,.35+i*i*.1,4.3)))},go:[['car','arrive',150],['car','tremble',1900],['p1','puff',1500]],w:[-3.4,2.7,2]},
sedan:{now:Object.fromEntries([-2,-1,1,2].map((k,i)=>['p'+(i+1),q=>at(CAR.sedan(),X(q)+k*2.2,0,3.2,-PI/2)])),white:1,go:[['car','pop',200],['p2','pop',600],['p3','pop',850],['p1','pop',1100],['p4','pop',1350]],w:[-5.3,5.3,2.2]},
sport:{now:{p1:q=>at(grp(B(1.7,2.5,2,'white',.95,.45,0),B(1.7,.12,2,'dark',.95,.35,0),wheel1(.9)),X(q)+2.5,0,4.3)},white:1,go:[['car','zoom',150],['p1','shake',650]],w:[-3,3.4,2.5]},
driver:{now:{p1:q=>B(1.2,.03,2.4,raw('#a83a2a'),X(q)-1.6,0,6.1)},go:[['car','arrive',150],['me','hop',1700]],w:[-3.4,3,1.9]},
yacht:{now:{p1:q=>at(grp(N(5,i=>S(.33,'white',-2+i,.1,1.9,[1.6,.5,.7]))),X(q),0,4.3)},fx:['splash',500],go:[['car','rise',200],['car','swing',1500],['p1','float',300]],w:[-3.1,3.1,6.2]},
jet:{now:{p1:q=>grp(B(1.1,.03,3,raw('#a83a2a'),X(q)-1.7,0,6.3),N(4,i=>B(.7,.18*(i+1),.24,'grey',X(q)-1.7,0,5.5-i*.22)))},go:[['car','land',150],['me','tremble',900]],w:[-3.6,2.8,2.7]}
};
function wheel1(x){return grp([-.8,.8].map(z=>rot(C(.36,.36,.2,'black',x,.18,z,18),PI/2,0,0)))}
return {home,car,X,
mate:{solo:{now:{p1:()=>at(PROPS.chicken(),.55,0,1.3,0,1.5)},go:[['p1','drop',500]]}},
wed:{paper:{now:{p1:()=>at(PROPS.paper(),1.9,0,1.2),p2:()=>at(PROPS.meal(),.1,0,1.8,0,1.2)},go:[['p1','drop',300],['p2','pop',900]]}},
kids:{0:{now:{p1:()=>at(F.bed('#c98a3a',1.6),.6,0,2.9,-1.2,1.1)},go:[['p1','drop',400]]}},
pet:{none:{now:{p1:()=>at(grp(F.lamp(),glow(0,1.4,.4,1.2,4)),.6,0,1.6,0,1.25)},go:[['p1','pop',500]]}}}})();

;

const Sound=(()=>{const SONG='',VOL=.55;let a=null,on=true,tm=0;try{on=localStorage.getItem('mylife-sound')!=='0'}catch{}
const fade=(v,end)=>{clearInterval(tm);tm=setInterval(()=>{const d=v-a.volume;if(Math.abs(d)<.03){a.volume=v;clearInterval(tm);end?.()}else a.volume=Math.max(0,Math.min(1,a.volume+Math.sign(d)*.03))},40)};
const start=()=>{if(!SONG||!on)return;if(!a){a=new Audio(SONG);a.loop=true;a.volume=0}a.play().then(()=>fade(VOL)).catch(()=>{})};
document.addEventListener('visibilitychange',()=>{if(a)document.hidden?a.pause():on&&start()});

document.addEventListener('click',start,{once:true,capture:true});
return {has:!!SONG,get on(){return on},play(){},flip(){on=!on;try{localStorage.setItem('mylife-sound',on?'1':'0')}catch{}if(on)start();else if(a)fade(0,()=>a.pause())}}})();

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
function bubble(line,life=0,next=''){const m=line.match(/^([a-z]+\d*)([!~.*(]) ([^]+)$/);if(!m)return;return say(m[1],m[2],m[3],life,next)}
function say(who,mood,text,life=0,next=''){const box=$('bubs');if(!box||!text)return;for(const b of L.filter(b=>b.who===who))gone(b);while(L.length>2)gone(L[0]);
  const k=KIND[mood]||'flat',el=document.createElement('div');el.className='bub '+k;el.innerHTML='<div><svg aria-hidden="true"><g class="dk" transform="translate(60 63)"><path/><path/></g><g transform="translate(60 60)"><path class="tl"/><path class="sh"/></g></svg><span></span></div>';el.querySelector('span').textContent=text;box.append(el);
  const b={who,k,el,next:next.split(/[^a-z\d]/)[0],at:-1,s:seed=(seed*7+5)%31,tl:el.querySelector('.tl')};fit(b);L.push(b);place();

  if(window.ResizeObserver){b.ro=new ResizeObserver(()=>{if(el.offsetWidth&&(Math.abs(el.offsetWidth-b.w)>.5||Math.abs(el.offsetHeight-b.h)>.5)){fit(b);place()}});b.ro.observe(el)}
  requestAnimationFrame(()=>el.classList.add('on'));snd('pop_'+k);if(life)later(()=>gone(b),life);return b}

function fit(b){const el=b.el,w=b.w=el.offsetWidth,h=b.h=el.offsetHeight,p=el.querySelector('.sh'),d=SHAPE[b.k](w,h,b.s);p.setAttribute('d',d);el.querySelectorAll('.dk path')[1].setAttribute('d',d);let x=0,y=0;try{const r=p.getBBox();x=Math.max(0,-r.x,r.x+r.width-w);y=Math.max(0,-r.y,r.y+r.height-h)}catch{}const j=b.k==='yell'?.05:0;b.px=x+h*j;b.py=y+w*j*.6}
function gone(b){b.ro?.disconnect();L=L.filter(x=>x!==b);b.el.classList.add('off');setTimeout(()=>b.el.remove(),240)}
const hush=()=>{for(const b of [...L])gone(b)};


const TRY=[[0,0],[-.34,0],[.34,0],[-.34,-.55],[.34,-.55],[0,-1.1],[-.5,-1.1],[.5,-1.1],[0,-1.7],[-.6,-1.8],[.6,-1.8],[0,-2.4],[-.8,.7],[.8,.7]],GRID=Array.from({length:13},(_,i)=>i/12).flatMap(y=>[0,.25,.5,.75,1].map(x=>[x,y])),SIZE=[1,.88,.78];

const ray=(x,y,ux,uy,D,f)=>{let t=0;for(const [p,d,a,b] of [[x,ux,f[0],f[2]],[y,uy,f[1],f[3]]]){if(Math.abs(d)<1e-6)continue;const q=Math.min((a-p)/d,(b-p)/d);t=Math.max(t,q)}return Math.max(0,Math.min(D,t))};
const tailOf=(x,y,w,h,k,mx,my,f)=>{const cx=x+w/2,cy=y+h/2;

  if(k==='yell'||k==='think'){const D=Math.hypot(mx-cx,my-cy)||1,ux=(mx-cx)/D,uy=(my-cy)/D,R=.97/Math.hypot(ux/(w/2),uy/(h/2)),T=f?ray(cx,cy,ux,uy,D,f):D;return {ex:cx+ux*R,ey:cy+uy*R,ux,uy,nx:ux,ny:uy,gap:T-R}}

  const r=k==='warm'?Math.min(26,h/2):9,out=[Math.max(x-mx,mx-x-w,0),Math.max(y-my,my-y-h,0)],side=out[0]>out[1]*2.2,mid=(v,a,b)=>a>b?(a+b)/2:Math.max(a,Math.min(b,v)),pull=v=>Math.max(-14,Math.min(14,v*.25));
  const nx=side?(mx<cx?-1:1):0,ny=side?0:(my<cy?-1:1),ex=side?(nx<0?x:x+w):mid(mx+pull(cx-mx),x+r+ROOT,x+w-r-ROOT),ey=side?mid(my,y+Math.min(r,h*.3)+ROOT,y+h-Math.min(r,h*.3)-ROOT):(ny<0?y:y+h),D=Math.hypot(mx-ex,my-ey)||1,T=f?ray(ex,ey,(mx-ex)/D,(my-ey)/D,D,f):D;
  let a=Math.atan2(nx*(my-ey)-ny*(mx-ex),nx*(mx-ex)+ny*(my-ey));a=Math.max(-LEAN,Math.min(LEAN,a));const c=Math.cos(a),q=Math.sin(a);return {ex,ey,ux:nx*c-ny*q,uy:nx*q+ny*c,nx,ny,gap:T}},ROOT=8,LEAN=.8;
/* 꼬리는 짧게. 입까지 멀어도 그쪽을 가리키기만 한다 */const TAIL=20;
const cross=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
const folk=(W,H)=>(SC()?.people()||[]).map(p=>({n:p.n,f:[p.f[0]*W-3,p.f[1]*H-3,p.f[2]*W+3,p.f[3]*H+3],b:[p.b[0]*W,p.b[1]*H,p.b[2]*W,p.b[3]*H],u:p.up9?[p.up9[0]*W,p.up9[1]*H,p.up9[2]*W,p.up9[3]*H]:0}));


let KEY='',ms9=0;const W9=7;
function place(){if(!L.length){KEY='';return}const box=$('bubs'),W=box.clientWidth,H=box.clientHeight,key=[W,H,topY,lowY,has3()?Scene3D.goal9():'',...L.map(b=>b.el.textContent+b.w+','+b.h)].join();if(key!==KEY){if(has3())Scene3D.rest9(()=>settle(box,W,H));else settle(box,W,H);KEY=[W,H,topY,lowY,has3()?Scene3D.goal9():'',...L.map(b=>b.el.textContent+b.w+','+b.h)].join()}
  const now=performance.now(),k=has3()&&!calm()?Math.max(.001,Math.min(50,now-ms9)/1000):0/* 지난 시간(초). 0이면 바로 옮긴다 */;ms9=now;const P=folk(W,H);for(const b of L)if(b.to)draw(b,W,H,P,k)}
function draw(b,W,H,P,k){const g=b.to;if(b.x===undefined)Object.assign(b,{x:g.x,y:g.y,z:g.z});else for(const q of ['x','y','z']){/* 용수철처럼: 천천히 떠나 천천히 선다 */const d=b[q]-g[q],v=b.v9??={x:0,y:0,z:0},e=Math.exp(-W9*k),t9=(v[q]+W9*d)*k;if(!k||Math.abs(d)<(q==='z'?.002:.2)&&Math.abs(v[q])<(q==='z'?.01:2)){b[q]=g[q];v[q]=0}else{b[q]=g[q]+(d+t9)*e;v[q]=(v[q]-W9*t9)*e}}
  const {x,y,z}=b,w=b.w*z,h=b.h*z,p=b.off9?null:SC()?.head(b.who);let mx,my,f=null;if(p&&isFinite(p[0]+p[1])){mx=Math.max(10,Math.min(W-10,p[0]*W));my=(p[2]??p[1]+.03)*H;const m=P.map(o=>[Math.hypot((o.f[0]+o.f[2])/2-mx,(o.f[1]+o.f[3])/2-my),o.f]).sort((q,z)=>q[0]-z[0])[0];f=m&&m[0]<40?m[1]:null}else{mx=b.side>.5?W-4:4;my=y+h*.62}
  b.el.style.transform=`translate(${n2(x)}px,${n2(y)}px) scale(${z})`;

  const t=tailOf(x,y,w,h,b.k,mx,my,f),{ux,uy,nx,ny}=t,len=Math.min(TAIL,Math.max(b.k==='think'?10:8,t.gap/z)),X=(t.ex-x)/z,Y=(t.ey-y)/z,tx=X+ux*len,ty=Y+uy*len;b.tip=b.off9?null:[x+tx*z,y+ty*z];b.mouth=b.off9?null:[mx,my];b.face=f;
  const g9=b.k==='yell'?11:ROOT,ix=X-nx*(b.k==='yell'?b.h*.3:4),iy=Y-ny*(b.k==='yell'?b.h*.3:4),at=(v,d)=>n2(X-ny*v+nx*d)+' '+n2(Y+nx*v+ny*d),d=b.k==='think'?[[.3,5.5],[.8,3.4]].map(([q,r])=>{const x=X+ux*len*q,y=Y+uy*len*q;return `M${n2(x-r)} ${n2(y)}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0`}).join('')

    :`M${n2(ix-ny*g9)} ${n2(iy+nx*g9)}L${at(g9,0)}Q${at(g9*.42,len*.3)} ${n2(tx)} ${n2(ty)}Q${at(-g9*.42,len*.3)} ${at(-g9,0)}L${n2(ix+ny*g9)} ${n2(iy-nx*g9)}Z`;
  if(b.d9!==d){b.d9=d;b.tl.setAttribute('d',d);b.el.querySelector('.dk path').setAttribute('d',d)}

  if(!b.ox9){b.ox9=1;b.el.style.setProperty('--ox',n2(Math.max(-10,Math.min(110,tx/b.w*100)))+'%');b.el.style.setProperty('--oy',n2(Math.max(-15,Math.min(125,ty/b.h*100)))+'%')}}
function settle(box,W,H){const F=has3()&&Scene3D.rect?.(),P=folk(W,H),Z=SC()?SC().plates().map(r=>[r[0]*W-4,r[1]*H-4,r[2]*W+4,r[3]*H+4,r[4]]):[];let done=[];

  for(const b of [...L].reverse()){let p=b.who==='off'?null:SC()?.head(b.who)||null;const off=!p||!isFinite(p[0]+p[1])||p[0]<-.1||p[0]>1.1;const pre=L[L.indexOf(b)-1];if(off)p=[b.side??(b.side=pre?(SC()?.head(pre.who)?.[0]??.6)<.5?.96:.04:.96),b.oy??(b.oy=pre?Math.min(lowY-40,(pre.to?.y||0)+pre.h*(pre.to?.z||1)+b.h+22)/H:.36)];const ax=off?p[0]*W:Math.max(10,Math.min(W-10,p[0]*W)),ay=p[1]*H,edge=off?24:8,nx=b.next?SC()?.head(b.next):null,up=!off&&nx&&nx[0]<p[0]&&nx[1]<p[1]+.12?Math.min(30,Math.max(0,ay-nx[1]*H)+b.h*.6):0,my=off?ay:(p[2]??p[1]+.03)*H,mine=off?null:P.map(o=>[Math.hypot((o.f[0]+o.f[2])/2-ax,(o.f[1]+o.f[3])/2-my),o.f]).sort((q,z)=>q[0]-z[0])[0],face9=mine&&mine[0]<40?mine[1]:null;let best;
    SIZE.forEach((z,q)=>{const w=b.w*z,h=b.h*z,px=b.px*z,py=b.py*z,x0=edge+px,x1=Math.max(x0,W-w-px-edge),y0=topY+py,y1=Math.max(y0,lowY-h-py);
    const at=(x,y,i)=>{x=Math.max(x0,Math.min(x1,x));y=Math.max(y0,Math.min(y1,y));i+=q*1000;const me=[x-px*.5,y-py*.5,x+w+px*.5,y+h+py*.5];let c=Math.hypot(x+w/2-ax,y+h+18-ay+up)*.6-(i===b.at?150:0)+[0,70,170][q],hit=0,face=0;
      for(const d of done){const ox=Math.min(x+w+px,d.x+d.w+d.px)-Math.max(x-px,d.x-d.px),oy=Math.min(y+h+py,d.y+d.h+d.py)-Math.max(y-py,d.y-d.py);if(ox>4&&oy>4){hit+=Math.min(ox,oy);c+=2500+ox*oy*.1}}

      for(const d of L)if(d!==b&&d.at>-1&&!done.includes(d)&&b.at<0){const m=cross(me,[d.to.x,d.to.y,d.to.x+d.w*d.to.z,d.to.y+d.h*d.to.z]);if(m>0)c+=700+m*.05}
      for(const o of P){const f=cross(me,o.f),m=cross(me,o.b);if(f>0){face+=f;c+=20000+f*10}if(m>0)c+=60+m*.07;if(o.u&&cross(me,o.u)>0)c+=170}
      for(const z of Z){const m=cross(me,z);/* 사건의 팻말은 꼭 피하고, 가게 간판은 되도록 */if(m>40)c+=z[4]?900+m*.35:120+m*.04}

      if(!off){if(y>ay)c+=260;const t=tailOf(x,y,w,h,b.k,ax,my,face9);c+=Math.max(0,t.gap-34-up)*5;for(let q=1;q<6;q++){const X=t.ex+(ax-t.ex)*q/6*Math.min(1,t.gap/(Math.hypot(ax-t.ex,my-t.ey)||1)),Y=t.ey+(my-t.ey)*q/6*Math.min(1,t.gap/(Math.hypot(ax-t.ex,my-t.ey)||1));for(const o of P)if(o.f!==face9&&X>o.f[0]&&X<o.f[2]&&Y>o.f[1]&&Y<o.f[3])c+=3000;for(const d of done)if(X>d.x&&X<d.x+d.w&&Y>d.y&&Y<d.y+d.h)c+=1200}}

      if(F)c+=cross([x,y,x+w,y+h],[F[0]*W,F[1]*H,F[2]*W,F[3]*H])*.022;
      if(!best||c<best.c)best={c,x,y,i,hit,face,z}};
    TRY.forEach(([dx,dy],i)=>at(ax-w/2+dx*w,ay-h-20+dy*h,i));GRID.forEach(([gx,gy],i)=>at(x0+(x1-x0)*gx,y0+(y1-y0)*gy,100+i))});
    if((best.hit>5||best.face>0)&&b!==L[L.length-1]){gone(b);continue}
    const z=best.z;b.at=best.i;b.off9=off;b.to={x:best.x,y:best.y,z};done.push({x:best.x,y:best.y,w:b.w*z,h:b.h*z,px:b.px*z,py:b.py*z})}}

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
function shot(o,k,cut){if(!has3())return;const m=flat(o)?0:1,P=o.props.map(p=>'$'+p[0]),yaw=[.5,.36,.62][side%3],on=k==='wide'?[o.set==='home'?'home':'set',...o.cast,...P]:k==='mid'||k==='near'?[...o.cast,...P]:k;
  Scene3D.look({m,yaw,pi:.36,on,gap:k==='wide'?.05:k==='mid'?o.cast.length>4?.12:.45:.24,min:k==='wide'?0:k==='mid'?4.4:3.5,w:cut?5.4:3},cut)}

let TK=null;
const readOf=b=>PACE.read(b.replace(/^[a-z]+\d*[!~.*(] /,'').length);

function talk(L,{lead=0,each,last,done}={}){const me=TK={i:0,at:0};const go=()=>{if(TK!==me)return;if(me.i>=L.length){TK=null;return done?.()}const i=me.i++,b=L[i];me.at=performance.now();each?.(b,i);bubble(b);if(me.i>=L.length)last?.();me.t=later(go,readOf(b))};me.go=go;me.t=later(go,lead)}

function tap(){if(!TK)return false;if(TK.at&&performance.now()-TK.at>PACE.tap){clearTimeout(TK.t);TK.go()}return true}
function play(o,{last,done}={}){timers.forEach(clearTimeout);timers=[];hush();NOW=o;const sn=o.set+(menuOn()?Math.random():'');if(sn!==SETN)side++;SETN=sn;if(!has3())return talk(o.bubs,{lead:200,last,done});
  const T=calm()?0:Scene3D.until();shot(o,'wide',true);if(!calm())for(const [n,k,p] of o.acts)Scene3D.play(n,k,Math.max(0,T-260)+(p?0:220));
  const boom=o.acts.some(a=>/^(drop|fall|faint)$/.test(a[1]));if(boom&&!calm())later(()=>snd('thud'),T+260);if(o.quake&&!calm())later(()=>{Scene3D.shakeCam();snd('thud')},T+200);if(o.acts.some(a=>/^(fly|blow|pass|passl)$/.test(a[1])))later(()=>snd('whoosh'),T);
  o.fx.forEach((k,i)=>later(()=>fx(k),T+120+i*260));

  talk(o.bubs,{lead:T+320,each:(b,i)=>shot(o,i?near(o,who1(b),i):'mid',false),last,done})}
const menuOn=()=>document.body.classList.contains('intro');
const end=()=>{clear();Q=[];NOW=null;SETN=''};
return {art:{KIND,SHAPE},set:o=>{clear();NOW=o},say,bubble,hush,place,fx,parse,play,talk,tap,talking:()=>!!TK,shot,end,clear,later,gone,lanes:(a,b)=>{topY=a;lowY=b},get now(){return NOW},busy:()=>L.length,

cover:()=>{const box=$('bubs'),W=box.clientWidth,H=box.clientHeight,P=folk(W,H);return L.map(b=>{const z=b.z||1,r=[b.x,b.y,b.x+b.w*z,b.y+b.h*z];return {who:b.who,t:b.el.textContent,z,/* 꼬리 끝에서 입까지, 얼굴 테두리까지의 거리(점) */tip:b.tip&&Math.round(Math.hypot(b.tip[0]-b.mouth[0],b.tip[1]-b.mouth[1])),face:Math.round(P.reduce((s,p)=>s+cross(r,[p.f[0]+3,p.f[1]+3,p.f[2]-3,p.f[3]-3]),0)),body:Math.max(0,...P.map(p=>cross(r,p.b)/Math.max(1,(p.b[2]-p.b[0])*(p.b[3]-p.b[1])))),edge:Math.round(Math.max(0,b.px*z-r[0],r[2]+b.px*z-W))}})}}})();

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
const HOMEN={gosi:'고시원',base:'반지하',rent:'원룸',parents:'부모님 집',jeonse:'전셋집',local:'내 집 아파트',metro:'신도시 아파트',seoul:'서울 아파트',river:'한강 아파트',gang:'강남 아파트',mind:'가상 세계'},homeN=o=>HOMEN[o.v]||o.t.replace(/ (월세|전세)$/,'');

const R_NOW={gosi:['me. 내년에는 꼭 나간다.','off. 작년에도 그러셨잖아요.'],base:['me. 비가 많이 오네.','off. 창문 닫으세요. 물 들어와요.'],rent:['me. 내일이 월세 날이네.','off. 다음 달부터 5만 원 올릴게요.'],parents:['off. 방 좀 치워라.','me. 알았어. 나갈 때 치울게.'],jeonse:['me. 이 집 살기 좋은데.','off. 저희가 들어와서 살려고요.'],local:['me. 이번 달 관리비가 또 올랐네.','off. 그래도 집은 있잖아.']};

const R_STAY={gosi:['off. 라면 물 올렸는데 드실래요?','me~ 김치는 제가 가져갈게요.'],base:['me. 오늘은 해가 좀 들어오네.','off. 그거 가로등이에요.'],rent:['off. 계약 연장하실 거죠?','me. 월세 5만 원만 깎아 주세요.'],parents:['off. 이번 달에는 나간다며.','me~ 엄마 밥이 맛있어서.']};

const R_FAR={deep:[['바다 밑으로 이사했습니다.','me~ 창밖 좀 봐. 물고기야.','mate. 쟤들도 우리를 보는데.','off. 저쪽에서도 구경하고 있어요.'],['바다 밑에서','me. 오늘 밖에 날씨 어때?','off. 어제랑 똑같아. 젖었어.']],
 mind:[['가상 세계로 이사했습니다.','me~ 여기서는 배도 안 나왔어.','mate. 누워 있는 몸은 그대로야.','off. 누워 있는 몸은 그대로입니다.'],['가상 세계에서','me. 나 몇 시간째 누워 있지?','off. 몇 년째인지 물어보셔야죠.']],
 mars:[['화성으로 이사했습니다.','me~ 우리가 이 동네 첫 주민이야.','mate. 두 번째는 언제 온대?','off. 두 번째 분은 내년에 오십니다.'],['화성에서','me. 여보세요? 잘 들리세요?','off. 20분 전에 뭐라고 하셨어요?']]};

const R_JOB={none:[()=>S.pay?'회사를 그만두었습니다.':'일을 하지 않기로 했습니다.','home','me mom','me:hop','me~ 이제 알람 안 맞춰도 돼.','mom. 그럼 시장이나 같이 가자.'],alba:['편의점에서 일을 시작했습니다.','mart','me man','','man. 여기서 로또 1등 나왔어요?','me. 나왔으면 제가 샀죠.'],small:[y=>y>=40&&S.pay?'중소기업으로 옮겼습니다.':'중소기업에 들어갔습니다.','office','me boss','boss:hop','boss~ 오늘 회식 있는 거 알지?','me( 어제도 했는데.'],work:['하던 일을 계속했습니다.','office','me boss','boss:hop','boss~ 오늘 회식 있는 거 알지?','me( 어제도 했는데.'],gov:[y=>y>=58?'임기제 공무원이 되었습니다.':'공무원이 되었습니다.','office','me man','','man. 담당자 바꿔 주세요.','me. 제가 담당자입니다.'],rider:['배달 일을 시작했습니다.','street','me man','scooter@-1.5,.6:pop','man. 치킨이 왜 식었어요?','me. 주소를 옆 동네로 쓰셨던데요.'],shop:['가게를 열었습니다.','shop','me mom','me:hop','me~ 어서 오세요.','mom~ 엄마 또 왔다.'],big:[y=>y>=40&&S.pay?'대기업으로 옮겼습니다.':'대기업에 들어갔습니다.','office','me co','me:hop','co. 사원증은 목에 거시면 돼요.','me~ 집에 갈 때도 하고 갈게요.'],doc:['의사가 되었습니다.','ward','me old','','old. 무릎이 아파서 왔어요.','me. 지금 허리를 짚고 계신데요.'],tuber:['구독자가 백만 명이 되었습니다.','tv','me co','','co. 한 그릇만 더 먹을게요.','me. 이게 세 그릇째예요.'],land:['건물을 물려받았습니다.','street','me co','','co. 사장님, 보일러가 안 돼요.','me. 네, 지금 갑니다.'],chair:['회장이 되었습니다.','office','me staff','','me. 오늘은 각자 먹지.','staff. 네, 회장님. 어디로 모실까요?'],
 paint:['화가가 되었습니다.','atelier','me man','','man. 이건 뭘 그린 건가요?','me. 지금 거꾸로 들고 계세요.'],singer:['가수로 데뷔했습니다.','studio','me co','mic@.95,.75:pop','co. 오늘 관객이 열두 명이래요.','me~ 어제보다 두 명 늘었네.'],farmer:['농사를 시작했습니다.','garden','me old','','old. 새벽 다섯 시인데 이제 나와?','me. 알람이 지금 울렸어요.'],toon:['웹툰 연재를 시작했습니다.','comic','me co','','co. 작가님, 마감이 어제였어요.','me. 지금 보내고 있어요.'],astro:['우주비행사가 되었습니다.','orbit','me co','me:float co:float','co. 저기 한국이 보여요.','me. 거실 불을 켜 놓고 왔네.']};


const rankOf=(v,y,from)=>from>=45?'팀장':v==='gov'?y<45?'팀장':'과장':y<40?'과장':y<52?'부장':'임원';
const callOf=r=>r==='임원'?'이사':r;
const R_UP={small:(B,y)=>[`${j(rankOf('small',y,B.A+1),'이','가')} 되었습니다.`,'office','me co','me:hop',`co. ${callOf(rankOf('small',y,B.A+1))}님도 야근하세요?`,'me. 응. 이제 수당도 안 나와.'],big:(B,y)=>[`${j(rankOf('big',y,B.A+1),'이','가')} 되었습니다.`,'office','me co','me:hop',`co. ${callOf(rankOf('big',y,B.A+1))}님, 점심 뭐 드실래요?`,'me. 아무거나. 너희 먹고 싶은 거.'],gov:(B,y)=>[`${j(rankOf('gov',y,B.A+1),'이','가')} 되었습니다.`,'office','me co','me:hop',`co. ${rankOf('gov',y,B.A+1)}님, 민원 전화 왔어요.`,'me. 화장실 갔다고 해 줘.'],
 alba:()=>['점장이 되었습니다.','mart','me boss','','me. 월급도 오르나요?','boss. 이름표부터 바꾸자.'],rider:()=>['배달 5만 건을 채웠습니다.','street','me man','scooter@-1.5,.6:pop','me. 이 동네 비밀번호는 다 외웠어요.','man. 저희 집 것도요?'],shop:B=>[`가게가 ${B.promo-1}년째입니다.`,'shop','me man','','man. 여기 아직 있네요?','me~ 네, 아직 있습니다.'],doc:()=>['텔레비전에 나왔습니다.','ward','me old','','old. 방송 보고 왔어요.','me. 예약은 내년입니다.'],tuber:()=>['구독자가 줄기 시작했습니다.','tv','me co','','co. 요즘은 짧은 것만 봐요.','me. 이게 제일 짧은 건데.'],land:()=>['세입자가 바뀌었습니다.','street','me co','','co. 월세 좀 깎아 주세요.','me. 그 말 하고 나간 분이 많아요.'],paint:(B,y)=>['그림이 처음으로 다 팔렸습니다.','atelier','me pal','me:hop','pal. 제일 큰 그림은 누가 샀어?',y<62?'me. 우리 엄마.':'me. 내 동생.'],singer:()=>['노래가 노래방에 나왔습니다.','studio','me pal','mic@.95,.75:pop','pal~ 네 노래 내가 불러 봤어.','me. 몇 점 나왔어?'],farmer:()=>['햅쌀을 온 동네에 돌렸습니다.','garden','me pal','','pal. 쌀 사 본 지가 언제더라.','me~ 내년에도 사지 마.'],toon:()=>['첫 작품을 완결했습니다.','comic','me co','me:hop','co. 벌써 다음 작품을 물어요.','me. 오늘은 그냥 좀 잘게요.'],astro:()=>['우주에서 200일을 보냈습니다.','orbit','me co','me:float co:float','me. 키가 3센티미터 컸어요.','co. 내려가면 다시 줄어요.'],chair:()=>['회사가 신문에 나왔습니다.','office','me staff','paper@1.3,.7:pop','staff. 회장님, 기사가 나왔습니다.','me. 좋은 기사야?'],none:B=>[`일을 쉰 지 ${B.promo-1}년이 되었습니다.`,'park','me pal','','pal. 너는 좋겠다.',B.bal[B.promo]<0?'me. 통장 보면 그런 말 못 해.':'me. 응. 좋긴 해.']};
const R_WED={paper:['혼인신고를 했습니다.','bank','me mate staff','','staff. 여기에 이름을 써 주세요.','mate~ 떨려서 잘못 썼어.'],small:['스몰웨딩을 했습니다.','garden','me mate','fx:petals','mate. 왜 안 불렀냐고 전화 왔어.','me. 나도 세 통 받았어.'],avg:['결혼했습니다.','wed','me mate','fx:petals','mate. 방금 나간 분 누구야?','me. 나는 네 친구인 줄 알았어.'],hotel:['호텔에서 결혼했습니다.','wed','me mate','fx:petals','me. 밥값이 한 명에 얼마라고?','mate. 많이 먹고 가자.'],top:['재벌가 결혼식을 올렸습니다.','wed','me mate man','fx:petals','me. 내 친구들은 어디 있어?','mate. 경호원이 못 들어오게 했대.']};
const R_MATE={friends:['친구 둘과 같이 살기 시작했습니다.','home','me f f2','','f. 내 요구르트 누가 먹었어?','f2. 이름 안 써 놨잖아.'],ai:['AI와 사귀기 시작했습니다.','home','me robot','','me~ 오늘은 뭐 할까?','robot. 먼저 약관에 동의해 주세요.'],cyborg:['사이보그와 살기 시작했습니다.','home','me mate','','me. 아침에 왜 대답 안 했어?','mate. 충전 중이었어.']};
const R_CAR={bike:['자전거를 샀습니다.','street','me pal','','me~ 이제 교통비가 안 들어.','pal. 내일 비 온대.'],used:['중고 경차를 샀습니다.','street','me pal','used@-1.3,1:arrive','me~ 그래도 내 차야.','pal. 창문은 손으로 내려?'],sedan:['차를 샀습니다.','street','me man','sedan@-1.3,1:arrive','me. 잠깐 세워 둔 건데요.','man. 여기 주차하시면 안 됩니다.'],sport:['스포츠카를 샀습니다.','street','me pal','sport@-1.2,1:arrive','pal. 트렁크에 가방이 안 들어가.','me. 안고 타면 돼.'],driver:['기사님이 생겼습니다.','taxi','me staff','','me. 천천히 가 주세요.','staff. 네, 어차피 막힙니다.'],yacht:['요트를 샀습니다.','sea','me pal','','me~ 바람 좋다.','pal. 기름값이 얼마라고 했지?'],jet:['전용기를 샀습니다.','air','me pal','','pal. 내 자리는 어디야?','me~ 아무 데나 앉아. 다 비었어.']};
const R_PET={turtle:['거북이를 데려왔습니다.','turtle','me. 밥 안 먹어?','turtle. 내일 먹을게.'],cat:['고양이를 데려왔습니다.','cat','me. 어디 갔지? 야옹아.','cat. 네 뒤에.'],dog:['강아지를 데려왔습니다.','dog','me. 방금 산책하고 왔잖아.','dog! 또!'],both:['고양이와 강아지를 데려왔습니다.','both','me. 소파는 누가 뜯었어?','both. 쟤가 그랬어.'],cats:['고양이가 다섯 마리가 되었습니다.','cat cat2 cat3','me. 밥 준 지 10분 됐는데.','cat. 나는 못 먹었어.'],horse:['말을 샀습니다.','horse','me~ 같이 산책 갈까?','off. 저기요, 여기 인도인데요.']};
const R_OLD={farm:['텃밭을 샀습니다.','garden','me old','','old. 그거 잡초 아니야?','me. 물을 제일 많이 줬는데.'],park:['매일 공원에 나갑니다.','park','me old','','old. 오늘은 일찍 나왔네.','me. 집에 있으니까 눈치 보여서.'],robot:['간병 로봇을 들였습니다.','home','me robot','','me. 내 안경 어디 있어?','robot. 쓰고 계십니다.'],silver:['실버타운에 들어갔습니다.','dinner','me old','','old. 새로 오셨어요?','me~ 네, 잘 부탁드려요.'],cruise:['크루즈를 탔습니다.','ice','me old','','me. 여기는 어느 나라야?','old~ 밥 먹고 물어보자.'],villa:['별장을 샀습니다.','beach','me staff','','me. 재채기 한 번 했는데.','staff. 의사 선생님 오셨습니다.']};


const R_ALONE=['동창회에 갔습니다.','dinner','me staff','','staff. 일행은 언제 오세요?','me. 제가 끝까지 남은 사람입니다.'];
const R_EVER=B=>{const a=B.a,y=Math.round((999-B.A)*365/1e4);return a.mate==='ai'?['오늘도 AI와 잘 지냅니다.','home','me robot','','me~ 우리 만난 지 며칠이지?',`robot. ${y}만 일쯤 됩니다.`]:a.mate==='cyborg'?['오늘도 둘이 잘 지냅니다.','home','me mate','','me. 배터리 또 갈았어?','mate. 응. 이제 부품이 단종이래.']:a.pet==='turtle'?['거북이와 아침을 먹습니다.','home','me turtle','','me. 이제 밥 먹을 거야?','turtle. 생각해 볼게.']:a.old==='robot'&&B.R<999?['로봇과 나란히 늙었습니다.','home','me robot','','robot. 무릎에서 소리가 납니다.','me. 네 무릎이야, 내 무릎이야?']:['공원에서 옛 친구를 만났습니다.','park','me old','','old~ 이게 몇 년 만이야.','me. 지난번이 300년 전이지?']};
const R3={'me. 제가 끝까지 남은 사람입니다.':'staff~ 그럼 고기는 구워 드릴게요.','mate. 응. 이제 부품이 단종이래.':'me. 중고 장터부터 보자.','turtle. 생각해 볼게.':'me. 900년째 생각만 하네.','me. 네 무릎이야, 내 무릎이야?':'robot~ 둘 다입니다.','me. 지난번이 300년 전이지?':'old. 그때 빌려 간 만 원은?',
'me. 지금 거꾸로 들고 계세요.':'man~ 어쩐지 마음에 들더라고요.','me~ 어제보다 두 명 늘었네.':'co~ 한 명은 어제도 온 분이에요.','me. 알람이 지금 울렸어요.':'old~ 와서 새참부터 먹어.','me. 지금 보내고 있어요.':'co. 지금 그리고 계시죠?','me. 거실 불을 켜 놓고 왔네.':'co. 90분 뒤에 또 지나가요.','me. 우리 엄마.':'pal~ 두 번째로 큰 건 나야.','me. 내 동생.':'pal~ 두 번째로 큰 건 나야.','me. 몇 점 나왔어?':'pal. 62점.','me~ 내년에도 사지 마.':'pal. 그럼 모내기는 도와줄게.','me. 오늘은 그냥 좀 잘게요.':'co~ 네, 내일 여쭤볼게요.','co. 내려가면 다시 줄어요.':'me. 그럼 여기서 재 주세요.','mate. 쟤들도 우리를 보는데.':'me. 커튼부터 사자.','off. 저쪽에서도 구경하고 있어요.':'me. 커튼부터 사야겠네요.','off. 어제랑 똑같아. 젖었어.':'me. 우산은 두고 나갈게.','mate. 누워 있는 몸은 그대로야.':'me. 그 얘기는 하지 말자.','off. 누워 있는 몸은 그대로입니다.':'me. 그 얘기는 하지 마세요.','off. 몇 년째인지 물어보셔야죠.':'me. 밥은 누가 먹여 줬어요?','mate. 두 번째는 언제 온대?':'me. 일단 떡부터 돌리자.','off. 두 번째 분은 내년에 오십니다.':'me. 떡을 누구한테 돌리죠?','off. 20분 전에 뭐라고 하셨어요?':'me. 잘 들리냐고요.','off. 작년에도 그러셨잖아요.':'me. 올해는 진짜예요.','off. 창문 닫으세요. 물 들어와요.':'me. 아, 또요?','off. 다음 달부터 5만 원 올릴게요.':'me. 벽에서 물 새는 건요?','me. 알았어. 나갈 때 치울게.':'off. 그게 언제인데?','off. 저희가 들어와서 살려고요.':'me. 지난달에 도배했는데요.','off. 그래도 집은 있잖아.':'me. 집만 있어.','off. 어디로 갈 건데?':'me. 그걸 지금 고르는 중이야.',
'me~ 김치는 제가 가져갈게요.':'off. 계란은 누가 가져와요?','off. 그거 가로등이에요.':'me. 그래도 따뜻해 보이네.','me. 월세 5만 원만 깎아 주세요.':'off. 그럼 10만 원 올릴게요.','me~ 엄마 밥이 맛있어서.':'off. 그럼 밥값을 내.',
'mom. 그럼 시장이나 같이 가자.':'me. 짐 드는 거였구나.','me. 나왔으면 제가 샀죠.':'man. 그럼 저도 한 장만 주세요.','me( 어제도 했는데.':'boss~ 오늘은 2차도 있어.','me. 제가 담당자입니다.':'man. 그럼 과장님 바꿔 주세요.','me. 주소를 옆 동네로 쓰셨던데요.':'man. 아, 저 이사했죠.','mom~ 엄마 또 왔다.':'me. 엄마, 돈은 안 내도 돼.','me~ 집에 갈 때도 하고 갈게요.':'co. 저도 첫 달에는 그랬어요.','me. 지금 허리를 짚고 계신데요.':'old. 허리도 아파요.','me. 이게 세 그릇째예요.':'co. 반찬은 안 세셨네요.','me. 네, 지금 갑니다.':'co. 지난주에도 그러셨는데요.','staff. 네, 회장님. 어디로 모실까요?':'me. 각자 먹자니까.',
'me. 응. 이제 수당도 안 나와.':'co. 그럼 저는 승진 안 할래요.','me. 아무거나. 너희 먹고 싶은 거.':'co. 그럼 초밥이요.','me. 화장실 갔다고 해 줘.':'co. 오늘만 세 번째인데요.','boss. 이름표부터 바꾸자.':'me. 이름표 값은 누가 내요?','man. 저희 집 것도요?':'me. 1234잖아요.','me~ 네, 아직 있습니다.':'man~ 그럼 늘 먹던 걸로요.','me. 예약은 내년입니다.':'old. 그때는 다 낫겠네요.','me. 이게 제일 짧은 건데.':'co. 그럼 제목만 올릴까요?','me. 그 말 하고 나간 분이 많아요.':'co. 그럼 보일러라도요.','me. 좋은 기사야?':'staff. 사진은 잘 나왔습니다.','me. 통장 보면 그런 말 못 해.':'pal. 그래도 낮잠은 자잖아.','me. 응. 좋긴 해.':'pal. 그럼 오늘은 네가 사.',
'mate~ 떨려서 잘못 썼어.':'staff. 벌써 세 장째입니다.','me. 나도 세 통 받았어.':'mate. 세 통이면 적네.','me. 나는 네 친구인 줄 알았어.':'mate. 밥은 두 번 드셨어.','mate. 많이 먹고 가자.':'me. 벌써 세 접시째야.','mate. 경호원이 못 들어오게 했대.':'me. 축의금은 받았대?','f2. 이름 안 써 놨잖아.':'f. 그럼 냉장고에도 이름 쓴다.','robot. 먼저 약관에 동의해 주세요.':'me. 몇 쪽인데?','mate. 충전 중이었어.':'me. 나보다 많이 자네.',
'pal. 내일 비 온대.':'me. 우산도 샀어.','pal. 창문은 손으로 내려?':'me. 운동도 되고 좋잖아.','man. 여기 주차하시면 안 됩니다.':'me. 여기 저희 집 앞인데요.','me. 안고 타면 돼.':'pal. 그럼 문은 누가 닫아?','staff. 네, 어차피 막힙니다.':'me. 그럼 걸어갈까요?','pal. 기름값이 얼마라고 했지?':'me. 그 얘기는 육지에서 하자.','me~ 아무 데나 앉아. 다 비었어.':'pal. 그럼 창가로 할게.',
'turtle. 내일 먹을게.':'me. 어제도 그랬잖아.','cat. 네 뒤에.':'me. 언제부터?','dog! 또!':'me. 신발이나 좀 말리자.','both. 쟤가 그랬어.':'me. 둘 다 이리 와.','cat. 나는 못 먹었어.':'me. 너는 두 번 먹었어.','off. 저기요, 여기 인도인데요.':'me. 그럼 차도로 가요?',
'me. 물을 제일 많이 줬는데.':'old. 그래서 제일 잘 컸네.','me. 집에 있으니까 눈치 보여서.':'old. 나도 그래서 나왔어.','robot. 쓰고 계십니다.':'me. 그럼 이건 누구 거야?','me~ 네, 잘 부탁드려요.':'old. 고스톱은 치시죠?','old~ 밥 먹고 물어보자.':'me. 아까도 먹었잖아.','staff. 의사 선생님 오셨습니다.':'me. 벌써?',
'me. 상 말고 기저귀 주세요.':'staff. 그건 부서가 달라요.','me. 이제 같이 사는 거야.':'kid. 그럼 내 방은?','me. 벌써 둘째가 찢었어.':'kid. 처음부터 찢어져 있었어.','me. 응. 이제 편해.':'off. 짐 안 싸서 좋겠다.','off. 거기 운동기구 넣어 놨는데.':'me. 그럼 그 위에서 잘게.','off. 보증금 확인했습니다.':'me. 저도 통장 확인했습니다.','mate. 아직은 은행 집이지.':'me. 화장실은 우리 거야.','off. 은행입니다. 매달 1일에 뵙겠습니다.':'me. 네, 오래오래 뵙겠네요.','mate~ 이제 커튼만 사면 돼.':'me. 커튼이 제일 비싸.','off. 혼자 다 쓰실 거예요?':'me. 네, 방마다 잘 거예요.','off. 축하드립니다.':'me. 감사합니다. 누구세요?',
'me. 저는 많이 힘들었습니다.':'boss~ 또 필요하시면 오세요.','boss. 지금 무슨 일 하세요?':'me. 그걸 물어보실 줄 알았어요.','me. 잘했다. 등록금이 얼마니?':'kid. 앉아서 들으세요.','old. 나는 이걸로 손주 용돈 줘.':'me. 나는 치킨 먹을래.'};
const NTH9=['첫째','둘째','셋째','넷째','다섯째'];

function deck(B=book()){const a=B.a,two=isPair(a),co=two||a.mate==='cyborg'?'mate':'',D=[],by=co||'off',add=(k,i,w,t,b,o={})=>{if(i>=0&&i<=B.N)D.push({k,i,w,t,b,...o})};
  const h0=homeN(B.h0),h=homeN(B.h),debt=B.bal[Math.min(B.N,B.move+1)]<-100;
  add('now',0,99,`지금은 ${h0}에 삽니다.`,['home','me','',...(R_NOW[B.h0.v]||['me. 이사 가고 싶다.','off. 어디로 갈 건데?'])],{axo:1,home:B.h0.v});
  {const [t,...b]=R_JOB[a.job]||R_JOB.small;add('job',1,99,typeof t==='function'?t(B.A+1):t,b)}
  if(two){const [t,...b]=R_WED[a.wed];add('wed',2,90,t,b)}else if(R_MATE[a.mate]){const [t,...b]=R_MATE[a.mate];add('mate',2,80,t,b)}

  if(a.kids){const n=a.kids,ks=Array.from({length:n},(_,i)=>'kid'+(i?i+1:'')).join(' '),other=two?'mate':B.A+B.born[n-1]<50?'mom':'pal',i9=B.born[n-1],many=['','','둘','셋','','다섯'][n];add('kid',i9,90,!B.adopt?n>1?`${NTH9[n-1]}가 태어났습니다.`:'아이가 태어났습니다.':n>1?`아이 ${many}을 입양했습니다.`:'아이를 입양했습니다.',[B.adopt?'home':'ward',`me ${other} ${ks}${n===5?' staff':''}`,'me:hop',...(n===5?['staff~ 나라에서 상 줘야 돼요.','me. 상 말고 기저귀 주세요.']:B.adopt?['me~ 오늘부터 우리 식구야.',`${other}~ 어서 와. 배고프지?`]:{1:['me. 왜 우는 거야?',`${other}. 나도 오늘 처음 봤어.`],2:['kid. 얘는 언제 가?','me. 이제 같이 사는 거야.'],3:[`${other}. 첫째 옷을 셋째까지 입히자.`,'me. 벌써 둘째가 찢었어.']}[n])])}
  if(B.stay)add('home',Math.min(10,Math.max(2,B.W-1)),99,`여전히 ${h}에 삽니다.`,['home','me','','off. 너 아직도 거기 살아?','me. 응. 이제 편해.'],{axo:1,home:a.home});
  else if(R_FAR[a.home]){const [m,l]=R_FAR[a.home],i=Math.min(B.move+6,B.W-1);add('home',B.move,99,m[0],['home','me'+(co?' mate':''),'',m[1],co?m[2]:m[3]],{axo:1,home:a.home});if(i-B.move>1)add('live',i,89,`${l[0]} ${i-B.move+1}년째 살고 있습니다.`,['home','me','',l[1],l[2]],{axo:1,home:a.home})}
  else add('home',B.move,99,a.home==='parents'?'부모님 집에 들어갔습니다.':B.h.own?`${j(h,'을','를')} 샀습니다.`:`${toward(h)} 이사했습니다.`,['home','me'+(co?' mate':''),'',...(a.home==='parents'?['me~ 엄마, 내 방 그대로 있어?','off. 거기 운동기구 넣어 놨는데.']:!B.h.own?['me. 짐은 이게 다예요.','off. 보증금 확인했습니다.']:debt?co?['me~ 이제 우리 집이야.','mate. 아직은 은행 집이지.']:['me~ 이제 내 집이다.','off. 은행입니다. 매달 1일에 뵙겠습니다.']:['me~ 대출 없이 샀어.',co?'mate~ 이제 커튼만 사면 돼.':a.mate==='solo'&&!a.kids?'off. 혼자 다 쓰실 거예요?':'off. 축하드립니다.'])],{axo:1,home:a.home});
  if(R_STAY[B.h0.v]&&B.move>7)add('stay',6,86,`아직 ${h0}에 삽니다.`,['home','me','',...R_STAY[B.h0.v]],{axo:1,home:B.h0.v});
  if(B.promo>3&&R_UP[a.job]){const [t,...b]=R_UP[a.job](B,B.A+B.promo);add('up',B.promo,SALARY.includes(a.job)?87:45,t,b)}
  if(R_CAR[a.car]){const [t,...b]=R_CAR[a.car];add('car',B.carAt,opt('car',a).c>=1e4?82:opt('car',a).c>=3000?50:30,t,b)}
  if(R_PET[a.pet]){const [t,c,...b]=R_PET[a.pet];add('pet',5,a.pet==='horse'?55:42,t,[a.pet==='horse'?'park':'home','me '+c,'',...b])}

  let up9=-1,dn9=-1;for(let i=1;i<=B.N;i++){if(B.bal[i-1]>=0&&B.bal[i]<0&&dn9<0)dn9=i;if(B.bal[i-1]<0&&B.bal[i]>=0)up9=i}
  if(up9>0)add('clear',up9,88,'빚을 다 갚았습니다.',['bank','me boss','me:jump','boss~ 그동안 감사했습니다.','me. 저는 많이 힘들었습니다.']);
  if(dn9>0&&![B.move+1,B.wed+1,B.carAt+1,2].includes(dn9))add('broke',dn9,84,'통장이 바닥났습니다.',['bank','me boss','','me. 대출 되나요?','boss. 지금 무슨 일 하세요?']);
  if(a.kids)add('college',B.born[0]+19,60,`${a.kids<2?'아이가':B.adopt?'아이들이':'첫째가'} 대학에 들어갔습니다.`,['home',`me kid${two?' mate':''}`,'kid:jump','kid~ 저 붙었어요.','me. 잘했다. 등록금이 얼마니?']);

  {const [t,...b]=R_OLD[a.old]||R_OLD.park,late=B.R<60&&['silver','robot','cruise'].includes(a.old),i9=late?60-B.A:B.W,head=late||a.job==='none'?'':a.old==='park'?'은퇴했습니다. ':'은퇴하고 ';if(i9<B.N&&!(EVER()&&i9>=B.N-1))add('old',i9,99,head+t,b,{tag:head?'은퇴':'노후'})}

  if(B.pen&&(B.R<=66||D.length<5))add('pen',65-B.A,20,'국민연금이 나오기 시작했습니다.',['bank','me old','','me~ 드디어 받는다.','old. 나는 이걸로 손주 용돈 줘.']);
  if(EVER()){const [t,...b]=R_ALONE,[u,...c]=R_EVER(B);if(a.mate==='ai')R3[c[4]]='me. 선물은 뭐 갖고 싶어?';add('alone',150-B.A,96,t,b);add('ever',999-B.A,99,u,c)}

  const T=[];for(const s of D.sort((x,y)=>y.w-x.w)){if(T.length>=8)break;if(s.w<90&&T.some(x=>x.i===s.i))continue;T.push(s)}
  for(const s of D)if(T.length<5&&!T.includes(s))T.push(s);// 쉰 살이 넘어 시작하면 일이 적다. 그때는 같은 해의 일도 담는다

  const rank={job:1,wed:2,mate:2,kid:3,home:4};T.sort((x,y)=>x.i-y.i||(rank[x.k]||5)-(rank[y.k]||5));T.push({k:'graph',i:B.N,t:`${B.A}세부터 ${lifeT()}세까지의 통장입니다.`,b:null});
  for(const s of T)if(s.b&&R3[s.b.at(-1)])s.b=[...s.b,R3[s.b.at(-1)]];
  return T.map((s,n)=>({...s,n,y:B.A+s.i,title:s.k==='graph'?s.t:`${B.A+s.i}세, ${s.t}`}))}

const beatsOf=s=>{let t=650;return (s.b||[]).slice(3).filter(b=>/^[a-z]+\d*[!~.*(] /.test(b)).map(b=>{const at=t;t+=900+b.length*62;return at}).concat(t)};
const spanOf=(D,s)=>s.k==='graph'?6600:Math.max(4200,beatsOf(s).at(-1)+700);

function sceneOf(s,B=book()){const a=B.a,o=Show.parse(s.b),ages=B.born.filter(b=>b<=s.i).map(b=>s.i-b),y=B.A+s.i,v={...a,home:s.home||(s.i>=B.move?a.home:B.h0.v),me:S.me,y,young:B.A,ages,ex:[]};
  if(s.axo){const wed=!isPair(a)||s.i>=B.wed,on={home:1,mate:s.k!=='now'&&wed,kids:s.k!=='now'&&ages.length>0,pet:s.i>=5&&s.i<20},

    huddle=1+(on.mate?a.mate==='friends'?2:isPair(a)||a.mate==='ai'||a.mate==='cyborg'?1:0:0)+(on.kids?ages.length:0)>=4||v.home==='river'/* 테라스에 모여 서서 강을 등진다 */;return {o,a:{...v,wed:'paper',at:'',axo:true,life:1,on,huddle}}}
  return {o,a:{...v,axo:0,night:SETS?.[o.set]?.n,on:{},show:{set:o.set,cast:o.cast,props:o.props}}}}


const balAt=(B,x)=>{const i=Math.max(0,Math.min(B.N,Math.floor(x))),q=Math.min(1,Math.max(0,x-i));return i>=B.N?B.bal[B.N]:B.bal[i]+(B.bal[i+1]-B.bal[i])*q};
const rangeOf=(B,x)=>{let lo=0,hi=0;for(let i=0;i<=Math.min(B.N,Math.floor(x));i++){lo=Math.min(lo,B.bal[i]);hi=Math.max(hi,B.bal[i])}const v=balAt(B,x);lo=Math.min(lo,v);hi=Math.max(hi,v,1);if(hi<-lo*.12)hi=-lo*.12;if(-lo<hi*.05)lo=-hi*.05;return [lo,hi]};

const breakOf=B=>{const M=Math.max(1000,...B.bal.slice(0,Math.max(4,Math.min(B.move,Math.ceil(B.N*.35)))).map(Math.abs))*1.15;return Math.max(...B.bal.map(Math.abs))>M*4?M:0};
const squash=(M,q,lo,hi)=>{if(!M||!q)return v=>v;const top=Math.min(M,hi),bot=Math.min(M,-lo),room=(top+bot)*1.5,f=x=>x>M*1.05?1+(Math.min(1,room/(x-M))-1)*q:1,u=f(hi),d=f(-lo);return v=>v>M?M+(v-M)*u:v<-M?-M+(v+M)*d:v};

const FOLD=.76,foldAt=B=>B.N>300?100-B.A:0,foldX=(B,i)=>{const K=foldAt(B);return !K?i/B.N:i<=K?FOLD*i/K:FOLD+(1-FOLD)*(i-K)/(B.N-K)},unfold=(B,x)=>{const K=foldAt(B);return !K?x*B.N:x<=FOLD?x/FOLD*K:K+(x-FOLD)/(1-FOLD)*(B.N-K)};
function curve(B,at,[lo,hi],{w,h,l=0,t=0,r=0,b=0,M=0,q=0}){const u=squash(M,q,lo,hi),X=i=>l+(w-l-r)*foldX(B,i),Y=v=>t+(h-t-b)*(1-(u(v)-u(lo))/(u(hi)-u(lo)||1)),P=[];for(let i=0;i<=Math.floor(at);i++){const v0=B.bal[i-1],v1=B.bal[i];if(M&&i)for(const m of v1>v0?[-M,M]:[M,-M])if((v0-m)*(v1-m)<0)P.push([X(i-1+(m-v0)/(v1-v0)),Y(m)]);P.push([X(i),Y(v1)])}if(at<B.N)P.push([X(at),Y(balAt(B,at))]);
  const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'),z=Y(0),e=P.at(-1);return {d,area:d+`L${e[0].toFixed(1)} ${z.toFixed(1)}L${P[0][0].toFixed(1)} ${z.toFixed(1)}Z`,z,e,X,Y}}

;


const UNITS=[
 ['cvs',ALBA,'편의점 월급','','2027년 최저임금으로 한 달 일한 값입니다.',7,(a,B)=>rich9(a)?1.6:a.job==='alba'?1.6:1],
 ['priv',75,'이등병 월급','','한 달 75만 원으로 쳤습니다.',7,(a,B)=>rich9(a)||B.A<30?1.5:1],
 ['serg',150,'병장 월급','','한 달 150만 원으로 쳤습니다.',7,(a,B)=>B.A<30?1.5:1],
 ['gov9',213.3,'9급 공무원 첫 월급','','한 달 213만 3,000원으로 쳤습니다.',7,(a,B)=>a.job==='gov'?1.8:1],
 ['sme',307,'중소기업 월급','','평균인 한 달 307만 원으로 쳤습니다.',6,(a,B)=>a.job==='small'?1.8:1],
 ['pocket',3,'초등학생 용돈','','한 달 3만 원으로 쳤습니다.',5,(a,B)=>a.kids?1.6:1],
 ['paper',15.9,'폐지 모아 번 돈','','한 달 15만 9,000원으로 쳤습니다.',2,()=>1],
 ['my',0,'지금 내 월급','','한 푼도 안 쓰고 모을 때입니다.',0,()=>1],
 ['big',613,'대기업 월급','','평균인 한 달 613만 원으로 쳤습니다.',1.1,(a,B)=>a.job==='big'?1.6:1],
 ['doc',2376,'의사 월급','','평균인 한 달 2,376만 원으로 쳤습니다.',.8,(a,B)=>a.job==='doc'?2:1],
 ['tube',11042,'상위 1% 유튜버 수입','','평균인 한 달 1억 1,042만 원으로 쳤습니다.',.6,(a,B)=>a.job==='tuber'?2.5:1],
 ['boss',85488,'회장님 월급','','10대 그룹 총수 평균인 한 달 8억 5,488만 원으로 쳤습니다.',1,(a,B)=>B.shown<25e4?2:1],
 ['lotto',206000,'로또 1등','번','한 번에 20억 6,000만 원으로 쳤습니다. 세금은 떼기 전입니다.',4,(a,B)=>rich9(a)?2:1],
 ['chick',2.3,'치킨','마리','한 마리 2만 3,000원으로 쳤습니다.',4,()=>1],
 ['bung',.1,'붕어빵','개','한 개 1,000원으로 쳤습니다.',4,(a,B)=>a.job==='shop'?1.5:1],
 ['jja',.7808,'짜장면','그릇','서울 평균인 한 그릇 7,808원으로 쳤습니다.',4,(a,B)=>a.kids?1.3:1],
 ['kim',.3923,'김밥','줄','서울 평균인 한 줄 3,923원으로 쳤습니다.',4,()=>1],
 ['kal',1.0115,'칼국수','그릇','서울 평균인 한 그릇 1만 115원으로 쳤습니다.',3,()=>1],
 ['cup',.12,'컵라면','개','한 개 1,200원으로 쳤습니다.',4,(a,B)=>rich9(a)?1.6:1],
 ['claw',.1,'인형 뽑기','판','한 판 1,000원으로 쳤습니다. 뽑는다는 보장은 없습니다.',3,(a,B)=>a.kids?1.5:1],
 ['metro',.155,'지하철','번','기본요금 1,550원으로 쳤습니다.',4,(a,B)=>a.car==='bus'?2:['jet','yacht','driver'].includes(a.car)?1.6:1],
 ['bow',10,'세뱃돈','번','한 번에 10만 원으로 쳤습니다.',4,(a,B)=>a.kids?1.6:1],
 ['gift',10,'축의금','번','한 번에 10만 원으로 쳤습니다.',3,(a,B)=>a.wed==='paper'?1:['hotel','top'].includes(a.wed)?3:2],

 ['apt',136000,'서울 아파트','채','서울 30평대 평균인 한 채 13억 6,000만 원으로 쳤습니다.',9,(a,B)=>B.shown>=1e7?1:0]],UNIT0=23;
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
const sinceOf=y=>{const e=SINCE.find(([k])=>today().getFullYear()-k<=y);return e?`${e[1]}부터 모았어도 아직 모자랍니다.`:''};


const rows9=B=>{const L=lines9(B),O=opt('old',B.a),old=L.find(l=>l[0]==='old')?.[2]||0,more=Math.min(old,Math.round(((O.c||0)+(O.m||0)*12*(B.N-B.W))/100)*100);
  const P=[...L.filter(l=>l[0]!=='life'&&l[0]!=='old').map(l=>[l[0],l[2]]),...(more>0?[['old',more]]:[])].sort((x,y)=>y[1]-x[1]),rest=P.slice(3).reduce((s,r)=>s+r[1],0);return [...P.slice(0,3),...(rest?[['etc',rest]]:[]),['life',B.shown-P.reduce((s,r)=>s+r[1],0)]].filter(r=>r[1]>0)};
const cardOf=({me,a,y=40,shown,rows,u='cvs'})=>{const g=gauge9(u,shown)||gauge9('cvs',shown);return {me,a,y,shown,rows,u:g.k,years:Math.round(shown/(ALBA*12)),dawn:dawnOf(a),lead:'이 인생을 살려면',big:big9(shown),sub:g.sub,since:g.since}};
const myCard=(B=book())=>cardOf({u:S.u&&fits9(unitOf(S.u),B.shown)?S.u:pickUnit(B),me:S.me,a:Object.fromEntries(LOOK9.map(k=>[k,B.a[k]])),y:B.A<42?40:55,shown:B.shown,rows:rows9(B)});

const viewOf9=v=>({...freshA(),...v.a,me:v.me,y:v.y,ages:[11,9,7,5,3].slice(0,v.a.kids),wed:'paper',ex:[],at:'',axo:true,snap:1,on:{home:1,mate:1,kids:1,pet:1,car:1}});

function versus(f,m){const d=f.shown-m.shown,x=Math.abs(d),r=Math.max(f.shown,m.shown)/Math.max(1,Math.min(f.shown,m.shown)),big=d>0?'친구 인생이':'내 인생이';return !x?'친구 인생과 값이 같습니다.':r>=3?`${big} ${num(Math.round(r))}배 비쌉니다.`:`${big} ${money(x)} 더 비쌉니다.`}


const hash9=o=>{let h=7;for(const c of JSON.stringify(o))h=(h*31+c.charCodeAt(0))|0;return (h>>>0)%4093},tagOf=(U,g)=>hash9(['c2',U.map(u=>u[0]),LINES9.map(l=>l[0]),LOOK9.map(k=>qOf(k).o.filter(o=>genOf(o)<=g).map(o=>o.v))]),TAG9=tagOf(UNITS,2),TAG1=tagOf(UNITS,1),TAG0=tagOf(UNITS.slice(0,UNIT0),0);// TAG1: 새 일 다섯을 더하기 전에 퍼진 링크. TAG0: 비싼 집 셋과 '서울 아파트' 단위를 더하기 전에 퍼진 링크. 둘 다 목록 끝에 더해서 번호가 그대로다
const SIZE9=(g=2)=>[8,...LOOK9.map(k=>qOf(k).o.filter(o=>genOf(o)<=g).length),1e6,9,...Array(5).fill([LINES9.length+2,1e6,9]).flat(),g?UNITS.length:UNIT0],MOD9=99991n;
const pack9=(Z,D,tag)=>{let n=1n;Z.forEach((z,i)=>{n=n*BigInt(z)+BigInt(D[i])});n=n*4093n+BigInt(tag);return (n*MOD9+n%MOD9).toString(36)},unpack9=(s,Z,tag)=>{let n=0n;for(const c of s)n=n*36n+BigInt(parseInt(c,36));const q=n%MOD9;n/=MOD9;if(n%MOD9!==q||Number(n%4093n)!==tag)return null;n/=4093n;const D=[];for(const z of [...Z].reverse()){D.unshift(Number(n%BigInt(z)));n/=BigInt(z)}return n===1n?D:null};
const four=(v,lim=1e4)=>{let e=0;v=Math.round(v);while(v>=lim){v=Math.round(v/10);e++}return [v,Math.min(8,e)]};
const ROWK=[...LINES9.map(l=>l[0]),'etc'];
const encodeLife=v=>'c'+pack9(SIZE9(),[v.me%8,...LOOK9.map(k=>Math.max(0,qOf(k).o.findIndex(o=>o.v===v.a[k]))),...four(v.shown,1e6),...[0,1,2,3,4].flatMap(i=>{const r=v.rows[i];return r?[1+ROWK.indexOf(r[0]),...four(r[1],1e6)]:[0,0,0]}),UNITS.findIndex(u=>u[0]===(v.u==='my'?'cvs':v.u))],TAG9);
function readLife(h){try{const m=/^#?c([0-9a-z]{20,64})$/.exec(h||'');if(!m)return null;const D=unpack9(m[1],SIZE9(),TAG9)||unpack9(m[1],SIZE9(1),TAG1)||unpack9(m[1],SIZE9(0),TAG0);if(!D)return null;const a={},n=LOOK9.length;LOOK9.forEach((k,i)=>a[k]=qOf(k).o[D[1+i]].v);const shown=D[n+1]*10**D[n+2],rows=[];for(let i=0;i<5;i++){const [k,v,e]=D.slice(n+3+i*3,n+6+i*3);if(k)rows.push([ROWK[k-1],v*10**e])}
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

const stillCut=(n,a)=>{const me=a.me|0,Y=a.y??30,b=n.replace(/\d+$/,''),i=+(n.match(/\d+$/)||[1])[0]-1,age=y=>y<4?'b':y<13?'k':y<20?'t':y<42?'y':y<65?'m':'o',P={f:[me+1+i,Y],kid:[me+[2,3,1,0,2][i%5],a.ages?.[i]??8],boss:[me+2,52],co:[me+[3,1,2][i%3],31],old:[me+[1,3,2,4][i%4],75],pal:[me+3,Y],man:[me+2,42]}[b];return b==='me'?face9(me,Y):b==='mate'?a.mate==='landlord'?me%2?'dad':'rich':a.mate==='ai'?'robot':'p'+((me+1)%4+1)+age(a.mate==='cyborg'?30:Y):P?'p'+(P[0]%4+1)+age(P[1]):b==='mom'?mom9(me,Y):CAST[b]?b:b==='staff'?'waiter':'mom'};
const folk9=v=>v.o?v.o.cast:['me',...(isPair(v.a)||v.a.mate==='cyborg'||v.a.mate==='ai'?['mate']:v.a.mate==='friends'?['f','f2']:[]),...Array.from({length:v.a.kids},(_,i)=>'kid'+(i?i+1:''))];
const viewA=v=>v.o?v.a:viewOf9(v);
function flatPhoto(v,W,H,c0,c1,foot=.93,tall=.34){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c0);x.fillStyle=g;x.fillRect(0,0,W,H);const who=folk9(v).slice(0,5),a=viewA(v),P9=[],head={},faces=[],bodies=[],N=Math.max(2,who.length);foot*=H;tall*=H*Math.min(1,3.2/N);
  who.forEach((n,i)=>{const [f,h]=CAST[stillCut(n,a)]||CAST.p1y,im=pics9[f];if(!im)return;const hh=tall*Math.min(1.1,h/1.7),w=hh*im.width/im.height,cx=W*(i+.5+(N-who.length)/2)/N;x.drawImage(im,cx-w/2,foot-hh,w,hh);head[n]=[cx,foot-hh,foot-hh*.88];P9.push(n);faces.push([cx-hh*.06,foot-hh,cx+hh*.06,foot-hh*.84]);bodies.push([cx-w*.36,foot-hh,cx+w*.36,foot])});return {c,who:P9,head:n=>head[n],faces,bodies,plates:[]}}
const pics9={},keysOf=v=>[...new Set(folk9(v).map(n=>stillCut(n,viewA(v))))].filter(k=>CAST[k]);

const needPics=v=>Promise.all(keysOf(v).map(k=>{const f=CAST[k][0];if(has9())return Scene3D.one(k);if(pics9[f])return;return new Promise(r=>{const im=new Image();im.onload=()=>r(pics9[f]=im);im.onerror=r;im.src='cut/'+f+'.webp'})}));

;




const CROWD='';
const Crowd=(()=>{
const $=i=>document.getElementById(i),KEY='dreamcrowd1',IG='https://www.instagram.com/olo_g_games',MIN=100,SHOW=10,DAY=864e5;
const base=(()=>{const q=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).get('crowd');if(/[?&]reel=/.test(location.search))return '';if(q)return q.replace(/\/$/,'');return !navigator.webdriver&&SITE.startsWith(location.origin+'/')?CROWD:''})();

let M={};try{M=JSON.parse(localStorage.getItem(KEY))||{}}catch{}const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch{}};

async function call(path,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);try{const r=await fetch(base+path,{method:body?'POST':'GET',body:body&&JSON.stringify(body),credentials:'omit',signal:c.signal});return {s:r.status,b:r.ok?await r.json():null}}catch{return {s:0,b:null}}finally{clearTimeout(t)}}

let V=null,wait=0,miss=0,seen={};
const comboOf=v=>LOOK9.map(k=>v.a[k]).join('|'),good=r=>r&&Number.isFinite(r.n)&&r.n>=MIN&&r.q&&typeof r.q==='object';
const nameOf=(k,v)=>{const o=qOf(k).o.find(o=>String(o.v)===String(v));return !o?'':k==='kids'?KIDN[o.v]||'아이 없음':k==='pet'&&o.v==='none'?'동물 없음':o.t};
const pct=(n,all)=>{const p=n/all*100;return p<1?'1% 미만':Math.min(100,Math.round(p))+'%'};
function stats(v,r){if(!good(r))return '';const li=(t,b,d='')=>`<div class="li"><span>${t}</span><b>${b}</b>${d?`<small>${d}</small>`:''}</div>`,cnt=(k,x)=>+r.q[k]?.[x]||0,top=k=>Object.keys(r.q[k]||{}).filter(x=>nameOf(k,x)).sort((x,y)=>cnt(k,y)-cnt(k,x))[0];
  const mine=['home','job','mate',...(isPair(v.a)?['wed']:[]),'kids','pet','car','old'],best=(t,k)=>{const x=top(k);return x===undefined?'':li(t,nameOf(k,x),`${pct(cnt(k,x),r.n)}가 골랐습니다.`)},same=Number.isFinite(r.same)?Math.max(0,r.same):-1;
  return `<div class="receipt they9"><h3>남들은 뭘 골랐나</h3><p class="road">${num(r.n)}명 가운데 나와 같은 것을 고른 사람입니다.</p>${mine.map(k=>li((k==='wed'?'결혼식: ':'')+nameOf(k,v.a[k]),pct(cnt(k,v.a[k]),r.n))).join('')}${best('제일 많이 고른 집','home')}${best('제일 많이 고른 일','job')}${same<0?'':li('나와 똑같이 고른 사람',same>=999?'999명 이상':same?num(same)+'명':'아직 없습니다')}</div>`}
const PRIV='<p class="priv9">고른 것만 모읍니다. 이름, 나이, 월급은 보내지 않습니다.</p>';
const draw=()=>{const e=$('crowd9');if(!e||!V||!base)return;let h='';try{h=stats(V,seen[comboOf(V)])}catch(x){console.error(x)}e.innerHTML=h+PRIV};

function life(v,any){V=v;draw();if(!base||miss>2)return;const k=comboOf(v);clearTimeout(wait);if(M.k===k&&M.r&&Date.now()-M.at<DAY)seen[k]=M.r;if(seen[k])return draw();
  wait=setTimeout(async()=>{const first=!any&&!M.f,r=await call('/life',any?null:{a:Object.fromEntries(LOOK9.map(k=>[k,v.a[k]])),me:v.me,first:first?1:0});

    if(first&&(r.b||!r.s)){M.f=k;keep()}if(!r.b){miss++;return}if(!first&&M.f===k&&r.b.same)r.b.same--;/* 전에 보낸 나 */seen[k]=r.b;if(!any){Object.assign(M,{k,r:r.b,at:Date.now()});keep()}draw()},1200)}

let n9=null,asked=0,eye=null;
const count=()=>{const n=n9===null?0:Math.max(n9,M.n||0);return n>=SHOW?`지금까지 ${num(n)}명`:''};
const act=()=>M.w?`<p class="yes9" role="status">나오면 인스타에 먼저 올립니다.</p><a class="ig9" id="ig" href="${IG}" target="_blank" rel="noopener">인스타 팔로우하기</a>`:'<button class="go" id="want">만들어 주세요</button>';
const plan=()=>`<section class="w12 plan9" id="plan9"><div><h3>웃자고 한 계산이었습니다.</h3><p class="ask9">진짜 내 월급으로 세우는 계획도 만들까요?</p><p class="can9">월급이 ${S.pay?'적어도':'없어도'} 먼저 할 일은 있습니다.</p><ul><li>놓치면 안 되는 청약과 지원사업</li><li>위기가 왔을 때 첫 주에 할 일</li><li>이번 달에 할 일 하나</li></ul><div id="act9">${act()}</div><p class="cnt9" id="cnt9" ${count()?'':'hidden'}>${count()}</p></div></section>`;
const tell=()=>{const e=$('cnt9');if(e){e.textContent=count();e.hidden=!e.textContent}};
async function put(){const r=await call('/want',{});if(r.b||!r.s)M.w=2;if(Number.isFinite(r.b?.n)){n9=M.n=r.b.n}else n9=null;keep();tell()}
async function look(){if(asked++)return;if(M.w===1)return put();const r=await call('/want');if(M.w===1||n9!==null)return;/* 그 사이에 눌렀다 */if(Number.isFinite(r.b?.n)){n9=r.b.n;tell()}}
function want(){if(M.w)return;M.w=1;keep();if(n9!==null)n9++;$('act9').innerHTML=act();tell();$('ig').focus({preventScroll:true});if(base){asked=1;put()}}

function show(v,any){life(v,any);if(!base)return;eye?.disconnect();const e=$('plan9');if(!e||asked)return;if(!window.IntersectionObserver)return look();eye=new IntersectionObserver(L=>{if(L.some(x=>x.isIntersecting)){eye.disconnect();look()}},{rootMargin:'250px'});eye.observe(e)}
return {show,plan,want,stats,on:!!base}})();

;
{
const $=i=>document.getElementById(i),KEY='dreamprice1',REELON=/[?&]reel=1/.test(location.search);if(REELON)document.documentElement.classList.add('reel1');
let has3d=false,no3=false,dl=null,FR=null,saved=null,pulled=0;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,nap=ms=>new Promise(r=>setTimeout(r,ms));

const menu=()=>S.step<0,fin=()=>S.step>=steps().length&&S.view!=='recap',inRecap=()=>S.view==='recap'&&!!RP,asking=()=>S.step>=0&&S.step<steps().length;
const LIFEAIR=['#f0f3e8','#9cc6cf'],SKYS={home:['#f3efe2','#c3cfc0'],job:['#fbf1d6','#ecd089'],mate:['#fbe9df','#eab9a3'],wed:['#fbe6e0','#e8aa9c'],kids:['#f6f0d2','#dccf8d'],pet:['#eef2dd','#bfcf9e'],car:['#e6f0f1','#a9c9d2'],old:['#f3e9e2','#cfb6a6']};

const FARSKY={deep:['#4f9aae','#cfe6e6','#8fbcc6','#dbe9e8'],mind:['#f3cfe0','#cdc9ee','#ecd6e4','#d9d8ee'],mars:['#d98d62','#f2d9bd','#e2b08e','#f0dfcd']};
const nite=v=>document.body.classList.toggle('nite',!!v);

function stand(o,a,axo){if(!has3d)return flat9(o,a);const c=axo?SKYS.home:SETS[o.set]?.c||(o.set==='home'?['#f3efe6','#b5cdd0']:LIFEAIR);Scene3D.tint(1);Scene3D.air(...(axo||o.set==='home')&&FARSKY[a.home]?.slice(0,2)||c);Scene3D.fade(a,()=>axo?Scene3D.look(a.home==='river'?{m:1,yaw:.06,pi:.26,on:['me','mate','kids','pet'],gap:.55,min:8.8,k:1}:a.huddle&&a.home!=='mind'?{m:1,yaw:-.2,pi:.2,on:['me','mate','kids','pet'],gap:.55,min:FARSKY[a.home]?6.8:4.6,k:1}:{m:1,yaw:-.42,pi:.24,...(a.home==='mind'?{on:['me','mate','kids','o9'],gap:.9}:{on:['home','me','mate','kids'],gap:.25}),min:5,k:.92},true):Show.shot(o,'mid',true),true)}

function leaf(d){const c=has3d&&document.querySelector('#stage canvas'),box=$('stagebox');if(!c||calm()||!d)return()=>{};document.querySelectorAll('.leaf').forEach(e=>e.remove());const o=document.createElement('canvas');o.className='leaf';o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);box.append(o);
  return()=>{const E={duration:520,easing:'cubic-bezier(.45,.05,.2,1)',fill:'both'};const off=()=>{o.remove();o.width=o.height=0}/* 아이폰은 떼어 낸 캔버스를 한참 들고 있다. 바로 비운다 */;o.animate([{transform:'none'},{transform:`translateX(${-108*d}%) rotate(${-2.5*d}deg)`}],E).onfinish=off;setTimeout(off,700);$('stage').animate([{transform:`translateX(${34*d}%)`},{transform:'none'}],{...E,fill:'none'});$('rt')?.parentNode.animate([{transform:`translateX(${70*d}px)`,opacity:0},{transform:'none',opacity:1}],{...E,fill:'none'})}}
function flat9(o,a){const box=$('stage'),c=!o||!SETS[o.set]?.c?LIFEAIR:SETS[o.set].c,H=box.clientHeight,v={o:o||{cast:['me']},a:a||{...S.a,me:S.me,y:S.age}},low=document.querySelector('#panel .low')?.offsetHeight||0;if(!H)return;needPics(v).then(()=>{const W2=box.clientWidth*2,foot=H-low-14,P=flatPhoto(v,W2,H*2,c[0],c[1],foot/H,Math.max(.2,Math.min(.46,(foot-190)/H))),f=q=>[q[0]/W2,q[1]/H/2,q[2]/W2,q[3]/H/2];window.__flat={head:n=>{const q=P.head(n);return q&&[q[0]/W2,q[1]/H/2,q[2]/H/2]},people:()=>P.who.map((n,i)=>({n,f:f(P.faces[i]),b:f(P.bodies[i])})),plates:()=>[]};P.c.className='flat';box.replaceChildren(P.c);Show.place()})}

let gone9=0;const onGL=ok=>{clearInterval(gone9);if(ok||!has3d)return;let k=0;gone9=setInterval(()=>{if(document.hidden||++k<6)return;clearInterval(gone9);has3d=window.__has3d=false;no3=true;inRecap()&&!RP.end?turn(RP.n):fin()||scene()},500)};

let reel=season()?-1:Math.random()*TRAILER.length|0,trailT=0;
function trailer(){clearTimeout(trailT);if(!menu()||!(has3d||no3)||REELON||FR)return;const o=Show.parse(TRAILER[reel=(reel+1)%TRAILER.length]),id=reel,a={...freshA(),home:'rent',mate:'dual',me:S.me,y:34,axo:0,ages:o.cast.includes('kid')?[1]:[],on:{},show:{set:o.set,cast:o.cast,props:o.props},night:SETS[o.set]?.n};
  (has3d?Scene3D.prep(a):Promise.resolve()).then(()=>{if(!menu()||id!==reel||FR)return;Show.set(o);pads();nite(SETS[o.set]?.n);stand(o,a);requestAnimationFrame(()=>requestAnimationFrame(bare));setTimeout(more9,900);o.acts.forEach(([n,k])=>has3d&&!calm()&&Scene3D.play(n,k,250));o.fx.forEach(k=>Show.later(()=>Show.fx(k),500));Show.talk(o.bubs,{lead:700,done:()=>calm()||(trailT=setTimeout(trailer,900))})})}

const cur=()=>S.cast===3?{...S.a,home:S.now}:S.a,curK=()=>S.cast===3?'home':steps()[S.step]?.k,picked=()=>S.cast===3?!!S.done.now:!!S.done[curK()];
const boxCar=(q,w)=>{const x=PICKS.X(q);return [x+w[0],0,3.2,x+w[1],w[2],5.2]};
const PULL={home:['home'],job:['job','me'],mate:['mate','me'],wed:['wed','me','mate'],kids:['kids','me','mate'],pet:['pet','me'],car:['car'],live:['me','mate','kids'],old:['old']},ALL=['home','me','mate','kids','pet','car','job'];

function pads(){const H=$('stagebox').clientHeight,low=document.querySelector('#panel .low'),t=document.querySelector('.t');if(!H)return;if(inRecap()){const a=($('rc')?.offsetTop||0)+(REELON?0:58),b=low?.offsetHeight||0,q=REELON?H*.177:0;if(has3d){Scene3D.mist(0);Scene3D.pad(Math.min(.42,(a+66)/H),(b+q+26)/H)}Show.lanes(a+8,H-b-q-8);return H}
  if(menu()){if(has3d){Scene3D.mist(0);Scene3D.pad(.31,.3)}Show.lanes(120,H*.68);return H}
  const a=Math.max(56,(t?.offsetHeight||0)+70),b=(low?.offsetHeight||0)+12;if(has3d){Scene3D.mist((a+(pulled?-4:-8))/H);Scene3D.pad((a+(pulled?58:26))/H,(b+(pulled?6:14))/H)}Show.lanes(a,H-b);return H}

function frame(k,play){const v=cur()[k],P=PICKS[k]?.[v];pulled=1;if(!pads()||!has3d)return;const see=(c,cut)=>Scene3D.look({m:1,box:c[0],yaw:c[1],pi:c[2],gap:.12,creep:1.12,slow:!cut,w:c[4]},cut);
  if(P?.cam){if(play)P.cam.forEach((c,i)=>i?Show.later(()=>see(c),c[3]):see(c,true));else see(P.cam.at(-1),true)}
  else if(P?.w)see([boxCar(Scene3D.box('home')?Scene3D.half(cur().home):2.8,P.w),.3,cur().home==='river'?.3:.13],true);
  else{const z=PULL[k].filter(n=>Scene3D.has(n)),x=Object.keys(P?.now||{});Scene3D.look({m:1,yaw:k==='job'?.32:-.38,pi:cur().home==='river'?.36:.22/* 높은 층은 더 내려다본다 */,on:z.length||x.length?[...new Set([...z,...x,'me'])]:['me'],gap:.3,min:2.7,creep:1.12},true)}
  if(!play){/* 앞벽은 이미 열려 있다 */for(const [n,a] of P?.go||[])if(/^(open|sash|fold|out)/.test(a))Scene3D.play(n,a,-1e5);return}const met={};for(const [n,a,w] of P?.go||[['me','hop',250],...PULL[k].filter(n=>n!=='me').map(n=>[n,'pop',120])]){if(met[n])Show.later(()=>Scene3D.play(n,a),w);else Scene3D.play(n,a,w);met[n]=1}
  if(P?.fx)Show.later(()=>Show.fx(P.fx[0]),P.fx[1]);if(P?.say)Scene3D.alias(P.say)}
const whole=()=>Scene3D.look({m:1,yaw:-.5,pi:.42,on:ALL,gap:.2,min:5,k:.88},false);
function aimAt(){if(HUNG)return fitCard();if(menu()||inRecap()){pads();return}if(!asking()||!pads()||!has3d)return;
  if(S.cast===1||S.cast===2){const H=$('stagebox').clientHeight,T=document.querySelector('.t'),low=document.querySelector('#panel .low'),a=T.offsetTop+T.offsetHeight+62;Show.lanes(a-58,H-low.offsetHeight-8);Scene3D.pad(a/H,(low.offsetHeight+16)/H);return Scene3D.look({m:1,yaw:-.12,pi:.1,on:['me'],gap:.04,min:1.2},false)}
  if(!pulled)picked()?frame(curK()):whole()}

function scene(){if(!has3d&&!no3)return;const V=fin()?mine():menu()?FR:null;if(V)return hang(V);unhang();if(menu())return trailer();if(inRecap()||!asking())return;nite(0);const k=curK(),at=(!S.cast||S.cast===3)&&picked()?k:'',on=S.cast===3?{home:picked()}:S.cast?{}:{...S.done,now:0,wed:S.done.wed&&k==='wed'},a={y:S.age,at,...cur(),axo:true,me:S.me,on};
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
const slider=(id,t,min,max,st)=>`<label for="${id}"><span>${t}<output id="${id}-o">${val[id](S[id])}</output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${st}" value="${S[id]}"></label>`;
const sliders=()=>`<div>${slider('pay','지금 월급 (세후)',0,1500,10)}<label class="no" for="nopay"><input type="checkbox" id="nopay" ${S.pay?'':'checked'}>지금은 월급이 없습니다</label></div>`+slider('save','모은 돈',0,50000,500);
const head2=(h,sub='',p='')=>`<div class="t"><h2>${h}<span id="pn">${sub}</span></h2><p id="say" aria-live="polite">${p}</p></div>`,low=(body,cls='')=>`<div class="tray low ${cls}">${body}</div>`;
const intro=()=>(FR?`<h1 class="hid">친구의 견적: ${FR.lead} ${FR.big}, ${FR.sub}</h1>`:'<div class="t"><h1>내인생 시뮬레이터</h1></div>')+`<nav class="low menu">${FR?'<p class="vs9">친구가 받은 견적입니다</p>':''}<button id="start">${FR?'나도 견적 받기':'시작하기'}</button><div>${saved?'<button id="resume">이어하기</button>':''}<button id="any">아무 인생</button>${Sound.has?`<button id="snd">${Sound.on?'음악 끄기':'음악 켜기'}</button>`:''}</div></nav>`;
const faces9=()=>[0,1,2,3].map(i=>i*2+S.me%2);
const casting=()=>S.cast===1?head2('누구로 살아 볼까요?')+low(`<div class="sex" role="group" aria-label="성별">${['남자','여자'].map((t,i)=>`<button data-sex="${i}" id="sex${i}" aria-pressed="${S.me%2===i}">${t}</button>`).join('')}</div><div class="who" role="group" aria-label="얼굴">${faces9().map((m,i)=>`<button data-me="${m}" id="me${i}" aria-label="${TYPE9[m]}" aria-pressed="${S.me===m}"><span class="f${m}" style="background-image:url(cut/${face9(m,S.age)}.webp)"></span><b>${TYPE9[m]}</b></button>`).join('')}</div><div class="acts"><button class="go" id="next">다음</button></div>`,'now cast')
  :S.cast===2?head2('지금 내 나이와 월급')+low(`<div class="three-s me9">${slider('age','나이',20,60,1)}${sliders()}</div><div class="acts"><button class="go" id="next">다음</button></div>`,'now cast'):pickHtml('지금은 어디에 살고 있나요?',nowList(),S.done.now?S.now:null);
const SHORT={'반지하 월세':'반지하','원룸 월세':'원룸','이미 내 집 아파트':'내 집 아파트','제주 바다 앞 집':'제주 바다','신도시 새 아파트':'신도시 새집','서울 30평대 아파트':'서울 30평대','한강 보이는 아파트':'한강 아파트','강남 재건축 아파트':'강남 재건축','뇌 연결 가상 세계':'가상 세계','편의점 알바':'편의점','중소기업 직원':'중소기업','배달 라이더':'라이더','대기업 직원':'대기업','백만 유튜버':'유튜버'},shortOf=o=>SHORT[o.t]||o.t;
const pickHtml=(t,U,v)=>{const on=U.find(o=>o.v===v);return head2(t,on?on.t:'')+low(`<div class="opts c${U.length>15?4:U.length!==4&&U.every(o=>shortOf(o).length<8)?3:2}" id="pick">${U.map((o,i)=>`<button data-i="${i}" id="p${i}" aria-pressed="${on===o}">${shortOf(o)}</button>`).join('')}</div><div class="acts"><button class="go" id="next" ${on?'':'disabled'}>다음</button></div>`,'ask')};
const choices=q=>{const L=q.o.filter(o=>!o.off||S.done[q.k]&&S.a[q.k]===o.v),at=v=>(q.ord.indexOf(v)+1||99);return q.ord?L.sort((x,y)=>at(x.v)-at(y.v)):L},asks=()=>steps().filter(q=>ASK.includes(q.k));
const QHOME='내가 살고 싶은 집';
function ask(){if(S.cast)return casting();const q=steps()[S.step];return pickHtml(q.k==='home'?QHOME:q.t,choices(q),S.done[q.k]?S.a[q.k]:null)}

function say2(L){Show.clear();L.forEach((b,i)=>Show.later(()=>Show.bubble(b,0,L[i+1]),i?700:200));Show.later(Show.hush,5600)}
function greet(){Show.clear();if(has3d)Scene3D.play('me','hop');Show.later(()=>Show.bubble(HELLO[S.me]),260)}
function meet(m){S.me=m;Sound.play('stack');render('me'+faces9().indexOf(m));greet()}

function take(i){const now=S.cast===3,q=now?null:steps()[S.step],o=(now?nowList():choices(q))[i],k=now?'home':q.k;if(now){S.now=o.v;S.done.now=1}else{S.a[k]=o.v;S.done[k]=1;if(k==='mate'&&!isPair(S.a)){S.a.wed='paper';delete S.done.wed}if(k==='kids'&&!S.a.kids)S.a.edu='avg'}
  Show.clear();document.querySelectorAll('#pick button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i));$('pn').textContent=o.t;$('say').textContent=now?nowSay(o):sayOf(k,o);$('next').disabled=false;pulled=1;scene();Sound.play('stack');store();const L=mixOf(k,o.v,talkOf(k,o.v,now));say2(L);frame(k,true)/* say2가 앞의 예약을 지우므로 카메라는 그 뒤에. 앞에 두면 집 안으로 안 들어간다 */;}
function next(){Show.clear();pulled=0;if(S.cast===2)S.got=1;if(S.cast){S.cast=(S.cast+1)%4;render();return top()}const L=steps();S.done[L[S.step].k]=1;const u=L.findIndex((q,i)=>i>S.step&&ASK.includes(q.k));if(u>=0){S.step=u;render();return top()}recap()}
function back(){Show.clear();pulled=0;if(S.cast>1){S.cast--;render();return top()}if(S.cast)return toMenu();const L=steps(),p=L.map((q,i)=>i).filter(i=>i<S.step&&ASK.includes(L[i].k)).at(-1);if(p===undefined)S.cast=3;else S.step=p;render();top()}
const keepMe=()=>({age:S.age,pay:S.pay,save:S.save,c:S.c,fr:S.fr,me:S.me,now:S.now,uh:S.uh,got:S.got});
const frOf=v=>({shown:v.shown,years:v.years,a:v.a});
function clearHash(){if(FR){S.fr=frOf(FR);FR=null;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}}}
function enter(){Show.end();clearHash();saved=null;S={...fresh(),...keepMe(),me:Math.random()*8|0,step:0,cast:1};render();top();greet()}
function toMenu(){stopRecap();Show.end();if(!menu()){const k=keepMe();S.view=S.view==='recap'?'':S.view;saved=S;store();S={...fresh(),...k}}render();top()}
function anyOne(){Show.end();clearHash();saved=null;S={...fresh(),...keepMe(),me:Math.random()*8|0,now:rand(NOWHOMES).v};S.a=anyLife();S.rnd=1;for(const q of steps())S.done[q.k]=1;recap()}

let RP=null;const RCH=()=>innerHeight<700?84:112;
const recapHtml=()=>`<div class="rc" id="rc"><div class="bars">${RP.D.map(()=>'<i><u></u></i>').join('')}</div><button id="skip">견적 바로 보기</button><div class="low money"><div class="t"><h2 id="rt" aria-live="polite"></h2><p id="rs"></p></div><p><small id="bl">통장</small><b id="bal"></b></p><svg id="cv" aria-hidden="true"><defs><clipPath id="cu"><rect/></clipPath><clipPath id="cd"><rect/></clipPath></defs><path class="fu" clip-path="url(#cu)"/><path class="fd" clip-path="url(#cd)"/><line class="ze"/><path class="lu" clip-path="url(#cu)"/><path class="ld" clip-path="url(#cd)"/><g class="ev"></g><circle r="5.5"/><g class="ax"></g></svg></div></div>`;
function recap(){sync();/* 고른 수명으로 셈한다. '아무 인생'은 여기까지 render()를 거치지 않고 온다 */S.u='';S.step=steps().length;S.view='recap';Show.end();unhang();nite(0);const B=book(),D=deck(B);stopRecap();RP={B,D,n:-1,t:0,span:0,at:0,from:0,to:0,lo:-1,hi:Math.max(1,S.save),h:RCH(),go:0,ms:performance.now(),hold:0,ready:0,T0:0};render();$('cv').style.height=RP.h+'px';/* 첫 장에서 말풍선 자리를 잴 때 표의 높이가 이미 맞아야 한다 */Sound.play('note');turn(0);RP.raf=requestAnimationFrame(tickR);top()}
function stopRecap(){if(RP){cancelAnimationFrame(RP.raf);RP=null}}
const atOf=(s,B)=>s.k==='now'?0:s.k==='graph'?B.N:Math.min(B.N,s.i+(s.k==='clear'||s.k==='broke'?0:1));

async function turn(n){const R=RP;if(!R)return;if(n>=R.D.length)return endRecap();n=Math.max(0,n);const s=R.D[n],id=++R.go,b=atOf(s,R.B);R.ready=0;let V=null;if(s.b){V=sceneOf(s,R.B);if(has3d)await Promise.race([Scene3D.prep(V.a).catch(()=>{}),nap(1500)]);else if(no3)await nap(0)}if(RP!==R||id!==R.go)return;const flip=leaf(R.n<0?0:Math.sign(n-R.n));
  R.from=n===R.n+1?R.at:n?atOf(R.D[n-1],R.B):0;if(n===R.n&&!n)R.from=0;R.at=R.from;R.to=b;R.n=n;R.t=0;R.said=0;R.span=spanOf(R.D,s)+(REELON&&s.k==='graph'?600:0);R.s=s;R.o=V?.o;R.card=0;
  $('rt').textContent=s.title;$('rs').textContent=s.k==='graph'?R.B.low<=-50?`제일 적을 때는 ${num(R.B.A+R.B.bal.indexOf(R.B.low))}세, ${bal9(R.B.low)}이었습니다.`:'한 번도 0원 아래로 내려가지 않았습니다.':'';$('rc').classList.toggle('whole',s.k==='graph');Show.clear();pads();
  if(V){Show.set(V.o);stand(V.o,V.a,s.axo);if(has3d&&!calm()){for(const [m,k] of V.o.acts)Scene3D.play(m,k,120);V.o.fx.forEach(k=>Show.fx(k))}}
  R.beats=beatsOf(s);flip();
  const d=balAt(R.B,R.to)-balAt(R.B,R.from);if(n)Sound.play(s.k==='graph'?'end':balAt(R.B,R.from)>=0&&balAt(R.B,R.to)<0?'broke':d<0?'bad':s.k==='clear'?'rich':'good');
  R.ready=1;if(calm()){R.at=R.to;V?.o.bubs.forEach((b,i)=>Show.bubble(b,0,V.o.bubs[i+1]))}const nx=R.D[n+1];if(nx?.b&&has3d)setTimeout(()=>{if(RP===R&&id===R.go)Scene3D.prep(sceneOf(nx,R.B).a).catch(()=>{})},900)}
const nice9=v=>Math.sign(v)*(Math.abs(v)<1e4?Math.round(Math.abs(v)/100)*100:nice(Math.abs(v))),bal9=v=>money(nice9(v));
function tickR(ms){const R=RP;if(!R)return;R.raf=requestAnimationFrame(tickR);const dt=Math.min(100,ms-R.ms);R.ms=ms;if(!R.ready||!R.s)return;const run=!R.hold&&!document.hidden&&!calm();if(run)R.t+=dt;
  const whole=R.s.k==='graph',mv=whole?R.span*.42:1500,p=Math.max(0,Math.min(1,(R.t-150)/mv)),e=p*p*(3-2*p);if(!calm()){const x0=foldX(R.B,R.from),x1=foldX(R.B,R.to);R.at=e>=1?R.to:foldAt(R.B)?unfold(R.B,x0+(x1-x0)*e):R.from+(R.to-R.from)*e}
  if(run&&R.o)R.o.bubs.forEach((b,i)=>{if(R.said===i&&R.t>R.beats[i]){R.said++;Show.bubble(b,0,R.o.bubs[i+1])}});

  if(whole&&!R.card&&(p>=1||calm())&&R.t>mv+450){R.card=1;makeCard(mine()).catch(()=>{})}
  paint(R,dt);document.querySelectorAll('.bars u').forEach((u,i)=>u.style.transform=`scaleX(${i<R.n?1:i>R.n?0:calm()?1:Math.min(1,R.t/R.span)})`);if(run&&R.t>=R.span){R.ready=0;turn(R.n+1)}}

const along=d=>{const P=d.slice(1).split('L').map(s=>s.split(' ').map(Number)),L=[P[0]];for(let i=1;i<P.length;i++){const [a,b]=P[i-1],[x,y]=P[i],n=Math.ceil(Math.hypot(x-a,y-b)/3);for(let k=1;k<=n;k++)L.push([a+(x-a)*k/n,b+(y-b)*k/n])}return L};

function place9(T,x,y,{w,h,done,line,dots}){const W2=[...T].reduce((s,ch)=>s+(/[가-힣]/.test(ch)?11.5:ch===' '?3.5:7.5),2);let best=null;
  for(let dy=-132;dy<=140;dy+=7)for(let dx=-168;dx<=168;dx+=8){const cost=Math.abs(dy-(dy<0?-12:20))+Math.abs(dx)*.8+(dy>0?4:0);if(best&&cost>=best.cost)continue;const X=x+dx,Y=y+dy,box=[X-W2/2,Y-12,X+W2/2,Y+3];if(box[0]<1||box[2]>w-1||box[1]<1||box[3]>h-19)continue;
    if(done.some(q=>q[0]<box[2]+2&&q[2]>box[0]-2&&q[1]<box[3]+2&&q[3]>box[1]-2)||line.some(p=>p[0]>box[0]-4&&p[0]<box[2]+4&&p[1]>box[1]-4&&p[1]<box[3]+4)||dots.some(p=>p.x>box[0]-6&&p.x<box[2]+6&&p.y>box[1]-6&&p.y<box[3]+6))continue;best={cost,x:X,y:Y,box}}
  return best}

const EVN9={job:'일',wed:'결혼',mate:'같이 살기',kid:'아이',home:'집',up:'승진',car:'차',pet:'동물',clear:'빚 끝',broke:'바닥',college:'대학',old:'은퇴',pen:'연금',alone:'동창회',ever:'오늘'};
const FREE9=['paint','singer','farmer','toon'];/* 월급쟁이가 아니면 승진이 아니다 */
function paint(R,dt){const s=$('cv');if(!s)return;const whole=R.s.k==='graph',B=R.B,k=calm()?1:1-Math.exp(-dt/170),M9=whole?R.M??=breakOf(B):0,[lo,hi]=(([a,b])=>M9?[a,Math.max(...B.bal,M9*.12)]:[a,b])(rangeOf(B,R.at)),[lo0,hi0]=rangeOf(B,R.at),H1=whole?Math.max(220,$('rc').clientHeight-document.querySelector('.rc .t').offsetHeight-170):RCH();R.lo=Math.min(R.lo+(lo-R.lo)*k,lo0);R.hi=Math.max(R.hi+(hi-R.hi)*k,hi0);R.h+=(H1-R.h)*k;const w=s.clientWidth,h=Math.round(R.h);s.style.height=h+'px';s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const pad={w,h,l:6,r:10,t:whole?34:8,b:22,M:M9,q:R.q=whole?(R.q||0)+(1-(R.q||0))*k:0},c=curve(B,R.at,[R.lo,R.hi],pad),q=x=>s.querySelector(x),v=balAt(B,R.at);q('.fu').setAttribute('d',c.area);q('.fd').setAttribute('d',c.area);q('.lu').setAttribute('d',c.d);q('.ld').setAttribute('d',c.d);
  const rc=(id,y,hh)=>{const e=q(`#${id} rect`);for(const [a,b] of [['x',0],['y',y],['width',w],['height',Math.max(0,hh)]])e.setAttribute(a,b)};rc('cu',0,c.z);rc('cd',c.z,h-c.z);const z=q('.ze');for(const [a,b] of [['x1',6],['x2',w-10],['y1',c.z],['y2',c.z]])z.setAttribute(a,b);const o=q(':scope>circle');o.setAttribute('cx',c.e[0]);o.setAttribute('cy',c.e[1]);const neg=v<-50;$('rc').classList.toggle('neg',neg);
  const t=bal9(v);if($('bal').textContent!==t){$('bal').textContent=t;$('bal').classList.toggle('long',t.length>12)}$('bl').textContent=whole?`${num(B.A+Math.round(R.at))}세 통장`:'통장';
  const wave=y=>`M0 ${y.toFixed(1)}`+Array.from({length:Math.ceil(w/12)},(_,i)=>`q3 ${i%2?3.4:-3.4} 6 0t6 0`).join(''),stand9=x=>`M${x.toFixed(1)} 30`+Array.from({length:Math.max(1,Math.floor((h-60)/12))},(_,i)=>`q${i%2?3.4:-3.4} 3 0 6t0 6`).join(''),cuts=pad.M?[-pad.M,pad.M].filter(m=>m<0?Math.min(...B.bal)<m:Math.max(...B.bal)>m).map(m=>[c.Y(m),m]):[];
  const K9=whole?foldAt(B):0,ages=[[0,B.A],...(B.N>300?[]:[[B.W,B.R]]),...(foldAt(B)?[[foldAt(B),100]]:[]),[B.N,LIFE]].filter(([i],n,L)=>!n||c.X(i)-c.X(L[n-1][0])>34),ax=ages.map(([i,y])=>`<text x="${c.X(i).toFixed(1)}" y="${h-5}" text-anchor="${i?i===B.N?'end':'middle':'start'}">${num(y)}세</text>`).join('')+(K9?`<path class="cut" d="${stand9(c.X(K9)+9)}${stand9(c.X(K9)+15)}"/>`:'')+`<text x="${w-10}" y="${(c.z>h-40?c.z-6:c.z+14).toFixed(1)}" text-anchor="end">0원</text>`+cuts.map(([y,m])=>`<path class="cut" d="${wave(y-3)}${wave(y+3)}"/><text x="${K9?(c.X(K9)-2).toFixed(1):w-10}" y="${(m<0?y+20:y-12).toFixed(1)}" text-anchor="end">여기서부터 줄여 그렸습니다</text>`).join(''),g=q('.ax');if(R.ax!==ax){R.ax=ax;g.innerHTML=ax}

  const at9=R.D.filter(d=>EVN9[d.k]&&atOf(d,B)<=R.at+.01).sort((x,y)=>y.w-x.w).map(d=>{const i=atOf(d,B);return {d,x:c.X(i),y:c.Y(B.bal[Math.round(i)])}}),
    done=[[w-40,c.z-18,w,c.z+18],...(K9?[[c.X(K9)+4,24,c.X(K9)+20,h-20]]:[]),...cuts.flatMap(([y,m])=>[[0,y-7,w,y+7],K9?[c.X(K9)-168,m<0?y+6:y-26,c.X(K9),m<0?y+26:y-6]:[w-170,m<0?y+6:y-26,w,m<0?y+26:y-6]])],line=whole?along(c.d):[];
  const lead=[],ev=at9.map(({d,x,y})=>{let out=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${whole?4:2.6}"/>`;if(!whole)return out;const T=`${d.y}세 ${d.tag||(d.k==='up'&&FREE9.includes(B.a.job)?'잘된 날':EVN9[d.k])}`,p=place9(T,x,y,{w,h,done,line,dots:at9});if(!p)return out;done.push(p.box);const [x0,y0,x1,y1]=p.box,nx=Math.max(x0,Math.min(x1,x)),ny=Math.max(y0,Math.min(y1,y));
    if(Math.hypot(nx-x,ny-y)>14)lead.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"/>`);return out+`<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle">${T}</text>`}).join(''),all=lead.join('')+ev,e=q('.ev');if(R.ev!==all){R.ev=all;e.innerHTML=all}}
async function endRecap(){const R=RP;if(!R||R.end)return;R.end=1;R.ready=0;Show.clear();if(!REELON)$('rc')?.classList.add('whole');await Promise.race([makeCard(mine()),nap(4000)]).catch(()=>{});if(RP!==R)return;if(!calm())await openEnv();if(RP!==R)return;stopRecap();Show.end();S.view='';render();top();const m=$('main'),v=document.querySelector('.env');if(REELON&&v){/* 릴스에서는 희게 거치지 않고 봉투 바탕이 바로 걷힌다 */v.animate([{opacity:1},{opacity:0}],{duration:450,delay:60,fill:'both'}).onfinish=()=>v.remove();return}m.classList.add('come');setTimeout(()=>m.classList.remove('come'),700);setTimeout(()=>document.querySelector('.env')?.remove(),60)}

async function openEnv(){document.querySelector('.env')?.remove();const e=document.createElement('div');e.className='env';e.innerHTML=`<p>견적서가 도착했습니다.</p><div class="box"><i class="back"></i><div class="pic"></div><i class="front"></i><i class="flap"></i><button id="open9" aria-label="열어 보기">견적</button></div><small>눌러서 열어 보세요</small>`;$('main').append(e);
  const pic=await Promise.race([makeCard(mine()),nap(6000)]).catch(()=>null);if(pic){const c=document.createElement('canvas');c.width=540;c.height=Math.round(540*pic.height/pic.width);c.getContext('2d').drawImage(pic,0,0,c.width,c.height);e.querySelector('.pic').append(c)}
  await nap(850);/* 앞 장을 넘긴 손짓이 봉투까지 열지 않게 */await new Promise(r=>{e.onclick=r;e.classList.add('ready');if(REELON)setTimeout(r,700)/* 릴스에서는 저절로 열린다 */});e.classList.add('open');await nap(1750);e.classList.add('full');await nap(480)}

let press=null;document.addEventListener('pointerdown',e=>{if(!inRecap()||REELON||!e.target.closest('#rc')||e.target.closest('button'))return;press={x:e.clientX,y:e.clientY,t:performance.now()};RP.hold=1;$('rc').classList.add('held')});
const lift=e=>{if(!press||!RP)return press=null;const d=e.clientX-press.x,t=performance.now()-press.t,R=RP,go=n=>n<0?turn(Math.max(0,R.n-1)):turn(R.n+1);press=null;R.hold=0;$('rc')?.classList.remove('held');if(e.type==='pointercancel')return;const box=$('rc').getBoundingClientRect();if(Math.abs(d)>42)go(d>0?-1:1);else if(t<320&&Math.abs(d)<12)go(e.clientX-box.left<box.width*.33?-1:1)};
document.addEventListener('pointerup',lift);document.addEventListener('pointercancel',lift);document.addEventListener('contextmenu',e=>{if(inRecap())e.preventDefault()});

const same9=()=>S.fr?.shown&&S.fr.a?versus(S.fr,mine()):'';
const result=()=>{const v=mine(),s=same9();return `<h2 class="hid">${v.lead} ${v.big}, ${v.sub}</h2>`+low(`${s?`<p class="vs9">${s}</p>`:''}<button class="go" id="brag">친구에게 보내기</button>${has3d?'<button class="lk9" id="lock">잠금화면 받기</button>':''}<div class="acts"><button id="pic">그림 저장</button>${home9()?'<button id="lnk">링크 보내기</button>':''}<button id="again">다시 고르기</button></div>`,'fin2')};
const NOTE9={home:B=>B.a.mate==='friends'?'셋이 나눈 내 몫입니다.':B.h.m?`보증금과 월세 ${num(B.h.m)}만 원입니다. ${lifeT()}세까지 냅니다.`:B.worth?`지금 집에서 나오는 ${money(B.worth)}은 뺐습니다.`:'집값만 셌습니다. 세금과 이자는 넣지 않았습니다.',wed:()=>'축의금은 언젠가 돌려줘야 해서 빼지 않았습니다.',kids:()=>'18세까지 키우고 대학 등록금과 용돈 4년치입니다.',car:B=>`10년마다 새로 사고 ${B.R}세까지 탑니다.`,life:B=>`${B.R}세까지 한 달에 ${num(B.sum.life/B.W/12)}만 원쯤 씁니다.`,old:B=>`${B.R}세부터 ${lifeT()}세까지입니다. ${opt('old',B.a).t}`,pet:()=>'15년 동안의 사료와 병원비입니다.',job:()=>'첫해에 한 번 냅니다.',mate:B=>`한 달에 ${num(opt('mate',B.a).m)}만 원입니다.`,ex:()=>'은퇴할 때까지입니다.'};
const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const bill=()=>{const B=book(),my=S.got&&S.pay>0&&gauge9('my',B.shown),J=opt('job',B.a),li=(t,v,d='',k='')=>`<div class="li ${k}"><span>${t}</span><b>${v}</b>${d?`<small>${d}</small>`:''}</div>`,L=lines9(B);return `<div class="receipt"><h3>견적서</h3><p class="road">${B.stay?`지금도 앞으로도 ${homeN(B.h)}`:`${homeN(B.h0)}에서 ${toward(homeN(B.h))}`}${EVER()?'. 1,000세까지만 적었습니다.':''}</p>${L.map(([k,,v])=>li(k==='home'?opt('home',B.a).t:k==='kids'?KIDN[B.a.kids]:k==='car'?opt('car',B.a).t:k==='wed'?'결혼식: '+opt('wed',B.a).t:k==='life'?'생활비':k==='old'?'은퇴한 뒤의 생활비':rowName(k,B.a),money(v),NOTE9[k](B))).join('')}${B.stay&&!B.sum.home?li('집값','0원','지금 집에 계속 삽니다.'):!B.sum.home&&B.worth?li('집값','0원',`지금 집에서 나오는 ${money(B.worth)}으로 충분합니다.`):''}${li('합계',money(B.shown),'','sum')}${my?li('지금 내 월급을 1년 모으면',money(S.pay*12),`적어 주신 월 ${num(S.pay)}만 원의 열두 달입니다. 한 푼도 안 쓰고 모을 때입니다.`)+li('그래서',my.n<120?my.sub.split('으로 ')[1]:num(Math.round(my.n/12))+'년',my.year?my.since:'','sum')+li('편의점 월급으로는',num(Math.round(B.years))+'년','2027년 최저임금으로 주 40시간 일하고 받는 월 200만 원으로 셈했습니다.'):li('편의점에서 1년 일하면',money(ALBA*12),'2027년 최저임금으로 주 40시간 일하고 받는 월 200만 원의 열두 달입니다.')+li('그래서',num(Math.round(B.years))+'년',sinceOf(Math.round(B.years)),'sum')}${B.help>1?li(`이 가운데 배우자가 내는 돈`,money(nice(B.help)),'합계에서 빼지 않았습니다.'):''}${li(`이대로 살면 ${lifeT()}세 통장`,bal9(B.bal[B.N]),(J.v==='none'?'이듬해부터 월급 없이 산 결과입니다.':`이듬해부터 ${J.t}${['paint','singer','farmer','toon'].includes(J.v)?'로 버는 돈':' 월급'}(월 ${money(J.p)})을 받으며 산 결과입니다.`)+(my?' 위의 햇수는 지금 내 월급으로 셈한 것입니다.':''))}</div>`};
const HOW=()=>`<details id="src"><summary>이렇게 셈했습니다</summary><ul><li>지금부터 ${lifeT()}세까지 드는 돈을 모두 더했습니다. 전부 오늘 물가입니다.</li><li>이자와 세금은 넣지 않았습니다. 대출을 받으면 실제로는 더 듭니다.</li><li>첫해는 지금 월급, 이듬해부터 고른 일의 월급을 받습니다. 직장인과 공무원은 한 번 승진하고 월급이 30% 오릅니다. 월급은 어림값입니다.</li><li>집은 10년 뒤에 삽니다. 마흔이 넘어 시작하면 그보다 일찍 삽니다. 그때까지 지금 집에 살고 월세도 냅니다.</li><li>아이는 두 해 간격으로 태어납니다. 마흔일곱을 넘기게 되면 간격을 줄이고, 그래도 넘으면 3년 뒤에 입양합니다.</li><li>은퇴 나이까지 3년이 안 남았으면 5년은 더 일한다고 쳤습니다.</li><li>지금 집의 보증금이나 집값은 이사할 때 돌려받는 돈이라 꿈의 집값에서 뺐습니다. 반지하 500만 원, 원룸 1,000만 원, 전세와 내 집은 4억 원으로 치고, 남은 대출은 없다고 봤습니다.</li><li>모아 둔 돈, 배우자가 내는 돈, 국민연금은 통장에 들어오는 돈으로 쳤습니다. 합계에서는 빼지 않았습니다.</li>${EVER()?'<li>영원히는 셀 수가 없어 1,000세까지만 셈했습니다. 사람 배우자는 90세까지 함께 산다고 쳤습니다.</li>':''}<li>편의점 월급은 ${A('https://www.hrsideteam.com/minimum-wage-decision','2027년 최저임금 시급 10,700원')}(월 209시간, 세전 223만 6,300원)에서 세금과 보험료를 떼고 200만 원으로 쳤습니다. 한 푼도 안 쓰고 모을 때의 햇수입니다.</li></ul></details>
<details id="nums"><summary>값을 가져온 곳</summary><ul><li><b>집:</b> 서울 30평대는 전용 84㎡ ${A('https://www.news1.kr/amp/realestate/general/6243571','2026년 2분기 평균')}, 한강과 강남은 이촌동과 대치동 84㎡의 ${A('https://www.clien.net/service/board/park/19226526','1년 실거래 평균')}입니다. 나머지는 국토교통부 실거래 신고를 모은 표에서 봤습니다(2026년 11~12월): ${A('https://www.xn--vj4b13a.com/apt/gyeonggi/hwaseong-dongtan-gu/','신도시 84㎡')}, ${A('https://www.xn--vj4b13a.com/house/seoul/seodaemun-gu/','서울 단독주택')}, ${A('https://www.xn--vj4b13a.com/house/gyeonggi/seongnam-bundang-gu/','판교 단독주택')}, ${A('https://seoulhomes.kr/ko/properties/guide/buying-a-hanok-in-seoul/','북촌')}. 전원주택, 제주, 상가주택, 펜트하우스, 대저택은 거래 몇 건을 보고 잡은 어림값입니다. 바다 밑 집은 ${A('https://www.smithsonianmag.com/innovation/jacques-cousteaus-grandson-wants-to-build-international-space-station-of-the-sea-180975635/','해저 연구 기지를 짓는 값')}, 가상 세계는 ${A('https://www.fz-juelich.de/en/research/research-fields/information/hbp','사람 뇌를 컴퓨터로 흉내 내려던 사업의 예산')}, 화성 집은 ${A('https://www.npr.org/sections/thetwo-way/2016/09/27/495622695/this-afternoon-elon-musk-unveils-his-plan-for-colonizing-mars','한 사람을 화성에 보내는 값으로 거론된 돈')}으로 친 어림값입니다. 지금 집의 전세금과 집값 4억 원은 경기도 전세 평균과 부산 아파트 평균(2026년 11월) 근처입니다.</li><li><b>생활비:</b> 1인 가구 월 175만 7천 원(${A('https://eiec.kdi.re.kr/policy/materialView.do?num=291363','2025년 통계')}), 2인 가구 월 276만 8천 원(${A('https://www.yugacrew.com/crewletter/family-living-cost-2025','2025년 4분기')}).</li><li><b>결혼과 아이:</b> 집을 뺀 결혼 비용 평균 5,912만 원(듀오 2026년 보고서, ${A('https://www.wikitree.co.kr/articles/1155124','보도')}). 18세까지 약 3억 6,500만 원(${A('https://www.fnnews.com/news/202306111830505471','2023년 보도')}). 대학은 ${A('https://www.heraldk.com/article/2026042819000056070','평균 등록금 727만 원')}에 용돈 월 50만 원을 더했습니다.</li><li><b>동물:</b> 강아지 월 13만 5천 원, 고양이 월 9만 2천 원(${A('https://www.khan.co.kr/article/202602121457001/','농식품부 2025년')}), 15년입니다.</li><li><b>노후:</b> 적정 생활비 혼자 198만 원, 부부 298만 원(국민노후보장패널 2024년). 국민연금은 어림한 값입니다.</li><li><b>새로 더한 일:</b> 화가는 ${A('https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pSeq=21689','2024 예술인 실태조사')}의 미술 분야(2023년 연 603만 원), 가수는 ${A('https://www.ytn.co.kr/_ln/0102_202310070815293252','국세청 자료')}에서 상위 1%를 뺀 평균(2021년 연 1,100만 원), 농부는 ${A('https://www.newsis.com/view/NISX20260522_0003640975','2025년 농가경제조사')}의 농업소득(연 1,170만 7,000원), 웹툰 작가는 ${A('https://www.newsis.com/view/NISX20250102_0003018986','2024 웹툰산업 실태조사')}의 평균(연 4,268만 원), 우주비행사는 ${A('https://www.usajobs.gov/job/891970300','나사의 2026년 공고')}(연 16만 4,395달러)입니다.</li><li><b>장래 희망:</b> 초등학생 1위 운동선수, 2위 의사, 3위 크리에이터(${A('https://www.youcandonews.com/news/articleView.html?idxno=11934','교육부 2025년 조사')}).</li><li><b>재는 단위:</b> 군인 월급과 9급 첫 월급은 ${A('https://www.mpm.go.kr/mpm/info/resultPay/bizSalary/2026/','2026년 봉급표')}의 봉급, 중소기업과 대기업은 ${A('https://www.hankyung.com/article/2026022390641','2024년 평균 소득')}, 의사는 ${A('https://biz.sbs.co.kr/amp/article/20000337201','2023년 평균 보수')}, 유튜버는 ${A('https://www.khan.co.kr/article/202602162019001/','상위 1% 평균 수입')}, 회장님은 ${A('https://www.ceoscoredaily.com/page/view/2026041512585510172','10대 그룹 총수 2025년 평균 보수')}입니다. 모두 세금을 떼기 전입니다. 용돈은 ${A('https://www.insight.co.kr/news/526342','2025년 학부모 조사')}, 폐지는 ${A('https://www.etoday.co.kr/news/view/2316158','2023년 복지부 조사')}, 로또는 ${A('https://www.imaeil.com/page/view/2026122522510488758','2025년 1등 평균')}입니다. 김밥, 짜장면, 칼국수는 ${A('https://www.wikitree.co.kr/articles/1185126','2026년 11월 서울 평균')}, 치킨은 ${A('https://ceoscoredaily.com/page/view/2026100815562392484','2026년 10월 보도')}, 컵라면은 ${A('https://www.newsis.com/view/NISX20260724_0003721857','2026년 8월 값')}, 붕어빵은 ${A('https://www.hankyung.com/article/2025112822467','2025년 11월 보도')}, 인형 뽑기는 ${A('https://weekly.khan.co.kr/article/202603160600021','2026년 3월 보도')}, 지하철은 ${A('https://www.hankyung.com/article/202506196359Y','2025년 6월 요금')}, 세뱃돈은 ${A('https://v.daum.net/v/zzGkR9tWR3','2025년 중고등학생이 가장 많이 받은 돈')}, 축의금은 ${A('https://v.daum.net/v/20260516003319431','2026년 5월 조사')}입니다.</li></ul></details>`;
const editor=()=>`<details id="ed"><summary>고른 것 고치기</summary><div class="three-s">${slider('age','지금 나이',20,60,1)}${sliders()}</div><div class="edit"><label for="s-now">지금 집<select id="s-now" data-now="1">${nowList().map(o=>`<option value="${o.v}" ${o.v===S.now?'selected':''}>${o.t}</option>`).join('')}</select></label>${steps().filter(q=>!q.multi&&q.k!=='live').map(q=>`<label for="s-${q.k}">${q.n}<select id="s-${q.k}" data-k="${q.k}">${usable(q).map(o=>`<option value="${q.o.indexOf(o)}" ${o.v===S.a[q.k]?'selected':''}>${o.t}</option>`).join('')}</select></label>`).join('')}</div></details>`;
const credits=()=>`<details id="cr"><summary>사진 출처</summary><div class="roll"><p>사람은 AI(제미나이)로 만든 가상의 인물입니다. 동물, 나무, 로봇은 저작권이 풀린 옛 사진에서 오려 색을 입혔습니다. 글꼴은 Pretendard, 3D는 three.js입니다.</p><ul>${CREDIT.map(([w,t,u,l])=>`<li><b>${w}</b><a href="${u}" target="_blank" rel="noopener">${t}</a><small>${l}</small></li>`).join('')}</ul></div></details>`;
const board=()=>`<section class="w12"><div>${bill()}<div id="crowd9"></div><div class="row re"><button id="replay">리캡 다시 보기</button><button id="any">아무 인생</button></div></div></section>${Crowd.plan()}<section class="w12"><div>${editor()}${HOW()}${credits()}</div></section>${PAY?`<section class="w12"><div>${teaser()}</div></section>`:''}${AD?'<section class="w12 ad9" aria-label="광고"><div id="ad"></div></section>':''}<section class="w12 fine9"><p class="by9"><span>만든 사람</span> <a href="https://olo-g.com/" target="_blank" rel="noopener">오로지게임즈</a> <a href="mailto:happy@olo-g.com">happy@olo-g.com</a></p><p>나오는 사람은 모두 AI로 만든 가상의 인물입니다. 금액과 햇수는 재미로 만든 어림값입니다.</p></section>`;

function head(){const L=asks(),q=steps()[S.step],i=q?L.indexOf(q):-1,n=S.cast?S.cast-1:i+3,N=L.length+3;$('skip2')?.remove();$('hd').hidden=inRecap();$('home').textContent=asking()?'이전':'메뉴';$('prog').innerHTML=asking()?`<i class="seg">${Array.from({length:N},(_,k)=>`<b class="${k<=n?'on':''}"></b>`).join('')}</i>`:'';$('prog').setAttribute('aria-label',asking()?`${N}개 중 ${n+1}번째`:'');
  document.body.className=(fin()?'done':menu()?'play intro'+(FR?' fr':''):'play sim '+(inRecap()?'s-recap':'s-ask'))+(REELON?' reel':'')+(document.body.classList.contains('nite')?' nite':'')}
const store=()=>{if(REELON)return;const v=saved||S;v.ev=EVN;try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
function render(focus){const open=['ed','src','nums','cr'].filter(i=>$(i)?.open);sync();if(!usable(qOf('ret')).some(o=>o.v===S.a.ret))S.a.ret=usable(qOf('ret')).map(o=>o.v).sort((x,y)=>Math.abs(x-S.a.ret)-Math.abs(y-S.a.ret))[0];
  if(S.view==='recap'&&!RP)S.view='';head();$('panel').innerHTML=menu()?intro():inRecap()?recapHtml():fin()?result():ask();$('board').innerHTML=fin()?board():'';$('report').innerHTML=PAY&&fin()&&S.rp?report():'';if(PAY)drawBalance();if(asking()&&(!S.cast||S.cast===3)&&picked()){const o=S.cast?nowHome():opt(curK());$('say').textContent=S.cast?nowSay(o):sayOf(curK(),o)}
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
function sheet(img,url=link9(),lock=null){const e=$('sheet'),f=lock?$('lock'):document.activeElement;sheet.r=lock;e.classList.toggle('inapp',INAPP);e.innerHTML=`${img?`<img alt="${lock?lock.alt:say9()}"><p>그림을 길게 눌러 저장${INAPP?'<small>저장이 안 되면 화면을 캡처해 주십시오.</small>':''}</p>`:''}${url&&!img?'<label for="lk">길게 눌러 복사<input id="lk" readonly></label>':''}<div class="acts">${lock&&hand()?'<button id="locksend">보내기</button>':''}${img&&(!hand()||dl)?'<button id="save">그림 저장</button>':''}${url&&img&&!lock?'<button id="lcopy">링크 복사</button>':''}<button id="shut">닫기</button></div>`;if(img)e.querySelector('img').src=img;if($('lk')){$('lk').value=url;$('lk').select()}e.hidden=false;sheet.from=f;$('shut').focus({preventScroll:true})}

let lock9=null;const LOCKJS='lock.06712bcb.js',loadLock=()=>window.Lock9?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=LOCKJS;s.onload=ok;s.onerror=()=>{s.remove();no()};document.body.append(s)});
async function getLock(){const v=mine(),key=book().key+S.me,e=$('sheet'),id=getLock.id=(getLock.id||0)+1,on=()=>!e.hidden&&getLock.id===id;sheet.from=$('lock');e.classList.toggle('inapp',INAPP);e.innerHTML='<div class="wait9" role="status"><i></i><p>잠금화면을 만드는 중입니다.</p></div><div class="acts"><button id="shut">닫기</button></div>';e.hidden=false;$('shut').focus({preventScroll:true});
  try{if(lock9?.key!==key){lock9=null;await loadLock();await nap(80);if(!on())return;const r=await Lock9.make(v,on);if(!r)return;lock9={key,...r}}if(!on())return;sheet(lock9.url,link9(),{...lock9,alt:lock9.line})}catch(err){console.error(err);if(on()){shut();toast('잠금화면을 만들지 못했습니다')}}}
async function sendLock(r){if(hand()&&await shareTo({files:[r.file],text:[r.line,home9()].filter(Boolean).join('\n')}))return;/* 그림은 이미 떠 있으니 share3를 쓰지 않는다. 쓰면 3초 넘게 보다가 취소했을 때 그림이 닫힌다 */toast('그림을 길게 눌러 저장해 주십시오')}
const shut=()=>{if($('sheet').hidden)return false;$('sheet').hidden=true;$('sheet').innerHTML='';sheet.r=null;sheet.from?.focus?.({preventScroll:true});return true};

const guard=()=>{if(REELON)return;if(!menu()&&!history.state?.in)try{history.pushState({in:1},'')}catch{}};
addEventListener('popstate',()=>{if(shut())return guard();if(menu())return;inRecap()?endRecap():$('home').click();guard()});
addEventListener('hashchange',()=>{if(!menu())return;FR=readLife(location.hash);Show.end();render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shut())return;if(!inRecap()||e.repeat)return;if(e.key==='ArrowRight')turn(RP.n+1);if(e.key==='ArrowLeft')turn(RP.n-1);if(e.key===' '&&!e.target.closest('button')){e.preventDefault();RP.hold=RP.hold?0:1}});
let step9=-1e3;document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset,id=b.id;
  if(id==='snd'){Sound.flip();b.textContent=Sound.on?'음악 끄기':'음악 켜기';return}
  if(id==='unit')return reUnit();if(id==='skip')return endRecap();if(id==='start')return enter();if(id==='any')return anyOne();if(id==='replay')return recap();
  if((id==='home'&&asking()||id==='next')&&e.timeStamp-step9<300)return;/* 빠르게 두 번 누르면 한 장을 못 보고 지나갔다 */if(id==='home'||id==='next')step9=e.timeStamp;
  if(id==='home')return asking()?back():toMenu();
  if(id==='resume'){Show.end();S=saved;saved=null;render();return top()}
  if(id==='next')return next();if(D.sex)return +D.sex===S.me%2?0:meet(S.me^1);if(D.me)return meet(+D.me);if(D.i)return take(+D.i);if(id==='want')return Crowd.want();
  if(id==='again'){Show.end();S={...fresh(),...keepMe(),step:0,cast:1};render();top();return greet()}
  if(id==='brag'||id==='lnk'){if(b.dataset.on)return;b.dataset.on=1;const t=setTimeout(()=>delete b.dataset.on,1500);try{await(id==='brag'?send():sendLink())}finally{clearTimeout(t);delete b.dataset.on}return}
  if(id==='pic'){try{sheet((await readyCard()).url)}catch{toast('그림을 만들지 못했습니다')}return}
  if(id==='lock')return getLock();if(id==='locksend')return sheet.r&&sendLock(sheet.r);if(id==='shut')return shut();if(id==='lcopy')return await copy9(link9())?toast('링크를 복사했습니다'):sheet('',link9());
  if(id==='save'){const r=sheet.r||await readyCard(),name=r.file.name;if(dl)try{await dl.save({filename:name,data:r.file});return}catch{return toast('그림을 길게 눌러 저장해 주십시오')}const l=document.createElement('a');l.href=r.url;l.download=name;l.click();return}
  if(PAY){if(D.keep){S.keep=S.keep===D.keep?'':D.keep;return render(id)}if(id==='openrp'||D.open){S.rp=1;render();return $('report').scrollIntoView({behavior:calm()?'auto':'smooth'})}if(id==='closerp'){S.rp=0;render();return top()}
    if(id==='ics'){const m=$('icsmsg');try{const f=new Blob([icsFile()],{type:'text/calendar'});if(dl)await dl.save({filename:'life-plan.ics',data:f});else{const l=document.createElement('a');l.href=URL.createObjectURL(f);l.download='life-plan.ics';l.click()}m.textContent='파일을 열면 캘린더 앱에 일정이 들어갑니다.'}catch{m.textContent='이 화면에서는 파일을 저장할 수 없습니다.'}return}}});
document.addEventListener('input',e=>{const t=e.target;if(t.type==='range'){S[t.id]=+t.value;if(t.id==='pay')S.got=1;$(t.id+'-o').textContent=val[t.id](S[t.id]);if(t.id==='pay'){$('nopay').checked=!S.pay;S.c={...S.c,work:S.pay?S.c.work==='none'?'emp':S.c.work:'none'}}store()}});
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
  const ok=!!window.THREE&&Scene3D.init($('stage'));no3=!ok;FR=REELON?null:readLife(location.hash);if(ok){Scene3D.watch(()=>Show.place());Scene3D.ongl(onGL)}
  try{render()}catch(e){console.error(e);S=fresh();saved=null;render()}if(ok){Scene3D.onpic(()=>{if(asking())scene()});Scene3D.load().then(()=>{has3d=window.__has3d=true;if(REELON)return reel9();render();setTimeout(more9,5000)})}if(window.early9&&menu())enter()/* 글이 다 오기 전에 누른 단추 */};
hot?.ready?hot.ready(start):start(hot?.data??{});
window.claude?.use?.('downloads').then(d=>{dl=d}).catch(()=>{});
}
