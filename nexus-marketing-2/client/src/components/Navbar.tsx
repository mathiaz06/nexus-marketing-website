/**
 * Nexus Marketing & Solutions — Navbar
 * Design: Neon Grid / Tech-Forward Newark
 * Sticky, glassmorphism on scroll, mobile hamburger menu
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050D1A]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-[#2979FF] flex items-center justify-center neon-blue group-hover:scale-105 transition-transform">
                  <Zap className="w-4 h-4 text-white" fill="white" />
                </div>
                <div>
                  <span className="font-['Space_Grotesk'] font-800 text-white text-lg leading-none tracking-tight">
                    Nexus
                  </span>
                  <span className="font-['Space_Grotesk'] font-400 text-[#2979FF] text-lg leading-none tracking-tight">
                    {" "}Marketing
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`font-['Outfit'] text-sm font-500 transition-colors link-underline ${
                      location === link.href
                        ? "text-[#2979FF]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/book">
                <button className="px-5 py-2.5 rounded-lg bg-[#2979FF] text-white text-sm font-['Space_Grotesk'] font-600 hover:bg-[#1a5fd4] transition-all duration-200 neon-blue hover:scale-105">
                  Book Free Call
                </button>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-white/80 hover:text-white p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-[#0A1628] border-l border-white/10 transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col pt-20 px-6 gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div
                  className={`py-3 px-4 rounded-lg font-['Outfit'] font-500 text-base transition-colors ${
                    location === link.href
                      ? "bg-[#2979FF]/20 text-[#2979FF]"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </div>
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-white/10">
              <Link href="/book">
                <button className="w-full py-3 rounded-lg bg-[#2979FF] text-white font-['Space_Grotesk'] font-600 text-sm hover:bg-[#1a5fd4] transition-colors">
                  Book Free Strategy Call
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
