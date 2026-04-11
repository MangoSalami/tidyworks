import { Building2, Home, Package, KeyRound } from 'lucide-react';

const pricingPlans = [
  {
    icon: Building2,
    title: 'Office Spaces',
    price: 'R150-R300',
    unit: 'per hour',
    description: 'Professional office cleaning services',
    features: [
      'Flexible scheduling',
      'Eco-friendly products',
      'Trained staff',
      'Quality guaranteed',
    ],
  },
  {
    icon: Home,
    title: 'Apartments',
    price: 'R800-R2000',
    unit: 'per cleaning',
    description: '1-3 bedroom apartments',
    features: [
      'Deep cleaning',
      'All rooms covered',
      'Bathroom & kitchen',
      'Same-day availability',
    ],
  },
  {
    icon: KeyRound,
    title: 'Move-In/Move-Out',
    price: 'R1500-R3500',
    unit: 'per package',
    description: 'End-of-tenancy cleaning',
    features: [
      'Complete deep clean',
      'Deposit back guarantee',
      'All fixtures cleaned',
      'Inspection ready',
    ],
    featured: true,
  },
  {
    icon: Package,
    title: 'Storage Spaces',
    price: 'R300-R800',
    unit: 'per space',
    description: 'Storage and garage cleaning',
    features: [
      'Dust removal',
      'Floor cleaning',
      'Organization help',
      'Quick turnaround',
    ],
  },
];

export function TidyworksPricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-[#1B7FD4]">Transparent Pricing</h2>
          <p className="text-lg text-gray-600">Affordable rates with no hidden fees</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl shadow-lg p-6 ${
                plan.featured ? 'ring-2 ring-[#1B7FD4] relative' : ''
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4CB848] text-white px-4 py-1 rounded-full text-sm">
                  Popular
                </div>
              )}
              
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <plan.icon className="w-6 h-6 text-[#1B7FD4]" />
              </div>
              
              <h3 className="text-xl mb-2 text-gray-800">{plan.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
              
              <div className="mb-4">
                <span className="text-3xl text-[#1B7FD4]">{plan.price}</span>
                <span className="text-gray-600 text-sm ml-2">{plan.unit}</span>
              </div>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-[#4CB848] mt-1">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contact" 
                className={`block text-center py-2 px-4 rounded-lg transition-colors ${
                  plan.featured 
                    ? 'bg-[#1B7FD4] text-white hover:bg-[#1569B8]' 
                    : 'bg-blue-50 text-[#1B7FD4] hover:bg-blue-100'
                }`}
              >
                Get Quote
              </a>
            </div>
          ))}
        </div>

        {/* Special Offers */}
        <div className="mt-12 bg-white rounded-xl p-8 shadow-md">
          <h3 className="text-2xl mb-4 text-center text-[#1B7FD4]">Special Discounts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-lg mb-2">💝 Referral Discount</p>
              <p className="text-gray-600">Get special rates when you refer a friend</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-lg mb-2">🔄 Repeat Client Discount</p>
              <p className="text-gray-600">Loyalty rewards for regular customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
