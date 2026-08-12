"use client";

import { Menu, X, ChevronDown, Waves } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Invest", href: "#invest" },
  { label: "About Us", href: "#about" },
  { label: "Our Farms", href: "#farms" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
            <Waves size={24} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Aqua<span className="text-cyan-600">Invest</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-cyan-600"
            >
              {link.label}
            </a>
          ))}

          <button className="flex items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-cyan-600">
            Resources
            <ChevronDown size={16} />
          </button>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-600 hover:text-cyan-600">
            Login
          </button>

          <button className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700">
            Sign Up
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 lg:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-700 transition hover:text-cyan-600"
              >
                {link.label}
              </a>
            ))}

            <button className="flex items-center gap-1 text-left text-sm font-medium text-slate-700 transition hover:text-cyan-600">
              Resources
              <ChevronDown size={16} />
            </button>

            <div className="mt-4 grid gap-3">
              <button className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">
                Login
              </button>

              <button className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}