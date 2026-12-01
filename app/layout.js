import './globals.css';
import { SITE } from './site';

const TITLE = '알로하 아동발달센터 | 원흥역 언어치료 · 감각통합 · 놀이치료 · 발달검사 (삼송 · 화정 · 일산 · 은평)';
const DESC =
  '3호선 원흥역 6번 출구 앞 아동발달센터. 서울알로하정신건강의학과의원 부설로, 정신건강의학과 전문의 진료 후 언어치료, 감각통합치료, 놀이치료, 인지치료와 발달 · 언어 · 심리 평가를 합니다. 덕양구 영유아 발달정밀검사 의료기관입니다. 고양시 원흥 · 삼송 · 지축 · 화정 · 원당 · 행신, 일산, 서울 은평구에서 오시기 편합니다.';

export const metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/' },
  openGraph: {
    title: '알로하 아동발달센터 | 원흥역 언어 · 감각통합 · 놀이 · 인지치료',
    description: '아이의 속도에 맞춰, 천천히 함께 자라요. 원흥역 6번 출구 앞, 서울알로하정신건강의학과의원 부설 아동발달센터입니다.',
    url: SITE,
    siteName: '알로하 아동발달센터',
    locale: 'ko_KR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: '알로하 아동발달센터' }],
  },
  robots: { index: true, follow: true },
  // 네이버 서치어드바이저 소유확인 코드
  verification: { other: { 'naver-site-verification': 'b871a7bb8656477ea814b960cb8eeb37b17f5e3a' } },
};

export const viewport = { themeColor: '#FFF9F4' };

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Gowun+Dodum&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
