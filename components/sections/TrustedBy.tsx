"use client";
import { motion } from "framer-motion";
import { Building, ShieldCheck, Hotel, Home as HomeIcon, Warehouse, Key } from "lucide-react";

const companies = [
  { name: "Skyline Properties", icon: Building },
  { name: "Urban Living Co.", icon: HomeIcon },
  { name: "Apex Management", icon: ShieldCheck },
  { name: "Grand Luxe Hotels", icon: Hotel },
  { name: "Prime Estate Group", icon: Key },
  { name: "Metro Haven Warehouses", icon: Warehouse },
];

export default function TrustedBySection() {
  return (
    <section className="py-12 border-y border-slate-800/60 bg-slate-950/50 backdrop-blur-md overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Trusted by <span className="text-cyan-400 font-bold">500+</span> top real estate & property management leaders globally
        </p>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative flex overflow-x-hidden mask-[linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
        
        {/* Animated Marquee Strip 1 */}
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
          className="flex shrink-0 items-center gap-12 pr-12"
        >
          {companies.map((company, index) => {
            const Icon = company.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              >
                <Icon className="h-6 w-6 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                <span className="text-lg font-semibold tracking-wide font-mono">
                  {company.name}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Animated Marquee Strip 2*/}
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
          className="flex shrink-0 items-center gap-12 pr-12"
        >
          {companies.map((company, index) => {
            const Icon = company.icon;
            return (
              <div
                key={`dup-${index}`}
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              >
                <Icon className="h-6 w-6 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                <span className="text-lg font-semibold tracking-wide font-mono">
                  {company.name}
                </span>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}