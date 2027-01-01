const groups=[
{key:'hello',name:'소중한 분께',first:1,note:'함께한 날들 덕분에 제 한 해가 참 따뜻했습니다.',message:'한 해가 가기 전에 꼭 전하고 싶었던 인사를 담았습니다. 새해 복 많이 받으세요.'},
{key:'garden',name:'태영아부 선생님들께',first:1,note:'선생님들과 웃으며 나눈 인사들이 오래 남습니다.',message:'선생님들, 12월 달력에 하루를 더 그려 봤어요. 마지막 한 장을 함께 넘겨 주세요. 올 한 해 참 감사했습니다.'},
{key:'light',name:'선한이웃선교팀 여러분께',first:10,note:'함께 걸어온 길에 여러분이 계셔서 든든했습니다.',message:'올 한 해 함께해 주신 여러분께 겨울밤의 별을 선물합니다. 하늘을 살짝 쓸어 보세요. 새해에도 함께 걸어요.'},
{key:'morning',name:'신혼교구 여러분께',first:2,note:'여러분과 소소한 일상을 나눌 수 있어 참 좋았습니다.',message:'올해의 마지막 노을과 새해 첫 햇살을 한 장에 담았습니다. 해를 천천히 움직여 보세요. 새해에도 가정마다 기쁨이 가득하길 기도합니다.'}
];
const months=[
['첫걸음','마음에 오래 품은 일을\n기쁘게 시작할 용기가 생기기를.'],
['온기','추운 날엔 반가운 목소리가\n먼저 안부를 물어 오기를.'],
['새싹','아무 일도 없는 것 같던 자리에\n작은 응답이 고개를 내밀기를.'],
['꽃길','바쁜 날에도 잠깐 걸음을 멈추고\n꽃 한 송이 바라볼 틈이 있기를.'],
['식탁','사랑하는 이들과 마주 앉는 식탁에\n웃음소리가 끊이지 않기를.'],
['쉼','반년을 걸어온 두 발에\n기분 좋은 쉼이 찾아오기를.'],
['소낙비','갑작스러운 비를 만나는 날엔\n우산을 함께 쓸 사람이 곁에 있기를.'],
['그늘','볕이 뜨거운 한낮에도\n주님의 그늘 아래 평안하기를.'],
['편지','기다리던 소식이\n선선한 바람과 함께 도착하기를.'],
['열매','남몰래 애쓴 날들이\n탐스러운 열매로 돌아오기를.'],
['감사','익숙한 하루 속에서도\n감사할 일 하나씩 더 보이기를.'],
['다시, 우리','올해도 함께여서 참 좋았다고\n서로 웃으며 말할 수 있기를.']
];
// title, first lines, actions and closing letter
const books=[null,
{title:'세상에 없던 하루',color:'#512414',image:'winter',verse:[
['한 해가 가기 전에\n드릴 말씀이 있어요.','달력 아랫단을 위로 쓸어 보세요'],
['하루를 더 그렸습니다.','새해 첫 장을 넘겨 보세요'],
['이제 새해를 열어요.','새해 편지 펼치기']],
letter:'달력 한 장을 더 그려서라도\n고맙다는 말을 꼭 전하고 싶었습니다.\n\n여기까지 이끄신 하나님의 은혜에 감사하며\n새해에도 성령 충만한 하루하루 보내시길\n두 손 모아 기도합니다.'},
{title:'마지막 노을, 첫 햇살',color:'#482d48',verse:[
['올해의 마지막 노을을\n함께 바라봐요.','해를 바다 아래로 내려 보세요'],
['오늘까지 지켜 주신 은혜에\n감사하며,','수평선에서 새해 첫 해를 올려 보세요'],
['우리의 새 아침이\n밝았습니다.','첫 햇살에 담은 편지']],
letter:'오늘 저녁 해가 지고 다시 아침이 오듯\n우리가 잠든 사이에도 주님의 사랑은\n한 번도 쉬지 않았겠지요.\n\n첫 햇살이 닿는 집집마다 성령의 기쁨과\n하나님의 평안이 가득하기를 기도합니다.'},
{title:'복을 곱게 싸서',color:'#022930',verse:[
['네 가지 복을 골라\n곱게 담았습니다.','매듭을 오른쪽으로 당겨 보세요'],
['아침마다 가벼운 몸으로\n기분 좋게 눈뜰 복','복을 하나 더 열어 보세요'],
['좋아하는 사람과 한 끼를\n오래오래 나누어 먹을 복','다음 복 풀어 보기'],
['오래 기도한 일이\n좋은 때에 열매 맺을 복','마지막 복 풀어 보기'],
['무엇보다 하나님과\n날마다 더 가까워지는 복','모든 복을 담은 편지']],
letter:'건강히 눈뜬 아침과 마주 앉은 식탁,\n잠들기 전 함께 나눈 짧은 기도까지.\n\n지나온 한 해를 돌아보니 모두 은혜였습니다.\n새해에도 성령 충만한 기쁨이\n평범한 날들 곳곳에 깃들기를 바랍니다.'},
{title:'잠시 시간을 멈췄습니다',color:'#0b1a2b',verse:[
['잠시 시간을\n멈췄습니다.','멈춘 시계를 눌러 보세요'],
['한 해가 가기 전에\n꼭 전하고 싶은 말이 있어요.','한마디 더 듣기'],
['올 한 해 참 애쓰셨어요.\n함께해 주셔서 고맙습니다.','이제 새해를 맞이할까요?'],
['새해 첫 종이\n울립니다.','자정에 쓴 편지']],
letter:'한 해의 끝, 잠시 멈춰 돌아보니\n함께여서 웃었던 순간이 먼저 떠오릅니다.\n\n지나온 시간을 은혜로 채우신 하나님께서\n다가올 시간도 성령으로 충만하게 하시고\n우리의 모든 걸음을 지켜 주시길 기도합니다.'},
{title:'당신에게 보내는 첫눈',color:'#233c64',image:'village',verse:[
['한 해의 끝에서\n그려 본 풍경입니다.','손끝으로 창문을 문질러 보세요'],
['뽀얀 유리창에\n꼭 쓰고 싶었던 한마디.','눈송이에 담은 마음 읽기'],
['오늘 밤엔 마음도\n따뜻이 쉬어 가시길.','창가에 놓인 편지']],
letter:'창가에 불을 하나 밝혀 두고\n늦게 오는 식구를 기다리는 마음으로,\n올 한 해 애쓰신 분들을 떠올립니다.\n\n새해에는 마음 놓고 쉬는 저녁이 많아지고\n성령의 위로와 기쁨이 가득하기를 기도합니다.'},
{title:'은혜로 이어진 한 해',color:'#161b19',verse:[
['한 해의 끝에서\n금실 한 가닥을 찾았어요.','실 끝을 왼쪽으로 당겨 보세요'],
['지나온 날들을 잇고 나니\n은혜라는 말이 남습니다.','실을 당겨 새해를 수놓아 보세요'],
['감사로 한 땀,\n소망으로 또 한 땀.','금실로 수놓은 편지']],
letter:'그때는 미처 알지 못했던 작은 배려가\n한 해를 돌아보는 오늘 유난히 고맙습니다.\n\n우리의 날들을 이어 주신 주님의 은혜가\n새해에도 한결같이 함께하시길,\n성령의 사랑이 더욱 깊어지길 기도합니다.'},
{title:'당신을 위한 불꽃놀이',color:'#101934',verse:[
['오늘 밤, 이 하늘을\n선물합니다.','원하는 곳을 톡, 불꽃을 피워 보세요'],
['감사','다음 불꽃을 피워 보세요'],['건강','다음 불꽃을 피워 보세요'],['사랑','다음 불꽃을 피워 보세요'],['평안','마지막 불꽃을 피워 보세요'],['소망','별빛 아래 편지 읽기']],
letter:'반짝, 하고 웃음이 터지는 순간들이\n새해에는 더 자주 찾아오면 좋겠습니다.\n\n한 해 동안 베풀어 주신 은혜에 감사하며\n우리 안에 성령의 기쁨이 차고 넘치는\n복된 새해가 되기를 기도합니다.'},
{title:'열두 달의 선물',color:'#203a30',verse:[
['새해 첫 선물이\n도착했습니다.','리본을 살며시 당겨 보세요'],
['열두 달에 한 가지씩\n축복을 담았습니다.','새해 편지 읽기']],
letter:'새 달력을 펴고 한 달 한 달을 짚어 가며\n어떤 좋은 일이 기다릴까 생각했습니다.\n\n지난해 우리를 품어 주신 주님께서\n다가올 열두 달도 은혜로 채워 주시고\n성령의 기쁨으로 이끌어 주시기를 바랍니다.'},
{title:'소망을 띄웁니다',color:'#273659',image:'river',verse:[
['올해의 마지막 종이로\n작은 배를 접어 보아요.','종이를 반으로 접어 보세요'],
['감사했던 순간들을\n마음에 곱게 담고,','양쪽 귀퉁이 접기'],
['남은 아쉬움은\n주님께 맡기고,','접은 종이 펼치기'],
['새해의 소망을 실어\n물 위에 띄웁니다.','종이배를 위로 밀어 보세요'],
['어느 물굽이를 만나도\n주님과 함께.','강 건너 도착한 편지']],
letter:'돌아보면 물길이 굽이치는 곳마다\n우리보다 먼저 와 계신 주님을 만났습니다.\n\n한 해를 은혜로 건너게 하신 하나님께서\n새해에도 성령으로 충만하게 하시고\n가야 할 길을 환히 보여 주시길 기도합니다.'},
{title:'365개의 별, 그리고 당신',color:'#0e2048',image:'sanctuary',verse:[
['하루에 별 하나씩,\n한 해를 담았습니다.','밤하늘을 천천히 쓸어 보세요'],
['환하게 웃었던 날도,\n가만히 견뎌 낸 날도.','별빛이 호수에 닿는 순간 보기'],
['한 해의 빛이\n호수에 내려앉았습니다.','새해 첫별을 맞이해요'],
['새해 첫별처럼\n걸음마다 빛이 있기를.','별빛에 담은 편지']],
letter:'환하게 빛나는 날도, 희미하게 남은 날도\n하루하루 모아 보니 모두 은혜였습니다.\n\n우리의 새해 첫날부터 마지막 날까지\n하나님께서 걸음마다 빛을 비춰 주시고\n성령으로 충만하게 하시길 기도합니다.'}
];
const BASE='https://anomi-lcb.github.io/grace-2027-letter/';

