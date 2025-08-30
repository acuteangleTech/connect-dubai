'use client';
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="w-full bg-global-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="flex flex-col justify-between  min-h-[calc(100dvh-140px)] lg:min-h-[70vh] lg:grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap- lg:items-stretch pt-3 sm:py-14 lg:pt-16  lg:pb-0">
          <div className="flex flex-col  items-start   space-y-8 lg:space-y-6  max-w-3xl lg:max-w-8xl xl:max-w-8xl lg:pr- xl:pr- lg:pt-24">
            <div className="space-y-2 sm:space-y-3  text-left">
              {/* Main headline */}
              <h1 className="text-3xl sm:text-5xl  lg:text-6xl font-plus-jakarta font-bold leading-[1.1] lg:leading-[1.05] tracking-tight text-global-1">
                Connect. Grow. Trade
              </h1>
              {/* Sub headline split into two rows to match design */}
              <div className="flex items-center gap-3 sm:gap-4 -ml-[2px]">
                <span className="text-3xl sm:text-5xl lg:text-5xl font-plus-jakarta font-bold leading-[1.1] lg:leading-[1.05] tracking-tight bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">
                  All in One
                </span>
                <div className="ml-1 lg:ml-2 flex items-center justify-center shadow-lg rounded-xl p-2.5 sm:p-3 bg-gradient-to-r from-[#94733b] to-[#f9d78d] rotate-12">
                  <img
                    src="/images/img_image_rj4xcgm.png"
                    alt="Platform Icon"
                    className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 "
                  />
                </div>
              </div>
              <div className="flex items-baseline gap-2 sm:gap-3 flex-wrap -ml-[2px]">
                <span className="text-3xl sm:text-5xl lg:text-5xl font-plus-jakarta font-bold leading-[1.1] lg:leading-[1.05] tracking-tight bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">
                  Dubai–Based
                </span>
                <span className="text-3xl sm:text-5xl lg:text-5xl font-plus-jakarta font-bold leading-[1.1] lg:leading-[1.05] tracking-tight text-global-1">
                  Platform
                </span>
              </div>
            </div>
            <div className="">
              <p className="text-sm sm:text-base lg:text-md font-plus-jakarta font-medium leading-relaxed text-global-2 max-w-[32ch] sm:max-w-xl lg:max-w-4xl">
                A powerful community + commerce platform for UAE's business ecosystem.
              </p>
              <p className="text-sm sm:text-base lg:text-md font-plus-jakarta font-medium leading-relaxed text-global-2 max-w-[32ch] sm:max-w-xl lg:max-w-4xl">
                Now onboarding vendors, service providers, and associations.
              </p>
            </div>
            <div className="flex  items-center pt-5 sm:mt-10">
              <div className="flex items-center gap-2.5 sm:gap-3 shadow-lg rounded-full px-5 py-3 sm:px-6 sm:py-2 bg-global-1 hover:shadow-xl transition-shadow duration-300">
                <p className="text-sm sm:text-lg font-plus-jakarta font-medium text-global-5">
                  Become a Vendor
                </p>
                <img
                  src="/images/img_icon_white_a700.svg"
                  alt="Arrow"
                  className="w-6 h-6 sm:w-8 sm:h-8 rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end lg:items-end lg:h-full">
            <img
              src="/images/img_rectangle.png"
              alt="Connect Dubai App"
              className="w-full max-w-[340px] sm:max-w-[340px] lg:max-w-[400px] xl:max-w-[500px] h-auto object-contain lg:translate-x-3 xl:translate-x-4 lg:mb-[-20px] xl:mb-[-28px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
