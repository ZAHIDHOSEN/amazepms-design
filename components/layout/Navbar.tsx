"use client";
import Link from "next/link";
import Logo from "../shared/Logo";
import { navLinks } from "@/constants/navLink";
import MobileMenu from "../shared/MobileMenu";


export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Logo />

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative text-sm font-medium text-slate-300 transition-all duration-300
               hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-0.5
                after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* <Link
            href="#contact"
            className="hidden rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold
             text-white transition-all duration-300 hover:scale-105 hover:bg-indigo-700 lg:inline-flex"
          >
            Book Demo
          </Link> */}

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}