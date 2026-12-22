import {defineField, defineType} from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Meta Title',
      type: 'string',
      validation: (rule) => rule.max(65).warning('May be truncated in search results'),
    }),
    defineField({
      name: 'description',
      title: 'Meta Description',
      description:
        'Noem je het Funda-cijfer of het aantal beoordelingen, typ dan {{cijfer}} en {{aantal}}: die worden het actuele getal. Werkt in alle tekst op de pagina.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('May be truncated in search results'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.assetRequired(),
    }),
    defineField({
      name: 'noIndex',
      title: 'No Index',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
