"use client";
import React from "react";
import { platformFeatures } from "../../data/home";

const PlatformFeatures = () => {
  return (
    <section id="about" className="w-full relative mt-10 anim-fade-in">
      {/* Background effects from original design */}
      {/* <img
        src="/images/img_vector_626x1440.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      /> */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-[#f9d78d]/20 to-[#94733b]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-16 w-48 h-48 bg-gradient-to-tr from-[#94733b]/15 to-[#f9d78d]/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 left-1/4 w-24 h-24 border border-[#f9d78d]/30 rounded-lg rotate-45 opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-gradient-to-r from-[#f9d78d]/20 to-transparent rounded-full"></div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(249, 215, 141, 0.3) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        ></div>
      </div>
      <div className="relative z-10 w-full bg-global-12/95 backdrop-blur-sm py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-16 sm:gap-20 items-center">
            <div className="flex flex-col gap-6 items-center text-center max-w-4xl">
              <div className="flex items-center gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1.5 bg-global-12 shadow-sm">
                <img src="/images/Group.svg" alt="Section" className="w-3.5 h-3.5" />
                <p className="text-sm font-plus-jakarta text-global-1">About</p>
              </div>
              <div className="flex flex-col gap-4 items-center">
                <div className="text-center relative">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                    <h2 className="text-2xl sm:text-xl lg:text-5xl font-plus-jakarta font-extrabold leading-tight text-global-1">A Smart Digital Platform for</h2>
                    <h2 className="text-2xl sm:text-xl lg:text-5xl font-plus-jakarta font-extrabold leading-tight bg-gradient-to-r from-[#94733b] to-[#94733b] bg-clip-text text-transparent">UAE-Based Businesses</h2>
                  </div>
                  {/* <h2 className="text-3xl sm:text-4xl lg:text-5xl font-plus-jakarta font-extrabold leading-tight bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">Based Businesses</h2> */}
                </div>
                <p className="text-sm sm:text-base lg:text-base font-plus-jakarta font-medium leading-relaxed text-global-1 max-w-3xl">
                  Connect Dubai is a digital-first ecosystem where businesses, communities, and customers meet.
                  <br />Whether you sell products or offer services, our platform helps you:
                </p>
              </div>
            </div>
            <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-10 items-start">
  {platformFeatures?.map((feature) => (
    <div key={feature?.id} className="flex flex-col items-center text-center gap-4 anim-fade-in-up ">
      {/* Icon with card background and tail */}
      <div className="relative flex items-center justify-center w-24 h-24 sm:w-24 sm:h-24">
        {/* Main card background - rounded except bottom-left corner */}
       
        {/* Icon container */}
        <div className={`relative z-10 flex items-center object-cover justify-center w-20 h-20 hover-image ${feature?.bgColor}`}>
          <img src={feature?.icon} alt={feature?.title}  />
        </div>
      </div>
      
      <h3 className="text-sm sm:text-base font-plus-jakarta font-semibold text-global-1 max-w-[15rem] leading-snug">
        {Array.isArray(feature?.title) ? (
          <>
            <span className="block">{feature?.title[0]}</span>
            <span className="block">{feature?.title[1]}</span>
          </>
        ) : feature?.title}
      </h3>
      <p className="text-xs sm:text-sm font-plus-jakarta text-global-4 max-w-[15rem] text-left sm:text-center">
        {feature?.description}
      </p>
    </div>
  ))}
</div>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
 <div className="flex items-center gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1.5 bg-global-12 w-fit shadow-sm">
  <img src="/images/img_calendar.png" alt="Calendar" className="w-3 h-3 sm:w-4 sm:h-4" />
  <p className="text-[10px] sm:text-xs md:text-sm font-plus-jakarta text-global-1">Launch Expected: 08/2025</p>
  <img src="/images/img_magnifier.png" alt="Development" className="w-3 h-3 sm:w-4 sm:h-4" />
  <p className="text-[10px] sm:text-xs md:text-sm font-plus-jakarta text-global-1">Currently under active development</p>
</div>
              {/* <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1.5 bg-global-12 shadow-sm">
                <img src="/images/img_magnifier.png" alt="Development" className="w-4 h-4" />
                <p className="text-xs sm:text-sm font-plus-jakarta text-global-1">Currently under active development</p>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformFeatures;


