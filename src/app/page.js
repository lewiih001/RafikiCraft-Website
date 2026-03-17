// "use client";
// import { useState, useEffect } from "react";
// import Link from "next/link";


// const SERVICES_OVERVIEW = [
//   {
//     title: "Software Solutions",
//     desc: "We craft software solution that serve your business needs. Our solutions span web applications, mobile applications and enterprise solutions (ERP - Next), crafted to power your business growth.",
//     href: "#development",
//   },
//   {
//     title: "Cyber Solutions",
//     desc: "Our end-to-end cybersecurity services are designed to stay steps ahead of threats.Through IT audits, vulnerability assessments, penetration testing, we give you a clear view of risks and a concrete plan to elliminate them.",
//     href: "#cyber",
//   },
// ];



// export default function RafikiCraftPage() {
//   const [scrolled, setScrolled] = useState(false);
//   const [navOpen, setNavOpen] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const scrollTo = (id) => {
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//     setNavOpen(false);
//   };

//   return (
//     <div
//       className="bg-[#080810] text-white min-h-screen antialiased"
//       style={{ fontFamily: "'Bricolage Grotesque', 'DM Sans', sans-serif" }}
//     >
//       {/* ── Global Styles ── */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap');

//         * { box-sizing: border-box; }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(30px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .hero-anim { animation: fadeUp 0.9s cubic-bezier(.16,1,.3,1) both; }
//         .delay-1   { animation-delay: 0.1s; }
//         .delay-2   { animation-delay: 0.25s; }
//         .delay-3   { animation-delay: 0.4s; }
//         .delay-4   { animation-delay: 0.55s; }

//         @keyframes slideCarousel {
//           from { transform: translateX(0); }
//           to   { transform: translateX(-50%); }
//         }
//         .carousel-inner {
//           display: flex;
//           animation: slideCarousel 20s linear infinite;
//           width: max-content;
//         }

//         .gradient-border {
//           background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%);
//           border: 1px solid rgba(255,255,255,0.08);
//         }

//         ::selection { background: rgba(255,255,255,0.2); }
//         html { scroll-behavior: smooth; }
//       `}</style>

//       {/* ═══════════════════════════════════════
//           NAVIGATION
//       ══════════════════════════════════════════ */}
//       <nav
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrolled
//             ? "bg-[#080810]/90 backdrop-blur-2xl border-b border-white/[0.06]"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[70px]">
//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-3">
//             <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0">
//               <span className="text-black font-black text-sm">RC</span>
//             </div>
//             <span className="text-white font-bold text-lg tracking-tight">Rafiki Craft</span>
//           </Link>

//           {/* Desktop links */}
//           <div className="hidden md:flex items-center gap-8">
//             <button
//               onClick={() => scrollTo("home")}
//               className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
//             >
//               Home
//               <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
//             </button>
//             <button
//               onClick={() => scrollTo("services")}
//               className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
//             >
//               Services
//               <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
//             </button>
//             <Link href="/about-us" className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group">
//               About Us
//               <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
//             </Link>
//             <Link href="/systems" className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group">
//               Products
//               <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
//             </Link>
//           </div>

//           {/* CTA */}
//           <Link
//             href="/bookings"
//             className="hidden md:inline-flex items-center bg-white text-black text-sm font-bold px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200"
//           >
//             Get a Quote
//           </Link>

//           {/* Mobile burger */}
//           <button onClick={() => setNavOpen(!navOpen)} className="md:hidden flex flex-col gap-1.5 p-1">
//             <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${navOpen ? "rotate-45 translate-y-2" : ""}`} />
//             <span className={`block h-0.5 w-4 bg-white transition-all duration-300 ${navOpen ? "opacity-0" : ""}`} />
//             <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${navOpen ? "-rotate-45 -translate-y-2" : ""}`} />
//           </button>
//         </div>

//         {/* Mobile menu */}
//         {navOpen && (
//           <div className="md:hidden bg-[#080810]/95 backdrop-blur-2xl border-t border-white/[0.06] px-6 py-6 space-y-4">
//             <button onClick={() => scrollTo("home")} className="block text-white/70 hover:text-white text-base w-full text-left">Home</button>
//             <button onClick={() => scrollTo("services")} className="block text-white/70 hover:text-white text-base w-full text-left">Services</button>
//             <Link href="/about-us" className="block text-white/70 hover:text-white text-base">About Us</Link>
//             <Link href="/systems" className="block text-white/70 hover:text-white text-base">Products</Link>
//             <Link href="/bookings" className="block bg-white text-black text-sm font-bold px-5 py-3 rounded-full text-center mt-4">Get a Quote</Link>
//           </div>
//         )}
//       </nav>

