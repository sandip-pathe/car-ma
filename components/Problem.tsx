"use client";

import { motion } from "motion/react";

export default function Problem() {
  return (
    <section id="problem" className="bg-charcoal section-padding relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-overline-custom text-limestone-grey mb-6 block">
            THE PROBLEM
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] text-mineral-off-white mb-10 md:mb-12 max-w-3xl">
            Hard-to-abate industries
            <br className="hidden sm:block" />
            are facing a margin crisis.
          </h2>

          <div className="text-lg sm:text-xl md:text-2xl text-limestone-grey leading-[1.6] max-w-[720px] mb-14 md:mb-20">
            <p>
              The EU&apos;s Carbon Border Adjustment Mechanism (CBAM) imposes
              effective carbon taxes of 20–35% on Indian exports. Without
              documented low-carbon production, you lose your most valuable
              customers.
            </p>
          </div>
        </motion.div>

        {/* Pain Point Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              label: "REVENUE LOSS",
              metric: "20–25%",
              desc: "of plant revenue lost to emissions penalties today",
            },
            {
              label: "CONTRACT RISK",
              metric: "₹100Cr+",
              desc: "per plant in potential export contract exposure",
            },
            {
              label: "WASTE DISPOSAL COST",
              metric: "Paid to landfill.",
              desc: "Plants pay to dispose of alkaline waste that could be an asset",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-furnace-black p-6 sm:p-8 md:p-10 border-l border-mineral-teal flex flex-col"
            >
              <span className="text-overline-custom text-limestone-grey mb-6">
                [{card.label}]
              </span>
              <div className="font-mono text-4xl md:text-5xl font-bold text-mineral-off-white mb-4 tracking-tight">
                {card.metric}
              </div>
              <p className="text-limestone-grey text-base leading-[1.7]">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Transition Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-mineral-teal via-transparent to-mineral-teal opacity-50" />
    </section>
  );
}
