import {SearchIcon} from '@sanity/icons/Search'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Gegevens die alleen voor Google en AI-zoekmachines bestaan (schema.org, JSON-LD),
 * niet voor de zichtbare pagina. Adres, telefoon, e-mail en socials komen uit de
 * footer; dit vult aan. Leeg laten mag overal: een leeg veld valt uit de JSON-LD.
 * Gelezen door `app/src/lib/json-ld.ts` (organizationJsonLd, personJsonLd).
 */
const DAGEN = [
  {title: 'Maandag', value: 'Monday'},
  {title: 'Dinsdag', value: 'Tuesday'},
  {title: 'Woensdag', value: 'Wednesday'},
  {title: 'Donderdag', value: 'Thursday'},
  {title: 'Vrijdag', value: 'Friday'},
  {title: 'Zaterdag', value: 'Saturday'},
  {title: 'Zondag', value: 'Sunday'},
]

const tijd = (value: unknown) =>
  value === undefined || (typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)) || 'Bijv. 09:00'

const organisaties = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'object',
        name: 'organisatie',
        fields: [
          defineField({name: 'name', title: 'Naam', type: 'string', validation: (r) => r.required()}),
          defineField({name: 'url', title: 'Website', type: 'url'}),
        ],
      }),
    ],
  })

const urls = (name: string, title: string, description: string) =>
  defineField({name, title, description, type: 'array', of: [defineArrayMember({type: 'url'})]})

const onderwerpen = (name: string, description: string) =>
  defineField({
    name,
    title: 'Expertise',
    description,
    type: 'array',
    of: [defineArrayMember({type: 'string'})],
    options: {layout: 'tags'},
  })

export const structuredDataType = defineType({
  name: 'structuredData',
  title: 'Zoekmachinegegevens',
  type: 'document',
  icon: SearchIcon,
  groups: [
    {name: 'kantoor', title: 'Kantoor', default: true},
    {name: 'makelaar', title: 'Makelaar'},
  ],
  fields: [
    // --- Kantoor (RealEstateAgent) -------------------------------------------
    defineField({
      name: 'foundingDate',
      title: 'Opgericht op',
      type: 'date',
      group: 'kantoor',
    }),
    defineField({
      name: 'openingHours',
      title: 'Openingstijden',
      description: 'Houd dit gelijk aan de contactpagina.',
      type: 'array',
      group: 'kantoor',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'openingstijd',
          fields: [
            defineField({
              name: 'days',
              title: 'Dagen',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
              options: {list: DAGEN},
              validation: (r) => r.required().min(1),
            }),
            defineField({name: 'opens', title: 'Open', type: 'string', validation: (r) => r.required().custom(tijd)}),
            defineField({name: 'closes', title: 'Dicht', type: 'string', validation: (r) => r.required().custom(tijd)}),
          ],
          preview: {
            select: {days: 'days', opens: 'opens', closes: 'closes'},
            prepare: ({days, opens, closes}) => ({
              title: (days ?? []).map((d: string) => DAGEN.find((x) => x.value === d)?.title ?? d).join(', '),
              subtitle: `${opens ?? '?'} – ${closes ?? '?'}`,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'geo',
      title: 'Locatie kantoor',
      description: 'Uit Google Maps: rechtsklik op het kantoor, klik op de coördinaten om ze te kopiëren.',
      type: 'object',
      group: 'kantoor',
      fields: [
        defineField({name: 'latitude', title: 'Breedtegraad', type: 'number', validation: (r) => r.min(-90).max(90)}),
        defineField({name: 'longitude', title: 'Lengtegraad', type: 'number', validation: (r) => r.min(-180).max(180)}),
      ],
      options: {columns: 2},
    }),
    defineField({
      name: 'hasMap',
      title: 'Google Maps-link',
      type: 'url',
      group: 'kantoor',
    }),
    organisaties('memberOf', 'Lid van', 'Bijv. NVM.'),
    onderwerpen('knowsAbout', 'Diensten van het kantoor, bijv. Woningverkoop, Taxaties.'),
    urls(
      'sameAs',
      'Profielen van het kantoor',
      'Funda, NVM, Google Bedrijfsprofiel… De socials uit de footer komen er vanzelf bij.',
    ),

    // --- Makelaar (Person) ---------------------------------------------------
    defineField({
      name: 'makelaar',
      title: 'Makelaar',
      description: 'Staat als oprichter en medewerker van het kantoor in de JSON-LD.',
      type: 'object',
      group: 'makelaar',
      fields: [
        defineField({name: 'name', title: 'Naam', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'jobTitle', title: 'Functie', type: 'string'}),
        defineField({name: 'description', title: 'Korte beschrijving', type: 'text', rows: 3}),
        defineField({
          name: 'page',
          title: 'Profielpagina',
          description: 'Pad van de pagina over deze persoon.',
          type: 'string',
          initialValue: '/over-ons',
          validation: (r) => r.required().regex(/^\/[\w/-]*$/, {name: 'pad'}),
        }),
        defineField({name: 'image', title: 'Portretfoto', type: 'image'}),
        defineField({name: 'email', title: 'E-mail', type: 'string', description: 'Leeg = die van het kantoor.'}),
        defineField({name: 'telephone', title: 'Telefoon', type: 'string', description: 'Leeg = die van het kantoor.'}),
        onderwerpen('knowsAbout', 'Bijv. Woningverkoop in Haarlem, Haarlem-Noord, Spaarndam.'),
        defineField({
          name: 'credentials',
          title: 'Diploma’s en registraties',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'kwalificatie',
              fields: [
                defineField({name: 'name', title: 'Naam', type: 'string', validation: (r) => r.required()}),
                defineField({name: 'identifier', title: 'Registratienummer', type: 'string'}),
                defineField({name: 'issuer', title: 'Uitgegeven door', type: 'string'}),
                defineField({name: 'issuerUrl', title: 'Website uitgever', type: 'url'}),
              ],
            }),
          ],
        }),
        organisaties('memberOf', 'Lid van'),
        urls('sameAs', 'Profielen', 'LinkedIn, NVM-profiel…'),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Zoekmachinegegevens'})},
})