//       {/* ═══════════════════════════════════════
//           HERO
//       ══════════════════════════════════════════ */}
//       <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[70px]">
//         {/* Subtle grain overlay */}
//         <div
//           className="absolute inset-0 opacity-[0.025] pointer-events-none"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
//             backgroundSize: "256px 256px",
//           }}
//         />

//         <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 relative z-10">
//           {/* Hero logo card */}
//           <div className="hero-anim delay-1 w-full max-w-2xl mx-auto mb-16 rounded-2xl overflow-hidden border border-white/8">
//             <div className="w-full aspect-[16/9] bg-gradient-to-br from-[#1a1a3e] via-[#12122a] to-[#0a0a1a] flex items-center justify-center">
//               <div className="text-center">
//                 <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
//                   <span className="text-black font-black text-3xl">RC</span>
//                 </div>
//                 <p className="text-white/20 text-sm tracking-widest uppercase">Rafiki Craft</p>
//               </div>
//             </div>
//           </div>

//           {/* Headings */}
//           <div className="text-center max-w-4xl mx-auto">
//             <h1 className="hero-anim delay-2 text-[clamp(2.8rem,6.5vw,6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white mb-4">
//               We Craft Technology That Powers Businesses to Grow
//             </h1>
//             <h2 className="hero-anim delay-3 text-[clamp(1.4rem,3vw,2.8rem)] font-semibold text-white/35 leading-tight mb-8">
//               We Empower Businesses With Impactful Technology
//             </h2>
//             <p className="hero-anim delay-3 text-white/50 text-base leading-relaxed max-w-xl mx-auto mb-10">
//               We work with teams who need technology solutions that work.
//               Every project is tied to a clear business need.
//             </p>
//             <div className="hero-anim delay-4 flex flex-wrap gap-4 justify-center">
//               <Link
//                 href="/bookings"
//                 className="bg-white text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-200 hover:-translate-y-0.5"
//               >
//                 Talk to Us
//               </Link>
//               <button
//                 onClick={() => scrollTo("services")}
//                 className="text-white/70 hover:text-white border border-white/20 hover:border-white/50 font-medium text-sm px-8 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5"
//               >
//                 Our services ↓
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ═══════════════════════════════════════
//           IMAGE CAROUSEL
//       ══════════════════════════════════════════ */}
//       <section className="py-8 overflow-hidden">
//         <div className="carousel-inner">
//           {[...Array(10)].map((_, i) => (
//             <div
//               key={i}
//               className="w-[340px] h-[200px] shrink-0 mx-3 rounded-xl border border-white/8 overflow-hidden"
//               style={{
//                 background: `linear-gradient(${135 + i * 28}deg, hsl(${220 + i * 18},40%,12%) 0%, hsl(${240 + i * 14},30%,8%) 100%)`,
//               }}
//             >
//               <div className="w-full h-full flex items-center justify-center">
//                 <span className="text-white/10 text-xs font-medium">Project {i + 1}</span>
//               </div>
//             </div>
//           ))}
//           {[...Array(10)].map((_, i) => (
//             <div
//               key={`b${i}`}
//               className="w-[340px] h-[200px] shrink-0 mx-3 rounded-xl border border-white/8 overflow-hidden"
//               style={{
//                 background: `linear-gradient(${135 + i * 28}deg, hsl(${220 + i * 18},40%,12%) 0%, hsl(${240 + i * 14},30%,8%) 100%)`,
//               }}
//             >
//               <div className="w-full h-full flex items-center justify-center">
//                 <span className="text-white/10 text-xs font-medium">Project {i + 1}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ═══════════════════════════════════════
//           SERVICES OVERVIEW
//       ══════════════════════════════════════════ */}
//       <section id="services" className="py-24 px-6 lg:px-10">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16 tracking-tight">
//             Our Services
//           </h2>
//           <div className="divide-y divide-white/8 border-t border-b border-white/8">
//             {SERVICES_OVERVIEW.map((s, i) => (
//               <div
//                 key={i}
//                 className="py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 group hover:bg-white/[0.02] transition-colors duration-300 px-2"
//               >
//                 <div className="md:w-1/3">
//                   <h3 className="text-2xl font-bold text-white">{s.title}</h3>
//                 </div>
//                 <div className="md:w-1/2">
//                   <p className="text-white/50 text-sm leading-relaxed mb-6">{s.desc}</p>
//                   <Link
//                     href={s.href}
//                     className="inline-flex items-center gap-1 text-white text-sm font-semibold border-b border-white/30 hover:border-white pb-0.5 transition-colors duration-200"
//                   >
//                     Learn more →
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ═══════════════════════════════════════
//           APP DEVELOPMENT
//       ══════════════════════════════════════════ */}
//       <section id="development" className="py-24 px-6 lg:px-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="gradient-border rounded-2xl p-10 md:p-16">
//             <div className="max-w-2xl">
//               <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
//                 App Development
//               </h2>
//               <p className="text-white/50 text-base leading-relaxed mb-10">
//                 Businesses desrseve more than just a vendor but a dedicated technology partner.We listen, design and craft Solutions for businesses that want a
//                 seamless, hassle-free experience. From initial concept to post-launch strategy, we
//                 handle everything: design, development, and ongoing support. Let
//                 us bring your vision to life while you focus on growing your business.
//               </p>
//               <Link
//                 href="/bookings"
//                 className="inline-flex items-center gap-2 bg-white text-black font-bold text-sm px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-200 hover:-translate-y-0.5"
//               >
//                 Learn more →
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ═══════════════════════════════════════
//           CTA
//       ══════════════════════════════════════════ */}
//       <section className="py-32 px-6 lg:px-10 relative overflow-hidden bg-[#06060e]">
//         <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a3e]/25 to-transparent pointer-events-none" />
//         <div className="max-w-7xl mx-auto relative z-10 text-center">
//           <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 tracking-tight leading-[1.05]">
//             Ready to bring your ideas to life?
//           </h2>
//           <Link
//             href="/bookings"
//             className="inline-flex items-center gap-2 bg-white text-black font-bold text-base px-10 py-5 rounded-full hover:bg-white/90 transition-all duration-200 hover:-translate-y-1 shadow-2xl shadow-white/10"
//           >
//             Start a project
//           </Link>
//         </div>
//       </section>

