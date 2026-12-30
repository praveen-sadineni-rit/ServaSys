"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, MapPin, Menu, X } from "lucide-react";
import { BrandLockup } from "./Logo";

const navLinks = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Industries", href: "#industries", id: "industries" },
  { label: "Why Serva", href: "#why", id: "why" },
  { label: "Careers", href: "#careers", id: "careers" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Highlight the nav link of the section currently in view */
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Info bar */}
      <div className="hidden md:block bg-ink-900 text-white/70">
        <div className="container-x flex items-center justify-between py-2 text-xs">
          <p className="tracking-wide">IT staffing &amp; software development</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-signal-amber" />
              331 E Main Street, Suite 200, Rock Hill, SC 29730
            </span>
            <a href="mailto:hr@servasys.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={12} className="text-signal-amber" />
              hr@servasys.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_24px_rgba(5, 15, 43,0.08)]" : "border-b border-gray-100"
        }`}
        aria-label="Main"
      >
        <div className="container-x">
          <div className="flex h-[68px] items-center justify-between">
            <a href="#top" aria-label="Serva Systems INC home" className="flex-shrink-0">
              <BrandLockup height={52} />
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-semibold transition-colors ${
                    active === link.id ? "text-ink-700" : "text-gray-600 hover:text-ink-700"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-[14px] left-4 right-4 h-0.5 rounded-full bg-signal-amber transition-opacity ${
                      active === link.id ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a href="#contact" className="btn-primary">
                Hire Talent <ArrowRight size={14} />
              </a>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-ink-700 transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <div className="container-x py-5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-semibold text-gray-700 hover:text-ink-700 border-b border-gray-50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">
                  Hire Talent <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
