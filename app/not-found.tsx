import Link from "next/link";



export default function NotFound() {
  return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="text-center">
        <h1 className="bg-linear-to-r from-indigo-500 to-cyan-400 bg-clip-text text-8xl font-extrabold text-transparent">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-white">
          Page Not Found
        </h2>

        <p className="mt-3 max-w-md text-slate-400">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link href="/" className="mt-8 inline-flex items-center rounded-xl
         bg-indigo-600 px-6 py-3 text-white transition-all duration-300 hover:bg-indigo-700">
          ← Back to Home
        </Link>
      </div>
    </section>
  )
}
