"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-furnace-black"
    >
      {/* Background Particle Animation (Subtle) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        {/* Placeholder for particle animation - using a static gradient for now */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(45,212,191,0.15),transparent_50%)]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left Column: Text */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="text-overline-custom text-mineral-teal mb-4 sm:mb-6 block">
                CARBON CAPTURE · INDUSTRIAL RETROFIT · INDIA
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-[72px] lg:text-[92px] font-display font-extrabold leading-[0.95] tracking-[-0.02em] text-mineral-off-white mb-6 sm:mb-8">
                Turn CO₂ and
                <br />
                industrial waste
                <br />
                into profit.
              </h1>

              <ul className="text-base sm:text-lg md:text-xl text-limestone-grey max-w-[560px] leading-[1.65] mb-8 sm:mb-10 space-y-2 list-disc pl-5 marker:text-mineral-teal">
                <li>
                  We build modular carbon capture plants for steel, cement, and
                  aluminium sites.
                </li>
                <li>
                  Our CarMa-Zero system converts flue-gas CO₂ and alkaline waste
                  into premium calcium carbonates.
                </li>
                <li>
                  We shift decarbonisation from a compliance cost to a revenue
                  line.
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-12 w-full sm:w-auto">
                <Link
                  href="#contact"
                  className="bg-mineral-teal text-furnace-black px-6 py-3 rounded-md text-base font-medium hover:bg-mineral-teal/90 transition-colors text-center h-12 flex items-center justify-center"
                >
                  Book a feasibility call →
                </Link>
                <Link
                  href="#technology"
                  className="bg-transparent border border-limestone-grey text-mineral-off-white px-6 py-3 rounded-md text-base font-medium hover:bg-white/5 transition-colors text-center h-12 flex items-center justify-center"
                >
                  Download tech brief
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-limestone-grey font-medium">
                <span>2026 Pilot Partner: Tata Steel</span>
                <span className="w-1 h-1 rounded-full bg-limestone-grey/50" />
                <span>ISO 14064 Certified</span>
                <span className="w-1 h-1 rounded-full bg-limestone-grey/50" />
                <span>Published in Nature Energy (2025)</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual */}
          <div className="lg:col-span-5 relative h-[42vh] sm:h-[50vh] lg:h-[70vh] w-full rounded-2xl overflow-hidden border border-white/10 bg-charcoal">
            {/* Abstract representation of the CarMa-Zero unit */}
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-furnace-black" />

            {/* Flow lines and glows */}
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-slag-amber/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-mineral-teal/20 rounded-full blur-3xl" />

            {/* Technical drawing placeholder */}
            <div className="absolute inset-0 flex items-center justify-center opacity-50">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full object-contain p-8"
              >
                <path
                  d="M100 100 L100 500 L150 500 L150 100 Z"
                  stroke="#2DD4BF"
                  strokeWidth="1.5"
                />
                <path
                  d="M250 200 L250 500 L300 500 L300 200 Z"
                  stroke="#E07B39"
                  strokeWidth="1.5"
                />
                <path
                  d="M150 400 L250 400"
                  stroke="#8A8A85"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="125"
                  cy="450"
                  r="10"
                  stroke="#2DD4BF"
                  strokeWidth="1.5"
                />
                <circle
                  cx="275"
                  cy="450"
                  r="10"
                  stroke="#E07B39"
                  strokeWidth="1.5"
                />
                <path d="M125 100 L125 50" stroke="#2DD4BF" strokeWidth="1.5" />
                <path
                  d="M275 200 L275 150"
                  stroke="#E07B39"
                  strokeWidth="1.5"
                />
                {/* Hexagon pattern */}
                <path
                  d="M275 300 L290 310 L290 330 L275 340 L260 330 L260 310 Z"
                  stroke="#F6F5F1"
                  strokeWidth="1"
                  opacity="0.5"
                />
                <path
                  d="M275 340 L290 350 L290 370 L275 380 L260 370 L260 350 Z"
                  stroke="#F6F5F1"
                  strokeWidth="1"
                  opacity="0.8"
                />
                <path
                  d="M275 380 L290 390 L290 410 L275 420 L260 410 L260 390 Z"
                  stroke="#F6F5F1"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            {/* Gradient overlay for text legibility on mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-furnace-black via-furnace-black/20 to-transparent lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
