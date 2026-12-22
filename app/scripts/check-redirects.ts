/** Run with: npm run check:redirects */
import assert from 'node:assert/strict';
import { matchRedirect, type Redirect } from '../src/lib/redirects';

const list: Redirect[] = [
  { source: '/object/*', destination: '/aanbod', statusCode: '301' },
  { source: '/object/speciaal/', destination: '/aanbod/speciaal', statusCode: '302' },
  { source: '/home', destination: '/' },
  { source: '/wp-content/*', statusCode: '410' },
  { source: '/zelf', destination: '/zelf/' },
  { source: '/geen-doel', statusCode: '301' },
];

assert.deepEqual(matchRedirect('/object/pol-40', list), { status: 301, destination: '/aanbod' });
assert.deepEqual(matchRedirect('/object/pol-40/', list), { status: 301, destination: '/aanbod' });
// exact gaat voor joker, slash aan het eind maakt niet uit
assert.deepEqual(matchRedirect('/object/speciaal', list), { status: 302, destination: '/aanbod/speciaal' });
// geen soort = 301
assert.deepEqual(matchRedirect('/home/', list), { status: 301, destination: '/' });
assert.deepEqual(matchRedirect('/wp-content/themes/divi-child/x.css', list), { status: 410 });
// /object zelf valt niet onder /object/*
assert.equal(matchRedirect('/object', list), undefined);
assert.equal(matchRedirect('/aanbod', list), undefined);
// nooit naar zichzelf, nooit zonder doel
assert.equal(matchRedirect('/zelf', list), undefined);
assert.equal(matchRedirect('/geen-doel', list), undefined);

console.log('check:redirects ok');
