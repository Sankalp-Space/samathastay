"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const experiences = [
  {
    icon: "🥾",
    title: "Village Walks",
    description: "Explore Sarmoli village with local guides, discover age-old traditions, and connect with mountain communities.",
    color: "from-forest-600 to-forest-800",
  },
  {
    icon: "🔥",
    title: "Bonfire Evenings",
    description: "Gather under a starlit Himalayan sky around a crackling bonfire — stories, warmth, and mountain magic.",
    color: "from-earth-600 to-earth-800",
  },
  {
    icon: "🍽️",
    title: "Organic Farm Food",
    description: "Savor home-cooked Kumaoni cuisine using fresh local ingredients — every meal is a cultural experience.",
    color: "from-stone-600 to-stone-800",
  },
  {
    icon: "🏔️",
    title: "Himalayan Treks",
    description: "Guided treks to Khaliya Top, Maheshwari Kund, and the legendary Panchachuli peaks viewpoints.",
    color: "from-blue-700 to-blue-900",
  },
  {
    icon: "💧",
    title: "Birthi Falls",
    description: "Visit the spectacular Birthi waterfall, one of Munsiyari's most stunning natural wonders.",
    color: "from-teal-600 to-teal-800",
  },
  {
    icon: "⭐",
    title: "Stargazing",
    description: "Far from city lights, Munsiyari's dark skies offer unforgettable stargazing experiences.",
    color: "from-indigo-700 to-indigo-900",
  },
];

export default function ExperiencesHighlight() {
  return (
    <section className="py-24 md:py-32 px-6 bg-stone-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <AnimatedSection>
          <SectionHeading
            eyebrow="What Awaits You"
            title="The Samatha Experience"
            subtitle="Every moment at Samatha Stay is crafted to reconnect you with nature, culture, and yourself."
            light
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <AnimatedSection key={exp.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass-dark rounded-2xl p-6 group cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                  {exp.icon}
                </div>
                <h3
                  className="text-lg font-display font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-cormorant, serif)" }}
                >
                  {exp.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">{exp.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="text-center mt-12">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-stone-900 font-medium text-sm transition-all duration-300 hover:-translate-y-1"
          >
            Explore All Experiences
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
