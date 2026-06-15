import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 mt-12"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}

          <div>

            <div className="flex items-center gap-4 mb-6">

              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/5 p-1">

                <Image
                  src="/images/logo_1.0.jpeg"
                  alt="TrustV Solutions"
                  fill
                  sizes="48px"
                  className="object-contain"
                />

              </div>

              <div>

                <h3 className="text-white font-bold text-lg">
                  TrustV Solutions
                </h3>

                <p className="text-slate-400 text-xs">
                  AI-Powered Digital Marketing
                </p>

              </div>

            </div>

            <p className="text-slate-400 leading-7 text-sm md:text-base">
              Helping businesses generate more leads,
              increase sales, automate customer engagement,
              and scale through digital marketing and AI.
            </p>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Services
            </h3>

            <div className="space-y-3 text-slate-400 text-sm md:text-base">

              <p>SEO Optimization</p>
              <p>Google Ads</p>
              <p>Meta Ads</p>
              <p>Website Development</p>
              <p>WhatsApp Automation</p>
              <p>AI Solutions</p>

            </div>

          </div>

          {/* Industries */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Industries
            </h3>

            <div className="space-y-3 text-slate-400 text-sm md:text-base">

              <p>Healthcare</p>
              <p>Education</p>
              <p>Real Estate</p>
              <p>Professional Services</p>
              <p>E-Commerce</p>
              <p>Local Businesses</p>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-4 text-slate-400 text-sm md:text-base">

              <a
                href="mailto:trustvsolutions@gmail.com"
                className="block hover:text-cyan-400 transition"
              >
                trustvsolutions@gmail.com
              </a>

              <a
                href="tel:+919494148623"
                className="block hover:text-cyan-400 transition"
              >
                +91 94941 48623
              </a>

              <a
                href="https://wa.me/919494148623"
                target="_blank"
                className="block hover:text-cyan-400 transition"
              >
                WhatsApp Support
              </a>

              <p>
                Hyderabad, India
              </p>

            </div>

          </div>

        </div>

        {/* Bottom Bar */}

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm text-center">
            © 2026 TrustV Solutions. All Rights Reserved.
          </p>

          <p className="text-slate-500 text-sm text-center">
            Built for Growth • Powered by AI
          </p>

        </div>

      </div>
    </footer>
  );
}