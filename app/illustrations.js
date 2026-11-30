// 홈페이지에 들어가는 그림(SVG 일러스트) 모음 — 알로하 아동발달센터

const PETALS = [0, 72, 144, 216, 288];

export function Plumeria({ x = 0, y = 0, scale = 1, rotate = 0, color = '#FFFFFF' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
      {PETALS.map((r) => (
        <ellipse key={r} cx="0" cy="-13" rx="8" ry="13" fill={color} transform={`rotate(${r})`} />
      ))}
      <circle cx="0" cy="0" r="5" fill="#F6C25B" />
    </g>
  );
}

function Hibiscus({ x, y, scale = 1, rotate = 0, color = '#F08F72', center = '#C9543F' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
      {PETALS.map((r) => (
        <path key={r} d="M0 0C-14-6-18-26-6-34C0-38 6-38 12-32C22-22 14-6 0 0z" fill={color} transform={`rotate(${r})`} />
      ))}
      <circle cx="0" cy="0" r="6" fill={center} />
      <path d="M0 0L20-22" stroke="#F6C25B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="21" cy="-23" r="3.5" fill="#F6C25B" />
    </g>
  );
}

const LEAF = 'M0 0C5-7 14-9 22-5C14-4 7-2 0 0z';

// 로고: 무지개 + 작은 야자수 + 물결 (심리상담센터 로고는 해 + 야자수 + 물결)
export function LogoMark({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" width={size} height={size}>
      <path d="M6 34a18 18 0 0 1 36 0" stroke="#F6A98C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M11.5 34a12.5 12.5 0 0 1 25 0" stroke="#F6C25B" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M17 34a7 7 0 0 1 14 0" stroke="#8FC5BB" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M24 42C24 36 25 30 28 25" stroke="#B5835F" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <g transform="translate(28 24) scale(0.78)">
        <path d={LEAF} fill="#2F6F62" transform="rotate(-62)" />
        <path d={LEAF} fill="#4F9482" transform="rotate(-8)" />
        <path d={LEAF} fill="#6BAF9B" transform="rotate(34)" />
        <path d={LEAF} fill="#4F9482" transform="scale(-1 1) rotate(-14)" />
        <path d={LEAF} fill="#6BAF9B" transform="scale(-1 1) rotate(30)" />
      </g>
      <path d="M5 44c4-3 8-3 12 0s8 3 12 0 8-3 12 0" stroke="#7DB9AE" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const FROND = 'M0 0C28-24 82-30 124 0C112-2 100 0 90 6C62-10 30-10 0 0z';

function Palm({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0C6-70 30-150 78-214" stroke="#B5835F" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M8-40l14 4M14-80l14 6M24-120l14 7M38-158l13 8M54-190l12 8" stroke="#9C6E4E" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(78 -214)">
        <path d={FROND} fill="#2F6F62" transform="rotate(-60)" />
        <path d={FROND} fill="#4F9482" transform="rotate(-30)" />
        <path d={FROND} fill="#6BAF9B" transform="rotate(8)" />
        <path d={FROND} fill="#2F6F62" transform="rotate(42)" />
        <path d={FROND} fill="#4F9482" transform="scale(-1 1) rotate(-40)" />
        <path d={FROND} fill="#6BAF9B" transform="scale(-1 1) rotate(-2)" />
        <path d={FROND} fill="#2F6F62" transform="scale(-1 1) rotate(34)" />
        <circle cx="-6" cy="8" r="8" fill="#8A5A3C" />
        <circle cx="7" cy="10" r="8" fill="#A66E48" />
      </g>
    </g>
  );
}

// 아이 캐릭터 (앉은 자세)
function Kid({ x, y, scale = 1, shirt = '#F6A98C', hair = '#3B2A24', pigtails = false, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M-22 0c0-26 9-42 22-42s22 16 22 42z" fill={shirt} />
      <path d="M14-18l18 10" stroke="#F7D7C0" strokeWidth="8" strokeLinecap="round" />
      {pigtails && (
        <>
          <circle cx="-17" cy="-62" r="7" fill={hair} />
          <circle cx="17" cy="-62" r="7" fill={hair} />
        </>
      )}
      <circle cx="0" cy="-58" r="17" fill="#F7D7C0" />
      <path d="M-17-60c0-12 8-19 17-19s17 7 17 19c-5-6-11-8-17-8s-12 2-17 8z" fill={hair} />
      <circle cx="-6" cy="-56" r="2" fill="#3A2E2A" />
      <circle cx="6" cy="-56" r="2" fill="#3A2E2A" />
      <circle cx="-10" cy="-50" r="3" fill="#F6A98C" opacity="0.6" />
      <circle cx="10" cy="-50" r="3" fill="#F6A98C" opacity="0.6" />
      <path d="M-4-49c2 2.5 6 2.5 8 0" stroke="#B5614A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </g>
  );
}

// 바다거북(호누) — 하와이에서 행운과 보호를 뜻하는 동물
export function Honu({ size = 120 }) {
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true" width={size} height={size * 0.75}>
      <ellipse cx="36" cy="44" rx="20" ry="9" fill="#8FC5BB" transform="rotate(-30 36 44)" />
      <ellipse cx="124" cy="44" rx="20" ry="9" fill="#8FC5BB" transform="rotate(30 124 44)" />
      <ellipse cx="46" cy="92" rx="16" ry="8" fill="#8FC5BB" transform="rotate(30 46 92)" />
      <ellipse cx="114" cy="92" rx="16" ry="8" fill="#8FC5BB" transform="rotate(-30 114 92)" />
      <circle cx="80" cy="26" r="16" fill="#A9D5CD" />
      <circle cx="74" cy="24" r="2.4" fill="#2F4A44" />
      <circle cx="86" cy="24" r="2.4" fill="#2F4A44" />
      <path d="M75 31c3 3 7 3 10 0" stroke="#2F4A44" strokeWidth="2" strokeLinecap="round" fill="none" />
      <ellipse cx="80" cy="70" rx="40" ry="34" fill="#4F9482" />
      <path d="M80 40l14 14-6 20H72l-6-20zM66 54L48 62M94 54l18 8M72 74l-12 18M88 74l12 18" stroke="#2F6F62" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <Plumeria x={104} y={46} scale={0.6} color="#FBCDB6" />
    </svg>
  );
}

// 첫 화면: 노을 지는 바다, 야자수, 모래성을 쌓는 아이들
export function HeroArt() {
  return (
    <svg viewBox="0 0 480 560" role="img" aria-label="노을 지는 하와이 바다와 야자수 아래에서 아이 둘이 모래성을 쌓는 일러스트">
      <rect width="480" height="560" fill="#FFF1D6" />
      <rect y="160" width="480" height="80" fill="#FDE6D6" />
      <rect y="240" width="480" height="80" fill="#FCD9C6" />
      <circle cx="310" cy="300" r="86" fill="#F6C25B" />
      <path d="M90 230a140 140 0 0 1 280 0" stroke="#F6A98C" strokeWidth="14" fill="none" opacity="0.55" />
      <path d="M112 230a118 118 0 0 1 236 0" stroke="#F6C25B" strokeWidth="14" fill="none" opacity="0.45" />
      <path d="M134 230a96 96 0 0 1 192 0" stroke="#8FC5BB" strokeWidth="14" fill="none" opacity="0.5" />
      <g fill="#FFFFFF" opacity="0.95">
        <ellipse cx="390" cy="110" rx="44" ry="15" />
        <ellipse cx="414" cy="98" rx="28" ry="14" />
        <ellipse cx="120" cy="86" rx="34" ry="11" />
      </g>
      <rect y="318" width="480" height="242" fill="#A9D5CD" />
      <path d="M250 336h110M270 352h70M288 368h36" stroke="#FDE6C8" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 392c40-14 80-14 120 0s80 14 120 0 80-14 120 0 80 14 120 0v168H0z" fill="#8FC5BB" />
      <path d="M24 410c20-8 40-8 60 0M300 404c20-8 40-8 60 0" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" fill="none" />
      <path d="M0 440c90-34 220-34 310-4s130 22 170 8v116H0z" fill="#F7DFC2" />
      <path d="M0 440c90-34 220-34 310-4s130 22 170 8" stroke="#FFFFFF" strokeWidth="5" fill="none" opacity="0.8" />
      <Palm x={50} y={560} scale={1} />
      {/* 모래성 */}
      <g transform="translate(240 500)">
        <rect x="-34" y="-30" width="68" height="34" rx="4" fill="#E8C49A" />
        <rect x="-44" y="-52" width="24" height="56" rx="4" fill="#E8C49A" />
        <rect x="20" y="-52" width="24" height="56" rx="4" fill="#E8C49A" />
        <rect x="-12" y="-62" width="24" height="36" rx="4" fill="#DDB487" />
        <path d="M0-62v-20" stroke="#B5835F" strokeWidth="2.5" />
        <path d="M0-82l14 5-14 5z" fill="#F08F72" />
        <path d="M-8 4v-14a8 8 0 0 1 16 0v14z" fill="#C99C6E" />
      </g>
      <Kid x={168} y={526} scale={1.15} shirt="#F6A98C" hair="#3B2A24" pigtails />
      <Kid x={318} y={530} scale={1.1} shirt="#CBBFE3" hair="#5A3B2E" flip />
      {/* 비치볼 */}
      <g transform="translate(408 512)">
        <circle r="24" fill="#FFFFFF" />
        <path d="M0-24a24 24 0 0 1 21 12L0 0z" fill="#F08F72" />
        <path d="M21 12a24 24 0 0 1-21 12V0z" fill="#F6C25B" />
        <path d="M-21 12a24 24 0 0 1 0-24L0 0z" fill="#8FC5BB" />
      </g>
      {/* 양동이 */}
      <g transform="translate(112 528)">
        <path d="M-16-22h32l-4 26h-24z" fill="#8FC5BB" />
        <path d="M-14-22c0-12 28-12 28 0" stroke="#4F9482" strokeWidth="2.5" fill="none" />
      </g>
      <Hibiscus x={448} y={550} scale={0.9} rotate={24} />
      <Plumeria x={30} y={548} scale={0.9} rotate={15} />
    </svg>
  );
}

// 언어치료: 말풍선과 글자 블록
export function ArtSpeech() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="말풍선과 가나다 글자 블록 일러스트">
      <rect width="320" height="200" fill="#FDEEE3" />
      <ellipse cx="160" cy="174" rx="130" ry="12" fill="#F8DCC8" />
      <path d="M58 36h96a20 20 0 0 1 20 20v26a20 20 0 0 1-20 20h-60l-22 18 4-18h-18a20 20 0 0 1-20-20V56a20 20 0 0 1 20-20z" fill="#FFFFFF" />
      <circle cx="84" cy="69" r="7" fill="#F6A98C" />
      <circle cx="106" cy="69" r="7" fill="#F6C25B" />
      <circle cx="128" cy="69" r="7" fill="#8FC5BB" />
      <path d="M196 54h60a16 16 0 0 1 16 16v14a16 16 0 0 1-16 16h-6l2 14-18-14h-38a16 16 0 0 1-16-16V70a16 16 0 0 1 16-16z" fill="#F6A98C" />
      <path d="M210 77c8-8 20-8 28 0s20 8 28 0" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
      {[
        { x: 92, c: '#8FC5BB', t: '가' },
        { x: 142, c: '#F6C25B', t: '나' },
        { x: 192, c: '#CBBFE3', t: '다' },
      ].map((b) => (
        <g key={b.t} transform={`translate(${b.x} 126)`}>
          <rect width="44" height="44" rx="10" fill={b.c} />
          <text x="22" y="31" textAnchor="middle" fontSize="24" fontFamily="'Gowun Batang', serif" fontWeight="700" fill="#2F4A44">{b.t}</text>
        </g>
      ))}
    </svg>
  );
}

