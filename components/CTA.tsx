"use client";

import { useState } from "react";
import LeadFormModal from "./LeadFormModal";

export default function CTA() {
  const [open, setOpen] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <>
      <LeadFormModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />

      <section className="max-w-7xl mx-auto px-8 py-20">

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-12">

          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Ready To Grow Your Business?
          </h2>

          <p className="mt-6 text-slate-300 max-w-3xl">
            Whether you need more leads, more sales,
            stronger visibility or AI automation,
            we'll build a strategy designed around
            measurable business growth.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <button
              onClick={() => setOpen(true)}
              className="px-8 py-4 rounded-full bg-cyan-400 text-black font-semibold"
            >
              Get Free Growth Audit
            </button>

            <a
              href="https://wa.me/919494148623?text=Hi%20TrustV%20Solutions,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/10 text-white"
            >
              WhatsApp Us
            </a>

            <button
              onClick={() => setShowContactModal(true)}
              className="px-8 py-4 rounded-full border border-white/10 text-white"
            >
              Book Strategy Call
            </button>

          </div>

        </div>

      </section>

      {showContactModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-md rounded-3xl border border-cyan-500/20 bg-[#081528] p-8 shadow-[0_0_60px_rgba(34,211,238,0.2)]">

            <h2 className="text-3xl font-bold text-white text-center">
              Book Strategy Call
            </h2>

            <p className="text-slate-300 text-center mt-3">
              Contact TrustV Solutions Directly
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
                href="https://wa.me/919494148623?text=Hi%20TrustV%20Solutions,%20I%20would%20like%20to%20book%20a%20strategy%20call."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-cyan-400 py-3 text-center font-semibold text-slate-950"
              >
                WhatsApp Now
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