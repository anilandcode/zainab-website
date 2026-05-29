"use client";

import React from 'react';
import { LogoIcon, ArrowRightIcon } from './icons';

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-black py-24 px-6 md:px-12 border-t border-border-token/10 relative z-10 overflow-hidden">
      {/* Background ambient radial lighting */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-accent-yellow/5 blur-[160px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left Column: CTA */}
          <div className="flex flex-col gap-6 max-w-lg">
            <span className="text-xs uppercase tracking-widest text-accent-yellow font-bold">Have a Project?</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight leading-tight">
              Let's craft your <br />
              <span className="font-serif-light-italic italic text-muted-token">next breakthrough.</span>
            </h2>
            <p className="text-muted-token font-light text-sm md:text-base leading-relaxed">
              Currently accepting selected web design, Framer development, and SaaS consulting projects. Reach out directly and let's coordinate a consultation call.
            </p>
            
            {/* Direct Contact Links */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href="mailto:hello@trbn.design"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-accent-yellow hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer"
              >
                <span>hello@trbn.design</span>
                <ArrowRightIcon size={14} />
              </a>
              <a
                href="https://t.me/turbindenis"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-full border border-border-token text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300 shadow-md cursor-pointer"
              >
                <span>Telegram Chat</span>
                <ArrowRightIcon size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Social Links & Local Coordinates */}
          <div className="grid grid-cols-2 gap-8 lg:pl-12 w-full">
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-wider text-muted-token font-semibold">Social Channels</span>
              <div className="flex flex-col gap-3">
                {[
                  { name: "Telegram", url: "https://t.me/turbindenis" },
                  { name: "Dribbble", url: "https://dribbble.com/turbindenis" },
                  { name: "LinkedIn", url: "https://linkedin.com/in/turbindenis" },
                  { name: "Twitter / X", url: "https://x.com/turbindenis" }
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-token hover:text-white text-sm font-light transition-all duration-300 relative group w-fit py-1"
                  >
                    {s.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-yellow transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-wider text-muted-token font-semibold">Coordinates</span>
              <div className="flex flex-col gap-2 text-sm font-light text-muted-token">
                <p className="text-white font-medium">Yerevan, Armenia</p>
                <p>GMT +4 (GET)</p>
                <p className="mt-2 text-xs text-muted-token/60 uppercase tracking-widest font-semibold">Active Hours</p>
                <p className="text-xs">09:00 AM — 07:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-border-token/20 mb-8" />

        {/* Footer Brand Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-muted-token">
            <LogoIcon size={64} className="h-5" />
            <span className="text-xs">/ Crafted with precision</span>
          </div>

          <p className="text-xs text-muted-token/60 font-light text-center md:text-right">
            © {new Date().getFullYear()} Denis Turbin. Re-designed and engineered using Next.js & Tailwind CSS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
