/**
 * Nexus Marketing & Solutions — Case Studies Page
 * Design: Neon Grid / Tech-Forward Newark
 */
import { Link } from "wouter";
import { TrendingUp, Users, Star, ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const caseStudies = [
  {
    client: "La Cocina Familiar",
    industry: "Restaurant",
    location: "Newark, NJ",
    color: "#2979FF",
    initials: "LC",
    problem: "La Cocina Familiar had been serving authentic Mexican food in Newark for 8 years, but their online presence was virtually nonexistent. They had no website, a neglected Google Business profile, and zero social media presence. New customers couldn't find them, and they were losing business to newer restaurants with stronger digital footprints.",
    solution: "We built a stunning, mobile-optimized website with online ordering integration, optimized their Google Business profile with professional photos and keyword-rich descriptions, launched a targeted Instagram and Facebook strategy with weekly content, and ran a local Google Ads campaign targeting 'Mexican restaurant Newark' and nearby zip codes.",
    results: [
      { metric: "300%", label: "Increase in website traffic", icon: TrendingUp },
      { metric: "150+", label: "New customer inquiries/month", icon: Users },
      { metric: "4.8★", label: "Google rating (up from 3.2)", icon: Star },
      { metric: "2x", label: "Revenue growth in 6 months", icon: TrendingUp },
    ],
    quote: "Nexus completely changed our business. We went from struggling to find new customers to having a waitlist on weekends. Worth every penny.",
    quoteName: "Maria Rodriguez, Owner",
    services: ["Website Development", "Social Media Management", "Google Ads", "Reputation Management"],
    duration: "6 months",
  },
  {
    client: "Thompson Home Services",
    industry: "Contractor",
    location: "Newark & Essex County, NJ",
    color: "#FF8A00",
    initials: "TH",
    problem: "James Thompson had 15 years of contracting experience but was relying entirely on word-of-mouth referrals. His outdated website hadn't been updated since 2012, he had no social media presence, and he was losing bids to less experienced contractors who simply looked more professional online.",
    solution: "We rebuilt his website from scratch with a professional portfolio, customer testimonials, and a clear call-to-action for free estimates. We set up and optimized his Google Business profile, launched Facebook Ads targeting homeowners in Essex County, and implemented a review generation system to build his online reputation.",
    results: [
      { metric: "200%", label: "More project inquiries", icon: Users },
      { metric: "45+", label: "New Google reviews in 90 days", icon: Star },
      { metric: "$180k", label: "New contracts in first quarter", icon: TrendingUp },
      { metric: "3.5x", label: "Return on ad spend", icon: TrendingUp },
    ],
    quote: "I was skeptical about digital marketing, but Nexus proved me wrong. I now have more work than I can handle. My only regret is not starting sooner.",
    quoteName: "James Thompson, Owner",
    services: ["Website Redesign", "Facebook Ads", "Google Business Optimization", "Review Generation"],
    duration: "4 months",
  },
  {
    client: "Bella Cuts Salon",
    industry: "Salon & Beauty",
    location: "Newark, NJ",
    color: "#2979FF",
    initials: "BC",
    problem: "Bella Cuts had a loyal base of existing clients but struggled to attract new customers, especially younger demographics. Their Instagram was inconsistent, they had no online booking system, and they were invisible on Google for searches like 'hair salon Newark' despite being one of the best salons in the area.",
    solution: "We created a complete social media transformation — professional content calendar, weekly Reels and Stories showcasing their work, influencer collaborations with local Newark creators, and a targeted Instagram Ads campaign. We also integrated an online booking system into their website and optimized their local SEO.",
    results: [
      { metric: "1,800+", label: "New Instagram followers in 3 months", icon: Users },
      { metric: "150", label: "New clients from social media", icon: Users },
      { metric: "#1", label: "Google ranking for 'salon Newark'", icon: Star },
      { metric: "65%", label: "Increase in monthly bookings", icon: TrendingUp },
    ],
    quote: "Our Instagram went from 200 to 2,000 followers in 3 months. The ads they ran brought us 150 new clients. The ROI has been incredible.",
    quoteName: "Sofia Mendez, Owner",
    services: ["Social Media Management", "Instagram Ads", "SEO Optimization", "Website Update"],
    duration: "3 months",
  },
];

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[#2979FF]/10 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <div className="pill-tag mx-auto mb-5">Case Studies</div>
          <h1 className="font-['Space_Grotesk'] font-800 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Real Results for<br />
            <span className="text-gradient">Real Newark Businesses</span>
          </h1>
          <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
            Don't take our word for it. See exactly how we've helped local businesses grow their revenue and customer base.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      {caseStudies.map((cs, i) => (
        <section key={i} className={`py-24 relative overflow-hidden ${i % 2 === 0 ? "bg-[#050D1A]" : "bg-[#0A1628]"}`}>
          <div className="absolute inset-0 dot-grid opacity-15" />
          <div className="container relative z-10">
            {/* Header */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-['Space_Grotesk'] font-800 text-xl text-white"
                style={{ background: `linear-gradient(135deg, ${cs.color}, ${cs.color}80)` }}>
                {cs.initials}
              </div>
              <div>
                <h2 className="font-['Space_Grotesk'] font-800 text-3xl text-white">{cs.client}</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="pill-tag text-xs">{cs.industry}</span>
                  <span className="font-['Outfit'] text-white/40 text-sm">{cs.location}</span>
                  <span className="font-['Outfit'] text-white/40 text-sm">· {cs.duration} engagement</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Story */}
              <div className="lg:col-span-2 space-y-8">
                {/* Problem */}
                <div className="card-glow rounded-2xl p-7 bg-[#050D1A]">
                  <div className="section-number mb-3" style={{ color: cs.color }}>The Problem</div>
                  <p className="font-['Outfit'] text-white/70 text-base leading-relaxed">{cs.problem}</p>
                </div>

                {/* Solution */}
                <div className="card-glow rounded-2xl p-7 bg-[#050D1A]">
                  <div className="section-number mb-3" style={{ color: cs.color }}>Our Solution</div>
                  <p className="font-['Outfit'] text-white/70 text-base leading-relaxed mb-4">{cs.solution}</p>
                  <div className="flex flex-wrap gap-2">
                    {cs.services.map((s, j) => (
                      <span key={j} className="pill-tag text-xs">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div className="rounded-2xl p-7 relative overflow-hidden" style={{ background: `${cs.color}15`, border: `1px solid ${cs.color}30` }}>
                  <div className="font-['Space_Grotesk'] font-800 text-5xl leading-none mb-4" style={{ color: cs.color }}>"</div>
                  <p className="font-['Outfit'] text-white/80 text-lg leading-relaxed italic mb-4">
                    {cs.quote}
                  </p>
                  <p className="font-['Space_Grotesk'] font-600 text-sm" style={{ color: cs.color }}>
                    — {cs.quoteName}
                  </p>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-4">
                <div className="section-number mb-5" style={{ color: cs.color }}>The Results</div>
                {cs.results.map((result, j) => (
                  <div key={j} className="card-glow rounded-2xl p-6 bg-[#050D1A] group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: `${cs.color}20`, border: `1px solid ${cs.color}30` }}>
                        <result.icon className="w-4 h-4" style={{ color: cs.color }} />
                      </div>
                      <div className="font-['Space_Grotesk'] font-800 text-3xl text-white">{result.metric}</div>
                    </div>
                    <p className="font-['Outfit'] text-white/50 text-sm">{result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-[#050D1A] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2979FF]/10 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
            Your Business Could Be<br />
            <span className="text-gradient">Our Next Success Story</span>
          </h2>
          <p className="font-['Outfit'] text-white/60 text-lg mb-8 max-w-lg mx-auto">
            Book a free strategy call and let's discuss how we can create similar results for your business.
          </p>
          <Link href="/book">
            <button className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-base hover:bg-[#1a5fd4] transition-all neon-blue">
              <Phone className="w-4 h-4" />
              Get Your Free Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
