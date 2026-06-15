"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import Services from "@/components/Services";
import GrowthEngine from "@/components/GrowthEngine";
import Results from "@/components/Results";
import Industries from "@/components/Industries";
import Projects from "@/components/Projects";
import AISolutions from "@/components/AISolutions";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import LeadFormModal from "@/components/LeadFormModal";

export default function Home() {
  const [openAudit, setOpenAudit] = useState(false);

  return (
    <>
      <LeadFormModal
        isOpen={openAudit}
        onClose={() => setOpenAudit(false)}
      />

      <main className="min-h-screen bg-[#021235]">
        <Navbar onOpenAudit={() => setOpenAudit(true)} />

        <section className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Hero onOpenAudit={() => setOpenAudit(true)} />
            <Dashboard />
          </div>
        </section>

        <Services />
        <GrowthEngine />
        <Results />
        <Industries />
        <Projects />
        <AISolutions />
        <Process />
        <CTA />
        <Footer />
      </main>
    </>
  );
}