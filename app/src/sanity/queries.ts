import { defineQuery } from 'next-sanity';

/** Resolve internal page references on link/cta objects. */
const linkExpansion = /* groq */ `{
  ...,
  internalLink->{
    // Een werkgebied staat onder /werkgebied/, dus het pad-voorvoegsel zit al
    // in de slug; resolveHref() plakt er alleen nog een "/" voor.
    "slug": select(
      _type == "werkgebied" => "werkgebied/" + slug.current,
      _type == "klantverhaal" => "klantverhaal/" + slug.current,
      slug.current
    )
  }
}`;

/** Kaart-/slidevelden van een `klantverhaal`: homepage-slider en "Nog meer verhalen". */
const klantverhaalCard = /* groq */ `{
  _id,
  title,
  shortTitle,
  "slug": slug.current,
  intro,
  quote,
  wie,
  plaats,
  buurt,
  dienst,
  mainImage,
  secondaryImage
}`;

/** Card fields for a `woning`, shared by the aanbod grid and "vergelijkbare woningen". */
const woningCard = /* groq */ `{
  adres,
  "slug": slug.current,
  plaats,
  status,
  prijs,
  woonoppervlak,
  kamers,
  aangebodenSinds,
  "foto": fotos[0]
}`;

/**
 * Everything the FormRenderer needs from a `form` document. A simple form keeps
 * its fields at the root and a multi-step one spreads them over steps; the
 * container the mode does not use comes back null.
 */
const formProjection = /* groq */ `{
  _id,
  title,
  showTitle,
  mode,
  fields[],
  steps[]{
    title,
    fields[]
  },
  submitButtonText,
  nextButtonText,
  backButtonText,
  successTitle,
  successBody,
  redirectAfterSubmit,
  redirectLink${linkExpansion}
}`;

/**
 * Aggregates over alle reviews, afgeleid bij het uitvoeren van de query.
 * Bewust niet opgeslagen: een afgeleide waarde kan niet verouderen.
 * `math::avg` geeft null zolang geen enkele review een cijfer heeft.
 */
/**
 * Funda rekent cijfer en aantal over de laatste 24 maanden ("gebaseerd op 51
 * beoordelingen in de laatste 24 maanden"); de import houdt oudere reviews
 * gewoon bij. Zonder dit venster liep ons aantal steeds verder voor op Funda.
 */
const recentReview = /* groq */ `_type == "review" && dateTime(date + "T00:00:00Z") > dateTime(now()) - 60*60*24*730`;

const reviewStats = /* groq */ `{
  "totaalReviews": count(*[${recentReview}]),
  "totaalAankoop": count(*[${recentReview} && type == "Aankoop"]),
  "totaalVerkoop": count(*[${recentReview} && type == "Verkoop"]),
  "gemiddeldCijfer": math::avg(*[${recentReview} && defined(grade)].grade)
}`;

/**
 * Staafjes van de cijferverdeling: het cijfer wordt op een heel getal afgerond
 * (9,5 telt als een 10), alles onder de 6,5 valt in de restbak.
 */
const reviewDistribution = /* groq */ `{
  "cijfer10": count(*[${recentReview} && grade >= 9.5]),
  "cijfer9": count(*[${recentReview} && grade >= 8.5 && grade < 9.5]),
  "cijfer8": count(*[${recentReview} && grade >= 7.5 && grade < 8.5]),
  "cijfer7": count(*[${recentReview} && grade >= 6.5 && grade < 7.5]),
  "cijfer6": count(*[${recentReview} && defined(grade) && grade < 6.5])
}`;

/** Velden die een reviewkaart nodig heeft, inclusief de deelcijfers. */
const reviewCard = /* groq */ `{
  quote,
  name,
  type,
  date,
  grade,
  accessibilityAndCommunication,
  expertise,
  localMarketKnowledge,
  negotiationAndResult,
  priceQuality,
  serviceAndGuidance
}`;

