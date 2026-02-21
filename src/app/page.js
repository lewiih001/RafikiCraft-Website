"use client";
import { useState, useEffect } from "react";
import Link from "next/link";


const SERVICES_OVERVIEW = [
  {
    title: "Software Solutions",
    desc: "We craft software solution that serve your business needs. Our solutions span web applications, mobile applications and enterprise solutions (ERP - Next), crafted to power your business growth.",
    href: "#development",
  },
  {
    title: "Cyber Solutions",
    desc: "Our end-to-end cybersecurity services are designed to stay steps ahead of threats.Through IT audits, vulnerability assessments, penetration testing, we give you a clear view of risks and a concrete plan to elliminate them.",
    href: "#cyber",
  },
];



export default function RafikiCraftPage() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  return (
    <div
      className="bg-[#080810] text-white min-h-screen antialiased"
      style={{ fontFamily: "'Bricolage Grotesque', 'DM Sans', sans-serif" }}
    >
      {/* ── Global Styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap');

        * { box-sizing: border-box; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-anim { animation: fadeUp 0.9s cubic-bezier(.16,1,.3,1) both; }
        .delay-1   { animation-delay: 0.1s; }
        .delay-2   { animation-delay: 0.25s; }
        .delay-3   { animation-delay: 0.4s; }
        .delay-4   { animation-delay: 0.55s; }

        @keyframes slideCarousel {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .carousel-inner {
          display: flex;
          animation: slideCarousel 20s linear infinite;
          width: max-content;
        }

        .gradient-border {
          background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%);
          border: 1px solid rgba(255,255,255,0.08);
        }

        ::selection { background: rgba(255,255,255,0.2); }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* ═══════════════════════════════════════
          NAVIGATION
      ══════════════════════════════════════════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#080810]/90 backdrop-blur-2xl border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0">
              <span className="text-black font-black text-sm">RC</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">Rafiki Craft</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollTo("home")}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
            >
              Home
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
            >
              Services
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </button>
            <Link href="/about-us" className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group">
              About Us
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/systems" className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group">
              Products
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

          {/* CTA */}
          <Link
            href="/bookings"
            className="hidden md:inline-flex items-center bg-white text-black text-sm font-bold px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200"
          >
            Get a Quote
          </Link>

          {/* Mobile burger */}
          <button onClick={() => setNavOpen(!navOpen)} className="md:hidden flex flex-col gap-1.5 p-1">
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${navOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-4 bg-white transition-all duration-300 ${navOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${navOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {navOpen && (
          <div className="md:hidden bg-[#080810]/95 backdrop-blur-2xl border-t border-white/[0.06] px-6 py-6 space-y-4">
            <button onClick={() => scrollTo("home")} className="block text-white/70 hover:text-white text-base w-full text-left">Home</button>
            <button onClick={() => scrollTo("services")} className="block text-white/70 hover:text-white text-base w-full text-left">Services</button>
            <Link href="/about-us" className="block text-white/70 hover:text-white text-base">About Us</Link>
            <Link href="/systems" className="block text-white/70 hover:text-white text-base">Products</Link>
            <Link href="/bookings" className="block bg-white text-black text-sm font-bold px-5 py-3 rounded-full text-center mt-4">Get a Quote</Link>
          </div>
        )}
      </nav>

      {/* ═══════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[70px]">
        {/* Subtle grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "256px 256px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 relative z-10">
          {/* Hero logo card */}
          <div className="hero-anim delay-1 w-full max-w-2xl mx-auto mb-16 rounded-2xl overflow-hidden border border-white/8">
            <div className="w-full aspect-[16/9] bg-gradient-to-br from-[#1a1a3e] via-[#12122a] to-[#0a0a1a] flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                  <span className="text-black font-black text-3xl">RC</span>
                </div>
                <p className="text-white/20 text-sm tracking-widest uppercase">Rafiki Craft</p>
              </div>
            </div>
          </div>

          {/* Headings */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="hero-anim delay-2 text-[clamp(2.8rem,6.5vw,6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white mb-4">
              We Craft Technology That Powers Businesses to Grow
            </h1>
            <h2 className="hero-anim delay-3 text-[clamp(1.4rem,3vw,2.8rem)] font-semibold text-white/35 leading-tight mb-8">
              We Empower Businesses With Impactful Technology
            </h2>
            <p className="hero-anim delay-3 text-white/50 text-base leading-relaxed max-w-xl mx-auto mb-10">
              We work with teams who need technology solutions that work.
              Every project is tied to a clear business need.
            </p>
            <div className="hero-anim delay-4 flex flex-wrap gap-4 justify-center">
              <Link
                href="/bookings"
                className="bg-white text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-200 hover:-translate-y-0.5"
              >
                Talk to Us
              </Link>
              <button
                onClick={() => scrollTo("services")}
                className="text-white/70 hover:text-white border border-white/20 hover:border-white/50 font-medium text-sm px-8 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5"
              >
                Our services ↓
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          IMAGE CAROUSEL
      ══════════════════════════════════════════ */}
      <section className="py-8 overflow-hidden">
        <div className="carousel-inner">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="w-[340px] h-[200px] shrink-0 mx-3 rounded-xl border border-white/8 overflow-hidden"
              style={{
                background: `linear-gradient(${135 + i * 28}deg, hsl(${220 + i * 18},40%,12%) 0%, hsl(${240 + i * 14},30%,8%) 100%)`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-white/10 text-xs font-medium">Project {i + 1}</span>
              </div>
            </div>
          ))}
          {[...Array(10)].map((_, i) => (
            <div
              key={`b${i}`}
              className="w-[340px] h-[200px] shrink-0 mx-3 rounded-xl border border-white/8 overflow-hidden"
              style={{
                background: `linear-gradient(${135 + i * 28}deg, hsl(${220 + i * 18},40%,12%) 0%, hsl(${240 + i * 14},30%,8%) 100%)`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-white/10 text-xs font-medium">Project {i + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SERVICES OVERVIEW
      ══════════════════════════════════════════ */}
      <section id="services" className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16 tracking-tight">
            Our Services
          </h2>
          <div className="divide-y divide-white/8 border-t border-b border-white/8">
            {SERVICES_OVERVIEW.map((s, i) => (
              <div
                key={i}
                className="py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 group hover:bg-white/[0.02] transition-colors duration-300 px-2"
              >
                <div className="md:w-1/3">
                  <h3 className="text-2xl font-bold text-white">{s.title}</h3>
                </div>
                <div className="md:w-1/2">
                  <p className="text-white/50 text-sm leading-relaxed mb-6">{s.desc}</p>
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-1 text-white text-sm font-semibold border-b border-white/30 hover:border-white pb-0.5 transition-colors duration-200"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          APP DEVELOPMENT
      ══════════════════════════════════════════ */}
      <section id="development" className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="gradient-border rounded-2xl p-10 md:p-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                App Development
              </h2>
              <p className="text-white/50 text-base leading-relaxed mb-10">
                Businesses desrseve more than just a vendor but a dedicated technology partner.We listen, design and craft Solutions for businesses that want a
                seamless, hassle-free experience. From initial concept to post-launch strategy, we
                handle everything: design, development, and ongoing support. Let
                us bring your vision to life while you focus on growing your business.
              </p>
              <Link
                href="/bookings"
                className="inline-flex items-center gap-2 bg-white text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-200 hover:-translate-y-0.5"
              >
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA
      ══════════════════════════════════════════ */}
      <section className="py-32 px-6 lg:px-10 relative overflow-hidden bg-[#06060e]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a3e]/25 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 tracking-tight leading-[1.05]">
            Ready to bring your ideas to life?
          </h2>
          <Link
            href="/bookings"
            className="inline-flex items-center gap-2 bg-white text-black font-bold text-base px-10 py-5 rounded-full hover:bg-white/90 transition-all duration-200 hover:-translate-y-1 shadow-2xl shadow-white/10"
          >
            Start a project
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer className="border-t border-white/8 bg-[#06060e] py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-black font-black text-sm">RC</span>
                </div>
                <span className="text-white font-bold text-base">Rafiki Craft</span>
              </div>
            </div>

            {/* About */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm">About</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollTo("home")} className="text-white/40 hover:text-white text-sm transition-colors duration-200">Home</button></li>
                <li><button onClick={() => scrollTo("services")} className="text-white/40 hover:text-white text-sm transition-colors duration-200">Services</button></li>
                <li><Link href="/about-us" className="text-white/40 hover:text-white text-sm transition-colors duration-200">About Us</Link></li>
                <li><Link href="#contact" className="text-white/40 hover:text-white text-sm transition-colors duration-200">Contact Us</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm">Services</h4>
              <ul className="space-y-3">
                <li><Link href="#ui-ux" className="text-white/40 hover:text-white text-sm transition-colors duration-200">Software Solutions</Link></li>
                <li><Link href="#development" className="text-white/40 hover:text-white text-sm transition-colors duration-200">Cyber Solutions</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/8 pt-8">
            <p className="text-white/25 text-sm">© Rafikicraft 2026. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}