"use client";

export default function LeadForm() {
  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      className="space-y-4"
    >
      <input
        type="hidden"
        name="access_key"
        value="1e6a0f5f-ffd6-4d9d-80b3-1f83bdb8cbad"
      />

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        required
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white"
      />

      <input
        type="tel"
        name="phone"
        placeholder="WhatsApp Number"
        required
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white"
      />

      <textarea
        name="message"
        placeholder="Tell us about your business"
        rows={4}
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white"
      />

      <button
        type="submit"
        className="w-full bg-cyan-400 text-black font-semibold py-4 rounded-xl"
      >
        Submit Audit Request
      </button>
    </form>
  );
}