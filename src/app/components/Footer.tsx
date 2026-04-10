import { Phone, Mail, MapPin, Facebook } from 'lucide-react';
import logo from 'figma:asset/3ae10f0f00f106e14b355db7e2d754fb7c8bff5d.png';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Tagline */}
          <div>
            <img src={logo} alt="Tidyworks Cleaning Services" className="h-20 w-auto mb-4 brightness-0 invert" />
            <p className="text-gray-400 italic">"Leaving spaces spotless"</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#4AABB8] transition-colors"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#4AABB8] transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#4AABB8] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#4AABB8] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#4AABB8]" />
                <a href="tel:0818909981" className="text-gray-400 hover:text-[#4AABB8] transition-colors">
                  081 890 9981
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#4AABB8]" />
                <span className="text-gray-400">South Africa</span>
              </li>
              <li className="flex items-center gap-3">
                <Facebook className="w-5 h-5 text-[#4AABB8]" />
                <span className="text-gray-400">Follow us on Facebook</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Tidyworks Cleaning Services. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Fully insured • Background-checked staff • Eco-friendly solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
