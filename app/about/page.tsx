import { Building2, Eye, ShieldCheck, Sparkles, Target, Users } from 'lucide-react'
import React from 'react'


const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We build long-term relationships through honesty, transparency, and accountability.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Every service is designed to improve client satisfaction and operational excellence.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description:
      "We embrace modern technologies and smart solutions to deliver better experiences.",
  },
];

export default function AboutPage() {
  return (
    
     <main className="bg-slate-950">
   

      {/* Hero */}
      <section className="py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400">
            About Us
          </span>

          <h1 className="mt-6 text-5xl font-bold text-white">
            Delivering Excellence in
            <span className="block bg-linear-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Property Management
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Amaze PMS provides professional property and facility management
            solutions that help businesses and residential communities operate
            efficiently, safely, and sustainably.
          </p>

        </div>
      </section>

      {/* Who We Are */}
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">

          <div>
            <span className="text-cyan-400 font-semibold">
              WHO WE ARE
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white">
              Reliable Property Management Partner
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              We specialize in comprehensive property management services,
              including facility management, housekeeping, security, MEP
              maintenance, landscaping, and operational support.
            </p>

            <p className="mt-4 leading-8 text-slate-400">
              Our goal is to create safe, efficient, and well-managed spaces
              that enhance productivity while maintaining the highest quality
              standards.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-12 backdrop-blur-xl">
            <Building2 className="h-14 w-14 text-cyan-400" />

            <h3 className="mt-6 text-2xl font-semibold text-white">
              Building Better Spaces
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              From commercial buildings to residential communities, we deliver
              reliable management solutions that improve everyday operations.
            </p>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-10 backdrop-blur-xl">
            <Target className="h-12 w-12 text-cyan-400" />

            <h3 className="mt-6 text-2xl font-semibold text-white">
              Our Mission
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
              To provide innovative, reliable, and customer-focused property
              management solutions that create lasting value.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-10 backdrop-blur-xl">
            <Eye className="h-12 w-12 text-cyan-400" />

            <h3 className="mt-6 text-2xl font-semibold text-white">
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
              To become a trusted leader in modern property management through
              innovation, operational excellence, and sustainable growth.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <span className="text-cyan-400 font-semibold">
              OUR VALUES
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white">
              What Drives Us
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl transition hover:-translate-y-2"
              >
                <Icon className="h-10 w-10 text-cyan-400" />

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  )
}
