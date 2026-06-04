import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

type AuthLayoutProps = {
  children: React.ReactNode;
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Image */}
      <div className="hidden md:block md:w-1/2 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-800/40"></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12">
          <Compass size={64} className="mb-8" />
          <h1 className="text-4xl font-bold mb-6">ExploreMate</h1>
          <p className="text-xl max-w-md text-center">
            Connect with travelers, share your journeys, and discover amazing destinations around the world.
          </p>
        </div>
      </div>
      
      {/* Right side - Auth form */}
      <div className="flex-grow md:w-1/2 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center md:hidden">
            <Compass size={48} className="mx-auto mb-4 text-teal-600" />
            <h1 className="text-3xl font-bold text-gray-800">ExploreMate</h1>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;