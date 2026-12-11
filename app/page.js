import {
  LogoMark, HeroArt, ArtSpeech, ArtSensory, ArtPlay, ArtCognitive, IconDoctor, IconTeam, IconSubway,
  IconAssessment, FieldBadge, DoctorAvatar, Avatar, RoleIcon, Honu, FlowerRow,
} from './illustrations';
import { SITE } from './site';

// ───── 자주 바뀌는 정보는 여기서 고치면 됩니다 ─────
const PHONE = '031-8042-3275';
const PHONE_TEL = 'tel:03180423275';
const EMAIL = 'info@alohakidscenter.com';
const ADDRESS = '경기도 고양시 덕양구 권율대로 685, 4층 404 · 405호 (원흥동, SIB 타워)';
const CLINIC = '서울알로하정신건강의학과의원';
const CLINIC_ROOM = '같은 층 409호';
const NAVER_PLACE = 'https://m.place.naver.com/place/1660571005/home';
const NAVER_TALK = 'https://talk.naver.com/profile/w4dvk3';
const KAKAO = 'https://pf.kakao.com/_ImSWxj';
const BLOG = 'https://blog.naver.com/alohakidsclinic';
const MAP_QUERY = '경기도 고양시 덕양구 권율대로 685 SIB타워';
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=ko&z=17&output=embed`;
const KAKAO_MAP = `https://map.kakao.com/link/search/${encodeURIComponent('고양시 덕양구 권율대로 685')}`;
const HOURS = [
  ['월 ~ 금', '09:50 ~ 19:00'],
  ['토요일', '09:50 ~ 16:00'],
  ['일요일 · 공휴일', '휴무'],
];

const PROGRAMS = [
  {
    name: '언어치료', Art: ArtSpeech,
    desc: '말을 알아듣고 표현하는 데 어려움이 있는 아이에게 필요한 치료예요. 아이의 언어 수준을 살펴보고, 놀이와 대화 속에서 이해하는 말과 표현하는 말을 함께 키워 갑니다.',
    points: ['수용언어 · 표현언어 향상', '호흡 · 발성 훈련', '조음 기관 훈련으로 또렷한 발음'],
  },
  {
    name: '감각통합치료', Art: ArtSensory,
    desc: '몸과 주변에서 들어오는 여러 감각을 정리하고 묶어서, 원하는 움직임으로 옮기는 데 어려움이 있는 아이를 돕습니다. 그네, 볼풀, 평균대 같은 활동으로 즐겁게 몸을 쓰며 배워요.',
    points: ['대근육 · 소근육 발달', '효율적인 신체 활동', '옷 입기 · 숟가락 쓰기 같은 자조 기술'],
  },
  {
    name: '놀이치료', Art: ArtPlay,
    desc: '아이에게 놀이는 마음을 표현하는 가장 자연스러운 말이에요. 놀이를 관찰해 아이의 마음과 발달 수준을 이해하고, 놀이를 통해 속상한 마음을 풀어내며 자라도록 돕습니다.',
    points: ['말로 표현하기 어려운 마음 다루기', '정서 안정과 자신감', '발달과 사회성 향상'],
  },
  {
    name: '인지치료', Art: ArtCognitive,
    desc: '생각하고 배우는 힘을 키우는 치료예요. 발달이 고르지 않거나 불안이 큰 아이가 몸과 마음이 안정된 상태에서 배우고, 문제를 풀고, 집중하는 힘을 기르도록 돕습니다.',
    points: ['학습 · 문제 해결 능력', '주의 집중력', '안정된 상태에서 자연스러운 적응'],
  },
];

const ROLES = [
  {
    kind: 'checkup', title: '영유아 발달정밀검사 의료기관',
    desc: `영유아 건강검진 발달평가에서 '심화평가 권고'를 받은 아이는 발달정밀검사를 받게 돼요. ${CLINIC}은 덕양구의 영유아 발달정밀검사 의료기관 중 한 곳이에요.`,
  },
  {
    kind: 'school', title: '특수교육대상자 진단 · 평가 검사 위탁기관',
    desc: '교육지원청의 특수교육대상자 진단 · 평가 검사를 진행하는 위탁기관입니다.',
  },
  {
    kind: 'sprout', title: '경계선 지능 학생 지원 사업 참여기관',
    desc: '경계선 지능으로 학습과 학교생활에 어려움을 겪는 학생을 돕는 지원 사업에 함께하고 있어요.',
  },
  {
    kind: 'card', title: '꿈이든 카드 방과 후 지원기관',
    desc: '꿈이든 카드를 사용할 수 있는 방과 후 지원기관이에요.',
  },
];

