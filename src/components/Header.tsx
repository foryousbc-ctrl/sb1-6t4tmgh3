import React from 'react';
import { Truck, Phone, Mail } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-700 p-2 rounded-lg">
              <Truck className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">RK Logistic</h1>
              <p className="text-sm text-gray-600">Reliable Transport Solutions</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-700">
              <Phone className="h-4 w-4" />
              <span className="text-sm">8910085349</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Mail className="h-4 w-4" />
              <span className="text-sm">info@rklogistic.com</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;