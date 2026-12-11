/** Klausimas ir atsakymas – rodomas puslapyje ir FAQPage struktūriniuose duomenyse */
export interface FaqItem {
  question: string
  answer: string
}

/** Schema.org FAQPage iš tų pačių klausimų, kurie rodomi puslapyje */
export function faqJsonLd(items: readonly FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}
