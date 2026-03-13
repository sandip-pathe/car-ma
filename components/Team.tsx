"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";

export default function Team() {
  return (
    <section
      id="team"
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
            THE TEAM
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[52px] font-display font-bold leading-[1.05] mb-6 max-w-3xl">
            Built by people who believe
            <br className="hidden sm:block" />
            decarbonisation must work
            <br className="hidden sm:block" />
            economically — or it won&apos;t work at all.
          </h2>
          <p className="text-base sm:text-lg text-limestone-grey max-w-2xl leading-[1.65]">
            Carbon Matter is a deep-tech climate company building profitable
            retrofit carbon capture systems for India&apos;s heavy industry.
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20 md:mb-32">
          {[
            {
              name: "Samiksha Patel",
              role: "Co-Founder",
              bio: "I spent a decade watching heavy industry struggle with decarbonisation because the economics never made sense. I'm building Carbon Matter to solve this for the industries that need it most.",
              image:
                "https://i.pinimg.com/736x/22/7e/46/227e46def74e8c9202c42b1a07aaae77.jpg",
            },
            {
              name: "Ayush Mann",
              role: "Co-Founder & CTO",
              bio: "Scaling novel mineralisation processes from the lab to industrial pilots showed me that chemistry isn't the bottleneck—integration is. I build systems that actually work in the field.",
              image:
                "https://i.pinimg.com/736x/be/a6/80/bea6806677f01ea53989bfb1e1e541b7.jpg",
            },
            {
              name: "Dr. R. Sharma",
              role: "Chief Scientist",
              bio: "After years of researching low-energy CO₂ conversion pathways, I realized that integrated absorption-mineralisation (IAM) was the only viable path forward. Now, we are making it a reality.",
              image:
                "https://i.pinimg.com/1200x/67/f4/d2/67f4d205c99b41060eead2d5b7e6687b.jpg",
            },
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full mb-6 overflow-hidden rounded-lg bg-charcoal">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover mix-blend-luminosity opacity-90 hover:mix-blend-normal hover:opacity-100 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle Mineral Teal duotone overlay */}
                <div className="absolute inset-0 bg-mineral-teal/10 mix-blend-color pointer-events-none" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xl sm:text-2xl font-display font-bold">
                  {member.name}
                </h3>
                <Link
                  href="#"
                  className="text-limestone-grey hover:text-mineral-teal transition-colors"
                >
                  <Linkedin size={20} strokeWidth={1.5} />
                </Link>
              </div>
              <p className="text-base font-medium text-limestone-grey mb-4">
                {member.role}
              </p>
              <p className="text-sm text-deep-graphite/80 leading-[1.6]">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Conviction Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-[1.1] text-deep-graphite mb-6">
            &quot;We don&apos;t build compliance tools.
            <br className="hidden sm:block" />
            We build profitable industrial infrastructure.&quot;
          </h3>
          <p className="text-lg sm:text-xl font-medium text-mineral-teal">
            — Samiksha Patel
          </p>
        </motion.div>
      </div>
    </section>
  );
}