// 감각통합치료: 그네, 볼풀, 평균대
export function ArtSensory() {
  const balls = [
    [60, 156, '#F08F72'], [80, 162, '#F6C25B'], [100, 156, '#8FC5BB'], [70, 142, '#CBBFE3'],
    [92, 140, '#F6A98C'], [118, 160, '#6BAF9B'], [52, 166, '#F6C25B'],
  ];
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="천장에 매단 그네와 볼풀, 평균대가 있는 감각통합치료실 일러스트">
      <rect width="320" height="200" fill="#EAF2EC" />
      <ellipse cx="160" cy="176" rx="136" ry="12" fill="#D5E5DA" />
      <path d="M150 0v80M210 0v80" stroke="#B58A6B" strokeWidth="4" />
      <rect x="136" y="78" width="88" height="22" rx="11" fill="#F6A98C" />
      <path d="M136 89c12 10 76 10 88 0" stroke="#F08F72" strokeWidth="4" fill="none" />
      <rect x="36" y="140" width="100" height="36" rx="16" fill="#FFFFFF" opacity="0.7" />
      {balls.map(([cx, cy, c]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="11" fill={c} />)}
      <rect x="190" y="150" width="104" height="10" rx="5" fill="#E8B894" />
      <rect x="198" y="160" width="10" height="16" rx="3" fill="#D9A27E" />
      <rect x="276" y="160" width="10" height="16" rx="3" fill="#D9A27E" />
      <circle cx="270" cy="44" r="6" fill="#FFFFFF" />
      <circle cx="44" cy="52" r="5" fill="#FFFFFF" />
    </svg>
  );
}

