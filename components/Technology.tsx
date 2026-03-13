"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Technology() {
  const [openPanel, setOpenPanel] = useState<number | null>(null);

  const togglePanel = (index: number) => {
    setOpenPanel(openPanel === index ? null : index);
  };

  return (
    <section id="technology" className="bg-furnace-black section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-20"
        >
          <span className="text-overline-custom text-limestone-grey mb-6 block">
            HOW CARMA-ZERO WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] text-mineral-off-white">
            Three steps.
            <br className="hidden sm:block" />
            Nothing else.
          </h2>
        </motion.div>

        {/* Process Diagram */}
        <div className="mb-16 md:mb-24 relative">
          {/* Desktop Horizontal Flow */}
          <div className="hidden lg:grid grid-cols-3 gap-8 relative">
            {/* Connector Line */}
            <div className="absolute top-8 left-1/6 right-1/6 h-[1.5px] bg-white/10 z-0">
              <motion.div
                className="h-full bg-mineral-teal"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: "linear" }}
              />
            </div>

            {[
              {
                stage: "STAGE 01",
                title: "Absorption",
                desc: "Flue gas enters the absorption column. CO₂ is captured with high efficiency. No heat required.",
                icon: (
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="16" y="8" width="16" height="32" rx="2" />
                    <path d="M16 16h16M16 24h16M16 32h16" />
                    <path d="M24 40v8M20 48h8" />
                  </svg>
                ),
              },
              {
                stage: "STAGE 02",
                title: "Mineralisation",
                desc: "CO₂-loaded absorbent contacts alkaline waste. Solvent regenerates at ambient conditions — no steam stripper.",
                icon: (
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 16h32v16c0 8.837-7.163 16-16 16S8 40.837 8 32V16z" />
                    <path d="M16 8v8M32 8v8M24 16v24" />
                    <circle cx="24" cy="28" r="4" />
                  </svg>
                ),
              },
              {
                stage: "STAGE 03",
                title: "Product",
                desc: "Solid CaCO₃ precipitates. Processed into premium-grade PCC. Ready for market.",
                icon: (
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M24 8l12 20H12L24 8z" />
                    <path d="M24 28v12M18 40h12" />
                    <circle cx="24" cy="20" r="2" />
                  </svg>
                ),
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.4 }}
                className="relative z-10 flex flex-col"
              >
                <div className="w-16 h-16 bg-furnace-black border-2 border-mineral-teal rounded-full flex items-center justify-center text-mineral-teal mb-8 mx-auto">
                  {step.icon}
                </div>
                <span className="text-overline-custom text-limestone-grey mb-2">
                  {step.stage}
                </span>
                <h3 className="text-xl font-display font-semibold text-mineral-off-white mb-4">
                  [{step.title}]
                </h3>
                <p className="text-limestone-grey text-base leading-[1.7]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mobile Vertical Flow */}
          <div className="lg:hidden flex flex-col gap-10 sm:gap-12 relative">
            <div className="absolute top-8 bottom-8 left-8 w-[1.5px] bg-white/10 z-0">
              <motion.div
                className="w-full bg-mineral-teal"
                initial={{ height: "0%" }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "linear" }}
              />
            </div>

            {[
              {
                stage: "STAGE 01",
                title: "Absorption",
                desc: "Flue gas enters the absorption column. CO₂ is captured with high efficiency. No heat required.",
              },
              {
                stage: "STAGE 02",
                title: "Mineralisation",
                desc: "CO₂-loaded absorbent contacts alkaline waste. Solvent regenerates at ambient conditions — no steam stripper.",
              },
              {
                stage: "STAGE 03",
                title: "Product",
                desc: "Solid CaCO₃ precipitates. Processed into premium-grade PCC. Ready for market.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative z-10 flex gap-4 sm:gap-6 pl-2 sm:pl-4"
              >
                <div className="w-8 h-8 bg-furnace-black border-2 border-mineral-teal rounded-full flex items-center justify-center text-mineral-teal shrink-0 mt-1">
                  <span className="text-xs font-mono">{i + 1}</span>
                </div>
                <div>
                  <span className="text-overline-custom text-limestone-grey mb-1 block">
                    {step.stage}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-mineral-off-white mb-2">
                    [{step.title}]
                  </h3>
                  <p className="text-limestone-grey text-base leading-[1.7]">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Accordions */}
        <div className="max-w-3xl border-t border-white/10 mb-12 md:mb-16">
          {[
            {
              title: "+ What does installation actually involve?",
              content: (
                <div className="font-mono text-sm text-limestone-grey py-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-mineral-off-white">Temperature:</span>{" "}
                    Ambient (20-40°C)
                    <br />
                    <span className="text-mineral-off-white">
                      Pressure:
                    </span>{" "}
                    Atmospheric
                    <br />
                    <span className="text-mineral-off-white">
                      Solvent:
                    </span>{" "}
                    Proprietary amine blend
                    <br />
                  </div>
                  <div>
                    <span className="text-mineral-off-white">Footprint:</span>{" "}
                    Modular skids (20ft/40ft)
                    <br />
                    <span className="text-mineral-off-white">
                      Utilities:
                    </span>{" "}
                    Minimal cooling water
                    <br />
                    <span className="text-mineral-off-white">
                      Downtime:
                    </span>{" "}
                    Tie-in during standard maintenance
                    <br />
                  </div>
                </div>
              ),
            },
            {
              title: "+ How does this compare to conventional CCS?",
              content: (
                <div className="font-mono text-sm text-limestone-grey py-6 overflow-x-auto">
                  <table className="w-full text-left min-w-[500px]">
                    <thead>
                      <tr className="text-mineral-off-white border-b border-white/10">
                        <th className="pb-2 font-normal">Parameter</th>
                        <th className="pb-2 font-normal">Conventional Amine</th>
                        <th className="pb-2 font-normal">CarMa-Zero IAM</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-2">Regeneration Heat</td>
                        <td className="py-2">120-140°C Steam</td>
                        <td className="py-2 text-mineral-teal">
                          None (Chemical)
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2">CO2 State</td>
                        <td className="py-2">Supercritical Gas</td>
                        <td className="py-2 text-mineral-teal">
                          Solid Mineral
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2">Storage Needs</td>
                        <td className="py-2">Geological Pipeline</td>
                        <td className="py-2 text-mineral-teal">
                          Warehouse/Silo
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ),
            },
          ].map((accordion, i) => (
            <div key={i} className="border-b border-white/10">
              <button
                onClick={() => togglePanel(i)}
                className="w-full py-6 flex items-center justify-between text-left text-mineral-off-white hover:text-mineral-teal transition-colors"
              >
                <span className="font-medium pr-4">{accordion.title}</span>
                {openPanel === i ? (
                  <Minus size={20} className="shrink-0" />
                ) : (
                  <Plus size={20} className="shrink-0" />
                )}
              </button>
              {openPanel === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  {accordion.content}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Closer */}
        <p className="text-sm text-limestone-grey max-w-3xl border-l border-white/10 pl-6">
          Based on integrated absorption-mineralisation (IAM) — a scientifically
          validated approach with published peer-reviewed evidence from multiple
          independent research groups globally.
        </p>
      </div>
    </section>
  );
}
