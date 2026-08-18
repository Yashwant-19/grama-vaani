
import React, { useState } from 'react';
import { Page } from '../types';
import { Button } from './shared';

interface HeaderProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  onLogout: () => void;
}

interface NavLinkProps {
    page: Page;
    activePage: Page;
    setActivePage: (page: Page) => void;
    isMobile?: boolean;
}

const NavLink = ({ page, activePage, setActivePage, isMobile = false }: NavLinkProps) => (
    <button
        onClick={() => setActivePage(page)}
        className={`font-medium transition-colors duration-300 ${isMobile ? 'block text-left w-full px-4 py-2 text-lg' : 'px-3 py-2'} ${activePage === page ? 'text-brand-yellow' : 'text-brand-brown hover:text-brand-yellow'}`}
    >
        {page}
    </button>
)

const Header = ({ activePage, setActivePage, onLogout }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pages = Object.values(Page);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button onClick={() => setActivePage(Page.HOME)} className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-brand-green">ग्राम</span>
                <span className="text-2xl font-semibold text-brand-brown">Vaani</span>
            </button>
          </div>

          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-4">
              {pages.map(page => <NavLink key={page} page={page} activePage={activePage} setActivePage={setActivePage} />)}
               <button
                  onClick={onLogout}
                  className="font-medium transition-colors duration-300 px-3 py-2 text-brand-brown hover:text-red-500 hover:animate-blink-red"
                >
                  Logout
                </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-brown hover:text-white hover:bg-brand-green focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {pages.map(page => <NavLink key={page} page={page} activePage={activePage} setActivePage={(page) => { setActivePage(page); setIsMenuOpen(false); }} isMobile />)}
              <button
                onClick={() => { onLogout(); setIsMenuOpen(false); }}
                className="font-medium transition-colors duration-300 block text-left w-full px-4 py-2 text-lg text-brand-brown hover:text-red-500 hover:animate-blink-red"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;