import { ArrowRight, Mail, MapPin } from "lucide-react";
import { BrandLockup } from "./Logo";

const services = ["Contract Staffing", "Contract-to-Hire", "Direct Hire", "Custom Software Development", "Cloud & DevOps", "QA & Test Automation"];
const company = [
  { label: "Services", href: "#services" },
  { label: "How We Work", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Why Serva", href: "#why" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      <div className="container-x pt-16">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <a href="#top" aria-label="Serva Systems INC home" className="w-fit">
              <BrandLockup dark height={72} />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              IT staffing and software development. Vetted people, well-built software, and a team that stays accountable to the result.
            </p>
            <address className="not-italic space-y-2 text-sm text-white/60">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-signal-amber" />
                <span>
                  331 E Main Street, Suite 200
                  <br />
                  Rock Hill, SC 29730
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="flex-shrink-0 text-signal-amber" />
                <a href="mailto:hr@servasys.com" className="transition-colors hover:text-white">hr@servasys.com</a>
              </p>
            </address>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-signal-amber">Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-white/60 transition-colors hover:text-white">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-signal-amber">Company</h3>
            <ul className="space-y-3">
              {company.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="text-sm text-white/60 transition-colors hover:text-white">{c.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA card */}
          <div className="flex flex-col gap-4 rounded-2xl bg-ink-700 p-6">
            <h3 className="text-lg font-bold leading-snug">Ready to build your team?</h3>
            <p className="text-sm text-white/60">Tell us what you need. We&apos;ll come back with a plan, not a pitch.</p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-signal-amber px-5 py-2.5 text-sm font-bold text-ink-900 transition-opacity hover:opacity-90"
            >
              Get in Touch <ArrowRight size={14} />
            </a>
            <p className="text-xs text-white/50">
              or email{" "}
              <a href="mailto:hr@servasys.com" className="underline transition-colors hover:text-white">hr@servasys.com</a>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Serva Systems INC. All rights reserved.</p>
          <p>www.servasys.com</p>
        </div>
      </div>
    </footer>
  );
}
