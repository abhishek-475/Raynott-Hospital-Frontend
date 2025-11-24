import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaAmbulance, 
  FaUserMd, 
  FaHeartbeat, 
  FaStethoscope,
  FaPhone,
  FaCalendarCheck,
  FaAward,
  FaClock,
  FaMapMarkerAlt,
  FaArrowRight,
  FaBrain,
  FaBaby,
  FaSkull,
  FaProcedures,
  FaHospital,
  FaUserFriends,
  FaStar
} from 'react-icons/fa';
import { doctorsAPI } from '../services/api';

const Home = () => {
  const [doctorsCount, setDoctorsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorsCount();
  }, []);

  const fetchDoctorsCount = async () => {
    try {
      const response = await doctorsAPI.getAll();
      const doctors = response.data.doctors || response.data.data || [];
      setDoctorsCount(doctors.length);
    } catch (error) {
      console.error('Error fetching doctors count:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      title: 'Expert Doctors',
      description: 'Team of highly qualified specialists with advanced training and years of experience.',
      icon: <FaUserMd className="text-2xl" />,
      color: 'blue'
    },
    {
      title: '24/7 Emergency',
      description: 'Round-the-clock emergency care with rapid response teams and advanced facilities.',
      icon: <FaAmbulance className="text-2xl" />,
      color: 'red'
    },
    {
      title: 'Advanced Care',
      description: 'State-of-the-art medical equipment and comprehensive treatment protocols.',
      icon: <FaHeartbeat className="text-2xl" />,
      color: 'green'
    },
    {
      title: 'Multi-Speciality',
      description: 'Complete healthcare services across all major medical specialties under one roof.',
      icon: <FaStethoscope className="text-2xl" />,
      color: 'purple'
    }
  ];

  const stats = [
    { number: `${doctorsCount}+`, label: 'Expert Doctors', icon: FaUserFriends },
    { number: '25', label: 'Years Experience', icon: FaAward },
    { number: '50K', label: 'Patients Treated', icon: FaUserMd },
    { number: '24/7', label: 'Emergency Care', icon: FaClock }
  ];

  const departments = [
    { name: 'Cardiology', icon: FaHeartbeat },
    { name: 'Neurology', icon: FaBrain },
    { name: 'Orthopedics', icon: FaProcedures },
    { name: 'Pediatrics', icon: FaBaby },
    { name: 'Dermatology', icon: FaStar },
    { name: 'Surgery', icon: FaStethoscope },
    { name: 'Emergency', icon: FaAmbulance },
    { name: 'ICU', icon: FaHospital }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600 border-blue-200',
      red: 'bg-red-50 text-red-600 border-red-200',
      green: 'bg-green-50 text-green-600 border-green-200',
      purple: 'bg-purple-50 text-purple-600 border-purple-200'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Exceptional Care
              <span className="block text-blue-200 mt-2">For Every Patient</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Raynott Multi Speciality Hospital - Delivering world-class medical care 
              with compassion, expertise, and cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/appointment" 
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
              >
                <FaCalendarCheck className="mr-3" />
                Book Appointment
              </Link>
              <a 
                href="tel:+919876543210" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center"
              >
                <FaPhone className="mr-3" />
                Emergency Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                  <stat.icon className="text-2xl text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Raynott Hospital</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We are committed to providing exceptional healthcare services with a focus on patient well-being and medical excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group hover:transform hover:-translate-y-2"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${getColorClasses(feature.color)} group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Medical Specialities</h2>
            <p className="text-gray-600 text-lg">Comprehensive healthcare services across all major specialties</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {departments.map((dept, index) => (
              <div 
                key={index} 
                className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center group hover:bg-blue-50 hover:border-blue-200 transition-all duration-300 cursor-pointer"
              >
                <dept.icon className="text-3xl text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-gray-900 font-semibold text-sm group-hover:text-blue-900 transition-colors">
                  {dept.name}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/departments" 
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
            >
              View All Departments
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-20 bg-gradient-to-r from-red-900 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="bg-red-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaAward className="text-3xl text-red-200" />
            </div>
            <h2 className="text-4xl font-bold mb-4">24/7 Emergency Care</h2>
            <p className="text-red-100 text-lg max-w-2xl mx-auto leading-relaxed">
              Immediate medical attention with experienced emergency specialists and advanced life support systems.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Emergency Contact</h3>
              <div className="text-4xl font-bold text-red-900 mb-4">+91 98765 43210</div>
              <p className="text-gray-600 mb-8">Available round the clock for immediate assistance</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:+919876543210" 
                  className="bg-red-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-800 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                >
                  <FaPhone className="mr-3" />
                  Call Now
                </a>
                <Link 
                  to="/contact" 
                  className="border-2 border-red-900 text-red-900 px-8 py-4 rounded-lg font-semibold hover:bg-red-900 hover:text-white transition-all duration-300 flex items-center justify-center"
                >
                  <FaMapMarkerAlt className="mr-3" />
                  Get Directions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-800 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Your Health Journey Starts Here</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience compassionate care and medical excellence at Raynott Hospital. 
            Your well-being is our highest priority.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/appointment" 
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FaCalendarCheck className="mr-3" />
              Book Appointment
            </Link>
            <Link 
              to="/doctors" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center justify-center"
            >
              <FaUserMd className="mr-3" />
              Meet Our Doctors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;