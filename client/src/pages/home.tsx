import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import ServicesSection from '@/components/services-section';
import VerticalScrollShowcase from '@/components/vertical-scroll-showcase';
import CaseStudiesSection from '@/components/case-studies-section';
import ProcessSection from '@/components/process-section';
import ComparisonSection from '@/components/comparison-section';
import TestimonialsSection from '@/components/testimonials-section';
import FaqSection from '@/components/faq-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';
import WhatsAppButton from '@/components/whatsapp-button';
import ScrollProgress from '@/components/scroll-progress';

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <ScrollProgress />
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <VerticalScrollShowcase />
      <CaseStudiesSection />
      <ProcessSection />
      <ComparisonSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
