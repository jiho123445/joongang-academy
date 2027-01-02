import { ACADEMY_YEARS } from '../lib/siteDates';
import { Course, Notice, FAQItem } from '../types';

export const COURSES_DATA: Course[] = [
  {
    id: 'course-1',
    title: '컴퓨터활용능력 2급/1급 취득반',
    category: '자격증',
    summary: '사무직 필수 자격증! 엑셀 및 액세스 실무 실습과 필기/실기 기출 집중 분석',
    description: '공공기관, 기업, 대학 입시 및 취업 시 가산점이 부여되는 대한상공회의소 국가기술자격증 과정입니다. 기초 엑셀 함수부터 데이터 분석, 액세스 쿼리 작성까지 1:1 개인별 맞춤 지도합니다.',
    target: '취업준비생, 공무원 준비생, 대학생, 직장인',
    duration: '1개월 ~ 2개월 (총 40~60시간)',
    schedule: '오전반(10:00~12:00) / 오후반(14:00~16:00) / 야간반(19:00~21:00)',
    nationalSupport: true,
    subsidyRate: '최대 100% 국비지원',
    tuition: '320000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['컴퓨터활용능력 1급', '컴퓨터활용능력 2급'],
    curriculum: [
      '1주차: 컴퓨터 일반 기초 이론 및 엑셀 기본 입력/셀 서식',
      '2주차: 필수 수식 및 주요 함수 (VLOOKUP, IF, INDEX, MATCH 등)',
      '3주차: 피벗테이블, 차트, 데이터 유효성 검사 및 분석 도구',
      '4주차: 매크로 작성, 컴활 1급 액세스(Access) DB 구축 및 쿼리',
      '5~6주차: 최근 5개년 최신 기출문제 모의고사 및 실전 대비 1:1 클리닉'
    ],
    featured: true
  },
  {
    id: 'course-2',
    title: '국민내일배움카드 사무자동화(OA) 국비지원반',
    category: '국비지원',
    summary: '구직자 및 재직자를 위한 정부 지원 100%~70% 실무 문서작성 종합과정',
    description: '실무에서 즉시 활용할 수 있는 한글, 엑셀, 파워포인트 핵심 기능을 습득하는 국비지원 표준 교육입니다. 훈련 장려금 지급 대상 과정입니다.',
    target: '국민내일배움카드 소지자 (실업자, 재직자, 졸업예정자)',
    duration: '2개월 (총 80시간)',
    schedule: '월~금 매일 2시간 (주간반 / 야간반 선택 가능)',
    nationalSupport: true,
    subsidyRate: '100% 전액지원 ~ 최대 85%',
    tuition: '450000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['ITQ 한글', 'ITQ 엑셀', 'ITQ 파워포인트'],
    curriculum: [
      '한글: 보고서 작성, 표 편집, 스타일 지정, 공문서 양식',
      '엑셀: 수식 계산, 매출 관리표, 그래프 시각화, 함수 활용',
      '파워포인트: 프레젠테이션 슬라이드 디자인, 애니메이션 효과',
      '종합 실무 프로젝트: 실제 회사 업무용 서식 제작 실습'
    ],
    featured: true
  },
  {
    id: 'course-3',
    title: '전산세무회계 (전산회계 1급/2급, 전산세무 2급)',
    category: '자격증',
    summary: '경리·회계·재무 파트 취업 보증 수표! KcLep 프로그램 실무 실습',
    description: '한국세무사회 국가공인 자격시험 대비반입니다. 기업의 전표작성, 회계원리, 부가가치세 및 원천징수 실무를 KcLep 세무회계 프로그램을 사용하여 체계적으로 교육합니다.',
    target: '회계·경리직 취업 희망자, 재직자, 자격증 단기 취득자',
    duration: '2개월 (총 60시간)',
    schedule: '월/수/금 또는 화/목/토 (오후/야간반)',
    nationalSupport: true,
    subsidyRate: '국비지원 최대 80%',
    tuition: '380000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['전산회계 1급', '전산회계 2급', '전산세무 2급'],
    curriculum: [
      '회계원리 및 자산, 부채, 자본, 수익, 비용의 처리',
      'KcLep 전산 프로그램 기본 메뉴 설정 및 기초 정보 등록',
      '일반전표 및 매입매출전표 입력, 결산 정리사항',
      '부가가치세 신고서 작성 및 원천징수 연말정산 실무',
      '기출문제 풀이 및 감점 예방 원포인트 레슨'
    ],
    featured: true
  },
  {
    id: 'course-4',
    title: '정보처리기능사 / 정보처리산업기사·기사',
    category: '자격증',
    summary: 'IT 전공자 & 비전공자를 위한 국가기술자격 시험 완벽 대비반',
    description: '소프트웨어 개발, 데이터베이스, 프로그래밍 언어 활용, 알고리즘 분석을 배우는 IT 분야 대표 자격증 과정입니다. 군복무 가산점 및 공무원 시험 가산점 필수 항목입니다.',
    target: 'IT 전공자, 군 입대 가산점 희망자, 공무원 준비생, 취업준비생',
    duration: '2개월 ~ 3개월',
    schedule: '화/목 야간반 (19:00~21:30) / 주말반 (토 10:00~14:00)',
    nationalSupport: true,
    subsidyRate: '국비지원 50%~80%',
    tuition: '400000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['정보처리기능사', '정보처리산업기사', '정보처리기사'],
    curriculum: [
      '알고리즘 기본 개념 및 순서도(Flowchart) 이해',
      'C언어, JAVA, Python 기초 문법 및 코드 분석',
      '데이터베이스 구축 및 SQL 명령어 (SELECT, INSERT 등)',
      '소프트웨어 공학, 애플리케이션 테스트, 네트워크 기초',
      '필기 핵심 요약 및 실기 프로그래밍 단답형 모의고사'
    ],
    featured: false
  },
  {
    id: 'course-5',
    title: '어르신 & 시니어 맞춤 컴퓨터 및 스마트폰 기초',
    category: '실무·기초',
    summary: '눈높이에 맞춘 친절한 1:1 지도! 인터넷 검색, 카카오톡, 키오스크, 문서 기초',
    description: '컴퓨터 전원 켜기부터 타자 연습, 인터넷 장보기, KTX/버스 예매, 키오스크 체험, 간단한 한글 편지 쓰기까지 어르신들의 눈높이에 맞춰 천천히 친절하게 지도해 드립니다.',
    target: '50대 이상 시니어, 주부, 컴퓨터 초보자',
    duration: '상시 등록 (월 단위 수강)',
    schedule: '월/수/금 오전반 (10:30 ~ 12:00)',
    nationalSupport: false,
    subsidyRate: '홍천군 지역 주민 할인 및 우대',
    tuition: '150000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['컴퓨터기초', '스마트폰활용'],
    curriculum: [
      '1단계: 컴퓨터 키보드/마우스 적응, 한글 타자 연습',
      '2단계: 인터넷 정보 검색, 뉴스 보기, 유튜브 즐기기',
      '3단계: 스마트폰 사진 전송, 카카오톡 유용한 기능 활용',
      '4단계: 정부24 주민등록등본 발급, KTX 예매, 병원 예약',
      '5단계: 키오스크(음식점/병원/터미널) 실습 연습'
    ],
    featured: true
  },
  {
    id: 'course-6',
    title: '파이썬 코딩 & 생성형 AI 활용 입문',
    category: '코딩·AI',
    summary: '비전공자도 쉽게 배우는 프로그래밍 입문과 챗GPT/AI 업무 자동화',
    description: '4차 산업혁명 시대의 필수 교양! 파이썬의 기본 문법부터 데이터 수집(크롤링), 챗GPT 및 생성형 AI 도구를 활용하여 실무 생산성을 10배 높이는 초급 과정입니다.',
    target: '초중고생, 대학생, 직장인, AI 활용 희망자',
    duration: '1.5개월 (총 36시간)',
    schedule: '월/수 야간반 (19:00~21:00) / 토요반 (10:00~13:00)',
    nationalSupport: true,
    subsidyRate: 'K-디지털 / 내일배움카드 지원',
    tuition: '360000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['파이썬입문', 'COS자격증', '생성형AI실무'],
    curriculum: [
      '파이썬 변수, 조건문, 반복문, 함수 기초',
      '파이썬으로 인터넷 웹페이지 정보 가져오기 (웹 크롤링)',
      '챗GPT, Claude 등 생성형 AI 프롬프트 작성법',
      'AI 도구를 활용한 엑셀 자동화 및 보고서 자동 작성',
      '나만의 미니 AI 미니 프로젝트 완성'
    ],
    featured: true
  },
  {
    id: 'course-7',
    title: 'GTQ 그래픽 자격증 (포토샵 & 일러스트)',
    category: '자격증',
    summary: '디자인 입문부터 카드뉴스, 포스터, 유튜브 썸네일 제작까지!',
    description: '한국생산성본부(KPC) 주관 국가공인 그래픽 자격증 과정입니다. 사진 보정, 합성, 텍스트 효과, 포스터 및 썸네일 디자인을 익히고 GTQ 1급/2급 자격증을 취득합니다.',
    target: '디자인 관심자, 마케팅/사무 직군, 학생, 소상공인',
    duration: '1.5개월 (총 30시간)',
    schedule: '화/목 오후반 (14:00~16:00) / 야간반 (19:00~21:00)',
    nationalSupport: true,
    subsidyRate: '국비지원 50%~80%',
    tuition: '300000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['GTQ 포토샵 1급/2급', 'GTQi 일러스트'],
    curriculum: [
      '포토샵 화면 구성 및 툴바 기본 기능 활용',
      '레이어, 마스크, 선택 영역 지정 및 이미지 보정',
      '펜툴 활용, 포스터 및 그래픽 효과 연출',
      'GTQ 1급 기출 문제 유형별 시간 관리 연습'
    ],
    featured: false
  },
  {
    id: 'course-8',
    title: '초·중·고 학생 방학특강 & 코딩 올림피아드',
    category: '학생·특강',
    summary: '초등 스크래치/엔트리부터 중고등 C언어/파이썬 및 정보올림피아드',
    description: '어린이 및 청소년의 논리적 사고력과 문제 해결력을 키워주는 맞춤형 SW 교육입니다. 학교 수행평가 대비 및 IT 관련 진학/특기자 전형 대비반입니다.',
    target: '초등학생(4~6학년), 중학생, 고등학생',
    duration: '방학특강 4주 / 정규 주말반',
    schedule: '토요일 (10:00~12:00 / 13:00~15:00)',
    nationalSupport: false,
    subsidyRate: '형제/자매 수강 할인 10%',
    tuition: '200000',
    selfPayEstimate: '카드 유형별 상이',
    certificationTags: ['COS Pro', 'ITQ 학생', '정보올림피아드'],
    curriculum: [
      '블록코딩(엔트리/스크래치) 게임 및 애니메이션 제작',
      '텍스트 코딩(파이썬/C언어) 프로그래밍 기초 문법',
      '수행평가 완벽 대비: 피지컬 컴퓨팅 및 알고리즘',
      '정보올림피아드 기초 기출문제 풀이'
    ],
    featured: false
  }
];

