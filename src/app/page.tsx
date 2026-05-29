import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import Marquee from '@/components/Marquee';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import ProfileSection from '@/components/ProfileSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-foreground overflow-x-hidden selection:bg-accent-yellow selection:text-black">
      {/* Fixed Navigation Header */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-1 w-full flex flex-col">
        {/* Full-bleed Hero Presentation */}
        <HeroSection />

        {/* Top infinite Marquee Track */}
        <Marquee reverse={false} />

        {/* Selected Projects Grid */}
        <PortfolioShowcase />

        {/* Middle infinite Marquee Track (Reverse scrolling for dynamic depth) */}
        <Marquee 
          reverse={true} 
          items={[
            "Interfaces That Convert",
            "Meticulous Detail Systems",
            "Engineering Visual Stories",
            "User Centric AI Integration"
          ]} 
        />

        {/* Biography & Capabilities Breakdown */}
        <ProfileSection />

        {/* Footer & Direct Contact channels */}
        <Footer />
      </main>
    </div>
  );
}
