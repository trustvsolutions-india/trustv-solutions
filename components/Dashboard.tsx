export default function Dashboard() {
  return (
    <div className="rounded-[40px] bg-[#102b6d] border border-white/10 p-6 shadow-[0_0_80px_rgba(34,211,238,0.08)]">

      <div className="bg-[#051847] rounded-[32px] p-6">

        <div className="flex justify-between items-start">

          <div>
            <h3 className="text-white text-3xl font-bold">
              Premium Growth Dashboard
            </h3>

            <p className="text-slate-400 mt-2">
              Leads. Revenue. Traffic. Conversions.
            </p>
          </div>

          <div className="px-4 py-2 rounded-full bg-white/5 text-cyan-300">
            Live
          </div>

        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="bg-white/5 rounded-3xl p-6">
            <p className="text-slate-400">LEADS</p>
            <h4 className="text-white text-5xl font-bold mt-4">
              1,248
            </h4>
            <p className="text-cyan-300 mt-3">
              +38% this month
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-6">
            <p className="text-slate-400">REVENUE</p>
            <h4 className="text-white text-5xl font-bold mt-4">
              ₹18.6L
            </h4>
            <p className="text-cyan-300 mt-3">
              Pipeline accelerating
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-6">
            <p className="text-slate-400">TRAFFIC</p>
            <h4 className="text-white text-5xl font-bold mt-4">
              92.4K
            </h4>
            <p className="text-cyan-300 mt-3">
              Organic + paid momentum
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-6">
            <p className="text-slate-400">CONVERSIONS</p>
            <h4 className="text-white text-5xl font-bold mt-4">
              14.8%
            </h4>
            <p className="text-cyan-300 mt-3">
              Higher intent traffic
            </p>
          </div>

        </div>

        <div className="grid grid-cols-[2fr_1fr] gap-4 mt-6">

          <div className="bg-white/5 rounded-3xl p-4">

            <svg
              viewBox="0 0 400 200"
              className="w-full h-52"
            >
              <polyline
                fill="none"
                stroke="#22d3ee"
                strokeWidth="8"
                points="20,160 80,120 130,115 180,60 230,70 300,20 360,10"
              />
            </svg>

          </div>

          <div className="space-y-4">

            {[
              "TRAFFIC",
              "LEADS",
              "MEETINGS",
              "SALES",
            ].map((item) => (
              <div
                key={item}
                className="bg-[#11335f] rounded-2xl p-4 text-white"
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