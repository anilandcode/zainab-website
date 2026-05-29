"use client";

import React, { useState, useEffect } from 'react';
import { LogoIcon, ArrowRightIcon } from './icons';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${
        scrolled
          ? 'py-3 bg-black/80 backdrop-blur-md border-border-token/50'
          : 'py-6 bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left: Logo signature */}
        <a
          href="#"
          className="flex items-center gap-2 text-white hover:text-accent-yellow transition-colors duration-300"
          aria-label="Denis Turbin Logo"
        >
          <LogoIcon size={84} className="h-6" />
        </a>

        {/* Center: Navigation links */}
        <nav className="hidden md:flex items-center gap-8">
          {['Work', 'Services', 'Profile', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-muted-token hover:text-white font-medium text-sm transition-all duration-300 relative group py-2"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-accent-yellow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right: CTA Contact */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-token text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 text-sm font-medium group"
          >
            <span>Let's talk</span>
            <ArrowRightIcon size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </header>
  );
}
