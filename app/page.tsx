import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  Check,
  Cloud,
  Code2,
  FileSearch,
  Handshake,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Rocket,
  ShieldCheck,
  SlidersHorizontal,
  TestTubes,
  UserCheck,
  UserPlus,
  Users,
  Globe,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import HeroVisual from "@/components/HeroVisual";
import HolidayBanner from "@/components/HolidayBanner";
import ContactForm from "@/components/ContactForm";

/* ───────────────────────── DATA ───────────────────────── */

const heroPoints = ["Vetted before presented", "Fixed-scope pricing", "NDA within 24 hours", "Founder-led"];

const stackChips = [
  "Java", "React", ".NET", "Node.js", "Python", "AWS", "Azure", "Google Cloud", "DevOps", "QA Automation",
  "Data Engineering", "Mobile", "API Development", "Cloud Migration", "AI / ML", "Project Management",
];

const pillars = [
  {
    icon: Users,
    tag: "Staffing",
    title: "Hire the right people, fast.",
    desc: "Senior engineers and IT professionals, screened for skills and for fit, so the person you meet is the person who shows up.",
    points: ["Contract staffing for project-based needs", "Contract-to-hire to evaluate on the job", "Direct hire for permanent roles", "Dedicated teams that scale with you"],
    cta: "Hire talent",
    subject: "staffing",
  },
  {
    icon: Code2,
    tag: "Development",
    title: "Build software that lasts.",
    desc: "Custom products built end to end by a team that cares how it performs a year from now, not just on launch day.",
    points: ["Discovery, design and architecture", "Web, mobile and API development", "Cloud, DevOps and automation", "QA, launch and post-launch support"],
    cta: "Start a project",
    subject: "development",
  },
];

