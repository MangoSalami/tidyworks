import { Sparkles, Droplets } from 'lucide-react';

export function TidyworksHero() {
  return (
    <section className="relative bg-gradient-to-br from-cyan-50 to-white py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(43,169,184,0.1),transparent_50%)]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="mb-8 relative">
            {/* Decorative background */}
            <div className="absolute -inset-12 bg-gradient-to-br from-[#2BA9B8]/10 to-transparent rounded-full blur-3xl"></div>
            
            {/* Logo container with enhanced design */}
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-auto border-4 border-[#2BA9B8]/20">
              {/* Icon accent */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-br from-[#2BA9B8] to-[#248a96] rounded-full p-3 shadow-lg">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              
              {/* Brand Name */}
              <div className="mt-4 mb-6">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-[#2BA9B8] to-[#248a96] bg-clip-text text-transparent mb-2">
                  Tidyworks
                </h1>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <div className="h-px w-8 bg-[#2BA9B8]"></div>
                  <p className="text-xl tracking-wider uppercase text-sm">Cleaning Services</p>
                  <div className="h-px w-8 bg-[#2BA9B8]"></div>
                </div>
                <p className="text-xs text-gray-500 mt-3">Registration No: 2019/448472/07</p>
              </div>
            </div>
            
            {/* Floating sparkles */}
            <div className="absolute -top-4 -right-4 text-[#2BA9B8] animate-pulse">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 text-[#2BA9B8] animate-pulse" style={{ animationDelay: '0.5s' }}>
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="absolute top-1/2 -right-8 text-cyan-400 animate-pulse" style={{ animationDelay: '1s' }}>
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          {/* Tagline */}
          <div className="flex items-center gap-2 mb-6 bg-gradient-to-r from-transparent via-[#2BA9B8]/10 to-transparent px-8 py-3 rounded-full">
            <Sparkles className="w-5 h-5 text-[#2BA9B8]" />
            <p className="text-xl text-gray-700 italic font-light">"Leaving spaces spotless"</p>
            <Sparkles className="w-5 h-5 text-[#2BA9B8]" />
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
              className="bg-[#2BA9B8] text-white px-8 py-3 rounded-lg hover:bg-[#248a96] transition-colors shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Get a Free Quote
            </a>
            <a 
              href="#services" 
              className="bg-white text-[#2BA9B8] border-2 border-[#2BA9B8] px-8 py-3 rounded-lg hover:bg-cyan-50 transition-colors shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}