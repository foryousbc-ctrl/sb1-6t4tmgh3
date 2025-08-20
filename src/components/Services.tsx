import React from 'react';
import { Truck, Package, Clock, DollarSign } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Standard Freight",
      description: "Reliable transport for general cargo and commercial goods",
      features: ["Up to 26,000 lbs", "Standard delivery", "Basic tracking"],
      price: "From $2.50/mile",
      color: "bg-blue-100 text-blue-700"
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: "Express Delivery",
      description: "Priority shipping for time-sensitive deliveries",
      features: ["Same-day available", "Priority handling", "Real-time updates"],
      price: "From $4.00/mile",
      color: "bg-teal-100 text-teal-700"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Scheduled Routes",
      description: "Regular pickup and delivery on fixed schedules",
      features: ["Weekly/monthly", "Cost-effective", "Bulk discounts"],
      price: "Custom pricing",
      color: "bg-orange-100 text-orange-700"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Transport Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our range of professional transport solutions designed to meet your specific needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
              <div className={`w-16 h-16 ${service.color} rounded-lg flex items-center justify-center mb-4`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              
              <ul className="space-y-2 mb-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-center">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center text-green-600">
                  <DollarSign className="h-4 w-4" />
                  <span className="font-semibold">{service.price}</span>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  Select Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;