"use client";

import { motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Sparkles,
  Settings,
  Trees,
  Headphones,
} from "lucide-react";

const services = [
  {
    title: "Facility Management",
    description:
      "Complete facility operations management ensuring safe, efficient, and well-maintained properties.",
    icon: Building2,
  },
  {
    title: "Security Services",
    description:
      "Professional security solutions with trained personnel to protect your assets and people.",
    icon: ShieldCheck,
  },
  {
    title: "Housekeeping Services",
    description:
      "Reliable cleaning and maintenance services to keep your spaces hygienic and comfortable.",
    icon: Sparkles,
  },
  {
    title: "MEP Maintenance",
    description:
      "Mechanical, electrical, and plumbing solutions for smooth property operations.",
    icon: Settings,
  },
  {
    title: "Landscaping",
    description:
      "Creating beautiful and sustainable outdoor environments with expert care.",
    icon: Trees,
  },
  {
    title: "Help Desk Support",
    description:
      "Dedicated support services for quick issue resolution and better experiences.",
    icon: Headphones,
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const card = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

export default function Services() {
  return (
    <section className="relative bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400">
            Our Services
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Complete Property Management Solutions
          </h2>

          <p className="mt-5 text-lg text-slate-400">
            From daily operations to advanced maintenance, we deliver
            reliable solutions that keep your properties running smoothly.
          </p>
        </motion.div>


        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={card}
                whileHover={{
                  y: -8,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
                className="
                group rounded-3xl
                border border-white/10
                bg-slate-900/70
                p-8
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-indigo-500/40
                "
              >
                <div className="
                  flex h-14 w-14 items-center justify-center
                  rounded-2xl
                  bg-indigo-500/10
                  text-cyan-400
                  transition-all
                  duration-300
                  group-hover:bg-indigo-500/20
                ">
                  <Icon className="h-7 w-7" />
                </div>


                <h3 className="mt-6 text-xl font-semibold text-white">
                  {service.title}
                </h3>


                <p className="mt-3 leading-relaxed text-slate-400">
                  {service.description}
                </p>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}