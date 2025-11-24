import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaAmbulance, 
  FaUserMd, 
  FaHeartbeat, 
  FaStethoscope,
  FaPhone,
  FaCalendarCheck,
  FaAward
} from 'react-icons/fa';
import { doctorsAPI, appointmentAPI } from '../services/api';

const Home = () => {
  const [doctorsCount, setDoctorsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorsCount();
  }, []);

  const fetchDoctorsCount = async () => {
    try {
      const response = await doctorsAPI.getAll();
      if (response.data.success) {
        setDoctorsCount(response.data.doctors.length);
      }
    } catch (error) {
      console.error('Error fetching doctors count:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      title: 'Expert Doctors',
      description: 'Team of highly qualified specialists with advanced training.',
      icon: <FaUserMd className="text-2xl text-blue-600" />
    },
    {
      title: '24/7 Emergency',
      description: 'Round-the-clock emergency care with rapid response.',
      icon: <FaAmbulance className="text-2xl text-red-600" />
    },
    {
      title: 'Advanced Care',
      description: 'Modern medical equipment and comprehensive treatments.',
      icon: <FaHeartbeat className="text-2xl text-green-600" />
    },
    {
      title: 'Multi-Speciality',
      description: 'Complete healthcare services across all specialties.',
      icon: <FaStethoscope className="text-2xl text-purple-600" />
    }
  ];

  const stats = [
    { number: `${doctorsCount}+`, label: 'Expert Doctors' },
    { number: '25+', label: 'Years Experience' },
    { number: '50,000+', label: 'Patients Treated' },
    { number: '24/7', label: 'Emergency Care' }
  ];

  const departments = [
    'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics',
    'Dermatology', 'Surgery', 'Emergency', 'ICU'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Quality Healthcare
              <span className="block text-blue-200">Made Accessible</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Raynott Multi Speciality Hospital - Delivering exceptional medical care 
              with compassion and advanced technology for over two decades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/appointment" 
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
              >
                <FaCalendarCheck className="mr-2" />
                Book Appointment
              </Link>
              <a 
                href="tel:+919876543210" 
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors flex items-center"
              >
                <FaPhone className="mr-2" />
                Emergency Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-blue-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trusted healthcare services with a commitment to excellence and patient well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Specialities</h2>
            <p className="text-gray-600">Comprehensive medical care across all major specialties</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-blue-600 font-semibold text-sm">{dept}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-16 bg-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <FaAward className="text-4xl mx-auto mb-4 text-red-200" />
            <h2 className="text-3xl font-bold mb-4">24/7 Emergency Care</h2>
            <p className="text-red-100 max-w-2xl mx-auto">
              Immediate medical attention with experienced emergency specialists and advanced life support systems.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 max-w-2xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Emergency Contact</h3>
              <div className="text-3xl font-bold text-red-900 mb-4">+91 98765 43210</div>
              <p className="text-gray-600 mb-6">Available round the clock</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:+919876543210" 
                  className="bg-red-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors flex items-center justify-center"
                >
                  <FaPhone className="mr-2" />
                  Call Now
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Your Health Journey Starts Here</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience compassionate care and medical excellence at Raynott Hospital.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/appointment" 
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Book Appointment
            </Link>
            <Link 
              to="/doctors" 
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
            >
              Our Doctors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;