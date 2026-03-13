"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function Partnerships() {
  return (
    <section id="partnerships" className="bg-charcoal section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-20"
        >
          <span className="text-overline-custom text-limestone-grey mb-6 block">
            ECOSYSTEM
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] text-mineral-off-white">
            Working with industry,
            <br className="hidden sm:block" />
            policy and capital.
          </h2>
        </motion.div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-16 md:mb-24">
          {[
            {
              title: "INDUSTRIAL PARTNERS",
              desc: "We work with steel, cement and aluminium plant operators on feasibility studies, pilot deployments and long-term contracts.",
              link: "Become a pilot partner",
            },
            {
              title: "POLICY & REGULATORY",
              desc: "Aligned with India's ₹39,000 crore CCUS programme and structured for CBAM compliance from day one.",
              link: "CBAM documentation",
            },
            {
              title: "INVESTORS & CAPITAL",
              desc: "Backed by climate investors who believe decarbonisation needs economic models, not just moral mandates.",
              link: "Investment enquiries",
            },
          ].map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <h3 className="font-mono text-sm font-semibold text-mineral-off-white tracking-wider mb-4 uppercase">
                {pillar.title}
              </h3>
              <div className="h-px w-full bg-white/10 mb-6" />
              <p className="text-limestone-grey text-base leading-[1.65] mb-8 flex-grow">
                {pillar.desc}
              </p>
              <Link
                href="#contact"
                className="text-mineral-teal font-medium hover:text-mineral-teal/80 transition-colors inline-flex items-center"
              >
                → {pillar.link}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Bar */}
      <div className="w-full bg-mineral-teal py-10 md:py-12">
        <div className="container-custom flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-lg sm:text-xl md:text-2xl font-display font-semibold text-furnace-black m-0">
            Manufacturer, investor, or ecosystem partner?
            <br className="hidden md:block" />
            Tell us where you&apos;re coming from.
          </p>
          <Link
            href="#contact"
            className="bg-furnace-black text-mineral-off-white px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base font-medium hover:bg-furnace-black/90 transition-colors whitespace-nowrap w-full sm:w-auto text-center"
          >
            Start a conversation →
          </Link>
        </div>
      </div>
    </section>
  );
}
