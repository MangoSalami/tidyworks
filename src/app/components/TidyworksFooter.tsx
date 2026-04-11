import { Heart, Sparkles } from 'lucide-react';

export function TidyworksFooter() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="text-xl mb-4 text-[#1B7FD4]">Tidyworks Cleaning Services</h4>
            <p className="text-gray-300 leading-relaxed mb-4">
              Your trusted partner for professional, eco-friendly cleaning services across South Africa.
            </p>
            <div className="flex items-center gap-2 text-[#4CB848]">
              <Sparkles className="w-5 h-5" />
              <span className="italic">"Leaving spaces spotless"</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl mb-4 text-[#1B7FD4]">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-300 hover:text-[#1B7FD4] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-300 hover:text-[#1B7FD4] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-[#1B7FD4] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl mb-4 text-[#1B7FD4]">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="tel:0818909981" className="hover:text-[#1B7FD4] transition-colors">
                  📞 0818909981
                </a>
              </li>
              <li>
                <a href="mailto:tidyworks@tidyworks.co.za" className="hover:text-[#1B7FD4] transition-colors">
                  ✉️ tidyworks@tidyworks.co.za
                </a>
              </li>
              <li>📍 South Africa</li>
              <li className="pt-2">
                <span className="text-sm block">
                  Licensed & Insured
                </span>
                <span className="text-sm text-gray-400">
                  Registration No: 2019/448472/07
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
            <span>© 2026 Tidyworks Cleaning Services. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in South Africa
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}