import Reveal from '@/components/motion/Reveal';
import { faqList } from '@/data/faq';
import { serviceList, servicesHeadline } from '@/data/services';
import { site } from '@/data/site';
import { personId } from '@/lib/structured-data';
import AboutSection from '@/sections/aboutSection/AboutSection';
import CallToActionSection from '@/sections/callToActionSection/CallToActionSection';
import ExperienceSection from '@/sections/experienceSection/ExperienceSection';
import FaqSection from '@/sections/faqSection/FaqSection';
import HeroSection from '@/sections/heroSection/HeroSection';
import ProjectSection from '@/sections/projectSection/ProjectSection';
import ServicesSection from '@/sections/servicesSection/ServicesSection';
import TechStackSection from '@/sections/techStackSection/TechStackSection';

/** The offer and the questions, on the one page where both are visible. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      // ProfessionalService is a LocalBusiness and has no `provider`, so the node is typed as a Service as well.
      '@type': ['ProfessionalService', 'Service'],
      '@id': `${site.url}/#services`,
      name: site.kvk.name,
      description: servicesHeadline,
      url: `${site.url}/#services`,
      provider: { '@id': personId },
      address: { '@type': 'PostalAddress', addressLocality: site.location, addressCountry: site.country },
      areaServed: [
        { '@type': 'Country', name: 'Netherlands' },
        { '@type': 'AdministrativeArea', name: 'European Union' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Freelance services',
        itemListElement: serviceList.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.name, description: service.summary },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faq`,
      mainEntity: faqList.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: { '@type': 'Answer', text: entry.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <Reveal>
        <ProjectSection />
      </Reveal>
      <Reveal>
        <ServicesSection />
      </Reveal>
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal>
        <ExperienceSection />
      </Reveal>
      <Reveal>
        <TechStackSection />
      </Reveal>
      <Reveal>
        <FaqSection />
      </Reveal>
      <Reveal>
        <CallToActionSection />
      </Reveal>
    </>
  );
}
