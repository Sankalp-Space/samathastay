"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

// Himalayan photo layers — each moves at a different parallax speed
const LAYERS = [
  {
    // Sky + distant peaks
    src: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1920&q=90",
    speed: 0.08,
    scale: 1.15,
    brightness: 0.85,
  },
  {
    // Mid-range snowy Himalayan ridge
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=90",
    speed: 0.18,
    scale: 1.12,
    brightness: 0.9,
  },
];

export default function Hero() {
  const layerRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef  = useRef<HTMLDivElement>(null);
  const mist1Ref    = useRef<HTMLDivElement>(null);
  const mist2Ref    = useRef<HTMLDivElement>(null);
  const rafRef      = useRef<number>(0);
  const scrollRef   = useRef(0);
  const targetRef   = useRef(0);

  useEffect(() => {
    const onScroll = () => { targetRef.current = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    function tick() {
      // Lerp for buttery smooth feel
      scrollRef.current += (targetRef.current - scrollRef.current) * 0.1;
      const y = scrollRef.current;

      // Each layer moves at its own speed
      LAYERS.forEach((layer, i) => {
        const el = layerRefs.current[i];
        if (el) {
          el.style.transform = `translateY(${y * layer.speed}px) scale(${layer.scale}) translateZ(0)`;
        }
      });

      // Text parallax + fade-out
      if (contentRef.current) {
        const opacity = Math.max(0, 1 - y * 0.0025);
        contentRef.current.style.transform = `translateY(${y * -0.12}px) translateZ(0)`;
        contentRef.current.style.opacity   = String(opacity);
      }

      // Mist layers drift at different speeds
      if (mist1Ref.current) {
        mist1Ref.current.style.transform = `translateX(${y * 0.06}px) translateY(${y * 0.05}px)`;
        mist1Ref.current.style.opacity   = String(Math.min(0.75, 0.35 + y * 0.001));
      }
      if (mist2Ref.current) {
        mist2Ref.current.style.transform = `translateX(${-y * 0.04}px) translateY(${y * 0.07}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">

      {/* ── Photo layers ─────────────────────────────────────── */}
      {LAYERS.map((layer, i) => (
        <div
          key={i}
          ref={(el) => { layerRefs.current[i] = el; }}
          className="absolute inset-[-15%] will-change-transform"
          style={{
            backgroundImage:   `url(${layer.src})`,
            backgroundSize:    "cover",
            backgroundPosition:"center",
            filter:            `brightness(${layer.brightness})`,
            transform:         `scale(${layer.scale}) translateZ(0)`,
            // Second layer only shows snow peaks, bottom half masked out
            WebkitMaskImage:
              i === 1
                ? "linear-gradient(to bottom, black 0%, black 55%, transparent 80%)"
                : "none",
            maskImage:
              i === 1
                ? "linear-gradient(to bottom, black 0%, black 55%, transparent 80%)"
                : "none",
            zIndex: i + 1,
          }}
        />
      ))}

      {/* ── Ken Burns slow zoom on base layer ────────────────── */}
      <style>{`
        @keyframes kenburns {
          0%   { transform: scale(1.15) translateZ(0); }
          100% { transform: scale(1.22) translateZ(0); }
        }
        .hero-layer-0 { animation: kenburns 18s ease-in-out infinite alternate; }

        @keyframes mistDrift1 {
          0%,100% { transform: translateX(0)   translateY(0); opacity: 0.35; }
          50%     { transform: translateX(40px) translateY(-12px); opacity: 0.6; }
        }
        @keyframes mistDrift2 {
          0%,100% { transform: translateX(0)    translateY(0); opacity: 0.2; }
          50%     { transform: translateX(-30px) translateY(10px); opacity: 0.45; }
        }
      `}</style>

      {/* ── Colour grading overlay ────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,16,40,0.45) 0%, rgba(10,20,50,0.1) 40%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.65) 100%)",
          zIndex: 10,
        }}
      />

      {/* ── Animated mist strips ──────────────────────────────── */}
      <div
        ref={mist1Ref}
        className="absolute inset-x-0 pointer-events-none"
        style={{
          bottom: "12%",
          height: "220px",
          background:
            "radial-gradient(ellipse 120% 60% at 50% 100%, rgba(220,230,240,0.55) 0%, transparent 70%)",
          filter: "blur(24px)",
          animation: "mistDrift1 14s ease-in-out infinite",
          zIndex: 11,
        }}
      />
      <div
        ref={mist2Ref}
        className="absolute inset-x-0 pointer-events-none"
        style={{
          bottom: "18%",
          height: "160px",
          background:
            "radial-gradient(ellipse 80% 50% at 30% 100%, rgba(200,215,230,0.4) 0%, transparent 70%)",
          filter: "blur(18px)",
          animation: "mistDrift2 20s ease-in-out infinite",
          zIndex: 12,
        }}
      />

      {/* ── Snow shimmer on peaks ─────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 30% at 50% 28%, rgba(255,255,255,0.06) 0%, transparent 70%)",
          zIndex: 13,
        }}
      />

      {/* ── Text content ──────────────────────────────────────── */}
      <div
        ref={contentRef}
        className="relative text-center text-white px-6 max-w-5xl mx-auto"
        style={{ zIndex: 20, willChange: "transform, opacity" }}
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xs md:text-sm uppercase tracking-[0.32em] text-sky-200/90 mb-5 font-medium drop-shadow"
        >
          Munsiyari, Uttarakhand
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-[90px] font-display font-semibold leading-[0.95] mb-5 drop-shadow-2xl"
          style={{ fontFamily: "var(--font-cormorant, serif)" }}
        >
          Escape to the
          <br />
          <span
            className="italic"
            style={{
              background: "linear-gradient(135deg, #e8d5b5 30%, #f5f0e8 70%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Himalayas
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="text-lg md:text-xl text-white/75 mb-2 font-sans font-light tracking-wide"
        >
          Samatha Stay
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="text-sm md:text-base text-white/50 mb-11 font-display italic tracking-widest"
          style={{ fontFamily: "var(--font-cormorant, serif)" }}
        >
          शांत · सरल · सुंदर
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="px-9 py-4 bg-earth-600 hover:bg-earth-500 text-white rounded-full font-medium text-sm tracking-wide transition-all duration-300 hover:shadow-2xl hover:shadow-earth-900/50 hover:-translate-y-1"
          >
            Book Your Stay
          </Link>
          <Link
            href="/rooms"
            className="px-9 py-4 rounded-full font-medium text-sm tracking-wide text-white transition-all duration-300 hover:-translate-y-1 border border-white/30 hover:bg-white/15 backdrop-blur-sm"
          >
            Explore Rooms
          </Link>
        </motion.div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        style={{ zIndex: 20 }}
      >
        <span className="text-[9px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={17} />
        </motion.div>
      </motion.div>
    </section>
  );
}
