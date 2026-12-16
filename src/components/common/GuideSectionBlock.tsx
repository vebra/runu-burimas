import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { GuideSection } from '../../content/pageGuides'

const paragraphsClass = 'space-y-4 text-base leading-relaxed text-gray-300'

/**
 * Vienas gido skyrius: antraštė, pastraipos, sąrašas ir išvada. `children` įterpiami tarp pastraipų ir sąrašo
 * (pvz. iliustracija, apie kurią kalba sąrašas).
 */
export function GuideSectionBlock({ section, children }: { section: GuideSection; children?: ReactNode }) {
  const List = section.ordered ? 'ol' : 'ul'

  return (
    <div id={section.id} className={section.id ? 'scroll-mt-24' : undefined}>
      <h2 className="text-center font-cinzel text-2xl font-bold text-white sm:text-3xl">{section.heading}</h2>

      {section.paragraphs && (
        <div className={`mt-5 ${paragraphsClass}`}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {children}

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
                {item.to ? (
                  <Link
                    to={item.to}
                    className="font-semibold text-amber-200 underline decoration-amber-500/50 underline-offset-4 transition-colors hover:text-amber-100 hover:decoration-amber-300"
                  >
                    {item.term}
                  </Link>
                ) : (
                  <strong className="font-semibold text-amber-200">{item.term}</strong>
                )}{' '}
                – {item.text}
              </span>
            </li>
          ))}
        </List>
      )}

      {section.closing && (
        <div className={`mt-6 ${paragraphsClass}`}>
          {section.closing.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  )
}
