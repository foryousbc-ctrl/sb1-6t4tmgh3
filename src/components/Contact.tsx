import React from 'react';
import { Phone, Mail, MapPin, Clock, Truck } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Truck className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold">Contact RK Logistic</h2>
            </div>
            
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-teal-400" />
              <div>
                <div className="font-semibold">Address</div>
                <div className="text-gray-300">Durgapur, WB</div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-8">
              Ready to ship? Get in touch with our team for personalized transport solutions 
              and competitive pricing for your cargo needs.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-teal-400" />
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-gray-300">8910085349</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-teal-400" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-gray-300">info@rklogistic.com</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-teal-400" />
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-gray-300">1234 Transport Ave, Logistics City, LC 12345</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-teal-400" />
                <div>
                  <div className="font-semibold">Business Hours</div>
                  <div className="text-gray-300">Mon-Fri: 6:00 AM - 8:00 PM</div>
                  <div className="text-gray-300">Sat-Sun: 8:00 AM - 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            © 2025 RK Logistic. All rights reserved. | Professional transport services nationwide.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;