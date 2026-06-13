export default function Hero() {
  return (
    <div className="max-w-[520px]">

      {/* Badge */}

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-white/5">
        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>

        <span className="text-cyan-300 text-xs tracking-[2px] uppercase">
          Digital Marketing First. AI Next.
        </span>
      </div>

      {/* Heading */}

      <h1
        className="
        mt-8
        text-4xl
        md:text-5xl
        lg:text-6xl
        font-extrabold
        leading-[1]
        tracking-tight
        text-white
      "
      >
        More Leads.
        <br />
        More Sales.
        <br />
        More Growth.
      </h1>

      {/* Description */}

      <p className="mt-6 text-slate-300 text-base leading-8 max-w-[500px]">
        Helping businesses grow through SEO, Google Ads,
        Meta Ads, Websites, WhatsApp Automation and
        AI-powered business solutions.
      </p>

      {/* Buttons */}

      <div className="mt-8 flex flex-wrap gap-4">

        <button
          className="
          px-7
          py-3
          rounded-full
          bg-cyan-400
          text-slate-950
          font-semibold
          hover:scale-105
          transition
        "
        >
          Get Free Growth Audit
        </button>

        <button
          className="
          px-7
          py-3
          rounded-full
          border
          border-white/10
          text-white
          font-semibold
        "
        >
          Book Strategy Call
        </button>

      </div>

      {/* Tags */}

      <div className="mt-8 flex flex-wrap gap-3">

        {[
          "SEO",
          "Google Ads",
          "Meta Ads",
          "Websites",
          "WhatsApp Automation",
          "AI Solutions",
        ].map((item) => (
          <div
            key={item}
            className="
            px-4
            py-2
            rounded-full
            bg-white/5
            border
            border-white/10
            text-slate-300
            text-sm
          "
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  );
}