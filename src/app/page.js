"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const SERVICES_OVERVIEW = [
  {
    title: "Software Solutions",
    desc: "We craft software solutions that serve your business needs. Our solutions span web applications, mobile applications, and enterprise solutions (ERP - Next), crafted to power your business growth.",
    sectionId: "software-solutions",
    icon: "💻",
  },
  {
    title: "Cyber Solutions",
    desc: "Our end-to-end cybersecurity services are designed to stay steps ahead of threats. Through IT audits, vulnerability assessments, penetration testing, we give you a clear view of risks and a concrete plan to eliminate them.",
    sectionId: "cyber-solutions",
    icon: "🛡️",
  },
  {
    title: "AI & Automation",
    desc: "We help businesses stop running on manual effort and start running on intelligence. Our automation consulting practice maps your operations, identifies high-friction workflows, and deploys AI-driven solutions that cut cycle times, reduce errors, and free your teams for higher-value work.",
    sectionId: "ai-automation",
    icon: "⚡",
  },
];

const WHY_US = [
  {
    title: "Technical Expertise",
    desc: "A talented team with a proven track record of delivering innovative technology solutions.",
    icon: "🔧",
  },
  {
    title: "Impact Focused",
    desc: "We are not just a technology vendor, but a partner dedicated to enabling your business achieve more by leveraging technology.",
    icon: "🎯",
  },
  {
    title: "Full Ownership",
    desc: "We take full ownership of outcomes, not just outputs.",
    icon: "⚙️",
  },
  {
    title: "Cost to Value",
    desc: "We value your investment, and we want to make every investment count.",
    icon: "💰",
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

  // FIX 1: Unified scrollTo — no more special-casing "about" in two places.
  // All nav labels map directly to their section IDs.
  const NAV_SCROLL_MAP = {
    home: "home",
    services: "services",
    about: "about-main",
    contact: "contact",
  };

  const scrollTo = (key) => {
    const targetId = NAV_SCROLL_MAP[key] ?? key;
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  return (
    <div className="bg-[#F8FAFF] text-[#0B1E33] min-h-screen antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');

        * { 
          box-sizing: border-box; 
          font-family: 'Inter', sans-serif;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .animate-fade-in { animation: fadeIn 0.8s ease forwards; }
        .animate-slide-in { animation: slideIn 0.6s ease forwards; }
        .delay-1 { animation-delay: 0.1s; opacity: 0; }
        .delay-2 { animation-delay: 0.2s; opacity: 0; }
        .delay-3 { animation-delay: 0.3s; opacity: 0; }
        .delay-4 { animation-delay: 0.4s; opacity: 0; }

        .glass-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(37, 99, 235, 0.1);
        }

        .service-card {
          background: white;
          border-radius: 1.5rem;
          border: 1px solid rgba(37, 99, 235, 0.15);
          box-shadow: 0 10px 30px -10px rgba(37, 99, 235, 0.1);
          transition: all 0.3s ease;
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -15px rgba(37, 99, 235, 0.2);
          border-color: rgba(37, 99, 235, 0.3);
        }

        .why-us-card {
          background: white;
          border-radius: 1rem;
          padding: 1.5rem;
          border: 1px solid rgba(37, 99, 235, 0.1);
          transition: all 0.3s ease;
        }
        .why-us-card:hover {
          border-color: rgba(37, 99, 235, 0.3);
          box-shadow: 0 10px 25px -8px rgba(37, 99, 235, 0.15);
        }

        .text-pesa-blue { color: #2563EB; }

        .bg-gradient-primary {
          background: linear-gradient(135deg, #E8F0FE 0%, #F8FAFF 100%);
        }

        .bg-gradient-secondary {
          background: linear-gradient(135deg, #0B1E33 0%, #1E3A8A 100%);
        }

        .bg-soft-blue { background: #F0F5FF; }

        .bg-subtle-pattern {
          background-image: radial-gradient(circle at 30% 40%, rgba(37, 99, 235, 0.03) 0%, transparent 30%),
                            radial-gradient(circle at 70% 60%, rgba(37, 99, 235, 0.03) 0%, transparent 30%);
        }

        .nav-link {
          color: #000000;
          font-size: 1.1rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .nav-link:hover { color: #2563EB; }

        .brand-text {
          color: #000000;
          font-weight: 600;
          font-size: 1.25rem;
          transition: all 0.3s ease;
        }
        .brand-text:hover { color: #2563EB; }

        .btn-primary {
          background: #2563EB;
          color: white;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          background: #1D4ED8;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.3);
        }

        .btn-secondary {
          background: transparent;
          color: #2563EB;
          border: 1.5px solid #2563EB;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          background: #2563EB;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.3);
        }

        .rc-logo { background: #2563EB; }
      `}</style>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-2xl border-b border-[#2563EB]/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rc-logo rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-lg">RC</span>
            </div>
            <span className="brand-text">Rafiki Craft</span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {["Home", "Services", "About", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="nav-link relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2563EB] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/quote"
              className="btn-primary text-base px-6 py-2.5 rounded-full"
            >
              Get a Quote
            </Link>
          </div>

          <button
            onClick={() => setNavOpen(!navOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`block h-0.5 w-7 bg-black transition-all duration-300 ${navOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-5 bg-black transition-all duration-300 ${navOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-7 bg-black transition-all duration-300 ${navOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {navOpen && (
          <div className="md:hidden glass-card mx-6 mt-4 rounded-2xl p-8 space-y-4">
            {["Home", "Services", "About", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="block text-black hover:text-[#2563EB] text-lg w-full text-left py-3 transition-colors"
              >
                {item}
              </button>
            ))}
            <div className="flex flex-col gap-3 mt-6">
              <Link
                href="/quote"
                className="block btn-primary text-base font-semibold px-5 py-4 rounded-full text-center"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-soft-blue">
        <div className="absolute inset-0 bg-subtle-pattern" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(37,99,235,0.05)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_80%,rgba(37,99,235,0.03)_0%,transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-tight">
              <span className="block text-pesa-blue animate-fade-in delay-1">We Craft</span>
              <span className="block text-pesa-blue animate-fade-in delay-2">Technology That</span>
              <span className="block text-pesa-blue animate-fade-in delay-3">Powers Businesses</span>
            </h1>

            <p className="text-black/70 text-base md:text-lg max-w-2xl leading-relaxed animate-fade-in delay-4 mb-8">
              We work with teams who need technology solutions that work. Every project is tied to a clear business need.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in delay-4">
              <Link
                href="/bookings"
                className="btn-primary font-semibold text-base px-8 py-4 rounded-full inline-flex items-center"
              >
                Talk to us
              </Link>
              <button
                onClick={() => scrollTo("services")}
                className="btn-secondary font-medium text-base px-8 py-4 rounded-full"
              >
                Our services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-[#0B1E33]">Our Services</h2>
            <p className="text-[#0B1E33]/60 text-xl max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES_OVERVIEW.map((service, i) => (
              // FIX 2: Replaced <Link href={service.href}> (which caused page navigation)
              // with a button that smooth-scrolls to the correct section ID.
              <div key={i} className="service-card p-8 group">
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#0B1E33] group-hover:text-[#2563EB] transition-all">
                  {service.title}
                </h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <button
                  onClick={() => scrollTo(service.sectionId)}
                  className="inline-flex items-center gap-2 text-[#2563EB] hover:text-[#1D4ED8] text-sm font-medium transition-colors"
                >
                  Learn more
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Service Detail Sections */}
      {/* FIX 3: Added the missing service detail sections that the "Learn more" buttons scroll to */}
      <section id="software-solutions" className="py-20 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="text-5xl mb-6">💻</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0B1E33]">Software Solutions</h2>
            <p className="text-[#0B1E33]/60 text-lg leading-relaxed mb-4">
              We craft software solutions that serve your business needs. Our solutions span web applications, mobile applications, and enterprise solutions (ERP - Next), crafted to power your business growth.
            </p>
            <p className="text-[#0B1E33]/60 text-lg leading-relaxed">
              Every line of code we write is tied to a business outcome — not just a spec sheet. We build fast, we build right, and we build to last.
            </p>
          </div>
        </div>
      </section>

      <section id="cyber-solutions" className="py-20 px-6 lg:px-10 bg-gradient-primary">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="text-5xl mb-6">🛡️</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0B1E33]">Cyber Solutions</h2>
            <p className="text-[#0B1E33]/60 text-lg leading-relaxed mb-4">
              Our end-to-end cybersecurity services are designed to stay steps ahead of threats. Through IT audits, vulnerability assessments, and penetration testing, we give you a clear view of risks and a concrete plan to eliminate them.
            </p>
            <p className="text-[#0B1E33]/60 text-lg leading-relaxed">
              Security is not a feature — it is a foundation. We help you build it right from the start.
            </p>
          </div>
        </div>
      </section>

      <section id="ai-automation" className="py-20 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="text-5xl mb-6">⚡</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0B1E33]">AI & Automation</h2>
            <p className="text-[#0B1E33]/60 text-lg leading-relaxed mb-4">
              We help businesses stop running on manual effort and start running on intelligence. Our automation consulting practice maps your operations, identifies high-friction workflows, and deploys AI-driven solutions that cut cycle times, reduce errors, and free your teams for higher-value work.
            </p>
            <p className="text-[#0B1E33]/60 text-lg leading-relaxed">
              From robotic process automation (RPA) and intelligent document processing to predictive analytics and AI agent deployment — we engineer automation that compounds in value over time.
            </p>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-32 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-[#0B1E33]">Why Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item, i) => (
              <div key={i} className="why-us-card group">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* FIX 4: Added AI & Automation to the About copy to match all three services */}
      <section id="about-main" className="py-20 px-6 lg:px-10 bg-gradient-to-b from-white to-[#F5F9FF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-[#0B1E33]">About Rafiki Craft</h2>
            <p className="text-[#0B1E33]/60 text-xl leading-relaxed mb-6">
              We are a team of passionate technologists dedicated to building solutions that
              drive real business growth. With expertise across software development,
              cybersecurity, and AI & automation, we partner with our clients to turn
              complex challenges into elegant, effective solutions.
            </p>
            <p className="text-[#0B1E33]/60 text-xl leading-relaxed">
              Our approach combines technical excellence with deep business understanding,
              ensuring every project delivers measurable value.
            </p>
          </div>
        </div>
      </section>

      {/* Our Rebellion Section */}
      <section id="rebellion" className="py-20 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-[#0B1E33]">Our Rebellion</h2>
            <p className="text-[#0B1E33]/60 text-xl mb-12">We saw gaps in the industry. Clients get stuck with:</p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-[#2563EB]/10">
                <p className="text-[#0B1E33] font-medium">Slow agencies that take ages to deliver a simple project</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-[#2563EB]/10">
                <p className="text-[#0B1E33] font-medium">Freelancers who vanish or fail to deliver</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-[#2563EB]/10">
                <p className="text-[#0B1E33] font-medium">Outdated consultancies that do not understand scale</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Deliver Magic */}
      <section id="how-we-deliver" className="py-20 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-[#0B1E33]">How We Deliver Magic</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">The A Team</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">
                  Forget about junior engineers, we work with a senior team that has mastered the art
                </p>
              </div>
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">Speed as a Standard</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">
                  We deliver projects on tight deadlines based on the client's needs
                </p>
              </div>
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">No Talk, Just Execution</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">
                  Forget about the endless meetings, we only talk about progress and milestones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section id="who-we-serve" className="py-20 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-[#0B1E33]">Who We Serve</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">Fintechs</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">Fluent in Finance. Fast in Execution</p>
              </div>
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">Bold Brands</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">If you care about quality and speed, we are your partner</p>
              </div>
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">Rebels</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">If you love different results and execution, welcome home</p>
              </div>
              <div className="why-us-card group">
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">SMEs</h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">Built for scale, engineered for agility</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section id="our-promise" className="py-20 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-[#0B1E33]">Our Promise</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="why-us-card group">
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">Iterative excellence, to meet your needs</p>
              </div>
              <div className="why-us-card group">
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">Turning complexity into clarity</p>
              </div>
              <div className="why-us-card group">
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">
                  High-Velocity Execution: We eliminate operational drag to deliver results
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-10 relative overflow-hidden bg-gradient-secondary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(37,99,235,0.2)_0%,transparent_50%)]" />

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to bring your
            <span className="block text-white/90">ideas to life?</span>
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Let's discuss how we can help transform your business with technology
          </p>
          <Link
            href="/bookings"
            className="group inline-flex items-center gap-2 bg-white text-[#0B1E33] font-semibold text-base px-8 py-4 rounded-full hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Start a conversation
          </Link>
        </div>
      </section>

      {/* Footer */}
      {/* FIX 5: Footer service links updated to use scrollTo buttons instead of broken anchor hrefs */}
      <footer id="contact" className="border-t border-[#2563EB]/10 py-20 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6 group">
                <div className="w-12 h-12 rc-logo rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-white font-black text-lg">RC</span>
                </div>
                <span className="brand-text">Rafiki Craft</span>
              </Link>
              <p className="text-[#0B1E33]/40 text-base max-w-sm">
                Crafting technology solutions that power business growth in Africa and beyond.
              </p>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-6 text-lg">Company</h4>
              <ul className="space-y-4">
                <li><button onClick={() => scrollTo("home")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">Home</button></li>
                <li><button onClick={() => scrollTo("services")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">Services</button></li>
                <li><button onClick={() => scrollTo("about")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">About</button></li>
                <li><button onClick={() => scrollTo("contact")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-6 text-lg">Services</h4>
              <ul className="space-y-4">
                <li>
                  <button onClick={() => scrollTo("software-solutions")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">
                    Software Solutions
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo("cyber-solutions")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">
                    Cyber Solutions
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo("ai-automation")} className="text-black/60 hover:text-[#2563EB] text-base transition-colors">
                    AI & Automation
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#2563EB]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-black/30 text-base">© Rafiki Craft 2026. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-black/30 hover:text-[#2563EB] text-sm transition-colors">Privacy</Link>
              <Link href="/terms" className="text-black/30 hover:text-[#2563EB] text-sm transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}