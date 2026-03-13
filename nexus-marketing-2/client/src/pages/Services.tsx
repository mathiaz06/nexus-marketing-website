/**
 * Nexus Marketing & Solutions — Services Page
 * Design: Neon Grid / Tech-Forward Newark
 */
import { Link } from "wouter";
import { Globe, Share2, Megaphone, Shield, CheckCircle2, ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    id: "web",
    icon: Globe,
    color: "#2979FF",
    num: "01",
    title: "Website Development",
    tagline: "Your Digital Storefront, Built to Convert",
    desc: "A great website is the foundation of your digital presence. We build custom, fast-loading, mobile-optimized websites that look professional and are engineered to turn visitors into paying customers.",
    features: [
      "Custom business website design",
      "Fully mobile-optimized & responsive",
      "SEO-ready structure & metadata",
      "Fast loading (under 3 seconds)",
      "Google Analytics integration",
      "Contact forms & lead capture",
      "Ongoing maintenance available",
    ],
    bgImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-services-bg-FVouU2BBYeyu2Ve35aS5gM.webp",
  },
  {
    id: "social",
    icon: Share2,
    color: "#FF8A00",
    num: "02",
    title: "Social Media Management",
    tagline: "Build a Community Around Your Brand",
    desc: "Consistent, high-quality social media content is what separates growing businesses from stagnant ones. We handle everything — from strategy to posting — so you can focus on running your business.",
    features: [
      "Custom content creation (photos, graphics, video)",
      "Strategic posting schedule",
      "Instagram, Facebook & TikTok management",
      "Community management & replies",
      "Monthly performance reporting",
      "Hashtag & growth strategy",
      "Story & Reel creation",
    ],
    bgImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-services-bg-FVouU2BBYeyu2Ve35aS5gM.webp",
  },
  {
    id: "ads",
    icon: Megaphone,
    color: "#2979FF",
    num: "03",
    title: "Digital Advertising",
    tagline: "Put Your Business in Front of Ready-to-Buy Customers",
    desc: "Stop waiting for customers to find you. We run targeted Google, Facebook, and Instagram ad campaigns that put your business in front of people actively looking for your services in Newark and surrounding areas.",
    features: [
      "Google Search & Display Ads",
      "Facebook & Instagram Ads",
      "Hyper-local Newark targeting",
      "Ad creative design & copywriting",
      "A/B testing & optimization",
      "Conversion tracking setup",
      "Monthly ROI reporting",
    ],
    bgImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-results-5wbfKcxJbxAmNJLrDGsqzy.webp",
  },
  {
    id: "reputation",
    icon: Shield,
    color: "#FF8A00",
    num: "04",
    title: "Reputation Management",
    tagline: "Protect & Grow Your Online Reputation",
    desc: "In today's world, your online reputation is your most valuable asset. We help you generate authentic 5-star reviews, manage your Google Business profile, and respond to feedback professionally.",
    features: [
      "Google Business Profile optimization",
      "Review generation campaigns",
      "Review response management",
      "Negative review mitigation",
      "Online brand monitoring",
      "Yelp & directory management",
      "Monthly reputation reports",
    ],
    bgImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-community-ekrx2RTtzhi8864WgosPsA.webp",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$499",
    period: "/mo",
    desc: "Perfect for businesses just getting started online.",
    features: ["1-page website", "Social media setup", "Google Business optimization", "Monthly report"],
    cta: "Get Started",
    highlighted: false,
    color: "#2979FF",
  },
  {
    name: "Growth",
    price: "$999",
    period: "/mo",
    desc: "The most popular plan for established local businesses.",
    features: ["5-page custom website", "Social media management (3x/week)", "Google Ads campaign", "Reputation management", "Bi-weekly reports"],
    cta: "Most Popular",
    highlighted: true,
    color: "#2979FF",
  },
  {
    name: "Dominate",
    price: "$1,999",
    period: "/mo",
    desc: "Full-service digital marketing for serious growth.",
    features: ["Custom multi-page website", "Daily social media content", "Google + Facebook Ads", "Full reputation management", "Weekly strategy calls", "Priority support"],
    cta: "Let's Talk",
    highlighted: false,
    color: "#FF8A00",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#2979FF]/10 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <div className="pill-tag mx-auto mb-5">Our Services</div>
          <h1 className="font-['Space_Grotesk'] font-800 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Digital Marketing Services<br />
            <span className="text-gradient">Built for Newark</span>
          </h1>
          <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto mb-8">
            Every service we offer is designed with one goal: getting more customers through your door and growing your revenue.
          </p>
          <Link href="/book">
            <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-sm hover:bg-[#1a5fd4] transition-all neon-blue">
              <Phone className="w-4 h-4" />
              Get a Free Consultation
            </button>
          </Link>
        </div>
      </section>

      {/* Services Detail Sections */}
      {services.map((svc, i) => (
        <section key={svc.id} className={`py-24 relative overflow-hidden ${i % 2 === 0 ? "bg-[#050D1A]" : "bg-[#0A1628]"}`}>
          <div className="absolute inset-0 dot-grid opacity-15" />
          <div className="container relative z-10">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                <div className="section-number mb-3">{svc.num} — {svc.title}</div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${svc.color}20`, border: `1px solid ${svc.color}30` }}>
                    <svc.icon className="w-6 h-6" style={{ color: svc.color }} />
                  </div>
                  <h2 className="font-['Space_Grotesk'] font-800 text-3xl md:text-4xl text-white">{svc.title}</h2>
                </div>
                <p className="font-['Space_Grotesk'] font-600 text-lg mb-4" style={{ color: svc.color }}>
                  {svc.tagline}
                </p>
                <p className="font-['Outfit'] text-white/70 text-base leading-relaxed mb-8">{svc.desc}</p>
                <ul className="space-y-3 mb-8">
                  {svc.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: svc.color }} />
                      <span className="font-['Outfit'] text-white/80 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/book">
                  <button className="group flex items-center gap-2 px-6 py-3 rounded-xl font-['Space_Grotesk'] font-600 text-sm transition-all"
                    style={{ background: `${svc.color}20`, border: `1px solid ${svc.color}40`, color: svc.color }}>
                    Get Started with {svc.title}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
              <div className={`relative ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                <img
                  src={svc.bgImage}
                  alt={svc.title}
                  className="w-full rounded-2xl border border-white/10"
                />
                <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${svc.color}10 0%, transparent 60%)` }} />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Pricing Section */}
      <section className="py-24 bg-[#050D1A] relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2979FF]/8 rounded-full blur-3xl" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="section-number mb-3">Pricing</div>
            <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
              Transparent Pricing.<br />
              <span className="text-gradient">Real Results.</span>
            </h2>
            <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
              No hidden fees. No long-term contracts. Just results-driven marketing at fair prices for Newark businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingTiers.map((tier, i) => (
              <div key={i} className={`rounded-2xl p-8 relative overflow-hidden transition-all duration-300 ${
                tier.highlighted
                  ? "bg-[#2979FF] border border-[#2979FF] scale-105 shadow-2xl shadow-[#2979FF]/20"
                  : "card-glow bg-[#0A1628]"
              }`}>
                {tier.highlighted && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2979FF] via-white to-[#2979FF]" />
                )}
                <div className="mb-6">
                  <h3 className="font-['Space_Grotesk'] font-700 text-white text-xl mb-1">{tier.name}</h3>
                  <p className="font-['Outfit'] text-white/60 text-sm mb-4">{tier.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-['Space_Grotesk'] font-800 text-4xl text-white">{tier.price}</span>
                    <span className="font-['Outfit'] text-white/50 text-sm">{tier.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${tier.highlighted ? "text-white" : "text-[#2979FF]"}`} />
                      <span className={`font-['Outfit'] text-sm ${tier.highlighted ? "text-white/90" : "text-white/70"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/book">
                  <button className={`w-full py-3 rounded-xl font-['Space_Grotesk'] font-700 text-sm transition-all ${
                    tier.highlighted
                      ? "bg-white text-[#2979FF] hover:bg-white/90"
                      : "border border-[#2979FF]/40 text-[#2979FF] hover:bg-[#2979FF]/10"
                  }`}>
                    {tier.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center font-['Outfit'] text-white/30 text-sm mt-8">
            All plans include a free 30-minute strategy call. Custom packages available.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
