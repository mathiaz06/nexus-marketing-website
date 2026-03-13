/**
 * Nexus Marketing & Solutions — Home Page
 * Design: Neon Grid / Tech-Forward Newark
 * Sections: Hero, Logos, Services, Results, Process, Testimonials, Community, CTA
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight, Star, Globe, Share2, Megaphone, Shield,
  TrendingUp, Users, Eye, MousePointerClick, ChevronRight,
  Phone, CheckCircle2, Zap
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Animated counter hook
function useCounter(end: number, duration: number = 2000, trigger: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, trigger]);
  return count;
}

// Intersection observer hook
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Custom, mobile-optimized websites built for speed, SEO, and conversions. Your digital storefront done right.",
    color: "#2979FF",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    desc: "Content creation, posting strategy, and community management that keeps your audience engaged and growing.",
    color: "#FF8A00",
  },
  {
    icon: Megaphone,
    title: "Digital Advertising",
    desc: "Google Ads, Facebook & Instagram campaigns with hyper-local targeting to bring customers through your door.",
    color: "#2979FF",
  },
  {
    icon: Shield,
    title: "Reputation Management",
    desc: "Generate 5-star reviews, manage your Google profile, and protect your brand's online reputation.",
    color: "#FF8A00",
  },
];

const testimonials = [
  {
    stars: 5,
    quote: "Working with Nexus completely transformed our online presence. Our website now brings in new customers every week. Best investment we made.",
    name: "Maria Rodriguez",
    business: "La Cocina Restaurant — Newark, NJ",
    initials: "MR",
    color: "#2979FF",
  },
  {
    stars: 5,
    quote: "Before Nexus, we had zero online presence. Now we rank on Google and get calls every day. They truly understand local businesses.",
    name: "James Thompson",
    business: "Thompson Contracting — Newark, NJ",
    initials: "JT",
    color: "#FF8A00",
  },
  {
    stars: 5,
    quote: "Our Instagram went from 200 to 2,000 followers in 3 months. The ads they ran brought us 150 new clients. Incredible ROI.",
    name: "Sofia Mendez",
    business: "Bella Cuts Salon — Newark, NJ",
    initials: "SM",
    color: "#2979FF",
  },
];

const processSteps = [
  { num: "01", title: "Discovery Call", desc: "We learn about your business, goals, and current digital presence to identify the biggest growth opportunities." },
  { num: "02", title: "Strategy Development", desc: "Our team builds a custom digital marketing roadmap tailored to your industry, budget, and local market." },
  { num: "03", title: "Launch & Optimization", desc: "We execute the strategy — building, launching, and continuously optimizing for maximum results." },
  { num: "04", title: "Continuous Growth", desc: "Monthly reporting, ongoing optimization, and scaling what works to keep your business growing." },
];

export default function Home() {
  const { ref: statsRef, inView: statsInView } = useInView();
  const { ref: servicesRef, inView: servicesInView } = useInView(0.1);
  const { ref: processRef, inView: processInView } = useInView(0.1);

  const leads = useCounter(150, 2000, statsInView);
  const traffic = useCounter(300, 2000, statsInView);
  const clients = useCounter(85, 2000, statsInView);
  const roi = useCounter(4, 2000, statsInView);

  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-hero-7mfPjrpKDXuYjQtd7s8Bex.webp"
            alt="Digital network visualization"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050D1A] via-[#050D1A]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A] via-transparent to-[#050D1A]/40" />
        </div>
        <div className="absolute inset-0 dot-grid opacity-20" />

        <div className="container relative z-10">
          <div className="max-w-3xl">
            {/* Pill tag */}
            <div className="pill-tag mb-6 animate-fade-up">
              <Zap className="w-3 h-3 mr-1.5 text-[#2979FF]" />
              Newark, New Jersey's Digital Growth Agency
            </div>

            {/* Headline */}
            <h1 className="font-['Space_Grotesk'] font-800 text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6 animate-slide-in-left">
              Grow Your Newark<br />
              Business With{" "}
              <span className="text-gradient">Digital Marketing</span>
              <br />That Works
            </h1>

            {/* Subheadline */}
            <p className="font-['Outfit'] text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-xl animate-fade-up">
              We help local businesses get more customers through modern websites, social media, and targeted digital advertising.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up">
              <Link href="/book">
                <button className="group flex items-center gap-2 px-7 py-4 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-base hover:bg-[#1a5fd4] transition-all duration-200 neon-blue hover:scale-105">
                  <Phone className="w-4 h-4" />
                  Book Free Strategy Call
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/case-studies">
                <button className="flex items-center gap-2 px-7 py-4 rounded-xl border border-white/20 text-white font-['Space_Grotesk'] font-600 text-base hover:bg-white/5 hover:border-white/40 transition-all duration-200">
                  See Our Work
                  <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 mt-10">
              <div className="flex -space-x-2">
                {["MR", "JT", "SM", "AL"].map((init, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050D1A] flex items-center justify-center text-xs font-700 font-['Space_Grotesk']"
                    style={{ background: i % 2 === 0 ? "#2979FF" : "#FF8A00" }}>
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-[#FF8A00] fill-[#FF8A00]" />)}
                </div>
                <p className="text-white/50 text-xs font-['Outfit']">Trusted by 85+ Newark businesses</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse-glow">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-[#2979FF]/60 to-transparent" />
        </div>
      </section>

      {/* ─── STATS SECTION ─── */}
      <section ref={statsRef} className="py-16 bg-[#0A1628] border-y border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="container relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: leads, suffix: "+", label: "New Leads Generated", icon: TrendingUp, color: "#2979FF" },
              { value: traffic, suffix: "%", label: "Avg Traffic Increase", icon: Eye, color: "#FF8A00" },
              { value: clients, suffix: "+", label: "Local Businesses Served", icon: Users, color: "#2979FF" },
              { value: roi, suffix: "x", label: "Average Client ROI", icon: MousePointerClick, color: "#FF8A00" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${stat.color}20`, border: `1px solid ${stat.color}30` }}>
                    <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <p className="font-['Outfit'] text-white/50 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES SECTION ─── */}
      <section ref={servicesRef} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="section-number mb-3">02 — What We Do</div>
            <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
              Everything Your Business Needs<br />
              <span className="text-gradient">to Win Online</span>
            </h2>
            <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
              Four core services designed to take local Newark businesses from invisible to unstoppable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <div
                key={i}
                className={`card-glow rounded-2xl p-8 bg-[#0A1628] transition-all duration-300 group ${servicesInView ? "animate-fade-up" : "opacity-0"}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all group-hover:scale-110"
                    style={{ background: `${svc.color}20`, border: `1px solid ${svc.color}30` }}>
                    <svc.icon className="w-6 h-6" style={{ color: svc.color }} />
                  </div>
                  <div>
                    <h3 className="font-['Space_Grotesk'] font-700 text-white text-xl mb-2">{svc.title}</h3>
                    <p className="font-['Outfit'] text-white/60 text-sm leading-relaxed mb-4">{svc.desc}</p>
                    <Link href="/services">
                      <span className="inline-flex items-center gap-1.5 text-sm font-['Space_Grotesk'] font-600 transition-colors" style={{ color: svc.color }}>
                        Learn more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <button className="px-8 py-3.5 rounded-xl border border-[#2979FF]/40 text-[#2979FF] font-['Space_Grotesk'] font-600 text-sm hover:bg-[#2979FF]/10 transition-all">
                View All Services →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── RESULTS / VALUE SECTION ─── */}
      <section className="py-24 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-number mb-3">03 — Results</div>
              <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-6">
                Marketing That Actually<br />
                <span className="text-gradient">Drives Customers</span>
              </h2>
              <p className="font-['Outfit'] text-white/60 text-lg leading-relaxed mb-8">
                We don't just run campaigns — we build growth engines. Every strategy is measured, optimized, and designed to deliver real business results for Newark businesses.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: TrendingUp, text: "More qualified leads from local customers", color: "#2979FF" },
                  { icon: Eye, text: "Better local visibility on Google & Maps", color: "#FF8A00" },
                  { icon: Globe, text: "Professional online presence that converts", color: "#2979FF" },
                  { icon: MousePointerClick, text: "Higher conversion websites built to sell", color: "#FF8A00" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}>
                      <item.icon className="w-4 h-4" style={{ color: item.color }} />
                    </div>
                    <span className="font-['Outfit'] text-white/80 text-base">{item.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/case-studies">
                  <button className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-600 text-sm hover:bg-[#1a5fd4] transition-all neon-blue">
                    See Real Results
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Results visual */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-results-5wbfKcxJbxAmNJLrDGsqzy.webp"
                alt="Digital marketing results dashboard"
                className="w-full rounded-2xl border border-white/10"
              />
              {/* Floating metric badges */}
              <div className="absolute -top-4 -right-4 bg-[#0A1628] border border-[#2979FF]/40 rounded-xl px-4 py-3 neon-blue animate-float">
                <div className="font-['Space_Grotesk'] font-800 text-2xl text-[#2979FF]">+300%</div>
                <div className="font-['Outfit'] text-white/60 text-xs">Website Traffic</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#0A1628] border border-[#FF8A00]/40 rounded-xl px-4 py-3 neon-orange animate-float" style={{ animationDelay: "1s" }}>
                <div className="font-['Space_Grotesk'] font-800 text-2xl text-[#FF8A00]">150+</div>
                <div className="font-['Outfit'] text-white/60 text-xs">New Leads / Month</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROCESS SECTION ─── */}
      <section ref={processRef} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="section-number mb-3">04 — How It Works</div>
            <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
              From Zero to Growing in<br />
              <span className="text-gradient">4 Simple Steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className={`relative card-glow rounded-2xl p-6 bg-[#0A1628] group ${processInView ? "animate-fade-up" : "opacity-0"}`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {/* Connector line */}
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-gradient-to-r from-[#2979FF]/40 to-transparent z-10" />
                )}
                <div className="font-['Space_Grotesk'] font-800 text-5xl text-[#2979FF]/20 mb-4 group-hover:text-[#2979FF]/40 transition-colors">
                  {step.num}
                </div>
                <h3 className="font-['Space_Grotesk'] font-700 text-white text-lg mb-2">{step.title}</h3>
                <p className="font-['Outfit'] text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="section-number mb-3">05 — Testimonials</div>
            <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
              What Newark Business Owners<br />
              <span className="text-gradient">Are Saying</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-glow rounded-2xl p-7 bg-[#050D1A] flex flex-col gap-4">
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-[#FF8A00] fill-[#FF8A00]" />
                  ))}
                </div>
                <p className="font-['Outfit'] text-white/80 text-base leading-relaxed flex-1">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-['Space_Grotesk'] font-700 text-sm text-white"
                    style={{ background: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-['Space_Grotesk'] font-600 text-white text-sm">{t.name}</div>
                    <div className="font-['Outfit'] text-white/40 text-xs">{t.business}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMMUNITY SECTION ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-community-ekrx2RTtzhi8864WgosPsA.webp"
                alt="Newark community businesses"
                className="w-full rounded-2xl border border-white/10"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#050D1A]/60 to-transparent" />
            </div>
            <div className="order-1 lg:order-2">
              <div className="section-number mb-3">06 — Our Mission</div>
              <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-6">
                Proudly Supporting<br />
                <span className="text-gradient">Newark Businesses</span>
              </h2>
              <p className="font-['Outfit'] text-white/70 text-lg leading-relaxed mb-6">
                Nexus Marketing & Solutions was built right here in Newark, NJ with one mission: to give local businesses the same digital tools that big corporations use — at prices that make sense for small business owners.
              </p>
              <p className="font-['Outfit'] text-white/60 text-base leading-relaxed mb-8">
                We specialize in serving restaurants, contractors, salons, retail stores, and Hispanic-owned businesses across the Newark metro area. We speak your language — literally and figuratively.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Community-focused approach",
                  "Bilingual team (EN/ES)",
                  "Transparent pricing",
                  "Local market expertise",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2979FF] shrink-0" />
                    <span className="font-['Outfit'] text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA SECTION ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] via-[#0D1F3C] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-30" />
        {/* Glow orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2979FF]/10 rounded-full blur-3xl" />

        <div className="container relative z-10 text-center">
          <div className="pill-tag mx-auto mb-6">
            <Zap className="w-3 h-3 mr-1.5" />
            Free Consultation — No Obligation
          </div>
          <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl lg:text-6xl text-white mb-6 max-w-3xl mx-auto leading-tight">
            Ready to Grow Your<br />
            <span className="text-gradient">Newark Business?</span>
          </h2>
          <p className="font-['Outfit'] text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Book a free 30-minute strategy call. We'll analyze your current online presence and show you exactly how to get more customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book">
              <button className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-base hover:bg-[#1a5fd4] transition-all neon-blue hover:scale-105">
                <Phone className="w-5 h-5" />
                Schedule Your Free Marketing Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
          <p className="font-['Outfit'] text-white/30 text-sm mt-6">
            No credit card required. 100% free consultation.
          </p>
        </div>
      </section>

      {/* Sticky CTA button */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <Link href="/book">
          <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-sm shadow-lg neon-blue">
            <Phone className="w-4 h-4" />
            Free Call
          </button>
        </Link>
      </div>

      <Footer />
    </div>
  );
}