/** Alles wat een page-builder-document rendert; gedeeld door `page` en `werkgebied`. */
const pageFields = /* groq */ `{
    _id,
    title,
    slug,
    seo,
    isLandingPage,
    content[]{
      ...,
      primaryCta${linkExpansion},
      secondaryCta${linkExpansion},
      link${linkExpansion},
      cta${linkExpansion},
      nvm{
        ...,
        cta${linkExpansion}
      },
      items[]{
        ...,
        link${linkExpansion},
        cta${linkExpansion}
      },
      cards[]{
        ...,
        cta${linkExpansion}
      },
      person{
        ...,
        links[]${linkExpansion}
      },
      aside{
        ...,
        cta${linkExpansion}
      },
      // A simple form keeps its fields at the root, a multi-step one spreads
      // them over steps; the container the mode does not use comes back null.
      form->${formProjection},
      regions[]{
        ...,
        link${linkExpansion}
      },
      places[]{
        ...,
        link${linkExpansion}
      },
      // Geen "..." in de takken hieronder: die spreidt het ruwe document
      // opnieuw uit en overschrijft alles wat hierboven geprojecteerd is (de
      // laatste sleutel wint). De "..." bovenaan levert de gewone velden al.
      _type == "hero" => {
        ...${reviewStats}
      },
      // Gekozen klantverhalen, of anders allemaal (nieuwste eerst).
      _type == "story" => {
        "klantverhalen": select(
          count(klantverhalen) > 0 => klantverhalen[]->${klantverhaalCard},
          *[_type == "klantverhaal"] | order(date desc, _createdAt desc)${klantverhaalCard}
        )
      },
      _type == "reviews" => {
        "reviews": *[_type == "review"] | order(date desc)[0...8]${reviewCard},
        ...${reviewStats}
      },
      _type == "beoordelingenHero" => {
        ...${reviewStats},
        ...${reviewDistribution}
      },
      _type == "uitgelichteReview" => {
        review->${reviewCard}
      },
      _type == "reviewGrid" => {
        "items": *[_type == "review"] | order(date desc)${reviewCard}
      },
      _type == "objectGrid" => {
        ctaCard{..., cta${linkExpansion}},
        "objecten": *[_type == "woning"] | order(aangebodenSinds desc)${woningCard}
      },
      _type == "listings" => {
        "objecten": *[_type == "woning"] | order(aangebodenSinds desc)[0...3]${woningCard}
      },
      _type == "contactFormSection" => {
        "recaptcha": *[_type == "formGeneralSettings"][0]{
          recaptchaEnabled,
          recaptchaSiteKey
        }
      },
      _type == "formHero" => {
        "recaptcha": *[_type == "formGeneralSettings"][0]{
          recaptchaEnabled,
          recaptchaSiteKey
        }
      },
      _type == "faqs" => {
        faqs[]->{
          ...,
          link${linkExpansion}
        }
      },
      // Portable Text: de links van een tekst staan als annotatie in markDefs,
      // dus die moeten dezelfde intern/extern-behandeling krijgen als een cta.
      _type == "richText" => {
        body[]{
          ...,
          markDefs[]${linkExpansion}
        }
      }
    }
  }`;

export const PAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]${pageFields}
`);

/** Eén klantverhaal plus maximaal drie andere voor "Nog meer verhalen". */
export const KLANTVERHAAL_QUERY = defineQuery(`
  *[_type == "klantverhaal" && slug.current == $slug][0]{
    _id,
    title,
    titleHighlight,
    "slug": slug.current,
    intro,
    mainImage,
    body[]{
      ...,
      markDefs[]${linkExpansion}
    },
    dienst,
    wie,
    plaats,
    buurt,
    feiten,
    grade,
    makelaarQuote,
    makelaarFoto,
    makelaarNaam,
    seo,
    "meer": *[_type == "klantverhaal" && _id != ^._id] | order(date desc, _createdAt desc)[0...3]${klantverhaalCard}
  }
`);

/** Landingspagina per plaats, op /werkgebied/<slug>. */
export const WERKGEBIED_QUERY = defineQuery(`
  *[_type == "werkgebied" && slug.current == $slug][0]${pageFields}
`);

/**
 * One object (house for sale) plus three others to show underneath — same
 * plaats first, then the most recently offered.
 */
export const WONING_QUERY = defineQuery(`
  *[_type == "woning" && slug.current == $slug][0]{
    _id,
    adres,
    "slug": slug.current,
    postcode,
    plaats,
    status,
    prijs,
    prijsConditie,
    aangebodenSinds,
    aanvaarding,
    soortWoning,
    bouwjaar,
    woonoppervlak,
    perceel,
    inhoud,
    kamers,
    slaapkamers,
    energielabel,
    kenmerkGroepen[]{
      titel,
      rijen[]{label, waarde}
    },
    aanbiedingsTekst,
    aanbiedingsTekstEngels,
    fotos,
    "brochureUrl": brochure.asset->url,
    makelaar,
    seo,
    "vergelijkbaar": *[_type == "woning" && _id != ^._id]
      | order(select(plaats == ^.plaats => 0, 1) asc, aangebodenSinds desc)[0...3]${woningCard},
    // Het kantoornummer op de prijskaart staat in het footerdocument; site.ts
    // is daar alleen nog terugval voor.
    "telefoon": *[_id == "footer"][0].contactInfo.phone,
    // Alles wat op elke objectpagina hetzelfde is: de knop op de prijskaart
    // (label, venstertekst, formulier) en de twee secties eronder. Eén
    // singleton voor alle objecten — de import schrijft de woningen zelf.
    "instellingen": *[_id == "objectSettings"][0]{
      ctaLabel,
      dialogTitle,
      dialogLead,
      fallbackHref,
      form->${formProjection},
      vergelijkbaar{
        eyebrow,
        title,
        cta${linkExpansion}
      },
      ctaBand{
        image,
        eyebrow,
        title,
        body,
        primaryCta${linkExpansion},
        secondaryCta${linkExpansion}
      }
    },
    "recaptcha": *[_type == "formGeneralSettings"][0]{
      recaptchaEnabled,
      recaptchaSiteKey
    }
  }
