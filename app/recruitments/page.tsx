"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {ArrowRight, Briefcase, Clock3,  MapPin,} from "lucide-react";
import { benefits, jobs } from "@/constants/recruitmentLink";



export default function RecruitmentsPage() {
  return (
    <main className="bg-slate-950">

      {/* Hero */}
      <section className="relative overflow-hidden py-28">

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[64px_64px]" />

        <div className="absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[140px]" />

        <div className="relative mx-auto max-w-6xl px-6 text-center">

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400"
          >
            Careers
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-5xl font-bold text-white md:text-7xl"
          >
            Join Our Amazing Team
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400"
          >
            Build your career with a team committed to excellence,
            innovation, and creating better spaces through professional
            property management.
          </motion.p>

        </div>
      </section>

      {/* Jobs */}
      <section className="pb-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-14 text-center">

            <span className="font-semibold text-cyan-400">
              OPEN POSITIONS
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white">
              Current Opportunities
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {jobs.map((job, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                }}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl"
              >
                <Briefcase className="h-10 w-10 text-cyan-400" />

                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {job.title}
                </h3>

                <div className="mt-6 space-y-3">

                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="h-4 w-4 text-cyan-400" />
                    {job.location}
                  </div>

                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock3 className="h-4 w-4 text-cyan-400" />
                    {job.type}
                  </div>

                </div>

                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 font-medium text-cyan-400"
                >
                  Apply Now

                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* Benefits */}

      <section className="pb-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-14 text-center">

            <span className="font-semibold text-cyan-400">
              WHY JOIN US
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white">
              Grow With Confidence
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {benefits.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                whileHover={{
                  y: -6,
                }}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 text-center backdrop-blur-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">
                  <Icon className="h-8 w-8 text-cyan-400" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {description}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="pb-28">

        <div className="mx-auto max-w-5xl px-6">

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-8 py-16 text-center backdrop-blur-xl">

            <h2 className="text-4xl font-bold text-white">
              Ready to Start Your Journey?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              We are always looking for passionate people who want to
              build meaningful careers in property management.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-medium text-white transition hover:bg-indigo-700"
            >
              Apply Today
              <ArrowRight className="h-5 w-5" />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}