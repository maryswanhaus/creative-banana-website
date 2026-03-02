/* ==========================================================================
   Contact Page — Creative Banana (Premium Brand Agency)
   Design: Dark green base, bright yellow accents, premium aesthetic
   Colors: #0F2818 bg, #FFD700 accent, white text
   Fonts: Syne (display), DM Sans (body), Space Mono (labels)
   ========================================================================== */

import { useEffect, useState } from "react";
import { ArrowRight, Mail, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";
import { toast } from "sonner";

const services = [
  "Digital Campaign",
  "Brand Film",
  "Commercial",
  "Social Content",
  "Motion Graphics",
  "Consulting",
  "Other",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
    budget: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Message sent! We'll be in touch within 24 hours.");
  };

  return (
    <>
      {/* ── Header ── */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[#FFD700]/10 bg-[#0F2818]">
        <div className="container">
          <p className="font-['Space_Mono'] text-[#FFD700] text-[10px] uppercase tracking-[0.3em] mb-4 reveal">
            Contact
          </p>
          <h1
            className="font-['Syne'] font-black text-white leading-[0.9] reveal"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", transitionDelay: "80ms" }}
          >
            Let's Talk<br />
            <span className="text-[#FFD700]">Campaigns.</span>
          </h1>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="py-16 md:py-24 bg-[#0F2818]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 md:gap-20">
            {/* Left: info */}
            <div className="lg:col-span-2 space-y-10">
              <div className="reveal">
                <p className="font-['DM_Sans'] text-white/70 text-base md:text-lg leading-relaxed">
                  Have a campaign in mind? We'd love to hear about it. Fill in the form or reach out directly — we respond to every enquiry within 24 hours.
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-5 reveal" style={{ transitionDelay: "100ms" }}>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#FFD700]/40 transition-colors">
                    <Mail size={14} className="text-white/40 group-hover:text-[#FFD700] transition-colors" />
                  </div>
                  <div>
                    <p className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/30 mb-0.5">Email</p>
                    <a
                      href="mailto:hello@creativebanana.com"
                      className="font-['DM_Sans'] text-white/70 hover:text-[#FFD700] transition-colors text-sm"
                    >
                      hello@creativebanana.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#FFD700]/40 transition-colors">
                    <MapPin size={14} className="text-white/40 group-hover:text-[#FFD700] transition-colors" />
                  </div>
                  <div>
                    <p className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/30 mb-0.5">Based In</p>
                    <p className="font-['DM_Sans'] text-white/70 text-sm">Available Worldwide</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="reveal" style={{ transitionDelay: "200ms" }}>
                <p className="font-['Space_Mono'] text-[10px] uppercase tracking-[0.3em] text-white/30 mb-4">
                  Follow Along
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "Instagram", href: "#" },
                    { icon: Linkedin, label: "LinkedIn", href: "#" },
                    { icon: Twitter, label: "Twitter", href: "#" },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#FFD700]/40 hover:text-[#FFD700] text-white/40 transition-all duration-200"
                    >
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Response time */}
              <div className="border border-[#FFD700]/20 p-5 reveal bg-[#1a3a2a]" style={{ transitionDelay: "250ms" }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse" />
                  <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-[#FFD700]">
                    Available Now
                  </span>
                </div>
                <p className="font-['DM_Sans'] text-white/40 text-sm">
                  We typically respond within 24 hours on business days.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3 reveal" style={{ transitionDelay: "150ms" }}>
              {submitted ? (
                <div className="flex flex-col items-start justify-center h-full min-h-[400px] gap-6">
                  <div className="w-16 h-16 bg-[#FFD700] flex items-center justify-center">
                    <ArrowRight size={24} className="text-[#0F2818]" />
                  </div>
                  <h2 className="font-['Syne'] font-black text-white text-4xl">
                    Message Received.
                  </h2>
                  <p className="font-['DM_Sans'] text-white/50 text-lg max-w-md">
                    Thanks for reaching out. We'll review your campaign details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", company: "", service: "", message: "", budget: "" }); }}
                    className="font-['Space_Mono'] text-xs uppercase tracking-widest text-white/40 hover:text-[#FFD700] transition-colors"
                  >
                    Send Another Message →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                        Name <span className="text-[#FFD700]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full bg-[#1a3a2a] border border-white/10 text-white placeholder-white/20 px-4 py-3 font-['DM_Sans'] text-sm focus:outline-none focus:border-[#FFD700]/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                        Email <span className="text-[#FFD700]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full bg-[#1a3a2a] border border-white/10 text-white placeholder-white/20 px-4 py-3 font-['DM_Sans'] text-sm focus:outline-none focus:border-[#FFD700]/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company + Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company"
                        className="w-full bg-[#1a3a2a] border border-white/10 text-white placeholder-white/20 px-4 py-3 font-['DM_Sans'] text-sm focus:outline-none focus:border-[#FFD700]/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                        Service
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-[#1a3a2a] border border-white/10 text-white/70 px-4 py-3 font-['DM_Sans'] text-sm focus:outline-none focus:border-[#FFD700]/50 transition-colors appearance-none"
                      >
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                      Budget Range
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {["Under $10k", "$10k–$25k", "$25k–$100k", "$100k+", "Let's discuss"].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData((p) => ({ ...p, budget: b }))}
                          className={`font-['Space_Mono'] text-[10px] uppercase tracking-widest px-4 py-2 border transition-all duration-200 ${
                            formData.budget === b
                              ? "border-[#FFD700] text-[#FFD700] bg-[#FFD700]/10"
                              : "border-white/10 text-white/40 hover:border-white/20"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                      Tell Us About Your Campaign <span className="text-[#FFD700]">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="What's your campaign about? What are your goals? Any timeline?"
                      className="w-full bg-[#1a3a2a] border border-white/10 text-white placeholder-white/20 px-4 py-3 font-['DM_Sans'] text-sm focus:outline-none focus:border-[#FFD700]/50 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-yellow w-full sm:w-auto font-['Space_Mono'] text-xs uppercase tracking-widest border border-[#FFD700] text-[#FFD700] hover:text-[#0F2818] px-10 py-4 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                  >
                    {submitting ? (
                      <>
                        <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight size={12} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