// 놀이치료: 인형의 집과 장난감
export function ArtPlay() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="작은 집 모형과 곰 인형, 장난감 자동차가 놓인 놀이치료실 일러스트">
      <rect width="320" height="200" fill="#FFF1D6" />
      <ellipse cx="160" cy="174" rx="130" ry="12" fill="#F7DFB0" />
      <path d="M56 92l46-40 46 40z" fill="#F08F72" />
      <rect x="66" y="92" width="72" height="80" rx="6" fill="#FFFFFF" />
      <rect x="80" y="106" width="18" height="18" rx="4" fill="#A9D5CD" />
      <rect x="106" y="106" width="18" height="18" rx="4" fill="#A9D5CD" />
      <rect x="92" y="136" width="20" height="36" rx="6" fill="#F6C25B" />
      {/* 곰 인형 */}
      <g transform="translate(206 140)">
        <circle cx="-16" cy="-40" r="9" fill="#C99C6E" />
        <circle cx="16" cy="-40" r="9" fill="#C99C6E" />
        <circle cx="0" cy="-26" r="22" fill="#D9A27E" />
        <ellipse cx="0" cy="-18" rx="9" ry="7" fill="#F1D3B6" />
        <circle cx="-8" cy="-30" r="2.5" fill="#3A2E2A" />
        <circle cx="8" cy="-30" r="2.5" fill="#3A2E2A" />
        <circle cx="0" cy="-20" r="2.5" fill="#3A2E2A" />
        <ellipse cx="0" cy="16" rx="26" ry="22" fill="#D9A27E" />
        <ellipse cx="0" cy="18" rx="13" ry="12" fill="#F1D3B6" />
        <path d="M-12-4l12 8 12-8" stroke="#F08F72" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* 자동차 */}
      <g transform="translate(254 160)">
        <rect x="-4" y="-16" width="50" height="16" rx="6" fill="#8FC5BB" />
        <path d="M6-16l6-12h20l8 12z" fill="#6BAF9B" />
        <circle cx="8" cy="2" r="6" fill="#2F4A44" />
        <circle cx="36" cy="2" r="6" fill="#2F4A44" />
      </g>
      <circle cx="270" cy="50" r="6" fill="#FFFFFF" />
      <circle cx="40" cy="44" r="5" fill="#FFFFFF" />
    </svg>
  );
}

