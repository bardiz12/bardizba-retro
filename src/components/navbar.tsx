"use client";

import { useState } from "react";

const navLinks = [
  { href: "#about", label: "ABOUT" },
  { href: "#skills", label: "SKILLS" },
  { href: "#experience", label: "QUESTS" },
  { href: "#contact", label: "CONTACT" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 border-b-4 border-[var(--color-nes-blue)] backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <a
          href="#"
          className="font-pixel text-[var(--color-nes-gold)] text-xs sm:text-sm"
        >
          BARDIZBA
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--color-nes-white)] hover:text-[var(--color-nes-gold)] transition-colors font-pixel text-[0.5rem]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[var(--color-nes-gold)] border-2 border-[var(--color-nes-blue)] px-2 py-1 font-pixel text-[0.5rem] hover:bg-[var(--color-nes-blue)] hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t-2 border-[var(--color-nes-blue)] bg-background/95 backdrop-blur-sm">
          <div className="px-4 py-3 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[var(--color-nes-white)] hover:text-[var(--color-nes-gold)] transition-colors font-pixel text-[0.5rem] nes-cursor"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
