import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Search, Bell, Menu, X, User, Map, Bookmark, MessageSquare } from 'lucide-react';
import useAuthStore from '../../stores/authStore';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  // Get auth state from store
  const { isAuthenticated, user } = useAuthStore();
  
  // Handle scroll event to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Determine if current route is home or explore (for transparent navbar)
  const isHomeOrExplore = location.pathname === '/' || location.pathname === '/explore';
  const shouldBeTransparent = isHomeOrExplore && !isScrolled && !isMobileMenuOpen;
  
  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      shouldBeTransparent 
        ? 'bg-transparent text-white' 
        : 'bg-white text-gray-800 shadow-md'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Compass className={`h-8 w-8 ${shouldBeTransparent ? 'text-white' : 'text-teal-600'}`} />
            <span className="ml-2 text-xl font-bold">ExploreMate</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'font-semibold' : ''}`}>Home</Link>
            <Link to="/explore" className={`nav-link ${location.pathname === '/explore' ? 'font-semibold' : ''}`}>Explore</Link>
            <Link to="/goals" className={`nav-link ${location.pathname === '/goals' ? 'font-semibold' : ''}`}>Goals</Link>
            <Link to="/learning" className={`nav-link ${location.pathname === '/learning' ? 'font-semibold' : ''}`}>Learning</Link>
            <Link to="/experience" className={`nav-link ${location.pathname === '/experience' ? 'font-semibold' : ''}`}>Experience</Link>
          </nav>
          
          {/* User actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className={`p-2 rounded-full hover:bg-opacity-10 ${shouldBeTransparent ? 'hover:bg-white' : 'hover:bg-gray-200'}`}>
              <Search className="h-5 w-5" />
            </button>
            
            {isAuthenticated ? (
              <>
                <button className={`p-2 rounded-full hover:bg-opacity-10 ${shouldBeTransparent ? 'hover:bg-white' : 'hover:bg-gray-200'}`}>
                  <Bell className="h-5 w-5" />
                </button>
                <Link 
                  to={`/profile/${user?.username}`} 
                  className="flex items-center space-x-2"
                >
                  <div className="h-8 w-8 rounded-full bg-teal-100 flex items-center justify-center">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                      <User className="h-5 w-5 text-teal-600" />
                    )}
                  </div>
                </Link>
              </>
            ) : (
              <div className="flex space-x-2">
                <Link 
                  to="/login" 
                  className={`px-4 py-2 rounded-md ${
                    shouldBeTransparent 
                      ? 'border border-white hover:bg-white hover:text-teal-700' 
                      : 'border border-teal-600 text-teal-600 hover:bg-teal-50'
                  } transition-colors`}
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className={`px-4 py-2 rounded-md ${
                    shouldBeTransparent 
                      ? 'bg-white text-teal-700 hover:bg-gray-200' 
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                  } transition-colors`}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link 
              to="/" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-teal-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/explore" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-teal-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Explore
            </Link>
            <Link 
              to="/goals" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-teal-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Goals
            </Link>
            <Link 
              to="/learning" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-teal-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Learning
            </Link>
            
            <div className="pt-4 pb-2 border-t border-gray-200">
              {isAuthenticated ? (
                <div className="flex items-center px-3">
                  <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                    ) : (
                      <User className="h-6 w-6 text-teal-600" />
                    )}
                  </div>
                  <div className="ml-3">
                    <div className="text-base font-medium text-gray-800">{user?.name}</div>
                    <div className="text-sm font-medium text-gray-500">{user?.email}</div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 px-3">
                  <Link 
                    to="/login" 
                    className="block w-full px-4 py-2 text-center rounded-md border border-teal-600 text-teal-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/register" 
                    className="block w-full px-4 py-2 text-center rounded-md bg-teal-600 text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;