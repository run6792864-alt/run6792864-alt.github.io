/* 칼로리 노트 (2026-12-17 트레이너 "이 식단 기능 추가해줘" — claude 아티팩트 '칼로리 노트'를 PT 노트 식단 탭에 옮김)
   - 회원 폰: 끼니별 음식 기록(검색 DB·내 음식·직접 입력), 운동 소비, 물, 최근 7일, 목표 칼로리 계산. 기록은 이 폰(localStorage ptnote:<주소>:kcal)에 저장.
   - 선생님이 볼 수 있게 최근 14일 요약만 창고 mw:<주소>:kcal = { g:목표kcal, d:{ "YYYY-MM-DD":[kcal,탄,단,지,물ml,운동kcal] }, at } 로 보냄 (재배포 필요 없음).
   - 선생님 폰(COACH_MODE)에서는 회원 기록 대신 창고 요약을 보기 전용으로 보여 줌.
   - 아티팩트의 AI 텍스트·사진 계산은 이 사이트(깃허브)에서는 쓸 수 없어서 뺌. */
(function () {
  "use strict";
  var FOODS = [
 ["쌀밥","1공기 (210g)",315,68,6,0.6,"밥/면"],["쌀밥 반공기","105g",158,34,3,0.3,"밥/면"],["현미밥","1공기 (210g)",300,64,6.5,2,"밥/면"],["잡곡밥","1공기 (210g)",310,66,7,1.5,"밥/면"],["흑미밥","1공기 (210g)",310,67,6.5,1.2,"밥/면"],["곤약밥","1팩 (150g)",120,26,3,0.5,"밥/면"],["햇반","1개 (210g)",315,69,5,0.7,"밥/면"],["오곡밥","1공기",330,70,8,2,"밥/면"],
 ["김밥","1줄",480,75,13,13,"밥/면"],["참치김밥","1줄",550,72,18,20,"밥/면"],["치즈김밥","1줄",530,74,17,17,"밥/면"],["꼬마김밥","5개",250,40,6,7,"밥/면"],["비빔밥","1그릇",600,90,20,15,"밥/면"],["돌솥비빔밥","1그릇",680,95,22,20,"밥/면"],["볶음밥","1그릇",650,95,15,22,"밥/면"],["김치볶음밥","1그릇",620,90,14,22,"밥/면"],["새우볶음밥","1그릇",600,88,18,18,"밥/면"],
 ["오므라이스","1그릇",700,95,22,25,"밥/면"],["카레라이스","1그릇",650,100,15,20,"밥/면"],["제육덮밥","1그릇",750,100,30,25,"밥/면"],["불고기덮밥","1그릇",700,100,28,20,"밥/면"],["오징어덮밥","1그릇",650,100,25,15,"밥/면"],["회덮밥","1그릇",550,85,25,10,"밥/면"],["규동","1그릇",700,95,25,23,"밥/면"],["가츠동","1그릇",900,110,32,35,"밥/면"],["연어덮밥","1그릇",600,80,28,18,"밥/면"],["포케","1그릇",550,60,30,18,"밥/면"],
 ["주먹밥","1개",200,38,4,3,"밥/면"],["유부초밥","1개",65,11,1.5,1.5,"밥/면"],["초밥 (모둠)","10피스",450,75,22,6,"밥/면"],["흰죽","1그릇",200,44,4,0.5,"밥/면"],["전복죽","1그릇",350,60,12,6,"밥/면"],["호박죽","1그릇",280,60,4,2,"밥/면"],["누룽지","1그릇",180,40,3.5,0.5,"밥/면"],
 ["라면","1봉",500,79,10,16,"밥/면"],["컵라면 (큰컵)","1개",500,72,10,18,"밥/면"],["컵라면 (작은컵)","1개",300,43,6,11,"밥/면"],["짜파게티","1봉",610,85,11,25,"밥/면"],["불닭볶음면","1봉",530,85,12,16,"밥/면"],["짜장면","1그릇",800,120,22,25,"밥/면"],["짬뽕","1그릇",700,95,30,22,"밥/면"],["울면","1그릇",650,100,20,18,"밥/면"],
 ["물냉면","1그릇",550,100,15,5,"밥/면"],["비빔냉면","1그릇",600,110,15,10,"밥/면"],["칼국수","1그릇",600,100,20,10,"밥/면"],["수제비","1그릇",550,95,16,10,"밥/면"],["잔치국수","1그릇",450,85,15,5,"밥/면"],["비빔국수","1그릇",500,95,12,8,"밥/면"],["콩국수","1그릇",700,90,30,25,"밥/면"],["쫄면","1그릇",550,105,12,8,"밥/면"],["메밀소바","1그릇",400,80,14,3,"밥/면"],
 ["우동","1그릇",450,85,13,6,"밥/면"],["쌀국수","1그릇",500,80,25,8,"밥/면"],["팟타이","1접시",650,85,20,25,"밥/면"],["토마토 파스타","1접시",600,95,18,15,"밥/면"],["크림 파스타","1접시",850,90,22,45,"밥/면"],["알리오올리오","1접시",650,85,15,28,"밥/면"],["라볶이","1인분",650,110,15,15,"밥/면"],["잡채","1접시 (150g)",280,45,6,9,"밥/면"],
 ["식빵","1장",100,18,3,1.5,"빵/디저트"],["통밀식빵","1장",90,15,4,1.5,"빵/디저트"],["토스트 (버터+잼)","1장",220,30,4,9,"빵/디저트"],["베이글","1개",250,50,10,1.5,"빵/디저트"],["크림치즈","1큰술 (20g)",70,1,1.3,7,"빵/디저트"],["크루아상","1개",230,26,5,12,"빵/디저트"],["모닝빵","1개",100,18,3,2,"빵/디저트"],
 ["단팥빵","1개",280,50,7,5,"빵/디저트"],["소보로빵","1개",340,50,7,13,"빵/디저트"],["크림빵","1개",300,45,7,10,"빵/디저트"],["카스텔라","1조각 (50g)",160,28,4,3.5,"빵/디저트"],["샌드위치 (햄치즈)","1개",350,35,16,16,"빵/디저트"],["에그샌드위치","1개",380,35,13,20,"빵/디저트"],["치킨 샌드위치","1개",400,40,25,15,"빵/디저트"],
 ["오트밀","40g",150,27,5,3,"빵/디저트"],["그래놀라","40g",180,28,4,6,"빵/디저트"],["콘플레이크 + 우유","1그릇",250,40,8,6,"빵/디저트"],["도넛","1개",250,30,4,13,"빵/디저트"],["와플","1개",300,40,6,13,"빵/디저트"],["머핀","1개",400,52,6,19,"빵/디저트"],["치즈케이크","1조각",400,30,7,28,"빵/디저트"],["생크림 케이크","1조각",350,40,5,19,"빵/디저트"],
 ["마카롱","1개",90,13,1.5,4,"빵/디저트"],["쿠키","1개",120,16,1.5,6,"빵/디저트"],["아이스크림 (콘)","1개",250,30,4,12,"빵/디저트"],["빙수","1그릇",600,110,10,12,"빵/디저트"],["붕어빵","1개",130,25,3,2,"빵/디저트"],["호떡","1개",230,40,4,6,"빵/디저트"],["떡 (백설기)","100g",230,50,4,0.4,"빵/디저트"],["인절미","5개 (100g)",220,46,5,2,"빵/디저트"],["약과","1개",130,20,1,5,"빵/디저트"],
 ["닭가슴살 (삶은)","100g",165,0,31,3.6,"단백질"],["닭가슴살 스테이크","1팩 (100g)",130,4,20,3.5,"단백질"],["닭가슴살 소시지","1개 (70g)",85,3,11,3,"단백질"],["훈제 닭가슴살","1팩 (100g)",115,2,23,1.5,"단백질"],["닭가슴살 볼","1팩 (100g)",150,7,18,5,"단백질"],["닭안심","100g",110,0,23,1.5,"단백질"],["닭다리살","100g",190,0,26,9,"단백질"],
 ["삶은 계란","1개",75,0.6,6.3,5,"단백질"],["계란후라이","1개",90,0.4,6.3,7,"단백질"],["계란말이","3조각",180,2,12,13,"단백질"],["스크램블 에그","계란 2개",200,2,13,15,"단백질"],["계란 흰자","1개분",17,0.2,3.6,0,"단백질"],["구운 계란","1개",75,0.6,6.3,5,"단백질"],
 ["두부","1/2모 (150g)",125,3,13,7,"단백질"],["연두부","1팩 (100g)",50,2,5,2.5,"단백질"],["두부부침","1접시",220,5,14,16,"단백질"],["연어","100g",200,0,22,12,"단백질"],["훈제연어","50g",90,0,10,5,"단백질"],["고등어구이","1토막 (100g)",230,0,20,16,"단백질"],["삼치구이","1토막 (100g)",180,0,20,10,"단백질"],["갈치구이","1토막",150,0,18,8,"단백질"],
 ["새우 (삶은)","100g",100,0,24,0.3,"단백질"],["오징어 (데친)","100g",95,3,18,1.2,"단백질"],["소고기 우둔","100g",140,0,22,5,"단백질"],["소고기 안심","100g",180,0,22,10,"단백질"],["소고기 등심","100g",250,0,20,19,"단백질"],["돼지 안심","100g",130,0,23,4,"단백질"],["돼지 앞다리","100g",190,0,20,12,"단백질"],
 ["참치캔 (살코기)","100g",120,0,25,2,"단백질"],["참치캔 (일반)","1캔 (100g)",200,1,20,13,"단백질"],["게맛살","1개 (20g)",20,2.5,2,0.2,"단백질"],["어묵","1장 (50g)",80,8,5,3,"단백질"],["슬라이스 치즈","1장",60,0.5,3.5,5,"단백질"],["스트링 치즈","1개",65,0.5,5,4.5,"단백질"],["리코타 치즈","50g",90,2,6,6.5,"단백질"],
 ["프로틴 쉐이크","1스쿱",120,3,24,1.5,"단백질"],["프로틴바","1개",200,20,20,7,"단백질"],["단백질 음료 (RTD)","1병 (250ml)",130,7,20,2.5,"단백질"],["그릭요거트 (무가당)","100g",85,5,9,3,"단백질"],["플레인 요거트","100g",65,6,4,3,"단백질"],["떠먹는 요거트 (가당)","1개 (85g)",90,13,3,2.5,"단백질"],["낫토","1팩 (50g)",100,6,8,5,"단백질"],["병아리콩 (삶은)","100g",165,27,9,2.6,"단백질"],
 ["김치찌개","1인분",250,12,15,15,"반찬/국"],["된장찌개","1인분",180,14,12,8,"반찬/국"],["순두부찌개","1인분",300,12,18,20,"반찬/국"],["부대찌개","1인분",550,35,25,33,"반찬/국"],["동태찌개","1인분",200,8,25,6,"반찬/국"],["청국장","1인분",200,14,16,8,"반찬/국"],
 ["미역국","1그릇",100,5,6,6,"반찬/국"],["소고기무국","1그릇",120,5,12,5,"반찬/국"],["콩나물국","1그릇",40,4,3,1,"반찬/국"],["계란국","1그릇",80,3,6,5,"반찬/국"],["북엇국","1그릇",120,3,16,4,"반찬/국"],["떡국","1그릇",550,95,18,10,"반찬/국"],["만둣국","1그릇",500,65,20,17,"반찬/국"],
 ["갈비탕","1그릇",450,15,35,25,"반찬/국"],["설렁탕","1그릇",400,10,35,22,"반찬/국"],["곰탕","1그릇",380,8,33,22,"반찬/국"],["육개장","1그릇",350,15,28,18,"반찬/국"],["삼계탕","1그릇",900,40,80,45,"반찬/국"],["감자탕","1인분",650,25,45,40,"반찬/국"],["뼈해장국","1그릇",600,25,40,35,"반찬/국"],["순대국","1그릇",600,30,30,35,"반찬/국"],["돼지국밥","1그릇 (밥 포함)",700,85,30,25,"반찬/국"],["추어탕","1그릇",300,15,22,15,"반찬/국"],
 ["김치","1접시 (50g)",15,3,1,0.3,"반찬/국"],["깍두기","1접시 (50g)",20,4,1,0.2,"반찬/국"],["시금치나물","1접시 (70g)",40,4,2.5,2,"반찬/국"],["콩나물무침","1접시 (70g)",35,3,3,2,"반찬/국"],["멸치볶음","1접시 (30g)",100,8,10,4,"반찬/국"],["감자조림","1접시 (80g)",100,18,2,2.5,"반찬/국"],["어묵볶음","1접시 (70g)",130,14,7,6,"반찬/국"],
 ["장조림","1접시 (50g)",90,4,13,2.5,"반찬/국"],["진미채볶음","1접시 (30g)",110,15,7,2.5,"반찬/국"],["계란찜","1그릇",150,2,12,10,"반찬/국"],["김 (조미김)","1봉 (5g)",30,1,1.5,2.5,"반찬/국"],["두부조림","1접시",160,6,12,10,"반찬/국"],["동그랑땡","3개",200,10,9,14,"반찬/국"],["김치전","1장",350,40,8,17,"반찬/국"],["해물파전","1장",550,60,20,25,"반찬/국"],["감자전","1장",250,35,4,10,"반찬/국"],
 ["삼겹살 구이","1인분 (150g)",600,0,26,54,"고기/외식"],["목살 구이","1인분 (150g)",400,0,28,32,"고기/외식"],["소갈비 구이","1인분 (200g)",650,15,35,48,"고기/외식"],["돼지갈비","1인분 (200g)",550,20,30,38,"고기/외식"],["LA갈비","1인분 (200g)",600,15,30,45,"고기/외식"],["소불고기","1인분",400,15,28,24,"고기/외식"],["차돌박이","1인분 (150g)",550,0,24,50,"고기/외식"],["항정살","1인분 (150g)",500,0,25,44,"고기/외식"],["대패삼겹살","1인분 (150g)",550,0,24,50,"고기/외식"],["곱창구이","1인분",650,5,30,55,"고기/외식"],["막창구이","1인분",600,5,25,52,"고기/외식"],
 ["제육볶음","1인분",450,18,30,28,"고기/외식"],["오징어볶음","1인분",300,20,30,10,"고기/외식"],["닭갈비","1인분",450,25,40,20,"고기/외식"],["닭볶음탕","1인분",450,25,38,20,"고기/외식"],["찜닭","1인분",550,50,40,20,"고기/외식"],["보쌈","1인분 (200g)",550,5,40,40,"고기/외식"],["족발","1인분 (200g)",500,3,45,33,"고기/외식"],["수육","1인분 (150g)",400,0,30,30,"고기/외식"],
 ["돈까스","1인분",750,60,30,42,"고기/외식"],["치즈돈까스","1인분",900,62,40,55,"고기/외식"],["생선까스","1인분",600,50,22,35,"고기/외식"],["함박스테이크","1인분",650,35,30,42,"고기/외식"],["스테이크 (등심)","200g",500,0,40,38,"고기/외식"],["탕수육","1인분",700,80,22,32,"고기/외식"],["깐풍기","1인분",650,50,30,36,"고기/외식"],["마라탕","1인분",700,60,25,40,"고기/외식"],["마라샹궈","1인분",900,50,30,65,"고기/외식"],["양꼬치","10개",500,5,35,38,"고기/외식"],
 ["샤브샤브","1인분",450,30,40,18,"고기/외식"],["회 (광어)","1인분 (150g)",170,0,35,3,"고기/외식"],["회 (연어)","1인분 (150g)",300,0,33,18,"고기/외식"],["물회","1그릇",400,55,25,8,"고기/외식"],["쭈꾸미볶음","1인분",350,25,30,12,"고기/외식"],["낙지볶음","1인분",300,20,28,10,"고기/외식"],["아귀찜","1인분",350,25,35,10,"고기/외식"],["장어구이","1인분 (150g)",450,10,28,32,"고기/외식"],
 ["떡볶이","1인분",480,100,10,5,"분식"],["로제 떡볶이","1인분",650,100,13,22,"분식"],["순대","1인분",350,50,12,10,"분식"],["튀김 (모둠)","3개",350,35,6,20,"분식"],["김말이 튀김","3개",300,40,4,14,"분식"],["오뎅 (꼬치)","1개",70,7,4,2.5,"분식"],["군만두","5개",400,40,12,20,"분식"],["찐만두","5개",300,40,12,9,"분식"],["물만두","10개",350,45,15,12,"분식"],
 ["핫도그","1개",300,32,8,16,"분식"],["떡꼬치","1개",250,48,4,5,"분식"],["쫄볶이","1인분",600,115,14,8,"분식"],["라면사리","1개",350,50,7,13,"분식"],["계란빵","1개",200,25,7,8,"분식"],["토스트 (길거리)","1개",450,45,14,23,"분식"],
 ["후라이드 치킨","1조각",250,9,18,16,"패스트푸드"],["양념치킨","1조각",290,16,17,17,"패스트푸드"],["간장치킨","1조각",270,12,18,16,"패스트푸드"],["후라이드 치킨","1마리",2200,80,160,140,"패스트푸드"],["순살치킨","1/2마리",1100,50,70,70,"패스트푸드"],["닭강정","1컵",550,60,25,23,"패스트푸드"],
 ["피자 (페퍼로니)","1조각",280,32,12,12,"패스트푸드"],["피자 (콤비네이션)","1조각",300,32,13,13,"패스트푸드"],["불고기 버거","1개",420,45,16,20,"패스트푸드"],["치즈버거","1개",300,32,15,13,"패스트푸드"],["빅맥","1개",530,45,25,28,"패스트푸드"],["와퍼","1개",660,50,28,38,"패스트푸드"],["새우버거","1개",500,52,13,26,"패스트푸드"],["치킨버거","1개",480,48,20,23,"패스트푸드"],
 ["감자튀김 (M)","1개",330,42,4,16,"패스트푸드"],["너겟","6조각",280,16,15,17,"패스트푸드"],["치즈스틱","1개",160,12,6,10,"패스트푸드"],["타코","1개",200,20,9,9,"패스트푸드"],["부리또","1개",650,75,28,25,"패스트푸드"],["서브웨이 (15cm, 로스트치킨)","1개",320,42,24,6,"패스트푸드"],["서브웨이 (15cm, 이탈리안BMT)","1개",400,42,20,17,"패스트푸드"],["족발 야식 세트","1인분",800,20,60,50,"패스트푸드"],
 ["편의점 도시락","1개",700,100,25,22,"편의점"],["삼각김밥","1개",190,38,4,2.5,"편의점"],["전주비빔 삼각김밥","1개",210,40,5,3.5,"편의점"],["편의점 샌드위치","1개",320,35,12,14,"편의점"],["편의점 샐러드","1개",150,15,8,7,"편의점"],["컵밥","1개",500,85,12,12,"편의점"],["즉석 떡볶이 (컵)","1개",400,85,8,4,"편의점"],
 ["편의점 핫바","1개",160,12,8,9,"편의점"],["편의점 닭가슴살","1개 (100g)",110,1,23,1.5,"편의점"],["편의점 구운계란","2개",150,1,13,10,"편의점"],["바나나 우유","1개 (240ml)",210,32,7,6,"편의점"],["초코우유","1팩 (200ml)",180,27,6,5,"편의점"],["편의점 소시지 (후랑크)","1개",250,4,9,22,"편의점"],
 ["고구마","1개 (150g)",195,46,2,0.2,"채소/과일"],["군고구마","1개 (150g)",215,50,2,0.3,"채소/과일"],["단호박 (찐)","100g",65,15,1.5,0.2,"채소/과일"],["감자","1개 (150g)",115,26,3,0.1,"채소/과일"],["옥수수","1개",150,30,5,2,"채소/과일"],
 ["바나나","1개",93,24,1.1,0.3,"채소/과일"],["사과","1개 (200g)",105,28,0.5,0.3,"채소/과일"],["배","1/2개 (200g)",80,21,0.6,0.2,"채소/과일"],["귤","1개",40,10,0.6,0.2,"채소/과일"],["오렌지","1개",70,17,1.3,0.2,"채소/과일"],["딸기","10개 (150g)",50,12,1,0.4,"채소/과일"],["포도","1송이 (200g)",120,30,1,0.3,"채소/과일"],["샤인머스캣","15알 (150g)",100,26,1,0.2,"채소/과일"],
 ["수박","2조각 (300g)",90,23,1.8,0.4,"채소/과일"],["참외","1개 (300g)",95,22,2,0.3,"채소/과일"],["복숭아","1개 (200g)",70,17,1.5,0.3,"채소/과일"],["키위","1개",45,11,0.8,0.4,"채소/과일"],["블루베리","100g",57,14,0.7,0.3,"채소/과일"],["감","1개 (150g)",100,26,0.6,0.2,"채소/과일"],["망고","1/2개 (150g)",90,22,1.2,0.6,"채소/과일"],["파인애플","100g",50,13,0.5,0.1,"채소/과일"],["방울토마토","10개",27,6,1.3,0.3,"채소/과일"],["토마토","1개 (200g)",36,8,1.8,0.4,"채소/과일"],["아보카도","1/2개",120,6,1.5,11,"채소/과일"],
 ["샐러드 (드레싱 제외)","1접시",50,9,3,0.5,"채소/과일"],["닭가슴살 샐러드","1접시 (드레싱 제외)",220,10,30,5,"채소/과일"],["리코타 샐러드","1접시",300,15,12,22,"채소/과일"],["오리엔탈 드레싱","1큰술",40,3,0,3,"채소/과일"],["발사믹 드레싱","1큰술",30,4,0,1.5,"채소/과일"],["시저 드레싱","1큰술",80,1,0.5,8.5,"채소/과일"],["브로콜리 (데친)","100g",35,7,2.4,0.4,"채소/과일"],["양배추 (찐)","100g",25,5,1.3,0.1,"채소/과일"],["오이","1개",20,4,1,0.2,"채소/과일"],["당근","1개 (100g)",40,9,0.9,0.2,"채소/과일"],["파프리카","1개",35,7,1.2,0.4,"채소/과일"],
 ["견과류","한 줌 (30g)",180,6,5,15,"간식"],["하루견과","1봉 (25g)",150,6,5,12,"간식"],["아몬드","20알 (25g)",145,5,5,12.5,"간식"],["호두","5알 (20g)",130,3,3,13,"간식"],["땅콩버터","1큰술",95,3,4,8,"간식"],["땅콩","한 줌 (30g)",170,5,8,14,"간식"],
 ["감자칩","1봉 (60g)",330,32,4,21,"간식"],["새우깡","1봉 (90g)",470,65,6,21,"간식"],["초코파이","1개",170,24,1.5,7.5,"간식"],["초콜릿 (밀크)","1개 (30g)",165,17,2.5,10,"간식"],["다크초콜릿","3조각 (15g)",85,6,1,6.5,"간식"],["에너지바","1개",200,28,4,8,"간식"],["쌀과자","2개",60,13,1,0.5,"간식"],["뻥튀기","3장",60,13,1.3,0.2,"간식"],["팝콘","1봉 (30g)",150,18,2.5,8,"간식"],["젤리","1봉 (50g)",170,40,3,0,"간식"],["아이스크림 (바)","1개",150,20,2,7,"간식"],["양갱","1개 (50g)",150,35,1.5,0.2,"간식"],["고구마말랭이","1봉 (60g)",180,42,2,0.3,"간식"],["육포","1봉 (30g)",90,6,14,1,"간식"],
 ["아메리카노","1잔",10,2,0.3,0,"음료"],["카페라떼","1잔 (톨)",190,15,10,9,"음료"],["바닐라라떼","1잔 (톨)",250,35,9,8,"음료"],["카페모카","1잔 (톨)",290,38,10,11,"음료"],["카라멜 마끼아또","1잔 (톨)",250,34,9,8,"음료"],["콜드브루","1잔",10,1,0.5,0,"음료"],["믹스커피","1봉",50,9,0.5,1.7,"음료"],["녹차라떼","1잔 (톨)",250,35,8,8,"음료"],["버블티","1잔",450,80,3,13,"음료"],["프라푸치노","1잔 (톨)",350,55,5,13,"음료"],["스무디","1잔",300,65,3,2,"음료"],["오렌지주스","200ml",90,21,1.5,0.2,"음료"],["아이스티","1잔",120,30,0,0,"음료"],
 ["우유","200ml",130,10,6.5,7,"음료"],["저지방 우유","200ml",90,10,6.5,2.5,"음료"],["두유","1팩 (190ml)",120,9,7,6,"음료"],["무가당 두유","1팩 (190ml)",85,3,7,4.5,"음료"],["아몬드브리즈","1팩 (190ml)",35,1,1,3,"음료"],["요구르트 (야쿠르트)","1개",50,12,0.7,0,"음료"],["콜라","1캔 (355ml)",150,39,0,0,"음료"],["사이다","1캔 (355ml)",145,37,0,0,"음료"],["제로 콜라","1캔",0,0,0,0,"음료"],["이온음료","500ml",125,31,0,0,"음료"],["에너지드링크","1캔 (250ml)",110,27,0,0,"음료"],["식혜","1캔 (238ml)",120,29,0.5,0,"음료"],
 ["소주","1병",400,0,0,0,"술"],["소주","1잔",55,0,0,0,"술"],["맥주","500ml",210,18,2,0,"술"],["맥주","1캔 (355ml)",150,12,1.5,0,"술"],["막걸리","1병 (750ml)",350,30,4,0,"술"],["와인 (레드)","1잔 (150ml)",125,4,0,0,"술"],["하이볼","1잔",150,12,0,0,"술"],["위스키","1잔 (30ml)",70,0,0,0,"술"],["소맥","1잔",100,6,0.5,0,"술"],
 ["치킨 + 맥주 세트","치킨 1/2 + 맥주 500",1300,60,80,70,"술"],["골뱅이무침","1접시",350,40,25,8,"술"],["노가리","1접시 (50g)",170,0,35,2,"술"],["마른안주 모둠","1접시",400,35,20,20,"술"]
  ].map(function (r, i) { return { id: "d" + i, name: r[0], unit: r[1], kcal: r[2], c: r[3], p: r[4], f: r[5], cat: r[6] }; });
  var CATS = ["전체", "내 음식", "밥/면", "단백질", "반찬/국", "고기/외식", "분식", "패스트푸드", "편의점", "빵/디저트", "채소/과일", "간식", "음료", "술"];
  var MEALS = [{ k: "b", n: "아침", r: .3 }, { k: "l", n: "점심", r: .4 }, { k: "d", n: "저녁", r: .25 }, { k: "s", n: "간식", r: .05 }];
  var WD = ["일", "월", "화", "수", "목", "금", "토"];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function r0(n) { return Math.round(+n || 0); }
  function r1(n) { return Math.round((+n || 0) * 10) / 10; }
  function pad(n) { return String(n).padStart(2, "0"); }
  function keyOf(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function fmt(n) { return r0(n).toLocaleString(); }

  var O = null, root = null, LS = "", profile = null, myFoods = [], days = {}, cur = new Date();
  cur.setHours(0, 0, 0, 0);
  function emptyDay() { return { meals: { b: [], l: [], d: [], s: [] }, ex: [], water: 0 }; }
  function dayOf(k) { return days[k] || (days[k] = emptyDay()); }
  function load() { try { var o = JSON.parse(localStorage.getItem(LS) || "null"); if (o) { profile = o.profile || null; myFoods = o.myFoods || []; days = o.days || {}; } } catch (e) {} }
  var syncT = 0;
  function save() {
    /* 60일 넘은 기록은 정리 (폰 저장 공간) */
    var cut = new Date(); cut.setDate(cut.getDate() - 60); var ck = keyOf(cut);
    Object.keys(days).forEach(function (k) { if (k < ck) delete days[k]; });
    try { localStorage.setItem(LS, JSON.stringify({ profile: profile, myFoods: myFoods, days: days })); } catch (e) {}
    clearTimeout(syncT); syncT = setTimeout(sync, 1500);
  }
  function sync() {
    if (!O || !O.post) return;
    /* 하루 합계 14일(mw:<주소>:kcal) + 최근 7일 끼니별 상세(mw:<주소>:kd:<날짜>, 선생님이 회원님 화면 그대로 보게) — 8일~14일 전 상세는 지움 */
    var d = {}, items = {}, t0 = new Date(), P = O.slug; t0.setHours(0, 0, 0, 0);
    for (var i = 0; i < 14; i++) {
      var dd = new Date(t0); dd.setDate(dd.getDate() - i); var k = keyOf(dd), x = days[k];
      if (i >= 7) { items["mw:" + P + ":kd:" + k] = null; }
      if (!x) continue; var t = totals(x);
      if (!(t.k || x.water || t.ex)) continue;
      d[k] = [r0(t.k), r0(t.c), r0(t.p), r0(t.f), x.water || 0, r0(t.ex)];
      if (i < 7) items["mw:" + P + ":kd:" + k] = pack(x);
    }
    items["mw:" + P + ":kcal"] = { g: calcTargets(profile).kcal, p: profile, d: d, at: Math.floor(Date.now() / 1000) };
    O.post(items);
  }
  function pack(x) {
    var m = {}, n = 0;
    MEALS.forEach(function (ml) { m[ml.k] = (x.meals[ml.k] || []).map(function (it) { return [String(it.name).slice(0, 30), String(it.amt || "").slice(0, 24), r0(it.kcal), r1(it.c), r1(it.p), r1(it.f)]; }); });
    var o = { m: m, e: (x.ex || []).map(function (e) { return [String(e.name).slice(0, 30), r0(e.kcal)]; }), w: x.water || 0 };
    /* 창고 한 칸 4KB 안으로 */
    while (JSON.stringify(o).length > 3800 && n < 200) { n++; var big = MEALS.map(function (ml) { return ml.k; }).sort(function (a, b) { return o.m[b].length - o.m[a].length; })[0]; if (!o.m[big].length) break; o.m[big].pop(); o.cut = 1; }
    return o;
  }
  function unpack(o) {
    var d = emptyDay(); if (!o) return d;
    MEALS.forEach(function (ml) { d.meals[ml.k] = ((o.m || {})[ml.k] || []).map(function (a) { return { name: a[0], amt: a[1], kcal: a[2], c: a[3], p: a[4], f: a[5] }; }); });
    d.ex = (o.e || []).map(function (a) { return { name: a[0], kcal: a[1] }; }); d.water = o.w || 0; return d;
  }
  function calcTargets(p) {
    if (!p) { var g0 = (O && O.coach && KG) || 2000; return { kcal: g0, c: Math.round(g0 * .5 / 4), p: Math.round(g0 * .2 / 4), f: Math.round(g0 * .3 / 9), bmr: 0, tdee: 0 }; }
    var bmr = 10 * p.w + 6.25 * p.h - 5 * p.age + (p.sex === "m" ? 5 : -161), tdee = bmr * p.act;
    var adj = { cut: -500, keep: 0, bulk: 300 }[p.goal] || 0;
    var kcal = Math.round((p.override > 0 ? p.override : Math.max(tdee + adj, p.sex === "m" ? 1500 : 1200)) / 10) * 10;
    var pg = Math.round(p.w * ({ cut: 2, keep: 1.6, bulk: 1.8 }[p.goal] || 1.6));
    var fg = Math.round(kcal * .25 / 9), cg = Math.max(0, Math.round((kcal - pg * 4 - fg * 9) / 4));
    return { kcal: kcal, c: cg, p: pg, f: fg, bmr: Math.round(bmr), tdee: Math.round(tdee) };
  }
  function totals(d) {
    var k = 0, c = 0, p = 0, f = 0;
    MEALS.forEach(function (m) { (d.meals[m.k] || []).forEach(function (it) { k += it.kcal; c += it.c; p += it.p; f += it.f; }); });
    var ex = (d.ex || []).reduce(function (a, e) { return a + (+e.kcal || 0); }, 0);
    return { k: k, c: c, p: p, f: f, ex: ex };
  }
  function $(s) { return root.querySelector(s); }
  var toastT = 0;
  function toast(t) { var e = $(".kc-toast"); e.textContent = t; e.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove("show"); }, 1600); }

  /* ---------- 화면 ---------- */
  function shell() {
    return '<div class="kc-date"><button type="button" class="kc-rb" data-kc="prev" aria-label="이전 날">‹</button><div class="kc-dl"></div><button type="button" class="kc-rb" data-kc="next" aria-label="다음 날">›</button></div>' +
      '<div class="kc-card kc-sum"><div class="kc-top"><div><b class="kc-in">0</b><span>먹은 칼로리</span></div>' +
      '<div class="kc-ring"><svg width="140" height="140" viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" fill="none" stroke="var(--line)" stroke-width="12" stroke-linecap="round" stroke-dasharray="301.6 402.1"/><circle class="kc-arc" cx="75" cy="75" r="64" fill="none" stroke="var(--key)" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 402.1"/></svg><div class="kc-rc"><b class="kc-left">0</b><span class="kc-leftl">남은 칼로리</span></div></div>' +
      '<div><b class="kc-out">0</b><span>운동 소비</span></div></div>' +
      '<div class="kc-mac">' + [["c", "탄수화물"], ["p", "단백질"], ["f", "지방"]].map(function (x) { return '<div><small>' + x[1] + '</small><div class="kc-bar"><i class="kc-b' + x[0] + '"></i></div><em class="kc-v' + x[0] + '"></em></div>'; }).join("") + '</div>' +
      '<button type="button" class="kc-goal" data-kc="goal">목표 칼로리 계산 ›</button></div>' +
      '<h3 class="kc-h">끼니 기록</h3><div class="kc-card kc-meals"></div>' +
      '<h3 class="kc-h">운동 <small class="kc-exsum"></small></h3><div class="kc-card"><div class="kc-exl"></div><div class="kc-exrow"><input class="kc-exn" placeholder="예: 러닝 30분"><input class="kc-exk" type="number" inputmode="numeric" placeholder="kcal"><button type="button" data-kc="exadd">추가</button></div></div>' +
      '<h3 class="kc-h">물 <small class="kc-wt"></small></h3><div class="kc-card kc-c"><div class="kc-cups"></div><div class="kc-wctl"><button type="button" class="kc-pill" data-kc="wm">− 250ml</button><button type="button" class="kc-pill on" data-kc="wp">+ 250ml</button></div></div>' +
      '<h3 class="kc-h">최근 7일</h3><div class="kc-card"><div class="kc-week"></div><p class="kc-mut kc-avg"></p></div>' +
      '<p class="kc-mut kc-foot">기록은 이 폰에 저장되고, 선생님도 최근 기록을 볼 수 있어요.</p>' +
      sheetHtml() + qtyHtml() + profHtml() + '<div class="kc-toast"></div>';
  }
  function sheetHtml() {
    return '<div class="kc-sheet"><div class="kc-sh"><h3 class="kc-st">아침</h3><button type="button" class="kc-x" data-kc="close" aria-label="닫기">✕</button></div><div class="kc-sb">' +
      '<div class="kc-seg"><button type="button" class="kc-pill on" data-tab="search">음식 검색</button><button type="button" class="kc-pill" data-tab="manual">직접 입력</button></div>' +
      '<div data-pane="search"><div class="kc-search"><input class="kc-q" placeholder="무엇을 드셨나요?" autocomplete="off"></div><div class="kc-cats"></div><div class="kc-fl"></div></div>' +
      '<div data-pane="manual" hidden><label class="kc-f"><span>음식 이름</span><input class="kc-mn" placeholder="예: 엄마표 잡채"></label><label class="kc-f"><span>양 (메모)</span><input class="kc-ma" placeholder="예: 1접시"></label>' +
      '<div class="kc-g2"><label class="kc-f"><span>칼로리 (kcal)</span><input class="kc-mk" type="number" inputmode="decimal"></label><label class="kc-f"><span>탄수화물 (g)</span><input class="kc-mc" type="number" inputmode="decimal"></label><label class="kc-f"><span>단백질 (g)</span><input class="kc-mp" type="number" inputmode="decimal"></label><label class="kc-f"><span>지방 (g)</span><input class="kc-mf" type="number" inputmode="decimal"></label></div>' +
      '<label class="kc-chk"><input type="checkbox" class="kc-ms" checked> 내 음식 목록에 저장</label><button type="button" class="kc-big" data-kc="madd">담기</button></div>' +
      '</div><div class="kc-done"><span class="kc-cnt">0</span><button type="button" class="kc-big" data-kc="done">완료</button></div></div>';
  }
  function qtyHtml() {
    return '<div class="kc-modal kc-qm"><div class="kc-box"><h4 class="kc-qn"></h4><p class="kc-mut kc-qu"></p><div class="kc-step"><button type="button" data-kc="qm">−</button><b class="kc-qv">1</b><button type="button" data-kc="qp">+</button></div><p class="kc-mut kc-c">인분 (0.5 단위)</p><div class="kc-n4"></div>' +
      '<div class="kc-row"><button type="button" class="kc-big kc-gray" data-kc="qx">취소</button><button type="button" class="kc-big" data-kc="qok">담기</button></div></div></div>';
  }
  function profHtml() {
    return '<div class="kc-modal kc-pm"><div class="kc-box"><h4>목표 칼로리 계산</h4><p class="kc-mut">키·몸무게로 하루 목표 칼로리와 탄·단·지를 계산해요.</p>' +
      '<div class="kc-f"><span>성별</span><div class="kc-seg" data-seg="sex"><button type="button" class="kc-pill" data-v="f">여성</button><button type="button" class="kc-pill" data-v="m">남성</button></div></div>' +
      '<div class="kc-g3"><label class="kc-f"><span>나이</span><input class="kc-pa" type="number" inputmode="numeric"></label><label class="kc-f"><span>키 (cm)</span><input class="kc-ph" type="number" inputmode="decimal"></label><label class="kc-f"><span>몸무게 (kg)</span><input class="kc-pw" type="number" inputmode="decimal"></label></div>' +
      '<label class="kc-f"><span>활동량</span><select class="kc-pact"><option value="1.2">거의 안 움직임 (사무직)</option><option value="1.375">가벼운 운동 (주 1~3회)</option><option value="1.55">보통 운동 (주 3~5회)</option><option value="1.725">많은 운동 (주 6~7회)</option></select></label>' +
      '<div class="kc-f"><span>목표</span><div class="kc-seg" data-seg="goal"><button type="button" class="kc-pill" data-v="cut">감량</button><button type="button" class="kc-pill" data-v="keep">유지</button><button type="button" class="kc-pill" data-v="bulk">증량</button></div></div>' +
      '<div class="kc-note kc-pc"></div><label class="kc-f"><span>하루 목표 칼로리 직접 정하기 (비우면 자동)</span><input class="kc-po" type="number" inputmode="numeric" placeholder="자동"></label>' +
      '<div class="kc-row"><button type="button" class="kc-big kc-gray" data-kc="px">취소</button><button type="button" class="kc-big" data-kc="psave">저장</button></div></div></div>';
  }

  function render() {
    var k = keyOf(cur), d = dayOf(k), T = calcTargets(profile), t = totals(d), today = keyOf(new Date());
    $(".kc-dl").innerHTML = (k === today ? "오늘" : (cur.getMonth() + 1) + "월 " + cur.getDate() + "일") + ' <span>(' + WD[cur.getDay()] + ')</span><small>목표 ' + fmt(T.kcal) + ' kcal</small>';
    $(".kc-in").textContent = fmt(t.k); $(".kc-out").textContent = fmt(t.ex);
    var budget = T.kcal + t.ex, left = budget - t.k;
    $(".kc-left").textContent = fmt(Math.abs(left)); $(".kc-leftl").textContent = left >= 0 ? "남은 칼로리" : "넘은 칼로리";
    $(".kc-ring").classList.toggle("over", left < 0);
    var frac = Math.min(1, budget > 0 ? t.k / budget : 0), arc = $(".kc-arc");
    arc.setAttribute("stroke-dasharray", (301.6 * frac) + " 402.1"); arc.setAttribute("stroke", left < 0 ? "var(--bad)" : "var(--key)");
    ["c", "p", "f"].forEach(function (x) { $(".kc-b" + x).style.width = Math.min(100, T[x] ? t[x] / T[x] * 100 : 0) + "%"; $(".kc-v" + x).textContent = r0(t[x]) + " / " + T[x] + "g"; });
    $(".kc-meals").innerHTML = MEALS.map(function (m) {
      var list = d.meals[m.k] || [], mk = list.reduce(function (a, i) { return a + i.kcal; }, 0);
      return '<div class="kc-meal"><div class="kc-mh"><span class="kc-mi">' + m.n.charAt(0) + '</span><div class="kc-mt"><b>' + m.n + '</b><small>' + fmt(mk) + ' / ' + fmt(Math.round(T.kcal * m.r / 10) * 10) + ' kcal</small></div><button type="button" class="kc-plus" data-add="' + m.k + '" aria-label="' + m.n + ' 추가">+</button></div>' +
        (list.length ? '<div class="kc-its">' + list.map(function (it, i) { return '<div class="kc-it"><div><span>' + esc(it.name) + '</span><small>' + esc(it.amt) + ' · 탄' + r0(it.c) + ' 단' + r0(it.p) + ' 지' + r0(it.f) + '</small></div><b>' + fmt(it.kcal) + '</b><button type="button" class="kc-del" data-del="' + m.k + ':' + i + '" aria-label="지우기">✕</button></div>'; }).join("") + '</div>' : '') + '</div>';
    }).join("");
    $(".kc-exsum").textContent = t.ex ? fmt(t.ex) + " kcal" : "";
    $(".kc-exl").innerHTML = (d.ex || []).length ? d.ex.map(function (e, i) { return '<div class="kc-it"><div><span>' + esc(e.name) + '</span></div><b>' + fmt(e.kcal) + ' kcal</b><button type="button" class="kc-del" data-exdel="' + i + '" aria-label="지우기">✕</button></div>'; }).join("") : '<p class="kc-mut">운동으로 쓴 칼로리를 넣으면 남은 칼로리에 더해져요.</p>';
    var w = d.water || 0;
    $(".kc-wt").textContent = (w / 1000).toFixed(2) + " / 2.00 L";
    var n = Math.max(8, Math.ceil(w / 250)), cups = "";
    for (var i = 0; i < n; i++) cups += '<i class="' + (i < w / 250 ? "f" : "") + '"></i>';
    $(".kc-cups").innerHTML = cups;
    var cols = [], sum = 0, cnt = 0;
    for (var j = 6; j >= 0; j--) { var dd = new Date(cur); dd.setDate(dd.getDate() - j); var kk = keyOf(dd), v = days[kk] ? totals(days[kk]).k : 0; if (v > 0) { sum += v; cnt++; } cols.push({ kk: kk, v: v, dd: dd }); }
    var mx = Math.max.apply(null, [T.kcal * 1.2].concat(cols.map(function (c) { return c.v; })));
    $(".kc-week").innerHTML = cols.map(function (c) { return '<div class="' + (c.kk === k ? "on" : "") + '"><i class="' + (c.v > T.kcal ? "over" : "") + '" style="height:' + (c.v / mx * 90) + '%"></i><span>' + WD[c.dd.getDay()] + '</span></div>'; }).join("");
    $(".kc-avg").textContent = cnt ? "기록한 " + cnt + "일 평균 " + fmt(sum / cnt) + " kcal · 목표 " + fmt(T.kcal) + " kcal" : "아직 기록이 없어요";
  }

  /* ---------- 음식 담기 ---------- */
  var curMeal = "b", cart = [], curCat = "전체", qFood = null, qN = 1;
  function openSheet(m) {
    curMeal = m; cart = []; var mm = MEALS.filter(function (x) { return x.k === m; })[0];
    $(".kc-st").textContent = mm.n; $(".kc-q").value = ""; $(".kc-q").placeholder = mm.n + "에 무엇을 드셨나요?";
    setTab("search"); renderCats(); renderFoods(); updCart();
    $(".kc-sheet").classList.add("open"); document.body.style.overflow = "hidden";
  }
  function closeSheet() { $(".kc-sheet").classList.remove("open"); document.body.style.overflow = ""; }
  function setTab(t) {
    [].forEach.call(root.querySelectorAll("[data-tab]"), function (b) { b.classList.toggle("on", b.getAttribute("data-tab") === t); });
    [].forEach.call(root.querySelectorAll("[data-pane]"), function (p) { p.hidden = p.getAttribute("data-pane") !== t; });
  }
  function renderCats() { $(".kc-cats").innerHTML = CATS.map(function (c) { return '<button type="button" class="kc-pill' + (c === curCat ? " on" : "") + '" data-cat="' + c + '">' + c + '</button>'; }).join(""); }
  function allFoods() { return myFoods.map(function (f) { var o = {}; for (var k in f) o[k] = f[k]; o.cat = "내 음식"; return o; }).concat(FOODS); }
  function renderFoods() {
    var q = $(".kc-q").value.trim().replace(/\s/g, "");
    var list = allFoods().filter(function (f) { return (curCat === "전체" || f.cat === curCat) && (!q || f.name.replace(/\s/g, "").indexOf(q) >= 0); });
    var inCart = {}; cart.forEach(function (c) { inCart[c.src] = 1; });
    $(".kc-fl").innerHTML = list.length ? list.slice(0, 200).map(function (f) {
      return '<div class="kc-food"><div><span>' + esc(f.name) + '</span><small>' + esc(f.unit) + (f.cat === "내 음식" ? " · 내 음식" : "") + '</small></div><b>' + fmt(f.kcal) + 'kcal</b><button type="button" class="kc-addc' + (inCart[f.id] ? " on" : "") + '" data-f="' + f.id + '">' + (inCart[f.id] ? "✓" : "+") + '</button></div>';
    }).join("") : '<div class="kc-note">찾는 음식이 없어요. <b>직접 입력</b>으로 넣을 수 있어요.</div>';
  }
  function updCart() { $(".kc-cnt").textContent = cart.length; }
  function openQty(f) { qFood = f; qN = 1; $(".kc-qn").textContent = f.name; $(".kc-qu").textContent = "1인분 = " + f.unit; updQty(); $(".kc-qm").classList.add("open"); }
  function updQty() { var f = qFood; $(".kc-qv").textContent = qN; $(".kc-n4").innerHTML = '<div><b>' + fmt(f.kcal * qN) + '</b><span>kcal</span></div><div><b>' + r1(f.c * qN) + '</b><span>탄수(g)</span></div><div><b>' + r1(f.p * qN) + '</b><span>단백(g)</span></div><div><b>' + r1(f.f * qN) + '</b><span>지방(g)</span></div>'; }

  /* ---------- 목표 ---------- */
  var pSex = "f", pGoal = "cut";
  function setSeg(n, v) { [].forEach.call(root.querySelectorAll('[data-seg="' + n + '"] .kc-pill'), function (b) { b.classList.toggle("on", b.getAttribute("data-v") === v); }); }
  function readProf() { return { sex: pSex, age: +$(".kc-pa").value || 0, h: +$(".kc-ph").value || 0, w: +$(".kc-pw").value || 0, act: +$(".kc-pact").value, goal: pGoal, override: +$(".kc-po").value || 0 }; }
  function updCalc() {
    var p = readProf();
    if (!(p.age && p.h && p.w)) { $(".kc-pc").textContent = "나이·키·몸무게를 넣으면 목표가 계산돼요."; return; }
    var T = calcTargets(p);
    $(".kc-pc").innerHTML = "기초대사량 <b>" + fmt(T.bmr) + "</b> · 활동 포함 <b>" + fmt(T.tdee) + "</b> kcal<br>하루 목표 <b>" + fmt(T.kcal) + " kcal</b> · 탄 " + T.c + "g / 단 " + T.p + "g / 지 " + T.f + "g";
  }
  function openProfile() {
    var p = profile || { sex: O.sex === "M" ? "m" : "f", age: "", h: "", w: "", act: 1.375, goal: "cut", override: 0 };
    pSex = p.sex; pGoal = p.goal; setSeg("sex", pSex); setSeg("goal", pGoal);
    $(".kc-pa").value = p.age || ""; $(".kc-ph").value = p.h || ""; $(".kc-pw").value = p.w || ""; $(".kc-pact").value = String(p.act); $(".kc-po").value = p.override || "";
    updCalc(); $(".kc-pm").classList.add("open");
  }

  function onClick(e) {
    var t = e.target, b;
    /* 앱 화면 쪽 data-tab 등과 안 겹치게, 칼로리 노트 안에서만 찾음 */
    function cl(sel) { var x = t.closest(sel); return x && root.contains(x) ? x : null; }
    if ((b = cl("[data-add]"))) return openSheet(b.getAttribute("data-add"));
    if ((b = cl("[data-del]"))) { var pr = b.getAttribute("data-del").split(":"), k = keyOf(cur); dayOf(k).meals[pr[0]].splice(+pr[1], 1); save(); return render(); }
    if ((b = cl("[data-exdel]"))) { dayOf(keyOf(cur)).ex.splice(+b.getAttribute("data-exdel"), 1); save(); return render(); }
    if ((b = cl("[data-tab]"))) return setTab(b.getAttribute("data-tab"));
    if ((b = cl("[data-cat]"))) { curCat = b.getAttribute("data-cat"); renderCats(); return renderFoods(); }
    if ((b = cl("[data-f]"))) { var id = b.getAttribute("data-f"); return openQty(allFoods().filter(function (f) { return f.id === id; })[0]); }
    if ((b = cl("[data-seg]")) && cl("[data-v]")) {
      var v = cl("[data-v]").getAttribute("data-v");
      if (b.getAttribute("data-seg") === "sex") pSex = v; else pGoal = v;
      setSeg(b.getAttribute("data-seg"), v); return updCalc();
    }
    if (t.classList.contains("kc-modal")) return t.classList.remove("open");
    b = cl("[data-kc]"); if (!b) return;
    var a = b.getAttribute("data-kc"), dk = keyOf(cur), d = dayOf(dk);
    if (a === "prev" || a === "next") { cur.setDate(cur.getDate() + (a === "prev" ? -1 : 1)); render(); }
    else if (a === "goal") openProfile();
    else if (a === "exadd") {
      var n = $(".kc-exn").value.trim() || "운동", kc = +$(".kc-exk").value;
      if (!(kc > 0)) return toast("쓴 칼로리를 넣어 주세요");
      (d.ex = d.ex || []).push({ name: n, kcal: kc }); $(".kc-exn").value = ""; $(".kc-exk").value = ""; save(); render();
    }
    else if (a === "wp") { d.water = (d.water || 0) + 250; save(); render(); }
    else if (a === "wm") { d.water = Math.max(0, (d.water || 0) - 250); save(); render(); }
    else if (a === "close") closeSheet();
    else if (a === "done") {
      if (cart.length) { cart.forEach(function (c) { delete c.src; d.meals[curMeal].push(c); }); save(); toast(cart.length + "개 음식을 기록했어요"); }
      closeSheet(); render();
    }
    else if (a === "madd") {
      var name = $(".kc-mn").value.trim(), kk = $(".kc-mk").value;
      if (!name || kk === "" || !(+kk >= 0)) return toast("이름과 칼로리를 넣어 주세요");
      var it = { name: name, amt: $(".kc-ma").value.trim() || "1인분", kcal: +kk, c: +$(".kc-mc").value || 0, p: +$(".kc-mp").value || 0, f: +$(".kc-mf").value || 0 };
      cart.push({ src: "m" + Date.now(), name: it.name, amt: it.amt, kcal: it.kcal, c: it.c, p: it.p, f: it.f });
      if ($(".kc-ms").checked) { myFoods.unshift({ id: "u" + Date.now(), name: name, unit: it.amt, kcal: it.kcal, c: it.c, p: it.p, f: it.f }); save(); }
      [".kc-mn", ".kc-ma", ".kc-mk", ".kc-mc", ".kc-mp", ".kc-mf"].forEach(function (s) { $(s).value = ""; });
      updCart(); toast("담았어요 · 완료를 누르면 기록돼요");
    }
    else if (a === "qm") { if (qN > 0.5) { qN -= 0.5; updQty(); } }
    else if (a === "qp") { qN += 0.5; updQty(); }
    else if (a === "qx") $(".kc-qm").classList.remove("open");
    else if (a === "qok") {
      var f = qFood; cart.push({ src: f.id, name: f.name, amt: (qN === 1 ? "" : qN + " × ") + f.unit, kcal: f.kcal * qN, c: f.c * qN, p: f.p * qN, f: f.f * qN });
      $(".kc-qm").classList.remove("open"); updCart(); renderFoods(); toast("담았어요 · 완료를 누르면 기록돼요");
    }
    else if (a === "px") $(".kc-pm").classList.remove("open");
    else if (a === "psave") {
      var p = readProf(); if (!(p.age && p.h && p.w) && !p.override) return toast("나이·키·몸무게를 넣어 주세요");
      profile = p; save(); $(".kc-pm").classList.remove("open"); render(); toast("목표를 저장했어요");
    }
  }

  /* ---------- 선생님 보기 (2026-12-17 "회원들 식단 화면 나도 보이게"): 회원님 화면을 그대로, 보기 전용 ----------
     최근 7일은 끼니별 상세(mw:<주소>:kd:<날짜>), 그 전 7일은 하루 합계만(mw:<주소>:kcal) */
  function coachLoad(kv) {
    kv = kv || {}; var sum = kv["mw:" + O.slug + ":kcal"] || {}; days = {}; myFoods = [];
    profile = sum.p || null; KG = sum.g || 0;
    Object.keys(sum.d || {}).forEach(function (k) { var a = sum.d[k], x = emptyDay(); x.meals.b = [{ name: "하루 합계 (끼니별 기록은 최근 7일만 보여요)", amt: "", kcal: a[0], c: a[1], p: a[2], f: a[3] }]; x.water = a[4] || 0; if (a[5]) x.ex = [{ name: "운동", kcal: a[5] }]; days[k] = x; });
    Object.keys(kv).forEach(function (k) { var mm = k.match(/:kd:(\d{4}-\d\d-\d\d)$/); if (mm && k.indexOf("mw:" + O.slug + ":") === 0 && kv[k]) days[mm[1]] = unpack(kv[k]); });
    return sum;
  }
  var KG = 0;
  window.KCAL = {
    /* opts: { slug, sex:"M"|"F", coach:bool, kv:창고요약|undefined, post:function(v) } */
    mount: function (el, opts) {
      if (!el) return; O = opts || {}; root = el;
      el.classList.remove("kc-ro");
      if (O.coach) {
        /* 2026-12-17 트레이너 "나도 써봐야 수정도 하지" → 선생님 폰: [회원님 기록 | 직접 써 보기] — 써 보기는 선생님 폰에만 저장, 회원님 기록·창고에 안 섞임 */
        var mode = "view"; try { mode = sessionStorage.getItem("ptkcmode") || "view"; } catch (e) {}
        var bar = '<div class="kc-seg kc-mode"><button type="button" class="kc-pill' + (mode === "view" ? " on" : "") + '" data-kcmode="view">회원님 기록 보기</button><button type="button" class="kc-pill' + (mode === "try" ? " on" : "") + '" data-kcmode="try">직접 써 보기</button></div>';
        if (!el._km) { el._km = 1; el.addEventListener("click", function (e) { var b = e.target.closest("[data-kcmode]"); if (!b) return; try { sessionStorage.setItem("ptkcmode", b.getAttribute("data-kcmode")); } catch (er) {} window.KCAL.mount(el, opts); }); }
        if (mode === "try") {
          O = { slug: "coach-try", sex: opts.sex, post: null }; LS = "ptnote:coach-try:kcal"; load(); cur = new Date(); cur.setHours(0, 0, 0, 0);
          el.innerHTML = bar + '<p class="kc-ronote">연습용이에요 · 이 폰에만 저장되고 회원님 기록에는 안 섞여요</p>' + shell(); render();
          if (!el._kt) { el._kt = 1; el.addEventListener("click", function (e) { if (O.slug === "coach-try") onClick(e); }); }
          $(".kc-q").addEventListener("input", renderFoods);
          [".kc-pa", ".kc-ph", ".kc-pw", ".kc-pact", ".kc-po"].forEach(function (s) { $(s).addEventListener("input", updCalc); });
          return;
        }
        if (!O.kv) { el.innerHTML = bar + '<div class="kc-card"><p class="kc-mut">회원님 기록을 불러오는 중이에요…</p></div>'; return; }
        var sum = coachLoad(O.kv);
        if (!Object.keys(days).length) { el.innerHTML = bar + '<div class="kc-card"><p class="kc-mut">아직 회원님이 칼로리 노트에 기록하지 않았어요. 회원님 화면이 궁금하면 \'직접 써 보기\'를 눌러 보세요.</p></div>'; return; }
        el.innerHTML = bar + '<p class="kc-ronote">회원님 화면 그대로 보기 · 고칠 수는 없어요' + (sum.at ? ' · 마지막 기록 ' + new Date(sum.at * 1000).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" }) : '') + '</p>' + shell();
        el.classList.add("kc-ro");
        var last = Object.keys(days).sort().pop(); cur = new Date(); cur.setHours(0, 0, 0, 0); if (last && last < keyOf(cur)) cur = new Date(last + "T00:00:00");
        render();
        if (!el._kc) { el._kc = 1; el.addEventListener("click", function (e) { if (O.slug === "coach-try") return; var b = e.target.closest('[data-kc="prev"],[data-kc="next"]'); if (b) { cur.setDate(cur.getDate() + (b.getAttribute("data-kc") === "prev" ? -1 : 1)); render(); } }); }
        return;
      }
      LS = "ptnote:" + O.slug + ":kcal"; load();
      el.innerHTML = shell(); render();
      el.addEventListener("click", onClick);
      $(".kc-q").addEventListener("input", renderFoods);
      [".kc-pa", ".kc-ph", ".kc-pw", ".kc-pact", ".kc-po"].forEach(function (s) { $(s).addEventListener("input", updCalc); });
    }
  };
})();
