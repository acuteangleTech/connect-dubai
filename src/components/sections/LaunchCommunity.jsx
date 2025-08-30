"use client";
import React from "react";
import { launchBenefits } from "../../data/home";

const LaunchCommunity = () => {
  return (
    <section id="why-join-now" className="w-full bg-global-12 py-16 mt-0 md:mt-10 sm:py-10 lg:py-24 lg:pt-0 anim-fade-in">
      <div className="flex flex-col gap-12 items-center">
        <div className="w-24 sm:w-32 lg:w-40 h-8 sm:h-10 lg:h-12 bg-global-12 rounded-lg"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12 sm:gap-16 items-center">
            <div className="flex flex-col gap-6 items-center text-center max-w-4xl">
              <div className="flex items-center gap-2 border border-dotted border-gray-200 rounded-full px-3 py-1.5 bg-global-12 shadow-sm">
                <img src="/images/Group.svg" alt="Section" className="w-4 h-4" />
                <p className="text-sm font-plus-jakarta text-global-2">Why Join Now?</p>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-plus-jakarta font-bold leading-tight text-global-1">
                <span>Be Part of Our </span>
                <span className="bg-gradient-to-r from-[#94733b] to-[#f9d78d] bg-clip-text text-transparent">Launch Community</span>
              </h2>
              <p className="text-base sm:text-lg font-plus-jakarta font-medium leading-relaxed text-global-2">
                We are in the onboarding & partner setup phase. Early members will benefit from:
              </p>
            </div>
            <div className="flex flex-col gap-6 w-full">
              {/* Mobile/Tablet grid: 2 columns with alternating pattern */}
              <div className="grid grid-cols-2 gap-4 lg:hidden">
                <ImageTile src={launchBenefits[0].image} alt={launchBenefits[0].title} />
                <TextTile title={launchBenefits[0].title} description={launchBenefits[0].description} />

                <TextTile title={launchBenefits[3].title} description={launchBenefits[3].description} />
                <ImageTile src={launchBenefits[3].image} alt={launchBenefits[3].title} />

                <ImageTile src={launchBenefits[1].image} alt={launchBenefits[1].title} />
                <TextTile title={launchBenefits[1].title} description={launchBenefits[1].description} />

                <TextTile title={launchBenefits[2].title} description={launchBenefits[2].description} />
                <ImageTile src={launchBenefits[2].image} alt={launchBenefits[2].title} />
              </div>

              {/* Desktop grid: 4 columns over two rows with specific ordering */}
              <div className="hidden lg:grid lg:grid-cols-4 lg:gap-6 items-start">
                <ImageTile src={launchBenefits[0].image} alt={launchBenefits[0].title} />
                <TextTile title={launchBenefits[0].title} description={launchBenefits[0].description} />
                <ImageTile src={launchBenefits[1].image} alt={launchBenefits[1].title} />
                <TextTile title={launchBenefits[1].title} description={launchBenefits[1].description} />

                <TextTile title={launchBenefits[2].title} description={launchBenefits[2].description} />
                <ImageTile src={launchBenefits[2].image} alt={launchBenefits[2].title} />
                <TextTile title={launchBenefits[3].title} description={launchBenefits[3].description} />
                <ImageTile src={launchBenefits[3].image} alt={launchBenefits[3].title} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaunchCommunity;

// Local components for readability and consistent styling
const dottedStyle = {
  backgroundImage:
    "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0)",
  backgroundSize: "14px 14px",
};

const TextTile = ({ title, description }) => (
  <div
    className="border border-gray-100 rounded-xl p-3 sm:p-3 bg-white/80 h-64 sm:h-72 lg:h-80 flex flex-col justify-between"
    style={dottedStyle}
  >
    <h3 className="text-base sm:text-lg lg:text-xl font-plus-jakarta font-semibold text-global-1">
      {title}
    </h3>
    <p className="text-[11px] sm:text-sm lg:text-base font-plus-jakarta text-global-2 leading-relaxed">
      {description}
    </p>
  </div>
);

const ImageTile = ({ src, alt }) => (
  <div className="w-full h-64 sm:h-72 lg:h-80 rounded-xl overflow-hidden">
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover"
    />
  </div>
);


