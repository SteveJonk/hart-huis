# anatomy.md

> Auto-maintained by OpenWolf. Last scanned: 2026-12-22T08:15:14.981Z
> Files: 305 tracked | Anatomy hits: 0 | Misses: 0

## ./

- `.gitignore` — Git ignore rules (~3 tok)
- `AGENTS.md` — OpenWolf (~68 tok)
- `CLAUDE.md` — OpenWolf (~57 tok)
- `docker-compose.yml` — Docker Compose services (~84 tok)
- `README.md` — Project documentation (~262 tok)

## .github/workflows/

- `build-app-image.yml` — CI: Build App Image (~762 tok)
- `deploy-sanity-studio.yml` — CI: Deploy Sanity Studio (~772 tok)

## app/

- `.dockerignore` — Docker ignore rules (~12 tok)
- `.gitignore` — Git ignore rules (~150 tok)
- `AGENTS.md` — This is NOT the Next.js you know (~82 tok)
- `CLAUDE.md` — OpenWolf (~60 tok)
- `cron.mjs` — Aanroeper voor de importroutes, bedoeld voor een geplande taak (Coolify, (~884 tok)
- `Dockerfile` — Docker container definition (~300 tok)
- `eslint.config.mjs` — ESLint flat configuration (~124 tok)
- `next.config.ts` — Next.js configuration (~625 tok)
- `package.json` — Node.js package manifest (~948 tok)
- `postcss.config.mjs` — Declares config (~26 tok)
- `sentry.edge.config.ts` — This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on). (~284 tok)
- `sentry.server.config.ts` — This file configures the initialization of Sentry on the server. (~240 tok)
- `tailwind.config.ts` — Tailwind CSS configuration (~1030 tok)
- `tsconfig.json` — TypeScript configuration (~192 tok)
- `vercel.json` (~70 tok)

## app/example-designs/

- `!aanbod.html` — Actueel aanbod — Hart &amp; Huis Makelaardij Haarlem (~245118 tok)
- `!beoordelingen.html` — Beoordelingen — Hart &amp; Huis Makelaardij Haarlem (~106755 tok)
- `!contact.html` — Contact — Hart &amp; Huis Makelaardij Haarlem (~115609 tok)
- `!lp-zoekopdracht.html` — Gratis zoekopdracht — Hart &amp; Huis Makelaardij Haarlem (~118122 tok)
- `!nvm.html` — NVM-makelaar in Haarlem — Hart &amp; Huis Makelaardij (~169771 tok)
- `!over-ons.html` — Over ons — Dorien Hollemans, Hart &amp; Huis Makelaardij Haarlem (~205364 tok)
- `!stad-haarlem.html` — Makelaar in Haarlem — Hart &amp; Huis Makelaardij (~173358 tok)
- `!waardebepaling.html` — Gratis waardebepaling van je woning — Hart &amp; Huis Makelaardij Haarlem (~130825 tok)
- `example-realworks.json` (~141406 tok)

## app/public/

- `llms.txt` — Hart & Huis Makelaardij (~93 tok)

## app/scripts/

- `check-aanbiedingstekst.ts` — assert-based check of the Realworks text parser (`npm run check:tekst`). (~359 tok)
- `check-form.ts` — Smallest thing that fails if the CMS-driven form layout breaks. (~3756 tok)
- `check-funda-reviews.ts` — Smallest thing that fails if de Funda-parser breekt. Draait tegen een fixture. (~2840 tok)
- `check-jsonld.ts` — Smallest thing that fails if de structured data stilletjes verandert. (~4681 tok)
- `check-realworks.ts` — Kleinste ding dat faalt als de Realworks-mapping breekt. (~3691 tok)
- `check-redirects.ts` — Run with: npm run check:redirects (~411 tok)
- `check-reviews.ts` — Smallest thing that fails if de afgeleide review-cijfers breken. (~1380 tok)
- `check-rich-text.ts` — Smallest thing that fails if de omzetting naar Portable Text breekt (`npm run check:richtext`): stijlen, lijsten, links, **vet** en unieke _key's. (~1222 tok)
- `form-migration.ts` — Pure half of `migrate-forms.ts`: turning a plugin `contactForm` into a (~1072 tok)
- `migrate-forms.ts` — Eenmalig: zet `contactForm`-documenten (verwijderde plugin) om naar het `form`-type, op hun plek zodat `_id` en verwijzingen heel blijven. `--dry-run` laat zien wat er zou veranderen. (~1438 tok)
- `seed-seo.ts` — Zaait wat de SEO/GEO-actielijst (Search Console, 16-12-2026) aanlevert: de (~1863 tok)
- `seed.ts` — Seed Sanity content. Runs every target, or only the ones you name. (~841 tok)
- `wipe-objecten.ts` — Gooit álle `woning`-documenten weg plus de foto's en brochures die eraan (~828 tok)

