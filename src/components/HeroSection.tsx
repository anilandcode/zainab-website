"use client";

import React from 'react';
import { StarIcon, FrameDecorationIcon } from './icons';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black py-32 px-6 md:px-12">
      {/* Background tranquil dusk seascape image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-screen scale-105 animate-[pulse_8s_infinite]"
        style={{ backgroundImage: `url('/images/image_0.png')` }}
      />
      
      {/* Subtle radial overlay to focus text */}
      <div className="absolute inset-0 z-10 bg-radial-gradient from-transparent via-black/30 to-black pointer-events-none" />

      {/* Grid line ornaments */}
      <div className="absolute inset-0 z-10 opacity-10 pointer-events-none select-none">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-4 px-6 md:px-12">
          <div className="border-l border-white h-full" />
          <div className="border-l border-white h-full" />
          <div className="border-l border-white h-full" />
          <div className="border-l border-white h-full border-r" />
        </div>
      </div>

      {/* Content wrapper */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        {/* Designer tag/badge */}
        <div className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-border-token/40 bg-black/40 backdrop-blur-sm animate-[fadeIn_1s_ease-out]">
          <StarIcon size={12} className="text-accent-yellow animate-spin-slow" />
          <span className="text-xs uppercase tracking-widest text-muted-token font-semibold">Available for Collaborations</span>
        </div>

        {/* Massive high-fidelity portfolio headline */}
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-display-regular text-white tracking-tight leading-[0.9] select-none flex flex-col gap-4">
          <span className="font-light tracking-wide uppercase text-accent-yellow drop-shadow-md">Denis Turbin</span>
          <span className="font-serif-light-italic text-muted-token tracking-normal italic mt-2">UI/AI Designer</span>
          <span className="text-outline text-4xl md:text-6xl lg:text-8xl font-display-regular-italic tracking-wide mt-4 uppercase">
            Interfaces That Convert
          </span>
        </h1>

        {/* Subtitle / intro copy */}
        <p className="max-w-xl text-base md:text-lg text-muted-token/80 leading-relaxed font-light mt-12 mb-10 text-center text-balance">
          Crafting bespoke digital products and websites that balance meticulous design systems with robust AI capabilities. From Yerevan to the world.
        </p>

        {/* Call to Action button */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
          <a
            href="#work"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-accent-yellow hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
          >
            Explore Selected Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-border-token text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300 shadow-md cursor-pointer"
          >
            Get In Touch
          </a>
        </div>

        {/* Decorative elements */}
        <div className="absolute right-4 bottom-4 md:right-12 md:bottom-12 opacity-35 select-none animate-[pulse_4s_infinite]">
          <FrameDecorationIcon size={64} className="text-white" />
        </div>
      </div>
    </section>
  );
}
