import { NextResponse, type NextRequest } from 'next/server';
import { client } from '@/sanity/client';
import { REDIRECTS_QUERY } from '@/sanity/queries';
import { matchRedirect, type Redirect } from '@/lib/redirects';
import { SITE } from '@/lib/site';

/**
 * 1. www.hartenhuis.nl → 301 naar de kale domeinnaam (de canonieke host, zie SITE.baseUrl).
 * 2. Doorverwijzingen uit Sanity, daarna pas een slash aan het eind weghalen (308).
 *    De lijst staat in het geheugen en wordt hooguit
 *    eens per minuut op de achtergrond ververst: geen Sanity-call per request,
 *    en wat in de studio gepubliceerd wordt staat binnen een minuut live.
 */
const TTL = 60_000;
let cache: { at: number; list: Redirect[] } | undefined;
let refreshing: Promise<void> | undefined;

function refresh() {
  refreshing ??= client
    .fetch(REDIRECTS_QUERY)
    .then((list) => {
      cache = { at: Date.now(), list };
    })
    // Sanity even onbereikbaar: oude lijst houden (of geen), nooit de site laten vallen.
    .catch((err) => console.error('[proxy] redirects ophalen mislukt', err))
    .finally(() => {
      refreshing = undefined;
    });
  return refreshing;
}

async function redirects(): Promise<Redirect[]> {
  if (!cache) await refresh();
  else if (Date.now() - cache.at > TTL) void refresh();
  return cache?.list ?? [];
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // Achter Coolify/Traefik eindigt TLS vóór de app, dus request.url kan http:// zijn.
  // Live altijd naar de canonieke https-host; lokaal naar waar het verzoek vandaan kwam.
  const origin = process.env.NODE_ENV === 'production' ? SITE.baseUrl : request.nextUrl.origin;
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '';

  if (host.startsWith('www.')) {
    return NextResponse.redirect(`${SITE.baseUrl}${pathname}${search}`, 301);
  }

  const hit = matchRedirect(pathname, await redirects());
  if (!hit) {
    // Zelfde gedrag als Next standaard had (zie skipTrailingSlashRedirect in next.config).
    if (pathname.length > 1 && pathname.endsWith('/')) {
      // Gewone string, geen NextURL: die zet de slash er bij het serialiseren weer aan.
      return NextResponse.redirect(`${origin}${pathname.replace(/\/+$/, '')}${search}`, 308);
    }
    return NextResponse.next();
  }
  if (hit.status === 410) return new NextResponse(null, { status: 410 });

  // Next eist een absolute Location.
  return NextResponse.redirect(new URL(hit.destination!, origin), hit.status);
}

export const config = {
  // Niet voor Next-bestanden, API-routes en de Sentry-tunnel. Wel voor oude
  // bestandspaden als /wp-content/…, die moeten een 410 kunnen krijgen.
  matcher: ['/((?!_next/|api/|monitoring|favicon.ico|icon|apple-icon|manifest.json).*)'],
};
