import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Check } from 'lucide-react';
import ScrollTextAnimation from './scroll-text-animation';

const comparisonPoints = [
  { others: "Longer turnaround time", quentrya: "Faster and quick responses" },
  { others: "Mediocre methods", quentrya: "Ethical approach" },
  { others: "Lack of timely reporting", quentrya: "Accurate reporting" },
  { others: "No prompt answers", quentrya: "Precise resolutions" },
  { others: "Limited expertise", quentrya: "All-in-one expertise" }
];

export default function ComparisonSection() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "919432465369";
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTextAnimation direction="up" speed={0.4}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center tracking-wide" data-testid="comparison-title">Why Choose Quentrya?</h2>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center text-balance leading-relaxed" data-testid="comparison-subtitle">
              What makes us unique in the digital marketplace
            </p>
          </ScrollTextAnimation>
        </div>
        
        <Card className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Others Column */}
            <div className="p-8 bg-gray-100">
              <h3 className="text-2xl font-bold text-gray-600 mb-8 text-center" data-testid="others-title">Others</h3>
              <div className="space-y-6">
                {comparisonPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-4" data-testid={`others-point-${index}`}>
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <X className="text-red-500" size={16} />
                    </div>
                    <span className="text-gray-600">{point.others}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Quentrya Column */}
            <div className="p-8 bg-gradient-to-br from-purple-50 to-blue-50">
              <h3 className="text-2xl font-bold gradient-text mb-8 text-center" data-testid="quentrya-title">QUENTRYA</h3>
              <div className="space-y-6">
                {comparisonPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-4" data-testid={`quentrya-point-${index}`}>
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="text-green-500" size={16} />
                    </div>
                    <span className="text-gray-700 font-medium">{point.quentrya}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
        
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6" data-testid="comparison-question">Still have questions?</p>
          <Button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            data-testid="comparison-cta-button"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
            </svg>
            Chat with Our Experts
          </Button>
        </div>
      </div>
    </section>
  );
}
