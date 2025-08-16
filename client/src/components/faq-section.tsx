import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';
import ScrollTextAnimation from './scroll-text-animation';

const faqs = [
  {
    question: "Why should I choose Quentrya over other agencies?",
    answer: "Choosing Quentrya means choosing a results-driven, client-focused, and technologically advanced digital partner. With a proven track record, personalized strategies, and a commitment to transparent communication, we are confident in our ability to elevate your online presence and drive sustainable business growth."
  },
  {
    question: "What sets Quentrya apart from the competition?",
    answer: "Quentrya stands out by offering a potent combination of advanced technology, customization options, data-driven insights, and a proven track record. We provide all-in-one digital and business growth services under one roof, ensuring consistency and quality across all your digital initiatives."
  },
  {
    question: "How can Quentrya guarantee accurate reporting?",
    answer: "Quentrya's commitment to accuracy is upheld through advanced technology, real-time validation, transparency, a knowledgeable team, and a rigorous quality control process. By choosing Quentrya, clients can trust that their reporting is reliable and reflects the most accurate and current data available."
  },
  {
    question: "What services does Quentrya offer?",
    answer: "We offer comprehensive digital and business growth services including Website Development, Mobile App Development, Digital Marketing, Content Creation, Voice & Audio Services, Cybersecurity, Chatbot & Automation, Media Production, Analytics, and Business Growth Strategy."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on scope and complexity. Simple websites can be completed in 2-4 weeks, while complex e-commerce platforms or mobile apps may take 8-12 weeks. We provide detailed timelines during our initial consultation and keep you updated throughout the process."
  }
];

export default function FaqSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTextAnimation direction="up" speed={0.4}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center tracking-wide" data-testid="faq-title">Frequently Asked Questions</h2>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl text-gray-600 text-center text-balance leading-relaxed" data-testid="faq-subtitle">Everything you need to know about working with Quentrya</p>
          </ScrollTextAnimation>
        </div>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="bg-white rounded-xl shadow-lg overflow-hidden" data-testid={`faq-item-${index}`}>
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                data-testid={`faq-button-${index}`}
              >
                <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                <ChevronDown 
                  className={`text-purple-600 transform transition-transform ${
                    openItems.includes(index) ? 'rotate-180' : ''
                  }`} 
                  size={20} 
                />
              </button>
              {openItems.includes(index) && (
                <div className="px-8 pb-6" data-testid={`faq-content-${index}`}>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