// 인지치료: 퍼즐과 도형
export function ArtCognitive() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="맞춰지는 퍼즐 조각과 여러 도형 일러스트">
      <rect width="320" height="200" fill="#F0ECF7" />
      <ellipse cx="160" cy="176" rx="130" ry="12" fill="#DFD7EE" />
      <path d="M90 70h30a12 12 0 1 1 24 0h30v30a12 12 0 1 0 0 24v30H90v-30a12 12 0 1 1 0-24z" fill="#8FC5BB" />
      <path d="M182 56h30a12 12 0 1 1 24 0h30v84h-30a12 12 0 1 0-24 0h-30v-30a12 12 0 1 1 0-24z" fill="#F6A98C" transform="rotate(8 224 98)" />
      <circle cx="56" cy="150" r="16" fill="#F6C25B" />
      <path d="M250 168l18-30 18 30z" fill="#CBBFE3" stroke="#B6A8D6" strokeWidth="3" strokeLinejoin="round" />
      <rect x="40" y="36" width="22" height="22" rx="5" fill="#FFFFFF" transform="rotate(12 51 47)" />
      <circle cx="276" cy="40" r="6" fill="#FFFFFF" />
    </svg>
  );
}

// 핵심 정보 아이콘
export function IconDoctor() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" width="88" height="88">
      <circle cx="60" cy="60" r="60" fill="#FDEEE3" />
      <path d="M42 30v24a18 18 0 0 0 36 0V30" stroke="#2F6F62" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M60 72v10a14 14 0 0 0 28 0v-8" stroke="#2F6F62" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="88" cy="68" r="9" fill="#F6A98C" />
      <circle cx="42" cy="28" r="5" fill="#F08F72" />
      <circle cx="78" cy="28" r="5" fill="#F08F72" />
    </svg>
  );
}

