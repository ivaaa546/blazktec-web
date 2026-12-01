import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import HeroSection from '@/components/sections/HeroSection';
import ProblemsSection from '@/components/sections/ProblemsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import QuoteSection from '@/components/sections/QuoteSection';
import FaqSection from '@/components/sections/FaqSection';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/lib/contact';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Solutecgy',
  description: 'Sistemas web, automatizaciones y sitios web a medida.',
  email: CONTACT_EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
  areaServed: 'GT',
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navbar />
      <main>
        <HeroSection />
        <ProblemsSection />
        <ServicesSection />
        <ProcessSection />
        <WhyUsSection />
        <QuoteSection />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
