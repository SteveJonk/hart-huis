import {ArrowRightIcon} from '@sanity/icons/ArrowRight'
import {defineField, defineType} from 'sanity'

/**
 * Een pad dat de site doorstuurt (of als verdwenen meldt). Gelezen door
 * `app/src/proxy.ts`, dat de lijst in het geheugen houdt en hooguit eens per
 * minuut ververst — publiceren staat dus binnen een minuut live, zonder rebuild.
 */
const pad = (value: unknown) =>
  typeof value !== 'string' ||
  /^\/[\w.~%/-]*\*?$/.test(value) ||
  'Begin met een /; alleen letters, cijfers en - _ . ~ % /, eventueel met een * aan het eind. Bijv. /oude-pagina of /object/*.'

export const redirectType = defineType({
  name: 'redirect',
  title: 'Doorverwijzing',
  type: 'document',
  icon: ArrowRightIcon,
  description: 'Na publiceren staat de doorverwijzing binnen een minuut live.',
  fields: [
    defineField({
      name: 'source',
      title: 'Van (oude URL)',
      type: 'string',
      description:
        'Alleen het pad, bijv. /oude-pagina. Een / aan het eind maakt niet uit. Eindigt het op *, dan telt alles eronder mee: /object/* vangt /object/pol-40/ en elke andere oude woning.',
      validation: (r) => r.required().custom(pad),
    }),
    defineField({
      name: 'statusCode',
      title: 'Soort',
      type: 'string',
      initialValue: '301',
      options: {
        list: [
          {title: '301 — permanent verhuisd (standaard)', value: '301'},
          {title: '302 — tijdelijk verhuisd', value: '302'},
          {title: '307 — tijdelijk, zelfde methode', value: '307'},
          {title: '308 — permanent, zelfde methode', value: '308'},
          {title: '410 — verdwenen, geen vervanger', value: '410'},
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'destination',
      title: 'Naar',
      type: 'string',
      description: 'Pad op deze site (/aanbod) of een volledige URL (https://…).',
      hidden: ({document}) => document?.statusCode === '410',
      validation: (r) =>
        r.custom((value, {document}) => {
          if (document?.statusCode === '410') return true
          if (!value) return 'Verplicht, behalve bij 410.'
          return /^https?:\/\/\S+$/.test(value) || /^\/[\w.~%/#?=&-]*$/.test(value)
            ? true
            : 'Een pad dat met / begint, of een volledige URL.'
        }),
    }),
  ],
  preview: {
    select: {source: 'source', destination: 'destination', statusCode: 'statusCode'},
    prepare: ({source, destination, statusCode}) => ({
      title: source,
      subtitle: statusCode === '410' ? '410 verdwenen' : `${statusCode ?? '301'} → ${destination ?? '?'}`,
    }),
  },
})