const GIVING = [
  { kind: 'book', name: '세계교육문화원', desc: '세계교육문화원을 후원합니다.' },
  { kind: 'lunch', name: '대한적십자사', desc: '결식아동에게 도시락을 선물하는 황금도시락 캠페인에 참여하고 있어요.' },
  { kind: 'umbrella', name: '초록우산 어린이재단', desc: '취약계층 아동의 심리치료비를 지원하는 캠페인에 참여하고 있어요.' },
  { kind: 'heart', name: '세이브더칠드런', desc: '세이브더칠드런을 후원합니다.' },
];

// 센터 사진 — public/photos 폴더. size: big(2칸×2줄) | wide(2칸) | 빈칸(1칸)
const PHOTOS = [
  { src: '/photos/waiting.webp', name: '대기실', desc: '알로하 무지개가 반겨 주는 대기실이에요. 아이와 보호자가 편히 쉬며 기다릴 수 있어요.', size: 'big', pos: '72% center' },
  { src: '/photos/sensory.webp', name: '감각통합치료실', desc: '그네와 트램펄린, 터널이 있는 넓은 치료실에서 마음껏 몸을 움직여요.', size: 'wide', pos: 'center 78%' },
  { src: '/photos/play.webp', name: '놀이치료실', desc: '햇살 드는 큰 창 앞에서 인형의 집과 소꿉놀이로 마음을 표현해요.' },
  { src: '/photos/speech.webp', name: '언어치료실', desc: '아이 눈높이에 맞춘 책상과 교구로 즐겁게 말을 배워요.' },
  { src: '/photos/cognitive.webp', name: '인지치료실', desc: '교구를 가려 정돈해 두어 아이가 과제에 집중하기 좋아요.' },
  { src: '/photos/library.webp', name: '그림책 공간', desc: '그림책과 인형이 가득한 책장 앞에서 쉬어 가요.' },
  { src: '/photos/hallway.webp', name: '치료실 복도', desc: '치료실이 나란히 이어진 밝고 아늑한 복도예요.', size: 'wide', pos: 'center 40%' },
];

const WORRIES = [
  '또래보다 말이 늦거나, 말을 잘 알아듣지 못하는 것 같아요',
  '발음이 부정확하거나 말을 더듬어요',
  '몸 움직임이 서툴고 자주 넘어지거나 부딪혀요',
  '소리, 촉감, 움직임에 유난히 예민하거나 둔해요',
  '감정 조절이 어렵고 친구들과 어울리기 힘들어해요',
  '집중하기 어렵고 배우는 속도가 느린 것 같아요',
];

const ASSESSMENTS = [
  {
    title: '언어 평가', color: '#FDEEE3',
    items: [
      '언어발달: 영유아 언어발달검사(SELSI), 취학전 아동의 수용언어 및 표현언어 발달 척도(PRES), 언어이해 인지력 검사, 언어문제 해결력 검사, MCDI-K, EASIC 등',
      '유창성: 말더듬 측정검사(SSI), 파라다이스 유창성 검사(P-FA)',
      '조음: 우리말 조음 음운 평가, 한국어 자동화 음운변동 분석',
    ],
  },
  {
    title: '발달 평가', color: '#EAF2EC',
    items: ['베일리 영유아 발달검사(BSID-IV)', '사회성숙도검사(SMS)', 'DTVP, DDST', 'Sensory Profile(감각 프로파일)'],
  },
  {
    title: '심리 · 성격 평가', color: '#F0ECF7',
    items: ['종합심리평가(풀배터리)', '지능검사(웩슬러)', '기질 · 성격검사(TCI, MMPI)', '그림검사 · 투사적 성격검사', '부모 양육태도 검사'],
  },
];

const DIRECTOR = {
  name: '장진혁 원장',
  title: '정신건강의학과 전문의',
  lines: [
    `${CLINIC} 원장`,
    '서울대학교병원 전임의 · 임상강사, 진료협력의사',
    '동국대학교 일산병원 전공의 (성인 · 소아 클리닉)',
    '블레스병원 진료부장 (성인 · 소아 클리닉)',
    '경기도교육청 학교방문지원사업 정신건강전문가',
    '고양교육지원청 자문의',
  ],
  societies: '대한신경정신의학회 · 대한소아청소년정신의학회 · 대한수면정신의학회 · 한국학교정신건강의학회 · 대한수면의학회 정회원',
};

