import { Sparkles, Home, Hammer, Droplets, Building2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const services = [
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'Comprehensive cleaning that reaches every corner, perfect for maintaining a pristine environment.',
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&h=400&fit=crop',
  },
  {
    icon: Home,
    title: 'End-of-Tenancy Cleaning',
    description: 'Move in or out with confidence. We ensure your property is spotless for the next chapter.',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&h=400&fit=crop',
  },
  {
    icon: Hammer,
    title: 'Post-Construction Cleaning',
    description: 'Remove dust, debris, and construction residue to reveal your beautiful new space.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
  },
  {
    icon: Droplets,
    title: 'Specialized Cleaning',
    description: 'Expert window and carpet cleaning services tailored to your specific needs.',
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&h=400&fit=crop',
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#4AABB8]/10 px-4 py-2 rounded-full mb-4">
            <Building2 className="w-4 h-4 text-[#4AABB8]" />
            <span className="text-sm text-[#4AABB8] font-medium">What We Offer</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Cleaning Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional cleaning solutions tailored to your space, delivered with care and eco-friendly products.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-video relative overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-[#4AABB8] p-3 rounded-xl">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#4AABB8] text-white px-8 py-4 rounded-full hover:bg-[#3A9BA8] transition-colors text-lg font-medium shadow-lg hover:shadow-xl"
          >
            Request a Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
}
