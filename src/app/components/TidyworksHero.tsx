import { Sparkles } from 'lucide-react';
import { TidyworksLogo } from './TidyworksLogo';

export function TidyworksHero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-50 to-white py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(27,127,212,0.1),transparent_50%)]"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center">

          {/* Logo */}
          <div className="mb-8 relative">
            <div className="absolute -inset-12 bg-gradient-to-br from-[#1B7FD4]/10 to-transparent rounded-full blur-3xl"></div>

            <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full mx-auto border-4 border-[#1B7FD4]/20">
              <TidyworksLogo className="w-full h-auto" />
              <p className="text-xs text-gray-500 mt-4 text-center">Registration No: 2019/448472/07</p>
            </div>

            {/* Floating sparkles */}
            <div className="absolute -top-4 -right-4 text-[#1B7FD4] animate-pulse">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 text-[#4CB848] animate-pulse" style={{ animationDelay: '0.5s' }}>
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="absolute top-1/2 -right-8 text-[#1B7FD4] animate-pulse" style={{ animationDelay: '1s' }}>
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          {/* Tagline */}
          <div className="flex items-center gap-2 mb-6 bg-gradient-to-r from-transparent via-[#1B7FD4]/10 to-transparent px-8 py-3 rounded-full">
            <Sparkles className="w-5 h-5 text-[#4CB848]" />
            <p className="text-xl text-gray-700 italic font-light">"Leaving spaces spotless"</p>
            <Sparkles className="w-5 h-5 text-[#4CB848]" />
          </div>

          {/* Mission Statement */}
          <p className="text-lg text-gray-600 max-w-3xl mb-8 leading-relaxed">
            At Tidyworks, we deliver exceptional cleaning services with eco-friendly solutions, 
            ensuring spotless spaces and peace of mind for our clients, while building a culture 
            of trust, reliability, and sustainability.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-[#1B7FD4] text-white px-8 py-3 rounded-lg hover:bg-[#1569B8] transition-colors shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Get a Free Quote
            </a>
            <a
              href="#services"
              className="bg-white text-[#1B7FD4] border-2 border-[#1B7FD4] px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}