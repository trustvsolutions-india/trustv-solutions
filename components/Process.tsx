"use client";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Audit",
      description:
        "Find growth leaks across traffic, funnel, website performance and lead conversion.",
    },
    {
      number: "02",
      title: "Strategy",
      description:
        "Create a practical roadmap using SEO, Google Ads, websites and automation.",
    },
    {
      number: "03",
      title: "Implementation",
      description:
        "Launch campaigns, landing pages, tracking systems and automation workflows.",
    },
    {
      number: "04",
      title: "Optimization",
      description:
        "Continuously improve lead quality, conversion rates and marketing ROI.",
    },
    {
      number: "05",
      title: "Scale",
      description:
        "Expand winning campaigns and build repeatable systems for growth.",
    },
  ];

  return (
    <section
      id="process"
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20"
    >

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">

        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>

        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          Process
        </span>

      </div>

      <h2 className="text-3xl md:text-5xl font-bold text-white mt-6 max-w-3xl leading-tight">
        Five steps from audit to scale.
      </h2>

      <p className="text-slate-300 text-base md:text-lg mt-4 max-w-2xl">
        Simple, visual and outcome-driven execution that turns
        marketing activity into measurable business growth.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mt-10">

        {steps.map((step) => (
          <div
            key={step.number}
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              md:p-7
              min-h-[240px]
              hover:border-cyan-400/30
              hover:-translate-y-2
              hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
              transition-all
              duration-300
            "
          >

            <p className="text-cyan-300 text-lg md:text-xl font-semibold">
              {step.number}
            </p>

            <div className="w-5 h-5 rounded-full bg-cyan-400 mt-5"></div>

            <h3 className="text-xl md:text-2xl font-bold text-white mt-6">
              {step.title}
            </h3>

            <p className="text-slate-300 text-sm md:text-base leading-7 mt-4">
              {step.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}