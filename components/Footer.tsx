import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 mt-20"
    >
      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid lg:grid-cols-4 gap-12">

          {/* Company */}

          <div>

            <div className="flex items-center gap-3 mb-6">

              <div className="relative w-10 h-10">
                <Image
                  src="/images/logo_1.0.jpeg"
                  alt="TrustV Solutions"
                  fill
                  className="object-contain"
                />
              </div>

              <div>
                <h3 className="text-white font-bold">
                  TrustV Solutions
                </h3>

                <p className="text-slate-400 text-xs">
                  AI-Powered Digital Marketing & Business Growth
                </p>
              </div>

            </div>

            <p className="text-slate-400 leading-7">
              Helping businesses generate more leads,
              increase sales, automate customer engagement,
              and scale through digital marketing and AI.
            </p>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-white font-semibold mb-6">
              Services
            </h3>

            <div className="space-y-3 text-slate-400">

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

            <h3 className="text-white font-semibold mb-6">
              Industries
            </h3>

            <div className="space-y-3 text-slate-400">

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

            <h3 className="text-white font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-slate-400">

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

              <p>
                Hyderabad, India
              </p>

            </div>

          </div>

        </div>

        {/* Bottom Bar */}

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm">
            © 2026 TrustV Solutions. All Rights Reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Built for Growth • Powered by AI
          </p>

        </div>

      </div>
    </footer>
  );
}