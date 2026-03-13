"use client";

import { motion } from "motion/react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-furnace-black section-padding border-t border-white/5"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-display font-bold leading-[1.05] text-mineral-off-white mb-6 md:mb-8">
              Every plant is different.
              <br className="hidden sm:block" />
              We start with yours.
            </h2>
            <p className="text-base sm:text-lg text-limestone-grey leading-[1.65] mb-5 sm:mb-6 max-w-[480px]">
              Share your plant&apos;s basics — industry, location, rough annual
              emissions — and we&apos;ll come back with a preliminary view on
              technical fit and what the economics could look like.
            </p>
            <p className="text-base sm:text-lg text-limestone-grey leading-[1.65] mb-5 sm:mb-6 max-w-[480px]">
              No pitch deck, no hard sell. Just an honest feasibility view.
            </p>
            <p className="text-base font-medium text-mineral-off-white leading-[1.65] mb-12 max-w-[480px]">
              One of our engineers will respond within 48 hours — not a sales
              rep, not an auto-reply.
            </p>

            <div className="font-mono text-sm text-mineral-teal flex flex-col gap-2">
              <a
                href="mailto:samiksha.patel@carma-zero.com"
                className="hover:text-mineral-off-white transition-colors"
              >
                samiksha.patel@carma-zero.com
              </a>
              <a
                href="mailto:ayush.mann@carma-zero.com"
                className="hover:text-mineral-off-white transition-colors"
              >
                ayush.mann@carma-zero.com
              </a>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-charcoal p-6 sm:p-8 md:p-10 rounded-xl border border-white/5"
          >
            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-mineral-off-white"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="bg-furnace-black border border-limestone-grey/30 rounded-md px-4 py-3 text-mineral-off-white focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="org"
                    className="text-sm font-medium text-mineral-off-white"
                  >
                    Organisation
                  </label>
                  <input
                    type="text"
                    id="org"
                    className="bg-furnace-black border border-limestone-grey/30 rounded-md px-4 py-3 text-mineral-off-white focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="role"
                    className="text-sm font-medium text-mineral-off-white"
                  >
                    Role
                  </label>
                  <select
                    id="role"
                    className="bg-furnace-black border border-limestone-grey/30 rounded-md px-4 py-3 text-mineral-off-white focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all appearance-none"
                  >
                    <option value="">Select role...</option>
                    <option value="operations">Operations</option>
                    <option value="sustainability">Sustainability</option>
                    <option value="finance">Finance</option>
                    <option value="investor">Investor</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="industry"
                    className="text-sm font-medium text-mineral-off-white"
                  >
                    Industry
                  </label>
                  <select
                    id="industry"
                    className="bg-furnace-black border border-limestone-grey/30 rounded-md px-4 py-3 text-mineral-off-white focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all appearance-none"
                  >
                    <option value="">Select industry...</option>
                    <option value="steel">Steel</option>
                    <option value="cement">Cement</option>
                    <option value="aluminium">Aluminium</option>
                    <option value="chemicals">Chemicals</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="emissions"
                  className="text-sm font-medium text-mineral-off-white"
                >
                  Annual plant emissions (optional)
                </label>
                <input
                  type="text"
                  id="emissions"
                  className="bg-furnace-black border border-limestone-grey/30 rounded-md px-4 py-3 text-mineral-off-white focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-mineral-off-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="bg-furnace-black border border-limestone-grey/30 rounded-md px-4 py-3 text-mineral-off-white focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-mineral-teal text-furnace-black px-8 py-4 rounded-md text-base font-medium hover:bg-mineral-teal/90 transition-colors w-full mt-2"
              >
                Send →
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
