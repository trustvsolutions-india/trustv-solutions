"use client";

import Image from "next/image";

interface NavbarProps {
  onOpenAudit: () => void;
}

export default function Navbar({
  onOpenAudit,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#021235]/90 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-8">

        <div className="h-20 flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="relative w-10 h-10">

              <Image
                src="/images/logo_1.0.jpeg"
                alt="TrustV"
                fill
                sizes="40px"
                priority
                className="object-contain"
              />

            </div>

            <div>
              <h3 className="text-white font-bold text-sm">
                TrustV Solutions
              </h3>

              <p className="text-slate-400 text-xs">
                AI-Powered Digital Marketing & Business Growth
              </p>
            </div>

          </div>

          <nav className="hidden lg:flex items-center gap-8 text-slate-300 text-sm">

            <a href="#services">Services</a>
            <a href="#growth-engine">Growth Engine</a>
            <a href="#results">Results</a>
            <a href="#industries">Industries</a>
            <a href="#projects">Projects</a>
            <a href="#ai-solutions">AI Solutions</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>

          </nav>

          <button
            onClick={onOpenAudit}
            className="px-7 py-3 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition"
          >
            Get Audit
          </button>

        </div>

      </div>

    </header>
  );
}