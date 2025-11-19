"use client";
import { useState, useEffect } from 'react';
import { MapPin, Clock, Shield, Star, ChevronRight, Car, Plane, Building2, Users } from 'lucide-react';
import ModalSearchForm from '@/components/transfers/pop-up/modal-searchForm';

export default function TransferPage() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

  const [activeService, setActiveService] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Airport Transfers",
      description: "Reliable pickup and drop-off services to all major airports",
      features: ["Flight tracking", "Meet & greet", "24/7 availability"]
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Hotel Transfers",
      description: "Comfortable transfers between hotels and any destination",
      features: ["Door-to-door service", "Luggage assistance", "Multiple stops"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Group Transportation",
      description: "Spacious vehicles for families and corporate groups",
      features: ["Up to 8 passengers", "Extra luggage space", "Professional drivers"]
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "City Transfers",
      description: "Point-to-point transportation across the city",
      features: ["Fixed pricing", "Quick booking", "Premium vehicles"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      rating: 5,
      text: "Exceptional service! The driver was waiting for me at arrivals with a sign. Very professional and comfortable ride to my hotel.",
      route: "Airport → Downtown Hotel"
    },
    {
      name: "James Chen",
      rating: 5,
      text: "Used them for our family vacation. The vehicle was immaculate and spacious enough for all our luggage. Highly recommend!",
      route: "Hotel → Resort Transfer"
    },
    {
      name: "Emma Rodriguez",
      rating: 5,
      text: "Best transfer service I've used. Punctual, professional, and great communication throughout. Will definitely book again.",
      route: "Business District → Airport"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-rose-50">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-purple-600 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("/images/transfers/hero.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat:'no-repeat',
            // transform: `translateY(${scrollY * 0.5}px)`
          }}
        //   style={{
        //     backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 0l30 30-30 30L0 30z\' fill=\'%23ffffff\' fill-opacity=\'0.1\'/%3E%3C/svg%3E")',
        //     transform: `translateY(${scrollY * 0.5}px)`
        //   }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Premium Transfer Services
              <span className="block text-purple-200 mt-2">Airport • Hotel • City</span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Experience seamless transportation with professional drivers, luxury vehicles, and unmatched reliability
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-all transform hover:scale-105 shadow-xl flex items-center gap-2"
               onClick={openModal}>
                Book Your Transfer
                <ChevronRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all">
                View Pricing
              </button>
            </div>
          </div>
            {/* Modal */}
      <ModalSearchForm 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />

          {/* Feature Pills */}
          <div className=" flex flex-wrap justify-center gap-4 mt-12">
            {[
              { icon: <Clock className="w-5 h-5" />, text: "24/7 Service" },
              { icon: <Shield className="w-5 h-5" />, text: "Fully Insured" },
              { icon: <Star className="w-5 h-5" />, text: "5-Star Rated" },
              { icon: <MapPin className="w-5 h-5" />, text: "Live Tracking" }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="bg-purple-400 text-white font-bold bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full flex items-center gap-2 animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {feature.icon}
                <span className="font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Transfer Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional transportation solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border-2 border-transparent hover:border-purple-300"
                onMouseEnter={() => setActiveService(idx)}
              >
                <div className="bg-gradient-to-br from-purple-500 to-rose-500 text-white w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-100 to-rose-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple, fast, and hassle-free booking process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Book Online",
                description: "Enter your pickup and destination details. Choose your vehicle type and preferred time.",
                color: "from-purple-500 to-rose-500"
              },
              {
                step: "02",
                title: "Get Confirmed",
                description: "Receive instant confirmation with driver details and vehicle information via email and SMS.",
                color: "from-rose-500 to-purple-600"
              },
              {
                step: "03",
                title: "Enjoy Your Ride",
                description: "Your driver will meet you at the designated location. Relax and enjoy a comfortable journey.",
                color: "from-purple-600 to-rose-600"
              }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all h-full">
                  <div className={`bg-gradient-to-r ${step.color} text-white text-3xl font-bold w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                    {step.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {step.description}
                  </p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-purple-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by thousands of satisfied travelers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-purple-500 text-purple-500" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-purple-600 text-sm flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4" />
                    {testimonial.route}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 via-rose-500 to-purple-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Book Your Transfer?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Experience premium transportation services with professional drivers and luxury vehicles
          </p>
          <button className="bg-white text-purple-600 px-12 py-5 rounded-full font-bold text-xl hover:bg-purple-50 transition-all transform hover:scale-105 shadow-2xl">
            Get Started Now
          </button>
          <p className="mt-6 text-purple-100">
            No hidden fees • Instant confirmation • 24/7 support
          </p>
        </div>
      </section>     

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}