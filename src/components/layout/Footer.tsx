import { Link } from 'react-router-dom'
import { OPEN_COOKIE_SETTINGS_EVENT } from '../../lib/consent'
import { Facebook, Heart, Instagram, Mail } from 'lucide-react'
import { FACEBOOK_NAME, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../config/social'
import { trackSocialClick } from '../../lib/analytics'

const footerColumns = [
  {
    title: 'Būrimai',
    links: [
      { to: '/dienos-runa', label: 'Kasdienė Runa' },
      { to: '/taip-ne', label: 'Taip ar Ne' },
      { to: '/trys-runos', label: 'Trijų Runų Būrimas' },
      { to: '/horoskopas', label: 'Runų Horoskopas' },
      { to: '/metu-runos', label: '12 Runų Metams' },
    ],
  },
  {
    title: 'Daugiau',
    links: [
      { to: '/biblioteka', label: 'Runų Biblioteka' },
      { to: '/runu-skaitymo-gidas', label: 'Runų Skaitymo Gidas' },
      { to: '/konverteris', label: 'Runų Konverteris' },
      { to: '/dienorastis', label: 'Dienoraštis' },
      { to: '/kuciu-burimas', label: 'Kūčių Būrimas' },
      { to: '/premium', label: 'Premium' },
    ],
  },
]

const RUNE_SYMBOLS = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ']

const linkClass = 'text-gray-400 hover:text-amber-300 transition-colors underline-offset-4 hover:underline'

export function Footer() {
  return (
    <footer className="relative mt-auto">
      {/* Viršutinė dekoratyvi linija */}
      <div className="h-px bg-linear-to-r from-transparent via-amber-600/30 to-transparent" aria-hidden="true" />

      <div className="bg-gray-900/80">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* Prekės ženklas */}
            <div className="col-span-2 flex flex-col items-center text-center md:col-span-1 md:items-start md:text-left">
              <Link to="/" className="group flex items-center gap-3">
                <img
                  src={import.meta.env.BASE_URL + 'logo.webp'}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10"
                />
                <span className="font-cinzel text-xl font-bold text-white transition-colors group-hover:text-amber-200">
                  Runų Būrimas
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
                Atraskite senovės išmintį per Elder Futhark runas.
              </p>
              <div className="mt-4 flex items-center gap-2 text-lg text-amber-500/40" aria-hidden="true">
                {RUNE_SYMBOLS.map((rune) => (
                  <span key={rune}>{rune}</span>
                ))}
              </div>
            </div>

            {/* Navigacija */}
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="text-center md:text-left">
                <h3 className="mb-4 font-cinzel text-base font-semibold text-white">{column.title}</h3>
                <ul className="space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Kontaktai */}
            <div className="col-span-2 flex flex-col items-center text-center md:col-span-1 md:items-start md:text-left">
              <h3 className="mb-4 font-cinzel text-base font-semibold text-white">Kontaktai</h3>
              <a href="mailto:info@runes.lt" className={`inline-flex items-center gap-2 text-sm ${linkClass}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                info@runes.lt
              </a>
              <ul className="mt-3 space-y-3 text-sm">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackSocialClick('instagram', 'footer')}
                    className={`inline-flex items-center gap-2 ${linkClass}`}
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">Instagram: </span>
                    {INSTAGRAM_HANDLE}
                    <span className="sr-only"> (atsidaro naujame lange)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackSocialClick('facebook', 'footer')}
                    className={`inline-flex items-center gap-2 ${linkClass}`}
                  >
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">Facebook: </span>
                    {FACEBOOK_NAME}
                    <span className="sr-only"> (atsidaro naujame lange)</span>
                  </a>
                </li>
              </ul>
              <p className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                <span>Sukurta su</span>
                <Heart className="h-4 w-4 fill-red-500 text-red-500" aria-label="meile" />
                <span>Lietuvoje</span>
              </p>
            </div>
          </div>

          {/* Apatinė juosta */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 text-xs text-gray-400 md:flex-row">
            <p>© {new Date().getFullYear()} Runų Būrimas. Visos teisės saugomos.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <Link to="/privatumo-politika" className="underline-offset-4 transition-colors hover:text-gray-200 hover:underline">
                Privatumo politika
              </Link>
              <span className="text-gray-700" aria-hidden="true">|</span>
              <Link to="/naudojimosi-salygos" className="underline-offset-4 transition-colors hover:text-gray-200 hover:underline">
                Naudojimo sąlygos
              </Link>
              <span className="text-gray-700" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
                className="underline-offset-4 transition-colors hover:text-gray-200 hover:underline"
              >
                Slapukų nustatymai
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dekoratyvi gradientinė juosta apačioje */}
      <div className="h-1 bg-linear-to-r from-purple-600 via-amber-500 to-purple-600" aria-hidden="true" />
    </footer>
  )
}
