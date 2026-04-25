"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function AboutPreview() {
  return (
    <section className="py-24 md:py-32 px-6 bg-earth-50 dark:bg-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl shadow-stone-900/20">
                <img
                  src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80"
                  alt="Himalayan mountain view from Munsiyari"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent" />
              </div>
              {/* Accent card */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-6 glass-dark rounded-2xl p-5 shadow-xl z-20 max-w-[180px]"
              >
                <p className="text-3xl font-display font-semibold text-white" style={{ fontFamily: "var(--font-cormorant, serif)" }}>3+</p>
                <p className="text-xs text-white/60 mt-1">Luxurious Rooms with Panchachuli Views</p>
              </motion.div>
              {/* Decorative blob */}
              <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-forest-200/40 dark:bg-forest-900/30 blur-3xl pointer-events-none" />
            </div>
          </AnimatedSection>

          {/* Text side */}
          <AnimatedSection direction="right" delay={0.2}>
            <p className="text-xs uppercase tracking-[0.25em] text-earth-600 dark:text-earth-400 font-medium mb-4">
              Our Story
            </p>
            <h2
              className="text-4xl md:text-5xl font-display font-semibold leading-tight text-stone-900 dark:text-stone-50 mb-6"
              style={{ fontFamily: "var(--font-cormorant, serif)" }}
            >
              More Than a Stay,
              <br />
              <span className="italic text-earth-600">A Way of Life</span>
            </h2>
            <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-5">
              Nestled in the pristine Himalayan village of Sarmoli, Munsiyari, Samatha Stay is a reflection of our culture, values, and way of life. We offer heartfelt hospitality, home-cooked meals, and an authentic mountain living experience rooted in local traditions.
            </p>
            <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-8">
              Wake up every morning to the magnificent Panchachuli peaks framing your window, breathe the crisp mountain air, and let the gentle rhythms of hill life restore your spirit.
            </p>
            <div className="flex flex-wrap gap-6 mb-8">
              {[
                { label: "Eco-Conscious", icon: "🌿" },
                { label: "Home-Cooked Meals", icon: "🍲" },
                { label: "Local Experiences", icon: "🥾" },
                { label: "Warm Hospitality", icon: "🏡" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-earth-400 text-earth-700 dark:text-earth-300 hover:bg-earth-600 hover:text-white hover:border-earth-600 transition-all duration-300 text-sm font-medium"
            >
              Discover Our Story
              <span className="text-lg">→</span>
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
