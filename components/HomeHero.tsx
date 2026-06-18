"use client";

import { useEffect, useState } from "react";
import {
  Megaphone,
  Bot,
  CheckCircle,
  Trophy,
  Zap,
  Handshake,
  Target,
  ChevronLeft,
  ChevronRight,
  Globe,
} from "lucide-react";

interface HomeHeroProps {
  onOpenAudit: () => void;
}

export default function HomeHero({
  onOpenAudit,
}: HomeHeroProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      icon: Megaphone,
      title: "DIGITAL MARKETING",
      subtitle: "Generate More Qualified Leads",
      services: [
        "SEO",
        "Google Ads",
        "Meta Ads",
        "Website Development",
        "Lead Generation",
      ],
    },
    {
      icon: Bot,
      title: "AI AUTOMATION",
      subtitle: "Save Time & Scale Faster",
      services: [
        "AI Voice Agent",
        "AI Receptionist",
        "Appointment Booking",
        "CRM Automation",
        "WhatsApp Automation",
      ],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const CurrentIcon = slides[activeSlide].icon;

  return (
    <>
      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">

        {/* LEFT SIDE */}

        <div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-white/5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
              AI + MARKETING + AUTOMATION = MORE LEADS
            </span>
          </div>

          <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight text-white">
            We Generate
            <br />
            More <span className="text-cyan-400">Leads</span>
            <br />
            For Your Business
          </h1>

          <div className="mt-10 space-y-8">

            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-3xl">
                👥
              </div>

              <div>
                <p className="text-white text-xl">
                  We help businesses <span className="text-cyan-400">attract the audience</span>
                  {" "}and generate high-quality leads.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-3xl">
                🤖
              </div>

              <div>
                <p className="text-white text-xl">
                  We <span className="text-cyan-400">Automate</span> the businesses
                  With AI Automation
                </p>

                <p className="text-slate-400 mt-2">
                  (AI Voice Agents, Booking Appointments, AI Receptionist)
                </p>
              </div>
            </div>

          </div>

          <div className="mt-10 flex flex-wrap gap-4">

            <button
              onClick={onOpenAudit}
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold"
            >
              Get Free Audit
            </button>

            <button
              onClick={() => setShowContactModal(true)}
              className="px-8 py-4 rounded-xl border border-white/20 text-white"
            >
              Book Strategy Call
            </button>

          </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5">
              <Trophy className="w-8 h-8 text-cyan-400" />
              <h4 className="text-white font-semibold mt-4">
                Results Driven
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Focused on measurable business growth.
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5">
              <Zap className="w-8 h-8 text-cyan-400" />
              <h4 className="text-white font-semibold mt-4">
                Fast Execution
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Quick implementation & ongoing support.
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5">
              <Handshake className="w-8 h-8 text-cyan-400" />
              <h4 className="text-white font-semibold mt-4">
                Dedicated Support
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Direct communication with our team.
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5">
              <Target className="w-8 h-8 text-cyan-400" />
              <h4 className="text-white font-semibold mt-4">
                Qualified Leads
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Strategies focused on attracting the right audience.
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="space-y-6">

          <div className="rounded-[36px] border border-cyan-500/20 bg-[#081528] p-8 relative overflow-hidden">

            <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 blur-[120px]" />

            <div className="relative z-10">

              <div className="flex justify-between items-center">

                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
                  <CurrentIcon className="w-8 h-8 text-white" />
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() =>
                      setActiveSlide(
                        activeSlide === 0
                          ? slides.length - 1
                          : activeSlide - 1
                      )
                    }
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center"
                  >
                    <ChevronLeft className="text-white w-5 h-5" />
                  </button>

                  <button
                    onClick={() =>
                      setActiveSlide(
                        activeSlide === slides.length - 1
                          ? 0
                          : activeSlide + 1
                      )
                    }
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center"
                  >
                    <ChevronRight className="text-white w-5 h-5" />
                  </button>

                </div>

              </div>

              <h3 className="text-white text-4xl font-bold mt-6">
                {slides[activeSlide].title}
              </h3>

              <p className="text-slate-300 mt-3 text-lg">
                {slides[activeSlide].subtitle}
              </p>

              <div className="mt-8 space-y-4">

                {slides[activeSlide].services.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-cyan-400" />
                    <span className="text-white">
                      {service}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-8 rounded-2xl bg-white/5 p-5 border border-white/10">
                <p className="text-white text-xl font-semibold">
                  Generate More Qualified Leads
                </p>
              </div>

            </div>

          </div>
                    {/* TRUSTV AI NETWORK */}

          <div className="rounded-[36px] border border-cyan-500/20 bg-[#081528] p-8 relative overflow-hidden">

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)]" />

            <div className="relative flex flex-col items-center justify-center min-h-[300px]">

              <Globe className="w-24 h-24 text-cyan-400 animate-pulse" />

              <div className="absolute w-[220px] h-[220px] rounded-full border border-cyan-400/20 animate-pulse" />
              <div className="absolute w-[160px] h-[160px] rounded-full border border-cyan-400/20" />

              <div className="absolute top-[25%] left-[30%] w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
              <div className="absolute top-[35%] right-[28%] w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
              <div className="absolute bottom-[28%] left-[32%] w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
              <div className="absolute bottom-[25%] right-[30%] w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

              <h3 className="text-white text-2xl font-bold mt-8">
                TRUSTV AI NETWORK
              </h3>

              <p className="text-cyan-300 mt-2">
                Connected Marketing • AI • Automation
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* TRUST BANNER */}

      <div className="mt-12 rounded-[32px] border border-cyan-500/20 bg-gradient-to-r from-[#07162f] via-[#081f45] to-[#07162f] p-8 lg:p-10">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          <div>

            <p className="text-white font-bold uppercase text-xl lg:text-3xl leading-relaxed">
              TRUST ISN'T BUILT IN A DAY.
            </p>

            <p className="text-white font-bold uppercase text-xl lg:text-3xl leading-relaxed">
              ITS BUILT THROUGH EVERY PROMISE.
            </p>

            <p className="text-white font-bold uppercase text-xl lg:text-3xl leading-relaxed">
              TRUSTV KEEPS
            </p>

          </div>

          <div className="text-center lg:text-right">

            <p className="text-cyan-400 font-bold uppercase text-3xl lg:text-5xl">
              YOUR GROWTH.
            </p>

            <p className="text-white font-bold uppercase text-3xl lg:text-5xl mt-2">
              OUR VICTORY
            </p>

          </div>

        </div>

      </div>

      {showContactModal && (

        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-md rounded-3xl border border-cyan-500/20 bg-[#081528] p-8">

            <h2 className="text-3xl font-bold text-white text-center">
              Book Strategy Call
            </h2>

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

                <p className="text-white text-lg font-semibold mt-1">
                  trustvsolutions@gmail.com
                </p>
              </div>

            </div>

            <div className="mt-8 flex flex-col gap-3">

              <a
                href="tel:+919494148623"
                className="w-full rounded-xl bg-cyan-400 py-3 text-center font-semibold text-slate-950"
              >
                Call Now
              </a>

              <a
                href="mailto:trustvsolutions@gmail.com"
                className="w-full rounded-xl border border-white/10 py-3 text-center font-semibold text-white"
              >
                Send Email
              </a>

              <button
                onClick={() => setShowContactModal(false)}
                className="w-full rounded-xl border border-red-500/20 py-3 text-center font-semibold text-red-300"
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