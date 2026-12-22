/**
 * Zaait wat de SEO/GEO-actielijst (Search Console, 16-12-2026) aanlevert: de
 * doorverwijzingen en de zoekmachinegegevens van kantoor en makelaar.
 * Run with: npm run seed:seo  — opnieuw draaien laat bestaande (en bewerkte) documenten staan.
 *
 *   npm run seed:seo -- tokens   Pas NA de deploy van de token-code: vervangt de
 *   overgetypte cijfers/aantallen in pagina's en meta descriptions door
 *   {{cijfer}} / {{aantal}}. Eerder draaien = letterlijk "{{cijfer}}" op de live site.
 *
 * Wat de lijst nog open laat (registratienummer, LinkedIn/NVM/Funda-URL's,
 * Google Maps-link en coördinaten) blijft leeg en wordt in de studio ingevuld.
 *
 * De 64 oude /object/…-URL's zijn één joker: verkochte woningen blijven verdwijnen
 * en /actueel-aanbod/ uit de lijst bestaat niet, het aanbod staat op /aanbod.
 * /wp-content/* dekt ook /wp-content/themes/divi-child/*.
 */
import { getWriteClient } from '../src/sanity/write-client';

const REDIRECTS: { source: string; destination?: string; statusCode: string }[] = [
  { source: '/object/*', destination: '/aanbod', statusCode: '301' },
  // Oude WordPress-paden die in de actielijst als doel/vindplaats genoemd worden.
  { source: '/actueel-aanbod', destination: '/aanbod', statusCode: '301' },
  { source: '/even-voorstellen', destination: '/over-ons', statusCode: '301' },
  { source: '/home', destination: '/', statusCode: '301' },
  { source: '/kerst/923', destination: '/', statusCode: '301' },
  { source: '/docs/thumb/909/318/314', statusCode: '410' },
  { source: '/wp-content/*', statusCode: '410' },
];

const id = (source: string) =>
  `redirect-${source.replace(/\*/g, 'alles').replace(/[^\w-]+/g, '-').replace(/^-|-$/g, '')}`;

const NVM = { name: 'NVM (Nederlandse Vereniging van Makelaars en vastgoeddeskundigen)', url: 'https://www.nvm.nl' };
/** dorien.jpg, al in de mediabibliotheek. */
const PORTRET = 'image-3f945955c370633976235b8967e5a685c6291b33-740x925-jpg';

const STRUCTURED_DATA = {
  _id: 'structuredData',
  _type: 'structuredData',
  foundingDate: '2021-05-01',
  // Gelijk aan de contactpagina (Funda noemt 09:00–20:00; Marc en Dorien beslissen).
  openingHours: [
    {
      _key: 'werkdagen',
      _type: 'openingstijd',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:30',
    },
  ],
  memberOf: [{ _key: 'nvm', _type: 'organisatie', ...NVM }],
  knowsAbout: ['Woningverkoop', 'Aankoopbegeleiding', 'Taxaties', 'Expat services'],
  makelaar: {
    name: 'Dorien Hollemans',
    jobTitle: 'NVM Register Makelaar en Taxateur',
    description:
      'Dorien Hollemans is eigenaar en makelaar van Hart & Huis Makelaardij in Haarlem. Zij is NVM Register Makelaar en Taxateur en heeft 20 jaar ervaring met de verkoop, aankoop en taxatie van woningen.',
    page: '/over-ons',
    image: { _type: 'image', asset: { _type: 'reference', _ref: PORTRET } },
    knowsAbout: ['Woningverkoop in Haarlem', 'Aankoopbegeleiding in Haarlem', 'Woningtaxatie', 'Haarlem-Noord', 'Spaarndam'],
    credentials: [
      {
        _key: 'nvm-register',
        _type: 'kwalificatie',
        name: 'NVM Register Makelaar en Taxateur',
        issuer: NVM.name,
        issuerUrl: NVM.url,
      },
    ],
    memberOf: [{ _key: 'nvm', _type: 'organisatie', name: 'NVM', url: NVM.url }],
  },
};

