'use client';
import React from 'react';
import { businessTypes } from '../../data/home';

const WhoCanJoin = () => {
  return (
    <section id="who-can-join" className="w-full bg-global-12 pt-0 lg:pt-0 mt-14 anim-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
          {/* Right column: heading and text (on lg screens) */}
          <div className="order-1 lg:order-2 w-full lg:w-1/2 flex flex-col gap-8">
            {/* Small tag */}
            <div className="flex items-center gap-1.5 sm:gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1 bg-global-12 w-fit">
              <img src="/images/Group.svg" alt="Section" className="w-3.5 h-3.5" />
              <p className="text-xs sm:text-sm font-plus-jakarta text-global-3">Who Can Join?</p>
            </div>
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-plus-jakarta font-medium leading-tight text-global-1">
                <span className="font-bold block">Built to Include</span>
                <span className="font-bold block bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">
                  Everyone
                </span>
              </h2>
              <p className="text-sm sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-2">
                Whether you're a small shop owner, a freelancer, or part of a local business
                group—Connect Dubai gives you the tools to grow, connect, and thrive in the UAE
                market.
              </p>
            </div>
            {/* Bullet list: two items inline on mobile, grid on lg */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 lg:grid lg:grid-cols-2 lg:gap-3">
              {[
                'Easy Onboarding',
                'One Profile, Multiple Services',
                'Community-Driven Ecosystem',
              ].map((label, idx) => (
                <div key={label} className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-global-8">
                    <img
                      src="/images/img_icon_box_gray_900_01.svg"
                      alt={label}
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                    />
                  </div>
                  <p
                    className={`text-[11px] sm:text-sm lg:text-base tracking-tight font-plus-jakarta font-semibold text-global-1 ${idx < 2 ? 'whitespace-nowrap' : ''}`}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Left column: cards list (on lg screens) */}
          <div className="order-2 lg:order-1 w-full lg:w-1/2 flex flex-col gap-4">
            {businessTypes?.map((business) => (
              <div
                key={business?.id}
                className="w-full rounded-2xl border border-gray-100 bg-white/70 shadow-sm p-4 sm:p-5 hover-card anim-fade-in-up"
              >
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-global-8 flex-shrink-0">
                    <img
                      src={business?.bgIcon}
                      alt={business?.title}
                      className={`${business.title === 'Retail Vendors' ? 'w-11 h-11 md:w-12 md:h-12' : 'w-9 h-9 sm:w-10 sm:h-10'}`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg lg:text-xl font-plus-jakarta font-semibold text-global-1">
                      {business?.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      {business?.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span
                            className={`inline-block w-1.5 h-1.5 rounded-full ${business?.dotColor}`}
                          />
                          <p className="text-[11px] sm:text-sm lg:text-base font-plus-jakarta text-global-2 leading-relaxed">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoCanJoin;
