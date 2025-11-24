import axios from 'axios';

// Use Vite environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const NODE_ENV = import.meta.env.MODE || 'development';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log requests in development
    if (NODE_ENV === 'development') {
      console.log(` API Call: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
// In your API interceptor, add this to see the full request:
api.interceptors.response.use(
  (response) => {
    // Log successful responses in development
    if (NODE_ENV === 'development') {
      console.log(` API Success: ${response.config.url}`, response.data);
    }
    return response;
  },
  (error) => {
    // Log errors in development
    if (NODE_ENV === 'development') {
      console.error(` API Error: ${error.config?.url}`, {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
    }
    
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);


// Auth API calls
export const authAPI = {
  // Register new user
  register: (userData) => {
    const { name, email, password, phone, role } = userData;
    return api.post('/auth/register', {
      name,
      email,
      password,
      phone,
      role
    });
  },
  
  // Login user
  login: (credentials) => {
    const { email, password } = credentials;
    return api.post('/auth/login', {
      email,
      password
    });
  },
  
  // Get current user profile
  getMe: () => api.get('/auth/me'),
  
  // Logout (client-side only)
  logout: () => {
    localStorage.removeItem('authToken');
  }
};

// Appointment API calls
// Appointment API calls
export const appointmentAPI = {
  // Create new appointment
  create: (appointmentData) => {
    const {
      patientName,
      patientEmail,
      patientPhone,
      doctor,
      department,
      appointmentDate,
      appointmentTime,
      message
    } = appointmentData;
    
    return api.post('/appointments', {
      patientName,
      patientEmail,
      patientPhone,
      doctor,
      department,
      appointmentDate,
      appointmentTime,
      message
    });
  },
  
  // Get all appointments (admin only)
  getAll: () => api.get('/appointments'),
  
  // Get single appointment by ID (protected)
  getById: (id) => api.get(`/appointments/${id}`),
  
  // Update appointment status (admin only) - FIXED VERSION
  updateStatus: (id, status) => {
    // Convert status to backend-expected format (capital first letter)
    const formatStatus = (status) => {
      const statusMap = {
        'pending': 'Pending',
        'confirmed': 'Confirmed', 
        'cancelled': 'Cancelled',
        'completed': 'Completed'
      };
      return statusMap[status.toLowerCase()] || status;
    };
    
    const formattedStatus = formatStatus(status);
    
    console.log('📤 Sending status:', { 
      original: status, 
      formatted: formattedStatus 
    });
    
    return api.put(`/appointments/${id}/status`, { 
      status: formattedStatus 
    });
  },
  
  // Delete appointment (admin only)
  delete: (id) => api.delete(`/appointments/${id}`),
  
  // Get appointments by patient email (protected)
  getByEmail: (email) => api.get(`/appointments/email/${email}`)
};

// Doctors API calls
export const doctorsAPI = {
  // Get all doctors (public)
  getAll: () => api.get('/doctors'),
  
  // Get doctors by department (public)
  getByDepartment: (department) => api.get(`/doctors/department/${department}`),
  
  // Get single doctor by ID (public)
  getById: (id) => api.get(`/doctors/${id}`),
  
  // Create new doctor (admin only)
  create: (doctorData) => {
    const {
      name,
      specialization,
      department,
      experience,
      education,
      image,
      availability,
      bio
    } = doctorData;
    
    return api.post('/doctors', {
      name,
      specialization,
      department,
      experience,
      education,
      image,
      availability,
      bio
    });
  },
  
  // Update doctor (admin only)
  update: (id, doctorData) => {
    const {
      name,
      specialization,
      department,
      experience,
      education,
      image,
      availability,
      bio,
      isActive
    } = doctorData;
    
    return api.put(`/doctors/${id}`, {
      name,
      specialization,
      department,
      experience,
      education,
      image,
      availability,
      bio,
      isActive
    });
  },
  
  // Delete doctor (admin only)
  delete: (id) => api.delete(`/doctors/${id}`),
  
  // Add sample doctors (admin only)
  addSample: () => api.post('/doctors/sample')
};

// Contact API calls
export const contactAPI = {
  // Submit contact form (public)
  submit: (contactData) => {
    const { name, email, phone, subject, message } = contactData;
    return api.post('/contact', {
      name,
      email,
      phone,
      subject,
      message
    });
  },
  
  // Get all contact messages (admin only)
  getAll: () => api.get('/contact'),
  
  // Get contact message by ID (admin only)
  getById: (id) => api.get(`/contact/${id}`)
};

// Department API calls (if you add this route later)
export const departmentAPI = {
  // Get all departments
  getAll: () => api.get('/departments'),
  
  // Get department by ID
  getById: (id) => api.get(`/departments/${id}`)
};

// Utility functions
export const apiUtils = {
  // Handle API errors
  handleError: (error) => {
    if (error.response) {
      // Server responded with error status
      return {
        success: false,
        error: error.response.data.error || 'Something went wrong',
        status: error.response.status,
        data: error.response.data
      };
    } else if (error.request) {
      // Request made but no response received
      return {
        success: false,
        error: 'Network error. Please check your internet connection.',
        status: 0
      };
    } else {
      // Something else happened
      return {
        success: false,
        error: error.message,
        status: -1
      };
    }
  },
  
  // Success response formatter
  handleSuccess: (response) => {
    return {
      success: true,
      data: response.data,
      status: response.status
    };
  },
  
  // Check if server is reachable
  checkServerHealth: () => api.get('/'),
  
  // Get API base URL (useful for debugging)
  getBaseURL: () => API_BASE_URL,
  
  // Get current environment
  getEnvironment: () => NODE_ENV,
  
  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('authToken');
    return !!token;
  },
  
  // Get stored user token
  getToken: () => localStorage.getItem('authToken'),
  
  // Set auth token
  setToken: (token) => localStorage.setItem('authToken', token),
  
  // Remove auth token
  removeToken: () => localStorage.removeItem('authToken')
};

// Sample data for initial setup
export const sampleData = {
  doctors: [
    {
      name: "Dr. Sarah Johnson",
      specialization: "Cardiologist",
      department: "Cardiology",
      experience: "15 years",
      education: "MD, Cardiology - Harvard Medical School",
      availability: ["Monday 9AM-5PM", "Wednesday 9AM-5PM", "Friday 9AM-1PM"]
    },
    {
      name: "Dr. Michael Chen",
      specialization: "Neurologist",
      department: "Neurology",
      experience: "12 years",
      education: "MD, Neurology - Johns Hopkins University",
      availability: ["Tuesday 9AM-5PM", "Thursday 9AM-5PM", "Saturday 9AM-1PM"]
    },
    {
      name: "Dr. Emily Rodriguez",
      specialization: "Orthopedic Surgeon",
      department: "Orthopedics",
      experience: "10 years",
      education: "MD, Orthopedics - Stanford University",
      availability: ["Monday 10AM-6PM", "Wednesday 10AM-6PM", "Friday 10AM-2PM"]
    },
    {
      name: "Dr. James Wilson",
      specialization: "Pediatrician",
      department: "Pediatrics",
      experience: "8 years",
      education: "MD, Pediatrics - Boston Children's Hospital",
      availability: ["Monday to Friday 9AM-4PM", "Saturday 9AM-12PM"]
    },
    {
      name: "Dr. Priya Sharma",
      specialization: "Dermatologist",
      department: "Dermatology",
      experience: "11 years",
      education: "MD, Dermatology - Mayo Clinic",
      availability: ["Tuesday 10AM-6PM", "Thursday 10AM-6PM", "Saturday 10AM-2PM"]
    }
  ],
  
  departments: [
    "Cardiology",
    "Neurology", 
    "Orthopedics",
    "Pediatrics",
    "Dermatology",
    "Surgery",
    "Emergency",
    "ICU"
  ],
  
  appointmentTimes: [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", 
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM", "05:00 PM"
  ]
};

// Export default instance for custom requests
export default api;