export function IconTeam() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" width="88" height="88">
      <circle cx="60" cy="60" r="60" fill="#EAF2EC" />
      <circle cx="38" cy="50" r="12" fill="#F6A98C" />
      <circle cx="82" cy="50" r="12" fill="#CBBFE3" />
      <circle cx="60" cy="42" r="14" fill="#F6C25B" />
      <path d="M20 88c0-14 8-22 18-22s18 8 18 22zM64 88c0-14 8-22 18-22s18 8 18 22z" fill="#8FC5BB" />
      <path d="M40 92c0-18 9-28 20-28s20 10 20 28z" fill="#4F9482" />
    </svg>
  );
}

export function IconSubway() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" width="88" height="88">
      <circle cx="60" cy="60" r="60" fill="#FFF1D6" />
      <rect x="36" y="28" width="48" height="56" rx="14" fill="#F08F72" />
      <rect x="44" y="38" width="32" height="18" rx="5" fill="#FFFFFF" />
      <circle cx="47" cy="70" r="4" fill="#FFFFFF" />
      <circle cx="73" cy="70" r="4" fill="#FFFFFF" />
      <path d="M44 84l-8 12M76 84l8 12" stroke="#B5614A" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function IconAssessment() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" width="104" height="104">
      <circle cx="60" cy="60" r="60" fill="#FFF1D6" />
      <rect x="34" y="26" width="52" height="68" rx="10" fill="#FFFFFF" />
      <path d="M44 46h32M44 60h32M44 74h18" stroke="#8FC5BB" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="82" cy="84" r="16" fill="#F6A98C" />
      <path d="M75 84l5 5 9-10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

// 치료진 분야 그림 (이름·성별이 확인되기 전까지 사람 대신 사용)
export function FieldBadge({ kind = 'speech' }) {
  const bg = { speech: '#FDEEE3', sensory: '#EAF2EC', psych: '#F0ECF7', assess: '#FFF1D6' }[kind];
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r="70" fill={bg} />
      {kind === 'speech' && (
        <>
          <path d="M38 44h64a14 14 0 0 1 14 14v20a14 14 0 0 1-14 14H70l-18 14 2-14H38a14 14 0 0 1-14-14V58a14 14 0 0 1 14-14z" fill="#FFFFFF" />
          <circle cx="54" cy="68" r="6" fill="#F6A98C" />
          <circle cx="70" cy="68" r="6" fill="#F6C25B" />
          <circle cx="86" cy="68" r="6" fill="#8FC5BB" />
        </>
      )}
      {kind === 'sensory' && (
        <>
          <circle cx="52" cy="82" r="16" fill="#F08F72" />
          <circle cx="84" cy="86" r="14" fill="#F6C25B" />
          <circle cx="70" cy="58" r="15" fill="#8FC5BB" />
          <path d="M40 104h60" stroke="#B58A6B" strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {kind === 'assess' && (
        <>
          <rect x="44" y="32" width="52" height="70" rx="10" fill="#FFFFFF" />
          <path d="M54 52h32M54 66h32M54 80h18" stroke="#8FC5BB" strokeWidth="5" strokeLinecap="round" />
          <circle cx="92" cy="94" r="16" fill="#F6A98C" />
          <path d="M85 94l5 5 9-10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      )}
      {kind === 'psych' && (
        <>
          <path d="M70 102c-20-14-34-26-34-42 0-12 9-20 19-20 7 0 12 4 15 9 3-5 8-9 15-9 10 0 19 8 19 20 0 16-14 28-34 42z" fill="#CBBFE3" />
          <Plumeria x={70} y={66} scale={0.9} color="#FFFFFF" />
        </>
      )}
    </svg>
  );
}

// 치료사 캐릭터: hair = long | bob | bun | ponytail | short(남성)
export function Avatar({ bg = '#FDEEE3', hair = 'long', hairColor = '#3B2A24', shirt = '#8FC5BB', glasses = false }) {
  const skin = '#F7D7C0';
  const back = {
    long: 'M41 64c0-24 13-38 29-38s29 14 29 38v44c0 6-4 10-10 10H51c-6 0-10-4-10-10z',
    bob: 'M42 62c0-22 12-36 28-36s28 14 28 36v22c0 5-3 8-8 8H50c-5 0-8-3-8-8z',
    ponytail: 'M92 58c12 4 16 22 10 40-2 6-8 6-9 0-2-10-2-26-1-40z',
  }[hair];
  const front = {
    long: 'M44 62c1-20 12-32 26-32s25 12 26 32c-6-10-14-15-24-15-10 0-20 5-28 15z',
    bob: 'M44 62c1-20 12-32 26-32s25 12 26 32c-10-4-17-12-20-20-6 10-18 18-32 20z',
    bun: 'M45 62c1-19 11-30 25-30s24 11 25 30c-5-11-14-16-25-16s-20 5-25 16z',
    ponytail: 'M45 62c1-19 11-30 25-30s24 11 25 30c-7-9-15-14-25-14-9 0-18 4-25 14z',
    short: 'M46 58c0-17 10-28 24-28 15 0 24 11 24 28-3-7-8-11-14-12-6 4-15 6-24 5-4 1-8 4-10 7z',
  }[hair];
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r="70" fill={bg} />
      {back && <path d={back} fill={hairColor} />}
      {hair === 'bun' && <circle cx="70" cy="27" r="12" fill={hairColor} />}
      <path d="M22 140c3-26 22-40 48-40s45 14 48 40z" fill={shirt} />
      <rect x="62" y="84" width="16" height="18" rx="6" fill={skin} />
      <ellipse cx="70" cy="64" rx="24" ry="27" fill={skin} />
      <path d={front} fill={hairColor} />
      <ellipse cx="61" cy="67" rx="2.6" ry="3.2" fill="#3A2E2A" />
      <ellipse cx="79" cy="67" rx="2.6" ry="3.2" fill="#3A2E2A" />
      <circle cx="55" cy="76" r="4" fill="#F6A98C" opacity="0.55" />
      <circle cx="85" cy="76" r="4" fill="#F6A98C" opacity="0.55" />
      <path d="M64 79c3 3 9 3 12 0" stroke="#B5614A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {glasses && (
        <g stroke="#5A4A44" strokeWidth="1.8" fill="none">
          <circle cx="61" cy="67" r="7" />
          <circle cx="79" cy="67" r="7" />
          <path d="M68 67h4" />
        </g>
      )}
      <path d="M58 102l12 10 12-10" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" fill="none" opacity="0.7" />
    </svg>
  );
}

