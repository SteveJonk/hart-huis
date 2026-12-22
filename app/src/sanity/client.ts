import { createClient } from 'next-sanity';
import { fillReviewTokens } from '@/lib/reviews';
import { REVIEW_STATS_QUERY } from '@/sanity/queries';
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: 'production',
  apiVersion: '2026-07-26',
  useCdn: false,
});

/** Een opgehaald document met `{{cijfer}}`/`{{aantal}}` ingevuld (zie fillReviewTokens). */
export async function withReviewTokens<T>(doc: T): Promise<T> {
  if (!doc) return doc;
  const stats = await client.fetch(REVIEW_STATS_QUERY, {}, { next: { revalidate: 30 } });
  return fillReviewTokens(doc, stats);
}
