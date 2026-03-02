/* ==========================================================================
   Home Page — Creative Banana (Premium Brand Agency)
   Design: Dark green base, bright yellow accents, Radical Media inspired
   Colors: #0F2818 bg, #FFD700 accent, white text
   Fonts: Syne (display), DM Sans (body), Space Mono (labels)
   Layout: Asymmetric grid, large hero, premium video showcase
   ========================================================================== */

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Play, ArrowRight, ChevronDown } from "lucide-react";

const works = [
  {
    id: 1,
    title: "Trident Campaign",
    category: "Brand Campaign",
    year: "2024",
    description: "Bold digital strategy for a global brand.",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Digital Campaign",
    category: "Advertising",
    year: "2024",
    description: "High-impact social media content.",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    featured: false,
  },
  {
    id: 3,
    title: "Brand Film",
    category: "Production",
    year: "2023",
    description: "Cinematic storytelling for premium brands.",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
    featured: false,
  },
  {
    id: 4,
    title: "Social Content",
    category: "Digital",
    year: "2023",
    description: "Engaging short-form video content.",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
    featured: false,
  },
  {
    id: 5,
    title: "Commercial",
    category: "Broadcast",
    year: "2023",
    description: "Premium television advertising.",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
    featured: false,
  },
];

function VideoModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl aspect-video relative"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          className="w-full h-full"
          allow="autoplay; fullscreen"
          allowFullScreen
          title="Work video"
        />
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 font-['Space_Mono'] text-xs text-white/60 hover:text-[#FFD700] uppercase tracking-widest transition-colors"
        >
          Close [ESC]
        </button>
      </div>
    </div>
  );
}

