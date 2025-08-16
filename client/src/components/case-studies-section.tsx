import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ScrollTextAnimation from './scroll-text-animation';

const caseStudies = [
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    metric: "4Cr+ Revenue Generated",
    title: "Astrology Services",
    description: "Transformed an astrology consultation business with strategic digital marketing, generating over 4 crores in revenue through targeted campaigns."
  },
  {
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    metric: "12,000+ Quality Leads", 
    title: "Document Services",
    description: "Created a comprehensive lead generation system that delivered over 12,000 high-quality leads for a document verification service."
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    metric: "10,000+ Course Sales",
    title: "Educational Platform", 
    description: "Launched a comprehensive course marketing strategy that resulted in over 10,000 course enrollments within the first year."
  },
  {
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    metric: "10x ROI on E-commerce",
    title: "Spiritual Products",
    description: "Scaled an e-commerce spiritual products brand to achieve 10x return on advertising spend through strategic optimization."
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    metric: "50% Conversion Increase", 
    title: "Food Brand",
    description: "Redesigned and optimized a food brand's website, resulting in a 50% increase in conversion rates and improved user experience."
  },
  {
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    metric: "50% More Profit",
    title: "Webinar Business",
    description: "Optimized webinar funnels and sales processes, resulting in 30% more upsales and 50% increased profit margins."
  }
];

export default function CaseStudiesSection() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "919432465369";
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="case-studies" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTextAnimation direction="up" speed={0.4}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center tracking-wide" data-testid="case-studies-title">Success Stories</h2>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center text-balance leading-relaxed" data-testid="case-studies-subtitle">
              Real results from real businesses that partnered with Quentrya
            </p>
          </ScrollTextAnimation>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow" data-testid={`case-study-${index}`}>
              <CardContent className="p-0">
                <div className="mb-6">
                  <img 
                    src={study.image}
                    alt={study.title}
                    className="rounded-lg w-full h-48 object-cover" 
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-purple-600 mb-2" data-testid={`case-study-metric-${index}`}>
                    {study.metric}
                  </h3>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4" data-testid={`case-study-title-${index}`}>
                    {study.title}
                  </h4>
                  <p className="text-gray-600" data-testid={`case-study-description-${index}`}>
                    {study.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            data-testid="case-studies-cta-button"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
            </svg>
            Create Your Success Story
          </Button>
        </div>
      </div>
    </section>
  );
}
