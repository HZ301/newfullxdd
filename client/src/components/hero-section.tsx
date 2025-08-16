import { Button } from '@/components/ui/button';
import AnimatedText from './animated-text';
import ScrollTextAnimation from './scroll-text-animation';

export default function HeroSection() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "919432465369";
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <ScrollTextAnimation direction="up" speed={0.5}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-shadow text-center" data-testid="hero-title">
              <AnimatedText />
            </h1>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed text-center text-balance" data-testid="hero-subtitle">
              💼 All-in-One Digital & Business Growth Services
            </p>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.2}>
            <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto text-center tracking-wide" data-testid="hero-stats">
              5+ years | 511+ Brands | 60+ Crore Revenue Generated
            </p>
          </ScrollTextAnimation>
          <div className="space-y-4 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center">
            <Button
              onClick={handleWhatsAppClick}
              className="inline-block bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl ml-[0px] mr-[0px] pl-[33px] pr-[33px] mt-[0px] mb-[0px] pt-[7px] pb-[7px]"
              data-testid="hero-whatsapp-button"
            >
              <svg className="w-5 h-5 mr-2 inline" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
              </svg>
              Book a Strategy Call
            </Button>
            <Button
              onClick={scrollToServices}
              variant="outline"
              className="inline-block border-2 border-white text-white px-8 py-4 pt-[6px] pb-[6px] rounded-full text-lg font-semibold hover:bg-white hover:text-purple-600 transition-all bg-transparent"
              data-testid="hero-explore-button"
            >
              Explore Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