// 치료진 — 분야별로 묶었습니다. hair: long | bob | bun | ponytail | short(남성)
const TEAM_GROUPS = [
  {
    kind: 'speech', field: '언어치료', members: [
      {
        name: '김지현', creds: ['언어재활사 1급'],
        lines: ['언어치료학 석사', '前) 구미 프랜즈발달지원센터 언어치료사', '前) 구미시 장애인종합복지관'],
        avatar: { bg: '#FDEEE3', hair: 'bob', hairColor: '#3B2A24', shirt: '#F6A98C' },
      },
      {
        name: '김은영', creds: ['언어재활사 1급'],
        lines: ['언어치료학과 졸업, 대학원 언어치료 전공', '前) 국공립 장애전담 금관어린이집', '前) 인제발달센터 · 샤인아동발달센터'],
        avatar: { bg: '#FDEEE3', hair: 'bun', hairColor: '#4A3228', shirt: '#8FC5BB' },
      },
      {
        name: '김예흰', creds: ['언어재활사 1급'],
        lines: ['언어치료학 학사 · 석사', '前) 부산 해오름아동발달센터 · 김해 인제발달센터', '前) 연세아이들소아청소년과 부설 발달센터'],
        avatar: { bg: '#FDEEE3', hair: 'ponytail', hairColor: '#2E2220', shirt: '#CBBFE3' },
      },
      {
        name: '장은영', creds: ['언어재활사 2급'],
        lines: ['언어치료학과 졸업, 대학원 언어치료 전공', '前) 한림대학교 연구원', '前) 일산미래아이마디메디아동발달센터'],
        avatar: { bg: '#FDEEE3', hair: 'long', hairColor: '#5A3B2E', shirt: '#F6C25B' },
      },
    ],
  },
  {
    kind: 'sensory', field: '감각통합치료 · 인지치료', members: [
      {
        name: '최건희', creds: ['작업치료사'],
        lines: ['작업치료학과 졸업', '前) 대한감각통합치료학회 교육위원', '前) 가톨릭대학교 성바오로병원', '前) 서울시립 영등포장애인복지관 (9년)'],
        avatar: { bg: '#EAF2EC', hair: 'bun', hairColor: '#2E2220', shirt: '#F6C25B' },
      },
      {
        name: '김인혜', creds: ['작업치료사', '감각발달재활사'],
        lines: ['연세대학교 작업치료학과 졸업', '연세대학교 대학원 작업치료학 석사', '現) 국립재활원 운동재활과 연구원'],
        avatar: { bg: '#EAF2EC', hair: 'long', hairColor: '#2E2220', shirt: '#8FC5BB' },
      },
    ],
  },
  {
    kind: 'psych', field: '놀이치료', members: [
      {
        name: '방예슬', creds: ['청소년상담사', '놀이심리상담사'],
        lines: ['숙명여자대학교 아동복지학과 · 교육심리학과 학사', '숙명여자대학교 놀이치료학과 석사', '前) 초록우산 어린이재단'],
        avatar: { bg: '#F0ECF7', hair: 'ponytail', hairColor: '#5A3B2E', shirt: '#F6A98C' },
      },
      {
        name: '성유경', creds: ['청소년상담사 1급', '임상심리사 2급', '전문상담사 2급'],
        lines: ['임상심리학 석사, 박사 수료', '영남대학교의료원 정신건강의학과 임상심리실 수련', '前) 대구한의대학교 대학원 미술심리치료학과 비전임교수', '前) 김미경아동발달지원센터 심리상담 · 검사 (8년)'],
        avatar: { bg: '#F0ECF7', hair: 'bob', hairColor: '#7A4E36', shirt: '#6BAF9B' },
      },
      {
        name: '김명희', creds: ['놀이심리상담사'],
        lines: ['아동교육학과 졸업', '명지대학교 통합치료대학원 아동심리치료학과 (놀이치료 전공)', '유치원 정교사 · 보육교사 1급'],
        avatar: { bg: '#F0ECF7', hair: 'long', hairColor: '#4A3228', shirt: '#F6C25B' },
      },
    ],
  },
  {
    kind: 'assess', field: '심리검사', note: '대학병원에서 수련하며 검사를 해 온 임상심리사들이 직접 맡아요. 지금도 대학병원에서 검사하는 선생님이 함께해, 점수 너머 아이의 모습까지 꼼꼼히 읽어 드립니다.', members: [
      {
        name: '이혜원', creds: ['정신건강임상심리사', '임상심리전문가', '청소년상담사'],
        lines: ['임상심리학 박사 수료', '가톨릭대 서울성모병원 정신건강의학과 수련', '現) 가톨릭대 은평성모병원', '前) 서울특별시 어린이병원'],
        avatar: { bg: '#FFF1D6', hair: 'long', hairColor: '#4A3228', shirt: '#8FC5BB' },
      },
      {
        name: '목정연', creds: ['정신건강임상심리사'],
        lines: ['성균관대학교 임상심리학 석사', '가톨릭대 서울성모병원 정신건강의학과 수련', '前) 강남세브란스병원'],
        avatar: { bg: '#FFF1D6', hair: 'ponytail', hairColor: '#2E2220', shirt: '#CBBFE3' },
      },
      {
        name: '최미란', creds: ['정신건강임상심리사', '임상심리전문가', '청소년상담사'],
        lines: ['서강대학교 대학원 상담 및 임상심리학 석사', '가톨릭대 부천성모병원 정신건강의학과 수련', '前) 가톨릭대 은평성모병원'],
        avatar: { bg: '#FFF1D6', hair: 'long', hairColor: '#2E2220', shirt: '#F08F72', glasses: true },
      },
      {
        name: '김하민', creds: ['정신건강임상심리사', '청소년상담사'],
        lines: ['심리학 석사', '전북대학교병원 정신건강의학과 수련', '前) 전북대학교 병원형 Wee센터'],
        avatar: { bg: '#FFF1D6', hair: 'short', hairColor: '#2E2220', shirt: '#6BAF9B' },
      },
    ],
  },
];

