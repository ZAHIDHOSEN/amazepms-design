

export default function Loading() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-slate-950">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-600" />
      <p className="text-sm tracking-widest text-slate-400">
        Loading...
      </p>
    </div>
  )
}
