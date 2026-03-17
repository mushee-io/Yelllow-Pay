import { FooterCta, PaymentsSimplified, WhyChooseMushee } from '@/components/feature-sections';
import { LandingHero } from '@/components/landing-hero';

export default function HomePage() {
  return (
    <main>
      <LandingHero />
      <PaymentsSimplified />
      <WhyChooseMushee />
      <FooterCta />
    </main>
  );
}
