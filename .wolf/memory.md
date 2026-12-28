# Memory

> Chronological action log. Hooks and AI append to this file automatically.
> Old sessions are consolidated by the daemon weekly.

## Session: 2026-08-04 11:03

> Consolidated session (0 actions)

## Session: 2026-08-04 11:03

> Consolidated session (0 actions)

## Session: 2026-08-04 11:04

> Consolidated session (0 actions)

## Session: 2026-08-04 11:04

> Consolidated session (0 actions)

## Session: 2026-08-04 11:05

> Consolidated session (0 actions)

## Session: 2026-08-12 16:32

> Consolidated session (0 actions)

## Session: 2026-08-12 20:35

> Consolidated session (0 actions)

## Session: 2026-08-12 20:36

> Consolidated session (0 actions)

## Session: 2026-08-12 20:45

> Consolidated session (0 actions)

## Session: 2026-08-12 over-ons

> Consolidated session (9 actions)

## Session: 2026-08-12 taxatie

> Consolidated session (10 actions)

## Session: 2026-08-13 09:23

> Consolidated session (0 actions)

## Session: 2026-08-13 09:23

> Consolidated session (1 actions)

## Session: 2026-08-13 09:46

> Consolidated session (0 actions)

## Session: 2026-08-13 contact

> Consolidated session (11 actions)

## Session: 2026-08-13 10:15

> Consolidated session (0 actions)

## Session: 2026-08-13 10:20

> Consolidated session (2 actions)

## Session: 2026-08-13 10:47

> Consolidated session (6 actions)

## Session: 2026-08-13 12:53

> Consolidated session (0 actions)

## Session: 2026-08-13 13:00

> Consolidated session (4 actions)

## Session: 2026-08-15 20:29

> Consolidated session (4 actions)

## Session: 2026-08-17 14:30

> Consolidated session (0 actions)

## Session: 2026-08-17 15:00

> Consolidated session (0 actions)

## Session: 2026-08-17 15:01

> Consolidated session (0 actions)

## Session: 2026-08-17 15:02

> Consolidated session (3 actions)

## Session: 2026-08-17 19:54

> Consolidated session (0 actions)

## Session: 2026-08-17 19:54

> Consolidated session (3 actions)

## Session: 2026-08-17 20:02

> Consolidated session (4 actions)

## Session: 2026-08-18 09:54

> Consolidated session (0 actions)

## Session: 2026-08-18 10:14

> Consolidated session (0 actions)

## Session: 2026-08-18 11:47

> Consolidated session (0 actions)

## Session: 2026-08-18 11:48

> Consolidated session (0 actions)

## Session: 2026-08-18 aankoop

> Consolidated session (9 actions)

## Session: 2026-08-18 14:03

> Consolidated session (0 actions)

## Session: 2026-08-18 14:06

> Consolidated session (0 actions)

## Session: 2026-08-18 20:26

> Consolidated session (0 actions)

## Session: 2026-08-18 20:28

> Consolidated session (0 actions)

## Session: 2026-08-18 20:30

> Consolidated session (0 actions)

## Session: 2026-08-18 20:31

> Consolidated session (3 actions)

## Session: 2026-08-20 17:06

| Time  | Action                                                                            | File(s)                                                                                                                                                   | Outcome             | ~Tokens |
| ----- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------- |
| 17:16 | Extended form-plugin settings with Mailjet API key/secret, wired into submit-form | studio-hart-huis/schemaTypes/formGeneralSettingsType.ts, sanity.config.ts, app/src/app/api/submit-form/route.ts, queries.ts, schema.json, sanity.types.ts | typegen + tsc clean | ~9000   |

## Session: 2026-08-20 17:47

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-20 waardebepaling

| Time  | Action                                                                                                                                                                                                                                                                                                                                                                                          | File(s)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Outcome                                                                                                                                                                                                                                                                                                                  | ~Tokens |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| 18:10 | Abstracted example-designs/hart-en-huis-lp-waardebepaling_1.html into /waardebepaling: 6 new blocks (WaardebepalingHero client wizard-form + Krijgt/Stappen/Wie/Reviews/Slot), 6 new Sanity block types, heart icon added to BlockIcon, wizard form reuses /api/submit-form via a contactForm doc, dedicated seed:waardebepaling script, not linked in nav per instructions                     | studio-hart-huis/schemaTypes/{index.ts,pageBuilderType.ts,blocks/waardebepaling*.ts}, app/src/components/{PageBuilder.tsx,blocks/Waardebepaling*.tsx,ui/BlockIcon.tsx}, app/src/lib/waardebepaling-content.ts, app/scripts/seed/waardebepaling.ts, app/scripts/seed.ts, app/package.json, app/public/images/waardebepaling/hero.jpg                                                                                                                                                                                 | typegen + tsc + eslint clean; next build compiles (fails only at page-data collection for lack of Sanity env, unrelated to change)                                                                                                                                                                                       | ~140k   |
| 18:25 | Renamed the 6 new blocks + Sanity types from Waardebepaling-prefixed to generic names per user request (FormHero, IconCards, NumberedSteps, PersonQuote, QuoteStrip, CenteredCta / formHero, iconCards, numberedSteps, personQuote, quoteStrip, centeredCta); content module + seed script keep the page name                                                                                   | app/src/components/blocks/{CenteredCta,FormHero,IconCards,NumberedSteps,PersonQuote,QuoteStrip}.tsx (renamed), app/src/components/PageBuilder.tsx, app/src/lib/waardebepaling-content.ts, app/scripts/seed/waardebepaling.ts, studio-hart-huis/schemaTypes/{index.ts,pageBuilderType.ts,blocks/\*Type.ts} (renamed)                                                                                                                                                                                                 | typegen + tsc (app & studio) + eslint clean                                                                                                                                                                                                                                                                              | ~35k    |
| 18:55 | Generic CMS-managed multi-step forms: new `multiStepForm` document + reusable `formField` object in Sanity, `MultiStepForm` React component (progress, per-step validation, submit, success), FormHero refactored to pure chrome, ContactForm moved onto the same shared field renderer, one FORM_QUERY serving both form types, new check:form + docs/formulieren.md                           | studio-hart-huis/{multiStepFormType.ts,objects/formFieldType.ts,blocks/formHeroType.ts,index.ts,structure.ts}, app/src/{lib/form-fields.ts,components/form/{fields.tsx,MultiStepForm.tsx},components/blocks/{FormHero,ContactForm}.tsx,components/PageBuilder.tsx,sanity/queries.ts,app/api/submit-form/route.ts,lib/waardebepaling-content.ts}, app/scripts/{check-form.ts,seed/waardebepaling.ts}, docs/formulieren.md                                                                                            | typegen 6 queries/80 types, tsc (app+studio) + eslint clean, all 4 check:\* scripts pass, GROQ coalesce/flatten verified with groq-js against a fake dataset                                                                                                                                                             | ~120k   |
| 20:40 | Unified forms into one Sanity type: removed @multidots/sanity-plugin-contact-form, new `form` document with mode simple/steps (simple default), FormRenderer handles both modes + recaptcha + submit + success, ContactForm & FormHero reduced to chrome, Mailjet-only route (nodemailer removed), in-place migration script, check:form now proves FORM_QUERY matches the renderer via groq-js | studio-hart-huis/{formType.ts,formGeneralSettingsType.ts,sanity.config.ts,structure.ts,schemaTypes/index.ts,blocks/{formHeroType,contactFormSectionType}.ts}, app/src/{lib/{form-fields,contact-content,waardebepaling-content}.ts,components/form/{FormRenderer.tsx,fields.tsx},components/blocks/{ContactForm,FormHero}.tsx,components/PageBuilder.tsx,sanity/queries.ts,app/api/submit-form/route.ts}, app/scripts/{check-form.ts,migrate-forms.ts,seed/{shared,contact,waardebepaling}.ts}, docs/formulieren.md | found + fixed a real bug: coalesce() allow-list disagreed with the renderer after a mode switch, which would reject every submission; now select(mode) and covered by check:form. typegen 6 queries/78 types, tsc app+studio clean, eslint clean, 4 check:\* pass, studio npm install no longer needs --legacy-peer-deps | ~155k   |

