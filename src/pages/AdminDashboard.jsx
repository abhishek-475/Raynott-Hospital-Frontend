import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaUserMd,
  FaCalendarCheck,
  FaEnvelope,
  FaUsers,
  FaChartLine,
  FaCog,
  FaBell,
  FaSignOutAlt,
  FaHospital,
  FaStethoscope,
  FaProcedures,
  FaAmbulance,
  FaMoneyBillWave,
  FaBed
} from 'react-icons/fa';
import { authAPI, appointmentAPI, doctorsAPI, contactAPI, apiUtils } from '../services/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    totalMessages: 0,
    todayAppointments: 0,
    revenue: 0
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [recentDoctors, setRecentDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [updatingStatus, setUpdatingStatus] = useState(null); // Track which appointment is being updated
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    try {
      const userResponse = await authAPI.getMe();
      const user = userResponse.data.data || userResponse.data.user;
      
      if (user.role !== 'admin') {
        toast.error('Unauthorized access');
        navigate('/unauthorized');
        return;
      }
      
      setCurrentUser(user);
      await fetchDashboardData();
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Authentication failed');
      navigate('/auth');
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const [appointmentsRes, doctorsRes, contactsRes] = await Promise.all([
        appointmentAPI.getAll(),
        doctorsAPI.getAll(),
        contactAPI.getAll()
      ]);

      // Handle different API response structures safely
      let appointments = [];
      let doctors = [];
      let contacts = [];

      // Handle appointments response
      if (appointmentsRes.data) {
        if (Array.isArray(appointmentsRes.data)) {
          appointments = appointmentsRes.data;
        } else if (appointmentsRes.data.appointments && Array.isArray(appointmentsRes.data.appointments)) {
          appointments = appointmentsRes.data.appointments;
        } else if (appointmentsRes.data.data && Array.isArray(appointmentsRes.data.data)) {
          appointments = appointmentsRes.data.data;
        } else if (appointmentsRes.data.success && Array.isArray(appointmentsRes.data.data)) {
          appointments = appointmentsRes.data.data;
        }
      }

      // Handle doctors response
      if (doctorsRes.data) {
        if (Array.isArray(doctorsRes.data)) {
          doctors = doctorsRes.data;
        } else if (doctorsRes.data.doctors && Array.isArray(doctorsRes.data.doctors)) {
          doctors = doctorsRes.data.doctors;
        } else if (doctorsRes.data.data && Array.isArray(doctorsRes.data.data)) {
          doctors = doctorsRes.data.data;
        } else if (doctorsRes.data.success && Array.isArray(doctorsRes.data.data)) {
          doctors = doctorsRes.data.data;
        }
      }

      // Handle contacts response
      if (contactsRes.data) {
        if (Array.isArray(contactsRes.data)) {
          contacts = contactsRes.data;
        } else if (contactsRes.data.contacts && Array.isArray(contactsRes.data.contacts)) {
          contacts = contactsRes.data.contacts;
        } else if (contactsRes.data.data && Array.isArray(contactsRes.data.data)) {
          contacts = contactsRes.data.data;
        } else if (contactsRes.data.success && Array.isArray(contactsRes.data.data)) {
          contacts = contactsRes.data.data;
        }
      }

      // Ensure we have arrays before using array methods
      if (!Array.isArray(appointments)) {
        console.warn('Appointments is not an array:', appointments);
        appointments = [];
      }
      if (!Array.isArray(doctors)) {
        console.warn('Doctors is not an array:', doctors);
        doctors = [];
      }
      if (!Array.isArray(contacts)) {
        console.warn('Contacts is not an array:', contacts);
        contacts = [];
      }

      // Calculate stats safely
      const today = new Date().toISOString().split('T')[0];
      const todayApps = Array.isArray(appointments) ? appointments.filter(app => 
        app.appointmentDate === today
      ) : [];

      const pendingApps = Array.isArray(appointments) ? appointments.filter(app => 
        app.status === 'pending'
      ) : [];

      setStats({
        totalDoctors: Array.isArray(doctors) ? doctors.length : 0,
        totalAppointments: Array.isArray(appointments) ? appointments.length : 0,
        pendingAppointments: pendingApps.length,
        totalMessages: Array.isArray(contacts) ? contacts.length : 0,
        todayAppointments: todayApps.length,
        revenue: todayApps.length * 500 // Sample revenue calculation
      });

      // Recent appointments (last 5)
      setRecentAppointments(Array.isArray(appointments) ? appointments.slice(0, 5) : []);
      
      // Recent doctors (last 3)
      setRecentDoctors(Array.isArray(doctors) ? doctors.slice(0, 3) : []);

    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
  setUpdatingStatus(appointmentId);
  
  try {
    console.log('Updating appointment:', appointmentId, 'to status:', newStatus);
    
    // Validate status value
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed', 'rescheduled'];
    if (!validStatuses.includes(newStatus.toLowerCase())) {
      toast.error(`Invalid status: ${newStatus}. Must be one of: ${validStatuses.join(', ')}`);
      return;
    }
    
    const response = await appointmentAPI.updateStatus(appointmentId, newStatus.toLowerCase());
    
    if (response.data.success) {
      toast.success(`Appointment status updated to ${newStatus}`);
      await fetchDashboardData();
    } else {
      throw new Error(response.data.error || 'Failed to update status');
    }
  } catch (error) {
    console.error('Error updating appointment:', error);
    
    // Enhanced error logging
    console.log('Full error object:', error);
    console.log('Error response data:', error.response?.data);
    
    let errorMessage = 'Failed to update appointment status';
    
    if (error.response) {
      const serverError = error.response.data;
      errorMessage = serverError.error || serverError.message || `Server error: ${error.response.status}`;
      
      // Log detailed server response
      console.log('Server error response:', serverError);
    } else if (error.request) {
      errorMessage = 'No response from server. Please check your connection.';
    } else {
      errorMessage = error.message || 'Unknown error occurred';
    }
    
    toast.error(errorMessage);
  } finally {
    setUpdatingStatus(null);
  }
};

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <FaHospital className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">Raynott Hospital Management</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <FaBell className="text-xl" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{currentUser?.name}</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaUserMd className="text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                  <FaChartLine className="text-lg" />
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
                  <span className="font-medium">Appointments</span>
                </button>

                <button
                  onClick={() => setActiveTab('doctors')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'doctors'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaUserMd className="text-lg" />
                  <span className="font-medium">Doctors</span>
                </button>

                <button
                  onClick={() => setActiveTab('messages')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'messages'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaEnvelope className="text-lg" />
                  <span className="font-medium">Messages</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <FaCog className="text-lg" />
                  <span className="font-medium">Settings</span>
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
            {activeTab === 'overview' && <OverviewTab stats={stats} recentAppointments={recentAppointments} recentDoctors={recentDoctors} />}
            {activeTab === 'appointments' && <AppointmentsTab appointments={recentAppointments} onUpdateStatus={updateAppointmentStatus} updatingStatus={updatingStatus} />}
            {activeTab === 'doctors' && <DoctorsTab doctors={recentDoctors} />}
            {activeTab === 'messages' && <MessagesTab />}
            {activeTab === 'settings' && <SettingsTab />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ stats, recentAppointments, recentDoctors }) => {
  const statCards = [
    {
      title: 'Total Doctors',
      value: stats.totalDoctors,
      icon: FaUserMd,
      color: 'blue',
      change: '+2 this month'
    },
    {
      title: 'Total Appointments',
      value: stats.totalAppointments,
      icon: FaCalendarCheck,
      color: 'green',
      change: '+12% from last month'
    },
    {
      title: 'Pending Appointments',
      value: stats.pendingAppointments,
      icon: FaProcedures,
      color: 'yellow',
      change: 'Needs attention'
    },
    {
      title: "Today's Revenue",
      value: `₹${stats.revenue}`,
      icon: FaMoneyBillWave,
      color: 'purple',
      change: '+8% from yesterday'
    }
  ];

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
                <p className={`text-xs mt-2 ${
                  stat.color === 'yellow' ? 'text-yellow-600' : 
                  stat.color === 'red' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {stat.change}
                </p>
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

      {/* Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Appointments</h3>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No appointments found</p>
            ) : (
              recentAppointments.map((appointment) => (
                <div key={appointment._id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{appointment.patientName}</p>
                    <p className="text-sm text-gray-500">{appointment.doctor} • {appointment.appointmentDate}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Doctors */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Doctors</h3>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentDoctors.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No doctors found</p>
            ) : (
              recentDoctors.map((doctor) => (
                <div key={doctor._id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaUserMd className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{doctor.name}</p>
                    <p className="text-sm text-gray-500">{doctor.specialization}</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                    {doctor.department}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
            <FaUserMd className="text-blue-600 text-xl mb-2" />
            <span className="text-sm font-medium text-gray-900">Add Doctor</span>
          </button>
          
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
            <FaCalendarCheck className="text-green-600 text-xl mb-2" />
            <span className="text-sm font-medium text-gray-900">Manage Appointments</span>
          </button>
          
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
            <FaEnvelope className="text-purple-600 text-xl mb-2" />
            <span className="text-sm font-medium text-gray-900">View Messages</span>
          </button>
          
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors">
            <FaCog className="text-gray-600 text-xl mb-2" />
            <span className="text-sm font-medium text-gray-900">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Appointments Tab Component
const AppointmentsTab = ({ appointments, onUpdateStatus, updatingStatus }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-900">Appointment Management</h2>
        <p className="text-gray-600 mt-1">Manage and update patient appointments</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Patient
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Doctor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date & Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                  No appointments found
                </td>
              </tr>
            ) : (
              appointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{appointment.patientName}</div>
                      <div className="text-sm text-gray-500">{appointment.patientEmail}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{appointment.doctor}</div>
                    <div className="text-sm text-gray-500">{appointment.department}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{appointment.appointmentDate}</div>
                    <div className="text-sm text-gray-500">{appointment.appointmentTime}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <select
                      value={appointment.status}
                      onChange={(e) => onUpdateStatus(appointment._id, e.target.value)}
                      disabled={updatingStatus === appointment._id}
                      className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
                    </select>
                    {updatingStatus === appointment._id && (
                      <div className="inline-block ml-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Doctors Tab Component
const DoctorsTab = ({ doctors }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Doctor Management</h2>
          <p className="text-gray-600 mt-1">Manage hospital doctors and specialists</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Add New Doctor
        </button>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <FaUserMd className="text-4xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No doctors found</p>
            </div>
          ) : (
            doctors.map((doctor) => (
              <div key={doctor._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaUserMd className="text-blue-600 text-lg" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                    <p className="text-sm text-blue-600">{doctor.specialization}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-medium">Department:</span> {doctor.department}</p>
                  <p><span className="font-medium">Experience:</span> {doctor.experience}</p>
                  <p><span className="font-medium">Education:</span> {doctor.education}</p>
                </div>
                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                    Edit
                  </button>
                  <button className="flex-1 bg-red-600 text-white py-2 px-3 rounded text-sm hover:bg-red-700 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Messages Tab Component
const MessagesTab = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-900">Contact Messages</h2>
        <p className="text-gray-600 mt-1">Manage patient inquiries and messages</p>
      </div>
      <div className="p-6 text-center text-gray-500">
        <FaEnvelope className="text-4xl text-gray-300 mx-auto mb-4" />
        <p>No messages yet. Contact form submissions will appear here.</p>
      </div>
    </div>
  );
};

// Settings Tab Component
const SettingsTab = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-900">System Settings</h2>
        <p className="text-gray-600 mt-1">Manage hospital system preferences</p>
      </div>
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hospital Name</label>
            <input
              type="text"
              defaultValue="Raynott Multi Speciality Hospital"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
            <input
              type="text"
              defaultValue="+91 98765 43210"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Hospital Address</label>
          <textarea
            rows="3"
            defaultValue="123 Medical Street, Healthcare District, Mumbai, Maharashtra - 400001"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;