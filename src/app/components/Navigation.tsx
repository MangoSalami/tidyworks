import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import logo from 'figma:asset/3ae10f0f00f106e14b355db7e2d754fb7c8bff5d.png';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={logo} alt="Tidyworks Cleaning Services" className="h-16 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors">
              Pricing
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors">
              Contact
            </button>
            <a href="tel:0818909981" className="flex items-center gap-2 bg-[#2BA9C8] text-white px-6 py-2.5 rounded-full hover:bg-[#228a9f] transition-colors">
              <Phone size={18} />
              <span>081 890 9981</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#2BA9C8] transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors text-left">
                Pricing
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors text-left">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-[#2BA9C8] transition-colors text-left">
                Contact
              </button>
              <a href="tel:0818909981" className="flex items-center gap-2 bg-[#2BA9C8] text-white px-6 py-2.5 rounded-full hover:bg-[#228a9f] transition-colors justify-center">
                <Phone size={18} />
                <span>081 890 9981</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
