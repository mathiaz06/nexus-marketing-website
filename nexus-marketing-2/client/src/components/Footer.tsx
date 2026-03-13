/**
 * Nexus Marketing & Solutions — Footer
 * Design: Neon Grid / Tech-Forward Newark
 */
import { Link } from "wouter";
import { Zap, MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050D1A] border-t border-white/10 relative overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-30" />

      <div className="container relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#2979FF] flex items-center justify-center neon-blue">
                  <Zap className="w-4 h-4 text-white" fill="white" />
                </div>
                <span className="font-['Space_Grotesk'] font-700 text-white text-lg">
                  Nexus <span className="text-[#2979FF]">Marketing</span>
                </span>
              </div>
            </Link>
            <p className="text-white/50 text-sm font-['Outfit'] leading-relaxed mb-5">
              Connecting Newark Businesses to Digital Growth. Your local digital marketing partner.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#2979FF] hover:border-[#2979FF]/40 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#2979FF] hover:border-[#2979FF]/40 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#2979FF] hover:border-[#2979FF]/40 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-['Space_Grotesk'] font-700 text-white text-sm mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              {["Website Development", "Social Media Management", "Digital Advertising", "Reputation Management"].map((s) => (
                <li key={s}>
                  <Link href="/services">
                    <span className="text-white/50 text-sm font-['Outfit'] hover:text-[#2979FF] transition-colors link-underline">{s}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-['Space_Grotesk'] font-700 text-white text-sm mb-4 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Contact", href: "/contact" },
                { label: "Book a Consultation", href: "/book" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span className="text-white/50 text-sm font-['Outfit'] hover:text-[#2979FF] transition-colors link-underline">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Space_Grotesk'] font-700 text-white text-sm mb-4 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2979FF] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm font-['Outfit']">Newark, New Jersey<br />Serving the NJ Metro Area</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#2979FF] shrink-0" />
                <a href="tel:+19735550100" className="text-white/50 text-sm font-['Outfit'] hover:text-[#2979FF] transition-colors">(973) 555-0100</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#2979FF] shrink-0" />
                <a href="mailto:hello@nexusmarketingsolutions.com" className="text-white/50 text-sm font-['Outfit'] hover:text-[#2979FF] transition-colors">hello@nexusmarketing.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-['Outfit']">
            © {new Date().getFullYear()} Nexus Marketing & Solutions. All rights reserved. Newark, NJ.
          </p>
          <div className="flex gap-6">
            <span className="text-white/30 text-xs font-['Outfit'] hover:text-white/50 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-white/30 text-xs font-['Outfit'] hover:text-white/50 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