## Session: 2026-08-21 10:05

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-21 10:06

| Time  | Action                                                                                                                                                     | File(s)                                       | Outcome                                               | ~Tokens |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ----------------------------------------------------- | ------- |
| 10:12 | pnpm.overrides pinned @sanity/sdk-react to 2.19.0 to fix `sanity deploy` manifest-extract JSX parse crash (2.20.0 ships untranspiled JSX in dist/index.js) | studio-hart-huis/package.json, pnpm-lock.yaml | fixed, verified via manifest extract + dry-run deploy | ~15k    |

## Session: 2026-08-21 14:47

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## 2026-08-21 — NVM-pagina geabstraheerd

| 14:45 | design gelezen + bestaande blocks vergeleken | app/example-designs/hart-en-huis-nvm.html | 8 van de 9 secties bleken bestaande blocks | ~35k |
| 14:50 | 3 afbeeldingen uit base64 gehaald | app/public/images/nvm/{pagehero,kantoor,cta}.jpg | ok | ~1k |
| 15:00 | copy in één content-bestand | app/src/lib/nvm-content.ts | nieuw | ~6k |
| 15:05 | 3 line-icons toegevoegd | app/src/components/ui/BlockIcon.tsx | diploma/shield/mail | ~1k |
| 15:10 | Werkwijze kreeg optionele cta, CompareCards optionele cta + spaceTop, IconCards 2-koloms tablet bij >3 kaarten | src/components/blocks/_, studio schemaTypes/blocks/_ | geen nieuwe blocks nodig | ~4k |
| 15:20 | seed voor de pagina + NVM in nav/footer | app/scripts/seed/nvm.ts, seed.ts, navigation.ts, package.json | `npm run seed:nvm` | ~3k |
| 15:30 | typegen + tsc + build | app/src/sanity/{schema.json,sanity.types.ts} | groen | ~2k |

## Session: 2026-08-21 15:01

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## 2026-08-21 — Zoekopdracht-LP geabstraheerd

| 15:00 | CSS van beide LP-designs gediffed | example-designs/{!waardebepaling,hart-en-huis-lp-zoekopdracht}.html | byte-identiek (1190 regels) — dezelfde 7 blocks, alleen andere copy | ~4k |
| 15:04 | hero-afbeelding uit base64; Dorien-foto is dezelfde als /waardebepaling | app/public/images/zoekopdracht/hero.jpg | dorien.jpg hergebruikt uit /images/contact/ | ~1k |
| 15:10 | copy + formulierdefinitie | app/src/lib/zoekopdracht-content.ts | tweestaps: plaats/budget/kamers → naam/mail/tel/termijn/akkoord | ~6k |
| 15:15 | seed afgeleid van waardebepaling.ts | app/scripts/seed/zoekopdracht.ts, seed.ts, package.json | `npm run seed:zoekopdracht` | ~2k |
| 15:20 | bug-018: `titleAfter` was een dode prop op FormHero | formHeroType.ts, PageBuilder.tsx, beide seeds | /waardebepaling verloor ' waard?' — opnieuw seeden | ~2k |
| 15:25 | typegen + tsc + check:form + build | app/src/sanity/\* | groen | ~2k |

## Session: 2026-08-21 15:13

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-21 15:19

| Time  | Action                                                                   | File(s)                                                            | Outcome                           | ~Tokens |
| ----- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ | --------------------------------- | ------- |
| 15:22 | per-form mail (ontvangers/onderwerp/bericht + bevestiging naar invuller) | formType.ts, queries.ts, submit-form/route.ts, docs/formulieren.md | typegen + check:form + lint groen | ~25k    |

## Session: 2026-08-21 15:28

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-21 15:49

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-21 15:50

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-21 19:14

