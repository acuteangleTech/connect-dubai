'use client';
import React from 'react';
import Button from '../ui/Button';
import { useUiStore } from '../../store/ui';
import { navItems } from '../../data/home';

const Header = () => {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUiStore();

  return (
    <header className="w-full relative z-50">
      {/* Top Banner */}
      <div className="w-full bg-global-1 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center">
            <div className="flex items-center gap-3">
              <img src="/images/img_vector.svg" alt="Connect Dubai" className="w-5 h-5" />
              <p className="text-sm font-inter font-normal text-global-5">
                Explore your next move with Connect Dubai !
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="w-full bg-header-1 backdrop-blur-sm py-4 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-6">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src="/images/img_connect_dubai_g.png"
                alt="Connect Dubai Logo"
                className="w-16 h-8 sm:w-20 sm:h-10"
              />
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="block lg:hidden p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-header-1"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6 text-header-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 text-header-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden  lg:flex lg:items-center lg:justify-center flex-1 ml-10 xl:ml-20">
              {/* Menu Items */}
              <nav className="flex items-center space-x-8" role="navigation" aria-label="Primary">
                {navItems?.map((item, index) => (
                  <a
                    key={index}
                    href={item?.href}
                    className="text-base font-plus-jakarta font-semibold text-global-2 hover:text-header-1 transition-colors duration-200 whitespace-nowrap"
                  >
                    {item?.label}
                  </a>
                ))}
              </nav>
            </div>
            <a
              href="#why-join-now"
              className="md:flex hidden md:items-center gap-2 bg-global-12 border border-[#002B21]/30 hover:border-[#002B21]/50 rounded-full py-2 px-3 transition-colors"
            >
              <span className="text-base font-plus-jakarta font-medium text-header-1">
                Join Community
              </span>
              <img src="/images/img_icon.svg" alt="Join" className="w-8 h-8 rounded-full" />
            </a>
            {/* Mobile Menu */}
            <nav
              className={`${isMobileMenuOpen ? 'block' : 'hidden'} lg:hidden absolute left-0 right-0 top-[100%] w-full bg-global-12 z-50`}
              role="navigation"
              aria-label="Mobile"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navItems?.map((item, index) => (
                  <a
                    key={index}
                    href={item?.href}
                    className="text-base font-plus-jakarta font-semibold text-left text-global-2 hover:text-header-1 transition-colors duration-200 py-2"
                    onClick={closeMobileMenu}
                  >
                    {item?.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-gray-200">
                  <a
                    href="#why-join-now"
                    onClick={closeMobileMenu}
                    className="inline-flex items-center gap-2 text-base font-plus-jakarta font-medium text-header-1 border border-header-1/30 rounded-full py-2.5 px-5 transition-all duration-200 hover:shadow-md self-start w-auto"
                  >
                    <span>Join Community</span>
                    <span className="ml-1 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#002B21]">
                      <svg
                        className="w-4 h-4 text-[#FFFFFF]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