//       {/* ═══════════════════════════════════════
//           FOOTER
//       ══════════════════════════════════════════ */}
//       <footer className="border-t border-white/8 bg-[#06060e] py-16 px-6 lg:px-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
//             {/* Brand */}
//             <div className="md:col-span-2">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0">
//                   <span className="text-black font-black text-sm">RC</span>
//                 </div>
//                 <span className="text-white font-bold text-base">Rafiki Craft</span>
//               </div>
//             </div>

//             {/* About */}
//             <div>
//               <h4 className="text-white font-semibold mb-5 text-sm">About</h4>
//               <ul className="space-y-3">
//                 <li><button onClick={() => scrollTo("home")} className="text-white/40 hover:text-white text-sm transition-colors duration-200">Home</button></li>
//                 <li><button onClick={() => scrollTo("services")} className="text-white/40 hover:text-white text-sm transition-colors duration-200">Services</button></li>
//                 <li><Link href="/about-us" className="text-white/40 hover:text-white text-sm transition-colors duration-200">About Us</Link></li>
//                 <li><Link href="#contact" className="text-white/40 hover:text-white text-sm transition-colors duration-200">Contact Us</Link></li>
//               </ul>
//             </div>

//             {/* Services */}
//             <div>
//               <h4 className="text-white font-semibold mb-5 text-sm">Services</h4>
//               <ul className="space-y-3">
//                 <li><Link href="#ui-ux" className="text-white/40 hover:text-white text-sm transition-colors duration-200">Software Solutions</Link></li>
//                 <li><Link href="#development" className="text-white/40 hover:text-white text-sm transition-colors duration-200">Cyber Solutions</Link></li>
//               </ul>
//             </div>
//           </div>

