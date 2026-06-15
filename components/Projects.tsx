"use client";

export default function Projects() {
  const projects = [
    {
      title: "AI Voice Agent",
      result: "+42% Booking Rate",
      description:
        "AI-powered calling system that answers enquiries, qualifies leads and books appointments automatically.",
    },
    {
      title: "WhatsApp Automation",
      result: "3x Faster Response",
      description:
        "Automated customer conversations that nurture leads and improve response speed.",
    },
    {
      title: "AI Lead Qualification",
      result: "94% Accuracy",
      description:
        "Automatically identify high-intent prospects and route them directly to sales.",
    },
    {
      title: "Dental Appointment Bot",
      result: "-35% No-Shows",
      description:
        "Automated booking and reminder workflows for clinics and healthcare providers.",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20"
    >

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">

        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>

        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          Featured Projects
        </span>

      </div>

      <h2 className="mt-6 text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
        Real AI systems built for business growth.
      </h2>

      <p className="mt-4 text-slate-300 text-base md:text-lg max-w-3xl">
        AI solutions designed to improve lead generation,
        customer engagement and operational efficiency.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >

            <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/20 p-5">

              <p className="text-cyan-300 text-sm">
                Project Outcome
              </p>

              <h3 className="text-white text-xl md:text-2xl font-semibold mt-2">
                {project.result}
              </h3>

            </div>

            <h3 className="text-white text-lg md:text-xl font-semibold mt-6">
              {project.title}
            </h3>

            <p className="text-slate-300 text-sm md:text-base leading-7 mt-4">
              {project.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}