import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Motion } from '@/components/layout/Motion'
import { HeroSection } from '@/components/home/HeroSection'
import { ModelsSection } from '@/components/home/ModelsSection'
import { BenefitsSection } from '@/components/home/BenefitsSection'
import { EconomySection } from '@/components/home/EconomySection'
import { CommunitySection } from '@/components/home/CommunitySection'
import { StoreSection } from '@/components/home/StoreSection'
import { FaqSection } from '@/components/home/FaqSection'
import { ContactSection } from '@/components/home/ContactSection'
import { getSiteSettings } from '@/lib/getSiteSettings'
export const revalidate = 60
export default async function HomePage() {
  const site=await getSiteSettings()
  return <><Nav site={site}/><main id="conteudo"><HeroSection site={site}/><ModelsSection site={site}/><BenefitsSection/><EconomySection/><CommunitySection site={site}/><StoreSection site={site}/><FaqSection site={site}/><ContactSection site={site}/></main><Footer site={site}/><Motion/></>
}
