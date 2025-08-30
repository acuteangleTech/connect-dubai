'use client';
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-global-1 pb-12  sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 md:justify-items-center">
            <div className="flex flex-col gap-4 anim-fade-in-up">
              <img src="/images/logo.png" alt="Connect Dubai" className="w-16 h-14" />
              <p className="text-base font-plus-jakarta leading-relaxed text-global-5">
                Streamline your workflow, boost sales, <br />
                and grow smarter.
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="/images/img_link_desktop.svg"
                  alt="Social Link"
                  className="w-6 h-6 hover-image"
                />
                <img
                  src="/images/img_link_desktop_white_a700.svg"
                  alt="Social Link"
                  className="w-6 h-6 hover-image"
                />
                <img
                  src="/images/img_link_desktop_white_a700_24x24.svg"
                  alt="Social Link"
                  className="w-6 h-6 hover-image"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-plus-jakarta font-bold text-global-5">Product</h3>
              <div className="flex flex-col gap-2">
                <a
                  href="#home"
                  className="text-sm font-plus-jakarta font-medium text-global-5 hover:text-white transition-colors hover-link"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="text-sm font-plus-jakarta font-medium text-global-5 hover:text-white transition-colors hover-link"
                >
                  About Us
                </a>
                <a
                  href="#who-can-join"
                  className="text-sm font-plus-jakarta font-medium text-global-5 hover:text-white transition-colors hover-link"
                >
                  Who can Join?
                </a>
                <a
                  href="#why-join-now"
                  className="text-sm font-plus-jakarta font-medium text-global-5 hover:text-white transition-colors hover-link"
                >
                  Why Join Now?
                </a>
                <a
                  href="#upcoming-features"
                  className="text-sm font-plus-jakarta font-medium text-global-5 hover:text-white transition-colors hover-link"
                >
                  Upcoming Features
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-plus-jakarta font-bold text-global-5">Legal</h3>
              <div className="flex flex-col gap-2">
                <a
                  href="#terms"
                  className="text-sm font-plus-jakarta text-global-5 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
                <a
                  href="#privacy"
                  className="text-sm font-plus-jakarta text-global-5 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
          <div className="flex justify-start md:justify-end">
            <p className="text-sm font-plus-jakarta font-medium text-global-5">
              © 2025 Connect Dubai . All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