| Time  | Action                                                             | File(s)                                                                                                                                                     | Outcome                                                                                                     | ~Tokens |
| ----- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------- |
| 19:30 | Added `isLandingPage` Boolean to `page` schema; minimal-nav toggle | `pageType.ts`, `queries.ts`, `SiteHeader.tsx`, new `SiteChrome.tsx`, `layout.tsx`, `page.tsx`, `[slug]/page.tsx`, `aanbod/[slug]/page.tsx`, `not-found.tsx` | typegen + tsc + eslint clean; build reaches prerender, fails only on sandboxed Sanity egress (pre-existing) | ~55k    |
| 19:52 | Renamed `SiteChrome` → `PageWrapper` (user preferred name)         | `SiteChrome.tsx` → `PageWrapper.tsx`, 4 leaf-route imports, `.wolf/cerebrum.md`, `.wolf/STATUS.md`                                                          | tsc + eslint clean                                                                                          | ~6k     |

## Session: 2026-08-21 19:31

| Time  | Action                                                                                                                                                                                                                                                                                             | File(s)                                                                                                        | Outcome                                                                                                           | ~Tokens |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------- |
| 19:45 | Added GitHub Action to build+deploy Sanity Studio on push to main (paths: studio-hart-huis/\*\*), using SANITY_AUTH_TOKEN secret                                                                                                                                                                   | .github/workflows/deploy-sanity-studio.yml                                                                     | Created, not yet tested (needs SANITY_AUTH_TOKEN secret set in repo settings)                                     | ~1500   |
| 20:30 | Diagnosed why the action never fired: `paths: studio-hart-huis/**` filter — no commit on main since the workflow landed touched that folder. Removed the filter, added `concurrency`, bumped checkout/setup-node to v5, replaced invalid `--no-bust-cache` with `--yes`                            | .github/workflows/deploy-sanity-studio.yml, .wolf/buglog.json                                                  | Fixed; bug-019 + bug-020 logged. SANITY_AUTH_TOKEN secret does exist (manual run got past auth into a flag error) | ~4000   |
| 20:45 | Re-added the `paths: studio-hart-huis/**` filter at user's request — the scoping was intentional and wanted. Added the workflow file itself to `paths` so changes to it are self-testing. Corrected bug-019: the filter was never the bug                                                          | .github/workflows/deploy-sanity-studio.yml, .wolf/buglog.json                                                  | Done. Merging this PR will NOT trigger a run (touches only .github/ + .wolf/) — use workflow_dispatch to verify   | ~2000   |
| 20:55 | Pinned the studio hostname via GitHub repository variable `vars.SANITY_STUDIO_HOSTNAME` -> `sanity deploy --url`, using `${VAR:+--url "$VAR"}` so an unset variable adds no flag. Verified the expansion for set/empty/unset                                                                       | .github/workflows/deploy-sanity-studio.yml, .wolf/cerebrum.md                                                  | Done. User must create the variable under Settings > Secrets and variables > Actions > Variables                  | ~2500   |
| 21:20 | Fixed the deployed Funda-tool showing "Nog niet ingesteld": SANITY*STUDIO*\* are inlined by Vite at build time, and the runner has no .env. Set both at job level in the workflow (URL as a repo variable, secret as a GitHub secret) + added a guard step that fails the run when either is empty | .github/workflows/deploy-sanity-studio.yml, docs/funda-review-scraper.md, .wolf/buglog.json, .wolf/cerebrum.md | Done, guard tested for both/one/none set. User must add the two values in GitHub                                  | ~5000   |

## Session: 2026-08-21 21:27

| Time  | Action                                                                                                                                                                                                                                                                                                                                                                      | File(s)                                                                                                                                                                                                                                                                                                                                                                       | Outcome                                                                                                                                                                     | ~Tokens |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 21:40 | Bezichtigingsknop op de objectpagina opent nu een `<dialog>` met een CMS-formulier. Nieuw verborgen veldtype in `formField` (waarde met `{{adres}}`-tokens), nieuw singleton `objectSettings` (knoptekst + formulierkeuze + venstertekst), WONING_QUERY haalt beide op, `toFormDefinition` verhuisd van PageBuilder naar form-fields zodat de objectpagina hem ook gebruikt | studio-hart-huis/schemaTypes/{objects/formFieldType.ts,objectSettingsType.ts,index.ts}, structure.ts, app/src/{sanity/queries.ts,lib/{form-fields.ts,object-content.ts,site.ts},components/{form/{FormRenderer,fields},object/{ObjectContactDialog,ObjectSidebar},PageBuilder}.tsx,app/aanbod/[slug]/page.tsx}, scripts/{check-form.ts,seed.ts,seed/{shared,objectpagina}.ts} | typegen + tsc + lint + check:form groen; build compileert (export faalt alleen omdat deze container niet bij api.sanity.io kan). Nog te seeden: `npm run seed:objectpagina` | ~40000  |
| 21:45 | `SITE.baseUrl` toegevoegd en hergebruikt in sitemap.ts + robots.ts — de objectpagina heeft een absolute URL nodig voor het `{{url}}`-token                                                                                                                                                                                                                                  | app/src/lib/site.ts, app/src/app/{sitemap,robots}.ts                                                                                                                                                                                                                                                                                                                          | Done, één plek voor het domein                                                                                                                                              | ~1000   |

## Session: 2026-08-24 11:22

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-24 11:25

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-24 11:28

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-24 11:52

