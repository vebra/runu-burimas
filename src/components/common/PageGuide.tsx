import { useLocation } from 'react-router-dom'
import { faqJsonLd } from '../../content/faq'
import { PAGE_GUIDES, type GuideSection } from '../../content/pageGuides'
import { useJsonLd } from '../../hooks/useSEO'
import { FaqList } from './FaqList'

function GuideSectionBlock({ section }: { section: GuideSection }) {
  const List = section.ordered ? 'ol' : 'ul'

  return (
    <div>
      <h2 className="text-center font-cinzel text-2xl font-bold text-white sm:text-3xl">{section.heading}</h2>

      {section.paragraphs && (
        <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-300">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {section.items && (
        <List className="mt-6 space-y-3">
          {section.items.map((item, index) => (
            <li key={item.term} className="flex items-start gap-3 rounded-xl border border-purple-500/20 bg-purple-900/10 px-4 py-3">
              {section.ordered && (
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 font-cinzel text-sm font-semibold text-amber-300"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
              )}
              <span className="text-base leading-relaxed text-gray-300">
                <strong className="font-semibold text-amber-200">{item.term}</strong> – {item.text}
              </span>
            </li>
          ))}
        </List>
      )}
    </div>
  )
}

/**
 * Puslapio gidas po pagrindiniu turiniu: kas tai per būrimas ar įrankis, kaip jis veikia, ir dažni klausimai.
 * Rodomas visada – ir kol puslapis kraunasi, ir kai būrimas užrakintas – todėl tekstą mato ir lankytojai,
 * ir robotai, skaitantys statinį HTML. Turinys – src/content/pageGuides.ts.
 */
export function PageGuide() {
  const { pathname } = useLocation()
  const guide = PAGE_GUIDES[pathname.replace(/\/+$/, '') || '/']
  useJsonLd('seo-jsonld-faq', guide && guide.faq.length > 0 ? faqJsonLd(guide.faq) : null)

  if (!guide) return null

  return (
    <section aria-label="Apie šį puslapį" className="px-4 pb-24">
      <div className="mx-auto w-full max-w-3xl space-y-12 border-t border-purple-500/20 pt-12 sm:space-y-14">
        {guide.sections.map((section) => (
          <GuideSectionBlock key={section.heading} section={section} />
        ))}
        {guide.faq.length > 0 && <FaqList items={guide.faq} />}
      </div>
    </section>
  )
}
