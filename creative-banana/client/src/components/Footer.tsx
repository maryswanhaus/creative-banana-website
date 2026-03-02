/* ==========================================================================
   Footer — Creative Banana
   Design: Dark, minimal, with lime-yellow accent and Space Mono labels
   ========================================================================== */

import { Link } from "wouter";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#FFD700]/10 bg-[#0F2818]">
      <div className="container py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#FFD700] flex items-center justify-center">
                <span className="font-['Syne'] font-black text-[#0F2818] text-xs">CB</span>
              </div>
              <span className="font-['Syne'] font-black text-white text-base uppercase tracking-tight">
                Creative Banana
              </span>
            </div>
            <p className="font-['DM_Sans'] text-white/50 text-sm max-w-xs">
              Bold creative work that demands attention.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col md:flex-row gap-4 md:gap-8">
            {[
              { label: "Work", href: "/" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link key={link.href} href={link.href}>
                <span className="font-['Space_Mono'] text-xs uppercase tracking-widest text-white/40 hover:text-[#FFD700] transition-colors duration-200">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FFD700]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="font-['Space_Mono'] text-xs text-white/20 uppercase tracking-widest">
            © {year} Creative Banana. All rights reserved.
          </p>
          <p className="font-['Space_Mono'] text-xs text-white/20 uppercase tracking-widest">
            Made with intent.
          </p>
        </div>
      </div>
    </footer>
  );
}
