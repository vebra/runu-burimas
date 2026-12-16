import { useLocation } from 'react-router-dom'
import { faqJsonLd } from '../../content/faq'
import { PAGE_GUIDES } from '../../content/pageGuides'
import { useJsonLd } from '../../hooks/useSEO'
import { FaqList } from './FaqList'
import { GuideSectionBlock } from './GuideSectionBlock'

/**
 * Puslapio gidas po pagrindiniu turiniu: kas tai per būrimas ar įrankis, kaip jis veikia, ir dažni klausimai.
 * Rodomas visada – ir kol puslapis kraunasi, ir kai būrimas užrakintas – todėl tekstą mato ir lankytojai,
 * ir robotai, skaitantys statinį HTML. Turinys – src/content/pageGuides.ts.
 */
export function PageGuide() {
  const { pathname } = useLocation()
  const found = PAGE_GUIDES[pathname.replace(/\/+$/, '') || '/']
  // Gidą, kuris pats yra puslapio turinys, atvaizduoja pats puslapis – čia jis nekartojamas
  const guide = found?.selfRendered ? undefined : found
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
