import { FlavorsSection } from '@/sections/flavors'
import { OreonEffectSection } from '@/sections/effect'
import { ScienceSection } from '@/sections/science'
import { ScienceBehindSection } from '@/sections/science-behind'
import { NewsletterSection } from '@/sections/newsletter'
import { HeroSection } from '@/sections/hero'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <div className={styles.page}>
      <HeroSection />
      <FlavorsSection />
      <OreonEffectSection />
      <ScienceSection />
      <ScienceBehindSection />
      <NewsletterSection />
    </div>
  )
}
