"use client";

import React from 'react';
import { StarIcon } from './icons';

interface MarqueeProps {
  items?: string[];
  reverse?: boolean;
  speed?: 'slow' | 'medium' | 'fast';
}

const defaultItems = [
  "Create Your Digital Identity",
  "Craft Experiences, Not Just Websites",
  "I Design Your Story, You Tell It",
  "I Shape Digital Connections",
  "UI/AI Innovation at Scale"
];

export default function Marquee({ items = defaultItems, reverse = false, speed = 'medium' }: MarqueeProps) {
  // Triple the items to ensure seamless loop
  const marqueeItems = [...items, ...items, ...items];

  const animationClass = reverse ? 'animate-marquee-reverse' : 'animate-marquee';

  return (
    <div className="w-full overflow-hidden bg-zinc-950 py-6 border-y border-border-token/20 relative z-10 flex select-none">
      <div className={`flex whitespace-nowrap gap-12 items-center min-w-full ${animationClass}`}>
        {marqueeItems.map((text, idx) => (
          <div key={idx} className="flex items-center gap-12 whitespace-nowrap">
            <span className="text-white text-lg md:text-xl font-display-regular uppercase tracking-wider font-semibold">
              {text}
            </span>
            <StarIcon size={14} className="text-accent-yellow animate-spin-slow" />
          </div>
        ))}
      </div>
    </div>
  );
}
