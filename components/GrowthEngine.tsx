"use client";

import Image from "next/image";
import {
  Search,
  Globe,
  MessageCircle,
  Phone,
  Database,
  Bot,
  BarChart3,
  Zap,
} from "lucide-react";

const desktopNodes = [
  {
    title: "SEO",
    icon: Search,
    x: "15%",
    y: "22%",
  },
  {
    title: "Google Ads",
    icon: BarChart3,
    x: "85%",
    y: "22%",
  },
  {
    title: "Website",
    icon: Globe,
    x: "10%",
    y: "50%",
  },
  {
    title: "Lead Generation",
    icon: Zap,
    x: "90%",
    y: "50%",
  },
  {
    title: "WhatsApp",
    icon: MessageCircle,
    x: "18%",
    y: "78%",
  },
  {
    title: "AI Voice Agent",
    icon: Phone,
    x: "82%",
    y: "78%",
  },
  {
    title: "CRM",
    icon: Database,
    x: "50%",
    y: "90%",
  },
  {
    title: "Automation",
    icon: Bot,
    x: "50%",
    y: "10%",
  },
];

export default function GrowthEngine() {
  return (
    <section
      id="growth-engine"
      className="max-w-7xl mx-auto px-4 lg:px-8 py-24"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-white/5">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          TrustV Growth Engine
        </span>
      </div>

      <h2 className="mt-6 text-3xl md:text-5xl font-bold text-white max-w-4xl">
        The AI-Powered Growth Ecosystem
      </h2>

      <p className="mt-5 text-slate-300 max-w-3xl">
        Every channel works together inside one intelligent system
        designed to generate leads, automate engagement and
        accelerate business growth.
      </p>

      {/* DESKTOP */}

      <div className="hidden lg:block mt-16">
        <div className="relative h-[950px] rounded-[48px] overflow-hidden border border-cyan-500/10 bg-[#051427]">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15),transparent_60%)]" />

          {/* Connection Lines */}

          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1000 950"
          >
            <line x1="500" y1="475" x2="180" y2="180" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="820" y2="180" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="120" y2="470" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="880" y2="470" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="220" y2="760" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="780" y2="760" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="500" y2="850" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
            <line x1="500" y1="475" x2="500" y2="90" stroke="rgba(34,211,238,.15)" strokeWidth="2" />
          </svg>

          {/* Nodes */}

          {desktopNodes.map((node) => {
            const Icon = node.icon;

            return (
              <div
                key={node.title}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: node.x,
                  top: node.y,
                }}
              >
                <div className="w-[220px] rounded-[28px] border border-cyan-500/20 bg-[#081c37] p-6 backdrop-blur-xl hover:border-cyan-400/50 transition-all duration-500 hover:scale-105">

                  <Icon className="w-7 h-7 text-cyan-300" />

                  <p className="text-cyan-300 text-xs uppercase tracking-[2px] mt-4">
                    Growth Layer
                  </p>

                  <h3 className="text-white text-2xl font-bold mt-2">
                    {node.title}
                  </h3>

                </div>
              </div>
            );
          })}

          {/* CENTER CORE */}

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

            <div className="relative w-[500px] h-[500px]">

              <div className="absolute inset-0 rounded-full border border-cyan-400/20" />
              <div className="absolute inset-[20px] rounded-full border border-cyan-400/15" />
              <div className="absolute inset-[40px] rounded-full border border-cyan-400/10" />
              <div className="absolute inset-[60px] rounded-full border border-cyan-400/10" />
              <div className="absolute inset-[80px] rounded-full border border-cyan-400/10" />

              <div className="absolute inset-[95px] rounded-full bg-[#081c37]/90 backdrop-blur-3xl border border-cyan-400/20 shadow-[0_0_120px_rgba(34,211,238,0.25)]" />

              <div className="absolute inset-0 flex items-center justify-center">

                <div className="relative w-72 h-72">

                  <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-[80px]" />

                  <Image
                    src="/images/logo_1.0.jpeg"
                    alt="TrustV"
                    fill
                    priority
                    sizes="300px"
                    className="object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.7)]"
                  />

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* MOBILE */}

      <div className="lg:hidden mt-12">

        <div className="rounded-[32px] border border-cyan-500/10 bg-[#081c37] p-6">

          <div className="relative flex justify-center">

            <div className="relative w-48 h-48">

              <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-[70px]" />

              <Image
                src="/images/logo_1.0.jpeg"
                alt="TrustV"
                fill
                priority
                sizes="200px"
                className="object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.7)]"
              />

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-10">

            {desktopNodes.map((node) => {
              const Icon = node.icon;

              return (
                <div
                  key={node.title}
                  className="rounded-2xl border border-cyan-500/10 bg-white/5 p-4 text-center"
                >
                  <Icon className="w-6 h-6 text-cyan-300 mx-auto" />

                  <h3 className="text-white font-semibold mt-3 text-sm">
                    {node.title}
                  </h3>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}