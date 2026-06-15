"use client";

export default function AISolutions() {
  const items = [
    {
      title: "AI Receptionist",
      description:
        "Answer incoming queries instantly and route every lead.",
      metric1: "1,284",
      label1: "Calls Answered",
      metric2: "3 sec",
      label2: "Response Time",
      metric3: "214",
      label3: "Meetings Booked",
    },
    {
      title: "AI Voice Agent",
      description:
        "Automate calls, follow-ups and lead qualification.",
      metric1: "3,420",
      label1: "Calls Handled",
      metric2: "680",
      label2: "Qualified Leads",
      metric3: "+42%",
      label3: "Booking Rate",
    },
    {
      title: "AI Lead Qualification",
      description:
        "Filter intent, score leads and prioritize sales action.",
      metric1: "2,105",
      label1: "Leads Scored",
      metric2: "387",
      label2: "Hot Leads",
      metric3: "94%",
      label3: "Accuracy",
    },
    {
      title: "AI Appointment Booking",
      description:
        "Book meetings automatically without losing momentum.",
      metric1: "412",
      label1: "Appointments",
      metric2: "-35%",
      label2: "No Shows",
      metric3: "+68%",
      label3: "Booking Rate",
    },
    {
      title: "AI Customer Support",
      description:
        "Resolve FAQs 24/7 while your team focuses on growth.",
      metric1: "4,830",
      label1: "Tickets Solved",
      metric2: "-72%",
      label2: "Resolution Time",
      metric3: "96%",
      label3: "Satisfaction",
    },
    {
      title: "AI Workflow Automation",
      description:
        "Connect marketing, CRM and sales in one smart flow.",
      metric1: "12,400",
      label1: "Tasks Automated",
      metric2: "310",
      label2: "Hours Saved",
      metric3: "+87%",
      label3: "Efficiency",
    },
  ];

  return (
    <section
      id="ai-solutions"
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20"
    >

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">

        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>

        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          AI Solutions
        </span>

      </div>

      <h2 className="mt-6 text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
        Automation layers designed to shorten
        response time and close faster.
      </h2>

      <p className="mt-4 text-slate-300 text-base md:text-lg max-w-3xl">
        Outcome-focused AI systems for lead generation,
        sales conversations, customer support and business growth.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-7 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >

            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4">

              <div className="flex justify-between">

                <div>
                  <p className="text-slate-400 text-[11px]">
                    {item.label1}
                  </p>

                  <p className="text-white text-lg md:text-xl font-semibold mt-1">
                    {item.metric1}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-slate-400 text-[11px]">
                    {item.label2}
                  </p>

                  <p className="text-cyan-300 text-base md:text-lg font-medium mt-1">
                    {item.metric2}
                  </p>
                </div>

              </div>

              <div className="mt-4 pt-4 border-t border-white/10">

                <p className="text-slate-400 text-[11px]">
                  {item.label3}
                </p>

                <p className="text-cyan-300 text-base md:text-lg font-medium mt-1">
                  {item.metric3}
                </p>

              </div>

            </div>

            <h3 className="mt-6 text-xl md:text-2xl font-semibold text-white">
              {item.title}
            </h3>

            <p className="mt-4 text-slate-300 text-sm md:text-base leading-7">
              {item.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}