// 원장 캐릭터
export function DoctorAvatar() {
  const skin = '#F7D7C0';
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r="70" fill="#FFFFFF" />
      <path d="M22 140c3-26 22-40 48-40s45 14 48 40z" fill="#EAF2EC" />
      <path d="M58 102l12 14 12-14" fill="#8FC5BB" />
      <path d="M50 104l-6 36M90 104l6 36" stroke="#E6ECE9" strokeWidth="3" />
      <rect x="62" y="84" width="16" height="18" rx="6" fill={skin} />
      <ellipse cx="70" cy="64" rx="24" ry="27" fill={skin} />
      <path d="M46 58c0-17 10-28 24-28 15 0 24 11 24 28-3-7-8-11-14-12-6 4-15 6-24 5-4 1-8 4-10 7z" fill="#2E2220" />
      <g stroke="#5A4A44" strokeWidth="1.8" fill="none">
        <circle cx="61" cy="67" r="7" />
        <circle cx="79" cy="67" r="7" />
        <path d="M68 67h4" />
      </g>
      <ellipse cx="61" cy="67" rx="2.4" ry="3" fill="#3A2E2A" />
      <ellipse cx="79" cy="67" rx="2.4" ry="3" fill="#3A2E2A" />
      <circle cx="55" cy="78" r="4" fill="#F6A98C" opacity="0.5" />
      <circle cx="85" cy="78" r="4" fill="#F6A98C" opacity="0.5" />
      <path d="M64 80c3 3 9 3 12 0" stroke="#B5614A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M96 112v10a8 8 0 0 1-16 0" stroke="#4F9482" strokeWidth="3" fill="none" />
    </svg>
  );
}

export function FlowerRow() {
  return (
    <svg viewBox="0 0 300 70" aria-hidden="true">
      <Plumeria x={60} y={40} scale={1.1} rotate={18} color="#FBCDB6" />
      <Hibiscus x={150} y={40} scale={0.9} />
      <Plumeria x={240} y={40} scale={1.1} rotate={-18} color="#FBCDB6" />
    </svg>
  );
}

