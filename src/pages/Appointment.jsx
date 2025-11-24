import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI, doctorsAPI, authAPI, apiUtils } from '../services/api';
import { 
  FaCalendarCheck,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUserMd,
  FaStethoscope,
  FaClock,
  FaMapMarkerAlt,
  FaExclamationTriangle
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const Appointment = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    doctor: '',
    department: '',
    appointmentDate: '',
    appointmentTime: '',
    message: ''
  });
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingDoctors, setFetchingDoctors] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    try {
      const token = apiUtils.getToken();
      if (!token) {
        toast.error('Please login to book an appointment');
        navigate('/auth');
        return;
      }

      const userResponse = await authAPI.getMe();
      const user = userResponse.data.data || userResponse.data.user;
      
      if (!user) {
        toast.error('Please login to book an appointment');
        navigate('/auth');
        return;
      }

      setCurrentUser(user);
      
      // Pre-fill user data if available
      setFormData(prev => ({
        ...prev,
        patientName: user.name || '',
        patientEmail: user.email || '',
        patientPhone: user.phone || ''
      }));

      await fetchDoctorsAndDepartments();
    } catch (error) {
      console.error('Error checking auth:', error);
      toast.error('Please login to book an appointment');
      navigate('/auth');
    } finally {
      setCheckingAuth(false);
    }
  };

  const fetchDoctorsAndDepartments = async () => {
    try {
      setFetchingDoctors(true);
      const response = await doctorsAPI.getAll();
      if (response.data.success) {
        const doctorsData = response.data.doctors;
        setDoctors(doctorsData);
        
        // Extract unique departments from doctors
        const uniqueDepartments = [...new Set(doctorsData.map(doctor => doctor.department))];
        setDepartments(uniqueDepartments);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      // Fallback sample data
      setDoctors(sampleDoctors);
      setDepartments(['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology']);
      toast.error('Failed to load doctors list. Using sample data.');
    } finally {
      setFetchingDoctors(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // If department changes, reset doctor selection
    if (name === 'department') {
      setFormData(prev => ({
        ...prev,
        doctor: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if user is still authenticated
    const token = apiUtils.getToken();
    if (!token) {
      toast.error('Your session has expired. Please login again.');
      navigate('/auth');
      return;
    }

    setLoading(true);
    
    try {
      const response = await appointmentAPI.create(formData);
      if (response.data.success) {
        setSubmitted(true);
        setFormData({
          patientName: currentUser?.name || '',
          patientEmail: currentUser?.email || '',
          patientPhone: currentUser?.phone || '',
          doctor: '',
          department: '',
          appointmentDate: '',
          appointmentTime: '',
          message: ''
        });
        
        toast.success('Appointment booked successfully! We will contact you shortly.', {
          duration: 5000,
          icon: '✅'
        });
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      const errorMessage = error.response?.data?.error || 'Error booking appointment. Please try again.';
      toast.error(errorMessage, {
        duration: 4000
      });
    } finally {
      setLoading(false);
    }
  };

  // Get doctors filtered by selected department
  const filteredDoctors = formData.department 
    ? doctors.filter(doctor => doctor.department === formData.department)
    : [];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  // Sample data for fallback
  const sampleDoctors = [
    {
      _id: '1',
      name: 'Dr. Rajesh Sharma',
      specialization: 'Senior Cardiologist',
      department: 'Cardiology'
    },
    {
      _id: '2',
      name: 'Dr. Priya Patel',
      specialization: 'Neurologist',
      department: 'Neurology'
    },
    {
      _id: '3',
      name: 'Dr. Amit Kumar',
      specialization: 'Orthopedic Surgeon',
      department: 'Orthopedics'
    }
  ];

  const appointmentInfo = [
    {
      icon: <FaUserMd className="text-blue-600" />,
      title: 'Expert Doctors',
      description: 'Consult with experienced medical specialists'
    },
    {
      icon: <FaClock className="text-blue-600" />,
      title: 'Flexible Timing',
      description: 'Choose from convenient appointment slots'
    },
    {
      icon: <FaMapMarkerAlt className="text-blue-600" />,
      title: 'Easy Process',
      description: 'Simple online booking system'
    }
  ];

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white border rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendarCheck className="text-2xl text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Appointment Booked Successfully</h2>
            <p className="text-gray-600 mb-6">
              Thank you for booking an appointment with Raynott Hospital. We will contact you shortly to confirm your appointment details.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setSubmitted(false)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book Another Appointment
              </button>
              <a 
                href="/"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Book an Appointment</h1>
          <p className="text-xl text-blue-100">
            Schedule your consultation with our expert healthcare professionals
          </p>
          
          {/* User Welcome Message */}
          {currentUser && (
            <div className="mt-4 bg-blue-800 inline-flex items-center px-4 py-2 rounded-lg">
              <FaUser className="mr-2" />
              <span>Welcome, {currentUser.name}</span>
            </div>
          )}
        </div>
      </section>

      {/* Authentication Notice */}
      <div className="bg-green-50 border border-green-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center">
            <FaExclamationTriangle className="text-green-600 mr-2" />
            <p className="text-green-800 text-sm">
              You are logged in as <strong>{currentUser?.name}</strong>. Your information has been pre-filled.
            </p>
          </div>
        </div>
      </div>

      {/* Appointment Info */}
      <section className="py-8 bg-blue-50 border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {appointmentInfo.map((info, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  {info.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Appointment Details</h2>
            <p className="text-gray-600 mb-6">Fill in your details to schedule an appointment</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FaUser className="text-blue-600 mr-2" />
                  Patient Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="patientEmail"
                      value={formData.patientEmail}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="patientPhone"
                    value={formData.patientPhone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              {/* Medical Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FaStethoscope className="text-blue-600 mr-2" />
                  Medical Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Department *
                    </label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Doctor
                    </label>
                    <select
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleChange}
                      disabled={!formData.department || fetchingDoctors}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    >
                      <option value="">Select Doctor</option>
                      {filteredDoctors.map((doctor) => (
                        <option key={doctor._id} value={doctor.name}>
                          {doctor.name} - {doctor.specialization}
                        </option>
                      ))}
                    </select>
                    {!formData.department && (
                      <p className="text-gray-500 text-xs mt-1">Select a department first</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Appointment Schedule */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FaClock className="text-blue-600 mr-2" />
                  Appointment Schedule
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="appointmentDate"
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      name="appointmentTime"
                      value={formData.appointmentTime}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Time Slot</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Additional Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Any specific symptoms or concerns you'd like to mention..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <FaCalendarCheck className="mr-2" />
                {loading ? 'Booking Appointment...' : 'Book Appointment'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-gray-50 border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Before Your Visit</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Bring your previous medical records</li>
                <li>• Carry a valid ID proof</li>
                <li>• Arrive 15 minutes before your appointment</li>
                <li>• Bring your insurance details if applicable</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Need Help?</h3>
              <div className="space-y-3">
                <a href="tel:+912212345678" className="flex items-center text-blue-600 hover:text-blue-700">
                  <FaPhone className="mr-2" />
                  +91 22 1234 5678
                </a>
                <a href="mailto:appointments@raynotthospital.com" className="flex items-center text-blue-600 hover:text-blue-700">
                  <FaEnvelope className="mr-2" />
                  appointments@raynotthospital.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;