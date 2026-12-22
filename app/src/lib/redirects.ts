/**
 * Doorverwijzingen uit Sanity (type `redirect`). Puur, zodat
 * `npm run check:redirects` het zonder server kan testen; `src/proxy.ts` past ze toe.
 */
export type Redirect = {
  source: string | null;
  destination?: string | null;
  statusCode?: string | null;
};

export type RedirectMatch = { status: 301 | 302 | 307 | 308 | 410; destination?: string };

const STATUSES = new Set([301, 302, 307, 308, 410]);

/** `/a/` en `/a` zijn hetzelfde pad. */
const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

/**
 * Exacte regels gaan voor jokers; een joker (`/object/*`) vangt alles eronder.
 * Onbekende of ontbrekende soort = 301. Een redirect zonder doel (behalve 410) telt niet.
 */
export function matchRedirect(pathname: string, list: Redirect[]): RedirectMatch | undefined {
  const path = normalize(pathname);
  const hit =
    list.find((r) => r.source && !r.source.endsWith('*') && normalize(r.source) === path) ??
    list.find((r) => r.source?.endsWith('*') && path.startsWith(r.source.slice(0, -1)));
  if (!hit) return undefined;

  const code = Number(hit.statusCode);
  const status = (STATUSES.has(code) ? code : 301) as RedirectMatch['status'];
  if (status === 410) return { status };
  if (!hit.destination || normalize(hit.destination) === path) return undefined;
  return { status, destination: hit.destination };
}
