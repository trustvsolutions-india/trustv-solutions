"use client";

export default function Industries() {
  const industries = [
    {
      title: "Healthcare",
      description:
        "Increase appointment bookings, improve patient acquisition and strengthen clinic visibility through digital marketing and automation.",
      stats: [
        "Appointments ↑ 210%",
        "Patient Leads ↑ 165%",
        "Response Time ↓ 70%",
      ],
    },
    {
      title: "Education",
      description:
        "Generate more student enquiries, improve admissions and automate lead nurturing across every touchpoint.",
      stats: [
        "Admissions ↑ 140%",
        "Leads ↑ 220%",
        "Applications ↑ 95%",
      ],
    },
    {
      title: "Real Estate",
      description:
        "Capture high-intent property buyers and automate enquiry management from first click to consultation.",
      stats: [
        "Property Leads ↑ 185%",
        "Site Visits ↑ 130%",
        "Closings ↑ 62%",
      ],
    },
    {
      title: "Professional Services",
      description:
        "Build authority online, generate consultation requests and create a predictable lead pipeline.",
      stats: [
        "Consultations ↑ 170%",
        "Lead Quality ↑ 120%",
        "Bookings ↑ 88%",
      ],
    },
    {
      title: "E-Commerce",
      description:
        "Increase online sales through conversion-focused campaigns, retargeting and retention systems.",
      stats: [
        "Revenue ↑ 240%",
        "ROAS ↑ 5.4x",
        "Conversions ↑ 115%",
      ],
    },
    {
      title: "Local Businesses",
      description:
        "Drive more calls, bookings and customers through SEO, Maps visibility and paid advertising.",
      stats: [
        "Calls ↑ 190%",
        "Bookings ↑ 145%",
        "Visibility ↑ 260%",
      ],
    },
  ];

  return (
    <section
      id="industries"
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20"
    >

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">

        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>

        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          Industries We Serve
        </span>

      </div>

      <h2 className="mt-6 text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
        Built for service businesses,
        local brands and growth-focused teams.
      </h2>

      <p className="mt-4 text-slate-300 text-base md:text-lg max-w-3xl">
        Industry-specific growth systems designed around how
        customers discover, evaluate and buy.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

        {industries.map((industry) => (
          <div
            key={industry.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-7 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >

            <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/10 p-4">

              {industry.stats.map((stat) => (
                <div
                  key={stat}
                  className="text-cyan-300 text-xs md:text-sm py-1"
                >
                  {stat}
                </div>
              ))}

            </div>

            <h3 className="mt-6 text-xl md:text-2xl font-semibold text-white">
              {industry.title}
            </h3>

            <p className="mt-4 text-slate-300 text-sm md:text-base leading-7">
              {industry.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}