import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-2xl font-bold tracking-tight"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
        A
      </div>

      <span className="text-white">
        Amaze <span className="text-indigo-500">PMS</span>
      </span>
    </Link>
  );
}