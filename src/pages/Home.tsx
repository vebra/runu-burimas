import { useSEO } from '../hooks/useSEO'
import { useIsMobile } from '../hooks/useIsMobile'
import { MobileHero } from '../components/home/MobileHero'
import { DesktopHero } from '../components/home/DesktopHero'
import { AboutSection, FaqSection, FeaturesSection, StatsSection } from '../components/home/HomeSections'
import { ElderFutharkSection, CtaSection } from '../components/home/HomeShowcase'
import { PremiumTeaser } from '../components/home/PremiumTeaser'
import { SeasonalBanner } from '../components/home/SeasonalBanner'
import { homeJsonLd } from '../components/home/homeData'

export function Home() {
  useSEO({ jsonLd: homeJsonLd })
  const isMobile = useIsMobile()

  return (
    <div className="w-full">
      {/* Telefone – lengvas CSS „hero", kompiuteryje – pilnai animuotas (atskiri komponentai, kad telefone nesikrautų hook'ai) */}
      {isMobile ? <MobileHero /> : <DesktopHero />}

      {/* Logotipas tarp „hero" ir aprašymo – tik telefone */}
      {isMobile && (
        <div className="flex justify-center pt-6">
          <img
            src="/logo.webp"
            alt="Runų Būrimas - Elder Futhark"
            width={200}
            height={200}
            loading="lazy"
            decoding="async"
            className="h-48 w-48 rounded-full"
          />
        </div>
      )}

      <SeasonalBanner />
      <AboutSection />
      <FeaturesSection />
      <PremiumTeaser />
      <ElderFutharkSection />
      <StatsSection />
      <FaqSection />
      <CtaSection />
    </div>
  )
}
