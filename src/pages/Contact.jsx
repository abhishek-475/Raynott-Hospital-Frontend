import React, { useState } from 'react';
import { contactAPI } from '../services/api';
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaClock,
  FaAmbulance,
  FaCalendarCheck
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await contactAPI.submit(formData);
      if (response.data.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Contact data that could come from backend
  const contactData = {
    hospitalName: "Raynott Hospital",
    address: {
      line1: "123 Healthcare Road",
      line2: "Medical Colony, Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400053"
    },
    phones: {
      emergency: "+91 98765 43210",
      opd: "+91 22 1234 5678",
      general: "+91 22 1234 5679",
      ambulance: "108"
    },
    emails: {
      emergency: "emergency@raynotthospital.com",
      appointments: "appointments@raynotthospital.com",
      general: "info@raynotthospital.com"
    },
    hours: {
      emergency: "24/7",
      opd: "Monday - Saturday: 8:00 AM - 8:00 PM",
      pharmacy: "24/7"
    }
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="text-blue-600" />,
      title: 'Our Location',
      details: [
        contactData.hospitalName,
        contactData.address.line1,
        contactData.address.line2,
        `${contactData.address.city}, ${contactData.address.state} - ${contactData.address.pincode}`
      ],
      link: 'https://maps.google.com',
      linkText: 'Get Directions'
    },
    {
      icon: <FaPhone className="text-blue-600" />,
      title: 'Contact Numbers',
      details: [
        `Emergency: ${contactData.phones.emergency}`,
        `OPD: ${contactData.phones.opd}`,
        `General: ${contactData.phones.general}`,
        `Ambulance: ${contactData.phones.ambulance}`
      ],
      link: `tel:${contactData.phones.general.replace(/\s/g, '')}`,
      linkText: 'Call Now'
    },
    {
      icon: <FaEnvelope className="text-blue-600" />,
      title: 'Email Address',
      details: [
        `Emergency: ${contactData.emails.emergency}`,
        `Appointments: ${contactData.emails.appointments}`,
        `General: ${contactData.emails.general}`
      ],
      link: `mailto:${contactData.emails.general}`,
      linkText: 'Send Email'
    },
    {
      icon: <FaClock className="text-blue-600" />,
      title: 'Working Hours',
      details: [
        `Emergency: ${contactData.hours.emergency}`,
        `OPD: ${contactData.hours.opd}`,
        `Pharmacy: ${contactData.hours.pharmacy}`
      ],
      link: '/appointment',
      linkText: 'Book Appointment'
    }
  ];

  const emergencyContacts = [
    {
      type: 'Medical Emergency',
      number: contactData.phones.emergency,
      description: '24/7 Emergency Care'
    },
    {
      type: 'Ambulance Service',
      number: contactData.phones.ambulance,
      description: 'Free Ambulance'
    },
    {
      type: 'OPD Appointment',
      number: contactData.phones.opd,
      description: 'Schedule Consultation'
    }
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white border rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="text-2xl text-green-600">✓</div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully</h2>
            <p className="text-gray-600 mb-6">
              Thank you for contacting us. We have received your message and will respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setSubmitted(false)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Send Another Message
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100">
            Get in touch with our healthcare team for appointments, inquiries, or emergency care.
          </p>
        </div>
      </section>

      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-4 border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-3 md:mb-0">
              <FaAmbulance className="text-xl mr-3" />
              <div>
                <h3 className="font-semibold">Medical Emergency</h3>
                <p className="text-red-100 text-sm">24/7 Emergency Services</p>
              </div>
            </div>
            <a 
              href={`tel:${contactData.phones.emergency.replace(/\s/g, '')}`}
              className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-50 transition-colors flex items-center"
            >
              <FaPhone className="mr-2" />
              Call {contactData.phones.emergency}
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-600">
                Reach out to us through any of the following channels for healthcare services.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="border rounded-lg p-6 hover:shadow-sm transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-3">{info.title}</h3>
                      <div className="space-y-2 mb-4">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                        ))}
                      </div>
                      <a 
                        href={info.link}
                        className="text-blue-600 hover:text-blue-700 font-semibold text-sm inline-flex items-center"
                      >
                        {info.linkText} →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Contacts */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="font-semibold text-red-900 mb-4 flex items-center">
                <FaAmbulance className="mr-2" />
                Quick Contacts
              </h3>
              <div className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-red-800 text-sm">{contact.type}</p>
                      <p className="text-red-600 text-xs">{contact.description}</p>
                    </div>
                    <a 
                      href={`tel:${contact.number.replace(/\s/g, '')}`}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700 transition-colors"
                    >
                      {contact.number}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="border rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h2>
              <p className="text-gray-600 mb-6">
                Fill out the form below and our team will respond promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Message subject"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Please describe your inquiry..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Map Section */}
            <div className="mt-8 border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Location</h3>
              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-3xl text-blue-600 mx-auto mb-3" />
                  <p className="font-semibold text-gray-900">{contactData.hospitalName}</p>
                  <p className="text-gray-600 text-sm mt-1">
                    {contactData.address.line1}, {contactData.address.city}
                  </p>
                  <a 
                    href="https://maps.google.com"
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm mt-3 inline-block"
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Section */}
      <section className="bg-blue-50 border-t py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a 
              href="/appointment"
              className="bg-white border rounded-lg p-6 hover:shadow-sm transition-shadow block"
            >
              <FaCalendarCheck className="text-3xl text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Book Appointment</h3>
              <p className="text-gray-600 text-sm">Schedule a consultation with our specialists</p>
            </a>
            <a 
              href={`tel:${contactData.phones.emergency.replace(/\s/g, '')}`}
              className="bg-white border rounded-lg p-6 hover:shadow-sm transition-shadow block"
            >
              <FaAmbulance className="text-3xl text-red-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Emergency Care</h3>
              <p className="text-gray-600 text-sm">Immediate medical attention available 24/7</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;