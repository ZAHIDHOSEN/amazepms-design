import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

export default function ContactPage() {
  return (
    <section className="bg-slate-950 py-28">
      <div className="mx-auto max-w-5xl px-6">

        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400">
            Contact Us
          </span>

          <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
            Lets Talk
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Have questions about our services? We dont love to hear from you.
            Reach out through any of the following channels.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {/* Contact Info */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl">

            <h2 className="text-2xl font-semibold text-white">
              Get in Touch
            </h2>

            <div className="mt-8 space-y-6">

              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-cyan-400" />
                <span className="text-slate-300">
                  info@amazepms.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 text-cyan-400" />
                <span className="text-slate-300">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-cyan-400" />
                <span className="text-slate-300">
                  Bangalore, India
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="h-6 w-6 text-cyan-400" />
                <span className="text-slate-300">
                  Mon – Fri | 9:00 AM – 6:00 PM
                </span>
              </div>

            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl">

            <h2 className="text-3xl font-bold text-white">
              Need a Custom Solution?
            </h2>

            <p className="mt-5 text-slate-400 leading-7">
              Our team is ready to help you with facility management,
              security services, housekeeping, MEP maintenance and
              complete property management solutions.
            </p>

            <a
              href="mailto:info@amazepms.com"
              className="mt-8 inline-flex w-fit items-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold
                       text-white transition hover:bg-indigo-700">
              Send us an Email
            </a>

          </div>

        </div>

      </div>
    </section>
  )
}
