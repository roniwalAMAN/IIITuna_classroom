import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

const MainLayout = ({ children }) => {
  const location = useLocation();
  
  // Determine role based on path for navbar customisation
  let role = 'guest';
  if (location.pathname.startsWith('/student')) role = 'student';
  if (location.pathname.startsWith('/teacher')) role = 'teacher';

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar role={role} />
      <main className="flex-grow pt-0">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
