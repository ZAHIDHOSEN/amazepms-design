"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger,} from "@/components/ui/sheet";
import { navLinks } from "@/constants/navLink";

export default function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="lg:hidden">
          <Menu className="h-6 w-6 text-white" />
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="bg-slate-950 border-slate-800">
        <div className="mt-10 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-medium text-slate-300 hover:text-white"
            >
              {link.label}
            </Link>
          ))}

        </div>
      </SheetContent>
    </Sheet>
  );
}