import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050D1A] text-white overflow-x-hidden">
      <Navbar />
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2979FF]/8 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <div className="font-['Space_Grotesk'] font-800 text-[10rem] leading-none text-[#2979FF]/10 mb-4 select-none">
            404
          </div>
          <h1 className="font-['Space_Grotesk'] font-800 text-4xl text-white mb-4 -mt-8">
            Page Not Found
          </h1>
          <p className="font-['Outfit'] text-white/60 text-lg mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist. Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2979FF] text-white font-['Space_Grotesk'] font-600 text-sm hover:bg-[#1a5fd4] transition-all neon-blue">
                <Home className="w-4 h-4" />
                Go Home
              </button>
            </Link>
            <button onClick={() => window.history.back()} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-['Space_Grotesk'] font-600 text-sm hover:bg-white/5 transition-all">
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
