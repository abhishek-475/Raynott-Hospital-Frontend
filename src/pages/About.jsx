import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeart, 
  FaUserMd, 
  FaAward, 
  FaStethoscope,
  FaClock,
  FaShieldAlt,
  FaStar,
  FaMapMarkerAlt,
  FaPhone
} from 'react-icons/fa';
import { doctorsAPI } from '../services/api';

const About = () => {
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

  // Hospital data that could come from backend
  const hospitalData = {
    name: "Raynott Hospital",
    established: "1999",
    description: "A leading multi-speciality healthcare institution committed to excellence in medical care.",
    vision: "To be the most trusted healthcare provider in the region, recognized for clinical excellence and compassionate care.",
    mission: "To provide comprehensive, accessible healthcare services using advanced technology and experienced medical professionals."
  };

  const stats = [
    { number: `${doctorsCount}+`, label: 'Expert Doctors', icon: <FaUserMd className="text-2xl text-blue-600" /> },
    { number: '25+', label: 'Years Experience', icon: <FaClock className="text-2xl text-green-600" /> },
    { number: '50,000+', label: 'Patients Treated', icon: <FaHeart className="text-2xl text-red-600" /> },
    { number: '24/7', label: 'Emergency Care', icon: <FaStethoscope className="text-2xl text-purple-600" /> }
  ];

  const values = [
    {
      icon: <FaHeart className="text-2xl text-red-600" />,
      title: 'Compassionate Care',
      description: 'Patient-centered approach with empathy and respect.'
    },
    {
      icon: <FaAward className="text-2xl text-blue-600" />,
      title: 'Clinical Excellence',
      description: 'Highest standards of medical care and continuous improvement.'
    },
    {
      icon: <FaShieldAlt className="text-2xl text-green-600" />,
      title: 'Patient Safety',
      description: 'Comprehensive safety protocols and quality assurance.'
    },
    {
      icon: <FaStar className="text-2xl text-purple-600" />,
      title: 'Integrity',
      description: 'Transparent and ethical medical practices.'
    }
  ];

  const milestones = [
    { year: '1999', event: 'Hospital Foundation' },
    { year: '2005', event: 'Multi-Speciality Expansion' },
    { year: '2012', event: 'NABH Accreditation' },
    { year: '2018', event: 'Cardiac Center Launch' },
    { year: '2023', event: 'Digital Health Integration' }
  ];

  const departments = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Dermatology',
    'Surgery',
    'Emergency Care',
    'Intensive Care'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About {hospitalData.name}</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            For over 25 years, we have been delivering exceptional healthcare with compassion 
            and cutting-edge medical technology.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Healthcare Journey</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Established in {hospitalData.established}, {hospitalData.name} has evolved 
                  from a modest clinic into a premier multi-speciality healthcare institution. 
                  Our growth is driven by a commitment to medical excellence and patient-centric care.
                </p>
                <p>
                  We believe in holistic healthcare that addresses both medical needs and 
                  emotional well-being. Our approach combines advanced technology with 
                  compassionate care to achieve the best outcomes.
                </p>
                <p>
                  As a NABH accredited facility, we maintain the highest standards of 
                  quality and patient safety, earning the trust of families across the region.
                </p>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/doctors" 
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
                >
                  Meet Our Team
                </Link>
                <Link 
                  to="/services" 
                  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors text-center"
                >
                  Our Services
                </Link>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Vision & Mission</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                    <FaStar className="mr-3 text-blue-600" />
                    Our Vision
                  </h4>
                  <p className="text-gray-700">
                    {hospitalData.vision}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                    <FaHeart className="mr-3 text-blue-600" />
                    Our Mission
                  </h4>
                  <p className="text-gray-700">
                    {hospitalData.mission}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Achievements</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-lg border">
                <div className="flex justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Specialities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white p-4 rounded-lg border text-center">
                <div className="text-blue-600 font-semibold">{dept}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Journey</h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-semibold text-gray-900">{milestone.event}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaAward className="text-4xl text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">NABH Accredited Hospital</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Committed to the highest standards of patient safety and quality healthcare.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-lg border">
              <h4 className="font-semibold text-gray-900 mb-2">Quality Standards</h4>
              <p className="text-gray-600 text-sm">Rigorous protocols and procedures</p>
            </div>
            <div className="bg-white p-6 rounded-lg border">
              <h4 className="font-semibold text-gray-900 mb-2">Patient Safety</h4>
              <p className="text-gray-600 text-sm">Comprehensive safety measures</p>
            </div>
            <div className="bg-white p-6 rounded-lg border">
              <h4 className="font-semibold text-gray-900 mb-2">Continuous Improvement</h4>
              <p className="text-gray-600 text-sm">Regular quality enhancements</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Quality Healthcare</h2>
          <p className="text-blue-100 mb-8">
            Join our community of satisfied patients and experience medical excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/appointment" 
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Book Appointment
            </Link>
            <Link 
              to="/contact" 
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;