## app/scripts/fixtures/

- `funda-widget-aankoop-p1.html` — Funda (~9945 tok)
- `funda-widget-verkoop-p1.html` — Funda (~10415 tok)
- `funda-widget-verkoop-p9.html` — Funda (~8196 tok)
- `realworks-objecten.json` (~43522 tok)

## app/scripts/seed/

- `aanbod.ts` — Seeds the /aanbod page (aanbodHeader + objectGrid + ctaBand). (~494 tok)
- `aankoop.ts` — Seeds the aankoop FAQs and the /aankoop page. (~1327 tok)
- `bedankt.ts` — Seeds de /bedankt-pagina (pageHero, numberedSteps, iconCards, crossLinks, ctaBand); landingsplek voor formulieren met "Doorsturen na versturen". (~882 tok)
- `beoordelingen.ts` — Seeds the /beoordelingen page. De beoordelingen zelf komen uit `seed:home` (~902 tok)
- `contact.ts` — Seeds the /contact page, plus the `form` document it points at (a simple, (~1123 tok)
- `expat.ts` — Seeds de expat-FAQs en /expat (aankoop-template, copy inline, alleen bestaande blocks) en zet "Expat services" via een gerichte patch in menu + footer. (~3547 tok)
- `haarlem.ts` — Seeds de Haarlem-FAQs en /haarlem (stad-template: pageHero, factBar, mediaText, iconCards, regionBlock ×2, quoteBand, faqs, ctaBand — alleen bestaande blocks). (~1258 tok)
- `home.ts` — Seeds the reviews and the home page. (~2015 tok)
- `klantverhalen.ts` — Seeds de `klantverhaal`-documenten (/klantverhaal/<slug>). Los daarvan zet (~3750 tok)
- `navigation.ts` — Seeds the navigation and footer singletons. (~1011 tok)
- `nvm.ts` — Seeds de NVM-FAQ's en de /nvm-pagina. (~1185 tok)
- `objecten.ts` — Seeds 6 mock `woning` documents (houses for sale) in the Realworks text format; reuses photos already in the Sanity library, deterministic `_id` per slug. (~8403 tok)
- `objectpagina.ts` — Seeds het bezichtigingsformulier en het `objectSettings`-document dat de (~525 tok)
- `over-ons.ts` — Seeds the /over-ons page. (~1109 tok)
- `privacy.ts` — Seeds /privacyverklaring (pageOpener + richText + ctaBand). Zet de tekst uit `privacy-content.ts` om met `toPortableText()`. (~607 tok)
- `shared.ts` — Shared Sanity write helpers for the per-page seed scripts in this folder. (~2101 tok)
- `taxatie.ts` — Seeds the taxatie FAQs and the /taxatie page. (~1424 tok)
- `verkoop.ts` — Seeds the verkoop FAQs and the /verkoop page. (~1320 tok)
- `waardebepaling.ts` — Seeds the /waardebepaling FAQs, the multi-step `form` document for its (~1267 tok)
- `werkgebied.ts` — Seeds the `werkgebied` documents (/werkgebied/<slug>) from the stad-template. (~1146 tok)
- `zoekopdracht.ts` — Seeds the /zoekopdracht FAQs, the multi-step `form` document for its (~1220 tok)

## app/src/

- `instrumentation-client.ts` — This file configures the initialization of Sentry on the client. (~264 tok)
- `instrumentation.ts` — Exports register, onRequestError (~94 tok)
- `proxy.ts` — 1. www.hartenhuis.nl → 301 naar de kale domeinnaam (de canonieke host, zie SITE.baseUrl). (~807 tok)

## app/src/app/

- `global-error.tsx` — GlobalError — uses useEffect (~195 tok)
- `globals.css` — Styles: 4 rules, 1 media queries, 1 layers (~140 tok)
- `layout.tsx` — display (~250 tok)
- `manifest.json` (~125 tok)
- `not-found.tsx` — NotFound (~277 tok)
- `page.tsx` — options (~382 tok)
- `robots.ts` — Exports robots (~81 tok)
- `sitemap.ts` — BASE_URL: sitemap (~384 tok)

## app/src/app/[slug]/

- `page.tsx` — options (~470 tok)

## app/src/app/aanbod/[slug]/

- `page.tsx` — Precies wat WONING_QUERY teruggeeft — afgeleid, niet nagetypt. (~2093 tok)

## app/src/app/api/import-realworks/

- `route.ts` — Haalt de actieve objecten op bij Realworks en zet ze als `woning`-documenten (~5695 tok)

## app/src/app/api/scrape-funda-reviews/

- `route.ts` — Haalt de beoordelingen van Funda op en zet ze als `review`-documenten in (~2708 tok)

## app/src/app/api/submit-form/

- `route.ts` — Bigger uploads are rejected rather than silently dropped from the mail. (~1928 tok)

## app/src/app/api/test-mail/

- `route.ts` — Verstuurt een testmail met de huidige mailinstellingen (zie `lib/send-mail.ts`) (~1108 tok)

## app/src/app/klantverhaal/[slug]/

- `page.tsx` — options (~974 tok)

## app/src/app/werkgebied/[slug]/

- `page.tsx` — options (~438 tok)

## app/src/components/

- `JsonLd.tsx` — Zet één JSON-LD-graaf in de pagina; escapet `<` zodat een adres het script niet kan afbreken. (~136 tok)
- `PageBuilder.tsx` — Public reCAPTCHA settings for a form block, or undefined when it is off. (~8504 tok)
- `TrackingScripts.tsx` — TrackingScriptsHead (~659 tok)

## app/src/components/blocks/

- `AanbodHeader.tsx` — Opener for the aanbod overview: copy beside the "gratis zoekopdracht" card. (~1018 tok)
- `Assurances.tsx` — Dark band with credentials, checked off two by two. (~867 tok)
- `Benefits.tsx` — DEFAULTS (~817 tok)
- `BeoordelingenHero.tsx` — Opener van /beoordelingen: copy naast de zandkleurige scorekaart. (~1805 tok)
- `CenteredCta.tsx` — Gecentreerde afsluiting op sand, geen foto, twee knoppen. Generiek (gebruikt door /waardebepaling). (~610 tok)
- `CompareCards.tsx` — Ruimte boven de sectie, nodig als er een gekleurde band vóór staat. (~1799 tok)
- `ContactForm.tsx` — Server component: kop, notitie en de contact-zijkaart rondom FormRenderer. Bevat geen veldkennis meer. (~1116 tok)
- `ContactWays.tsx` — Four ways to get in touch, pulled up over the hero. (~694 tok)
- `CrossLinks.tsx` — DEFAULTS (~641 tok)
- `CtaBand.tsx` — DEFAULTS (~793 tok)
- `DuoPhotos.tsx` — DEFAULTS (~885 tok)
- `FactBar.tsx` — Kleine regel onder de balk, bv. de bron van de cijfers. (~578 tok)
- `Faq.tsx` — DEFAULTS (~1125 tok)
- `FormHero.tsx` — Photo hero with a form card beside it. The card is only chrome — the fields, (~1546 tok)
- `Hero.tsx` — DEFAULTS (~1818 tok)
- `HighlightStrip.tsx` — Text in the round mark. Ignored when an icon is picked. (~326 tok)
- `IconCards.tsx` — Drie iconkaarten, geen foto. (~776 tok)
- `Intro.tsx` — DEFAULTS (~1522 tok)
- `Listings.tsx` — Pill tone: available (white), sold subject to conditions (sand), sold (burgundy). (~2014 tok)
- `MediaText.tsx` — `null` = bewust geen knop; alleen `undefined` valt terug op de default. (~681 tok)
- `NumberedSteps.tsx` — Sand band met drie genummerde kaarten, geen sticky foto. (~624 tok)
- `ObjectGrid.tsx` — Filter bar + listing grid, filtered and sorted in the browser over all objects. (~2817 tok)
- `PageHero.tsx` — Tekst na het gemarkeerde woord, als dat midden in de kop staat. (~1328 tok)
- `PageOpener.tsx` — Centred opener for pages without a photo hero (Over ons). (~656 tok)
- `Partners.tsx` — Gecentreerde kop met een rij partnerlogo's op witte tegels. (~678 tok)
- `Person.tsx` — Photo beside a short intro and the one person you'll actually speak to. (~1082 tok)
- `PersonQuote.tsx` — Foto naast intro + citaat van één persoon. (~705 tok)
- `QuoteBand.tsx` — DEFAULTS (~653 tok)
- `QuoteStrip.tsx` — Donkere band met scorebadge en meerdere citaten naast elkaar. Generiek (gebruikt door /waardebepaling). (~1042 tok)
- `RegionBlock.tsx` — Zonder link staat de plaats er als gewone tekst (bv. de wijken van een stad). (~690 tok)
- `ReviewGrid.tsx` — Alle beoordelingen, in de browser gefilterd op soort en per 9 getoond. (~1136 tok)
- `Reviews.tsx` — Deelcijfertabel per review. Uit op de homepage, aan op /beoordelingen. (~3166 tok)
- `RichText.tsx` — Lopende tekst uit Portable Text (koppen, lijsten, links in een alinea). Het enige blok met Portable Text; voor documentpagina's als de privacyverklaring. (~1508 tok)
- `RouteBlock.tsx` — Dark band with opening hours, directions and a photo. (~891 tok)
- `Services.tsx` — DEFAULT_ITEMS (~1205 tok)
- `SplitHero.tsx` — Copy on cream next to a full-bleed photo — the contact page's opener. (~1244 tok)
- `Steps.tsx` — DEFAULTS (~1731 tok)
- `Stories.tsx` — Klantverhalen-slider (story-blok): slides uit klantverhaal-documenten, 1 of 2 foto's. (~1675 tok)
- `Team.tsx` — Teamleden-grid (foto, naam, rol, tekst) voor /over-ons; blok `team`. (~653 tok)
- `Timeline.tsx` — DEFAULTS (~891 tok)
- `UitgelichteReview.tsx` — Eén uitgelichte beoordeling, groot uitgelicht naast een foto. (~885 tok)
- `ValueCards.tsx` — DEFAULTS (~932 tok)
- `VerkoopCta.tsx` — DEFAULTS (~248 tok)
- `Werkwijze.tsx` — Optioneel: knop onder de intro. (~930 tok)

## app/src/components/form/

- `fields.tsx` — `stacked` is the contact page's roomy form, `compact` the hero card's. (~1710 tok)
- `FormRenderer.tsx` — Public half of the reCAPTCHA settings — the secret stays server-side. (~3448 tok)

## app/src/components/klantverhaal/

- `KlantverhaalBody.tsx` — Het verhaal zelf. De eerste alinea is iets groter en donkerder, als in het ontwerp. (~919 tok)
- `KlantverhaalSections.tsx` — Zet het cursieve deel van de titel in een <em>; staat het er niet letterlijk in, dan gewoon de titel. (~2864 tok)

## app/src/components/layout/

- `PageWrapper.tsx` — options (~834 tok)
- `SiteFooter.tsx` — Juridische pagina's naast de copyrightregel (privacy, voorwaarden). (~2088 tok)
- `SiteHeader.tsx` — isActivePath (~1575 tok)
- `WhatsAppButton.tsx` — WhatsAppButton (~460 tok)

## app/src/components/object/

- `ObjectContactDialog.tsx` — Text on the button that opens the dialog. (~1170 tok)
- `ObjectDescription.tsx` — Client. Omschrijving clamped behind a fade with a "lees de volledige omschrijving" toggle; renders parsed Realworks text. (~813 tok)
- `ObjectFeatures.tsx` — Kenmerkentabel: one white card per `kenmerkGroep`, label/value rows, multi-value rows as a list. (~703 tok)
- `ObjectGallery.tsx` — Client. Three-photo header grid + "Alle foto's" lightbox (arrow keys, Escape, focus return). Lightbox shows a spinner while the active photo loads and preloads its two neighbours. Carries `data-solid-header`. (~2798 tok)
- `ObjectHeader.tsx` — Adres/prijs kop + the specs bar; skips specs the feed did not fill, colours the energielabel chip by tier. (~1063 tok)
- `ObjectSidebar.tsx` — Sticky price card (status pill, CTAs, feiten, brochure/delen) + makelaar card. De bovenste knop opent ObjectContactDialog zodra er een formulier gekozen is, anders is het een gewone link; de makelaarskaart komt binnen als prop (uit het `makelaar`-veld op de woning). (~1912 tok)
- `ShareButton.tsx` — Client. navigator.share with a clipboard fallback. (~254 tok)
- `SimilarObjects.tsx` — "Vergelijkbare woningen" band on sand, reusing `ListingCard`. Kop en knop komen als optionele props uit `objectSettings`, met `OBJECT_SIMILAR` als default. (~471 tok)

## app/src/components/ui/

- `ArrowLink.tsx` — Standalone text link with circular arrow (renders as `<a>`). (~554 tok)
- `BlockIcon.tsx` — Line icons shared by the blocks that offer an icon picker (Benefits, the (~1390 tok)
- `Button.tsx` — baseClass (~456 tok)
- `ContactIcon.tsx` — Phone / WhatsApp / mail / map-pin, shared by the contact cards and the form aside. (~571 tok)
- `Eyebrow.tsx` — Warm sand tone on dark backgrounds where white reads too cold. (~188 tok)
- `IconArrow.tsx` — IconArrow (~203 tok)
- `Image.tsx` — 'use client' wrapper om next/image; zet sanityLoader op Sanity-src's, lokale beelden blijven op /_next/image. Alle blocks importeren deze i.p.v. next/image (~198 tok)
- `Lead.tsx` — Lead (~92 tok)
- `LogoMark.tsx` — Header mark responds to sticky/mobile; footer is a fixed 90px mark. (~350 tok)
- `Reveal.tsx` — delayClass (~259 tok)
- `RevealLink.tsx` — delayClass (~284 tok)
- `SectionHead.tsx` — SectionHead (~160 tok)
- `SocialIcon.tsx` — PATHS (~609 tok)
- `Strip.tsx` — Text in the round mark, e.g. "NVM". Ignored when `icon` is set. (~808 tok)
- `Wrap.tsx` — Site content width shell. (~119 tok)

## app/src/hooks/

- `useActiveStep.ts` — Tracks which step list item is closest to ~42% viewport height. (~316 tok)
- `useMobileNav.ts` — Exports useMobileNav (~282 tok)
- `useRevealOnScroll.ts` — Exports useRevealOnScroll (~259 tok)
- `useReviewsCarousel.ts` — Exports useReviewsCarousel (~382 tok)
- `useStickyTopbar.ts` — Exports useStickyTopbar (~236 tok)

## app/src/lib/

- `aanbiedingstekst.ts` — Realworks does not deliver HTML. `aanbiedingsTekst` is one long string with (~442 tok)
- `aanbod-content.ts` — Status filter — values match the `woning` status field, `alle` clears the filter. (~829 tok)
- `aankoop-content.ts` — Exports AANKOOP_HERO, AANKOOP_FACTS, AANKOOP_BENEFITS_IMAGE, AANKOOP_BENEFITS_INTRO + 11 more (~2776 tok)
- `bedankt-content.ts` — Copy voor /bedankt: hero, stappen, icon-kaarten, cross links en ctaBand. Alleen bestaande blocks. (~1027 tok)
- `beoordelingen-content.ts` — Copy voor /beoordelingen. Doet dubbel dienst als component-DEFAULTS en seed-bron. (~925 tok)
- `chrome.ts` — Scroll threshold (px) before the topbar gets the stuck state. (~62 tok)
- `cn.ts` — Exports cn (~37 tok)
- `contact-content.ts` — Icons shared by the contact cards and the form aside. (~1930 tok)
- `cron-log.ts` — Bewaart een geschiedenis van elke cron-run (Funda-reviews, Realworks-import) (~576 tok)
- `form-fields.ts` — Shape and layout rules for CMS-authored forms. No React in here, so the (~1884 tok)
- `form-mail.ts` — De opmaak van de mails die `POST /api/submit-form` verstuurt. (~1718 tok)
- `format.ts` — `euro()`, `longDate()`, `shortDate()` for object data. (~228 tok)
- `funda-reviews.ts` — Pure parser voor de Funda-beoordelingenwidget: HTML -> reviews, paginering, stabiele sleutels. Geen fetch, geen Sanity. (~4510 tok)
- `haarlem-content.ts` — Copy voor /haarlem (stad-template): HAARLEM_HERO, HAARLEM_FACTS(+_NOTE), HAARLEM_INTRO, HAARLEM_DIENSTEN, HAARLEM_WIJKEN, HAARLEM_QUOTE, HAARLEM_FAQ, HAARLEM_OMGEVING, HAARLEM_CTA, HAARLEM_SEO. Kopie-basis voor een volgende stad. (~2378 tok)
- `home-content.ts` — Exports HeroSlide, IntroFact, ServiceCard, Review + 7 more (~1301 tok)
- `json-ld.ts` — Structured data (schema.org, JSON-LD) opgebouwd uit wat er in Sanity staat. (~5985 tok)
- `klantverhaal-content.ts` — Er is (nog) geen overzichtspagina: de slider op de homepage is het overzicht. (~608 tok)
- `links.ts` — Resolve a Sanity link/cta object to a usable href. (~324 tok)
- `nvm-content.ts` — Exports NVM_HERO, NVM_FACTS, NVM_BENEFITS_IMAGE, NVM_BENEFITS_INTRO + 11 more (~2965 tok)
- `object-content.ts` — Statussen (label + pill-tone) en de terugvalwaarden van de objectpagina (makelaar, vergelijkbare woningen, CTA-band, bezichtigingsformulier), plus `toMakelaar()` / `toKantoorTelefoon()` die per veld op die constanten terugvallen. (~1682 tok)
- `over-ons-content.ts` — Exports Image, OVER_ONS_OPENER, OVER_ONS_DUO, TimelineItem + 13 more (~2379 tok)
- `phone.ts` — Exports parsePhoneNumber (~28 tok)
- `privacy-content.ts` — Concepttekst van de privacyverklaring, in de schrijfvorm van `rich-text.ts`. Plekken tussen [rechte haken] moeten nog ingevuld. (~12961 tok)
- `realworks.ts` — Vertaalt een object uit de Realworks-feed (`/wonen/v3/objecten`) naar een (~5918 tok)
- `redirects.ts` — Doorverwijzingen uit Sanity (type `redirect`). Puur, zodat (~391 tok)
- `reviews.ts` — Aggregates die PAGE_QUERY over alle reviews afleidt. Alles kan ontbreken. (~2130 tok)
- `rich-text.ts` — Schrijfvorm voor het richText-blok ([label](href), **vet**) plus `toPortableText()`. Puur, getest door check:richtext. (~1252 tok)
- `route-auth.ts` — Toegang tot de import-routes (Funda-reviews, Realworks-objecten). (~654 tok)
- `send-mail.ts` — Kiest hoe de formuliermail verstuurd wordt en verstuurt hem: via een (~1463 tok)
- `site.ts` — Zonder slash aan het eind — sitemap, robots en absolute links plakken er zelf een pad achter. (~326 tok)
- `taxatie-content.ts` — Weglaten laat de knop weg — de vergelijkingskaart zonder aanbod. (~3148 tok)
- `verkoop-content.ts` — Plain answer text. Optional `link` is inserted before `afterLink`. (~2201 tok)
- `waardebepaling-content.ts` — The `form` document the hero points at, in `steps` mode. Nothing here is (~3065 tok)
- `werkgebied-content.ts` — Link naar de werkgebiedpagina van een plaats, of `#` als die er (nog) niet is. (~2877 tok)
- `zoekopdracht-content.ts` — Het `form`-document waar de hero naar wijst, in `steps`-modus. (~3032 tok)

## app/src/sanity/

- `client.ts` — Een opgehaald document met `{{cijfer}}`/`{{aantal}}` ingevuld (zie fillReviewTokens). (~180 tok)
- `image-loader.ts` — next/image-loader voor cdn.sanity.io: per srcset-breedte w/h (verhouding behouden), q=85, auto=format; isSanityImage (geen SVG) (~441 tok)
- `image.ts` — Een beeldveld kan in Sanity bestaan zonder bestand — bv. alleen een `alt` (~490 tok)
- `metadata.ts` — De og:image van een `seo`-object, op het formaat dat social previews willen. (~570 tok)
- `queries.ts` — Resolve internal page references on link/cta objects. (~3571 tok)
- `sanity.types.ts` — --------------------------------------------------------------------------------- (~55717 tok)
- `schema.json` (~73128 tok)
- `write-client.ts` — Sanity-client met schrijftoken voor server-side routes. Los van client.ts, dat tokenloos blijft. (~268 tok)

## docs/

- `formulieren.md` — Formulieren (~3079 tok)
- `funda-review-scraper.md` — Funda-review-scraper (~1849 tok)
- `geplande-taken.md` — Geplande taken (cron) (~1228 tok)
- `mediabeheer.md` — Mediabeheer in de studio (~1132 tok)
- `realworks-import.md` — Realworks-objecten-import (~2766 tok)

## studio-hart-huis/

- `.gitignore` — Git ignore rules (~118 tok)
- `environment.d.ts` — De studio wordt door Vite gebouwd, dat `process.env.SANITY_STUDIO_*` (~206 tok)
- `eslint.config.mjs` — ESLint flat configuration (~21 tok)
- `package.json` — Node.js package manifest (~291 tok)
- `README.md` — Project documentation (~131 tok)
- `sanity.cli.ts` — Typegen draait vanuit de studio — de CLI heeft een studio-project-root (~249 tok)
- `sanity.config.ts` (~121 tok)
- `structure.ts` — Exports structure (~1389 tok)
- `tsconfig.json` — TypeScript configuration (~120 tok)

## studio-hart-huis/schemaTypes/

- `cronLogType.ts` — Eén regel geschiedenis van een cron-run (Funda-reviews of Realworks). Wordt (~589 tok)
- `faqType.ts` — Exports faqType (~238 tok)
- `footerType.ts` — Exports footerType (~1497 tok)
- `formGeneralSettingsType.ts` — Mail and spam settings shared by every `form`. Sending goes through an SMTP (~1582 tok)
- `formType.ts` — Multi-step forms keep their fields under `steps`, simple ones under `fields`. (~2720 tok)
- `index.ts` — Exports schemaTypes (~1293 tok)
- `klantverhaalType.ts` — Een klantverhaal, op /klantverhaal/<slug>. Vaste template (geen page (~2330 tok)
- `navigationType.ts` — Exports navigationType (~484 tok)
- `objectSettingsType.ts` — Singleton "Objectpagina", twee tabbladen: de bezichtigingsknop (knoptekst, formulier, venstertekst, terugvallink) en wat onderaan elke objectpagina staat (`vergelijkbaar` + een `ctaBand`). Eén document voor alle objecten, want de import schrijft de woningen. (~1025 tok)
- `pageBuilderType.ts` — Exports pageBuilderType (~590 tok)
- `pageType.ts` — Exports pageType (~285 tok)
- `redirectType.ts` — Een pad dat de site doorstuurt (of als verdwenen meldt). Gelezen door (~755 tok)
- `reviewType.ts` — Cijfers komen straks uit de scraper; daarom optioneel. (~697 tok)
- `structuredDataType.ts` — Gegevens die alleen voor Google en AI-zoekmachines bestaan (schema.org, JSON-LD), (~1877 tok)
- `werkgebiedType.ts` — Landingspagina per plaats in het werkgebied, op /werkgebied/<slug>. (~290 tok)
- `woningType.ts` — The "Object" document (house for sale). Flat typed fields for filters/cards + free-form `kenmerkGroepen` table; mirrors the Realworks feed, almost everything optional. Plus het redactionele `makelaar`-object (eigen tabblad) dat de import laat staan. (~3141 tok)

## studio-hart-huis/schemaTypes/blocks/

- `aanbodHeaderType.ts` — Exports aanbodHeaderType (~358 tok)
- `assurancesType.ts` — Exports assurancesType (~368 tok)
- `benefitsType.ts` — Exports benefitsType (~747 tok)
- `beoordelingenHeroType.ts` — Opener van /beoordelingen. Het cijfer, het aantal en de staafjes worden (~455 tok)
- `centeredCtaType.ts` — Gecentreerde afsluiting met twee knoppen, geen foto. Generiek. (~254 tok)
- `compareCardsType.ts` — Exports compareCardsType (~791 tok)
- `contactFormSectionType.ts` — Exports contactFormSectionType (~749 tok)
- `contactWaysType.ts` — Exports contactWaysType (~530 tok)
- `crossLinksType.ts` — Exports crossLinksType (~319 tok)
- `ctaBandType.ts` — Exports ctaBandType (~338 tok)
- `duoPhotosType.ts` — Exports duoPhotosType (~375 tok)
- `factBarType.ts` — Exports factBarType (~331 tok)
- `faqsType.ts` — Exports faqsType (~264 tok)
- `formHeroType.ts` — Exports formHeroType (~791 tok)
- `heroType.ts` — Exports heroType (~641 tok)
- `highlightStripType.ts` — Exports highlightStripType (~409 tok)
- `iconCardsType.ts` — Exports iconCardsType (~692 tok)
- `introType.ts` — Exports introType (~690 tok)
- `listingsType.ts` — Exports listingsType (~320 tok)
- `mediaTextType.ts` — Exports mediaTextType (~346 tok)
- `numberedStepsType.ts` — Genummerde stappen zonder foto (voor stappen mét foto, zie `stepsType`). Generiek. (~411 tok)
- `objectGridType.ts` — Exports objectGridType — CTA-kaart + lege-staat teksten; de woningen komen uit PAGE_QUERY (~315 tok)
- `pageHeroType.ts` — Exports pageHeroType (~615 tok)
- `pageOpenerType.ts` — Exports pageOpenerType (~288 tok)
- `partnersType.ts` — Exports partnersType (~441 tok)
- `personQuoteType.ts` — Exports personQuoteType (~426 tok)
- `personType.ts` — Exports personType (~566 tok)
- `quoteBandType.ts` — Exports quoteBandType (~368 tok)
- `quoteStripType.ts` — Donkere band met een scorebadge en meerdere citaten naast elkaar. Generiek. (~473 tok)
- `regionBlockType.ts` — Exports regionBlockType (~375 tok)
- `reviewGridType.ts` — Alle beoordelingen met filters. De reviews worden hier niet geselecteerd: (~268 tok)
- `reviewsType.ts` — Exports reviewsType (~380 tok)
- `richTextType.ts` — Lopende tekst met koppen, lijsten en links (Portable Text). Voor documentpagina's: privacy, voorwaarden, disclaimer. (~1206 tok)
- `routeBlockType.ts` — Exports routeBlockType (~525 tok)
- `servicesType.ts` — Exports servicesType (~904 tok)
- `splitHeroType.ts` — Exports splitHeroType (~433 tok)
- `stepsType.ts` — Exports stepsType (~457 tok)
- `storyType.ts` — Slider met klantverhalen. De verhalen zelf zijn `klantverhaal`-documenten; (~326 tok)
- `teamType.ts` — Exports teamType (~512 tok)
- `timelineType.ts` — Exports timelineType (~509 tok)
- `uitgelichteReviewType.ts` — Eén beoordeling groot uitgelicht naast een foto. (~292 tok)
- `valueCardsType.ts` — Exports valueCardsType (~469 tok)
- `werkwijzeType.ts` — Donkere uitlegsectie met genummerde punten. (~370 tok)

## studio-hart-huis/schemaTypes/objects/

- `anchorId.ts` — Optioneel anker-ID op elk page-builder-blok. Gevuld wordt het het `id` van (~220 tok)
- `ctaType.ts` — Exports ctaType (~94 tok)
- `formFieldType.ts` — Hide a field unless the surrounding field is one of these input types. (~1314 tok)
- `linkFields.ts` — Shared internal/external link fields for `link` and `cta` objects. (~420 tok)
- `linkType.ts` — Exports linkType (~54 tok)
- `seoType.ts` — Exports seoType (~297 tok)

## studio-hart-huis/static/

- `.gitkeep` (~22 tok)

## studio-hart-huis/tools/

- `FundaReviewsTool.tsx` — Knop in de studio die de scraper-route op de site aanroept. De route doet het (~1164 tok)
- `logsData.ts` — Query, types en formatteerhulpjes voor het Logs-paneel (`LogsTool.tsx`). (~614 tok)
- `logsStyles.ts` — Aanvulling op `panelStyles.ts` voor het Logs-paneel, zelfde aanpak als `mediaStyles.ts`. (~560 tok)
- `LogsTool.tsx` — Overzicht van elke run van de twee cron-taken (Funda-reviews, Realworks- (~1324 tok)
- `mediaData.ts` — Queries, types en formatteerhulpjes voor het Media-paneel (~2204 tok)
- `mediaStyles.ts` — Inline stijlen voor het Media-paneel, aanvullend op panelStyles.ts (~1422 tok)
- `MediaTool.tsx` — Mediabeheer in de studio: alle uploads op één plek, doorzoekbaar, met per bestand de gegevens, de documenten die het gebruiken, uploaden en verwijderen (~5935 tok)
- `panelStyles.ts` — Sanity's eigen card-variabelen, zodat het paneel meekleurt met het thema dat (~426 tok)
- `RealworksTool.tsx` — Knop in de studio die de Realworks-import op de site aanroept. De route doet (~1266 tok)
- `TestMailTool.tsx` — Knop in de studio die `/api/test-mail` op de site aanroept: verstuurt een (~789 tok)