| Time  | Action                                                                                                                                                 | File(s)                                                                                                             | Outcome                                               | ~Tokens |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------- |
| 12:40 | Realworks-mapping geschreven (feed -> `woning`), puur en getest tegen een echte feed                                                                   | app/src/lib/realworks.ts, app/scripts/check-realworks.ts, app/scripts/fixtures/realworks-objecten.json              | `npm run check:realworks` groen, 10 objecten          | ~9k     |
| 12:55 | Import-route + gedeelde auth/CORS uit de Funda-route getrokken                                                                                         | app/src/app/api/import-realworks/route.ts, app/src/lib/route-auth.ts, app/src/app/api/scrape-funda-reviews/route.ts | dryRun lokaal 200, 11 objecten uit de live feed       | ~6k     |
| 13:05 | Studioknop "Realworks-objecten" + gedeelde panelstijlen, cron 04:30, docs                                                                              | studio-hart-huis/tools/{RealworksTool.tsx,panelStyles.ts}, structure.ts, app/vercel.json, docs/realworks-import.md  | tsc + eslint schoon                                   | ~5k     |
| 13:35 | Foto's kwamen als 150x100 binnen; `width`+`height` samen in de media-URL opgelost, kader in de bestandsnaam zodat een herimport de thumbnails vervangt | app/src/lib/realworks.ts, app/scripts/check-realworks.ts, docs/realworks-import.md                                  | live geverifieerd: 2000x1333, ~820 kB                 | ~4k     |
| 13:55 | Wipe-script voor objecten + hun assets (droogloop standaard, --yes verwijdert)                                                                         | app/scripts/wipe-objecten.ts, app/package.json, docs/realworks-import.md                                            | droogloop tegen productie: 11 objecten, 489 bestanden | ~3k     |

## Session: 2026-08-25 08:05

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-25 10:54

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-26 10:40

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-26 10:42

| Time  | Action                                                               | File(s)                           | Outcome                           | ~Tokens |
| ----- | -------------------------------------------------------------------- | --------------------------------- | --------------------------------- | ------- |
| 10:48 | fix: hover-transities animeren niet (Tailwind v4 translate-property) | app/src/components/\*_/_.tsx (15) | opgelost, geverifieerd in browser | ~12k    |

## Session: 2026-08-25 04:18

| Time  | Action                                                                                   | File(s)                                                                                                                                                                 | Outcome                                                                | ~Tokens |
| ----- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------- |
| 04:21 | Realworks-import: bestaande foto's/brochure niet meer overschreven of opnieuw gedownload | app/src/app/api/import-realworks/route.ts, studio-hart-huis/tools/RealworksTool.tsx                                                                                     | tsc + lint schoon                                                      | ~25k    |
| 04:30 | planMedia: feed met meer foto's vult bestaande galerij aan                               | app/src/lib/realworks.ts, app/src/app/api/import-realworks/route.ts, app/scripts/check-realworks.ts                                                                     | asserts groen; check:realworks faalt op bestaande w2000/w1200-mismatch | ~30k    |
| 05:07 | FOTO_KADER-mismatch: docs/JSDoc/test op 1200 getrokken                                   | app/src/lib/realworks.ts, app/scripts/check-realworks.ts, docs/realworks-import.md                                                                                      | check:realworks groen (10 objecten)                                    | ~8k     |
| 05:20 | Opruimen: verouderde, niet-verkochte objecten worden gedepubliceerd                      | app/src/lib/realworks.ts, app/src/app/api/import-realworks/route.ts, app/scripts/check-realworks.ts, studio-hart-huis/tools/RealworksTool.tsx, docs/realworks-import.md | check:realworks groen (incl. groq-js-test)                             | ~40k    |

## Session: 2026-08-26 20:23

| Time  | Action                                                                            | File(s)                                                                                                                                                                                                                                                                      | Outcome                                                 | ~Tokens |
| ----- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------- |
| 21:10 | Doorsturen na formulierinzending (Sanity-schakelaar + link) en seed voor /bedankt | studio-hart-huis/schemaTypes/formType.ts, app/src/sanity/queries.ts, app/src/lib/form-fields.ts, app/src/lib/links.ts, app/src/components/form/FormRenderer.tsx, app/scripts/seed/bedankt.ts, app/src/lib/bedankt-content.ts, app/scripts/check-form.ts, docs/formulieren.md | tsc + lint + check:form groen, typegen opnieuw gedraaid | ~55k    |

## Session: 2026-08-26 20:26

| Time  | Action                                                                                                                                               | File(s)                                                                                                                                                                                                                                                    | Outcome                               | ~Tokens |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | ------- |
| 20:40 | JSON-LD uit Sanity: organisatie/site in PageWrapper, WebPage+FAQPage+kruimelpad op CMS-pagina's, RealEstateListing+Residence+Offer op objectpagina's | app/src/lib/json-ld.ts, app/src/components/JsonLd.tsx, app/src/components/layout/PageWrapper.tsx, app/src/app/page.tsx, app/src/app/[slug]/page.tsx, app/src/app/aanbod/[slug]/page.tsx, app/src/sanity/{queries,metadata}.ts, app/scripts/check-jsonld.ts | check:jsonld groen, tsc + lint schoon | ~55k    |

## Session: 2026-08-26 20:51

| Time  | Action                                                                                                                                                      | File(s)                                                                                                           | Outcome                           | ~Tokens |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------- |
| 21:20 | Makelaarskaart naar Sanity: veld `makelaar` op `woning` (naam/initialen/functie/tekst/telefoon) met de OBJECT_MAKELAAR-waarden als initialValue             | studio-hart-huis/schemaTypes/woningType.ts                                                                        | schema + typegen groen            | ~3k     |
| 21:25 | `toMakelaar()` met per-veld terugval op OBJECT_MAKELAAR; `phoneHref` afgeleid met parsePhoneNumber; ObjectSidebar krijgt de kaart als prop                  | app/src/lib/object-content.ts, components/object/ObjectSidebar.tsx, app/aanbod/[slug]/page.tsx, sanity/queries.ts | tsc + eslint schoon               | ~4k     |
| 21:32 | Import laat het veld staan (bestaand-projectie + createOrReplace), doc bijgewerkt                                                                           | app/src/app/api/import-realworks/route.ts, src/lib/realworks.ts, docs/realworks-import.md                         | check:realworks/form/jsonld groen | ~2k     |
| 22:05 | `objectSettings` kreeg groepen + `vergelijkbaar` (eyebrow/title/cta) en `ctaBand` (hergebruik van het bestaande ctaBand-objecttype)                         | studio-hart-huis/schemaTypes/objectSettingsType.ts                                                                | typegen groen                     | ~3k     |
| 22:12 | WONING_QUERY: instellingen uitgebreid + `"telefoon": *[_id=="footer"][0].contactInfo.phone`; page.tsx bouwt similarHeader()/ctaBand() met per-veld terugval | app/src/sanity/queries.ts, app/aanbod/[slug]/page.tsx, components/object/{SimilarObjects,ObjectSidebar}.tsx       | tsc + eslint schoon               | ~5k     |
| 22:20 | OBJECT_BACK_LINK verwijderd — bleek nog wél gerenderd in ObjectGallery, dus daar geïnlined i.p.v. weggegooid                                                | app/src/lib/object-content.ts, components/object/ObjectGallery.tsx                                                | link werkt onveranderd            | ~1k     |
| 22:26 | seed:objectpagina schrijft de twee nieuwe velden mee (incl. upload van spaarne.jpg)                                                                         | app/scripts/seed/objectpagina.ts                                                                                  | nog te draaien tegen de dataset   | ~1k     |

