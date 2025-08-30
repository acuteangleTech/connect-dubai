"use client";
import React from "react";

const NfcCard = () => {
  return (
    <section className="w-full bg-global-12 py-16 pt-0 sm:py-20 lg:py-24 lg:pt-0 anim-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image column: first on desktop, second on mobile */}
          <div className="order-2 lg:order-1 w-full flex justify-center">
            <div className="bg-global-7 rounded-t-lg overflow-hidden px-7 pt-6 pb-0 sm:px-9 sm:pt-8 sm:pb-0 lg:px-11 lg:pt-10 lg:pb-0 hover-card">
              <img
                src="/images/img_rectangle_161125244.png"
                alt="NFC Business Cards"
                className="w-full max-w-md h-auto hover-image translate-y-2"
              />
            </div>
          </div>

          {/* Content column */}
          <div className="order-1 lg:order-2 w-full flex flex-col gap-6">
            {/* Badge */}
            <div className="flex items-center gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1.5 bg-global-12 w-fit shadow-sm">
              <img src="/images/Group.svg" alt="Section" className="w-3.5 h-3.5" />
              <p className="text-sm font-plus-jakarta text-global-2">Modern Networking</p>
            </div>

            {/* Headings */}
            <div className="flex flex-col space-y-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-plus-jakarta font-extrabold leading-snug text-global-1">
                Connect Dubai NFC
              </h2>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-plus-jakarta font-extrabold leading-snug pb-1 bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">
                Business Card – Your
              </h2>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-plus-jakarta font-extrabold leading-snug pb-2 bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">
                Digital Identity
              </h2>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-2 max-w-xl">
              A quick overview of how we work together to make your edit best in class!
            </p>

            {/* Bullet list */}
            <div className="flex flex-col gap-3">
              {[
                "Share your digital profile with just one tap",
                "Add to phone contacts instantly",
                "Track visits and interactions",
              ].map((label) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="mt-1 flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 shadow-inner">
                    <img src="/images/img_icon_box.svg" alt="check" className="w-4 h-4" />
                  </div>
                  <p className="text-base sm:text-lg font-plus-jakarta font-medium text-global-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Status pill */}
            <div className="mt-2 w-full max-w-xl">
 <div className="flex items-center gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1.5 bg-global-12 w-fit shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2">
                  <img src="/images/img_group_8.png" alt="Early Vendors" className="w-3 h-3 sm:w-4 sm:h-4" />
                  <p className="text-[10px] sm:text-xs md:text-sm font-plus-jakarta text-global-2">Already used by early vendors</p>
                  <img src="/images/img_group_9.png" alt="Order Today" className="w-3 h-3 sm:w-4 sm:h-4" />
                  <p className="text-[10px] sm:text-xs md:text-sm font-plus-jakarta text-global-2">Order yours from our team today!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NfcCard;


