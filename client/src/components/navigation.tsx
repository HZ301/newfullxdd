import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = "919432465369";
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold gradient-text text-center" data-testid="logo">QUENTRYA</h1>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('services')}
                className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-services"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('case-studies')}
                className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-stories"
              >
                Success Stories
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-process"
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-testimonials"
              >
                Testimonials
              </button>
              <Button
                onClick={handleWhatsAppClick}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all transform hover:scale-105"
                data-testid="nav-book-call"
              >
                Book a Call
              </Button>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-purple-600"
              data-testid="mobile-menu-button"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100" data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => scrollToSection('services')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-purple-600 w-full text-left"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('case-studies')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-purple-600 w-full text-left"
            >
              Success Stories
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-purple-600 w-full text-left"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-purple-600 w-full text-left"
            >
              Testimonials
            </button>
            <Button
              onClick={handleWhatsAppClick}
              className="mx-3 my-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium w-auto"
              data-testid="mobile-book-call"
            >
              Book a Call
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
