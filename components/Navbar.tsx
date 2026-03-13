"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Technology", href: "#technology" },
    { name: "Applications", href: "#applications" },
    { name: "About", href: "#team" },
    { name: "Insights", href: "#insights" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-furnace-black/85 backdrop-blur-[20px] border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container-custom flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 z-50">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-mineral-teal rounded-sm flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-furnace-black rounded-full" />
          </div>
          <div className="flex items-baseline gap-4">
            <span className="font-display font-bold text-lg sm:text-xl hidden sm:block text-mineral-off-white">
              Carbon Matter
            </span>
            <span className="font-mono text-[10px] text-mineral-teal hidden lg:block tracking-wider opacity-80">
              90% CAPTURE EFFICIENCY
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-mineral-off-white/80 hover:text-mineral-teal transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-mineral-teal text-furnace-black px-6 py-2.5 rounded-md text-sm font-medium hover:bg-mineral-teal/90 transition-colors"
          >
            Book a Call →
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-mineral-off-white z-50 p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-furnace-black z-40 flex flex-col items-center justify-center gap-8"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-display font-semibold text-mineral-off-white hover:text-mineral-teal transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 bg-mineral-teal text-furnace-black px-8 py-4 rounded-md text-lg font-medium hover:bg-mineral-teal/90 transition-colors"
              >
                Book a Call →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