//           <div className="border-t border-white/8 pt-8">
//             <p className="text-white/25 text-sm">© Rafikicraft 2026. All Rights Reserved.</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const SERVICES_OVERVIEW = [
  {
    title: "Software Solutions",
    desc: "We craft software solutions that serve your business needs. Our solutions span web applications, mobile applications, and enterprise solutions (ERP - Next), crafted to power your business growth.",
    href: "#development",
    icon: "💻",
  },
  {
    title: "Cyber Solutions",
    desc: "Our end-to-end cybersecurity services are designed to stay steps ahead of threats. Through IT audits, vulnerability assessments, penetration testing, we give you a clear view of risks and a concrete plan to eliminate them.",
    href: "#cyber",
    icon: "🛡️",
  },
  {
    title: "AI & Automation",
    desc: "Transform operations through intelligent solutions that redefine business efficiency. We engineer intelligent solutions that redefine business efficiency by integrating AI to transform data into actionable insights.",
    href: "#ai-automation",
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

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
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

        .text-pesa-blue {
          color: #2563EB;
        }

        .bg-gradient-primary {
          background: linear-gradient(135deg, #E8F0FE 0%, #F8FAFF 100%);
        }

        .bg-gradient-secondary {
          background: linear-gradient(135deg, #0B1E33 0%, #1E3A8A 100%);
        }

        .bg-soft-blue {
          background: #F0F5FF;
        }

        .bg-subtle-pattern {
          background-image: radial-gradient(circle at 30% 40%, rgba(37, 99, 235, 0.03) 0%, transparent 30%),
                            radial-gradient(circle at 70% 60%, rgba(37, 99, 235, 0.03) 0%, transparent 30%);
        }

        /* Navigation Links */
        .nav-link {
          color: #000000;
          font-size: 1.1rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .nav-link:hover {
          color: #2563EB;
        }

        /* Brand Text */
        .brand-text {
          color: #000000;
          font-weight: 600;
          font-size: 1.25rem;
          transition: all 0.3s ease;
        }
        .brand-text:hover {
          color: #2563EB;
        }

        /* Button Styles */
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

        .rc-logo {
          background: #2563EB;
        }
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

          <button onClick={() => setNavOpen(!navOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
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
              <Link href="/quote" className="block btn-primary text-base font-semibold px-5 py-4 rounded-full text-center">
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
              <div
                key={i}
                className="service-card p-8 group"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#0B1E33] group-hover:text-[#2563EB] transition-all">
                  {service.title}
                </h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-[#2563EB] hover:text-[#1D4ED8] text-sm font-medium transition-colors"
                >
                  Learn more
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section - Updated to match Home and Services background */}
      <section id="why-us" className="py-32 px-6 lg:px-10 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-[#0B1E33]">Why Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item, i) => (
              <div
                key={i}
                className="why-us-card group"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#0B1E33] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#0B1E33]/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Section */}
      <section id="development" className="py-32 px-6 lg:px-10 bg-soft-blue relative overflow-hidden">
        <div className="absolute inset-0 bg-subtle-pattern opacity-50" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="gradient-border p-16 md:p-20 bg-white/80 backdrop-blur-sm">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-bold mb-8 text-[#0B1E33]">App Development</h2>
              <p className="text-[#0B1E33]/60 text-xl leading-relaxed mb-12">
                Businesses deserve more than just a vendor but a dedicated technology partner. 
                We listen, design and craft Solutions for businesses that want a seamless, 
                hassle-free experience. From initial concept to post-launch strategy, we handle 
                everything: design, development, and ongoing support.
              </p>
              <div className="grid sm:grid-cols-3 gap-6 mb-12">
                {["Design", "Development", "Support"].map((item) => (
                  <div key={item} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 text-center border border-[#2563EB]/10">
                    <span className="text-[#0B1E33]/70 text-lg">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/bookings"
                className="inline-flex items-center gap-2 btn-primary font-semibold text-lg px-10 py-5 rounded-full"
              >
                Discuss your project
                <span className="text-xl">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 lg:px-10 bg-gradient-to-b from-white to-[#F5F9FF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 text-[#0B1E33]">About Rafiki Craft</h2>
              <p className="text-[#0B1E33]/60 text-xl leading-relaxed mb-6">
                We are a team of passionate technologists dedicated to building solutions that 
                drive real business growth. With expertise across software development and 
                cybersecurity, we partner with our clients to turn complex challenges into 
                elegant, effective solutions.
              </p>
              <p className="text-[#0B1E33]/60 text-xl leading-relaxed">
                Our approach combines technical excellence with deep business understanding, 
                ensuring every project delivers measurable value.
              </p>
            </div>
            <div className="gradient-border p-10 bg-white">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#2563EB] mb-3">50+</div>
                  <div className="text-[#0B1E33]/40 text-base">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#2563EB] mb-3">5+</div>
                  <div className="text-[#0B1E33]/40 text-base">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#2563EB] mb-3">20+</div>
                  <div className="text-[#0B1E33]/40 text-base">Team Members</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#2563EB] mb-3">100%</div>
                  <div className="text-[#0B1E33]/40 text-base">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 lg:px-10 relative overflow-hidden bg-gradient-secondary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(37,99,235,0.2)_0%,transparent_50%)]" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-6xl md:text-7xl font-bold mb-8 text-white">
            Ready to bring your
            <span className="block text-white/90">ideas to life?</span>
          </h2>
          <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with technology
          </p>
          <Link
            href="/bookings"
            className="group inline-flex items-center gap-3 bg-white text-[#0B1E33] font-semibold text-lg px-12 py-6 rounded-full hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Start a conversation
            <span className="group-hover:translate-x-2 transition-transform text-xl">→</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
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
                <li><Link href="#software" className="text-black/60 hover:text-[#2563EB] text-base transition-colors">Software Solutions</Link></li>
                <li><Link href="#cyber" className="text-black/60 hover:text-[#2563EB] text-base transition-colors">Cyber Solutions</Link></li>
                <li><Link href="#ai-automation" className="text-black/60 hover:text-[#2563EB] text-base transition-colors">AI & Automation</Link></li>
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