/* ==========================================================================
   Navbar — Creative Banana
   Design: Transparent → opaque on scroll, Syne font, lime-yellow accent
   ========================================================================== */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Work", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0F2818]/90 backdrop-blur-md border-b border-[#FFD700]/10"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-[#FFD700] flex items-center justify-center flex-shrink-0">
                <span className="font-['Syne'] font-black text-[#0F2818] text-sm leading-none">CB</span>
              </div>
              <span className="font-['Syne'] font-black text-white text-lg tracking-tight uppercase">
                Creative Banana
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`font-['Space_Mono'] text-xs uppercase tracking-widest transition-colors duration-200 accent-line ${
                    location === link.href
                      ? "text-[#FFD700]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/contact">              <span className="btn-yellow font-['Space_Mono'] text-xs uppercase tracking-widest border border-[#FFD700] text-[#FFD700] hover:text-[#0F2818] px-5 py-2 transition-colors duration-350">
                Let's Talk
              </span>            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-[#0F2818]/95 backdrop-blur-md border-b border-[#FFD700]/10`}
      >
        <nav className="container py-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`font-['Syne'] font-bold text-2xl transition-colors ${
                  location === link.href ? "text-[#FFD700]" : "text-white/70"
                }`}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Link href="/contact">
            <span className="inline-block font-['Space_Mono'] text-xs uppercase tracking-widest border border-[#FFD700] text-[#FFD700] px-5 py-2 w-fit">
              Let's Talk
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
