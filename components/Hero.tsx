"use client";

import { useState } from "react";

interface HeroProps {
  onOpenAudit: () => void;
}

export default function Hero({
  onOpenAudit,
}: HeroProps) {
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <>
      <div className="w-full max-w-[620px] animate-fadeIn">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-white/5 backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>

          <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
            AI-Powered Digital Marketing
          </span>
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight text-white">
          Scale Faster With
          <br />
          AI-Powered Marketing
          <br />
          & Automation
        </h1>

        <p className="mt-6 text-slate-300 text-base sm:text-lg leading-8 max-w-[550px]">
          We help businesses generate more leads,
          increase sales and automate operations
          using SEO, Google Ads, Websites,
          WhatsApp Automation and AI Solutions.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <button
            onClick={onOpenAudit}
            className="
              px-8
              py-4
              rounded-full
              bg-cyan-400
              text-slate-950
              font-semibold
              hover:scale-105
              hover:shadow-[0_0_40px_rgba(34,211,238,0.45)]
              transition-all
              duration-300
            "
          >
            Get Free Growth Audit
          </button>

          <button
            onClick={() => setShowContactModal(true)}
            className="
              px-8
              py-4
              rounded-full
              border
              border-white/10
              text-white
              font-semibold
              hover:bg-white/10
              hover:scale-105
              transition-all
              duration-300
            "
          >
            Book Strategy Call
          </button>

        </div>

        <div className="flex flex-wrap gap-3 mt-8">

          {[
            "SEO",
            "Google Ads",
            "Meta Ads",
            "Websites",
            "WhatsApp Automation",
            "AI Solutions",
          ].map((item) => (
            <div
              key={item}
              className="
                px-4
                py-2
                rounded-full
                bg-white/5
                border
                border-white/10
                text-slate-300
                text-sm
                hover:border-cyan-400/40
                hover:text-cyan-300
                transition-all
              "
            >
              {item}
            </div>
          ))}

        </div>

      </div>

      {showContactModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-md rounded-3xl border border-cyan-500/20 bg-[#081528] p-8 shadow-[0_0_60px_rgba(34,211,238,0.2)]">

            <h2 className="text-3xl font-bold text-white text-center">
              Book Strategy Call
            </h2>

            <p className="text-slate-300 text-center mt-3">
              Contact TrustV Solutions directly
            </p>

            <div className="mt-8 space-y-5">

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <p className="text-cyan-300 text-sm">
                  Phone Number
                </p>

                <p className="text-white text-lg font-semibold mt-1">
                  +91 9494148623
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <p className="text-cyan-300 text-sm">
                  Email Address
                </p>

                <p className="text-white text-lg font-semibold mt-1 break-all">
                  trustvsolutions@gmail.com
                </p>
              </div>

            </div>

            <div className="mt-8 flex flex-col gap-3">

              <a
                href="tel:+919494148623"
                className="w-full rounded-xl bg-cyan-400 py-3 text-center font-semibold text-slate-950 hover:opacity-90"
              >
                Call Now
              </a>

              <a
                href="mailto:trustvsolutions@gmail.com"
                className="w-full rounded-xl border border-white/10 py-3 text-center font-semibold text-white hover:bg-white/10"
              >
                Send Email
              </a>

              <button
                onClick={() => setShowContactModal(false)}
                className="w-full rounded-xl border border-red-500/20 py-3 text-center font-semibold text-red-300 hover:bg-red-500/10"
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}