export const NOTICES_DATA: Notice[] = [
  {
    id: 'notice-1',
    title: '2026년도 국민내일배움카드 국비지원 과정 신규 수강생 모집 안내',
    date: '2026-08-01',
    category: '국비지원',
    content: '2026년 하반기 국민내일배움카드 국비지원 신규 과정을 개강합니다.\n- 대상: 구직자, 재직자, 졸업예정자, 영세자영업자\n- 개강 과정: 컴퓨터활용능력 2급/1급, 전산세무회계, 사무자동화(OA)\n- 혜택: 훈련비 최대 100% 지원 및 출석율에 따른 매월 훈련장려금 지급\n- 문의: 033-433-1926 ~ 7 (학원 방문 및 전화 상담 환영)',
    important: true
  },
  {
    id: 'notice-2',
    title: '제8회 대한상공회의소 컴활 / ITQ 국가기술자격시험 시험일정 및 원서접수',
    date: '2026-07-25',
    category: '시험일정',
    content: '대한상공회의소 및 한국생산성본부 주관 자격시험 일정 안내입니다.\n본 학원은 상시시험 지정 시험장 연습 장비와 동일한 사양의 PC로 교육을 진행하고 있습니다.\n원서 접수 대행 및 1:1 기출 체크를 지원해 드립니다.',
    important: true
  },
  {
    id: 'notice-3',
    title: '홍천 중앙정보처리학원 모바일 겸용 반응형 홈페이지 리뉴얼 오픈!',
    date: '2026-07-15',
    category: '학원소식',
    content: '스마트폰과 태블릿, PC 어디서나 편리하게 수강정보를 확인하고 간편하게 수강 문의를 신청할 수 있도록 홈페이지가 개편되었습니다.\n많은 이용 부탁드립니다.',
    important: false
  },
  {
    id: 'notice-4',
    title: '어르신·시니어 맞춤 스마트폰 & 컴퓨터 기초반 수시 개강',
    date: '2026-07-02',
    category: '모집안내',
    content: '어르신들을 위한 느리고 친절한 컴퓨터 타자/인터넷/스마트폰 기초반이 매주 월요일 수시 개강합니다. 부모님을 위한 귀한 선물이 될 수 있습니다.',
    important: false
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    category: '국비지원',
    question: '국민내일배움카드가 무엇이며, 누구나 발급받을 수 있나요?',
    answer: '국민내일배움카드는 직업훈련을 받으려는 국민(구직자, 재직자, 자영업자 등)에게 국가에서 훈련비를 지원하는 카드입니다. 공무원, 사립학교 교직원, 고소득 자영업자 등 일부 대상 제외자는 있으며, HRD-Net(www.hrd.go.kr) 또는 홍천고용센터에서 발급 신청이 가능합니다. 저희 학원에 방문하시면 카드 발급 과정을 친절히 안내해 드립니다.'
  },
  {
    category: '국비지원',
    question: '국비지원을 받으면 수강료가 완전히 무료인가요?',
    answer: '유형(취업지원제도 1유형, 2유형, 일반구직자, 재직자 등)에 따라 지원율이 45% ~ 100%로 다릅니다. 전액 무료(자부담 0원) 대상자도 매우 많으며, 약간의 자부담금이 발생하는 경우도 훈련 수료 및 취업 시 환급받을 수 있는 제도가 있습니다.'
  },
  {
    category: '수강관련',
    question: '컴퓨터를 전혀 모르는 독수리 타자 초보자도 수강 가능한가요?',
    answer: '네, 당연히 가능합니다! 저희 중앙정보처리학원은 1999년부터 홍천 지역 주민분들의 컴퓨터 눈높이 교육을 담당해 왔습니다. 1인 1대 최신 PC 환경에서 원장님 및 전문 강사진이 1:1 맞춤형으로 친절하게 지도해 드리므로 걱정 없이 방문해 주세요.'
  },
  {
    category: '자격증',
    question: '컴퓨터활용능력 2급 또는 1급 취득까지 보통 얼마나 걸리나요?',
    answer: '컴활 2급의 경우 보통 3~4주, 컴활 1급의 경우 6~8주 정도 소요됩니다. 개인별 학습 속도에 따라 맞춤형 보충 학습과 기출 모의고사 특강을 제공하여 합격률을 높여 드립니다.'
  },
  {
    category: '위치/주차',
    question: '학원 위치와 주차장은 어디에 있나요?',
    answer: '강원도 홍천군 홍천읍 신장대로 48 2층 (홍천여자고등학교 인근 중앙약국 맞은편)에 위치해 있습니다. 주차는 학원 앞 유료 노상주차장을 이용해 주세요.'
  }
];

