import { Shield, Users, Calendar, Leaf, Award, BadgeCheck } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Eco-Friendly Solutions',
    description: 'We use environmentally safe cleaning products that are safe for your family and pets.',
  },
  {
    icon: Award,
    title: '100% Satisfaction Guarantee',
    description: 'If you\'re not completely satisfied, we\'ll come back and make it right at no extra cost.',
  },
  {
    icon: Users,
    title: 'Trained & Background-Checked Staff',
    description: 'All our cleaners are professionally trained and thoroughly vetted for your peace of mind.',
  },
  {
    icon: Calendar,
    title: 'Flexible Scheduling',
    description: 'We work around your schedule with convenient booking times that fit your needs.',
  },
  {
    icon: Shield,
    title: 'Fully Insured',
    description: 'Comprehensive liability and equipment insurance protects against damages or accidents.',
  },
  {
    icon: BadgeCheck,
    title: 'Trust & Reliability',
    description: 'Building lasting relationships through consistent, dependable service in South Africa.',
  },
];

export function TidyworksWhyChooseUs() {
  return (
    <section id="why-us" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-[#1B7FD4]">Why Choose Tidyworks?</h2>
          <p className="text-lg text-gray-600">Your trusted cleaning partner in South Africa</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-blue-50 transition-colors"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#1B7FD4] to-[#1569B8] rounded-full flex items-center justify-center mb-4 shadow-lg">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Insurance Notice */}
        <div className="mt-16 bg-gradient-to-r from-[#1B7FD4] to-[#4CB848] text-white rounded-2xl p-8 shadow-xl">
          <div className="text-center max-w-3xl mx-auto">
            <Shield className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl mb-4">Comprehensive Insurance Coverage</h3>
            <p className="text-lg leading-relaxed opacity-95">
              We carry full liability insurance to protect against any damages or accidents, 
              plus equipment and staff insurance for comprehensive coverage. Your property and 
              peace of mind are our top priorities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
