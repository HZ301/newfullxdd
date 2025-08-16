import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ScrollTextAnimation from './scroll-text-animation';
import { 
  Globe, 
  Smartphone, 
  TrendingUp, 
  PenTool, 
  Bot, 
  Shield, 
  Mic, 
  Video, 
  BarChart, 
  Rocket 
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: "Website Services",
    description: "From design to deployment, we create stunning websites that convert visitors into customers.",
    features: ["Website Design & Development", "E-commerce Stores", "Landing Page Creation", "Speed Optimization"]
  },
  {
    icon: Smartphone,
    title: "App Development", 
    description: "Native and cross-platform mobile applications that engage your audience on the go.",
    features: ["iOS & Android Apps", "Flutter & React Native", "App Store Deployment", "App Store Optimization"]
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Data-driven marketing strategies that amplify your reach and maximize ROI.",
    features: ["Social Media Marketing", "Google & Meta Ads", "SEO & Content Strategy", "Email Marketing"]
  },
  {
    icon: PenTool,
    title: "Content & Copy",
    description: "Compelling content that tells your story and drives conversions.",
    features: ["Copywriting & Content Writing", "Script Writing", "Legal Document Drafting", "Business Proposals"]
  },
  {
    icon: Bot,
    title: "Automation & AI",
    description: "Smart automation solutions that streamline your operations and boost efficiency.",
    features: ["Chatbot Development", "Business Process Automation", "Voice Assistant Setup", "CRM Integration"]
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets and data.",
    features: ["VAPT & Penetration Testing", "Malware Removal", "Security Setup", "Compliance Support"]
  }
];

const additionalServices = [
  {
    icon: Mic,
    title: "🎙️ Voice & Audio",
    features: ["Voice-Over Services", "Dubbing Services", "Podcast Editing", "Ad Voice Recording"]
  },
  {
    icon: Video,
    title: "🎥 Media Production", 
    features: ["Video Editing", "Product Shoots", "Graphic Design", "Logo Design"]
  },
  {
    icon: BarChart,
    title: "📊 Analytics",
    features: ["Performance Reports", "Heatmaps & Tracking", "A/B Testing", "CRM Integration"]
  },
  {
    icon: Rocket,
    title: "📈 Business Growth",
    features: ["Brand Strategy", "Marketing Roadmap", "Funnel Design", "Revenue Growth Plans"]
  }
];

export default function ServicesSection() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "919432465369";
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTextAnimation direction="up" speed={0.4}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center tracking-wide" data-testid="services-title">Our Services</h2>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center text-balance leading-relaxed" data-testid="services-subtitle">
              Comprehensive digital solutions to accelerate your business growth
            </p>
          </ScrollTextAnimation>
        </div>
        
        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="service-card rounded-2xl p-8 text-center hover:shadow-xl transition-all" data-testid={`service-card-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <IconComponent className="text-white text-2xl" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="text-left space-y-2">
                    {service.features.map((feature, idx) => (
                      <p key={idx} className="text-sm text-gray-700">• {feature}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Additional Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {additionalServices.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow" data-testid={`additional-service-${index}`}>
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="text-white" size={24} />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>• {feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center">
          <Button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            data-testid="services-cta-button"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
            </svg>
            Get Started Today
          </Button>
        </div>
      </div>
    </section>
  );
}
