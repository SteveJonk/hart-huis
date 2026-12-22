import {aanbodHeaderType} from './blocks/aanbodHeaderType'
import {assurancesType} from './blocks/assurancesType'
import {benefitsType} from './blocks/benefitsType'
import {compareCardsType} from './blocks/compareCardsType'
import {contactFormSectionType} from './blocks/contactFormSectionType'
import {contactWaysType} from './blocks/contactWaysType'
import {crossLinksType} from './blocks/crossLinksType'
import {ctaBandType} from './blocks/ctaBandType'
import {duoPhotosType} from './blocks/duoPhotosType'
import {partnersType} from './blocks/partnersType'
import {factBarType} from './blocks/factBarType'
import {faqsType} from './blocks/faqsType'
import {heroType} from './blocks/heroType'
import {highlightStripType} from './blocks/highlightStripType'
import {introType} from './blocks/introType'
import {listingsType} from './blocks/listingsType'
import {mediaTextType} from './blocks/mediaTextType'
import {beoordelingenHeroType} from './blocks/beoordelingenHeroType'
import {objectGridType} from './blocks/objectGridType'
import {reviewGridType} from './blocks/reviewGridType'
import {uitgelichteReviewType} from './blocks/uitgelichteReviewType'
import {centeredCtaType} from './blocks/centeredCtaType'
import {formHeroType} from './blocks/formHeroType'
import {iconCardsType} from './blocks/iconCardsType'
import {numberedStepsType} from './blocks/numberedStepsType'
import {personQuoteType} from './blocks/personQuoteType'
import {quoteStripType} from './blocks/quoteStripType'
import {werkwijzeType} from './blocks/werkwijzeType'
import {pageHeroType} from './blocks/pageHeroType'
import {pageOpenerType} from './blocks/pageOpenerType'
import {personType} from './blocks/personType'
import {quoteBandType} from './blocks/quoteBandType'
import {regionBlockType} from './blocks/regionBlockType'
import {routeBlockType} from './blocks/routeBlockType'
import {reviewsType} from './blocks/reviewsType'
import {richTextType} from './blocks/richTextType'
import {servicesType} from './blocks/servicesType'
import {splitHeroType} from './blocks/splitHeroType'
import {stepsType} from './blocks/stepsType'
import {storyType} from './blocks/storyType'
import {timelineType} from './blocks/timelineType'
import {valueCardsType} from './blocks/valueCardsType'
import {teamType} from './blocks/teamType'
import {cronLogType} from './cronLogType'
import {faqType} from './faqType'
import {footerType} from './footerType'
import {formGeneralSettingsType} from './formGeneralSettingsType'
import {formType} from './formType'
import {navigationType} from './navigationType'
import {objectSettingsType} from './objectSettingsType'
import {ctaType} from './objects/ctaType'
import {formFieldType} from './objects/formFieldType'
import {linkType} from './objects/linkType'
import {seoType} from './objects/seoType'
import {withAnchorId} from './objects/anchorId'
import {pageBuilderType} from './pageBuilderType'
import {pageType} from './pageType'
import {werkgebiedType} from './werkgebiedType'
import {klantverhaalType} from './klantverhaalType'
import {redirectType} from './redirectType'
import {structuredDataType} from './structuredDataType'
import {reviewType} from './reviewType'
import {woningType} from './woningType'

export const schemaTypes = [
  // Documents
  pageType,
  werkgebiedType,
  klantverhaalType,
  faqType,
  reviewType,
  woningType,
  navigationType,
  footerType,
  formGeneralSettingsType,
  formType,
  objectSettingsType,
  cronLogType,
  redirectType,
  structuredDataType,
  // Shared objects
  seoType,
  linkType,
  ctaType,
  formFieldType,
  pageBuilderType,
  // Blocks — elk met een optioneel anker-ID (zie objects/anchorId.ts)
  ...[
    heroType,
    introType,
    servicesType,
    storyType,
    reviewsType,
    listingsType,
    ctaBandType,
    pageHeroType,
    factBarType,
    benefitsType,
    stepsType,
    quoteBandType,
    faqsType,
    regionBlockType,
    crossLinksType,
    pageOpenerType,
    duoPhotosType,
    timelineType,
    valueCardsType,
    teamType,
    mediaTextType,
    assurancesType,
    compareCardsType,
    splitHeroType,
    contactWaysType,
    personType,
    contactFormSectionType,
    routeBlockType,
    aanbodHeaderType,
    objectGridType,
    beoordelingenHeroType,
    uitgelichteReviewType,
    reviewGridType,
    werkwijzeType,
    highlightStripType,
    formHeroType,
    iconCardsType,
    numberedStepsType,
    personQuoteType,
    quoteStripType,
    centeredCtaType,
    richTextType,
    partnersType,
  ].map(withAnchorId),
]