## Session: 2026-08-26 18:04

| Time  | Action                                                                                                                                                      | File(s)                                                                                                           | Outcome                           | ~Tokens |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------- |
| 21:20 | Makelaarskaart naar Sanity: veld `makelaar` op `woning` (naam/initialen/functie/tekst/telefoon) met de OBJECT_MAKELAAR-waarden als initialValue             | studio-hart-huis/schemaTypes/woningType.ts                                                                        | schema + typegen groen            | ~3k     |
| 21:25 | `toMakelaar()` met per-veld terugval op OBJECT_MAKELAAR; `phoneHref` afgeleid met parsePhoneNumber; ObjectSidebar krijgt de kaart als prop                  | app/src/lib/object-content.ts, components/object/ObjectSidebar.tsx, app/aanbod/[slug]/page.tsx, sanity/queries.ts | tsc + eslint schoon               | ~4k     |
| 21:32 | Import laat het veld staan (bestaand-projectie + createOrReplace), doc bijgewerkt                                                                           | app/src/app/api/import-realworks/route.ts, src/lib/realworks.ts, docs/realworks-import.md                         | check:realworks/form/jsonld groen | ~2k     |
| 22:05 | `objectSettings` kreeg groepen + `vergelijkbaar` (eyebrow/title/cta) en `ctaBand` (hergebruik van het bestaande ctaBand-objecttype)                         | studio-hart-huis/schemaTypes/objectSettingsType.ts                                                                | typegen groen                     | ~3k     |
| 22:12 | WONING_QUERY: instellingen uitgebreid + `"telefoon": *[_id=="footer"][0].contactInfo.phone`; page.tsx bouwt similarHeader()/ctaBand() met per-veld terugval | app/src/sanity/queries.ts, app/aanbod/[slug]/page.tsx, components/object/{SimilarObjects,ObjectSidebar}.tsx       | tsc + eslint schoon               | ~5k     |
| 22:20 | OBJECT_BACK_LINK verwijderd — bleek nog wél gerenderd in ObjectGallery, dus daar geïnlined i.p.v. weggegooid                                                | app/src/lib/object-content.ts, components/object/ObjectGallery.tsx                                                | link werkt onveranderd            | ~1k     |
| 22:26 | seed:objectpagina schrijft de twee nieuwe velden mee (incl. upload van spaarne.jpg)                                                                         | app/scripts/seed/objectpagina.ts                                                                                  | nog te draaien tegen de dataset   | ~1k     |

## Session: 2026-08-27 07:00

