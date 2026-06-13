export default function Results() {
  return (
    <section
      id="results"
      className="max-w-7xl mx-auto px-8 py-28"
    >

      {/* Heading */}

      <div className="text-center">

        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">

          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>

          <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
            Proven Results
          </span>

        </div>

        <h2 className="text-4xl lg:text-5xl font-bold text-white mt-8 leading-tight">
          Real business growth.
          <br />
          Real measurable outcomes.
        </h2>

        <p className="text-slate-300 text-base mt-6 max-w-3xl mx-auto">
          Every campaign, automation and website we build is designed
          around revenue, lead generation and customer acquisition.
        </p>

      </div>

      {/* Stats */}

      <div className="grid lg:grid-cols-4 gap-8 mt-20">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

          <h3 className="text-5xl font-bold text-cyan-300">
            300%
          </h3>

          <p className="text-white mt-3 text-lg">
            Lead Growth
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Qualified inbound enquiries
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

          <h3 className="text-5xl font-bold text-cyan-300">
            150%
          </h3>

          <p className="text-white mt-3 text-lg">
            Traffic Increase
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Organic & paid visibility
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

          <h3 className="text-5xl font-bold text-cyan-300">
            92%
          </h3>

          <p className="text-white mt-3 text-lg">
            Revenue Lift
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Higher conversion performance
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

          <h3 className="text-5xl font-bold text-cyan-300">
            24/7
          </h3>

          <p className="text-white mt-3 text-lg">
            AI Automation
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Instant customer engagement
          </p>

        </div>

      </div>

    </section>
  );
}