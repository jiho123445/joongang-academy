import { Course } from '../types';

// 2027년 승인 국비 과정 (인정기간 2027-01-01 ~ 2027-12-31)
// 시수·훈련비·자부담금 출처: 「2027년_승인과정_시수_자부담표」 (2026년 기준 예상)
export const APPROVED_COURSES_2027: (Course & { order: number })[] = [
  {
    "id": "2027-itq-3",
    "title": "ITQ(한글/엑셀/파워포인트) 자격증 취득과정",
    "order": -100,
    "category": "국비지원",
    "traineeType": "실업자",
    "summary": "한글·엑셀·파워포인트 세 과목을 한 번에 준비하는 ITQ 종합과정",
    "description": "한글·엑셀·파워포인트 세 과목을 한 번에 준비하는 ITQ 종합과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "실업자 · 국민내일배움카드 소지자",
    "duration": "33일 (총 99시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "594000",
    "selfPayEstimate": "0원 ~ 326,700원",
    "selfPayByType": {
      "general": 326700,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 297000
    },
    "certificationTags": [
      "ITQ 한글",
      "ITQ 엑셀",
      "ITQ 파워포인트"
    ],
    "curriculum": [
      "한글: 문서 작성과 편집, 표·차트, 수식과 그리기",
      "엑셀: 표 서식, 함수, 데이터 분석, 차트",
      "파워포인트: 슬라이드 구성, 표·차트, 도형과 동영상",
      "과목별 기출유형 모의고사와 개인별 보완"
    ]
  },
  {
    "id": "2027-comp2",
    "title": "컴퓨터활용능력 2급 자격증 취득과정",
    "order": -99,
    "category": "국비지원",
    "traineeType": "실업자",
    "summary": "필기부터 실기까지 이어서 준비하는 컴퓨터활용능력 2급 과정",
    "description": "필기부터 실기까지 이어서 준비하는 컴퓨터활용능력 2급 과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "실업자 · 국민내일배움카드 소지자",
    "duration": "30일 (총 90시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "540000",
    "selfPayEstimate": "0원 ~ 297,000원",
    "selfPayByType": {
      "general": 297000,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 270000
    },
    "certificationTags": [
      "컴퓨터활용능력 2급"
    ],
    "curriculum": [
      "필기: 컴퓨터 일반, 스프레드시트 일반",
      "실기 기본작업·계산작업: 서식, 조건부 서식, 함수",
      "실기 분석작업·기타작업: 피벗 테이블, 매크로, 차트",
      "기출유형 모의고사와 개인별 보완"
    ]
  },
  {
    "id": "2027-basic",
    "title": "컴퓨터 기초과정(윈도우/인터넷/한글)",
    "order": -98,
    "category": "국비지원",
    "traineeType": "실업자",
    "summary": "컴퓨터가 처음인 분을 위한 윈도우·인터넷·한글 기초과정",
    "description": "컴퓨터가 처음인 분을 위한 윈도우·인터넷·한글 기초과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "실업자 · 국민내일배움카드 소지자",
    "duration": "20일 (총 40시간)",
    "schedule": "하루 2시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "240000",
    "selfPayEstimate": "0원 ~ 132,000원",
    "selfPayByType": {
      "general": 132000,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 120000
    },
    "certificationTags": [
      "컴퓨터 기초"
    ],
    "curriculum": [
      "윈도우: 기본 조작, 파일과 폴더 관리",
      "인터넷: 정보 검색, 이메일 활용",
      "한글: 입력과 편집, 표 만들기, 간단한 문서 작성"
    ]
  },
  {
    "id": "2027-acc2-itq",
    "title": "전산회계 2급 & ITQ(한글/엑셀) 취득과정",
    "order": -97,
    "category": "국비지원",
    "traineeType": "실업자",
    "summary": "회계 기초와 문서 작성 능력을 함께 갖추는 사무·경리 취업 준비과정",
    "description": "회계 기초와 문서 작성 능력을 함께 갖추는 사무·경리 취업 준비과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "실업자 · 국민내일배움카드 소지자",
    "duration": "40일 (총 120시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "787200",
    "selfPayEstimate": "0원 ~ 432,960원",
    "selfPayByType": {
      "general": 432960,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 393600
    },
    "certificationTags": [
      "전산회계 2급",
      "ITQ 한글",
      "ITQ 엑셀"
    ],
    "curriculum": [
      "회계 기초: 회계원리, 계정과목, 분개",
      "전산회계 2급 실무: 기초정보 등록, 전표 입력, 결산",
      "ITQ 한글·엑셀: 문서 작성, 함수, 차트",
      "과목별 기출문제 풀이와 개인별 보완"
    ]
  },
  {
    "id": "2027-itq-2",
    "title": "ITQ(한글/엑셀) 자격증 취득과정",
    "order": -96,
    "category": "국비지원",
    "traineeType": "근로자",
    "summary": "업무에 많이 쓰는 한글과 엑셀 두 과목을 준비하는 ITQ 과정",
    "description": "업무에 많이 쓰는 한글과 엑셀 두 과목을 준비하는 ITQ 과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "근로자(재직자) · 국민내일배움카드 소지자",
    "duration": "20일 (총 60시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "360000",
    "selfPayEstimate": "0원 ~ 198,000원",
    "selfPayByType": {
      "general": 198000,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 180000
    },
    "certificationTags": [
      "ITQ 한글",
      "ITQ 엑셀"
    ],
    "curriculum": [
      "한글: 문서 작성과 편집, 표·차트, 수식과 그리기",
      "엑셀: 표 서식, 함수, 데이터 분석, 차트",
      "과목별 기출유형 모의고사와 개인별 보완"
    ]
  },
  {
    "id": "2027-comp2-prac",
    "title": "컴퓨터활용능력 2급 실기",
    "order": -95,
    "category": "국비지원",
    "traineeType": "근로자",
    "summary": "엑셀 실습으로 실기시험을 집중 준비하는 단기과정",
    "description": "엑셀 실습으로 실기시험을 집중 준비하는 단기과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "근로자(재직자) · 국민내일배움카드 소지자",
    "duration": "13일 (총 39시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "234000",
    "selfPayEstimate": "0원 ~ 128,700원",
    "selfPayByType": {
      "general": 128700,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 117000
    },
    "certificationTags": [
      "컴퓨터활용능력 2급 실기"
    ],
    "curriculum": [
      "기본작업: 셀 서식, 조건부 서식, 고급 필터",
      "계산작업: 주요 함수와 수식",
      "분석작업·기타작업: 피벗 테이블, 매크로, 차트",
      "기출유형 모의고사와 개인별 보완"
    ]
  },
  {
    "id": "2027-acc1",
    "title": "기초부터 전산회계 1급 자격증 취득과정",
    "order": -94,
    "category": "국비지원",
    "traineeType": "근로자",
    "summary": "회계가 처음이어도 기초부터 시작하는 전산회계 1급 과정",
    "description": "회계가 처음이어도 기초부터 시작하는 전산회계 1급 과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "근로자(재직자) · 국민내일배움카드 소지자",
    "duration": "30일 (총 90시간)",
    "schedule": "1월 25일 개강 · 월·수·금 14:10~17:10",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "590400",
    "selfPayEstimate": "0원 ~ 324,720원",
    "selfPayByType": {
      "general": 324720,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 295200
    },
    "certificationTags": [
      "전산회계 1급"
    ],
    "curriculum": [
      "회계 기초: 회계원리, 계정과목, 분개",
      "재무회계·원가회계·부가가치세 이론",
      "전산회계 1급 실무: 전표 입력, 부가가치세, 결산",
      "기출문제 풀이와 개인별 보완"
    ]
  },
  {
    "id": "2027-acc1-tax2",
    "title": "전산회계 1급 & 전산세무 2급 자격증 취득과정",
    "order": -93,
    "category": "국비지원",
    "traineeType": "근로자",
    "summary": "회계 실무에서 세무 실무까지 이어서 배우는 심화과정",
    "description": "회계 실무에서 세무 실무까지 이어서 배우는 심화과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "근로자(재직자) · 국민내일배움카드 소지자",
    "duration": "40일 (총 120시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "787200",
    "selfPayEstimate": "0원 ~ 432,960원",
    "selfPayByType": {
      "general": 432960,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 393600
    },
    "certificationTags": [
      "전산회계 1급",
      "전산세무 2급"
    ],
    "curriculum": [
      "전산회계 1급: 이론과 전표 입력, 결산",
      "전산세무 2급: 부가가치세 신고, 원천징수와 연말정산",
      "기출문제 풀이와 개인별 보완"
    ]
  },
  {
    "id": "2027-itq-h",
    "title": "ITQ 한글 자격증 취득과정",
    "order": -92,
    "category": "국비지원",
    "traineeType": "근로자",
    "summary": "공문서와 보고서 작성의 기본, 한글 한 과목을 집중하는 단기과정",
    "description": "공문서와 보고서 작성의 기본, 한글 한 과목을 집중하는 단기과정입니다. 2027년 국민내일배움카드 승인 과정이며, 정원은 15명입니다.",
    "target": "근로자(재직자) · 국민내일배움카드 소지자",
    "duration": "13일 (총 39시간)",
    "schedule": "하루 3시간 · 개강 시간은 문의",
    "nationalSupport": true,
    "subsidyRate": "훈련비 45~100% 지원",
    "tuition": "234000",
    "selfPayEstimate": "0원 ~ 128,700원",
    "selfPayByType": {
      "general": 128700,
      "type1": 0,
      "type2Special": 0,
      "type2Youth": 117000
    },
    "certificationTags": [
      "ITQ 한글"
    ],
    "curriculum": [
      "문서 작성과 편집: 글자·문단 모양, 스타일",
      "표·차트, 수식과 그리기",
      "기출유형 모의고사와 개인별 보완"
    ]
  }
];

