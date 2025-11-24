import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaUserMd,
  FaStethoscope,
  FaGraduationCap,
  FaAward,
  FaSearch,
  FaFilter,
  FaCalendarCheck,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart,
  FaStar
} from 'react-icons/fa';
import { doctorsAPI, apiUtils } from '../services/api';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [doctors, selectedDepartment, searchTerm]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await doctorsAPI.getAll();
      
      // Handle different response structures
      if (response.data.success && response.data.doctors) {
        setDoctors(response.data.doctors);
      } else if (Array.isArray(response.data)) {
        setDoctors(response.data);
      } else {
        setDoctors(response.data.doctors || response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      const errorData = apiUtils.handleError(error);
      setError(errorData.error);
      // Fallback to sample data if API fails
      setDoctors(sampleDoctors);
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = doctors;

    if (selectedDepartment !== 'All') {
      filtered = filtered.filter(doctor => 
        doctor.department === selectedDepartment
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.department?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredDoctors(filtered);
  };

  const handleBookAppointment = (doctor) => {
    navigate('/appointment', { 
      state: { 
        selectedDoctor: doctor.name,
        selectedDepartment: doctor.department
      }
    });
  };

const handleViewProfile = (doctor) => {
  navigate(`/doctors/${doctor._id}`, { 
    state: { doctor }  // Make sure doctor data is passed
  });
};

  const departments = [
    'All',
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Dermatology',
    'Surgery',
    'Emergency',
    'Gastroenterology',
    'Oncology',
    'Psychiatry',
    'Urology'
  ];

  // Enhanced sample data for fallback
  const sampleDoctors = [
    {
      _id: '1',
      name: 'Dr. Rajesh Sharma',
      specialization: 'Senior Cardiologist',
      department: 'Cardiology',
      experience: '15 years',
      education: 'DM Cardiology - AIIMS Delhi',
      bio: 'Expert in interventional cardiology with 15+ years of experience. Specialized in angioplasty and heart failure management.',
      image: null,
      availability: ['Monday 9AM-5PM', 'Wednesday 9AM-5PM', 'Friday 9AM-1PM'],
      rating: 4.8
    },
    {
      _id: '2',
      name: 'Dr. Priya Patel',
      specialization: 'Neurologist',
      department: 'Neurology',
      experience: '12 years',
      education: 'DM Neurology - NIMHANS Bangalore',
      bio: 'Specialized in stroke management, epilepsy, and neurological disorders. Expert in neuroimaging and EMG.',
      image: null,
      availability: ['Tuesday 9AM-5PM', 'Thursday 9AM-5PM', 'Saturday 9AM-1PM'],
      rating: 4.7
    },
    {
      _id: '3',
      name: 'Dr. Amit Kumar',
      specialization: 'Orthopedic Surgeon',
      department: 'Orthopedics',
      experience: '10 years',
      education: 'MS Orthopedics - JJ Hospital Mumbai',
      bio: 'Expert in joint replacement, arthroscopic surgeries, and sports medicine. Performed 1000+ successful surgeries.',
      image: null,
      availability: ['Monday 10AM-6PM', 'Wednesday 10AM-6PM', 'Friday 10AM-2PM'],
      rating: 4.9
    },
    {
      _id: '4',
      name: 'Dr. Sunita Reddy',
      specialization: 'Pediatrician',
      department: 'Pediatrics',
      experience: '8 years',
      education: 'MD Pediatrics - CMC Vellore',
      bio: 'Specialized in child healthcare, vaccination, and developmental pediatrics. Gentle and caring approach with children.',
      image: null,
      availability: ['Monday to Friday 9AM-4PM', 'Saturday 9AM-12PM'],
      rating: 4.8
    },
    {
      _id: '5',
      name: 'Dr. Anjali Mehta',
      specialization: 'Dermatologist',
      department: 'Dermatology',
      experience: '11 years',
      education: 'MD Dermatology - KEM Hospital Mumbai',
      bio: 'Expert in cosmetic dermatology, laser treatments, and skin disorders. Advanced training in dermatosurgery.',
      image: null,
      availability: ['Tuesday 10AM-6PM', 'Thursday 10AM-6PM', 'Saturday 10AM-2PM'],
      rating: 4.6
    },
    {
      _id: '6',
      name: 'Dr. Vikram Singh',
      specialization: 'General Surgeon',
      department: 'Surgery',
      experience: '14 years',
      education: 'MS General Surgery - AIIMS Delhi',
      bio: 'Specialized in laparoscopic and minimally invasive surgeries. Expert in gastrointestinal and emergency surgeries.',
      image: null,
      availability: ['Monday 8AM-4PM', 'Wednesday 8AM-4PM', 'Friday 8AM-12PM'],
      rating: 4.7
    }
  ];

  const getDepartmentColor = (department) => {
    const colors = {
      Cardiology: 'bg-red-50 text-red-700 border-red-200',
      Neurology: 'bg-blue-50 text-blue-700 border-blue-200',
      Orthopedics: 'bg-green-50 text-green-700 border-green-200',
      Pediatrics: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      Dermatology: 'bg-purple-50 text-purple-700 border-purple-200',
      Surgery: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      Emergency: 'bg-orange-50 text-orange-700 border-orange-200',
      Gastroenterology: 'bg-teal-50 text-teal-700 border-teal-200',
      Oncology: 'bg-pink-50 text-pink-700 border-pink-200',
      Psychiatry: 'bg-gray-50 text-gray-700 border-gray-200',
      Urology: 'bg-cyan-50 text-cyan-700 border-cyan-200'
    };
    return colors[department] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  const getDoctorImage = (doctor) => {
    if (doctor.image) {
      return doctor.image;
    }
    // Generate placeholder image based on doctor's name
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=0D8ABC&color=fff&size=200`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading our medical experts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Medical Experts</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            Highly qualified and experienced healthcare professionals dedicated to providing 
            exceptional medical care with compassion and expertise.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 bg-blue-50 border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-900">{doctors.length}+</div>
              <div className="text-gray-600 text-sm">Expert Doctors</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-900">{departments.length - 1}+</div>
              <div className="text-gray-600 text-sm">Medical Specialities</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-900">25+</div>
              <div className="text-gray-600 text-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-900">24/7</div>
              <div className="text-gray-600 text-sm">Emergency Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <FaHeart className="text-yellow-600 mr-3" />
              <div>
                <p className="text-yellow-800 text-sm">{error}</p>
                <p className="text-yellow-700 text-xs mt-1">Showing sample data for demonstration.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search Section */}
      <section className="py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Department Filter */}
            <div className="flex items-center space-x-4">
              <FaFilter className="text-gray-400" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors by name, specialization, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="text-gray-600 text-sm bg-white px-3 py-1 rounded-full border">
              {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-12">
              <FaUserMd className="text-4xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filter options.</p>
              <button 
                onClick={() => {
                  setSelectedDepartment('All');
                  setSearchTerm('');
                }}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map((doctor) => (
                <div key={doctor._id} className="bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 hover:border-blue-200">
                  {/* Doctor Header with Image */}
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-start space-x-4">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <img 
                          src={getDoctorImage(doctor)} 
                          alt={doctor.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                        <div className="w-full h-full bg-blue-100 rounded-full flex items-center justify-center hidden">
                          <FaUserMd className="text-2xl text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">{doctor.name}</h3>
                        <p className="text-blue-600 font-semibold text-sm mb-2">{doctor.specialization}</p>
                        <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getDepartmentColor(doctor.department)}`}>
                          {doctor.department}
                        </div>
                        {doctor.rating && (
                          <div className="flex items-center mt-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <FaStar 
                                  key={i}
                                  className={`text-sm ${
                                    i < Math.floor(doctor.rating) 
                                      ? 'text-yellow-400' 
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-gray-600 text-sm ml-1">{doctor.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Doctor Details */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <FaAward className="text-blue-600 mr-3 flex-shrink-0" />
                      <span className="font-medium">{doctor.experience}</span>
                    </div>
                    
                    <div className="flex items-start text-sm text-gray-600">
                      <FaGraduationCap className="text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{doctor.education}</span>
                    </div>

                    {doctor.bio && (
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                        {doctor.bio}
                      </p>
                    )}

                    {doctor.availability && (
                      <div className="pt-2">
                        <p className="text-xs text-gray-500 font-medium mb-1">Availability:</p>
                        <div className="flex flex-wrap gap-1">
                          {doctor.availability.slice(0, 2).map((slot, index) => (
                            <span key={index} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                              {slot}
                            </span>
                          ))}
                          {doctor.availability.length > 2 && (
                            <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded">
                              +{doctor.availability.length - 2} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => handleBookAppointment(doctor)}
                        className="bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors text-center flex items-center justify-center flex-1"
                      >
                        <FaCalendarCheck className="mr-2" />
                        Book Appointment
                      </button>
                      <button 
                        onClick={() => handleViewProfile(doctor)}
                        className="border border-blue-600 text-blue-600 px-4 py-3 rounded-lg text-sm font-semibold hover:bg-blue-600 hover:text-white transition-colors text-center flex items-center justify-center flex-1"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Departments Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Medical Departments</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services across all major medical specialties with state-of-the-art facilities
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {departments.filter(dept => dept !== 'All').map((department) => {
              const doctorCount = doctors.filter(d => d.department === department).length;
              return (
                <div key={department} className="bg-white p-4 rounded-lg border text-center hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
                    <FaStethoscope className="text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{department}</div>
                  <div className="text-blue-600 text-xs font-medium">
                    {doctorCount} doctor{doctorCount !== 1 ? 's' : ''}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Consult Our Experts?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Book an appointment with our specialist doctors for comprehensive medical care and personalized treatment plans.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/appointment" 
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center text-lg"
            >
              <FaCalendarCheck className="mr-3" />
              Book Appointment Now
            </Link>
            <a 
              href="tel:+912212345678"
              className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors flex items-center justify-center text-lg"
            >
              <FaPhone className="mr-3" />
              Emergency: +91 22 1234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Doctors;