;[null,"stationery","coast","fortune","vigil","village","velvet","harbor","parcel","river","sanctuary"].forEach((image,i)=>{if(i)books[i].image=image});

// Each story's manuscript, cue sheet and the pauses between its pictures.
const journeys=[
['pews','아무도 앉지 않은 자리','예배','#f3e7d6','#733c21','#ad7945',[2050,2300,2200],[
 ['아직 불이 꺼진 예배당.\n익숙한 자리가 보입니다.','블라인드를 올려 보세요'],
 ['한 줄기 햇살이\n빈 의자에 앉았습니다.','통로를 따라 걸어가요'],
 ['늘 그 자리에 앉아 계시던\n한 분이 생각났어요.','그분을 위해 기도해요'],
 ['오늘은 제가 그 자리에서\n당신을 위해 기도합니다.','기도를 담은 편지']],
 '예배당 문을 열 때마다 무심코\n눈길이 가는 자리가 있습니다.\n\n새해에도 그 자리에서 함께 찬송하고\n기쁜 소식은 서로 먼저 묻고 싶습니다.'],
['dove','물 위를 날아온 소식','평안','#142c58','#ffe2a0','#bda166',[2250,2250,2600,1700],[
 ['끝없이 물만 보이는 아침,\n작은 창을 엽니다.','비둘기를 날려 보내세요'],
 ['쉴 곳을 찾지 못한 새가\n다시 돌아왔습니다.','이레 뒤 다시 날려 보세요'],
 ['저기, 물 위로 드러난\n나뭇가지 하나.','푸른 잎을 물고 돌아와요'],
 ['부리에 물고 온 잎 하나로\n땅이 가까운 걸 알았습니다.','저녁 하늘을 펼쳐 보세요'],
 ['긴 기다림 끝에 찾아온\n작은 평안을 건넵니다.','잎사귀에 담은 안부']],
 '기다리던 소식이 더딘 날에는\n제가 더 자주 안부를 묻겠습니다.\n\n새해엔 작은 잎사귀 같은 소식 하나가\n마음 놓고 웃는 날의 시작이 되기를요.'],
['meadow','한 걸음씩, 저 나무까지','동행','#f5f0d9','#254529','#768348',[3000,3050,3650,3350],[
 ['작은 양 한 마리가\n언덕 아래서 귀를 세웁니다.','첫 굽이를 올라가요'],
 ['길이 오른쪽으로 휘더니\n다시 왼쪽으로 이어집니다.','들꽃을 지나가요'],
 ['어디선가 익숙한 목소리.\n다시 걸을 힘이 납니다.','긴 오르막을 함께 걸어요'],
 ['마지막 굽이 너머로\n나무 그늘이 보입니다.','정상까지 한 걸음 더'],
 ['돌고 돌아온 그 자리에서\n목자의 음성이 들립니다.','나무 아래 놓인 편지']],
 '길이 휘어질 때마다 어디로 가는지\n알 수 없었던 날도 있었지요.\n\n새해에도 우리 걸음에 맞춰 주시는\n선한 목자의 음성에 귀 기울여 봅니다.'],
['seedbed','겨자씨 하나의 그늘','소망','#e8eddb','#314c32','#957339',[1850,2200,2600,2400],[
 ['손바닥을 펴 보세요.\n겨자씨 한 알이 있습니다.','흙에 씨앗을 심어 주세요'],
 ['눈에 보이는 건\n여전히 흙뿐입니다.','첫 빗방울을 내려 주세요'],
 ['젖은 흙을 살짝 밀어 올린\n연두색 떡잎 두 장.','햇볕을 쬐어 주세요'],
 ['작은 잎 사이로\n새들이 앉을 가지가 뻗습니다.','가지에 찾아온 손님 보기'],
 ['새들이 쉬어 갈 그늘이\n그 한 알 속에 있었습니다.','그늘에서 읽는 편지']],
 '내어 주신 시간과 다정한 말 한마디가\n누군가에겐 쉬어 갈 그늘이었습니다.\n\n새해에도 우리 안의 작은 믿음을\n주님께서 기쁘게 키워 주시길 빕니다.'],
['porcelain','흙에서 달항아리까지','소망','#ecede1','#305143','#8e754b',[3100,2400,2800,3200],[
 ['물레 한가운데\n흙 한 덩이를 올려놓습니다.','물레를 돌려 보세요'],
 ['손끝이 지나간 자리에\n둥근 어깨와 빈 속이 생겼어요.','가마에 불을 지펴요'],
 ['장작이 타닥이며\n주홍빛 불길이 오릅니다.','불길을 키워 구워요'],
 ['가장 뜨거운 시간을 지나\n유약이 맑아집니다.','식은 가마를 열어 보세요'],
 ['어느새 흙이 달을 닮아\n봄 한 가지를 품었습니다.','달항아리 곁의 편지']],
 '서둘러 모양을 내고 싶었던 날에도\n주님은 천천히 저를 빚어 주셨습니다.\n\n새해에는 우리 마음에 여백이 생겨\n한 사람의 이야기를 담을 수 있기를요.'],
['pages','책갈피가 머문 곳','예배','#30251d','#ffdfb0','#ca9c5e',[1500,2150,1950],[
 ['한 해 동안 여러 번\n펼쳐 보았던 책입니다.','성경을 펼쳐 보세요'],
 ['어려운 날마다 다시 찾던\n그 페이지로 갑니다.','종이를 한 장 넘겨요'],
 ['말씀 한 줄에 마음이 머물러\n잠깐 읽기를 멈춥니다.','잎사귀를 책갈피로 놓아요'],
 ['내일 아침에도 여기서\n다시 시작할 수 있도록.','책 사이의 편지']],
 '새해 첫날 아침, 성경을 펼칠 때\n한 구절이 오래 곁에 머물면 좋겠습니다.\n\n바쁜 하루 중에도 그 말씀이 떠올라\n한 번 더 사랑할 힘이 되기를 기도합니다.'],
['threads','골목을 건너간 안부','감사','#122d37','#ffe8bd','#d6a45b',[1600,1950,2050,2400],[
 ['실로 수놓은 마을에\n해가 저물었습니다.','첫 번째 집에 불을 켜요'],
 ['늦게 오는 이를 위해\n작은 창 하나가 밝아집니다.','건넛집에 안부를 전해요'],
 ['그 마음을 이어받아\n옆집도 등을 켭니다.','금실로 골목을 이어요'],
 ['한 땀, 또 한 땀.\n집과 집이 이어졌어요.','언덕 위 교회까지 이어요'],
 ['서로를 기다려 준 마음이\n온 마을을 밝혔습니다.','마을에서 온 연하장']],
 '“잘 들어가셨어요?” 그 짧은 안부에\n참 많이 위로받던 밤이 있었습니다.\n\n새해에는 제 쪽에서 먼저 묻겠습니다.\n오늘 하루는 어떠셨는지요.'],
['bloom','수고한 두 손에, 백합','평안','#f8ede6','#722536','#ae775d',[1900,2550,2000],[
 ['한 해 동안 수고한 두 손을\n잠깐 비워 두실래요?','꽃봉오리에 이슬을 얹어요'],
 ['봉오리 끝에 맺힌 이슬이\n줄기를 타고 내려갑니다.','백합이 피는 순간 보기'],
 ['안쪽부터 한 잎씩,\n조심스레 향기를 엽니다.','꽃 세 송이를 묶어 주세요'],
 ['고맙다는 말을 대신해\n두 손에 꽃을 올려 드립니다.','꽃과 함께 온 편지']],
 '늘 무언가를 챙겨 주시던 그 손에\n오늘은 제가 꽃을 건네고 싶습니다.\n\n들의 백합을 입히시는 하나님 안에서\n새해엔 자주 숨을 돌리시면 좋겠습니다.'],
['keeper','항구로 돌아오는 밤','동행','#112f43','#ffdfaf','#e09b5e',[2050,2400,3250,2500],[
 ['어두운 바다에 작은 배가\n방향을 잃었습니다.','등대 불을 켜 주세요'],
 ['빛이 수평선을 훑다가\n하얀 돛을 찾아냅니다.','뱃머리를 돌려 주세요'],
 ['파도를 비스듬히 가르며\n빛을 따라 나아갑니다.','바위 곁을 지나가요'],
 ['바람이 잦아들고\n뭍의 냄새가 납니다.','항구에 닻을 내려요'],
 ['배가 무사히 돌아온 밤.\n이제 마음을 놓습니다.','항구에 닿은 편지']],
 '마음이 흔들리던 날 곁을 지켜 주셔서\n제가 돌아올 방향을 찾을 수 있었습니다.\n\n새해에도 길을 비추시는 주님을 따라\n우리 서로의 무사한 귀가를 기도해요.'],
['window','창문에 남긴 하트','평안','#10202e','#ffd598','#cc945c',[1500,1900,2350],[
 ['서리가 내려앉은 유리창에\n손을 가만히 대 봅니다.','창가의 등을 밝혀요'],
 ['언 손을 녹이다가\n문득 장난기가 났습니다.','창문에 하트를 그려요'],
 ['유리 너머로 이제야 보이는\n반가운 불빛 하나.','커튼을 열어 보세요'],
 ['오늘도 잘 오셨어요.\n이제 따뜻하게 쉬세요.','창가에 두고 간 편지']],
 '집으로 돌아오는 길이 유난히 멀게\n느껴지는 날이 있었을 거예요.\n\n새해에는 문을 여는 순간마다\n주님의 평안이 먼저 마중 나오길 빕니다.'],
['spring','꽃잎 한 장의 여행','소망','#f8efe8','#883f54','#bb817b',[2100,2600,3000,2900],[
 ['겨울을 건너온 가지에\n첫 꽃이 피었습니다.','봄바람을 불러요'],
 ['멀리서 날아온 꽃잎 하나가\n시냇물에 내려앉습니다.','꽃잎을 물에 띄워요'],
 ['개울이 크게 휘는 곳마다\n물살이 꽃잎을 돌려줍니다.','물굽이를 돌아가요'],
 ['작은 물결이 닿는 곳에\n분홍빛이 번져 갑니다.','강가에 봄을 펼쳐요'],
 ['한 장 먼저 봄을 보내요.\n기다리는 마음에 닿도록.','꽃잎이 전하는 편지']],
 '먼저 피어난 꽃을 보면 그 소식을\n전해 주고 싶은 사람이 있습니다.\n\n새해에는 기다리시던 기쁜 소식이\n꼭 찾아오길 저도 함께 기도하겠습니다.'],
['gardenview','빗장을 여는 아침','소망','#f4e7d4','#853f25','#b87844',[1550,2350,2500],[
 ['묵은해 마지막 밤,\n대문에 빗장을 걸었습니다.','나무 빗장을 빼 보세요'],
 ['문틈으로 스며드는 빛.\n새해가 벌써 와 있습니다.','두 짝 문을 활짝 열어요'],
 ['마당을 가로질러\n징검돌이 이어집니다.','첫 돌을 디뎌 보세요'],
 ['내가 문을 열기도 전에\n주님은 길을 내고 계셨어요.','마당에서 만난 새해 인사']],
 '새해라는 말 앞에 설렘보다 걱정이\n앞설 때도 있지요. 저도 그렇습니다.\n\n오늘 디딜 한 걸음만큼 주님을 믿고\n나란히 걸어가면 좋겠습니다.'],
['loaves','한 사람 더 앉을 자리','감사','#efe6d2','#5b3e20','#a1773b',[1750,1700,2350,1800],[
 ['작은 식탁을 차리다가\n한 분이 생각났습니다.','따뜻한 빵을 꺼내요'],
 ['빵은 딱 한 덩이.\n접시는 하나 더 있습니다.','빵을 둘로 나눠요'],
 ['바삭한 껍질 사이로\n따뜻한 김이 올라옵니다.','접시 하나를 더 놓아요'],
 ['혼자 먹기엔 많았는데\n둘이 먹기엔 꼭 맞습니다.','맞은편에 한 조각 건네요'],
 ['그동안 미뤄 둔 말 한마디.\n새해엔 꼭 같이 밥 먹어요.','식탁에 놓인 초대장']],
 '언제 한 번 보자는 인사를 이번에는\n날짜를 정해 건네고 싶습니다.\n\n우리에게 일용할 양식을 주시는 주님께\n둘러앉아 웃을 자리도 구해 봅니다.'],
['dawn','새해를 그리는 세 번의 붓질','감사','#f5efdf','#833529','#957238',[2150,2200,2100,2250],[
 ['아무것도 쓰지 않은 한지에\n먹을 조금 묻힙니다.','옅은 먹으로 먼 산을 그려요'],
 ['먼저 흐릿한 산 하나.\n지나온 날들이 떠오릅니다.','진한 먹으로 바위를 그려요'],
 ['모진 바람을 견딘 바위에\n소나무가 뿌리를 내립니다.','솔가지를 뻗어 주세요'],
 ['여백으로 남겨 둔 하늘에\n한 가지 색만 더하려 합니다.','붉은 해를 찍어 보세요'],
 ['새해 첫 아침을\n함께 그려 주셔서 고맙습니다.','그림 아래 적은 마음']],
 '다 그리지 않아도 아름다운 산수화처럼\n우리 날에도 여백이 있으면 좋겠습니다.\n\n새해 첫 아침, 조용히 주님을 부르며\n그 고요함을 함께 누리길 소망합니다.'],
["cosmos","새해 첫 기차","동행","#142537","#fce6ba","#d7a759",[0,0,0,0],[["한 해의 마지막 밤,\n기차에 못다 한 인사를 실었어요.","기차에 불을 밝혀요"],["덜컹, 바퀴가 구르고\n창마다 따뜻한 불이 켜집니다.","눈 덮인 다리를 건너요"],["다리 끝, 긴 터널 안에\n작은 등불이 줄지어 있습니다.","작은 불빛을 따라가요"],["터널을 빠져나오니\n산등성이에 아침이 와 있습니다.","새해 첫 역에 내려요"],["2027년 첫 정거장입니다.\n올해도 함께 가요.","도착한 편지 읽기"]],"“도착하면 연락해요.”\n먼 길을 떠날 때 들은 이 한마디가\n집에 닿을 때까지 참 든든했습니다.\n\n새해엔 제가 먼저 안부를 물을게요.\n어느 길에서나 주님이 동행하시고\n성령의 기쁨이 가득하시길 기도합니다."]

];
for(const [image,title,theme,stock,ink,foil,timing,verse,letter] of journeys)books.push({image,title,theme,stock,ink,foil,timing,verse,letter,color:ink.startsWith('#f')?stock:'#20282b'});
;['','감사','소망','평안','감사','평안','감사','소망','소망','동행','동행'].forEach((theme,i)=>{if(i)books[i].theme=theme})

