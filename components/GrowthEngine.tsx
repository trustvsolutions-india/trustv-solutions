export default function GrowthEngine() {
  return (
    <section
      id="growth-engine"
      className="max-w-7xl mx-auto px-8 py-28"
    >
      {/* Badge */}

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5">
        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>

        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          TrustV Growth Engine
        </span>
      </div>

      {/* Heading */}

      <h2 className="mt-8 text-4xl lg:text-5xl font-bold text-white max-w-4xl leading-tight">
        One visual ecosystem connecting
        traffic, conversion and revenue.
      </h2>

      <p className="mt-5 text-slate-300 text-base">
        Minimal words. Full-funnel clarity.
      </p>

      {/* Engine */}

      <div className="mt-14 rounded-[40px] border border-white/10 bg-white/5 p-12 min-h-[700px] relative overflow-hidden">

        {/* Glow */}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"></div>

        {/* Center */}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-cyan-400/20 flex items-center justify-center bg-[#021235]/40 backdrop-blur-md">

          <div className="text-center">

            <h3 className="text-3xl font-bold text-white leading-tight">
              TRUSTV
              <br />
              GROWTH
              <br />
              ENGINE
            </h3>

            <p className="mt-3 text-cyan-300 text-xs tracking-[3px]">
              TRAFFIC TO REVENUE
            </p>

          </div>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-3 gap-10">

          <Card title="SEO" label="ACQUISITION" />
          <Card title="Appointments" label="BOOKING" />
          <Card title="Google Ads" label="PERFORMANCE" />

          <Card title="Meta Ads" label="DEMAND GEN" />
          <div></div>
          <Card title="Website" label="CONVERSION" />

          <Card title="CRM" label="PIPELINE" />
          <Card title="WhatsApp Automation" label="AUTOMATION" />
          <Card title="AI Voice Agent" label="CALLS" />

        </div>

      </div>

    </section>
  );
}

function Card({
  title,
  label,
}: {
  title: string;
  label: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 h-40">

      <p className="text-[11px] tracking-[2px] text-slate-400 uppercase">
        {label}
      </p>

      <h3 className="mt-6 text-lg font-semibold text-white">
        {title}
      </h3>

    </div>
  );
}