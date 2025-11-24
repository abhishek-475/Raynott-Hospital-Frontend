import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaAmbulance,
  FaStethoscope,
  FaHeart,
  FaClock,
  FaShieldAlt
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // These could be fetched from backend in future
  const hospitalInfo = {
    name: "Raynott Hospital",
    tagline: "Multi Speciality Care",
    description: "Providing comprehensive healthcare services with excellence and compassion for over 25 years.",
    established: "1999"
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Appointment', path: '/appointment' },
    { name: 'Contact', path: '/contact' }
  ];

  const medicalServices = [
    'Cardiology',
    'Neurology', 
    'Orthopedics',
    'Pediatrics',
    'Dermatology',
    'Emergency Care',
    'ICU',
    'Surgery'
  ];

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="text-blue-600" />,
      text: '123 Healthcare Road, Medical Colony, Mumbai, Maharashtra 400001'
    },
    {
      icon: <FaPhone className="text-blue-600" />,
      text: '+91 22 1234 5678'
    },
    {
      icon: <FaAmbulance className="text-red-600" />,
      text: 'Emergency: +91 98765 43210'
    },
    {
      icon: <FaEnvelope className="text-blue-600" />,
      text: 'info@raynotthospital.com'
    }
  ];

  const accreditations = [
    {
      title: 'Working Hours',
      description: '24/7 Emergency & OPD',
      icon: <FaClock className="text-blue-600" />
    },
    {
      title: 'NABH Accredited',
      description: 'Quality Healthcare',
      icon: <FaShieldAlt className="text-blue-600" />
    },
    {
      title: 'Insurance Partners',
      description: 'Cashless Treatment',
      icon: <FaHeart className="text-blue-600" />
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Hospital Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <FaHeart className="text-white text-lg" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{hospitalInfo.name}</h3>
                <p className="text-blue-400 text-sm">{hospitalInfo.tagline}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              {hospitalInfo.description}
            </p>
            <div className="text-gray-400 text-sm">
              <p>Est. {hospitalInfo.established}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Medical Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Our Services</h4>
            <ul className="space-y-2">
              {medicalServices.map((service, index) => (
                <li key={index}>
                  <div className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                    <FaStethoscope className="text-blue-600 mr-2 text-xs" />
                    {service}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center mt-0.5">
                    {item.icon}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accreditations */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {accreditations.map((accreditation, index) => (
              <div key={index} className="flex items-center justify-center space-x-3">
                <div className="flex-shrink-0">
                  {accreditation.icon}
                </div>
                <div className="text-center md:text-left">
                  <h5 className="font-semibold text-white text-sm">{accreditation.title}</h5>
                  <p className="text-gray-400 text-xs">{accreditation.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-500 text-sm">
                &copy; {currentYear} {hospitalInfo.name}. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-6 text-gray-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;