const STEPS = [
  { title: '예약', desc: '전화, 네이버 톡톡, 카카오톡 채널로 편하게 예약해 주세요. 모든 진료와 치료는 예약제예요.', bg: '#FDEEE3', color: '#8A3B2A' },
  { title: '전문의 진료', desc: `첫 방문은 ${CLINIC}(${CLINIC_ROOM})으로 와 주세요. 전문의가 아이를 만나 필요한 평가와 치료 계획을 세웁니다.`, bg: '#EAF2EC', color: '#2F6F62' },
  { title: '평가와 치료', desc: '언어재활사, 작업치료사, 임상심리사 등 분야별 치료진이 아이를 평가하고 치료를 진행해요.', bg: '#F0ECF7', color: '#54467A' },
  { title: '경과 확인', desc: '정기적으로 다시 평가해 아이가 얼마나 자랐는지 살펴보고, 전문의 · 치료진 · 보호자가 함께 다음 계획을 상의합니다.', bg: '#FFF1D6', color: '#7A5510' },
];

const FAQS = [
  {
    q: '삼송이나 원흥에서 아이 언어치료를 받을 곳을 찾고 있어요.',
    a: '알로하 아동발달센터는 원흥역 6번 출구 바로 앞에 있어 삼송역에서도 한 정거장이에요. 언어재활사 선생님들이 먼저 아이의 언어 발달을 평가하고, 말이 늦거나 발음이 부정확한 아이, 말을 더듬는 아이에게 맞춰 언어치료를 진행합니다.',
  },
  {
    q: '감각통합치료나 놀이치료도 함께 받을 수 있나요?',
    a: '네. 한 센터 안에서 언어치료, 감각통합치료, 놀이치료, 인지치료를 함께 받을 수 있어요. 여러 곳을 오가지 않아도 되고, 정기 평가 때 전문의와 치료진이 함께 아이의 경과를 살펴요. 원흥 · 삼송 · 지축은 물론 화정, 일산, 은평구에서도 오시기 편합니다.',
  },
  {
    q: '고양시에서 아이 발달검사를 받으려면 어떻게 하나요?',
    a: `먼저 ${CLINIC} 전문의 진료를 받으신 뒤, 아이에게 필요한 언어 · 발달 · 심리 평가를 진행합니다. 영유아 건강검진에서 '심화평가 권고'를 받았다면 영유아 발달정밀검사도 받으실 수 있어요.`,
  },
  {
    q: "영유아 건강검진에서 '심화평가 권고'를 받았어요.",
    a: `영유아 건강검진 발달평가에서 '심화평가 권고'가 나오면 영유아 발달정밀검사 의료기관에서 정밀검사를 받게 됩니다. ${CLINIC}은 덕양구의 영유아 발달정밀검사 의료기관 중 한 곳이에요. 전화나 톡톡으로 문의해 주시면 예약을 도와드릴게요.`,
  },
  {
    q: '처음 방문할 때는 어디로 가면 되나요?',
    a: `첫 방문은 같은 층 409호 ${CLINIC}으로 와 주세요. 정신건강의학과 전문의가 아이를 먼저 만나 필요한 평가와 치료 계획을 세운 뒤, 404 · 405호 발달센터에서 평가와 치료를 이어 갑니다.`,
  },
  {
    q: '어떤 치료가 필요한지 잘 모르겠어요.',
    a: '괜찮습니다. 처음부터 치료를 정해 오실 필요는 없어요. 전문의 진료와 평가를 거쳐 언어치료, 감각통합치료, 놀이치료, 인지치료 가운데 아이에게 맞는 치료를 함께 정해 드려요.',
  },
  {
    q: '진단을 받으면 기록에 남을까 봐 걱정돼요.',
    a: '단순히 발달이 조금 늦은 아이는 F코드(정신건강의학과 질병 코드)가 아닌 R코드(발달지연)로 우선 진단합니다. 진단과 관련해 걱정되는 점은 진료 때 편하게 여쭤봐 주세요.',
  },
  {
    q: '진단이나 약물치료는 어디서 하나요?',
    a: `진단과 약물 처방은 ${CLINIC} 전문의가 맡고, 발달센터에서는 평가와 치료를 진행합니다. 같은 층에 있어 진료와 치료가 자연스럽게 이어지고, 정기 평가도 전문의와 치료진이 함께 살펴봅니다.`,
  },
  {
    q: '운영 시간이 어떻게 되나요?',
    a: '평일은 오전 9시 50분부터 오후 7시까지, 토요일은 오전 9시 50분부터 오후 4시까지입니다. 일요일과 공휴일은 쉽니다. 모든 진료와 치료는 예약제예요.',
  },
  {
    q: '삼송, 화정, 일산, 은평구에서도 다니기 편한가요?',
    a: '센터는 3호선 원흥역 6번 출구 바로 앞 SIB 타워 4층에 있습니다. 3호선으로 삼송역 · 원당역에서 한 정거장, 지축역 · 화정역에서 두 정거장이고, 서울 은평구 구파발역에서는 세 정거장이에요. 일산의 백석 · 마두 · 주엽역에서도 3호선 한 번이면 오실 수 있어 고양시 덕양구와 일산, 서울 은평구 어디서든 다니기 편합니다.',
  },
  {
    q: '예약은 어떻게 하나요?',
    a: `전화(${PHONE}), 네이버 톡톡, 카카오톡 채널로 문의해 주세요. 아이의 어려움을 간단히 듣고 첫 진료 일정을 잡아 드립니다.`,
  },
];

