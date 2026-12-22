import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {CogIcon} from '@sanity/icons/Cog'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {ClockIcon} from '@sanity/icons/Clock'
import {ImagesIcon} from '@sanity/icons/Images'
import {MenuIcon} from '@sanity/icons/Menu'
import {RefreshIcon} from '@sanity/icons/Refresh'
import {SearchIcon} from '@sanity/icons/Search'
import {WrenchIcon} from '@sanity/icons/Wrench'
import type {StructureResolver} from 'sanity/structure'
import {FundaReviews} from './tools/FundaReviewsTool'
import {Logs} from './tools/LogsTool'
import {MediaBeheer} from './tools/MediaTool'
import {RealworksObjecten} from './tools/RealworksTool'
import {TestMail} from './tools/TestMailTool'

const SINGLETONS = ['navigation', 'footer', 'formGeneralSettings', 'objectSettings', 'structuredData']
// Geen documenttype in de gewone lijst: `cronLog` wordt alleen door de routes
// zelf geschreven en heeft zijn eigen leespaneel — zie de "Logs"-ingang hieronder.
const VERBORGEN_TYPES = ['cronLog']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Navigation')
        .id('navigation')
        .icon(MenuIcon)
        .child(S.document().schemaType('navigation').documentId('navigation').title('Navigation')),
      S.listItem()
        .title('Footer')
        .id('footer')
        .icon(BlockElementIcon)
        .child(S.document().schemaType('footer').documentId('footer').title('Footer')),
      S.listItem()
        .title('Zoekmachinegegevens')
        .id('structuredData')
        .icon(SearchIcon)
        .child(
          S.document()
            .schemaType('structuredData')
            .documentId('structuredData')
            .title('Zoekmachinegegevens'),
        ),
      S.divider(),
      S.documentTypeListItem('page').title('Pages'),
      S.documentTypeListItem('werkgebied').title('Werkgebied'),
      S.documentTypeListItem('klantverhaal').title('Klantverhalen'),
      S.documentTypeListItem('woning').title('Objecten'),
      S.listItem()
        .title('Objectpagina')
        .id('objectSettings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('objectSettings')
            .documentId('objectSettings')
            .title('Objectpagina'),
        ),
      S.divider(),
      S.documentTypeListItem('faq').title('FAQs'),
      S.documentTypeListItem('review').title('Reviews'),
      S.documentTypeListItem('redirect').title('Doorverwijzingen'),
      S.divider(),
      // Geen documenttype maar een eigen paneel: Sanity's assetbrowser opent
      // alleen vanuit een veld op een document, dus zonder dit is de
      // mediabibliotheek als geheel onzichtbaar. Zie `tools/MediaTool.tsx`.
      S.listItem()
        .title('Media')
        .id('media')
        .icon(ImagesIcon)
        .child(S.component(MediaBeheer).title('Media').id('media')),
      S.divider(),
      S.documentTypeListItem('form').title('Forms').icon(EnvelopeIcon),
      S.listItem()
        .title('Form settings')
        .id('formGeneralSettings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('formGeneralSettings')
            .documentId('formGeneralSettings')
            .title('Form settings'),
        ),
      S.divider(),
      // Losse acties die geen document zijn. Groeit vanzelf als er meer bijkomt.
      S.listItem()
        .title('Tools')
        .id('tools')
        .icon(WrenchIcon)
        .child(
          S.list()
            .title('Tools')
            .items([
              S.listItem()
                .title('Funda-reviews')
                .id('funda-reviews')
                .icon(RefreshIcon)
                .child(S.component(FundaReviews).title('Funda-reviews').id('funda-reviews')),
              S.listItem()
                .title('Realworks-objecten')
                .id('realworks-objecten')
                .icon(RefreshIcon)
                .child(
                  S.component(RealworksObjecten)
                    .title('Realworks-objecten')
                    .id('realworks-objecten'),
                ),
              S.listItem()
                .title('Testmail')
                .id('test-mail')
                .icon(EnvelopeIcon)
                .child(S.component(TestMail).title('Testmail').id('test-mail')),
            ]),
        ),
      S.listItem()
        .title('Logs')
        .id('logs')
        .icon(ClockIcon)
        .child(S.component(Logs).title('Logs').id('logs')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !['page', 'werkgebied', 'klantverhaal', 'woning', 'faq', 'review', 'redirect', 'form', ...SINGLETONS, ...VERBORGEN_TYPES].includes(
            item.getId()!,
          ),
      ),
    ])