// 관리자 화면에 등록된 일반 강좌 (2027-01-01 홈페이지 내용 기준)
export const GENERAL_COURSES: (Course & { order: number })[] = [
  {
    "id": "seed-1",
    "tuition": "594000",
    "duration": "2개월 (총 99시간)",
    "description": "공공기관, 기업, 대학 입시 및 취업 시 가산점이 부여되는 대한상공회의소 국가기술자격증 과정입니다. 기초 엑셀 함수부터 데이터 분석, 액세스 쿼리 작성까지 1:1 개인별 맞춤 지도합니다.",
    "curriculum": [
      "1주차: 컴퓨터 일반 기초 이론 및 엑셀 기본 입력/셀 서식",
      "2주차: 필수 수식 및 주요 함수 (VLOOKUP, IF, INDEX, MATCH 등)",
      "3주차: 피벗테이블, 차트, 데이터 유효성 검사 및 분석 도구",
      "4주차: 매크로 작성, 컴활 1급 액세스(Access) DB 구축 및 쿼리",
      "5~6주차: 최근 5개년 최신 기출문제 모의고사 및 실전 대비 1:1 클리닉"
    ],
    "certificationTags": [
      "컴퓨터활용능력 2급"
    ],
    "featured": true,
    "order": 0,
    "target": "취업준비생, 공무원 준비생, 대학생, 직장인",
    "subsidyRate": "없음",
    "nationalSupport": false,
    "summary": "사무직 필수 자격증! 엑셀 실무 실습과 필기/실기 기출 집중 분석",
    "title": "컴퓨터활용능력 2급(필기+실기) 취득반",
    "selfPayEstimate": "일반수강",
    "schedule": "오전반(10:00~13:00) / 오후반(14:00~16:00) / 야간반(19:00~21:00)",
    "category": "자격증"
  },
  {
    "id": "seed-3",
    "selfPayEstimate": "일반수강",
    "subsidyRate": "없음",
    "schedule": "월/수/금 또는 화/목/토 (오후/야간반) · 토요일은 5명 이상 모집 시 개강",
    "category": "자격증",
    "summary": "경리·회계·재무 파트 취업 보증 수표! KcLep 프로그램 실무 실습",
    "order": 2,
    "description": "- 법인기업에 전반적으로 제공되는 회계자료 및 의사결정 내용을 회계처리할  수 있도록 체계적이고 전문적인 관리운영을 통해 현장중심의 실무능력을 배양할 수 있는 기업의 중추적인 회계실무자를 교육한다.\n\n- 회계상거래를 인식하고, 전표작성 등을 처리 및 관리하고, 재무상태를 파악함과 동시에 각계정을 정리, 마감하고 재무제표를 작성하며 기업운영에 있어 세법에 따라 부가가치세 신고 및 납부업무를 수행할 수 있다.\n\n- 더존프로그램을 활용한 장부관리, 전표관리, 결산관리, 부가가치세신고 등 수행능력을 종합적으로 익혀 국가공인자격인 전산회계(FAT1급) 자격증 취득을 할 수 있다.",
    "tuition": "393600",
    "title": "전산회계 (FAT1급) 자격증 취득과정",
    "nationalSupport": false,
    "duration": "1개월 (총 60시간)",
    "target": "회계·경리직 취업 희망자, 재직자, 자격증 단기 취득자",
    "featured": true,
    "curriculum": [
      "회계원리 및 자산, 부채, 자본, 수익, 비용의 처리",
      "KcLep 전산 프로그램 기본 메뉴 설정 및 기초 정보 등록",
      "일반전표 및 매입매출전표 입력, 결산 정리사항",
      "부가가치세 신고서 작성 및 원천징수 연말정산 실무",
      "기출문제 풀이 및 감점 예방 원포인트 레슨"
    ],
    "certificationTags": [
      "전산회계 1급",
      "전산회계 2급",
      "전산세무 2급"
    ]
  },
  {
    "id": "seed-5",
    "selfPayEstimate": "카드 유형별 상이",
    "summary": "눈높이에 맞춘 친절한 1:1 지도! 인터넷 검색, 카카오톡, 키오스크, 문서 기초",
    "title": "어르신 & 시니어 맞춤 컴퓨터 및 스마트폰 기초",
    "curriculum": [
      "1단계: 컴퓨터 키보드/마우스 적응, 한글 타자 연습",
      "2단계: 인터넷 정보 검색, 뉴스 보기, 유튜브 즐기기",
      "3단계: 스마트폰 사진 전송, 카카오톡 유용한 기능 활용",
      "4단계: 정부24 주민등록등본 발급, KTX 예매, 병원 예약",
      "5단계: 키오스크(음식점/병원/터미널) 실습 연습"
    ],
    "target": "50대 이상 시니어, 주부, 컴퓨터 초보자",
    "certificationTags": [
      "컴퓨터기초",
      "스마트폰활용"
    ],
    "category": "실무·기초",
    "schedule": "월/수/금 오전반 (10:30 ~ 12:00)",
    "duration": "상시 등록 (월 단위 수강)",
    "description": "컴퓨터 전원 켜기부터 타자 연습, 인터넷 장보기, KTX/버스 예매, 키오스크 체험, 간단한 한글 편지 쓰기까지 어르신들의 눈높이에 맞춰 천천히 친절하게 지도해 드립니다.",
    "nationalSupport": false,
    "tuition": "240000",
    "featured": true,
    "order": 4,
    "subsidyRate": "홍천군 지역 주민 할인 및 우대"
  },
  {
    "id": "seed-6",
    "nationalSupport": false,
    "schedule": "월/수 야간반 (19:00~21:00) / 토요반 (10:00~13:00) · 토요일은 5명 이상 모집 시 개강",
    "tuition": "240000",
    "category": "코딩·AI",
    "target": "초중고생, 대학생, 직장인, AI 활용 희망자",
    "curriculum": [
      "파이썬 변수, 조건문, 반복문, 함수 기초",
      "파이썬으로 인터넷 웹페이지 정보 가져오기 (웹 크롤링)",
      "챗GPT, Claude 등 생성형 AI 프롬프트 작성법",
      "AI 도구를 활용한 엑셀 자동화 및 보고서 자동 작성",
      "나만의 미니 AI 미니 프로젝트 완성"
    ],
    "order": 5,
    "featured": true,
    "title": "파이썬 코딩 & 생성형 AI 활용 입문",
    "selfPayEstimate": "일반수강",
    "duration": "1개월~2개월 (총 40시간)",
    "subsidyRate": "없음",
    "certificationTags": [
      "파이썬입문",
      "COS자격증",
      "생성형AI실무"
    ],
    "description": "4차 산업혁명 시대의 필수 교양! 파이썬의 기본 문법부터 데이터 수집(크롤링), 챗GPT 및 생성형 AI 도구를 활용하여 실무 생산성을 10배 높이는 초급 과정입니다.",
    "summary": "비전공자도 쉽게 배우는 프로그래밍 입문과 챗GPT/AI 업무 자동화"
  },
  {
    "id": "seed-7",
    "selfPayEstimate": "일반수강",
    "subsidyRate": "없음",
    "featured": false,
    "certificationTags": [
      "GTQ 포토샵 1급/2급",
      "GTQi 일러스트"
    ],
    "duration": "1.5개월 (총 30시간)",
    "summary": "디자인 입문부터 카드뉴스, 포스터, 유튜브 썸네일 제작까지!",
    "order": 6,
    "curriculum": [
      "포토샵 화면 구성 및 툴바 기본 기능 활용",
      "레이어, 마스크, 선택 영역 지정 및 이미지 보정",
      "펜툴 활용, 포스터 및 그래픽 효과 연출",
      "GTQ 1급 기출 문제 유형별 시간 관리 연습"
    ],
    "description": "한국생산성본부(KPC) 주관 국가공인 그래픽 자격증 과정입니다. 사진 보정, 합성, 텍스트 효과, 포스터 및 썸네일 디자인을 익히고 GTQ 1급/2급 자격증을 취득합니다.",
    "title": "GTQ 그래픽 자격증 (포토샵 & 일러스트)",
    "target": "디자인 관심자, 마케팅/사무 직군, 학생, 소상공인",
    "nationalSupport": false,
    "category": "자격증",
    "schedule": "화/목 오후반 (14:00~16:00) / 야간반 (19:00~21:00)",
    "tuition": "240000"
  },
  {
    "id": "seed-8",
    "title": "초·중·고 학생 방학특강",
    "featured": false,
    "selfPayEstimate": "일반수강",
    "tuition": "240000원",
    "duration": "방학특강 6주",
    "schedule": "토요일 (10:00~12:00 / 13:00~15:00) · 5명 이상 모집 시 개강",
    "category": "학생·특강",
    "description": "어린이 및 청소년의 논리적 사고력과 문제 해결력을 키워주는 맞춤형 SW 교육입니다. 학교 수행평가 대비 및 IT 관련 진학/특기자 전형 대비반입니다.",
    "certificationTags": [
      "COS Pro",
      "ITQ 학생"
    ],
    "order": 7,
    "nationalSupport": false,
    "curriculum": [
      "블록코딩(엔트리/스크래치) 게임 및 애니메이션 제작",
      "텍스트 코딩(파이썬/C언어) 프로그래밍 기초 문법",
      "수행평가 완벽 대비: 피지컬 컴퓨팅 및 알고리즘",
      "정보올림피아드 기초 기출문제 풀이"
    ],
    "subsidyRate": "형제/자매 수강 할인 10%",
    "summary": "초등 스크래치/엔트리부터 중고등 C언어/파이썬/ 컴퓨터활용능력/ITQ마스터",
    "target": "초등학생(4~6학년), 중학생, 고등학생"
  }
];

// 홈페이지 기본 강좌 목록 (데이터베이스를 못 읽을 때의 예비 목록이자, 관리자 화면의 '빠진 강좌 채우기' 기준)
export const CURRENT_COURSES: (Course & { order: number })[] = [...APPROVED_COURSES_2027, ...GENERAL_COURSES];
