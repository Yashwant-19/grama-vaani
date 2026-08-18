
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-white mt-12">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; {new Date().getFullYear()} Grama Vaani. Empowering Rural Communities.</p>
        <p className="text-sm text-gray-300 mt-1">A Digital Village Hall Initiative</p>
      </div>
    </footer>
  );
};

export default Footer;