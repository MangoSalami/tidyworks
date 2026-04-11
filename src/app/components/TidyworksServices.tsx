import { Sparkles, Home, Building2, Package, Wind } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'Thorough cleaning that reaches every corner, leaving your space immaculate.',
  },
  {
    icon: Home,
    title: 'End-of-Tenancy Cleaning',
    description: 'Complete cleaning service for move-ins and move-outs, ensuring deposit returns.',
  },
  {
    icon: Building2,
    title: 'Post-Construction Cleaning',
    description: 'Remove construction dust and debris to reveal your beautiful new space.',
  },
  {
    icon: Wind,
    title: 'Specialized Cleaning',
    description: 'Windows, carpets, and specialized cleaning solutions tailored to your space.',
  },
];

export function TidyworksServices() {
  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-[#1B7FD4]">Our Services</h2>
          <p className="text-lg text-gray-600">Professional cleaning solutions for every need</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-blue-100"
            >
              <div className="w-14 h-14 bg-[#1B7FD4] rounded-full flex items-center justify-center mb-4">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Target Market */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl mb-6 text-center text-[#1B7FD4]">We Serve</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg text-center">
              <Building2 className="w-10 h-10 text-[#1B7FD4] mx-auto mb-3" />
              <h4 className="text-lg mb-2">Office Spaces</h4>
              <p className="text-gray-600">Professional workspace cleaning</p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <Home className="w-10 h-10 text-[#1B7FD4] mx-auto mb-3" />
              <h4 className="text-lg mb-2">Apartments</h4>
              <p className="text-gray-600">1-3 bedroom apartments</p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <Package className="w-10 h-10 text-[#1B7FD4] mx-auto mb-3" />
              <h4 className="text-lg mb-2">Storage Spaces</h4>
              <p className="text-gray-600">Clean and organized storage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
