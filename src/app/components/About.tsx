import { Shield, Users, Calendar, Award, Leaf, ThumbsUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const features = [
  {
    icon: Users,
    title: "Trained & Vetted Staff",
    description: "All our cleaners are background-checked and professionally trained.",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "We work around your schedule with convenient booking options.",
  },
  {
    icon: Award,
    title: "100% Satisfaction Guarantee",
    description: "We're not happy unless you're happy. Guaranteed quality service.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Solutions",
    description: "Safe, sustainable cleaning products that protect you and the environment.",
  },
  {
    icon: Shield,
    title: "Fully Insured",
    description: "Comprehensive liability and equipment insurance for your peace of mind.",
  },
  {
    icon: ThumbsUp,
    title: "Trusted & Reliable",
    description: "Building long-term relationships based on trust and exceptional service.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Mission Statement */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl mb-6 text-gray-900">Why Choose Tidyworks?</h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-gray-600 mb-4">
                At Tidyworks, we deliver exceptional cleaning services with eco-friendly solutions, 
                ensuring spotless spaces and peace of mind for our clients.
              </p>
              <p className="text-lg text-gray-600">
                We're building a culture of trust, reliability, and sustainability across South Africa.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg mb-2 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Insurance Info */}
          <div className="bg-accent rounded-2xl p-8 md:p-12 text-center">
            <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl mb-4 text-gray-900">Comprehensive Insurance Coverage</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We carry full liability insurance to protect against damages or accidents, 
              plus equipment and staff insurance for comprehensive coverage. Your property and 
              peace of mind are our top priorities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
