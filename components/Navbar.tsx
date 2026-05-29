"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Mission", "Work", "Newsroom"];

  return (
    <nav className="sticky top-0 z-50 bg-cream border-b border-blue/10 anim-fade-in">
      <div className="flex items-center justify-between px-4 md:px-10 py-4">
        <img
          src="/logo_RUN.svg"
          alt="RUN"
          className="h-8 w-auto transition-all duration-300 hover:opacity-70"
        />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a key={link} href="#" className="relative font-body text-blue text-sm group">
              {link}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-blue transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className="font-body text-blue text-sm flex items-center gap-1 group">
            English
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="transition-transform duration-300 group-hover:rotate-180">
              <path d="M1 1L5 5L9 1" stroke="#5966E6" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button className="text-blue transition-all duration-300 hover:scale-110 hover:rotate-12">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="7.5" cy="7.5" r="6" stroke="#5966E6" strokeWidth="1.5" />
              <path d="M12 12L16 16" stroke="#5966E6" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-blue transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-5 h-0.5 bg-blue transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-blue transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-72 border-t border-blue/10" : "max-h-0"}`}>
        <div className="flex flex-col px-4 py-5 gap-5">
          {links.map((link) => (
            <a key={link} href="#" className="relative font-body text-blue text-base w-fit group">
              {link}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-blue transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <div className="border-t border-blue/10 pt-4">
            <button className="font-body text-blue text-sm flex items-center gap-1">
              English
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="#5966E6" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
