"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function Applications() {
  const applications = [
    {
      title: "Steel Plants",
      tag: "1.8 tCO₂ / t crude steel",
      desc: "Blast furnaces and DRI processes generate massive CO₂ volumes, while steelmaking slag creates disposal costs. CarMa-Zero solves both simultaneously, converting your most abundant alkaline waste into premium calcium carbonates.",
      link: "Assess steel plant fit →",
      icon: (
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M16 56h32M24 56V24l-8-8v-8h32v8l-8 8v32" />
          <path d="M24 32h16M24 40h16M24 48h16" />
          <path d="M32 8v16" strokeDasharray="2 2" />
        </svg>
      ),
    },
    {
      title: "Cement Production",
      tag: "~800 kg CO₂ / t cement",
      desc: "Limestone calcination makes CO₂ emissions unavoidable. CarMa-Zero uses your kiln dust and scrubber residues as mineralisation feedstock, creating a CBAM-ready product story for European buyers without altering your core process.",
      link: "Assess cement plant fit →",
      icon: (
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M8 40l48-16v16L8 56V40z" />
          <path d="M16 37v16M32 32v16M48 26v16" />
          <circle cx="56" cy="24" r="4" />
          <circle cx="8" cy="40" r="4" />
        </svg>
      ),
    },
    {
      title: "Aluminium & Non-Ferrous",
      tag: "High process temperature",
      desc: "High-temperature smelting produces concentrated emissions, while red mud disposal is an escalating environmental liability. CarMa-Zero captures the gas and carbonates the waste, neutralizing two critical regulatory risks.",
      link: "Assess aluminium plant fit →",
      icon: (
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="8" y="24" width="48" height="24" />
          <path d="M16 24V16h32v8M24 48v8M40 48v8" />
          <path d="M16 32h32M16 40h32" strokeDasharray="4 4" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="applications"
      className="bg-calcite-white text-deep-graphite section-padding"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-overline-custom text-slag-amber mb-6 block">
            WHERE WE DEPLOY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] mb-6 md:mb-8">
            Built for industries where
            <br className="hidden sm:block" />
            decarbonisation is hardest.
          </h2>
          <p className="text-base sm:text-lg leading-[1.65] max-w-[560px] text-deep-graphite/80">
            We focus exclusively on hard-to-abate sectors — industries where
            process emissions are unavoidable and the standard playbook of
            renewable energy switches doesn&apos;t apply. These are the
            industries that need a fundamentally different solution, not just a
            cleaner fuel.
          </p>
        </motion.div>

        {/* Application Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-16 md:mb-20">
          {applications.map((app, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-charcoal text-mineral-off-white p-6 sm:p-8 md:p-10 rounded-xl group hover:bg-furnace-black transition-colors duration-300 flex flex-col h-full"
            >
              <div className="text-deep-graphite mb-8 opacity-20 group-hover:opacity-100 group-hover:text-mineral-teal transition-all duration-300">
                {app.icon}
              </div>
              <span className="font-mono text-sm text-slag-amber mb-4 block">
                {app.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold mb-4">
                {app.title}
              </h3>
              <p className="text-limestone-grey text-base leading-[1.65] mb-8 flex-grow">
                {app.desc}
              </p>
              <Link
                href="#contact"
                className="text-mineral-teal font-medium hover:text-mineral-teal/80 transition-colors inline-flex items-center"
              >
                {app.link}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-width Bar */}
      <div className="w-full bg-mineral-teal py-6 overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm md:text-base font-medium text-furnace-black text-center">
            <span>Lower penalty exposure</span>
            <span className="w-1.5 h-1.5 rounded-full bg-furnace-black/30 hidden sm:block" />
            <span>New product revenue</span>
            <span className="w-1.5 h-1.5 rounded-full bg-furnace-black/30 hidden sm:block" />
            <span>CBAM-ready documentation</span>
            <span className="w-1.5 h-1.5 rounded-full bg-furnace-black/30 hidden sm:block" />
            <span>Reduced waste costs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
