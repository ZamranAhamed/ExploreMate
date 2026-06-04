import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <Compass className="h-16 w-16 text-teal-600 mb-6" />
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-xl text-gray-600 max-w-md mb-8">
        Looks like you've wandered off the map. The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="flex items-center px-6 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors">
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Homepage
      </Link>
    </div>
  );
};

export default NotFound;