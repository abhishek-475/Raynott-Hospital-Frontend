import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  FaUserMd,
  FaStethoscope,
  FaGraduationCap,
  FaAward,
  FaCalendarCheck,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaArrowLeft,
  FaHeart,
  FaUsers,
  FaCheckCircle,
  FaTrophy,
  FaMedal
} from 'react-icons/fa';
import { doctorsAPI, appointmentAPI } from '../services/api';

const DoctorProfile = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // Sample time slots (you can fetch this from API)
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  useEffect(() => {
    fetchDoctorProfile();
  }, [id]);

  const fetchDoctorProfile = async () => {
    try {
      setLoading(true);
      
      // Check if doctor data was passed via state
      if (location.state?.doctor) {
        setDoctor(location.state.doctor);
        setLoading(false);
        return;
      }

      // If not, fetch from API
      const response = await doctorsAPI.getById(id);
      if (response.data.success) {
        setDoctor(response.data.doctor || response.data.data);
      } else {
        throw new Error('Doctor not found');
      }
    } catch (error) {
      console.error('Error fetching doctor profile:', error);
      setError('Failed to load doctor profile. Please try again.');
      
      // Fallback to sample data for demonstration
      const sampleDoctors = [
        {
          _id: '1',
          name: 'Dr. Rajesh Sharma',
          specialization: 'Senior Cardiologist',
          department: 'Cardiology',
          experience: '15 years',
          education: 'DM Cardiology - AIIMS Delhi', // This is a string
          bio: 'Expert in interventional cardiology with 15+ years of experience. Specialized in angioplasty, bypass surgery, and heart failure management. Dr. Sharma has performed over 5000 successful cardiac procedures and is renowned for his expertise in complex coronary interventions.',
          detailedBio: `Dr. Rajesh Sharma is a renowned cardiologist with extensive experience in managing complex cardiac conditions. He completed his DM in Cardiology from the prestigious AIIMS Delhi and has been practicing for over 15 years.

          Specializations:
          • Interventional Cardiology
          • Angioplasty and Stenting
          • Heart Failure Management
          • Preventive Cardiology
          • Cardiac Rehabilitation

          Dr. Sharma has published numerous research papers in international journals and regularly conducts workshops for young cardiologists. He believes in a patient-centric approach and provides comprehensive cardiac care.`,
          image: null,
          availability: ['Monday 9AM-5PM', 'Wednesday 9AM-5PM', 'Friday 9AM-1PM', 'Saturday 10AM-2PM'],
          rating: 4.8,
          reviews: 127,
          consultationFee: '₹1500',
          languages: ['English', 'Hindi', 'Marathi'],
          awards: [
            'Best Cardiologist Award 2022',
            'Excellence in Cardiac Care 2021',
            'Young Achiever Award 2019'
          ],
          services: [
            'Coronary Angiography',
            'Angioplasty',
            'Pacemaker Implantation',
            'Echocardiography',
            'Stress Test',
            'Holter Monitoring'
          ],
          educationDetails: [ // Changed to array for the map function
            'DM Cardiology - AIIMS Delhi (2010)',
            'MD Medicine - Grant Medical College (2007)',
            'MBBS - Mumbai University (2004)'
          ],
          experienceDetails: [ // Changed to array for the map function
            'Senior Cardiologist - Raynott Hospital (2015-Present)',
            'Consultant Cardiologist - Apollo Hospital (2010-2015)',
            'Resident Doctor - AIIMS Delhi (2007-2010)'
          ]
        }
      ];
      
      const foundDoctor = sampleDoctors.find(d => d._id === id);
      if (foundDoctor) {
        setDoctor(foundDoctor);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time for your appointment.');
      return;
    }

    setBookingLoading(true);
    try {
      // Navigate to appointment page with pre-filled data
      navigate('/appointment', {
        state: {
          selectedDoctor: doctor.name,
          selectedDepartment: doctor.department,
          selectedDate: selectedDate,
          selectedTime: selectedTime
        }
      });
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Error booking appointment. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  const getDoctorImage = (doctor) => {
    if (doctor?.image) {
      return doctor.image;
    }
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor?.name || 'Doctor')}&background=0D8ABC&color=fff&size=300`;
  };

  const getNextAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      // Skip weekends (optional)
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }
    return dates;
  };

  // Helper function to safely handle arrays
  const getEducationArray = (doctor) => {
    if (!doctor) return [];
    if (Array.isArray(doctor.education)) return doctor.education;
    if (Array.isArray(doctor.educationDetails)) return doctor.educationDetails;
    if (typeof doctor.education === 'string') return [doctor.education];
    return [];
  };

  const getExperienceArray = (doctor) => {
    if (!doctor) return [];
    if (Array.isArray(doctor.experience)) return doctor.experience;
    if (Array.isArray(doctor.experienceDetails)) return doctor.experienceDetails;
    return [];
  };

  const getServicesArray = (doctor) => {
    if (!doctor) return [];
    if (Array.isArray(doctor.services)) return doctor.services;
    return [];
  };

  const getAwardsArray = (doctor) => {
    if (!doctor) return [];
    if (Array.isArray(doctor.awards)) return doctor.awards;
    return [];
  };

  const getLanguagesArray = (doctor) => {
    if (!doctor) return [];
    if (Array.isArray(doctor.languages)) return doctor.languages;
    return [];
  };

  const getAvailabilityArray = (doctor) => {
    if (!doctor) return [];
    if (Array.isArray(doctor.availability)) return doctor.availability;
    return ['Monday to Friday'];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading doctor profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !doctor) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <FaUserMd className="text-4xl text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Doctor Not Found</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link 
              to="/doctors"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Back to Doctors
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Doctor not found</h2>
          <Link 
            to="/doctors"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            View All Doctors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header with Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/doctors')}
            className="flex items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            <FaArrowLeft className="mr-2" />
            Back to Doctors
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Doctor Info & Booking */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Doctor Header Card */}
            <div className="bg-white border rounded-xl p-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Doctor Image */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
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
                      <FaUserMd className="text-3xl text-blue-600" />
                    </div>
                  </div>
                </div>

                {/* Doctor Basic Info */}
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                  <p className="text-xl text-blue-600 font-semibold mb-3">{doctor.specialization}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {doctor.department}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {doctor.experience}
                    </span>
                    {doctor.consultationFee && (
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                        Fee: {doctor.consultationFee}
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i}
                          className={`text-lg ${
                            i < Math.floor(doctor.rating || 4.5) 
                              ? 'text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 ml-2">
                      {doctor.rating || 4.5} ({doctor.reviews || 100}+ reviews)
                    </span>
                  </div>

                  {/* Languages */}
                  {getLanguagesArray(doctor).length > 0 && (
                    <div className="flex items-center text-sm text-gray-600">
                      <FaUsers className="mr-2 text-blue-600" />
                      <span>Speaks: {getLanguagesArray(doctor).join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Detailed Information Tabs */}
            <div className="bg-white border rounded-xl">
              {/* About Section */}
              <div className="p-6 border-b">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <FaUserMd className="mr-3 text-blue-600" />
                  About Dr. {doctor.name.split(' ').pop()}
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {doctor.detailedBio || doctor.bio || 'No detailed information available.'}
                </p>
              </div>

              {/* Education */}
              {getEducationArray(doctor).length > 0 && (
                <div className="p-6 border-b">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FaGraduationCap className="mr-3 text-blue-600" />
                    Education & Qualifications
                  </h2>
                  <ul className="space-y-3">
                    {getEducationArray(doctor).map((edu, index) => (
                      <li key={index} className="flex items-start">
                        <FaCheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Experience */}
              {getExperienceArray(doctor).length > 0 && (
                <div className="p-6 border-b">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FaAward className="mr-3 text-blue-600" />
                    Professional Experience
                  </h2>
                  <ul className="space-y-3">
                    {getExperienceArray(doctor).map((exp, index) => (
                      <li key={index} className="flex items-start">
                        <FaCheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Services */}
              {getServicesArray(doctor).length > 0 && (
                <div className="p-6 border-b">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FaStethoscope className="mr-3 text-blue-600" />
                    Specialized Services
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {getServicesArray(doctor).map((service, index) => (
                      <div key={index} className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Awards */}
              {getAwardsArray(doctor).length > 0 && (
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FaTrophy className="mr-3 text-blue-600" />
                    Awards & Recognition
                  </h2>
                  <ul className="space-y-3">
                    {getAwardsArray(doctor).map((award, index) => (
                      <li key={index} className="flex items-start">
                        <FaMedal className="text-yellow-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="lg:col-span-1">
            <div className="bg-white border rounded-xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                Book Appointment
              </h3>

              {/* Consultation Fee */}
              {doctor.consultationFee && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-center">
                  <p className="text-sm text-gray-600">Consultation Fee</p>
                  <p className="text-2xl font-bold text-blue-700">{doctor.consultationFee}</p>
                </div>
              )}

              {/* Availability */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <FaClock className="mr-2 text-blue-600" />
                  Available On
                </h4>
                <div className="space-y-2">
                  {getAvailabilityArray(doctor).map((slot, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {slot}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Booking Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Date
                  </label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a date</option>
                    {getNextAvailableDates().map(date => (
                      <option key={date} value={date}>
                        {new Date(date).toLocaleDateString('en-IN', { 
                          weekday: 'short', 
                          day: 'numeric', 
                          month: 'short' 
                        })}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Time
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a time</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleBookAppointment}
                  disabled={bookingLoading || !selectedDate || !selectedTime}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {bookingLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <FaCalendarCheck className="mr-2" />
                      Book Appointment
                    </>
                  )}
                </button>

                <div className="text-center text-xs text-gray-500 mt-4">
                  <p>✓ Instant confirmation</p>
                  <p>✓ No booking fees</p>
                  <p>✓ Free cancellation</p>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mt-6">
              <h3 className="font-semibold text-red-900 mb-3 flex items-center">
                <FaHeart className="mr-2" />
                Medical Emergency?
              </h3>
              <p className="text-red-700 text-sm mb-4">
                For urgent medical attention, contact our emergency department immediately.
              </p>
              <a 
                href="tel:+919876543210"
                className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
              >
                <FaPhone className="mr-2" />
                Emergency: +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;