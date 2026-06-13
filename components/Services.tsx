export default function Services() {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-8 py-32"
    >

      <div className="inline-flex px-6 py-3 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 text-sm">
        HOW CAN WE HELP YOU?
      </div>

      <h2 className="text-5xl font-bold text-white mt-8 max-w-3xl">
        Choose the growth outcome your business needs next
      </h2>

      <p className="text-slate-300 text-lg mt-6 max-w-3xl">
        Every service path is built around business performance,
        not vanity metrics, so your website visitors understand
        the outcome before they ever book a call.
      </p>

      <div className="grid lg:grid-cols-3 gap-8 mt-16">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <p className="text-cyan-300 uppercase tracking-[3px] text-sm">
            Lead Generation
          </p>

          <h3 className="text-3xl font-bold text-white mt-4">
            I Need More Leads
          </h3>

          <p className="text-slate-300 mt-4 leading-relaxed">
            Increase qualified inquiries from search engines and
            paid traffic with campaigns designed to bring in
            prospects who are ready to act.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              SEO
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              Google Ads
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              Meta Ads
            </span>
          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <p className="text-cyan-300 uppercase tracking-[3px] text-sm">
            Sales Growth
          </p>

          <h3 className="text-3xl font-bold text-white mt-4">
            I Need More Sales
          </h3>

          <p className="text-slate-300 mt-4 leading-relaxed">
            Improve conversion performance through landing pages,
            website optimization and sharper buyer journeys.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              Landing Pages
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              CRO
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              Funnels
            </span>
          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <p className="text-cyan-300 uppercase tracking-[3px] text-sm">
            Automation
          </p>

          <h3 className="text-3xl font-bold text-white mt-4">
            I Want To Automate My Business
          </h3>

          <p className="text-slate-300 mt-4 leading-relaxed">
            Reduce response delays and manual work using AI
            chatbots, WhatsApp automation and AI voice agents.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              WhatsApp
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              AI Chatbots
            </span>

            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white">
              Voice Agents
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}