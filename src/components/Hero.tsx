import React from 'react';
import { ArrowRight, Shield, Clock, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Professional Transport Services You Can Trust
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              From local deliveries to long-haul freight, RK Logistic provides reliable, 
              efficient, and secure transportation solutions for your business needs.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-teal-300" />
                <span className="text-sm">Insured Cargo</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-teal-300" />
                <span className="text-sm">On-Time Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-teal-300" />
                <span className="text-sm">GPS Tracking</span>
              </div>
            </div>
            
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors duration-200">
              <span>Book Transport Now</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Professional transport truck" 
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold text-blue-700">500+</div>
              <div className="text-sm text-gray-600">Successful Deliveries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;