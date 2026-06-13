"use client";

import { useState } from "react";
import LeadFormModal from "./LeadFormModal";

export default function CTA() {

  const [open, setOpen] = useState(false);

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

            {/* Audit */}

            <button
              onClick={() => setOpen(true)}
              className="px-8 py-4 rounded-full bg-cyan-400 text-black font-semibold"
            >
              Get Free Growth Audit
            </button>

            {/* WhatsApp */}

            <a
              href="https://wa.me/919494148623?text=Hi%20TrustV%20Solutions,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              className="px-8 py-4 rounded-full border border-white/10 text-white"
            >
              WhatsApp Us
            </a>

            {/* Call */}

            <a
              href="tel:+919494148623"
              className="px-8 py-4 rounded-full border border-white/10 text-white"
            >
              Book Strategy Call
            </a>

          </div>

        </div>

      </section>
    </>
  );
}