const services = [
  {
    icon: Briefcase,
    title: "Contract Staffing",
    desc: "Vetted engineers and IT professionals for project-based work. Ramp up quickly, scale down just as easily.",
    tags: ["Developers", "QA", "DevOps", "Data"],
  },
  {
    icon: Handshake,
    title: "Contract-to-Hire",
    desc: "See the work before you commit. Evaluate a candidate on the job, then convert with a clear, fair path.",
    tags: ["Low risk", "Flexible", "Fast start"],
  },
  {
    icon: UserCheck,
    title: "Direct Hire",
    desc: "Permanent placements for the roles you can't afford to get wrong. Sourced, screened and presented with context.",
    tags: ["Permanent", "Leadership", "Specialists"],
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Web apps, mobile products and APIs, architected to scale and designed to be maintained.",
    tags: ["React", "Node.js", "Java", ".NET", "Python"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "Cloud architecture, migration, CI/CD and monitoring across AWS, Azure and Google Cloud.",
    tags: ["AWS", "Azure", "GCP", "CI/CD"],
  },
  {
    icon: TestTubes,
    title: "QA & Test Automation",
    desc: "Manual and automated testing woven into your delivery pipeline, so you ship with confidence.",
    tags: ["Automation", "API testing", "Performance"],
  },
];

const steps = [
  { icon: MessageSquare, title: "Talk", desc: "A free scoping call to understand your goals, stack, timeline and budget. No commitment required." },
  { icon: FileSearch, title: "Match or Plan", desc: "We shortlist vetted candidates or scope a build with clear deliverables and transparent pricing." },
  { icon: Rocket, title: "Deliver", desc: "Engineers onboard to your tools, or our team ships in sprints with regular demos you can see." },
  { icon: LifeBuoy, title: "Support", desc: "Check-ins and post-launch support keep the result compounding long after go-live." },
];

const industries = [
  "Financial Services", "Healthcare", "E-Commerce & Retail", "Manufacturing", "Government & Public Sector", "Education",
  "Logistics & Supply Chain", "Energy & Utilities", "Insurance", "Telecommunications", "Real Estate", "Non-Profit",
];

const commitments = [
  { icon: BadgeCheck, title: "Vetted before presented", desc: "Every candidate is screened for skills, background and fit before you ever see a résumé. No filler profiles." },
  { icon: SlidersHorizontal, title: "Transparent by design", desc: "Clear scope, clear pricing and regular updates. You always know where things stand and what it costs." },
  { icon: UserCheck, title: "Founder-led", desc: "You deal directly with the people who run Serva Systems. No hand-offs, no rotating account managers." },
  { icon: CalendarCheck, title: "Fast, direct communication", desc: "Quick responses and a single point of contact, so decisions take days instead of committee cycles." },
  { icon: Lock, title: "NDA within 24 hours", desc: "Confidentiality agreements signed at the start. Your ideas and your data are protected from day one." },
  { icon: ShieldCheck, title: "Flexible engagement", desc: "Contract, contract-to-hire, direct hire or a fixed-scope build. Choose the model that fits, change it when you need to." },
];

const vetting = ["Identity & credentials verified", "Technical screening, not just a résumé review", "Background & reference checks", "Communication and culture fit"];

/* ───────────────────────── SMALL PIECES ───────────────────────── */

function SectionHeading({
  eyebrow,
  title,
  desc,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "" : "eyebrow-ink"}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-ink-900"}`}>
        {title}
      </h2>
      {desc && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/65" : "text-gray-600"}`}>{desc}</p>}
    </div>
  );
}

function ChipRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`marquee-track ${reverse ? "marquee-reverse" : "marquee-chips"}`}>
      {[0, 1].map((dup) => (
        <div key={dup} className="flex flex-shrink-0 items-center gap-3 pr-3">
          {items.map((item) => (
            <span
              key={`${dup}-${item}`}
              className="whitespace-nowrap rounded-full border border-[#DAE3F0] bg-white px-5 py-2.5 text-sm font-semibold text-ink-700"
            >
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */

export default function Home() {
  return (
    <div id="top">
      <Navbar />

      {/* ═════════ HERO ═════════ */}
      <section
        className="relative overflow-hidden text-white"
        style={{ background: "linear-gradient(135deg, #040D26 0%, #0B2A5E 55%, #071A42 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="bg-grid-faint absolute inset-0 opacity-[0.04]" />
          <div className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-signal-amber/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-[#1B4F9C]/30 blur-3xl" />
        </div>

        <HolidayBanner />

        <div className="container-x relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28 lg:pt-20">
          <div>
            <Reveal>
              <p className="eyebrow">Staffing · Development · Delivery</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2rem] font-black leading-[1.08] tracking-tight min-[420px]:text-4xl sm:text-5xl lg:text-[2.6rem] xl:text-[3.1rem]">
                Talent that ships.
                <br />
                <span className="text-signal-amber">Software that lasts.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Serva Systems is a staffing and software development company. We place vetted engineers on your team and
                build custom software for businesses that need to move fast and get it right.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#contact" className="btn-primary justify-center">
                  Hire Talent <ArrowRight size={16} />
                </a>
                <a href="#services" className="btn-outline-white justify-center">
                  See What We Do
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <ul className="mt-10 grid max-w-xl grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {heroPoints.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-white/80">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-signal-amber/20 text-signal-amber">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      {/* ═════════ ROLES & STACKS STRIP ═════════ */}
      <section aria-label="Roles and technologies" className="overflow-hidden border-b border-[#E4EAF4] bg-[#F3F6FB] py-6">
        <ChipRow items={stackChips} />
      </section>

      {/* ═════════ TWO WAYS TO WORK ═════════ */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Two ways to work with us"
              title={<>One partner for the people <span className="text-ink-600">and</span> the product.</>}
              desc="Whether you need to add talent to your team or hand us the whole build, you get the same standards: vetted people, clear scope and straight answers."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.tag} delay={i * 0.1}>
                <div
                  className="group relative h-full overflow-hidden rounded-3xl p-8 text-white sm:p-10"
                  style={{ background: i === 0 ? "linear-gradient(145deg,#0B2A5E,#050F2B)" : "linear-gradient(145deg,#134386,#0A1D47)" }}
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-signal-amber/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal-amber/15 text-signal-amber">
                        <p.icon size={24} />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-signal-amber">{p.tag}</span>
                    </div>
                    <h3 className="mt-8 text-2xl font-black tracking-tight sm:text-3xl">{p.title}</h3>
                    <p className="mt-3 text-white/65">{p.desc}</p>
                    <ul className="mt-7 space-y-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm text-white/85">
                          <Check size={16} className="mt-0.5 flex-shrink-0 text-signal-amber" strokeWidth={3} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <a href="#contact" className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-signal-amber transition-all hover:gap-3">
                      {p.cta} <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════ SERVICES ═════════ */}
      <section id="services" className="bg-[#F3F6FB] py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={<>Six ways we help you build what&apos;s next.</>}
              desc="From the right engineer on your team to a finished product in your customers' hands."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-[#E4EAF4] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(5, 15, 43,0.10)]">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-signal-amber transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-700/[0.07] text-ink-700 transition-colors duration-300 group-hover:bg-ink-700 group-hover:text-white">
                      <s.icon size={24} />
                    </span>
                    <span className="text-sm font-black tabular-nums text-ink-700/15">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-md bg-[#EAF0F8] px-2.5 py-1 text-[11px] font-semibold text-ink-600">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════ PROCESS ═════════ */}
      <section id="process" className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              center
              eyebrow="How we work"
              title="From first call to real results."
              desc="A simple, predictable process, so you always know what happens next."
            />
          </Reveal>

          <div className="relative mt-16">
            <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed border-ink-700/15 lg:block" />
            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((s, i) => (
                <li key={s.title} className="relative text-center lg:px-2">
                  <Reveal delay={i * 0.1}>
                    <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink-700 bg-white text-ink-700 shadow-[0_0_0_8px_#fff]">
                      <s.icon size={22} />
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-signal-amber text-[11px] font-black text-ink-900">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-ink-900">{s.title}</h3>
                    <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-gray-600">{s.desc}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ═════════ INDUSTRIES ═════════ */}
      <section id="industries" className="overflow-hidden bg-[#F3F6FB] py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Who we serve"
              title={<>Every industry. <span className="text-ink-600">Every function.</span></>}
              desc="We bring a delivery mindset to teams in regulated, fast-moving and established industries alike."
            />
          </Reveal>
        </div>
        <div className="mt-12 space-y-3">
          <ChipRow items={industries} />
          <ChipRow items={[...industries].reverse()} reverse />
        </div>
      </section>

      {/* ═════════ WHY SERVA ═════════ */}
      <section
        id="why"
        className="relative overflow-hidden py-20 text-white lg:py-28"
        style={{ background: "linear-gradient(160deg, #050F2B 0%, #0A1D47 60%, #0B2A5E 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="bg-grid-faint absolute inset-0 opacity-[0.03]" />
          <div className="absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-signal-amber/10 blur-3xl" />
        </div>

        <div className="container-x relative">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Why Serva Systems"
              title={<>Built to be easy to work with.</>}
              desc="Six commitments we make to every client, and hold ourselves to."
            />
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-signal-amber/40 hover:bg-white/[0.07]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-amber/15 text-signal-amber">
                      <c.icon size={22} />
                    </span>
                    <span className="text-sm font-black tabular-nums text-white/20">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Vetting pipeline */}
          <Reveal delay={0.1}>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-bold">How we vet every candidate</h3>
                <p className="text-sm text-white/50">Four checks before a profile reaches you.</p>
              </div>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {vetting.map((v, i) => (
                  <li key={v} className="flex items-start gap-3 rounded-xl bg-white/[0.05] p-4">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-signal-amber text-xs font-black text-ink-900">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium leading-snug text-white/85">{v}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═════════ CAREERS ═════════ */}
      <section id="careers" className="bg-white py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#F3F6FB] px-8 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16">
              <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-signal-amber/20 blur-3xl" />
              <div className="relative max-w-2xl">
                <p className="eyebrow eyebrow-ink">For job seekers</p>
                <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-ink-900 sm:text-4xl">
                  Looking for your next role?
                </h2>
                <p className="mt-4 text-gray-600">
                  We&apos;re always interested in talented developers, QA engineers, DevOps and cloud specialists, and data
                  professionals. Send us your résumé and tell us what you&apos;re looking for. We&apos;ll be in touch when a
                  role fits.
                </p>
              </div>
              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
                <a
                  href="mailto:hr@servasys.com?subject=Résumé%20submission"
                  className="btn-ink justify-center"
                >
                  <UserPlus size={16} /> Send Your Résumé
                </a>
                <a href="mailto:hr@servasys.com" className="btn-ghost-ink justify-center">
                  hr@servasys.com
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═════════ CTA BAND ═════════ */}
      <section
        className="relative overflow-hidden py-16 text-center text-white"
        style={{ background: "linear-gradient(120deg, #0B2A5E 0%, #134386 50%, #0B2A5E 100%)" }}
      >
        <div className="bg-grid-faint pointer-events-none absolute inset-0 opacity-[0.05]" />
        <div className="container-x relative">
          <Reveal>
            <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              <span>Hire.</span>
              <ArrowRight className="text-signal-amber" size={32} />
              <span>Build.</span>
              <ArrowRight className="text-signal-amber" size={32} />
              <span className="text-signal-amber">Scale.</span>
            </p>
            <p className="mx-auto mt-5 max-w-xl text-white/70">
              Start with a free scoping call. Engage only when it feels right.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═════════ CONTACT ═════════ */}
      <section id="contact" className="bg-[#F3F6FB] py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Get in touch"
                title={<>Let&apos;s talk about what you need.</>}
                desc="Tell us about the role you need to fill or the product you want to build. We'll come back with a plan, not a pitch."
              />

              <ul className="mt-8 space-y-3">
                {["Direct line to the people doing the work", "No commitment. Start with a free scoping call", "A response within one business day"].map(
                  (t) => (
                    <li key={t} className="flex items-start gap-3 text-sm font-medium text-ink-900">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-signal-amber/20 text-[#9C6204]">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  )
                )}
              </ul>

              <div className="mt-10 space-y-4">
                {[
                  { icon: MapPin, label: "Office", content: <><span className="font-semibold text-ink-900">331 E Main Street, Suite 200</span><br />Rock Hill, SC 29730</> },
                  { icon: Mail, label: "Email", content: <a href="mailto:hr@servasys.com" className="font-semibold text-ink-900 hover:text-ink-600">hr@servasys.com</a> },
                  { icon: Globe, label: "Web", content: <a href="https://www.servasys.com" className="font-semibold text-ink-900 hover:text-ink-600">www.servasys.com</a> },
                ].map((row) => (
                  <div key={row.label} className="flex items-start gap-4 rounded-xl border border-[#E4EAF4] border-l-4 border-l-signal-amber bg-white p-5 text-sm text-gray-600">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-ink-700/[0.07] text-ink-700">
                      <row.icon size={18} />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9C6204]">{row.label}</p>
                      <p className="mt-1 leading-relaxed">{row.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
