import { Building2, Home, Package, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const pricingPlans = [
  {
    icon: Building2,
    title: "Office Spaces",
    price: "R150-R300",
    unit: "per hour",
    description: "Professional office cleaning tailored to your business needs.",
    features: [
      "Flexible scheduling",
      "Eco-friendly products",
      "Trained staff",
      "Regular or one-time service",
    ],
  },
  {
    icon: Home,
    title: "Apartments",
    price: "R800-R2000",
    unit: "1-3 bedrooms",
    description: "Comprehensive apartment cleaning for a fresh, clean home.",
    features: [
      "Deep cleaning included",
      "Kitchen & bathroom focus",
      "Dusting & vacuuming",
      "Same-day availability",
    ],
    featured: true,
  },
  {
    icon: Package,
    title: "Storage Spaces",
    price: "R300-R800",
    unit: "per space",
    description: "Clean and organize your storage areas efficiently.",
    features: [
      "Dust removal",
      "Floor cleaning",
      "Organization assistance",
      "Quick turnaround",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4 text-gray-900">Transparent Pricing</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Affordable rates with no hidden fees. Quality cleaning that fits your budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <Card
                key={index}
                className={`relative ${
                  plan.featured
                    ? "border-2 border-primary shadow-xl scale-105"
                    : "border-2 border-gray-100 hover:border-primary/30"
                } transition-all duration-300`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{plan.title}</CardTitle>
                  <div className="mt-4">
                    <div className="text-3xl text-primary">{plan.price}</div>
                    <div className="text-sm text-gray-500">{plan.unit}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {plan.description}
                  </CardDescription>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Move-in/Move-out Packages */}
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-primary/20 bg-accent">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Move-In / Move-Out Packages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl text-primary mb-2">R1500-R3500</div>
                <p className="text-gray-600 mb-6">
                  Comprehensive cleaning packages perfect for tenants and landlords
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">End-of-tenancy deep clean</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Carpet & window cleaning</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Kitchen & appliances</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Bathroom sanitization</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600">
            <span className="text-primary">Special discounts</span> available for referrals and repeat clients
          </p>
        </div>
      </div>
    </section>
  );
}