export const ACADEMY_INFO = {
  name: '홍천 중앙정보처리학원',
  englishName: 'Jungang Information Processing Computer Institute',
  foundedYear: 1999,
  slogan: `${ACADEMY_YEARS}년 전통의 홍천 대표 IT·컴퓨터 전문 교육기관`,
  director: '홍천 중앙정보처리학원 원장',
  address: '강원도 홍천군 홍천읍 신장대로 48, 2층',
  phone: '033-433-1926~7',
  phoneClean: '0334331926',
  fax: '033-433-1928',
  email: 'jiho@jahrd.co.kr',
  businessHours: '평일 09:00~21:30 | 토·일·공휴일 휴무',
  domain: 'https://jahrd.co.kr/',
  enrollmentUrl: 'https://class-apply.vercel.app/',
  busInfo: '홍천시외버스터미널 도보 5분 / 중앙약국 맞은편 하차',
  features: [
    { title: '1999년 설립 전통', desc: `${ACADEMY_YEARS}년 이상 축적된 깊은 교육 노하우와 지역 사회 신뢰` },
    { title: '국민내일배움카드 지정', desc: '고용노동부 인정 국비지원 지정 훈련기관 (최대 100% 지원)' },
    { title: '1인 1대 최신 PC 환경', desc: '시험장과 동일한 최고 사양 컴퓨터 및 인체공학 좌석' },
    { title: '1:1 밀착 소수정예', desc: '개인별 학습 속도에 맞춘 꼼꼼한 실무 중심 맞춤형 지도' },
    { title: '높은 자격증 합격률', desc: '컴활, 전산세무회계, 정보처리 기출문제 분석집 및 특강' },
    { title: '취업 및 사후관리', desc: '이력서/자기소개서 교정 및 홍천지역 협력업체 취업 연계' }
  ]
};

// 자료실 - 과정별 분류 목록 ('공통'은 특정 과정에 한정되지 않는 일반 서식용)
export const MATERIAL_COURSE_CATEGORIES: string[] = [
  '공통',
  ...COURSES_DATA.map((c) => c.title),
];

// 자료실 - 자료 유형 목록
export const MATERIAL_TYPES = ['학원서식', '예제서식', '채점프로그램'] as const;
