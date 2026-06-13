"use client";

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadFormModal({
  isOpen,
  onClose,
}: LeadFormModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-6">

      <div className="w-full max-w-lg bg-[#081c4b] border border-white/10 rounded-3xl p-8">

        <div className="flex justify-between items-center">

          <h2 className="text-2xl font-bold text-white">
            Get Free Growth Audit
          </h2>

          <button
            onClick={onClose}
            className="text-white text-2xl"
          >
            ×
          </button>

        </div>

        <p className="text-slate-300 mt-3">
          Fill in your details and our team will contact you.
        </p>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="mt-8 space-y-4"
        >

          <input
            type="hidden"
            name="access_key"
            value="1e6a0f5f-ffd6-4d9d-80b3-1f83bdb8cbad"
          />

          <input
            type="hidden"
            name="subject"
            value="New Lead From TrustV Website"
          />

          <input
            type="hidden"
            name="from_name"
            value="TrustV Solutions"
          />

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
          />

          <input
            type="tel"
            name="phone"
            placeholder="WhatsApp Number"
            required
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
          />

          <input
            type="text"
            name="business"
            placeholder="Business Name"
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
          />

          <textarea
            name="message"
            placeholder="Tell us about your business"
            rows={4}
            className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full bg-cyan-400 text-black font-semibold py-4 rounded-xl hover:bg-cyan-300 transition"
          >
            Submit Audit Request
          </button>

        </form>

      </div>

    </div>
  );
}