`);

/**
 * Fields of one form, by document id — the allow-list for a submission.
 *
 * A simple form keeps its fields at the root and a multi-step one spreads them
 * over steps, so this flattens whichever the mode says. It must branch on
 * `mode` and not just take the first non-null: switching a form's mode leaves
 * the other container behind, and an allow-list built from the container the
 * visitor did not fill in would reject every submission. `check:form` asserts
 * this stays in step with the renderer.
 */
export const FORM_QUERY = defineQuery(`
  *[_id == $formId && _type == "form"][0]{
    _id,
    title,
    mailRecipients,
    mailSubject,
    mailMessage,
    sendCopyToSubmitter,
    copySubject,
    copyMessage,
    "fields": select(
      mode == "steps" => steps[].fields[]{label, name, type, isRequired},
      fields[]{label, name, type, isRequired}
    )
  }
`);

/**
 * Mail and spam settings shared by every form. Server-side only — it holds
 * credentials, so never fetch this from a client component.
 */
export const FORM_SETTINGS_QUERY = defineQuery(`
  *[_type == "formGeneralSettings"][0]{
    adminEmail,
    fromEmail,
    fromName,
    mailLogo,
    primaryColor,
    textColor,
    mailjetApiKey,
    mailjetApiSecret,
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPassword,
    confirmationSubject,
    confirmationMessage,
    recaptchaEnabled,
    recaptchaSecretKey
  }
`);

/**
 * De cijfers die de organisatie-knoop in de JSON-LD nodig heeft. Dezelfde
 * projectie als de reviewblokken gebruiken, zodat de `aggregateRating` niet
 * kan afwijken van wat er op /beoordelingen staat.
 */
export const REVIEW_STATS_QUERY = defineQuery(`${reviewStats}`);

/** Slugs for the sitemap: every `page` (except `home`, which is `/`) and every `woning`. */
export const SITEMAP_QUERY = defineQuery(`{
  "pages": *[_type == "page" && slug.current != "home"]{
    "slug": slug.current,
    _updatedAt
  },
  "objecten": *[_type == "woning"]{
    "slug": slug.current,
    _updatedAt
  },
  "werkgebieden": *[_type == "werkgebied"]{
    "slug": slug.current,
    _updatedAt
  },
  "klantverhalen": *[_type == "klantverhaal"]{
    "slug": slug.current,
    _updatedAt
  }
}`);

export const NAVIGATION_QUERY = defineQuery(`
  *[_id == "navigation"][0]{
    logo{ alt, "url": asset->url },
    navLeft[]${linkExpansion},
    navRight[]${linkExpansion}
  }
`);

export const FOOTER_QUERY = defineQuery(`
  *[_id == "footer"][0]{
    logo{ alt, "url": asset->url },
    paragraph,
    whatsapp,
    contactInfo{
      address,
      phone,
      email
    },
    linkGroups[]{
      title,
      links[]${linkExpansion}
    },
    socialLinks[]{ platform, url },
    certificationLogos[]{ alt, url, asset },
    copyright,
    legalLinks[]${linkExpansion}
  }
`);

/** Gelezen door `src/proxy.ts`, niet door een pagina. */
export const REDIRECTS_QUERY = defineQuery(`
  *[_type == "redirect" && defined(source)]{ source, destination, statusCode }
`);

/** Aanvullende schema.org-gegevens van kantoor en makelaar (zie json-ld.ts). */
export const STRUCTURED_DATA_QUERY = defineQuery(`
  *[_id == "structuredData"][0]{
    foundingDate,
    openingHours[]{ days, opens, closes },
    geo{ latitude, longitude },
    hasMap,
    memberOf[]{ name, url },
    knowsAbout,
    sameAs,
    makelaar{
      name, jobTitle, description, page, email, telephone, knowsAbout, sameAs,
      "image": image.asset->url,
      credentials[]{ name, identifier, issuer, issuerUrl },
      memberOf[]{ name, url }
    }
  }
`);
