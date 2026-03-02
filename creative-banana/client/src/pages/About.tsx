/* ==========================================================================
   About Page — Creative Banana (Premium Brand Agency)
   Design: Dark green base, bright yellow accents, premium aesthetic
   Colors: #0F2818 bg, #FFD700 accent, white text
   Fonts: Syne (display), DM Sans (body), Space Mono (labels)
   ========================================================================== */

import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const values = [
  {
    number: "01",
    title: "Strategy First",
    description:
      "Every campaign starts with a clear strategy. We understand your brand, your audience, and your goals before we create.",
  },
  {
    number: "02",
    title: "Premium Execution",
    description:
      "We sweat the details. From concept to delivery, every frame is crafted with precision and intention.",
  },
  {
    number: "03",
    title: "Results Driven",
    description:
      "Great creative isn't just beautiful — it works. We measure impact and optimize for real business outcomes.",
  },
  {
    number: "04",
    title: "Brand Partners",
    description:
      "We're not vendors. We're partners who understand your brand and become an extension of your team.",
  },
];

const services = [
  "Digital Campaigns",
  "Brand Films",
  "Commercial Production",
  "Social Content",
  "Motion Graphics",
  "Post-Production",
  "Color Grading",
  "Sound Design",
  "Creative Direction",
  "Strategy & Consulting",
];

export default function About() {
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

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[70vh] flex flex-col justify-end overflow-hidden bg-[#0F2818] pt-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663396518967/CADYTR4wqRcEVhcB9rV5a6/cb-about-bg-M6BRv2eFRyWmdEYRBwLYoY.webp)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.06,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2818]/40 via-[#0F2818]/60 to-[#0F2818]" />

        <div className="relative z-10 container pb-16 md:pb-24">
          <p className="font-['Space_Mono'] text-[#FFD700] text-[10px] uppercase tracking-[0.3em] mb-4 reveal">
            About Us
          </p>
          <h1
            className="font-['Syne'] font-black text-white leading-[0.9] reveal"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", transitionDelay: "80ms" }}
          >
            Premium<br />
            <span className="text-[#FFD700]">Digital</span><br />
            Campaigns.
          </h1>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-20 md:py-32 bg-[#0F2818]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-start">
            <div>
              <p
                className="font-['DM_Sans'] text-white/80 leading-relaxed reveal"
                style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)" }}
              >
                Creative Banana is a premium digital production studio specializing in high-impact campaigns for global brands. We create video content, digital experiences, and brand narratives that cut through the noise and drive measurable results.
              </p>
              <p
                className="font-['DM_Sans'] text-white/60 leading-relaxed mt-6 reveal"
                style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)", transitionDelay: "100ms" }}
              >
                From Fortune 500 companies to innovative startups, we partner with brands that demand excellence. Our team combines strategic thinking with world-class production to deliver campaigns that matter.
              </p>
              <div className="mt-10 reveal" style={{ transitionDelay: "200ms" }}>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-3 font-['Space_Mono'] text-xs uppercase tracking-widest border border-[#FFD700] text-[#FFD700] px-6 py-3 hover:bg-[#FFD700] hover:text-[#0F2818] transition-all duration-300 group">
                    Work With Us
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Services */}
            <div className="reveal" style={{ transitionDelay: "150ms" }}>
              <p className="font-['Space_Mono'] text-[#FFD700] text-[10px] uppercase tracking-[0.3em] mb-6">
                What We Do
              </p>
              <div className="flex flex-wrap gap-2">
                {services.map((service, i) => (
                  <span
                    key={service}
                    className="font-['DM_Sans'] text-sm text-white/70 border border-white/10 px-4 py-2 hover:border-[#FFD700]/40 hover:text-[#FFD700] transition-all duration-200"
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-20 md:py-28 bg-[#0F2818] border-y border-[#FFD700]/10">
        <div className="container">
          <div className="mb-12 md:mb-16">
            <p className="font-['Space_Mono'] text-[#FFD700] text-[10px] uppercase tracking-[0.3em] mb-3 reveal">
              Our Approach
            </p>
            <h2
              className="font-['Syne'] font-black text-white reveal"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", transitionDelay: "80ms" }}
            >
              How We Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={value.number}
                className="bg-[#1a3a2a] p-8 md:p-10 group hover:bg-[#1f4530] transition-all duration-300 reveal border border-[#FFD700]/10 hover:border-[#FFD700]/30"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="font-['Space_Mono'] text-[#FFD700]/30 text-5xl font-bold block mb-4 group-hover:text-[#FFD700]/50 transition-colors">
                  {value.number}
                </span>
                <h3 className="font-['Syne'] font-bold text-white text-xl mb-3 group-hover:text-[#FFD700] transition-colors duration-200">
                  {value.title}
                </h3>
                <p className="font-['DM_Sans'] text-white/50 leading-relaxed text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-20 md:py-32 bg-[#0F2818]">
        <div className="container">
          <div className="mb-12 md:mb-16">
            <p className="font-['Space_Mono'] text-[#FFD700] text-[10px] uppercase tracking-[0.3em] mb-3 reveal">
              Our Process
            </p>
            <h2
              className="font-['Syne'] font-black text-white reveal"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", transitionDelay: "80ms" }}
            >
              From Brief to Launch
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-[#FFD700]/10 hidden md:block" />

            <div className="space-y-0">
              {[
                { step: "01", title: "Discovery", desc: "We immerse ourselves in your brand, market, and audience. Understanding the 'why' before the 'what'." },
                { step: "02", title: "Strategy", desc: "We develop a clear campaign strategy with defined KPIs, creative direction, and measurable objectives." },
                { step: "03", title: "Production", desc: "Our team executes with precision. Premium production values, meticulous planning, and creative excellence." },
                { step: "04", title: "Launch & Optimize", desc: "We deploy across channels and continuously optimize based on performance data and audience insights." },
              ].map((item, i) => (
                <div
                  key={item.step}
                  className="flex gap-8 md:gap-16 py-8 border-b border-[#FFD700]/10 group reveal"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex-shrink-0 w-8 md:w-16 flex items-start justify-center md:justify-start pt-1">
                    <span className="font-['Space_Mono'] text-[#FFD700]/40 text-sm group-hover:text-[#FFD700] transition-colors">
                      {item.step}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-['Syne'] font-bold text-white text-xl md:text-2xl mb-2 group-hover:text-[#FFD700] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="font-['DM_Sans'] text-white/50 text-sm md:text-base leading-relaxed max-w-xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 bg-[#FFD700]">
        <div className="container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2
                className="font-['Syne'] font-black text-[#0F2818] leading-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                Let's create<br />something great.
              </h2>
            </div>
            <Link href="/contact">
              <span className="inline-flex items-center gap-3 font-['Space_Mono'] text-xs uppercase tracking-widest bg-[#0F2818] text-[#FFD700] px-8 py-4 hover:bg-[#1a3a2a] transition-colors group flex-shrink-0">
                Get In Touch
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
