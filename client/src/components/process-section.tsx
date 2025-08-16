import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ScrollTextAnimation from './scroll-text-animation';

const processSteps = [
  {
    number: "1",
    title: "Plan Your Growth",
    description: "Dream big, strategize with us, and turn plans into profits. We analyze your business and create a customized growth strategy.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    number: "2", 
    title: "Execute the Project",
    description: "We're your project navigators, turning plans into reality. Our expert team handles everything with precision and care.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    number: "3",
    title: "Count the Profits", 
    description: "Sit back, relax, and let the profits set sail. Your success story starts with measurable results and continuous growth.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  }
];

export default function ProcessSection() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "919432465369";
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="process" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTextAnimation direction="up" speed={0.4}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center tracking-wide" data-testid="process-title">How It Works</h2>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center text-balance leading-relaxed" data-testid="process-subtitle">
              Our proven 3-step process to transform your business
            </p>
          </ScrollTextAnimation>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center relative" data-testid={`process-step-${index}`}>
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">{step.number}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid={`process-step-title-${index}`}>
                {step.title}
              </h3>
              <p className="text-gray-600 mb-6" data-testid={`process-step-description-${index}`}>
                {step.description}
              </p>
              <img 
                src={step.image}
                alt={step.title}
                className="rounded-lg mx-auto w-full h-48 object-cover" 
              />
              
              {/* Arrow for desktop - only show between steps, not after last */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-4 text-purple-600 text-4xl">
                  <ArrowRight size={32} />
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            data-testid="process-cta-button"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
            </svg>
            Start Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
}