/** [type, slug, pad, oude tekst, nieuwe tekst] — gevonden met een scan van alle content op 22-12-2026. */
const TOKENS: [string, string, string, string, string][] = [
  ['page', 'home', 'seo.description', '9,6', '{{cijfer}}'],
  ['page', 'home', 'content[_key=="20665d70d81a"].score', '9,7', '{{cijfer}}'],
  ['page', 'home', 'content[_key=="20665d70d81a"].reviewCountLabel', '84', '{{aantal}}'],
  ['page', 'beoordelingen', 'seo.description', '9,6', '{{cijfer}}'],
  ['page', 'beoordelingen', 'seo.description', '56', '{{aantal}}'],
  ['page', 'beoordelingen', 'content[_key=="322b2e3daf06"].scoreNote', '56', '{{aantal}}'],
  ['page', 'aankoop', 'content[_key=="eb7a61aa82c8"].facts[_key=="455da2dad757"].value', '9,7', '{{cijfer}}'],
  ['page', 'waardebepaling', 'content[_key=="4eb95c47951e"].score', '9,7', '{{cijfer}}'],
  ['page', 'waardebepaling', 'content[_key=="4eb95c47951e"].reviewCount', '54', '{{aantal}}'],
  ['page', 'waardebepaling', 'content[_key=="1a886a8bc320"].score', '9,7', '{{cijfer}}'],
  ['page', 'waardebepaling', 'content[_key=="1a886a8bc320"].lead', '54', '{{aantal}}'],
  ['page', 'zoekopdracht', 'content[_key=="55145211872b"].score', '9,6', '{{cijfer}}'],
  ['page', 'zoekopdracht', 'content[_key=="b3a590c52ef4"].score', '9,7', '{{cijfer}}'],
  ['werkgebied', 'haarlem', 'seo.description', 'een 10 op', 'een {{cijfer}} op'],
  ['werkgebied', 'spaarndam', 'seo.description', 'een 10 op', 'een {{cijfer}} op'],
];

/** Leest `content[_key=="x"].score` uit een document. */
function get(doc: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((node, segment) => {
    const [, name, key] = /^(\w+)(?:\[_key=="([^"]+)"\])?$/.exec(segment) ?? [];
    const next = (node as Record<string, unknown> | undefined)?.[name];
    return key ? (next as { _key: string }[] | undefined)?.find((item) => item._key === key) : next;
  }, doc);
}

async function tokens() {
  // raw: concepten (drafts.*) ook, anders zet de volgende publicatie het oude getal terug.
  const client = getWriteClient().withConfig({ perspective: 'raw' });
  for (const [type, slug, path, from, to] of TOKENS) {
    const ids: string[] = await client.fetch(`*[_type == $type && slug.current == $slug]._id`, { type, slug });
    for (const id of ids) {
      const doc = await client.getDocument(id);
      const value = get(doc, path);
      if (typeof value !== 'string' || !value.includes(from)) {
        console.log(`overgeslagen ${id} ${path}: ${JSON.stringify(value)}`);
        continue;
      }
      await client.patch(id).set({ [path]: value.replace(from, to) }).commit();
      console.log(`${id} ${path}: ${JSON.stringify(value.replace(from, to))}`);
    }
  }
}

async function main() {
  if (process.argv.includes('tokens')) return tokens();
  const tx = getWriteClient().transaction();
  for (const r of REDIRECTS) tx.createIfNotExists({ _id: id(r.source), _type: 'redirect', ...r });
  tx.createIfNotExists(STRUCTURED_DATA);
  await tx.commit();
  console.log(`${REDIRECTS.length} doorverwijzingen + zoekmachinegegevens aanwezig:`, REDIRECTS.map((r) => r.source).join(', '));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
