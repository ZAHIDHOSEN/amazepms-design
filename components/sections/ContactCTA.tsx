"use client";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
          relative overflow-hidden rounded-3xl
          border border-white/10
          bg-slate-900/70
          px-6 py-16
          text-center
          backdrop-blur-xl
          sm:px-12
          "
        >

          {/* Icon */}
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
            <PhoneCall className="h-7 w-7" />
          </div>


          <h2 className="mt-6 text-3xl font-bold text-white sm:text-5xl">
            Ready to Transform Your
            <span className="block bg-linear-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Property Management?
            </span>
          </h2>


          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Connect with our experts and discover smarter solutions for
            managing your properties efficiently.
          </p>


          {/* Button */}
          <div className="mt-10">
            <Link
              href="/contact"
              className="
              inline-flex items-center gap-2
              rounded-xl
              bg-indigo-600
              px-7 py-3.5
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:bg-indigo-700
              "
            >
              Contact Our Team

              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>


        </motion.div>

      </div>
    </section>
  );
}