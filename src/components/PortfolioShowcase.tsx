"use client";

import React, { useRef, useState } from 'react';
import { ArrowRightIcon, PlusIcon } from './icons';

interface Project {
  title: string;
  category: string;
  videoSrc: string;
  description: string;
  technologies: string[];
}

const projects: Project[] = [
  {
    title: "Prime Clicks",
    category: "AI SaaS & Interfaces",
    videoSrc: "/videos/video_0.mp4",
    description: "Design and deployment of a high-converting conversion funnel and landing system driven by custom machine learning recommendation systems.",
    technologies: ["Framer", "UI/UX", "3D Motion", "Tailwind"]
  },
  {
    title: "Sabsus Product",
    category: "Fintech Platform",
    videoSrc: "/videos/video_1.mp4",
    description: "End-to-end interface system for modern financial systems, tracking global money transfers, payment gateways, and real-time processing analytics.",
    technologies: ["React", "Design Systems", "Web App", "SEO"]
  },
  {
    title: "AirTexno",
    category: "Industrial E-Commerce",
    videoSrc: "/videos/video_2.mp4",
    description: "Crafting a premium e-commerce shopping experience for high-fidelity audio equipment, clean grids, and scroll-driven sound previews.",
    technologies: ["Next.js", "Framer Motion", "Tailwind v4", "eCommerce"]
  }
];

export default function PortfolioShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="work" className="w-full bg-black py-32 px-6 md:px-12 border-t border-border-token/10 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest text-accent-yellow font-bold mb-3 block">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-serif-light-italic italic text-white leading-tight">
              Crafting Interfaces <span className="font-display-regular-italic text-outline">That Convert</span> & Inspire
            </h2>
          </div>
          <p className="max-w-md text-muted-token/80 font-light text-sm md:text-base leading-relaxed">
            Every product is custom-designed, optimized for lightning-fast speeds, and packed with high-end micro-animations to increase user retention.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col rounded-2xl bg-zinc-950/40 border border-border-token/20 overflow-hidden transition-all duration-500 hover:border-accent-yellow/40 hover:scale-[1.02] shadow-2xl"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Top: Video Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <video
                  src={project.videoSrc}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                {/* Visual grid overlay inside video */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent pointer-events-none z-10" />
                
                {/* Tech Tags Badge (Float on Top Left) */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-1.5 max-w-[80%]">
                  {project.technologies.slice(0, 2).map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md bg-black/60 text-white border border-white/10 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Floating zoom indicator on top right */}
                <div className="absolute top-4 right-4 z-20 aspect-square w-8 rounded-full bg-black/60 flex items-center justify-center border border-white/10 backdrop-blur-sm text-white transform rotate-0 group-hover:rotate-90 group-hover:bg-accent-yellow group-hover:text-black transition-all duration-300">
                  <PlusIcon size={12} />
                </div>
              </div>

              {/* Bottom: Info Metadata */}
              <div className="p-6 md:p-8 flex flex-col flex-1 justify-between gap-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted-token/70 font-semibold mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-display-regular text-white group-hover:text-accent-yellow transition-colors duration-300 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm font-light text-muted-token leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Action button */}
                <div className="flex items-center gap-2 text-white font-medium text-sm group-hover:text-accent-yellow transition-colors duration-300 mt-auto cursor-pointer">
                  <span>View Project Details</span>
                  <ArrowRightIcon size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
