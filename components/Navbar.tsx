"use client";

import { useState } from "react";
import Image from "next/image";

interface NavbarProps {
  onOpenAudit: () => void;
}

export default function Navbar({
  onOpenAudit,
}: NavbarProps) {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#021235]/90 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-4 lg:px-8">

          <div className="h-20 flex items-center justify-between">

            {/* Logo */}

            <div className="flex items-center gap-3">

              <div className="relative w-10 h-10 lg:w-12 lg:h-12">

                <Image
                  src="/images/logo_2.0.png"
                  alt="TrustV"
                  fill
                  sizes="48px"
                  priority
                  className="object-contain rounded-full"
                />

              </div>

              <div>

                <h3 className="text-white font-bold text-sm lg:text-base">
                  TrustV Solutions
                </h3>

                <p className="text-slate-400 text-[10px] lg:text-xs">
                  AI-Powered Growth
                </p>

              </div>

            </div>

            {/* Desktop Menu */}

            <nav className="hidden lg:flex items-center gap-8 text-slate-300 text-sm">

              <a href="#services" className="hover:text-cyan-400 transition">
                Services
              </a>

              <a href="#growth-engine" className="hover:text-cyan-400 transition">
                Growth Engine
              </a>

              <a href="#results" className="hover:text-cyan-400 transition">
                Results
              </a>

              <a href="#industries" className="hover:text-cyan-400 transition">
                Industries
              </a>

              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#ai-solutions" className="hover:text-cyan-400 transition">
                AI Solutions
              </a>

              <a href="#process" className="hover:text-cyan-400 transition">
                Process
              </a>

              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </nav>

            {/* Desktop Button */}

            <div className="hidden lg:block">

              <button
                onClick={onOpenAudit}
                className="px-7 py-3 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition-all duration-300"
              >
                Get Audit
              </button>

            </div>

            {/* Mobile Menu Button */}

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden text-white text-3xl"
            >
              ☰
            </button>

          </div>

        </div>

      </header>

      {/* Mobile Menu */}

      {mobileMenu && (

        <div className="fixed inset-0 z-[100] bg-[#021235] p-8 lg:hidden">

          <div className="flex justify-end">

            <button
              onClick={() => setMobileMenu(false)}
              className="text-white text-4xl"
            >
              ×
            </button>

          </div>

          <div className="flex flex-col gap-6 mt-12 text-white text-xl">

            <a href="#services" onClick={() => setMobileMenu(false)}>
              Services
            </a>

            <a href="#growth-engine" onClick={() => setMobileMenu(false)}>
              Growth Engine
            </a>

            <a href="#results" onClick={() => setMobileMenu(false)}>
              Results
            </a>

            <a href="#industries" onClick={() => setMobileMenu(false)}>
              Industries
            </a>

            <a href="#projects" onClick={() => setMobileMenu(false)}>
              Projects
            </a>

            <a href="#ai-solutions" onClick={() => setMobileMenu(false)}>
              AI Solutions
            </a>

            <a href="#process" onClick={() => setMobileMenu(false)}>
              Process
            </a>

            <a href="#contact" onClick={() => setMobileMenu(false)}>
              Contact
            </a>

            <button
              onClick={() => {
                onOpenAudit();
                setMobileMenu(false);
              }}
              className="mt-6 bg-cyan-400 text-black py-4 rounded-full font-bold"
            >
              Get Free Audit
            </button>

          </div>

        </div>

      )}
    </>
  );
}