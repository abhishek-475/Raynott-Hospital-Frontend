import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaCalendarCheck, 
  FaUser, 
  FaHistory, 
  FaFileMedical, 
  FaClock,
  FaStethoscope,
  FaHospital,
  FaSignOutAlt
} from 'react-icons/fa';
import { appointmentAPI, authAPI, apiUtils } from '../services/api';

const PatientDashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    try {
      const userResponse = await authAPI.getMe();
      const user = userResponse.data.data || userResponse.data.user;
      
      if (!user) {
        navigate('/login');
        return;
      }
      
      setCurrentUser(user);
      await fetchPatientData(user.email);
    } catch (error) {
      console.error('Error fetching patient data:', error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientData = async (email) => {
    try {
      const response = await appointmentAPI.getByEmail(email);
      
      // Handle different API response structures
      let appointmentsData = [];
      
      if (response.data && Array.isArray(response.data)) {
        // If response.data is directly an array
        appointmentsData = response.data;
      } else if (response.data && response.data.appointments) {
        // If response.data has appointments property
        appointmentsData = response.data.appointments;
      } else if (response.data && response.data.data) {
        // If response.data has data property
        appointmentsData = response.data.data;
      } else if (response.data) {
        // If response.data exists but structure is unknown
        appointmentsData = response.data;
      }
      
      // Ensure appointmentsData is an array
      if (!Array.isArray(appointmentsData)) {
        console.warn('Appointments data is not an array:', appointmentsData);
        appointmentsData = [];
      }
      
      setAppointments(appointmentsData);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setAppointments([]); // Set empty array on error
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    navigate('/');
  };

  const getAppointmentStats = () => {
    // Ensure appointments is an array before using filter
    if (!Array.isArray(appointments)) {
      return { total: 0, confirmed: 0, pending: 0, completed: 0 };
    }
    
    const total = appointments.length;
    const confirmed = appointments.filter(a => a.status === 'confirmed').length;
    const pending = appointments.filter(a => a.status === 'pending').length;
    const completed = appointments.filter(a => a.status === 'completed').length;

    return { total, confirmed, pending, completed };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = getAppointmentStats();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, {currentUser?.name}!
              </h1>
              <p className="text-gray-600">
                Manage your healthcare appointments and medical information.
              </p>
            </div>
            <div className="mt-4 lg:mt-0 flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Patient ID</p>
                <p className="font-medium text-gray-900">
                  {currentUser?._id ? `PT${currentUser._id.slice(-6)}` : 'PT000000'}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <FaUser className="text-blue-600 text-xl" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaHospital className="text-lg" />
                  <span className="font-medium">Overview</span>
                </button>

                <button
                  onClick={() => setActiveTab('appointments')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'appointments'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaCalendarCheck className="text-lg" />
                  <span className="font-medium">My Appointments</span>
                </button>

                <button
                  onClick={() => setActiveTab('medical')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'medical'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaFileMedical className="text-lg" />
                  <span className="font-medium">Medical Records</span>
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'profile'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaUser className="text-lg" />
                  <span className="font-medium">Profile</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors"
                >
                  <FaSignOutAlt className="text-lg" />
                  <span className="font-medium">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && <OverviewTab stats={stats} appointments={appointments} />}
            {activeTab === 'appointments' && <AppointmentsTab appointments={appointments} />}
            {activeTab === 'medical' && <MedicalRecordsTab />}
            {activeTab === 'profile' && <ProfileTab user={currentUser} />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ stats, appointments }) => {
  const statCards = [
    {
      title: 'Total Appointments',
      value: stats.total,
      icon: FaCalendarCheck,
      color: 'blue',
      description: 'All time appointments'
    },
    {
      title: 'Confirmed',
      value: stats.confirmed,
      icon: FaStethoscope,
      color: 'green',
      description: 'Upcoming visits'
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: FaClock,
      color: 'yellow',
      description: 'Waiting for confirmation'
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: FaHistory,
      color: 'purple',
      description: 'Past appointments'
    }
  ];

  // Ensure appointments is an array for the slice operation
  const recentAppointments = Array.isArray(appointments) ? appointments.slice(0, 3) : [];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-2">{stat.description}</p>
              </div>
              <div className={`p-3 rounded-lg ${
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'green' ? 'bg-green-100' :
                stat.color === 'yellow' ? 'bg-yellow-100' : 'bg-purple-100'
              }`}>
                <stat.icon className={`text-2xl ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'yellow' ? 'text-yellow-600' : 'text-purple-600'
                }`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/appointment"
            className="flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-center"
          >
            <FaCalendarCheck className="text-blue-600 text-2xl mb-3" />
            <span className="font-medium text-gray-900">Book Appointment</span>
            <span className="text-sm text-gray-600 mt-1">Schedule a new visit</span>
          </Link>
          
          <Link
            to="/doctors"
            className="flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-center"
          >
            <FaStethoscope className="text-green-600 text-2xl mb-3" />
            <span className="font-medium text-gray-900">Find Doctors</span>
            <span className="text-sm text-gray-600 mt-1">Browse specialists</span>
          </Link>
          
          <div className="flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-center">
            <FaFileMedical className="text-purple-600 text-2xl mb-3" />
            <span className="font-medium text-gray-900">Health Records</span>
            <span className="text-sm text-gray-600 mt-1">View medical history</span>
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Appointments</h3>
          <button 
            onClick={() => window.location.href = '/patient/dashboard?tab=appointments'}
            className="text-blue-600 text-sm font-medium hover:text-blue-700"
          >
            View all
          </button>
        </div>
        {recentAppointments.length === 0 ? (
          <div className="text-center py-8">
            <FaCalendarCheck className="text-4xl text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No appointments found.</p>
            <Link 
              to="/doctors" 
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Find a doctor and book your first appointment
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recentAppointments.map((appointment) => (
              <div key={appointment._id || appointment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FaStethoscope className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{appointment.doctor || 'Unknown Doctor'}</h4>
                    <p className="text-sm text-gray-500">
                      {appointment.appointmentDate || 'No date'} at {appointment.appointmentTime || 'No time'}
                    </p>
                    <p className="text-sm text-gray-500">{appointment.department || 'General'}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {appointment.status || 'unknown'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Appointments Tab Component
const AppointmentsTab = ({ appointments }) => {
  // Ensure appointments is an array
  const safeAppointments = Array.isArray(appointments) ? appointments : [];

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">My Appointments</h2>
          <p className="text-gray-600 mt-1">Manage and view your appointments</p>
        </div>
        <Link
          to="/appointment"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Book New Appointment
        </Link>
      </div>
      
      {safeAppointments.length === 0 ? (
        <div className="p-8 text-center">
          <FaCalendarCheck className="text-4xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments yet</h3>
          <p className="text-gray-600 mb-6">Book your first appointment with our specialist doctors.</p>
          <Link
            to="/doctors"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Find a Doctor
          </Link>
        </div>
      ) : (
        <div className="p-6">
          <div className="space-y-4">
            {safeAppointments.map((appointment) => (
              <div key={appointment._id || appointment.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FaStethoscope className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{appointment.doctor || 'Unknown Doctor'}</h3>
                        <p className="text-blue-600">{appointment.department || 'General'}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Date:</span> {appointment.appointmentDate || 'Not scheduled'}
                      </div>
                      <div>
                        <span className="font-medium">Time:</span> {appointment.appointmentTime || 'Not scheduled'}
                      </div>
                      <div>
                        <span className="font-medium">Patient:</span> {appointment.patientName || 'Unknown'}
                      </div>
                      <div>
                        <span className="font-medium">Phone:</span> {appointment.patientPhone || 'Not provided'}
                      </div>
                    </div>
                    
                    {appointment.message && (
                      <div className="mt-3">
                        <span className="font-medium text-sm">Notes:</span>
                        <p className="text-sm text-gray-600 mt-1">{appointment.message}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col items-end space-y-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {appointment.status || 'unknown'}
                    </span>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Reschedule
                    </button>
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Medical Records Tab Component
const MedicalRecordsTab = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-900">Medical Records</h2>
        <p className="text-gray-600 mt-1">Your health information and medical history</p>
      </div>
      <div className="p-8 text-center">
        <FaFileMedical className="text-4xl text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No medical records available</h3>
        <p className="text-gray-600">Your medical records will appear here after your appointments.</p>
      </div>
    </div>
  );
};

// Profile Tab Component
const ProfileTab = ({ user }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
        <p className="text-gray-600 mt-1">Manage your personal information</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={user?.name || ''}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              value={user?.email || ''}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              value={user?.phone || 'Not provided'}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Patient ID</label>
            <input
              type="text"
              value={user?._id ? `PT${user._id.slice(-6)}` : 'PT000000'}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center">
            <FaUser className="text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-blue-800">
                For security reasons, profile updates require verification at the hospital reception.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;