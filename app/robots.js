import { SITE } from './site';

// 검색엔진과 AI 검색(ChatGPT·Perplexity·Gemini 등)이 홈페이지를 읽을 수 있도록 모두 허용합니다.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
