'use client';
import React from 'react';
import Header from '../components/common/Header';
import Hero from '../components/sections/Hero';
import PlatformFeatures from '../components/sections/PlatformFeatures';
import NfcCard from '../components/sections/NfcCard';
import WhoCanJoin from '../components/sections/WhoCanJoin';
import LaunchCommunity from '../components/sections/LaunchCommunity';
import UpcomingFeatures from '../components/sections/UpcomingFeatures';
import ScrollingBrands from '../components/sections/ScrollingBrands';
import FooterCTA from '../components/sections/FooterCTA';
import Footer from '../components/sections/Footer';

const HomePage = () => {
  return (
    <div className="w-full bg-global-9 overflow-x-hidden">
      <Header />
      <Hero />
      <PlatformFeatures />
      <NfcCard />
      <WhoCanJoin />
      <LaunchCommunity />
      <UpcomingFeatures />
      <ScrollingBrands />
      <FooterCTA />
      <Footer />
    </div>
  );
};

export default HomePage;


