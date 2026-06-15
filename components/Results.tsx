"use client";

export default function Results() {
  return (
    <section
      id="results"
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20"
    >

      <div className="text-center">

        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">

          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>

          <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
            Proven Results
          </span>

        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-white mt-6 leading-tight">
          Real business growth.
          <br />
          Real measurable outcomes.
        </h2>

        <p className="text-slate-300 text-base md:text-lg mt-4 max-w-3xl mx-auto">
          Every campaign, automation and website we build is designed
          around revenue, lead generation and customer acquisition.
        </p>

      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 text-center hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <h3 className="text-3xl md:text-5xl font-bold text-cyan-300">
            300%
          </h3>

          <p className="text-white mt-3 text-base md:text-lg">
            Lead Growth
          </p>

          <p className="text-slate-400 text-xs md:text-sm mt-2">
            Qualified inbound enquiries
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 text-center hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <h3 className="text-3xl md:text-5xl font-bold text-cyan-300">
            150%
          </h3>

          <p className="text-white mt-3 text-base md:text-lg">
            Traffic Increase
          </p>

          <p className="text-slate-400 text-xs md:text-sm mt-2">
            Organic & paid visibility
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 text-center hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <h3 className="text-3xl md:text-5xl font-bold text-cyan-300">
            92%
          </h3>

          <p className="text-white mt-3 text-base md:text-lg">
            Revenue Lift
          </p>

          <p className="text-slate-400 text-xs md:text-sm mt-2">
            Higher conversion performance
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 text-center hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <h3 className="text-3xl md:text-5xl font-bold text-cyan-300">
            24/7
          </h3>

          <p className="text-white mt-3 text-base md:text-lg">
            AI Automation
          </p>

          <p className="text-slate-400 text-xs md:text-sm mt-2">
            Instant customer engagement
          </p>

        </div>

      </div>

    </section>
  );
}