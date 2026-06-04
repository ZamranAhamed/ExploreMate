import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center">
              <Compass className="h-8 w-8 text-teal-400" />
              <span className="ml-2 text-xl font-bold">ExploreMate</span>
            </div>
            <p className="text-gray-400 text-sm">
              Connecting travelers, documenting journeys, and sharing cultural experiences with a like-minded community.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link to="/explore" className="text-gray-400 hover:text-teal-400 transition-colors">Discover Places</Link></li>
              <li><Link to="/goals" className="text-gray-400 hover:text-teal-400 transition-colors">Travel Goals</Link></li>
              <li><Link to="/learning" className="text-gray-400 hover:text-teal-400 transition-colors">Learning Plans</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-teal-400 transition-colors">Community Q&A</Link></li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Travel Guides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Safety Tips</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Packing Lists</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Travel Insurance</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ExploreMate. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <select className="bg-gray-800 text-gray-400 text-sm px-3 py-2 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;