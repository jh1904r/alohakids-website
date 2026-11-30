import { SITE } from './site';

export default function sitemap() {
  return [{ url: `${SITE}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