const firstWords9=[
 '한 해의 마지막 예배를 앞두고 잠시 앉았습니다.',
 '올해도 오래 기다린 일이 있으셨지요.',
 '한 해 동안 참 먼 길을 걸어오셨습니다.',
 '작은 일이라며 웃어넘기시던 마음을 기억합니다.',
 '오늘은 흙을 다루는 손을 오래 바라봅니다.',
 '새 달력 곁에 성경 한 권을 펼쳐 둡니다.',
 '하루를 마칠 때면 생각나는 말이 있어요.',
 '올해도 그 손이 참 바빴지요.',
 '바다에서 길을 찾는 배를 보며 생각했습니다.',
 '불을 켜 두고 기다리는 마음으로 인사드립니다.',
 '겨울 한가운데서 봄 이야기를 먼저 꺼냅니다.',
 '이제 새해의 문 앞에 함께 섰습니다.',
 '여쭤보고 싶은 게 하나 있습니다.',
 '새해엔 하루를 조금 느리게 시작해 보려 합니다.',
 '새해 첫 안부를 띄웁니다.'
];
function note9(k,recipient){
 return k>10&&(recipient.key==='hello'||recipient.fullName)?firstWords9[k-11]:recipient.note
}

// Only differences from the printed edition travel with the recipient link.
Object.assign(books[11],{"timing":[2600,4367,2500]});
Object.assign(books[12],{"timing":[4133,3100,3667,3100],"verse":[["끝없이 물만 보이던 날,\n노아가 비둘기를 보냈습니다.","먼바다를 돌아봐요"],["발붙일 곳을 찾지 못한 새가\n빈 부리로 돌아왔습니다.","이레 뒤 다시 날려 보세요"],["이번엔 물 위로\n연둣빛 잎이 보입니다.","가지에 다가가 보세요"],["부리에 물고 온 잎 하나.\n물이 줄었다는 소식입니다.","비둘기를 따라가요"],["긴 기다림 끝에 찾아온\n작은 평안을 건넵니다.","잎사귀에 담은 안부"]]});
Object.assign(books[13],{"timing":[4333,4833,4533,3967],"verse":[["언덕 아래서 올려다보니\n저 나무가 참 멀어 보입니다.","첫 굽이를 올라가요"],["한 굽이 돌고 나니\n발치에 들꽃이 한가득입니다.","들꽃 사이를 걸어요"],["잠깐, 누가 부르나 봐요.\n작은 귀가 쫑긋합니다.","귀 기울여 따라가요"],["이제 한 굽이만 더 돌면\n저 나무 그늘에 닿겠네요.","나무 그늘로 가요"],["먼 길을 함께 걸어오신\n목자의 음성입니다.","나무 아래 놓인 편지"]],"letter":"돌아가는 길이라 생각했는데\n그 길에서만 만난 들꽃도 있었지요.\n\n새해에도 내 이름을 불러 주시는\n선한 목자의 음성을 따라\n한 걸음씩 함께 걸어요."});
Object.assign(books[14],{"timing":[3067,4033,5933,4700],"verse":[["작은 겨자씨 한 알이\n흙 위에서 비를 기다립니다.","첫 빗방울을 내려 주세요"],["젖은 씨껍질이 갈라지고\n하얀 뿌리가 흙을 더듬습니다.","새싹을 만나 보세요"],["고개를 든 연둣빛 떡잎 둘이\n아침 햇살을 받습니다.","햇살을 조금 더 건네요"],["어느새 노란 꽃이 피고\n가지마다 자리가 생겼습니다.","누가 찾아올까요?"],["두 마리가 쉬어 갈 그늘이\n그 작은 한 알에 있었습니다.","그늘에서 읽는 편지"]]});
Object.assign(books[15],{"timing":[4967,3733,3700,5233],"verse":[["새해를 앞두고 물레 위에\n흙 한 덩이를 올려놓습니다.","물레를 돌려 보세요"],["흙이 둥근 어깨를 펴고\n무언가 담을 자리를 냅니다.","가마에 불을 지펴요"],["장작에 불이 옮겨붙고\n흙빛이 붉게 달아오릅니다.","불길을 키워 구워요"],["이제 불을 거두고\n천천히 식을 때를 기다립니다.","가마를 열어 보세요"],["흙이 달을 닮았습니다.\n그 품에 벌써 봄이 왔네요.","달항아리 곁의 편지"]]});
Object.assign(books[16],{"timing":[4367,5433,4200],"verse":[["한 해를 보내며 다시 꺼낸\n손때 묻은 성경 한 권.","성경을 펼쳐 보세요"],["오가는 길이 고단한 날마다\n다시 찾던 말씀이 있습니다.","한 장을 넘겨요"],["새해에 걸으실 모든 길에\n이 말씀을 가만히 얹습니다.","잎사귀로 자리를 표시해요"],["내일 아침에도 여기서\n다시 시작할 수 있도록.","책 사이의 편지"]],"letter":"집을 나서는 아침마다, 또 무사히\n돌아와 현관 불을 켜는 저녁마다\n이 말씀이 문득 떠오르면 좋겠습니다.\n\n새해에도 주님께서 오가는 모든 길에\n늘 함께하시기를 기도합니다."});
Object.assign(books[17],{"timing":[3167,3400,5267,4400],"verse":[["한 해의 마지막 저녁,\n문득 누가 생각나세요?","첫 집에 안부를 전해요"],["“집에는 잘 들어가셨어요?”\n작은 창이 환해집니다.","건너편 집에도 전해요"],["“그럼요. 덕분에요.”\n건넛집에서도 답이 옵니다.","윗집으로 불씨를 보내요"],["한 집, 또 한 집.\n안부가 골목을 건너갑니다.","언덕 위 교회까지 가요"],["이제 골목 끝까지\n돌아올 길이 환합니다.","마을에서 온 편지"]]});
Object.assign(books[18],{"timing":[3533,5933,5267],"verse":[["한 해 동안 수고한 두 손을\n잠깐 비워 두실래요?","봉오리에 이슬을 얹어요"],["이슬 한 방울의 무게에도\n잎은 살며시 고개를 숙입니다.","백합이 피는 걸 지켜봐요"],["한 송이가 활짝 피는 동안\n곁에 또 두 송이가 맺혔네요.","두 송이도 피워 볼까요?"],["고맙다는 말을 대신해\n두 손에 꽃을 올려 드립니다.","꽃과 함께 온 편지"]]});
Object.assign(books[19],{"timing":[4233,3733,5300,4867],"verse":[["해가 저물고 작은 배 한 척이\n항구를 찾아옵니다.","등대 불을 켜 주세요"],["수평선을 훑던 빛이\n하얀 돛에 닿았습니다.","뱃머리를 돌려 주세요"],["출렁이는 물길 끝에\n불 켜진 집들이 보입니다.","방파제 안으로 들어가요"],["바람이 잦아들고\n뭍의 냄새가 납니다.","돛을 내리고 배를 대요"],["배가 무사히 돌아온 밤.\n이제 마음을 놓습니다.","항구에 닿은 편지"]]});
Object.assign(books[20],{"timing":[3500,4800,4100],"verse":[["유리창에 하얗게\n입김을 불어 보았습니다.","창가의 등을 밝혀요"],["언 손을 녹이다가\n문득 장난기가 났습니다.","손끝으로 하트를 그려요"],["손끝이 지나간 자리 너머\n반가운 불빛이 보입니다.","커튼을 열어 보세요"],["오늘도 잘 오셨어요.\n이제 따뜻하게 쉬세요.","창가에 두고 간 편지"]]});
Object.assign(books[21],{"timing":[5033,4467,4867,6133],"verse":[["겨울을 건너온 가지에\n첫 꽃이 피었습니다.","봄바람을 불러요"],["바람에 실려 온 꽃잎이\n물 위에 살며시 앉았습니다.","꽃잎을 따라가요"],["물살이 바뀔 때마다\n꽃잎도 사뿐히 몸을 돌립니다.","다음 물굽이로 가요"],["어느새 꽃잎 하나둘이\n같은 길을 떠납니다.","개울 너머를 바라봐요"],["한 장 먼저 봄을 보내요.\n기다리는 마음에 닿도록.","꽃잎이 전하는 편지"]]});
Object.assign(books[22],{"timing":[3300,4500,4700]});
Object.assign(books[23],{"timing":[3433,4733,4100,5400]});
Object.assign(books[24],{"timing":[6167,4600,5767,4867]});
Object.assign(books[25],{"timing":[5467,5800,6833,4733],"title":"새해 첫 기차","theme":"동행","stock":"#142537","ink":"#fce6ba","foil":"#d7a759","color":"#132539","verse":[["한 해의 마지막 밤,\n기차에 못다 한 인사를 실었어요.","기차에 불을 밝혀요"],["덜컹, 바퀴가 구르고\n창마다 따뜻한 불이 켜집니다.","눈 덮인 다리를 건너요"],["다리 끝, 긴 터널 안에\n작은 등불이 줄지어 있습니다.","작은 불빛을 따라가요"],["터널을 빠져나오니\n산등성이에 아침이 와 있습니다.","새해 첫 역에 내려요"],["2027년 첫 정거장입니다.\n올해도 함께 가요.","도착한 편지 읽기"]],"letter":"“도착하면 연락해요.”\n먼 길을 떠날 때 들은 이 한마디가\n집에 닿을 때까지 참 든든했습니다.\n\n새해엔 제가 먼저 안부를 물을게요.\n어느 길에서나 주님이 동행하시고\n성령의 기쁨이 가득하시길 기도합니다."});
const manuscripts=books.map(b=>b?{verse:b.verse.map(pair=>pair.slice()),letter:b.letter}:null);
const changes=new Map(),closing9='새해 복 많이 받으세요';
function safeWords(text,limit){
 return typeof text==='string'?Array.from(text.replace(/[\r\u0000-\u0009\u000B-\u001F\u007F\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,limit).join(''):''
}
function rewrite9(k,delta){
 if(!Number.isInteger(k)||k<1||k>=books.length||!Array.isArray(delta))return;
 const b=books[k],src=manuscripts[k],d=[];
 function field(i,fallback,limit,lines=1){
  let s=safeWords(delta[i],limit).split('\n').slice(0,lines).join('\n');
  if(s&&s!==fallback)d[i]=s;return s||fallback
 }
 b.intro=field(0,'',60,2);b.letter=field(1,src.letter,320,18);b.closing=field(2,closing9,32);
 b.verse=src.verse.map((v,j)=>[field(3+j*2,v[0],38,2),field(4+j*2,v[1],24)]);
 if(d.length)changes.set(k,d);else changes.delete(k)
}
// Version 1 letter fragments. Keep this alphabet fixed: older links depend on it.
// Most Korean syllables used in the greetings need one byte, the rest two.
// Link fragments stay client-side on Pages. They are compact, not encrypted.
const letterPacket=(()=>{
 const alphabet='다이을니요에가해한기지를습도하어은보는새아고마리주나시로세의께서길오그사님들음편날으불려늘올함합있돌자첫저안게꽃라물만내더었성두제았집히던작여신바무걸위겨우담건소빛분먼입따장전까수식온복워끝러부잎달말며령살선간문피혜모열침든겠과막래좋놓인생싶손당때창했실찾면루득켜네밤엔배너천둘꼭감쉬닿쁨평눈람먹웃떠디참셨울립구난별귀'+
  ' []",.\\:!?0123456789abcdefghijklmnopqrstuvwxyz\'~…“”';
 const codes=new Map(Array.from(alphabet,(s,i)=>[s.charCodeAt(0),i]));
 const maxBytes=6144;
 function encode(s){
  const out=[];
  for(let i=0;i<s.length;i++){
   const n=s.charCodeAt(i),c=codes.get(n);
   if(c!==undefined)out.push(c);
   else if(n>=0xac00&&n<=0xd7a3)out.push(211+((n-0xac00)>>8),n&255);
   else out.push(255,n>>8,n&255)
  }
  return Uint8Array.from(out)
 }
 function decode(bytes){
  let s='';
  for(let i=0;i<bytes.length;){
   const c=bytes[i++];
   if(c<alphabet.length)s+=alphabet[c];
   else if(c===255&&i+1<bytes.length)s+=String.fromCharCode((bytes[i++]<<8)|bytes[i++]);
   else if(c>=211&&c<=254&&i<bytes.length)s+=String.fromCharCode(0xac00+((c-211)<<8)+bytes[i++]);
   else throw Error('Incomplete character')
  }
  return s
 }
 // Check for broken or truncated pasted links before applying any edit.
 function check(bytes){
  let a=1,b=0;
  for(let i=0;i<bytes.length;i++){a=(a+bytes[i])%255;b=(b+a)%255}
  return (a<<8)|b
 }
 function pack(data){
  const json=JSON.stringify(data),src=encode(json);
  let bytes=src,mode=0;
  if(typeof letterDeflate!=='undefined'){
   const compact=letterDeflate.pack(src,{level:8,mem:5});
   if(compact.length<bytes.length){bytes=compact;mode=1}
   if(src.length>json.length*1.65){
    const word=new Uint8Array(json.length*2);
    for(let i=0;i<json.length;i++){const n=json.charCodeAt(i);word[2*i]=n&255;word[2*i+1]=n>>8}
    if(word.length<bytes.length){bytes=word;mode=2}
    const compressed=letterDeflate.pack(word,{level:8,mem:5});
    if(compressed.length<bytes.length){bytes=compressed;mode=3}
   }
  }
  const sum=check(bytes);
  return '#z='+btoa(String.fromCharCode(mode,sum>>8,sum&255,...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
 }
 function unpack(hash){
  const m=/^#([ez])=([A-Za-z0-9_-]{2,5600})(?:[?&].*)?$/.exec(hash);
  if(!m)throw Error('Bad letter fragment');
  const bin=atob(m[2].replace(/-/g,'+').replace(/_/g,'/'));
  const raw=Uint8Array.from(bin,ch=>ch.charCodeAt(0));
  if(m[1]==='e')return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
  const mode=raw[0],bytes=raw.subarray(3);
  if(mode>3||!bytes.length||check(bytes)!==((raw[1]<<8)|raw[2]))throw Error('Damaged link');
  const data=mode&1?letterDeflate.unpack(bytes,{out:new Uint8Array(maxBytes+1)}):bytes;
  if(data.length>maxBytes||((mode&2)&&data.length%2))throw Error('Invalid letter size');
  let s='';
  if(mode&2){for(let i=0;i<data.length;i+=2)s+=String.fromCharCode(data[i]+(data[i+1]<<8))}
  else s=decode(data);
  return JSON.parse(s)
 }
 return {pack,unpack}
})();
function messageTail(k,params){
 if(!changes.has(k))return '';
 return letterPacket.pack([k,params.get('to'),params.get('from'),params.get('tlen'),...changes.get(k)])
}
function letterWords(k,recipient,sign){
 const b=books[k];return [recipient.name,b.intro||note9(k,recipient),b.letter,b.closing||closing9,sign].join('\n')
}
// Unpack new and pre-2027 #e= links without changing the open document.
function parseLetterLink(url,idx){
 const params=new URLSearchParams(url.search),hash=url.hash;
 if(!hash||!/^#[ez]=/.test(hash))return {params,diff:[]};
 const received=letterPacket.unpack(hash);
 if(!Array.isArray(received)||received[0]!==idx||!books[idx])throw Error('Wrong letter');
 const v1=hash.startsWith('#z='),diff=received.slice(v1?4:1);
 if(v1)for(const [i,key] of ['to','from','tlen'].entries()){
  const value=received[i+1];
  if(value==null)params.delete(key);
  else if(typeof value==='string')params.set(key,value);
  else throw Error('Invalid name')
 }
 if(!diff.length||diff.length>3+books[idx].verse.length*2||diff.some(v=>v!=null&&typeof v!=='string'))throw Error('Invalid fields');
 return {params,diff}
}
function currentLetterParams(){
 const params=new URLSearchParams(location.search);
 if(!/^#[ez]=/.test(location.hash))return params;
 try{
  const idx=Number(document.body.dataset.n||params.get('card'));
  const parsed=parseLetterLink(location,idx);
  rewrite9(idx,parsed.diff);return parsed.params
 }catch{
  const warning=document.createElement('div');
  warning.setAttribute('role','alert');
  warning.style.cssText='position:fixed;z-index:9999;inset:0 0 auto 0;padding:18px 20px;background:#fff7df;color:#463d31;text-align:center;font:15px/1.55 system-ui;word-break:keep-all';
  warning.textContent='수정한 편지를 불러오지 못했어요. 링크 전체를 다시 열어 주세요. 아래에는 기본 편지가 표시됩니다.';
  document.body.append(warning);
  return params
 }
}

function tidyName(v,limit=24){return Array.from((v||'').replace(/[\u0000-\u001F\u007F\u202a-\u202e\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim()).slice(0,limit).join('')}
function recipientLine(raw,group){
 const h=tidyName(raw,18).replace(/\s+께$/,'께').replace(/\s+님(?=께?$)/,'님');
 if(!h)return group.name;
 if(/(께|에게)$/.test(h))return h;
 return h+(/(님|여러분|가족|님들)$/.test(h)?'께':'님께')
}
function address(group,raw){
 const a=tidyName(raw,18);
 return {...group,name:recipientLine(a,group),note:a?groups[0].note:group.note,fullName:a}
}
function routeCard(group,num){return (group.key==='hello'?'':group.key+'/')+(num===group.first?'':'card-'+num+'/')}
function makeLink(group,num,sign,who,length=null){
 let q=new URLSearchParams();
 if(tidyName(who,18))q.set('to',tidyName(who,18));
 // Explicitly store even an empty signature. Only older cards lacked this field.
 q.set('from',tidyName(sign,32));
 if(sign&&length!=null&&/^(?:[0-9]|10)$/.test(String(length)))q.set('tlen',String(length));
 const base=BASE+routeCard(group,num);
 if(changes.has(num))return base+'?v=21'+messageTail(num,q);
 return base+(q.toString()?'?'+q.toString().replaceAll('+','%20'):'')
}
function studioLink(url,group,num){
 const link=new URL(url),studio=new URL('send/',BASE);
 studio.search=link.search;studio.searchParams.set('v','23');studio.searchParams.set('card',num);studio.searchParams.set('group',group.key);
 studio.hash=link.hash;return studio.pathname+studio.search+studio.hash
}
function messageFor(group,num,who,signature,url){
 const person=tidyName(who,18);
 let line=person?recipientLine(person,group)+'\n한 해 동안 함께해 주셔서 감사합니다. 새해에 주님의 평안과 기쁨이 가득하시기를 기도하며, 작은 편지를 보냅니다.':group.first===num?group.message:(group.key==='hello'?'':group.name+'\n')+'올 한 해 참 감사했습니다. 새해에도 주님의 은혜가 가득하시기를 기도하며, 작은 편지를 보냅니다.';
 return line+'\n\n'+url+(signature?'\n\n'+signature:'')
}
function shareCover(group,num){return 'og/letter-'+groups.findIndex(k=>k.key===group.key)+'-'+num+'.jpg'+(num>10?'?v=14':'')}
