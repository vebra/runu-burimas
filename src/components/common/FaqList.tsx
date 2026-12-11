import type { FaqItem } from '../../content/faq'

/**
 * Klausimų ir atsakymų sąrašas. Atsakymai rodomi iš karto, neslepiami po paspaudimu –
 * taip juos mato ir lankytojai, ir paieškos bei AI robotai.
 */
export function FaqItems({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-gray-700/50">
      {items.map((item) => (
        <div key={item.question} className="py-5 first:pt-0 last:pb-0 sm:py-6">
          <h3 className="font-cinzel text-base font-semibold text-amber-300 sm:text-lg">{item.question}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-300 sm:text-base">{item.answer}</p>
        </div>
      ))}
    </div>
  )
}

/** Dažnų klausimų blokas su antrašte */
export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="rounded-2xl border border-gray-700/50 bg-gray-800/30 p-5 sm:p-8">
      <h2 className="text-center font-cinzel text-2xl font-bold text-white sm:text-3xl">Dažni klausimai</h2>
      <div className="mx-auto mb-6 mt-4 h-0.5 w-16 rounded-full bg-amber-500/40" aria-hidden="true" />
      <FaqItems items={items} />
    </div>
  )
}
