"use client";

export default function Services() {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20"
    >
      <div className="inline-flex px-5 py-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 text-xs md:text-sm">
        HOW CAN WE HELP YOU?
      </div>

      <h2 className="text-3xl md:text-5xl font-bold text-white mt-6 max-w-3xl leading-tight">
        Choose the growth outcome your business needs next
      </h2>

      <p className="text-slate-300 text-base md:text-lg mt-4 max-w-3xl">
        Every service path is built around business performance,
        not vanity metrics, so your website visitors understand
        the outcome before they ever book a call.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

        {/* Card 1 */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <p className="text-cyan-300 uppercase tracking-[3px] text-xs md:text-sm">
            Lead Generation
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white mt-4">
            I Need More Leads
          </h3>

          <p className="text-slate-300 mt-4 leading-relaxed text-sm md:text-base">
            Increase qualified inquiries from search engines and
            paid traffic with campaigns designed to bring in
            prospects who are ready to act.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              SEO
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              Google Ads
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              Meta Ads
            </span>

          </div>

        </div>

        {/* Card 2 */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <p className="text-cyan-300 uppercase tracking-[3px] text-xs md:text-sm">
            Sales Growth
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white mt-4">
            I Need More Sales
          </h3>

          <p className="text-slate-300 mt-4 leading-relaxed text-sm md:text-base">
            Improve conversion performance through landing pages,
            website optimization and sharper buyer journeys.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              Landing Pages
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              CRO
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              Funnels
            </span>

          </div>

        </div>

        {/* Card 3 */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300">

          <p className="text-cyan-300 uppercase tracking-[3px] text-xs md:text-sm">
            Automation
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white mt-4">
            I Want To Automate My Business
          </h3>

          <p className="text-slate-300 mt-4 leading-relaxed text-sm md:text-base">
            Reduce response delays and manual work using AI
            chatbots, WhatsApp automation and AI voice agents.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              WhatsApp
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              AI Chatbots
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm">
              Voice Agents
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}