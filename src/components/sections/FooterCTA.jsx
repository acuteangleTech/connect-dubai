'use client';
import React from 'react';
import Button from '../ui/Button';

const FooterCTA = () => {
  return (
    <section className="w-full bg-global-1 py-12 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-8">
          <div className="flex items-center gap-4 w-full max-w-2xl">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-white/10"></div>
            <p className="text-base font-geist text-global-6 whitespace-nowrap">Let's Connect</p>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-white/20 to-white/10"></div>
          </div>
          <div className="flex flex-col gap-6 items-center max-w-4xl">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-plus-jakarta font-medium leading-tight text-global-5">
              Let's build
            </h2>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-plus-jakarta font-medium leading-tight text-global-5">
              Dubai's future, together.
            </h2>
            <div className="flex flex-col gap-2 text-center max-w-2xl">
              <p className="text-base sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-6">
                We're empowering UAE-based businesses with
              </p>
              <p className="text-base sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-6">
                digital tools that connect, grow, and thrive
              </p>
              <p className="text-base sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-6">
                Let's talk about how Connect Dubai can support your vision.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 w-full max-w-2xl">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-white/10"></div>
            <div className="border border-white/20 rounded-2xl p-1">
              <Button
                variant="custom"
                size="md"
                className="gap-2 text-sm font-plus-jakarta font-medium text-button-1 rounded-xl md:rounded-xl px-8 py-3 bg-global-12"
                leftImage={{ src: '/images/img_svg.svg', width: 18, height: 18 }}
              >
                Contact Us
              </Button>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-white/20 to-white/10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;