| Time  | Action                                                                                                                                                                              | File(s)                                             | Outcome                                                      | ~Tokens |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------ | ------- |
| 07:10 | Fix 'Review heeft meerdere samengestelde beoordelingen': één pad naar de knoop met de aggregateRating (about weg van WebPage, seller weg van Offer, objectpagina's about -> woning) | app/src/lib/json-ld.ts, app/scripts/check-jsonld.ts | check:jsonld groen incl. nieuwe invariant; tsc + lint schoon | ~35k    |
| 07:15 | buglog.json gerepareerd (ongeldig JSON, twee entries aan elkaar geplakt, dubbel bug-022) + bug-025 gelogd                                                                           | .wolf/buglog.json                                   | parset weer; 25 entries, geen dubbele ids                    | ~5k     |

| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-26 18:06

| Time | Action | File(s) | Outcome | ~Tokens |
| ---- | ------ | ------- | ------- | ------- |

## Session: 2026-08-27 10:22

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-08-27 10:25

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 10:29 | formuliermail opgemaakt + logo/kleuren in Form settings | studio-hart-huis/schemaTypes/formGeneralSettingsType.ts, app/src/lib/form-mail.ts, app/src/app/api/submit-form/route.ts, app/src/sanity/queries.ts, app/scripts/check-form.ts, docs/formulieren.md | typegen + tsc + check:form groen | ~35k |
| 10:36 | plaintext-deel (TextPart) toegevoegd aan de formuliermail | app/src/lib/form-mail.ts, app/src/app/api/submit-form/route.ts, app/scripts/check-form.ts, docs/formulieren.md | check:form + tsc groen | ~12k |

## Session: 2026-08-27 11:25

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-08-27 11:26

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 11:30 | multistep-form tooltip bij stap 2 opgelost (preventDefault in goNext) | FormRenderer.tsx | fixed, browser-geverifieerd | ~12k |

## Session: 2026-08-27 09:58

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 10:02 | deploy-workflow gefixt: stale studio-lockfile (npm ci) + `= ` typo in SANITY_STUDIO_REALWORKS_URL | .github/workflows/deploy-sanity-studio.yml, studio-hart-huis/package-lock.json | opgelost, bug-028 + bug-029 gelogd | ~25k |

## Session: 2026-08-29 09:52

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 10:05 | Blokken doorgenomen voor een privacyverklaring (lange lopende tekst) | studio-hart-huis/schemaTypes/blocks/*, pageBuilderType.ts, faqType.ts | Advies: geen bestaand blok past (alle prose is `text`/array van `text`, mediaText+intro eisen een foto); nieuw `richText`-blok (Portable Text) + bestaande pageOpener en ctaBand. `faqs` afgeraden: json-ld maakt er een FAQPage van. Nog niets geïmplementeerd. | ~25k |
| 10:40 | `richText`-blok gebouwd (Portable Text) + /privacyverklaring | studio-hart-huis/schemaTypes/blocks/richTextType.ts, index.ts, pageBuilderType.ts, app/src/components/blocks/RichText.tsx, PageBuilder.tsx, src/sanity/queries.ts, src/lib/{rich-text,privacy-content}.ts, scripts/seed/privacy.ts, scripts/check-rich-text.ts | tsc + eslint schoon, `npm run check:richtext` groen, typegen gedraaid | ~120k |
| 10:45 | Footer: `legalLinks` naast de copyrightregel (was platte tekst "Algemene voorwaarden · Privacy") | footerType.ts, FOOTER_QUERY, SiteFooter.tsx, PageWrapper.tsx, scripts/seed/navigation.ts | Privacylink is nu een echte link; seed:nav schrijft hem | ~15k |
| 10:50 | Gecontroleerd: `check:jsonld` en `check:tekst` waren op HEAD al rood | scripts/check-jsonld.ts, scripts/check-aanbiedingstekst.ts | Niet door deze wijziging veroorzaakt — staat als open punt in STATUS.md | ~5k |

## Session: 2026-08-29 11:25

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 11:32 | Mediabeheer-paneel in de studio gebouwd (overzicht, zoeken, detail, uploaden, verwijderen) | studio-hart-huis/tools/{MediaTool.tsx,mediaData.ts,mediaStyles.ts}, structure.ts, docs/mediabeheer.md, README.md | tsc + eslint + prettier schoon, `sanity build` groen, beide GROQ-queries met groq-js tegen een testdataset gedraaid | ~60k |
| 11:52 | Mediabeheer: laden in twee trappen (lijst eerst, gebruikstelling erna) + raster van 60 per keer | studio-hart-huis/tools/{MediaTool.tsx,mediaData.ts}, docs/mediabeheer.md | `count(*[references(^._id)]) > 0` per bestand vervangen door één USAGE_QUERY met `defined(…[0])` die alleen ids teruggeeft; tsc/eslint/prettier schoon, `sanity build` groen, USAGE_QUERY met groq-js geverifieerd | ~35k |

## Session: 2026-08-31 15:57

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-08-31 15:58

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 16:40 | Tabelblok toegevoegd aan richText (schema + toPortableText + renderer) | studio-hart-huis/schemaTypes/blocks/richTextType.ts, app/src/lib/rich-text.ts, app/src/components/blocks/RichText.tsx | typegen + tsc + lint schoon | ~35k |
| 16:45 | PRIVACY_BODY vervangen door de NVM-modelprivacyverklaring (16 secties, 22 tabellen) | app/src/lib/privacy-content.ts | check:richtext groen; nog niet geseed | ~25k |

## Session: 2026-09-07 14:00

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-07 14:02

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-07 15:37

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-07 15:38

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-07 21:17

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 21:40 | Bestaande crons nagelopen: routes + vercel.json + studioknoppen bestonden al | app/vercel.json, api/* | geen werk nodig aan de crons zelf | ~12k |
| 21:55 | Sanity Scheduled Functions uitgezocht op verzoek gebruiker (npm tarball, geen docs-toegang) | — | alpha, "not available publicly yet", org-blueprint nodig → afgevallen | ~9k |
| 22:10 | `cron.mjs` geschreven: planner-aanroeper zonder curl (node fetch), 6 gevallen tegen stubserver getest | app/cron.mjs, app/Dockerfile | alle 6 goed, ook HTTP 200 + ok:false → exit 1 | ~7k |
| 22:20 | Logboek per run + Logs-paneel in de studio | src/lib/cron-log.ts, cronLogType.ts, tools/Logs* , structure.ts | GROQ-queries met groq-js geverifieerd (200 bewaard, 50 opgeruimd) | ~8k |
| 22:30 | Documentatie + OpenWolf-bijwerking | docs/geplande-taken.md, README, STATUS, cerebrum | tsc + eslint + 5 check-scripts groen; check:tekst/jsonld al rood op HEAD | ~5k |

## Session: 2026-09-07 22:07

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 23:05 | Laadindicator in de foto-lightbox op de objectpagina: spinner met vertraagde fade, neighbours vooraf geladen | app/src/components/object/ObjectGallery.tsx, app/tailwind.config.ts | tsc + eslint groen; `animate-fade-in-delayed` gegenereerd (tailwind cli) | ~12k |

## Session: 2026-09-09 13:58

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-09 13:59

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-09 14:26

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-09 14:38

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-09 14:39

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-09 14:39

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 14:44 | Sentry uit hart-huis naar nextjs-sanity-template gekopieerd, volledig env-gestuurd (NEXT_PUBLIC_SENTRY_DSN als aan/uit-schakelaar) | ../nextjs-sanity-template/{app/sentry.*,app/src/instrumentation*,app/src/app/global-error.tsx,app/next.config.ts,app/Dockerfile,app/.env.example,README.md,.github/workflows/build-app-image.yml} | build groen met en zonder DSN, tsc + eslint schoon | ~35k |

## Session: 2026-09-10 10:32

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 15:19 | /haarlem stadspagina: design naar example-designs/!stad-haarlem.html, content + seed:haarlem, pageHero/factBar/iconCards/regionBlock/mediaText optioneel uitgebreid, typegen | app/src/lib/haarlem-content.ts, app/scripts/seed/haarlem.ts, blocks + schemaTypes | tsc app+studio, eslint groen; nog niet geseed | ~70k |

## Session: 2026-09-30 21:58

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 22:08 | Realworks-import: concepten >6 mnd offline definitief verwijderen + weesassets opruimen; concept-terugkeer fix | app/src/lib/realworks.ts, app/src/app/api/import-realworks/route.ts, app/scripts/check-realworks.ts, docs/realworks-import.md | tsc/eslint/check:realworks groen | ~9000 |

## Session: 2026-10-05 17:55

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 17:58 | Onderzoek pixelige Sanity-beelden: vaste breedtes te klein voor sizes op retina, dubbele compressie (Sanity q75 + next/image q75), FOTO_KADER=1200 | app/src/sanity/image.ts, app/src/components/PageBuilder.tsx, app/src/lib/realworks.ts | advies gegeven, niets gewijzigd | ~6000 |
| 18:40 | Sanity-loader voor next/image (CmsImage-wrapper, 21 imports), FOTO_KADER 2000 + zonderKader in planMedia, bulk-verwijderen ongebruikte afbeeldingen in MediaTool | app/src/sanity/image-loader.ts, app/src/components/ui/Image.tsx, app/src/lib/realworks.ts, studio-hart-huis/tools/MediaTool.tsx | tsc/eslint/check:realworks/sanity build groen; srcset via renderToString gecontroleerd | ~40000 |

## Session: 2026-10-05 18:51

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 20:30 | Build-fix: beeld met alleen alt (geen asset) liet prerender van / crashen; hasImage-guard in urlFor/imageSrc | app/src/sanity/image.ts | gecommit, tsc nog niet gedraaid (npm ci onderbroken) | ~3000 |
| 20:45 | assetRequired() toegevoegd aan alle 27 beeldvelden in de studio-schema's | studio-hart-huis/schemaTypes/** | gecommit; studio niet gebouwd (geen node_modules) — studio opnieuw deployen | ~6000 |

## Session: 2026-09-15 14:20

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 15:20 | Restored planter from autosave; clay bump (rings+plaster grain) + glaze kicker; saved MCPTry.blend | blender scene | recovered + textured pot | ~4k |

## Session: 2026-09-16 07:30

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-16 08:19

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-16 08:27

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 08:35 | Diagnosed Blender MCP stall: Cursor `user-blender` times out; addon socket 127.0.0.1:9876 answers get_scene_info in 20ms (LowPolyFox scene) | ~/.cursor/mcp.json, blender-mcp | skip wrapper, talk TCP directly | ~8k |

## Session: 2026-09-16 08:37

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-09-16 09:17

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 10:43 | Rigged existing Fox with 4-bone armature Root (no deform), Spine, Head, Tail; region weights; rest pose cleared | Blender Fox_Armature | RIG_OK Head=76 Spine=102 Tail=54 | ~6k |

## Session: 2026-10-16 22:14

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-11-19 11:42

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 2026-11-19 | Reviews-carousel: 3 kaarten passen (basis calc), Benefits-foto rekt mee met tekst, uitgelichte review ingekort + ReviewReadMore-dialog (uit ReviewCard gehaald), nieuw blok `team` op over-ons (Dorien, Tina, Wijnand) — niet geseed | Reviews.tsx, Benefits.tsx, UitgelichteReview.tsx, Team.tsx, teamType.ts, PageBuilder.tsx, over-ons-content.ts, seed/over-ons.ts | tsc+eslint schoon, browser gecheckt (behalve team) | ~40k |
| 2026-11-19 | team-blok via eenmalige patch.insert in over-ons (production) gezet, Dorien hergebruikt duo-portret; gecheckt op localhost | Sanity | ok | ~8k |

## Session: 2026-11-19 12:54

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 2026-11-19 | Nieuw documenttype werkgebied (page builder) op /werkgebied/[slug], PAGE_QUERY-body naar fragment pageFields gedeeld met WERKGEBIED_QUERY, sitemap, seed:werkgebied (Haarlem + Spaarndam, Spaarndam zonder factBar/quote) — niet geseed | werkgebiedType.ts, structure.ts, queries.ts, werkgebied/[slug]/page.tsx, werkgebied-content.ts, seed/werkgebied.ts, shared.ts | tsc/eslint/typegen schoon | ~35k |
| 2026-11-19 | seed:werkgebied gedraaid (production): /werkgebied/haarlem + /spaarndam renderen | Sanity | ok | ~5k |
| 2026-11-19 | Interne link-reference accepteert werkgebied; linkExpansion geeft 'werkgebied/<slug>' terug zodat resolveHref ongewijzigd blijft | linkFields.ts, queries.ts | tsc+check:form ok, GROQ gecheckt | ~6k |
| 2026-11-19 | Klantverhaal: documenttype + /klantverhaal/[slug] (design klantverhaal.html), story-blok → slider over klantverhalen (1 of 2 foto's), anchorId op elk page-builder-blok (withAnchorId + wrapper in PageBuilder), seed:klantverhalen (+ los seed:klantverhalen-home) — seeden geweigerd door auto-mode, wacht op gebruiker | klantverhaalType.ts, storyType.ts, anchorId.ts, Stories.tsx, klantverhaal/*, queries.ts, seed/klantverhalen.ts, seed/home.ts | tsc/eslint schoon | ~90k |
| 2026-11-19 | seed:klantverhalen gedraaid (production); /klantverhaal/* + homeslider gecheckt desktop+mobiel | Sanity | ok | ~15k |
| 2026-11-19 | Rebase-conflicten opgelost (main op origin/main #26/#27): .wolf-bestanden samengevoegd, buglog bug-031→032, next/image → ui/Image in nieuwe componenten, assetRequired op team/klantverhaal-beelden | .wolf/*, Stories.tsx, UitgelichteReview.tsx, Team.tsx, klantverhaal/*, teamType.ts, klantverhaalType.ts | rebase klaar, tsc/lint ok | ~25k |
| 2026-11-19 | Klantverhaal Sanne & Joost (voorbeeld) vervangen door echte tekst Sanne & Mick (Santpoort), zelfde document, slug sanne-en-mick-santpoort; seed unset nu lege optionele velden | seed/klantverhalen.ts | geseed + gecheckt | ~10k |

## Session: 2026-11-19 13:04

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-11-19 13:16

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 13:20 | 502 op Coolify: Next bond aan container-hostname; ENV HOSTNAME=0.0.0.0 toegevoegd | app/Dockerfile | niet gepusht/geverifieerd | ~3k |
| 2026-11-19 | Expat-pagina toegevoegd en geseed (/expat), pageHero.note, globe-icoon, numberedSteps 4-koloms, menulinks nowrap | app/scripts/seed/expat.ts, PageHero.tsx, NumberedSteps.tsx, BlockIcon.tsx, SiteHeader.tsx, studio pageHeroType/benefitsType | seeded production, tsc/eslint groen, nagelopen in browser | ~60k |
| 13:40 | 502 echte oorzaak: Traefik kwijt Docker-socket; proxy herstart, site 200 | Coolify | opgelost | ~5k |

## Session: 2026-11-20 11:01

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-11-25 14:57

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 15:01 | partners block: schema, component, PageBuilder, seed:partners-home (seeded prod) | partnersType.ts, Partners.tsx, PageBuilder.tsx, seed/home.ts, shared.ts | ok, verified in browser | ~40k |
| 15:09 | NVM strip badgeImage (dark svg logo), seed:nvm-badge-home (seeded prod) | servicesType.ts, Strip.tsx, Services.tsx, PageBuilder.tsx, seed/home.ts | ok, verified in browser | ~20k |
| 15:40 | Docker-herstart = proxy dode socket (live-restore); systemd drop-in geplaatst en getest | server | opgelost | ~15k |

## Session: 2026-12-03 11:13

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 2026-12-03 | SMTP (nodemailer) naast Mailjet in submit-form: SMTP_HOST gezet = SMTP, anders Mailjet; env-only | app/src/app/api/submit-form/route.ts, app/.env.example, docs/formulieren.md | tsc+eslint groen, nodemailer getest tegen lokale SMTP-sink | ~4k |
| 2026-12-03 | SMTP-velden als Studio-terugval (formGeneralSettings smtpHost/Port/User/Password), query + typegen + route | studio-hart-huis/schemaTypes/formGeneralSettingsType.ts, app/src/sanity/queries.ts, sanity.types.ts, route.ts, docs/formulieren.md | tsc app+studio, eslint groen | ~3k |
| 2026-12-03 | Testmail: lib/send-mail.ts (gedeelde provider-keuze), /api/test-mail met cronLog 'test-mail', studio Tools → Testmail | app/src/lib/send-mail.ts, app/src/app/api/test-mail/route.ts, studio-hart-huis/tools/TestMailTool.tsx, structure.ts, logsData.ts, LogsTool.tsx, cronLogType.ts | route getest tegen SMTP-sink (200 + ECONNREFUSED→502) | ~8k |
| 21:34 | klantverhaal: optioneel veld makelaarFoto (naast makelaarQuote); MakelaarQuote valt terug op vast portret uit KLANTVERHAAL_MAKELAAR | studio-hart-huis/schemaTypes/klantverhaalType.ts, app/src/sanity/queries.ts, app/src/app/klantverhaal/[slug]/page.tsx, app/src/components/klantverhaal/KlantverhaalSections.tsx | typegen+tsc+eslint ok, fallback gecontroleerd in browser | ~6k |
| 21:37 | klantverhaal: optioneel veld makelaarNaam (regel onder makelaar-quote), valt terug op KLANTVERHAAL_MAKELAAR.wie | klantverhaalType.ts, queries.ts, page.tsx, KlantverhaalSections.tsx | tsc+eslint ok, fallback gecontroleerd | ~3k |
||||||| ddddbfb
| 2026-12-03 | SMTP connection/greeting timeout 2 min -> 15 s (TransIP 465 timeout op server; advies poort 587) | app/src/lib/send-mail.ts | getest: onbereikbare host faalt na 15s | ~2k |

## Session: 2026-12-03 13:01

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 14:45 | cron.mjs: default naar PORT i.p.v. 3000, toon fetch-cause | app/cron.mjs, docs/geplande-taken.md | fixed, stub-getest | ~2k |

## Session: 2026-12-04 10:54

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 10:56 | reCAPTCHA doorgegeven aan formHero (multi-step) form | queries.ts, PageBuilder.tsx, FormHero.tsx, sanity.types.ts | fixed, tsc+lint ok | ~6k |

## Session: 2026-12-07 09:03

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 09:07 | Dubbele Funda-reviews: oorzaak (Funda hernoemde anonieme reviewer → nieuw hash-id), natural-key-fallback in upsert, 31 kopieën verwijderd, import geverifieerd (0 nieuw) | app/src/app/api/scrape-funda-reviews/route.ts | fixed, niet gecommit | ~40k |

## Session: 2026-12-09 14:29

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 14:31 | optional url on partner logos, rendered as link | partnersType.ts, Partners.tsx, PageBuilder.tsx, sanity.types.ts | tsc+lint ok | ~3k |

## Session: 2026-12-22 08:56

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|

## Session: 2026-12-22 08:59

| Time | Action | File(s) | Outcome | ~Tokens |
|------|--------|---------|---------|--------|
| 22:00 | SEO/GEO punt 1-4: redirect-type + proxy, non-www, Person/structuredData, reviews 24-mnd + tokens | proxy.ts, redirects.ts, json-ld.ts, queries.ts, reviews.ts, seed-seo.ts, studio types | checks groen (behalve check:tekst, pre-existing), build ok; seed redirects+structuredData in prod | ~ |
| 09:56 | Rich Results 'multiple aggregate ratings' gediagnosticeerd (Google rendert JSON-LD dubbel) + rating @id | json-ld.ts, check-jsonld.ts | branch fix/review-rating-id, checks groen, niet gecommit | ~ |
