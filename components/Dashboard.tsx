export default function Dashboard() {
  return (
    <div className="rounded-[32px] bg-[#102b6d] border border-white/10 p-4 md:p-6 shadow-[0_0_80px_rgba(34,211,238,0.08)]">

      <div className="bg-[#051847] rounded-[28px] p-4 md:p-6">

        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">

          <div>
            <h3 className="text-white text-2xl md:text-3xl font-bold">
              Premium Growth Dashboard
            </h3>

            <p className="text-slate-400 mt-2 text-sm md:text-base">
              Leads. Revenue. Traffic. Conversions.
            </p>
          </div>

          <div className="px-4 py-2 rounded-full bg-white/5 text-cyan-300 w-fit">
            Live
          </div>

        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4 mt-6">

          <div className="bg-white/5 rounded-3xl p-4 md:p-6 hover:border-cyan-400/30 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-xs md:text-sm">LEADS</p>

            <h4 className="text-white text-3xl md:text-5xl font-bold mt-3">
              1,248
            </h4>

            <p className="text-cyan-300 mt-2 text-sm">
              +38% this month
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-4 md:p-6 hover:border-cyan-400/30 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-xs md:text-sm">REVENUE</p>

            <h4 className="text-white text-3xl md:text-5xl font-bold mt-3">
              ₹18.6L
            </h4>

            <p className="text-cyan-300 mt-2 text-sm">
              Pipeline accelerating
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-4 md:p-6 hover:border-cyan-400/30 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-xs md:text-sm">TRAFFIC</p>

            <h4 className="text-white text-3xl md:text-5xl font-bold mt-3">
              92.4K
            </h4>

            <p className="text-cyan-300 mt-2 text-sm">
              Organic + paid momentum
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-4 md:p-6 hover:border-cyan-400/30 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-xs md:text-sm">
              CONVERSIONS
            </p>

            <h4 className="text-white text-3xl md:text-5xl font-bold mt-3">
              14.8%
            </h4>

            <p className="text-cyan-300 mt-2 text-sm">
              Higher intent traffic
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 mt-6">

          <div className="bg-white/5 rounded-3xl p-4">

            <svg
              viewBox="0 0 400 200"
              className="w-full h-40 md:h-52"
            >
              <polyline
                fill="none"
                stroke="#22d3ee"
                strokeWidth="8"
                points="20,160 80,120 130,115 180,60 230,70 300,20 360,10"
              />
            </svg>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">

            {[
              "TRAFFIC",
              "LEADS",
              "MEETINGS",
              "SALES",
            ].map((item) => (
              <div
                key={item}
                className="bg-[#11335f] rounded-2xl p-4 text-white text-center hover:bg-cyan-500/10 transition-all duration-300"
              >
                {item}
              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}