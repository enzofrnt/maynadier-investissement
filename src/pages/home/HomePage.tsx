import { Layout } from '@/components/layout/Layout';

import { AdvisorSection } from './AdvisorSection';
import { AppointmentSection } from './AppointmentSection';
import { ExploreSection } from './ExploreSection';
import { Hero } from './Hero';
import { MethodTeaser } from './MethodTeaser';
import { PillarsSection } from './PillarsSection';
import { ReviewsSection } from './ReviewsSection';
import { SolidaritySection } from './SolidaritySection';

export function HomePage() {
  return (
    <Layout
      title="MAYNADIER Patrimoine, conseil en gestion de patrimoine à Toulouse"
      description="Conseil en gestion de patrimoine à Toulouse et partout en France : immobilier, placements, fiscalité, succession et entreprise."
    >
      <Hero />
      <main>
        <AdvisorSection />
        <PillarsSection />
        <MethodTeaser />
        <ReviewsSection />
        <ExploreSection />
        <SolidaritySection />
        <AppointmentSection />
      </main>
    </Layout>
  );
}
