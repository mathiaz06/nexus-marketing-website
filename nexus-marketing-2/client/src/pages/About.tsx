/**
 * Nexus Marketing & Solutions — About Page
 * Design: Neon Grid / Tech-Forward Newark
 */
import { Link } from "wouter";
import { CheckCircle2, ArrowRight, Heart, Target, Eye, DollarSign, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  {
    icon: Heart,
    title: "Community First",
    desc: "We're Newark locals. We care about this city and the entrepreneurs who make it great. Your success is our success.",
    color: "#FF8A00",
  },
  {
    icon: Target,
    title: "Results Driven",
    desc: "We don't measure success in likes or impressions — we measure it in new customers, revenue growth, and real business impact.",
    color: "#2979FF",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "No jargon, no hidden fees. You'll always know exactly what we're doing, why we're doing it, and what results it's producing.",
    color: "#FF8A00",
  },
  {
    icon: DollarSign,
    title: "Accessible Pricing",
    desc: "Premium digital marketing shouldn't only be for big corporations. We offer enterprise-level strategies at small business prices.",
    color: "#2979FF",
  },
];

const team = [
  {
    name: "Carlos Rivera",
    role: "Founder & CEO",
    bio: "Newark native with 10+ years in digital marketing. Built Nexus to give local businesses the digital edge they deserve.",
    initials: "CR",
    color: "#2979FF",
  },
  {
    name: "Jasmine Torres",
    role: "Head of Social Media",
    bio: "Content strategist specializing in local business growth. Fluent in English and Spanish.",
    initials: "JT",
    color: "#FF8A00",
  },
  {
    name: "Marcus Johnson",
    role: "Lead Web Developer",
    bio: "Full-stack developer focused on building fast, SEO-optimized websites that convert visitors into customers.",
    initials: "MJ",
    color: "#2979FF",
  },
  {
    name: "Sofia Gutierrez",
    role: "Paid Ads Specialist",
    bio: "Google & Meta certified ads expert. Manages $500k+ in annual ad spend for local businesses across NJ.",
    initials: "SG",
    color: "#FF8A00",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#FF8A00]/8 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <div className="pill-tag mx-auto mb-5">About Nexus</div>
          <h1 className="font-['Space_Grotesk'] font-800 text-5xl md:text-6xl text-white mb-5 leading-tight">
            We're Newark's<br />
            <span className="text-gradient">Digital Growth Partner</span>
          </h1>
          <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
            A team of local marketers, developers, and strategists dedicated to helping Newark businesses compete and win in the digital world.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-number mb-3">01 — Our Story</div>
              <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-6">
                Born in Newark.<br />
                <span className="text-gradient">Built for Newark.</span>
              </h2>
              <p className="font-['Outfit'] text-white/70 text-base leading-relaxed mb-5">
                Nexus Marketing & Solutions was founded with a simple observation: the best local businesses in Newark were losing customers to competitors with inferior products — simply because those competitors had a better online presence.
              </p>
              <p className="font-['Outfit'] text-white/70 text-base leading-relaxed mb-5">
                We saw restaurants with incredible food that couldn't be found on Google. Contractors with years of experience whose websites looked like they were built in 2005. Salons with loyal customers who had no way to reach new ones.
              </p>
              <p className="font-['Outfit'] text-white/70 text-base leading-relaxed mb-8">
                So we built Nexus — a full-service digital marketing agency that speaks the language of local business owners, offers transparent pricing, and delivers real, measurable results. We're not just an agency. We're your digital growth partner.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Founded in Newark, NJ",
                  "85+ local businesses served",
                  "Bilingual team (EN/ES)",
                  "100% transparent reporting",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2979FF] shrink-0" />
                    <span className="font-['Outfit'] text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663434416459/awZvq3gUtPZ9kTc24uMTVT/nexus-about-ZJm6wgh3FQowZajW36ES4j.webp"
                alt="Nexus Marketing team in Newark office"
                className="w-full rounded-2xl border border-white/10"
              />
              <div className="absolute -bottom-5 -right-5 bg-[#0A1628] border border-[#2979FF]/40 rounded-xl p-5 neon-blue">
                <div className="font-['Space_Grotesk'] font-800 text-3xl text-[#2979FF] mb-1">5★</div>
                <div className="font-['Outfit'] text-white/60 text-xs">Average Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="section-number mb-3">02 — Our Values</div>
            <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((val, i) => (
              <div key={i} className="card-glow rounded-2xl p-8 bg-[#050D1A] flex gap-5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${val.color}20`, border: `1px solid ${val.color}30` }}>
                  <val.icon className="w-6 h-6" style={{ color: val.color }} />
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] font-700 text-white text-xl mb-2">{val.title}</h3>
                  <p className="font-['Outfit'] text-white/60 text-sm leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="section-number mb-3">03 — Our Team</div>
            <h2 className="font-['Space_Grotesk'] font-800 text-4xl md:text-5xl text-white mb-4">
              Meet the People Behind<br />
              <span className="text-gradient">Your Growth</span>
            </h2>
            <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
              A passionate team of Newark-based digital marketing experts dedicated to your success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="card-glow rounded-2xl p-6 bg-[#0A1628] text-center group">
                <div className="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center font-['Space_Grotesk'] font-800 text-2xl text-white group-hover:scale-105 transition-transform"
                  style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}80)` }}>
                  {member.initials}
                </div>
                <h3 className="font-['Space_Grotesk'] font-700 text-white text-lg mb-1">{member.name}</h3>
                <p className="font-['Outfit'] text-sm mb-3" style={{ color: member.color }}>{member.role}</p>
                <p className="font-['Outfit'] text-white/50 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="container relative z-10 text-center">
          <h2 className="font-['Space_Grotesk'] font-800 text-4xl text-white mb-4">
            Ready to Work With Us?
          </h2>
          <p className="font-['Outfit'] text-white/60 text-lg mb-8 max-w-lg mx-auto">
            Let's have a conversation about your business goals and how we can help you achieve them.
          </p>
          <Link href="/book">
            <button className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-base hover:bg-[#1a5fd4] transition-all neon-blue">
              <Phone className="w-4 h-4" />
              Book a Free Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
