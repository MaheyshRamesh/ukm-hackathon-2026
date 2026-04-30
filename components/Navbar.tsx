"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Schedule", href: "#schedule" },
  { label: "Prizes", href: "#prizes" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#202020]/95 backdrop-blur-sm border-b border-[#DB6923]/20"
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            aria-label="UKM Hackathon 2026 home"
          >
            <span className="text-[#DB6923] font-['Syne',sans-serif] font-bold text-lg tracking-wider">
              UKM
            </span>
            <span className="text-[#EFEEEA] font-['Fira_Code',monospace] text-sm opacity-70">
              /hackathon
            </span>
            <span className="text-[#DB6923] font-['Fira_Code',monospace] text-sm">
              2026
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#EFEEEA]/70 hover:text-[#DB6923] font-['Fira_Code',monospace] text-sm transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#register"
              className="px-4 py-2 bg-[#DB6923] hover:bg-[#c45c1e] text-white font-['Syne',sans-serif] font-semibold text-sm rounded transition-colors duration-200 cursor-pointer"
            >
              Register Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-[#EFEEEA] hover:text-[#DB6923] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="font-['Fira_Code',monospace] text-sm">
              {menuOpen ? "[×]" : "[≡]"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#202020]/98 border-t border-[#DB6923]/20 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#EFEEEA]/80 hover:text-[#DB6923] font-['Fira_Code',monospace] text-sm transition-colors py-1"
              onClick={() => setMenuOpen(false)}
            >
              &gt;&gt; {link.label}
            </a>
          ))}
          <a
            href="#register"
            className="mt-2 px-4 py-3 bg-[#DB6923] text-white font-['Syne',sans-serif] font-semibold text-sm rounded text-center"
            onClick={() => setMenuOpen(false)}
          >
            Register Now
          </a>
        </div>
      )}
    </nav>
  );
}
