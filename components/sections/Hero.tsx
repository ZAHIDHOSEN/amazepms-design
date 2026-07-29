"use client"
import { ArrowRight, Building2, ShieldCheck, Sparkles, Users } from "lucide-react";
import {motion} from "framer-motion"
import Link from "next/link";



const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};
 
const itemVariant = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};
 
const stats = [
  { icon: Building2, value: "20M+", label: "Sq. Ft. Managed" },
  { icon: Users, value: "15,000+", label: "Professionals" },
  { icon: ShieldCheck, value: "200+", label: "Trusted Clients" },
];



export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-slate-950 flex items-center pt-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),
        linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[64px_64px]" />
 
        {/* Animated gradient blobs */}
        <motion.div
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-32 h-125 w-125 rounded-full bg-indigo-600/30 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 40, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-24 h-137.5 w-137.5 rounded-full bg-cyan-500/20 blur-[130px]"
        />
 
        {/*  bottom for smooth section transition */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-slate-950 to-transparent" />
      </div>
 
      {/* Content */}
      <motion.div
        variants={containerVariant}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl px-6 py-32 text-center"
      >
        {/* Eyebrow badge */}
        <motion.div
          variants={itemVariant}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10
           bg-slate-900/70 px-4 py-2 backdrop-blur-xl"
        >
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <span className="text-sm text-slate-300">
            India&apos;s Trusted Property Management Partner Since 2001
          </span>
        </motion.div>
 
        {/* Headline */}
        <motion.h1
          variants={itemVariant}
          className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Property Management,
          <br />
          <span className="bg-linear-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Reimagined for Scale
          </span>
        </motion.h1>
 
        {/* Sub-paragraph */}
        <motion.p
          variants={itemVariant}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl"
        >
          From housekeeping to security, MEP to landscaping — we run the
          invisible operations that keep your spaces safe, clean, and
          effortlessly maintained.
        </motion.p>
 
        {/* CTAs */}
        <motion.div
          variants={itemVariant}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl
           bg-indigo-600 px-7 py-3.5 font-medium text-white transition-colors hover:bg-indigo-700">
            <span className="relative z-10">Get a Free Consultation</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
 
         <Link href={`/services`}>
          <button className="rounded-xl border border-white/10 bg-slate-900/70 px-7 py-3.5 font-medium
           text-white backdrop-blur-xl transition-colors hover:bg-slate-800">
            Explore Our Services
          </button>
         </Link>
        </motion.div>
 
        {/* * Stat cards  * */}
        <motion.div
          variants={itemVariant}
          className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <motion.div
              key={label}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl"
            >
              <Icon className="mx-auto mb-3 h-6 w-6 text-cyan-400" />
              <div className="text-2xl font-semibold text-white">{value}</div>
              <div className="mt-1 text-sm text-slate-300">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
 
      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400"
      >
        <div className="h-9 w-5 rounded-full border border-white/20 p-1">
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        </div>
      </motion.div>
    </section>
  )}
  