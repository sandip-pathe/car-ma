"use client";

import { motion } from "motion/react";
import { ArrowRight, Zap, PiggyBank, BarChart3 } from "lucide-react";

export default function Solution() {
  return (
    <section
      id="solution"
      className="bg-gradient-to-b from-charcoal to-calcite-white text-deep-graphite pt-0 pb-24 md:pb-40"
    >
      {/* Cinematic Split */}
      <div className="w-full flex flex-col md:flex-row min-h-[60vh] relative mb-16 md:mb-24">
        {/* Left: Dark */}
        <div className="flex-1 bg-furnace-black p-6 sm:p-8 md:p-16 flex flex-col justify-end relative overflow-hidden min-h-[36vh] md:min-h-full">
          <div className="absolute inset-0 opacity-30 bg-[url('https://i.pinimg.com/1200x/0d/b1/0b/0db10bdde91f627ee2e98a85e576c7c4.jpg')] bg-cover bg-center grayscale mix-blend-overlay" />
          <div className="relative z-10">
            <span className="text-overline-custom text-slag-amber mb-2 block">
              BEFORE
            </span>
            <p className="text-mineral-off-white text-lg font-medium">
              Flue gas. Alkaline slag. CO₂ penalties.
            </p>
          </div>
        </div>

        {/* Right: Light */}
        <div className="flex-1 bg-calcite-white p-6 sm:p-8 md:p-16 flex flex-col justify-end relative overflow-hidden min-h-[36vh] md:min-h-full">
          <div className="absolute inset-0 opacity-40 bg-[url('https://i.pinimg.com/1200x/9c/3a/98/9c3a987bbe5d8c9770a415c1caf43752.jpg')] bg-cover bg-center mix-blend-multiply" />
          <div className="relative z-10">
            <span className="text-overline-custom text-mineral-teal mb-2 block">
              AFTER
            </span>
            <p className="text-deep-graphite text-lg font-medium">
              Premium calcium carbonate. New revenue. Decarbonised plant.
            </p>
          </div>
        </div>

        {/* Central Overlay Diagram */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 bg-charcoal rounded-full border-4 border-mineral-teal hidden md:flex items-center justify-center shadow-2xl z-20">
          <div className="text-center">
            <div className="font-display font-bold text-mineral-off-white text-xl mb-2">
              CarMa-Zero
            </div>
            <div className="flex items-center justify-center gap-2 text-mineral-teal">
              <ArrowRight size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] mb-6 md:mb-8">
            Two problems,
            <br className="hidden sm:block" />
            One Elegant Solution
          </h2>
          <p className="text-base sm:text-lg md:text-xl leading-[1.65] max-w-[660px] mx-auto text-deep-graphite/80">
            CarMa-Zero is a modular carbon capture plant that bolts onto your
            existing site. It absorbs CO₂ from your flue gas and reacts it with
            your alkaline waste. The output is high-grade calcium carbonate
            produced on-site. No compression. No transport. No geological
            storage.
            <br />
            <br />
            The mineralisation reaction itself provides the regeneration energy.
            This eliminates the steam stripper, reducing energy consumption by
            60% and cutting capex to a fraction of conventional systems.
          </p>
        </motion.div>

        {/* Value Prop Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {[
            {
              icon: (
                <BarChart3
                  className="text-mineral-teal mb-6"
                  size={32}
                  strokeWidth={1.5}
                />
              ),
              title: "Up to 90% capture",
              desc: "efficiency",
            },
            {
              icon: (
                <Zap
                  className="text-mineral-teal mb-6"
                  size={32}
                  strokeWidth={1.5}
                />
              ),
              title: "~60% less energy",
              desc: "than conventional CCS",
            },
            {
              icon: (
                <PiggyBank
                  className="text-mineral-teal mb-6"
                  size={32}
                  strokeWidth={1.5}
                />
              ),
              title: "~10% of conventional",
              desc: "CCS capex",
            },
            {
              icon: (
                <ArrowRight
                  className="text-mineral-teal mb-6"
                  size={32}
                  strokeWidth={1.5}
                />
              ),
              title: "Revenue from",
              desc: "CO₂ products on-site",
            },
          ].map((tile, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-charcoal p-6 sm:p-8 md:p-10 rounded-xl border border-white/5"
            >
              {tile.icon}
              <h3 className="text-xl md:text-2xl font-display font-semibold text-mineral-off-white mb-2">
                {tile.title}
              </h3>
              <p className="text-limestone-grey text-base">{tile.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
