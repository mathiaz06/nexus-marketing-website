/**
 * Nexus Marketing & Solutions — Contact Page
 * Design: Neon Grid / Tech-Forward Newark
 */
import { useState } from "react";
import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const serviceOptions = [
  "Website Development",
  "Social Media Management",
  "Digital Advertising (Google/Facebook Ads)",
  "Reputation Management",
  "Full-Service Package",
  "Other / Not Sure Yet",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540] to-[#050D1A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="container relative z-10 text-center">
          <div className="pill-tag mx-auto mb-5">Get in Touch</div>
          <h1 className="font-['Space_Grotesk'] font-800 text-5xl md:text-6xl text-white mb-5 leading-tight">
            Let's Start a<br />
            <span className="text-gradient">Conversation</span>
          </h1>
          <p className="font-['Outfit'] text-white/60 text-lg max-w-xl mx-auto">
            Ready to grow your Newark business? Reach out and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="font-['Space_Grotesk'] font-700 text-white text-2xl mb-2">Contact Information</h2>
                <p className="font-['Outfit'] text-white/50 text-sm">Reach us directly or fill out the form and we'll get back to you.</p>
              </div>

              {[
                { icon: MapPin, label: "Location", value: "Newark, New Jersey\nServing the NJ Metro Area", color: "#2979FF" },
                { icon: Phone, label: "Phone", value: "(973) 555-0100", color: "#FF8A00", href: "tel:+19735550100" },
                { icon: Mail, label: "Email", value: "hello@nexusmarketing.com", color: "#2979FF", href: "mailto:hello@nexusmarketing.com" },
                { icon: Clock, label: "Hours", value: "Mon–Fri: 9am–6pm EST\nSat: 10am–3pm EST", color: "#FF8A00" },
              ].map((item, i) => (
                <div key={i} className="card-glow rounded-xl p-5 bg-[#0A1628] flex gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}>
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="font-['Space_Grotesk'] font-600 text-white/50 text-xs uppercase tracking-widest mb-1">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-['Outfit'] text-white text-sm hover:text-[#2979FF] transition-colors whitespace-pre-line">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-['Outfit'] text-white text-sm whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="card-glow rounded-xl overflow-hidden bg-[#0A1628]">
                <div className="relative h-48">
                  <iframe
                    title="Newark NJ Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48374.98!2d-74.1724!3d40.7357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2536e33b2a5f1%3A0x7d6d2a4c3e6f1234!2sNewark%2C%20NJ!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-4">
                  <p className="font-['Outfit'] text-white/50 text-xs flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#2979FF]" />
                    Serving Newark, NJ and surrounding areas
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card-glow rounded-2xl p-8 bg-[#0A1628]">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#2979FF]/20 border border-[#2979FF]/40 flex items-center justify-center mb-6 neon-blue">
                      <CheckCircle2 className="w-8 h-8 text-[#2979FF]" />
                    </div>
                    <h3 className="font-['Space_Grotesk'] font-700 text-white text-2xl mb-3">Message Sent!</h3>
                    <p className="font-['Outfit'] text-white/60 text-base mb-6 max-w-sm">
                      Thank you for reaching out. We'll review your message and get back to you within 24 hours.
                    </p>
                    <Link href="/book">
                      <button className="px-6 py-3 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-600 text-sm hover:bg-[#1a5fd4] transition-all neon-blue">
                        Book a Free Strategy Call →
                      </button>
                    </Link>
                  </div>
                ) : (
                  <>
                    <h2 className="font-['Space_Grotesk'] font-700 text-white text-2xl mb-2">Send Us a Message</h2>
                    <p className="font-['Outfit'] text-white/50 text-sm mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-['Space_Grotesk'] font-600 text-white/70 text-xs uppercase tracking-widest mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Smith"
                            className="w-full px-4 py-3 rounded-xl bg-[#050D1A] border border-white/10 text-white font-['Outfit'] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#2979FF]/60 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block font-['Space_Grotesk'] font-600 text-white/70 text-xs uppercase tracking-widest mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@yourbusiness.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#050D1A] border border-white/10 text-white font-['Outfit'] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#2979FF]/60 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-['Space_Grotesk'] font-600 text-white/70 text-xs uppercase tracking-widest mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(973) 555-0000"
                            className="w-full px-4 py-3 rounded-xl bg-[#050D1A] border border-white/10 text-white font-['Outfit'] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#2979FF]/60 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block font-['Space_Grotesk'] font-600 text-white/70 text-xs uppercase tracking-widest mb-2">
                            Business Name
                          </label>
                          <input
                            type="text"
                            name="business"
                            value={formData.business}
                            onChange={handleChange}
                            placeholder="Your Business Name"
                            className="w-full px-4 py-3 rounded-xl bg-[#050D1A] border border-white/10 text-white font-['Outfit'] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#2979FF]/60 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-['Space_Grotesk'] font-600 text-white/70 text-xs uppercase tracking-widest mb-2">
                          Service Inquiry *
                        </label>
                        <select
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#050D1A] border border-white/10 text-white font-['Outfit'] text-sm focus:outline-none focus:border-[#2979FF]/60 transition-colors appearance-none"
                        >
                          <option value="" disabled>Select a service...</option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-['Space_Grotesk'] font-600 text-white/70 text-xs uppercase tracking-widest mb-2">
                          Tell Us About Your Business
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Tell us about your business, your goals, and any challenges you're facing online..."
                          className="w-full px-4 py-3 rounded-xl bg-[#050D1A] border border-white/10 text-white font-['Outfit'] text-sm placeholder:text-white/30 focus:outline-none focus:border-[#2979FF]/60 transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-700 text-base hover:bg-[#1a5fd4] transition-all neon-blue hover:scale-[1.01]"
                      >
                        <Send className="w-4 h-4" />
                        Send Message
                      </button>

                      <p className="font-['Outfit'] text-white/30 text-xs text-center">
                        We respond to all inquiries within 24 hours. Your information is never shared.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
