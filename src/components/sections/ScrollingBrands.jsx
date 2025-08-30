'use client';
import React from 'react';

const ScrollingBrands = () => {
  return (
    <section className="w-full bg-global-1 space-y-0 -mb-px py-8 ">
      <div className="flex justify-center items-center">
        <div className="flex items-center gap-4 overflow-x-auto scrollbar-none">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="flex items-center gap-2 flex-shrink-0 anim-fade-in-up">
              <img src="/images/img_vector.svg" alt="Connect Dubai" className="w-6 h-6" />
              <p className="text-xl sm:text-2xl font-plus-jakarta font-medium bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent whitespace-nowrap hover-link">
                Connect Dubai
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollingBrands;


