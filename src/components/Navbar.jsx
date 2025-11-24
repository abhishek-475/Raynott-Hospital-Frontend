import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaHeart,
    FaPhone,
    FaBars,
    FaTimes,
    FaHome,
    FaInfoCircle,
    FaStethoscope,
    FaUserMd,
    FaCalendarAlt,
    FaEnvelope,
    FaAmbulance,
    FaUser,
    FaSignOutAlt,
    FaUserCircle,
    FaCog,
    FaTachometerAlt
} from 'react-icons/fa';
import { authAPI, apiUtils } from '../services/api';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            const token = apiUtils.getToken();
            if (token) {
                const response = await authAPI.getMe();
                setCurrentUser(response.data.data || response.data.user);
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            // Clear invalid token
            apiUtils.removeToken();
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        authAPI.logout();
        setCurrentUser(null);
        setIsUserMenuOpen(false);
        navigate('/');
        window.location.reload(); // Refresh to update state everywhere
    };

    // Base navigation links for all users
    const baseNavLinks = [
        { path: '/', label: 'Home', icon: <FaHome /> },
        { path: '/about', label: 'About', icon: <FaInfoCircle /> },
        { path: '/services', label: 'Services', icon: <FaStethoscope /> },
        { path: '/doctors', label: 'Doctors', icon: <FaUserMd /> },
        { path: '/contact', label: 'Contact', icon: <FaEnvelope /> }
    ];

    // Navigation links for logged-out users (includes appointment)
    const publicNavLinks = [
        ...baseNavLinks
        // Appointment is removed from main navigation for logged-in users

    ];

    // Navigation links for logged-in users (EXCLUDES appointment from main nav)
    const authenticatedNavLinks = [
        ...baseNavLinks,
        { path: '/appointment', label: 'Appointment', icon: <FaCalendarAlt /> }

    ];

    // Get the appropriate nav links based on authentication status
    const getNavLinks = () => {
        if (currentUser) {
            return authenticatedNavLinks;
        }
        return publicNavLinks;
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const toggleUserMenu = () => {
        setIsUserMenuOpen(!isUserMenuOpen);
    };

    const getUserDashboardPath = () => {
        if (!currentUser) return '/login';
        return currentUser.role === 'admin' ? '/admin/dashboard' : '/patient/dashboard';
    };

    const getUserDisplayName = () => {
        if (!currentUser) return '';
        return currentUser.name.split(' ')[0]; // First name only
    };

    const getDashboardLabel = () => {
        if (!currentUser) return 'Dashboard';
        return currentUser.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard';
    };

    return (
        <>
            {/* Top Emergency Bar */}
            <div className="bg-blue-800 text-white py-2 text-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center">
                                <FaPhone className="mr-2" />
                                <span>Emergency: +91 98765 43210</span>
                            </div>
                            <div className="hidden sm:flex items-center">
                                <span>OPD: +91 22 1234 5678</span>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center space-x-4 text-xs">
                            <span>24/7 Services</span>
                            <span>•</span>
                            <span>NABH Accredited</span>
                            {currentUser && (
                                <>
                                    <span>•</span>
                                    <span className="text-green-300">
                                        Welcome, {getUserDisplayName()}
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-3">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                <FaHeart className="text-lg text-white" />
                            </div>
                            <div>
                                <div className="text-xl font-semibold text-gray-900">Raynott Hospital</div>
                                <div className="text-xs text-gray-500">Multi Speciality Care</div>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {/* Main Navigation Links */}
                            {getNavLinks().map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === link.path
                                            ? 'text-blue-600 bg-blue-50'
                                            : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <span className="mr-2">{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}

                            {/* Dashboard Link for Logged-in Users */}
                            {currentUser && (
                                <Link
                                    to={getUserDashboardPath()}
                                    className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === getUserDashboardPath()
                                            ? 'text-green-600 bg-green-50'
                                            : 'text-green-700 hover:text-green-600 hover:bg-green-50'
                                        }`}
                                >
                                    <FaTachometerAlt className="mr-2" />
                                    {getDashboardLabel()}
                                </Link>
                            )}

                            {/* User Authentication Section */}
                            <div className="flex items-center space-x-2 ml-4">
                                {/* Emergency Button - Always visible */}
                                <Link
                                    to="/appointment"
                                    className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                                >
                                    <FaAmbulance className="mr-2" />
                                    Emergency
                                </Link>

                                {/* Login/User Menu */}
                                {loading ? (
                                    <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                                ) : currentUser ? (
                                    <div className="relative">
                                        <button
                                            onClick={toggleUserMenu}
                                            className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                                        >
                                            <FaUserCircle className="text-xl text-blue-600" />
                                            <span className="text-sm font-medium">{getUserDisplayName()}</span>
                                        </button>

                                        {/* User Dropdown Menu */}
                                        {isUserMenuOpen && (
                                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                                                <div className="px-4 py-2 border-b border-gray-100">
                                                    <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                                                    <p className="text-xs text-gray-500">{currentUser.email}</p>
                                                    <p className="text-xs text-blue-600 font-medium capitalize mt-1">
                                                        {currentUser.role}
                                                    </p>
                                                </div>

                                                <Link
                                                    to={getUserDashboardPath()}
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                                >
                                                    <FaTachometerAlt className="mr-3 text-gray-400" />
                                                    {getDashboardLabel()}
                                                </Link>

                                                <Link
                                                    to="/appointment"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                                >
                                                    <FaCalendarAlt className="mr-3 text-gray-400" />
                                                    Book Appointment
                                                </Link>

                                                {currentUser.role === 'admin' && (
                                                    <Link
                                                        to="/admin"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                                    >
                                                        <FaCog className="mr-3 text-gray-400" />
                                                        Admin Panel
                                                    </Link>
                                                )}

                                                <div className="border-t border-gray-200 my-1"></div>

                                                <button
                                                    onClick={handleLogout}
                                                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition-colors"
                                                >
                                                    <FaSignOutAlt className="mr-3" />
                                                    Sign Out
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        to="/auth"
                                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                                    >
                                        <FaUser className="mr-2" />
                                        Login
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="lg:hidden flex items-center space-x-3">
                            {/* Emergency Button (Mobile) - Always visible */}
                            <Link
                                to="/appointment"
                                className="flex items-center px-3 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700"
                            >
                                <FaAmbulance className="text-sm" />
                            </Link>

                            {/* User Icon (Mobile) */}
                            {!loading && currentUser && (
                                <button
                                    onClick={toggleUserMenu}
                                    className="flex items-center p-2 text-gray-600 hover:text-blue-600"
                                >
                                    <FaUserCircle className="text-xl" />
                                </button>
                            )}

                            {!loading && !currentUser && (
                                <Link
                                    to="/auth"
                                    className="flex items-center p-2 text-gray-600 hover:text-blue-600"
                                >
                                    <FaUser className="text-lg" />
                                </Link>
                            )}

                            <button
                                onClick={toggleMobileMenu}
                                className="p-2 text-gray-600 hover:text-gray-900"
                            >
                                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation Menu */}
                    {isMobileMenuOpen && (
                        <div className="lg:hidden border-t border-gray-200 bg-white">
                            <div className="px-2 py-3 space-y-1">
                                {/* Main Navigation Links */}
                                {getNavLinks().map((link) => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${location.pathname === link.path
                                                ? 'text-blue-600 bg-blue-50'
                                                : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span className="mr-3">{link.icon}</span>
                                        {link.label}
                                    </Link>
                                ))}

                                {/* Dashboard Link for Logged-in Users (Mobile) */}
                                {currentUser && (
                                    <Link
                                        to={getUserDashboardPath()}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${location.pathname === getUserDashboardPath()
                                                ? 'text-green-600 bg-green-50'
                                                : 'text-green-700 hover:text-green-600 hover:bg-green-50'
                                            }`}
                                    >
                                        <FaTachometerAlt className="mr-3" />
                                        {getDashboardLabel()}
                                    </Link>
                                )}

                                {/* Mobile Authentication Section */}
                                <div className="border-t border-gray-200 pt-2 mt-2">
                                    {currentUser ? (
                                        <>
                                            <div className="px-3 py-2 text-sm text-gray-500">
                                                Signed in as <span className="font-medium text-gray-900">{getUserDisplayName()}</span>
                                            </div>

                                            {/* Appointment link in mobile menu for logged-in users */}
                                            <Link
                                                to="/appointment"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
                                            >
                                                <FaCalendarAlt className="mr-3" />
                                                Book Appointment
                                            </Link>

                                            {currentUser.role === 'admin' && (
                                                <Link
                                                    to="/admin"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
                                                >
                                                    <FaCog className="mr-3" />
                                                    Admin Panel
                                                </Link>
                                            )}

                                            <button
                                                onClick={() => {
                                                    handleLogout();
                                                    setIsMobileMenuOpen(false);
                                                }}
                                                className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-gray-50 transition-colors"
                                            >
                                                <FaSignOutAlt className="mr-3" />
                                                Sign Out
                                            </button>
                                        </>
                                    ) : (
                                        <Link
                                            to="/auth"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center px-3 py-2 rounded-md text-base font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
                                        >
                                            <FaUser className="mr-3" />
                                            Login / Register
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Overlay for user dropdown */}
            {isUserMenuOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsUserMenuOpen(false)}
                ></div>
            )}
        </>
    );
};

export default Navbar;