// 검색엔진과 AI가 센터 정보를 정확히 읽도록 돕는 구조화 데이터
const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE}/#center`,
    name: '알로하 아동발달센터',
    alternateName: ['알로하키즈 발달클리닉', 'Aloha Kids Development Clinic'],
    description: `3호선 원흥역 6번 출구 앞 아동발달센터. ${CLINIC} 부설로, 정신건강의학과 전문의 진료 후 언어치료, 감각통합치료, 놀이치료, 인지치료와 발달 · 언어 · 심리 평가를 합니다.`,
    url: `${SITE}/`,
    logo: `${SITE}/icon.svg`,
    image: `${SITE}/og.png`,
    telephone: '+82-31-8042-3275',
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '권율대로 685, SIB 타워 4층 404 · 405호',
      addressLocality: '고양시 덕양구',
      addressRegion: '경기도',
      addressCountry: 'KR',
    },
    areaServed: ['고양시 원흥동', '삼송동', '지축동', '화정동', '원당', '행신동', '향동동', '고양시 덕양구', '고양시 일산동구', '고양시 일산서구', '서울 은평구'].map((name) => ({ '@type': 'Place', name })),
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:50', closes: '19:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:50', closes: '16:00' },
    ],
    knowsAbout: ['영유아 발달정밀검사', '특수교육대상자 진단 · 평가', '언어치료', '감각통합치료', '놀이치료', '인지치료', '아동 발달평가', '언어평가', '아동 심리평가'],
    sameAs: [NAVER_PLACE, BLOG],
    parentOrganization: { '@type': 'MedicalClinic', name: CLINIC, telephone: '+82-31-523-3275' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" fill="currentColor" /></svg>
);
const TalkIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.5 1.4 4.7 3.6 6.1L5 21l4.1-2.4c.9.2 1.9.4 2.9.4 5.5 0 10-3.6 10-8s-4.5-8-10-8z" fill="currentColor" /></svg>
);

