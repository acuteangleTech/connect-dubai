'use client';
import React from 'react';
import { upcomingFeatures } from '../../data/home';

const UpcomingFeatures = () => {
  return (
    <section id="upcoming-features" className="w-full bg-global-12 py-16 pt-0 sm:py-20 lg:py-24 lg:pt-0 anim-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="flex items-center gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1.5 bg-global-12 w-fit">
              <img src="/images/Group.svg" alt="Section" className="w-3.5 h-3.5" />
              <p className="text-sm font-plus-jakarta text-global-2">Upcoming Features</p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-plus-jakarta font-bold leading-tight text-global-1">
                <span>What's Coming Next to </span>
                <span className="bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">Connect Dubai?</span>
              </h2>
              <p className="text-base sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-2">
                Smarter tools are on the way — from a powerful vendor dashboard to secure payments and instant WhatsApp alerts, all in one platform to grow your business.
              </p>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              {upcomingFeatures?.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 anim-fade-in-up">
                  <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-global-8">
                    <img src="/images/img_icon_box_gray_900_01.svg" alt={feature} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                  <p className="text-base sm:text-lg font-plus-jakarta font-medium text-global-1">{feature}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="bg-global-7 rounded-lg p-4">
              <img src="/images/img_image_btadruj.png" alt="Upcoming Features Preview" className="w-full max-w-lg h-auto rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingFeatures;