function WorkCard({
  work,
  index,
  onPlay,
}: {
  work: (typeof works)[0];
  index: number;
  onPlay: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="reveal video-card group cursor-pointer"
      style={{ transitionDelay: `${index * 80}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay(work.videoId)}
    >
      <div className="relative overflow-hidden aspect-video bg-[#1a3a2a]">
        <img
          src={work.thumbnail}
          alt={work.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${hovered ? "opacity-60" : "opacity-30"}`} />
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${hovered ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
          <div className="w-16 h-16 border-2 border-[#FFD700] flex items-center justify-center bg-[#FFD700]/10 backdrop-blur-sm">
            <Play size={22} fill="#FFD700" className="text-[#FFD700] ml-1" />
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-white/70 bg-black/40 backdrop-blur-sm px-3 py-1">
            {work.category}
          </span>
        </div>
      </div>
      <div className="pt-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-['Syne'] font-bold text-white text-lg leading-tight group-hover:text-[#FFD700] transition-colors duration-200">
            {work.title}
          </h3>
          <span className="font-['Space_Mono'] text-xs text-white/30 flex-shrink-0 mt-1">{work.year}</span>
        </div>
        <p className="font-['DM_Sans'] text-white/50 text-sm mt-1">{work.description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const workSectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToWork = () => {
    workSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const featuredWork = works.find((w) => w.featured);
  const gridWorks = works.filter((w) => !w.featured);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#0F2818]">
        <div
          ref={heroRef}
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663396518967/CADYTR4wqRcEVhcB9rV5a6/cb-hero-bg-C2qC4toJeQxSmv4Hei3D8d.webp)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.08,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2818]/40 via-[#0F2818]/60 to-[#0F2818]" />

        <div className="relative z-10 container pb-20 md:pb-28">
          <div className="max-w-4xl">
            <p className="font-['Space_Mono'] text-[#FFD700] text-xs uppercase tracking-[0.3em] mb-6 reveal">
              Digital Campaign Specialists
            </p>
            <h1 className="font-['Syne'] font-black text-white leading-[0.9] mb-8 reveal" style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", transitionDelay: "100ms" }}>
              We Create<br />
              <span className="text-[#FFD700]">Bold</span> Campaigns.
            </h1>
            <p className="font-['DM_Sans'] text-white/70 text-lg md:text-xl max-w-xl leading-relaxed mb-10 reveal" style={{ transitionDelay: "200ms" }}>
              Premium digital campaigns and video content that drive results for the world's leading brands.
            </p>
            <div className="flex items-center gap-6 reveal" style={{ transitionDelay: "300ms" }}>
              <button
                onClick={scrollToWork}
                className="btn-yellow font-['Space_Mono'] text-xs uppercase tracking-widest bg-[#FFD700] text-[#0F2818] hover:text-[#0F2818] px-8 py-4 font-bold transition-colors"
              >
                View Work
              </button>
              <Link href="/contact">
                <span className="flex items-center gap-2 font-['Space_Mono'] text-xs uppercase tracking-widest text-white/60 hover:text-[#FFD700] transition-colors group">
                  Get In Touch
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <button
          onClick={scrollToWork}
          className="absolute bottom-8 right-8 md:right-12 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-[#FFD700] transition-colors group"
        >
          <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest" style={{ writingMode: "vertical-rl" }}>Scroll</span>
          <ChevronDown size={14} className="animate-bounce" />
        </button>
      </section>

      {/* ── Stats ── */}
      <div className="border-y border-[#FFD700]/10 bg-[#0F2818]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#FFD700]/10">
            {[
              { value: "150+", label: "Campaigns" },
              { value: "50+", label: "Brands" },
              { value: "200M+", label: "Views" },
              { value: "15", label: "Awards" },
            ].map((stat) => (
              <div key={stat.label} className="py-8 px-6 text-center">
                <div className="font-['Syne'] font-black text-[#FFD700] text-3xl md:text-4xl">{stat.value}</div>
                <div className="font-['Space_Mono'] text-white/30 text-[10px] uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Work Section ── */}
      <section ref={workSectionRef as React.RefObject<HTMLElement>} className="py-20 md:py-32 bg-[#0F2818]">
        <div className="container">
          <div className="flex items-end justify-between mb-12 md:mb-16">
            <div>
              <p className="font-['Space_Mono'] text-[#FFD700] text-[10px] uppercase tracking-[0.3em] mb-3 reveal">
                Featured Work
              </p>
              <h2 className="font-['Syne'] font-black text-white reveal" style={{ fontSize: "clamp(2rem, 5vw, 4rem)", transitionDelay: "80ms" }}>
                Our Portfolio
              </h2>
            </div>
            <div className="hidden md:block reveal" style={{ transitionDelay: "160ms" }}>
              <span className="font-['Space_Mono'] text-white/30 text-xs uppercase tracking-widest">
                {works.length} Projects
              </span>
            </div>
          </div>

          {/* Featured work */}
          {featuredWork && (
            <div
              className="reveal video-card group cursor-pointer mb-6 md:mb-8"
              onClick={() => setActiveVideo(featuredWork.videoId)}
            >
              <div className="relative overflow-hidden aspect-video bg-[#1a3a2a]">
                <img
                  src={featuredWork.thumbnail}
                  alt={featuredWork.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 border-2 border-[#FFD700] flex items-center justify-center bg-[#FFD700]/10 backdrop-blur-sm group-hover:bg-[#FFD700]/20 transition-all duration-300">
                    <Play size={28} fill="#FFD700" className="text-[#FFD700] ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest text-[#FFD700] block mb-2">
                        {featuredWork.category} · {featuredWork.year}
                      </span>
                      <h3 className="font-['Syne'] font-black text-white text-3xl md:text-5xl">
                        {featuredWork.title}
                      </h3>
                      <p className="font-['DM_Sans'] text-white/70 mt-2 text-sm md:text-base">
                        {featuredWork.description}
                      </p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-white/40 group-hover:text-[#FFD700] transition-colors">
                      <span className="font-['Space_Mono'] text-xs uppercase tracking-widest">Watch</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid works */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {gridWorks.map((work, i) => (
              <WorkCard key={work.id} work={work} index={i} onPlay={setActiveVideo} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 md:py-28 bg-[#FFD700] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="font-['Syne'] font-black text-[#0F2818] text-[20vw] leading-none select-none whitespace-nowrap overflow-hidden">
            LET'S WORK
          </div>
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h2 className="font-['Syne'] font-black text-[#0F2818] leading-tight mb-6" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
              Ready to make an impact?
            </h2>
            <p className="font-['DM_Sans'] text-[#0F2818]/70 text-lg md:text-xl mb-10 max-w-xl">
              Let's create a campaign that stands out. Get in touch to discuss your next project.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-3 font-['Space_Mono'] text-xs uppercase tracking-widest bg-[#0F2818] text-[#FFD700] px-8 py-4 hover:bg-[#1a3a2a] transition-colors group">
                Start a Campaign
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <VideoModal videoId={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  );
}
