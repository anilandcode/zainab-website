"use client";

import React from 'react';
import { CheckIcon } from './icons';

interface Metric {
  value: string;
  label: string;
}

const metrics: Metric[] = [
  { value: "4+", label: "Years Experience" },
  { value: "25+", label: "Websites Launched" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "50M+", label: "Product Revenue Driven" }
];

interface Skill {
  title: string;
  items: string[];
}

const skills: Skill[] = [
  {
    title: "Design Systems",
    items: ["Framer Web Development", "Tailwind CSS v4 & PostCSS", "Responsive Grid Layouts", "Custom Figma Assets"]
  },
  {
    title: "AI & Innovation",
    items: ["AI Agent Interfacing", "Bespoke LLM Frontend Setup", "Automated User Funnels", "Intelligent Content Systems"]
  }
];

export default function ProfileSection() {
  return (
    <section id="services" className="w-full bg-zinc-950/20 py-32 px-6 md:px-12 border-t border-border-token/10 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Metrics & Biography */}
          <div id="profile" className="flex flex-col gap-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent-yellow font-bold mb-3 block">Designer Profile</span>
              <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight leading-tight">
                Meticulous Design. <br />
                <span className="font-serif-light-italic italic text-muted-token">Conversion Driven.</span>
              </h2>
            </div>
            
            <p className="text-muted-token/90 leading-relaxed font-light text-base md:text-lg">
              Denis Turbin is an independent UI/UX designer and Framer expert based in Yerevan, Armenia. Combining an acute attention to spatial dynamics, typography, and functional layouts, he constructs premium digital experiences that help fast-growing SaaS startups and consumer tech brands stand out and scale.
            </p>

            {/* Metrics List */}
            <div className="grid grid-cols-2 gap-6 mt-4">
              {metrics.map((m, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-zinc-950/50 border border-border-token/20 shadow-lg">
                  <div className="text-3xl md:text-4xl font-display-regular text-white mb-2 font-bold tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-muted-token/80 font-medium">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Capabilities & Specializations */}
          <div className="flex flex-col gap-8 lg:pl-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-token font-bold mb-3 block">Capabilities</span>
              <h3 className="text-2xl md:text-3xl font-display-regular text-white font-semibold">
                Bridging Human Intuition with Intelligent Engineering
              </h3>
            </div>

            <p className="text-sm md:text-base text-muted-token/70 font-light leading-relaxed">
              Every website I deliver operates as a high-performance marketing machine. By prioritizing accessibility, clean semantic markup, custom SEO schemas, and interactive micro-animations, the end-result guarantees maximum audience engagement.
            </p>

            {/* Capability lists */}
            <div className="flex flex-col gap-6">
              {skills.map((skillGroup, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-zinc-950/40 border border-border-token/10 flex flex-col gap-4">
                  <h4 className="text-lg font-display-regular text-accent-yellow font-semibold uppercase tracking-wider">
                    {skillGroup.title}
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {skillGroup.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-center gap-3 text-sm font-light text-white/90">
                        <div className="aspect-square w-5 rounded-full bg-accent-yellow/10 flex items-center justify-center border border-accent-yellow/20 text-accent-yellow">
                          <CheckIcon size={10} />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
