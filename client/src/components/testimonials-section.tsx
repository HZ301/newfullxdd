import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import ScrollTextAnimation from './scroll-text-animation';

const testimonials = [
  {
    name: "Rajesh Kumar",
    position: "CEO, Tech Solutions",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    content: "Quentrya transformed our digital presence completely. Their strategic approach to our website and marketing campaigns resulted in a 300% increase in leads within just 3 months."
  },
  {
    name: "Priya Sharma", 
    position: "Founder, Fashion Brand",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    content: "The team at Quentrya is exceptional. They delivered our e-commerce platform ahead of schedule and the results exceeded our expectations. Highly recommended!"
  },
  {
    name: "Arjun Patel",
    position: "Director, Consulting Firm", 
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    content: "Working with Quentrya has been a game-changer for our business. Their comprehensive approach to digital marketing helped us scale from startup to industry leader."
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTextAnimation direction="up" speed={0.4}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center tracking-wide" data-testid="testimonials-title">Client Testimonials</h2>
          </ScrollTextAnimation>
          <ScrollTextAnimation direction="up" speed={0.3}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center text-balance leading-relaxed" data-testid="testimonials-subtitle">
              Hear from our satisfied clients about their success stories
            </p>
          </ScrollTextAnimation>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow" data-testid={`testimonial-${index}`}>
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-6 italic" data-testid={`testimonial-content-${index}`}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900" data-testid={`testimonial-name-${index}`}>
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 text-sm" data-testid={`testimonial-position-${index}`}>
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
