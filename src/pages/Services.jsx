import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaChild,
  FaSkull,
  FaProcedures,
  FaAmbulance,
  FaUserInjured,
  FaClinicMedical,
  FaXRay,
  FaTeeth,
  FaEye,
  FaStethoscope,
  FaCalendarCheck,
  FaPhone
} from 'react-icons/fa';
import { doctorsAPI } from '../services/api';

const Services = () => {
  const [doctorsCount, setDoctorsCount] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorsByDepartment();
  }, []);

  const fetchDoctorsByDepartment = async () => {
    try {
      // This would be replaced with actual API calls for each department
      const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology', 'Surgery'];
      const counts = {};
      
      for (const dept of departments) {
        try {
          const response = await doctorsAPI.getByDepartment(dept);
          counts[dept] = response.data.doctors?.length || 0;
        } catch (error) {
          counts[dept] = 0;
        }
      }
      
      setDoctorsCount(counts);
    } catch (error) {
      console.error('Error fetching doctors count:', error);
    } finally {
      setLoading(false);
    }
  };

  // Services data that could come from backend
  const servicesData = {
    title: "Our Medical Services",
    description: "Comprehensive healthcare services delivered with expertise and compassion.",
    emergencyContact: "+91 98765 43210"
  };

  const mainServices = [
    {
      icon: <FaHeartbeat className="text-3xl text-red-600" />,
      title: "Cardiology",
      description: "Comprehensive heart care with advanced diagnostic and interventional procedures.",
      features: ["Echocardiography", "Angioplasty", "Bypass Surgery", "Cardiac Rehabilitation"],
      doctors: doctorsCount.Cardiology || 0,
      color: "bg-red-50 border-red-200"
    },
    {
      icon: <FaBrain className="text-3xl text-blue-600" />,
      title: "Neurology",
      description: "Expert care for brain and nervous system disorders with advanced treatments.",
      features: ["EEG & EMG", "Brain Surgery", "Stroke Care", "Epilepsy Treatment"],
      doctors: doctorsCount.Neurology || 0,
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: <FaBone className="text-3xl text-green-600" />,
      title: "Orthopedics",
      description: "Bone and joint care with modern surgical techniques and rehabilitation.",
      features: ["Joint Replacement", "Arthroscopy", "Fracture Care", "Sports Medicine"],
      doctors: doctorsCount.Orthopedics || 0,
      color: "bg-green-50 border-green-200"
    },
    {
      icon: <FaChild className="text-3xl text-yellow-600" />,
      title: "Pediatrics",
      description: "Specialized healthcare for children from infancy through adolescence.",
      features: ["Vaccinations", "Growth Monitoring", "Child Nutrition", "Neonatal Care"],
      doctors: doctorsCount.Pediatrics || 0,
      color: "bg-yellow-50 border-yellow-200"
    },
    {
      icon: <FaSkull className="text-3xl text-purple-600" />,
      title: "Dermatology",
      description: "Skin, hair, and nail treatments using latest dermatological advancements.",
      features: ["Skin Biopsy", "Laser Therapy", "Acne Treatment", "Cosmetic Procedures"],
      doctors: doctorsCount.Dermatology || 0,
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: <FaProcedures className="text-3xl text-indigo-600" />,
      title: "General Surgery",
      description: "Comprehensive surgical care for various medical conditions and emergencies.",
      features: ["Laparoscopic Surgery", "Trauma Care", "Gastrointestinal Surgery", "Minimal Access"],
      doctors: doctorsCount.Surgery || 0,
      color: "bg-indigo-50 border-indigo-200"
    }
  ];

  const supportServices = [
    {
      icon: <FaAmbulance className="text-2xl text-red-600" />,
      title: "24/7 Emergency",
      description: "Round-the-clock emergency care with rapid response teams."
    },
    {
      icon: <FaXRay className="text-2xl text-blue-600" />,
      title: "Diagnostic Imaging",
      description: "Advanced imaging services including MRI, CT Scan, and X-Ray."
    },
    {
      icon: <FaClinicMedical className="text-2xl text-green-600" />,
      title: "ICU & Critical Care",
      description: "Intensive care units with advanced monitoring and life support."
    },
    {
      icon: <FaUserInjured className="text-2xl text-purple-600" />,
      title: "Trauma Care",
      description: "Comprehensive trauma management with multidisciplinary approach."
    },
    {
      icon: <FaTeeth className="text-2xl text-yellow-600" />,
      title: "Dental Care",
      description: "Complete dental services including preventive and cosmetic dentistry."
    },
    {
      icon: <FaEye className="text-2xl text-indigo-600" />,
      title: "Eye Care",
      description: "Comprehensive ophthalmology services and vision care."
    }
  ];

  const stats = [
    { number: "25+", label: "Medical Specialities" },
    { number: "50+", label: "Expert Doctors" },
    { number: "24/7", label: "Emergency Services" },
    { number: "5000+", label: "Surgeries Per Year" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{servicesData.title}</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            {servicesData.description}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-blue-50 border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-blue-900 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Medical Specialities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services delivered by experienced specialists using advanced medical technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <div key={index} className={`border rounded-lg p-6 hover:shadow-md transition-shadow ${service.color}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {service.icon}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.doctors} Specialist{service.doctors !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <FaStethoscope className="text-blue-600 mr-2 text-xs" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <Link 
                  to={`/doctors?department=${service.title.toLowerCase()}`}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm inline-flex items-center"
                >
                  View Specialists →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Support Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Additional healthcare services to support comprehensive patient care and treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportServices.map((service, index) => (
              <div key={index} className="bg-white border rounded-lg p-6 hover:shadow-sm transition-shadow">
                <div className="flex items-center space-x-4 mb-4">
                  {service.icon}
                  <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services Banner */}
      <section className="py-16 bg-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaAmbulance className="text-4xl mx-auto mb-4 text-red-200" />
          <h2 className="text-3xl font-bold mb-4">24/7 Emergency Services</h2>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            Immediate medical attention with experienced emergency specialists and advanced life support systems.
          </p>
          <div className="bg-white rounded-lg p-6 max-w-md mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Emergency Contact</h3>
            <div className="text-2xl font-bold text-red-900 mb-4">{servicesData.emergencyContact}</div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={`tel:${servicesData.emergencyContact}`}
                className="bg-red-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors flex items-center justify-center"
              >
                <FaPhone className="mr-2" />
                Call Emergency
              </a>
              <Link 
                to="/contact"
                className="border border-red-900 text-red-900 px-6 py-3 rounded-lg font-semibold hover:bg-red-900 hover:text-white transition-colors flex items-center justify-center"
              >
                Get Directions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for Quality Healthcare?</h2>
          <p className="text-blue-100 mb-8">
            Book your appointment with our specialist doctors and experience comprehensive medical care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/appointment" 
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center"
            >
              <FaCalendarCheck className="mr-2" />
              Book Appointment
            </Link>
            <Link 
              to="/doctors" 
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
            >
              Find a Doctor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;