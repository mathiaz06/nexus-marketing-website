/**
 * Nexus Marketing & Solutions — Book a Consultation Page
 * Design: Neon Grid / Tech-Forward Newark
 * Features: Calendly embed, FAQ accordion, benefits list
 */
import { useState, useEffect } from "react";
import { CheckCircle2, Phone, Clock, Star, TrendingUp, Users, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const benefits = [
  { icon: TrendingUp, text: "Free analysis of your current online presence", color: "#2979FF" },
  { icon: Star, text: "Custom growth strategy for your specific business", color: "#FF8A00" },
  { icon: Users, text: "Competitor analysis — see how you stack up locally", color: "#2979FF" },
  { icon: Zap, text: "Clear roadmap with actionable next steps", color: "#FF8A00" },
  { icon: Phone, text: "No pressure, no commitment required", color: "#2979FF" },
  { icon: Clock, text: "30 minutes that could change your business", color: "#FF8A00" },
];

const faqs = [
  {
    q: "Is the consultation really free?",
    a: "Yes, 100% free. No credit card required, no hidden fees. We believe in earning your business by demonstrating value first.",
  },
  {
    q: "What happens during the call?",
    a: "We'll spend 30 minutes reviewing your current online presence, discussing your business goals, and showing you exactly where the biggest growth opportunities are.",
  },
  {
    q: "Do I need to prepare anything?",
    a: "Just come with an open mind! It helps to know your business goals and have a rough idea of your monthly marketing budget, but it's not required.",
  },
  {
    q: "What if I'm not ready to start yet?",
    a: "No problem at all. The strategy call is valuable regardless of when you're ready to start. You'll leave with actionable insights you can use immediately.",
  },
];

export default function BookConsultation() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Load Calendly widget script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-[#2979FF]/10 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <div className="pill-tag mx-auto mb-5">
            <Zap className="w-3 h-3 mr-1.5" />
            Free — No Obligation
          </div>
          <h1 className="font-['Space_Grotesk'] font-800 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Book Your Free<br />
            <span className="text-gradient">Strategy Call</span>
          </h1>
          <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
            30 minutes. Zero pressure. Walk away with a clear digital marketing roadmap for your Newark business — whether you work with us or not.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left: Benefits + FAQ */}
            <div className="lg:col-span-2 space-y-8">
              {/* What you'll get */}
              <div className="card-glow rounded-2xl p-7 bg-[#0A1628]">
                <h3 className="font-['Space_Grotesk'] font-700 text-white text-xl mb-5">What You'll Get</h3>
                <ul className="space-y-4">
                  {benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: `${b.color}20`, border: `1px solid ${b.color}30` }}
                      >
                        <b.icon className="w-4 h-4" style={{ color: b.color }} />
                      </div>
                      <span className="font-['Outfit'] text-white/80 text-sm leading-relaxed">{b.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social proof */}
              <div className="card-glow rounded-2xl p-7 bg-[#0A1628]">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#FF8A00] fill-[#FF8A00]" />
                  ))}
                </div>
                <p className="font-['Outfit'] text-white/80 text-sm leading-relaxed italic mb-4">
                  "The free strategy call alone was worth it. They showed me exactly why my Google ranking was so low and what to do about it. Signed up the same day."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#2979FF] flex items-center justify-center font-['Space_Grotesk'] font-700 text-sm text-white">
                    AL
                  </div>
                  <div>
                    <div className="font-['Space_Grotesk'] font-600 text-white text-sm">Alex Lopez</div>
                    <div className="font-['Outfit'] text-white/40 text-xs">Lopez Auto Repair — Newark, NJ</div>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h3 className="font-['Space_Grotesk'] font-700 text-white text-xl mb-4">Common Questions</h3>
                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <div key={i} className="card-glow rounded-xl bg-[#0A1628] overflow-hidden">
                      <button
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-3"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      >
                        <span className="font-['Space_Grotesk'] font-600 text-white text-sm">{faq.q}</span>
                        <span className="text-[#2979FF] text-lg shrink-0">{openFaq === i ? "−" : "+"}</span>
                      </button>
                      {openFaq === i && (
                        <div className="px-5 pb-4">
                          <p className="font-['Outfit'] text-white/60 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Calendly embed */}
            <div className="lg:col-span-3">
              <div className="card-glow rounded-2xl bg-[#0A1628] overflow-hidden">
                {/* Header */}
                <div className="px-8 pt-8 pb-4 border-b border-white/10">
                  <h2 className="font-['Space_Grotesk'] font-700 text-white text-2xl mb-1">Schedule Your Call</h2>
                  <p className="font-['Outfit'] text-white/50 text-sm">Pick a time that works for you. We'll send a confirmation email.</p>
                </div>

                {/* Calendly inline embed */}
                <div
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/nexusmarketingsolutions/strategy-call?hide_gdpr_banner=1&background_color=0A1628&text_color=ffffff&primary_color=2979FF"
                  style={{ minWidth: "320px", height: "700px" }}
                />

                {/* Alternative booking */}
                <div className="px-8 pb-8 pt-4 border-t border-white/10">
                  <p className="font-['Outfit'] text-white/40 text-xs text-center mb-3">
                    Prefer to call directly?
                  </p>
                  <a
                    href="tel:+19735550100"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-white/10 text-white/60 font-['Space_Grotesk'] font-600 text-sm hover:bg-white/5 hover:text-white transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#2979FF]" />
                    Call (973) 555-0100
                  </a>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { value: "85+", label: "Businesses Served" },
                  { value: "5★", label: "Average Rating" },
                  { value: "Free", label: "No Commitment" },
                ].map((badge, i) => (
                  <div key={i} className="card-glow rounded-xl p-4 bg-[#0A1628] text-center">
                    <div className="font-['Space_Grotesk'] font-800 text-xl text-[#2979FF] mb-1">{badge.value}</div>
                    <div className="font-['Outfit'] text-white/50 text-xs">{badge.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
