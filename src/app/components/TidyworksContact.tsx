import { Phone, Facebook, MapPin, Mail } from 'lucide-react';

export function TidyworksContact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Note: Email functionality will be set up with backend later
    alert('Thank you for your quote request! We will contact you shortly at tidywork2660@gmail.com');
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-cyan-50 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-[#2BA9B8]">Get In Touch</h2>
          <p className="text-lg text-gray-600">Ready for a spotless space? Contact us today!</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl mb-6 text-[#2BA9B8]">Contact Information</h3>
              
              <div className="space-y-4">
                <a 
                  href="tel:0818909981" 
                  className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#2BA9B8] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Call us now</p>
                    <p className="text-xl text-gray-800">0818909981</p>
                  </div>
                </a>

                <a 
                  href="mailto:tidywork2660@gmail.com" 
                  className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#2BA9B8] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email us</p>
                    <p className="text-lg text-gray-800">tidywork2660@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg">
                  <div className="w-12 h-12 bg-[#2BA9B8] rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Serving</p>
                    <p className="text-xl text-gray-800">South Africa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div>
              <h3 className="text-2xl mb-6 text-[#2BA9B8]">Request a Quote</h3>
              
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2BA9B8] focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2BA9B8] focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2BA9B8] focus:border-transparent"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2BA9B8] focus:border-transparent bg-white">
                    <option value="">Select Service</option>
                    <option value="office">Office Cleaning</option>
                    <option value="apartment">Apartment Cleaning</option>
                    <option value="moveout">Move-In/Move-Out</option>
                    <option value="storage">Storage Space</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <textarea
                    placeholder="Tell us about your cleaning needs..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2BA9B8] focus:border-transparent"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#2BA9B8] text-white py-3 rounded-lg hover:bg-[#248a96] transition-colors shadow-lg"
                >
                  Get Free Quote
                </button>
              </form>
            </div>
          </div>

          {/* Social & Marketing */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-xl mb-4 text-center text-gray-800">Find Us Online</h3>
            <div className="flex justify-center gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span>Facebook</span>
              </a>
              <a 
                href="https://gumtree.co.za" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <span>Gumtree</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}