import { useState } from 'react';
import { Phone, Facebook, MapPin, Mail } from 'lucide-react';
import { sendQuoteEmail } from '../services/emailService';

type FormState = {
  from_name:  string;
  from_email: string;
  phone:      string;
  service:    string;
  message:    string;
};

const EMPTY_FORM: FormState = {
  from_name:  '',
  from_email: '',
  phone:      '',
  service:    '',
  message:    '',
};

export function TidyworksContact() {
  const [form, setForm]       = useState<FormState>(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [status, setStatus]   = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setStatus('idle');
    try {
      await sendQuoteEmail(form);
      setStatus('success');
      setForm(EMPTY_FORM);
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-[#1B7FD4]">Get In Touch</h2>
          <p className="text-lg text-gray-600">Ready for a spotless space? Contact us today!</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl mb-6 text-[#1B7FD4]">Contact Information</h3>
              
              <div className="space-y-4">
                <a 
                  href="tel:0818909981" 
                  className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#1B7FD4] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Call us now</p>
                    <p className="text-xl text-gray-800">0818909981</p>
                  </div>
                </a>

                <a 
                  href="mailto:tidyworks@tidyworks.co.za" 
                  className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#1B7FD4] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email us</p>
                    <p className="text-lg text-gray-800">tidyworks@tidyworks.co.za</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                  <div className="w-12 h-12 bg-[#1B7FD4] rounded-full flex items-center justify-center">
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
              <h3 className="text-2xl mb-6 text-[#1B7FD4]">Request a Quote</h3>
              
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    name="from_name"
                    value={form.from_name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B7FD4] focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="from_email"
                    value={form.from_email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B7FD4] focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B7FD4] focus:border-transparent"
                  />
                </div>
                <div>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B7FD4] focus:border-transparent bg-white"
                  >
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
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your cleaning needs..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B7FD4] focus:border-transparent"
                  ></textarea>
                </div>

                {status === 'success' && (
                  <p className="text-green-600 text-sm text-center">
                    ✅ Quote request sent! We'll be in touch shortly.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center">
                    ❌ Something went wrong. Please try again or call us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-[#1B7FD4] text-white py-3 rounded-lg hover:bg-[#1569B8] transition-colors shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? 'Sending…' : 'Get Free Quote'}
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