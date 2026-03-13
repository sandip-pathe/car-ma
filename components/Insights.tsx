"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function Insights() {
  const insights = [
    {
      category: "CBAM",
      title: "What CBAM means for Indian steel exports in 2026",
      preview:
        "The EU's Carbon Border Adjustment Mechanism creates effective carbon taxes of 20–35% on Indian steel and aluminium exports.",
      date: "2026-02-15",
    },
    {
      category: "TECHNOLOGY",
      title: "Why integrated IAM outperforms standalone CCS capture systems",
      preview:
        "Integrated absorption-mineralisation (IAM) eliminates the costly thermal regeneration loop entirely, reducing energy consumption by ~60%.",
      date: "2026-01-28",
    },
    {
      category: "INDIA POLICY",
      title:
        "India's ₹39,000 Cr CCUS programme: what it means for plant operators",
      preview:
        "A breakdown of the new policy incentives for carbon capture, utilisation, and storage in hard-to-abate sectors.",
      date: "2026-01-10",
    },
  ];

  return (
    <section
      id="insights"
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
          <span className="text-overline-custom text-limestone-grey mb-6 block">
            INSIGHTS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05]">
            From the field.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {insights.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-charcoal text-mineral-off-white p-6 sm:p-8 md:p-10 rounded-xl group hover:bg-furnace-black transition-colors duration-300 flex flex-col h-full"
            >
              <span className="text-overline-custom text-mineral-teal mb-6 block">
                [{insight.category}]
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-semibold mb-4 leading-tight group-hover:text-mineral-teal transition-colors">
                <Link href="#">{insight.title}</Link>
              </h3>
              <p className="text-limestone-grey text-base leading-[1.65] mb-8 flex-grow">
                {insight.preview}
              </p>
              <div className="font-mono text-sm text-limestone-grey/60">
                {insight.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