function ContactButtons({ center = false }) {
  return (
    <div className="hero-actions" style={center ? { justifyContent: 'center' } : undefined}>
      <a href={PHONE_TEL} className="btn btn-lg">전화 예약 {PHONE}</a>
      <a href={NAVER_TALK} className="btn-soft" target="_blank" rel="noopener noreferrer">네이버 톡톡</a>
      <a href={KAKAO} className="btn-soft" target="_blank" rel="noopener noreferrer">카카오톡 채널</a>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <header>
        <div className="container header-inner">
          <a href="#top" className="logo"><LogoMark />알로하 아동발달센터</a>
          <nav className="nav" aria-label="주 메뉴">
            <a href="#programs">치료 프로그램</a>
            <a href="#assessment">발달 평가</a>
            <a href="#team">치료진</a>
            <a href="#guide">이용 안내</a>
            <a href="#location">오시는 길</a>
            <a href={PHONE_TEL} className="btn">예약 {PHONE}</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="container hero">
          <div className="hero-text">
            <span className="pill">원흥역 6번 출구 앞 · {CLINIC} 부설</span>
            <h1>아이의 속도에 맞춰, 천천히 함께 자라요</h1>
            <p className="hero-lead">
              알로하 아동발달센터는 아이의 언어, 감각, 인지, 마음의 발달을 살피고 돕는 곳이에요.
              정신건강의학과 전문의의 진료로 시작해, 분야별 치료진이 아이에게 꼭 맞는 치료를 함께 이어 갑니다.
            </p>
            <ContactButtons />
          </div>
          <div className="hero-art"><HeroArt /></div>
        </section>

        <section className="container" style={{ paddingBottom: 72 }}>
          <div className="highlights">
            <div className="highlight">
              <IconDoctor />
              <div>
                <h3>전문의 진료로 시작해요</h3>
                <p>첫 방문 때 같은 층 의원의 전문의가 아이를 먼저 만나 치료 계획을 세워요. 서울대학교병원 진료협력 의료기관입니다.</p>
              </div>
            </div>
            <div className="highlight">
              <IconTeam />
              <div>
                <h3>분야별 치료진이 함께해요</h3>
                <p>언어재활사, 작업치료사, 임상심리사, 놀이치료사가 한 아이를 여러 방향에서 함께 살핍니다.</p>
              </div>
            </div>
            <div className="highlight">
              <IconSubway />
              <div>
                <h3>원흥역 6번 출구 바로 앞</h3>
                <p>3호선 원흥역과 바로 이어져요. 삼송 · 지축 · 화정 · 원당은 물론 일산과 서울 은평구에서도 3호선 한 번이면 와요.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="programs" className="band">
          <div className="band-inner" style={{ background: 'var(--peach)' }}>
            <div>
              <div className="section-head">
                <span className="pill pill-white">치료 프로그램</span>
                <h2>아이마다 필요한 도움은 다르니까요</h2>
                <p>진료와 평가로 아이의 강점과 어려움을 살펴본 뒤, 꼭 필요한 치료를 골라 계획합니다. 언어치료부터 감각통합치료, 놀이치료, 인지치료까지 원흥역 앞 한 곳에서 받을 수 있어 삼송 · 지축 · 화정에서도 다니기 좋아요.</p>
              </div>
              <div className="grid grid-2">
                {PROGRAMS.map(({ name, desc, points, Art }) => (
                  <article key={name} className="card card-photo">
                    <Art />
                    <div className="body">
                      <h3>{name}</h3>
                      <p>{desc}</p>
                      <ul className="tags">
                        {points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="space" className="container section">
          <div className="section-head">
            <span className="pill">센터 둘러보기</span>
            <h2>아이가 먼저 가고 싶어 하는 곳이면 좋겠어요</h2>
            <p>원흥역 앞 SIB 타워 4층, 햇살이 드는 밝은 공간에서 아이마다 꼭 맞는 치료실이 기다리고 있어요.</p>
          </div>
          <div className="gallery">
            {PHOTOS.map((p) => (
              <figure key={p.src} className={`gallery-item ${p.size || ''}`}>
                <img src={p.src} alt={`알로하 아동발달센터 ${p.name} 사진`} loading="lazy" width="1600" height="1200" style={p.pos ? { objectPosition: p.pos } : undefined} />
                <figcaption>
                  <strong>{p.name}</strong>
                  <span>{p.desc}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="note gallery-hint">옆으로 넘겨서 더 보세요 →</p>
        </section>

        <section id="worries" className="container section" style={{ paddingTop: 24 }}>
          <div className="split">
            <div className="split-text">
              <span className="pill">이런 고민이 있다면</span>
              <h2>“괜찮을까?” 싶은 마음이 들 때, 확인해 보는 것부터 시작해요</h2>
              <p>아이마다 자라는 속도는 다릅니다. 그래도 마음에 걸리는 부분이 있다면 혼자 걱정하지 마시고 편하게 물어봐 주세요. 확인해 보고 괜찮다면, 그것도 좋은 소식이니까요.</p>
              <a href={PHONE_TEL} className="btn">전화로 물어보기</a>
            </div>
            <ul className="worries">
              {WORRIES.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        </section>

        <section id="assessment" className="band">
          <div className="band-inner" style={{ background: 'var(--sage)' }}>
            <div>
              <div className="section-head">
                <IconAssessment />
                <span className="pill pill-white">발달 · 언어 · 심리 평가</span>
                <h2>정확한 평가가 좋은 치료의 시작이에요</h2>
                <p>전문의 진료 후 아이에게 필요한 검사를 정합니다. 언어 · 발달 평가는 분야별 치료진이, 심리 평가는 대학병원에서 수련한 임상심리사가 실시하고, 결과는 전문의와 함께 살펴 보호자께 알기 쉽게 설명해 드려요.</p>
              </div>
              <div className="grid grid-3">
                {ASSESSMENTS.map((a) => (
                  <div key={a.title} className="card">
                    <h3>{a.title}</h3>
                    <ul className="check-list">
                      {a.items.map((i) => <li key={i} style={{ background: a.color }}>{i}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="note">검사 종류는 아이의 나이와 평가 목적에 따라 달라집니다.</p>
            </div>
          </div>
        </section>

        <section id="together" className="container section">
          <div className="section-head">
            <span className="pill">지역과 함께하는 센터</span>
            <h2>아이를 키우는 동네와 함께 걸어요</h2>
            <p>교육지원청과 지역 사업에 참여하고, 인근 시립어린이집 · 초등학교 여러 곳과 업무협약(MOU)을 맺어 아이들의 성장을 함께 돕고 있습니다.</p>
          </div>
          <div className="grid grid-roles">
            {ROLES.map((r) => (
              <article key={r.title} className="card role">
                <RoleIcon kind={r.kind} />
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="team" className="container section" style={{ paddingTop: 24 }}>
          <div className="section-head">
            <span className="pill">치료진</span>
            <h2>분야별 전문가가 체계적으로 평가하고 치료해요</h2>
            <p>치료진 대부분이 관련 학과 석사 이상의 학력과 여러 해의 임상 경력을 갖추고 있습니다.</p>
          </div>
          <article className="card director">
            <div className="member-top">
              <DoctorAvatar />
              <div>
                <p className="label">{CLINIC}</p>
                <h3>{DIRECTOR.name}</h3>
                <ul className="member-creds"><li>{DIRECTOR.title}</li></ul>
              </div>
            </div>
            <ul className="member-lines">
              {DIRECTOR.lines.map((l) => <li key={l}>{l}</li>)}
              <li className="small">{DIRECTOR.societies}</li>
            </ul>
          </article>
          <ul className="creds">
            <li>언어재활사 1 · 2급 <small>보건복지부</small></li>
            <li>작업치료사 <small>보건복지부</small></li>
            <li>정신건강임상심리사 <small>보건복지부</small></li>
            <li>청소년상담사 <small>여성가족부</small></li>
            <li>임상심리전문가 <small>한국임상심리학회</small></li>
          </ul>
          {TEAM_GROUPS.map((g) => (
            <div key={g.field} className="team-group">
              <div className="team-head">
                <FieldBadge kind={g.kind} />
                <div>
                  <h3>{g.field}</h3>
                  {g.note && <p>{g.note}</p>}
                </div>
              </div>
              <div className="grid grid-team">
                {g.members.map((m) => (
                  <article key={m.name} className="card member">
                    <div className="member-top">
                      <Avatar {...m.avatar} />
                      <div>
                        <h3>{m.name} 선생님</h3>
                        <ul className="member-creds">
                          {m.creds.map((c) => <li key={c}>{c}</li>)}
                        </ul>
                      </div>
                    </div>
                    <ul className="member-lines">
                      {m.lines.map((l) => <li key={l}>{l}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p className="note">치료진 소식은 <a href={BLOG} target="_blank" rel="noopener noreferrer">알로하 아동발달센터 블로그</a>에서도 보실 수 있어요.</p>
        </section>

        <section id="guide" className="band">
          <div className="band-inner" style={{ background: 'var(--butter)' }}>
            <div>
              <div className="section-head">
                <span className="pill pill-white">이용 안내</span>
                <h2>이렇게 시작해요</h2>
              </div>
              <ol className="steps">
                {STEPS.map((s, i) => (
                  <li key={s.title}>
                    <span className="num" style={{ background: s.bg, color: s.color }}>{i + 1}</span>
                    <strong>{s.title}</strong>
                    <span>{s.desc}</span>
                    {i === 0 && (
                      <div className="step-actions">
                        <a href={PHONE_TEL} className="step-btn step-btn-main"><PhoneIcon />전화 걸기</a>
                        <a href={NAVER_TALK} className="step-btn" target="_blank" rel="noopener noreferrer"><TalkIcon />톡톡</a>
                        <a href={KAKAO} className="step-btn" target="_blank" rel="noopener noreferrer"><TalkIcon />카카오톡</a>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              <div className="grid grid-info">
                <div className="info">
                  <h3>운영 시간</h3>
                  <dl className="hours">
                    {HOURS.map(([day, time]) => (
                      <div key={day}><dt>{day}</dt><dd>{time}</dd></div>
                    ))}
                  </dl>
                  <p className="small">모든 진료와 치료는 예약제로 진행됩니다.</p>
                </div>
                <div className="info">
                  <h3>문의</h3>
                  <p><a href={PHONE_TEL}>전화 {PHONE}</a></p>
                  <p>
                    <a href={NAVER_TALK} target="_blank" rel="noopener noreferrer">네이버 톡톡</a> ·{' '}
                    <a href={KAKAO} target="_blank" rel="noopener noreferrer">카카오톡 채널</a>
                  </p>
                  <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                </div>
                <div className="info">
                  <h3>의원과 함께해요</h3>
                  <p className="small">진단과 약물 처방은 {CLINIC} 전문의가 맡고, 발달센터에서는 평가와 치료를 진행합니다. 같은 층에 있어 진료와 치료가 자연스럽게 이어져요.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="location" className="container section">
          <div className="section-head">
            <span className="pill">오시는 길</span>
            <h2>원흥역 6번 출구 바로 앞이에요</h2>
            <p>고양시 덕양구 원흥동, 3호선 원흥역과 바로 이어진 SIB 타워 4층에 있어요. 원흥 · 삼송 · 지축 · 향동처럼 가까운 동네는 물론 화정 · 행신 · 원당, 일산, 서울 은평구에서도 편하게 오실 수 있습니다.</p>
          </div>
          <div className="location">
            <div className="location-map">
              <iframe
                title="알로하 아동발달센터 위치 지도"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="location-info">
              <div>
                <h3>주소</h3>
                <p>{ADDRESS}</p>
                <p className="small">첫 방문은 같은 층 409호 {CLINIC}으로 와 주세요.</p>
              </div>
              <div>
                <h3>지하철</h3>
                <p>3호선 <strong>원흥역 6번 출구</strong> 바로 앞</p>
                <p className="small">삼송역 · 원당역에서 한 정거장, 지축역 · 화정역에서 두 정거장, 은평구 구파발역에서 세 정거장이에요. 일산(백석 · 마두 · 주엽)에서도 3호선 한 번이면 됩니다.</p>
              </div>
              <div className="map-links">
                <a href={NAVER_PLACE} className="step-btn step-btn-main" target="_blank" rel="noopener noreferrer">네이버 지도로 길찾기</a>
                <a href={KAKAO_MAP} className="step-btn" target="_blank" rel="noopener noreferrer">카카오맵</a>
              </div>
            </div>
          </div>
        </section>

        <section id="giving" className="container section">
          <div className="giving">
            <div className="giving-text">
              <span className="pill">나눔</span>
              <h2>더 많은 아이들이 웃을 수 있도록</h2>
              <p>알로하는 하와이 말로 사랑과 안녕을 뜻해요. 그 마음을 센터 밖의 아이들에게도 전하고 싶어, 아이들을 위한 여러 단체를 꾸준히 후원하고 있습니다.</p>
            </div>
            <ul className="giving-list">
              {GIVING.map((g) => (
                <li key={g.name}>
                  <RoleIcon kind={g.kind} />
                  <div>
                    <strong>{g.name}</strong>
                    <span>{g.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="band">
          <div className="band-inner" style={{ background: 'var(--lavender)' }}>
            <div>
              <div className="section-head">
                <span className="pill pill-white">자주 묻는 질문</span>
                <h2>보호자분들이 많이 물어보세요</h2>
              </div>
              <div className="faq">
                {FAQS.map(({ q, a }) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container cta">
          <Honu size={150} />
          <h2>아이의 발달이 궁금하다면, 편하게 먼저 물어보세요</h2>
          <p>작은 걱정이라도 괜찮습니다. 다정하게 듣고 안내해 드릴게요.</p>
          <ContactButtons center />
          <FlowerRow />
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-info">
            <span className="footer-name"><LogoMark size={28} />알로하 아동발달센터</span>
            <span>{CLINIC} 부설 · 대표 장진혁 · 사업자등록번호 605-97-91591</span>
            <span>{ADDRESS}</span>
            <span>전화 {PHONE} · 이메일 <a href={`mailto:${EMAIL}`} style={{ padding: 0 }}>{EMAIL}</a></span>
          </div>
          <div className="footer-links">
            <a href={NAVER_PLACE} target="_blank" rel="noopener noreferrer">네이버 플레이스</a>
            <a href={BLOG} target="_blank" rel="noopener noreferrer">블로그</a>
            <a href={NAVER_TALK} target="_blank" rel="noopener noreferrer">네이버 톡톡</a>
            <a href={KAKAO} target="_blank" rel="noopener noreferrer">카카오톡</a>
          </div>
        </div>
      </footer>

      {/* 휴대폰 화면 아래에 늘 보이는 예약 버튼 */}
      <nav className="mobile-bar" aria-label="빠른 예약">
        <a href={PHONE_TEL} className="main"><PhoneIcon />전화</a>
        <a href={NAVER_TALK} target="_blank" rel="noopener noreferrer"><TalkIcon />톡톡</a>
        <a href={KAKAO} target="_blank" rel="noopener noreferrer"><TalkIcon />카카오톡</a>
      </nav>
    </>
  );
}
