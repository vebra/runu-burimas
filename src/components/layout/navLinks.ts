/** Navigacijos nuoroda: kelias, pavadinimas ir emoji ikona */
export interface NavLink {
  path: string
  label: string
  icon: string
}

/** Pagrindinės navigacijos nuorodos (antraštėje ir mobiliajame meniu) */
export const navLinks: NavLink[] = [
  { path: '/', label: 'Pradžia', icon: '🏠' },
  { path: '/dienos-runa', label: 'Kasdienė Runa', icon: '📅' },
  { path: '/taip-ne', label: 'Taip/Ne', icon: '🎱' },
  { path: '/trys-runos', label: '3 Runos', icon: '✨' },
  { path: '/horoskopas', label: 'Horoskopas', icon: '🔮' },
  { path: '/dienorastis', label: 'Dienoraštis', icon: '📖' },
  { path: '/biblioteka', label: 'Biblioteka', icon: '📚' },
  { path: '/runu-skaitymo-gidas', label: 'Gidas', icon: '🧭' },
  { path: '/konverteris', label: 'Konverteris', icon: '🔄' },
]

/** Premium būrimų nuorodos (išskleidžiamame ir mobiliajame meniu) */
export const premiumLinks: NavLink[] = [
  { path: '/metu-runos', label: '12 Runų Metams', icon: '🗓️' },
  { path: '/penkiu-runu-kryzius', label: '5 Runų Kryžius', icon: '✨' },
  { path: '/septiniu-runu-zemelapis', label: '7 Runų Žemėlapis', icon: '🗺️' },
  { path: '/meiles-skaitymas', label: 'Meilės Būrimas', icon: '💕' },
  { path: '/celtic-kryzius', label: 'Keltų Kryžius', icon: '🔮' },
]