// 지원 · 협력 아이콘
export function RoleIcon({ kind }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" width="80" height="80">
      {kind === 'checkup' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#FDEEE3" />
          <circle cx="60" cy="50" r="20" fill="#F7D7C0" />
          <path d="M40 46c2-14 12-20 20-20s18 6 20 20c-6-6-12-8-20-8s-14 2-20 8z" fill="#5A3B2E" />
          <circle cx="53" cy="52" r="2.4" fill="#3A2E2A" />
          <circle cx="67" cy="52" r="2.4" fill="#3A2E2A" />
          <path d="M55 59c3 3 7 3 10 0" stroke="#B5614A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M34 98c2-16 12-24 26-24s24 8 26 24z" fill="#F6A98C" />
          <circle cx="90" cy="36" r="13" fill="#8FC5BB" />
          <path d="M84 36l4 4 8-8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      )}
      {kind === 'school' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#EAF2EC" />
          <path d="M28 54l32-22 32 22z" fill="#F08F72" />
          <rect x="34" y="54" width="52" height="38" rx="4" fill="#FFFFFF" />
          <rect x="54" y="70" width="12" height="22" rx="3" fill="#8FC5BB" />
          <rect x="40" y="62" width="10" height="10" rx="2" fill="#A9D5CD" />
          <rect x="70" y="62" width="10" height="10" rx="2" fill="#A9D5CD" />
          <circle cx="60" cy="46" r="5" fill="#F6C25B" />
        </>
      )}
      {kind === 'sprout' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#F0ECF7" />
          <path d="M60 94V58" stroke="#2F6F62" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 70c-20 2-30-10-32-26 18-2 30 8 32 26z" fill="#6BAF9B" />
          <path d="M60 58c18 0 28-12 28-28-18 0-28 10-28 28z" fill="#2F6F62" />
          <path d="M36 94h48" stroke="#B58A6B" strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {kind === 'card' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#FFF1D6" />
          <rect x="26" y="38" width="68" height="46" rx="10" fill="#F6C25B" />
          <rect x="26" y="48" width="68" height="9" fill="#E3A93E" />
          <path d="M60 78c-8-6-13-10-13-15 0-4 3-6 6-6 3 0 5 2 7 4 2-2 4-4 7-4 3 0 6 2 6 6 0 5-5 9-13 15z" fill="#FFFFFF" />
        </>
      )}
      {kind === 'book' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#EAF2EC" />
          <path d="M60 90c-12-8-26-9-36-5V40c10-4 24-3 36 5z" fill="#FFFFFF" />
          <path d="M60 90c12-8 26-9 36-5V40c-10-4-24-3-36 5z" fill="#FFF9F4" />
          <path d="M60 45v45" stroke="#8FC5BB" strokeWidth="3" />
          <path d="M60 36c-4-6-12-3-11 3 1 4 7 7 11 10 4-3 10-6 11-10 1-6-7-9-11-3z" fill="#F08F72" />
        </>
      )}
      {kind === 'lunch' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#FFF1D6" />
          <rect x="28" y="46" width="64" height="44" rx="10" fill="#F6C25B" />
          <rect x="34" y="52" width="24" height="32" rx="6" fill="#FFFFFF" />
          <rect x="62" y="52" width="24" height="14" rx="5" fill="#F6A98C" />
          <rect x="62" y="70" width="24" height="14" rx="5" fill="#8FC5BB" />
          <path d="M44 46c0-10 32-10 32 0" stroke="#E3A93E" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      )}
      {kind === 'umbrella' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#EAF2EC" />
          <path d="M24 62a36 36 0 0 1 72 0c-6-5-12-5-18 0-6-5-12-5-18 0-6-5-12-5-18 0-6-5-12-5-18 0z" fill="#6BAF9B" />
          <path d="M60 62v24a7 7 0 0 1-14 0" stroke="#2F4A44" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M60 26v-4" stroke="#2F4A44" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {kind === 'heart' && (
        <>
          <circle cx="60" cy="60" r="60" fill="#FDEEE3" />
          <path d="M60 92c-22-15-34-27-34-42 0-11 8-19 18-19 7 0 12 4 16 9 4-5 9-9 16-9 10 0 18 8 18 19 0 15-12 27-34 42z" fill="#F08F72" />
          <path d="M44 52c2-6 6-9 10-9" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
        </>
      )}
    </svg>
  );
}
