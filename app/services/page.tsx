import { services } from "@/constants/servicesLink";
import { ArrowRight,ClipboardCheck,} from "lucide-react";
import Link from "next/link";


const process = [
  {
    step: "01",
    title: "Assessment",
    description:
      "We analyse your property requirements and operational challenges.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "A customised service strategy is prepared based on your business needs.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "Our experts deliver reliable services with continuous monitoring and support.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-slate-950">

      {/* Hero */}
      <section className="py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400">
            Our Services
          </span>

          <h1 className="mt-6 text-5xl font-bold text-white">
            Complete Property
            <span className="block bg-linear-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Management Solutions
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            We provide end-to-end property management services that improve
            operational efficiency, safety, and long-term value.
          </p>

        </div>
      </section>

      {/* Services */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {services.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10">
                  <Icon className="h-7 w-7 text-cyan-400" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-white">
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

      {/* Process */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <span className="font-semibold text-cyan-400">
              OUR PROCESS
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white">
              How We Work
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {process.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-xl"
              >
                <span className="text-5xl font-bold text-cyan-400/40">
                  {item.step}
                </span>

                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="mx-auto max-w-5xl px-6">

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-8 py-14 text-center backdrop-blur-xl">

            <ClipboardCheck className="mx-auto h-12 w-12 text-cyan-400" />

            <h2 className="mt-6 text-4xl font-bold text-white">
              Looking for Professional Property Management?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              Lets discuss how our experienced team can help optimise your
              propertys operations and deliver exceptional service.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
            >
              Contact Us
              <ArrowRight className="h-5 w-5" />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}