import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-furnace-black border-t border-white/5 pt-12 sm:pt-16 pb-8">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sm:gap-8 mb-12 sm:mb-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 bg-mineral-teal rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-furnace-black rounded-full" />
            </div>
            <span className="font-display font-bold text-xl text-mineral-off-white">
              Carbon Matter
            </span>
          </Link>

          <nav className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 text-sm font-medium text-limestone-grey">
            <Link
              href="#technology"
              className="hover:text-mineral-teal transition-colors"
            >
              Technology
            </Link>
            <Link
              href="#applications"
              className="hover:text-mineral-teal transition-colors"
            >
              Applications
            </Link>
            <Link
              href="#team"
              className="hover:text-mineral-teal transition-colors"
            >
              About
            </Link>
            <Link
              href="#insights"
              className="hover:text-mineral-teal transition-colors"
            >
              Insights
            </Link>
          </nav>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8 mb-12 sm:mb-16 text-sm text-limestone-grey">
          <div>
            <p className="text-mineral-off-white font-medium mb-1">
              Carbon Matter / CarMa-Zero
            </p>
            <p>Industrial decarbonisation, India</p>
          </div>

          <div className="text-left md:text-right">
            <p className="mb-1">
              Contact:{" "}
              <a
                href="mailto:samiksha.patel@carma-zero.com"
                className="text-mineral-off-white hover:text-mineral-teal transition-colors"
              >
                samiksha.patel@carma-zero.com
              </a>
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-mineral-off-white hover:text-mineral-teal transition-colors"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-xs text-limestone-grey/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Carbon Matter. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
