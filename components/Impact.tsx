"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1800; // 1.8s
      const increment = end / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="bg-furnace-black section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-20 text-center"
        >
          <span className="text-overline-custom text-electric-lime mb-6 block">
            THE ECONOMICS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] text-mineral-off-white">
            Decarbonisation that
            <br className="hidden sm:block" />
            strengthens your margins.
          </h2>
        </motion.div>

        {/* Metrics Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-20 md:mb-32">
          {[
            {
              value: 90,
              suffix: "%",
              label: "CO₂ capture efficiency",
              desc: "Meets the strictest international compliance standards.",
            },
            {
              prefix: "~",
              value: 60,
              suffix: "%",
              label: "Energy reduction vs standard CCS",
              desc: "Maintains your operational margins.",
            },
            {
              prefix: "~",
              value: 10,
              suffix: "%",
              label: "Of conventional CCS capex",
              desc: "Transforms the ROI of industrial decarbonisation.",
            },
          ].map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center md:text-left"
            >
              <div className="font-mono text-5xl sm:text-6xl md:text-[72px] lg:text-[100px] font-bold text-electric-lime leading-none mb-4 tracking-tight">
                {metric.prefix}
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="font-display text-xl font-semibold text-mineral-off-white mb-6">
                {metric.label}
              </div>
              <div className="h-px w-full bg-white/10 mb-6" />
              <p className="text-limestone-grey text-base leading-[1.65]">
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 overflow-x-auto"
        >
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="border-b border-white/20">
                <th className="py-4 px-4 font-sans text-sm text-limestone-grey font-medium uppercase tracking-wider w-1/3"></th>
                <th className="py-4 px-4 font-sans text-sm text-limestone-grey font-medium uppercase tracking-wider w-1/3">
                  CONVENTIONAL CCS
                </th>
                <th className="py-4 px-4 font-sans text-sm text-mineral-teal font-medium uppercase tracking-wider w-1/3">
                  CARMA-ZERO
                </th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {[
                {
                  label: "Capture efficiency",
                  conv: "70–85%",
                  carma: "Up to 90%",
                },
                {
                  label: "Energy consumption",
                  conv: "3.5–4 GJ/t CO₂",
                  carma: "~60% lower",
                },
                {
                  label: "Capex (relative)",
                  conv: "100% baseline",
                  carma: "~10% baseline",
                },
                {
                  label: "CO₂ output format",
                  conv: "Compressed gas (storage)",
                  carma: "Solid CaCO₃ (sellable)",
                },
                {
                  label: "Waste feedstock used",
                  conv: "No",
                  carma: "Yes (dual value)",
                },
                {
                  label: "On-site footprint",
                  conv: "Large, standalone",
                  carma: "Modular, retrofit",
                },
                {
                  label: "Revenue generated",
                  conv: "Zero",
                  carma: "PCC product sales",
                },
                {
                  label: "CBAM documentation",
                  conv: "Partial",
                  carma: "Full embedded CO₂ proof",
                },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-4 font-sans text-mineral-off-white">
                    {row.label}
                  </td>
                  <td className="py-4 px-4 text-limestone-grey">{row.conv}</td>
                  <td className="py-4 px-4 text-mineral-teal">{row.carma}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <div className="text-center">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center bg-mineral-teal text-furnace-black px-8 py-4 rounded-md text-base font-medium hover:bg-mineral-teal/90 transition-colors"
          >
            See how this pencils out for your plant →
          </Link>
        </div>
      </div>
    </section>
  );
}
