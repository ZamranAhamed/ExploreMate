import React from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import { useLocation } from 'react-router-dom';

type MainLayoutProps = {
  children: React.ReactNode;
};

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const location = useLocation();
  
  // Determine if current page should have a different background
  const isHomePage = location.pathname === '/';
  const isExplorePage = location.pathname === '/explore';
  
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      <main className={`flex-grow ${isHomePage || isExplorePage ? 'pt-0' : 'pt-24 px-4 md:px-8 lg:px-16'}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;