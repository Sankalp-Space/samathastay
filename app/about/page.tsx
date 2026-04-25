"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const values = [
  {
    icon: "🌿",
    title: "Eco-Conscious Living",
    description: "We operate with minimal environmental impact, using locally sourced ingredients, reducing waste, and respecting the pristine Himalayan ecosystem.",
  },
  {
    icon: "🏡",
    title: "Heartfelt Hospitality",
    description: "At Samatha Stay, you are not a guest — you are family. Every detail of your comfort is tended to with genuine warmth and care.",
  },
  {
    icon: "🍽️",
    title: "Authentic Kumaoni Cuisine",
    description: "Our kitchen serves freshly prepared home-cooked meals using organic, farm-fresh local ingredients rooted in Kumaoni culinary tradition.",
  },
  {
    icon: "🗺️",
    title: "Local Immersion",
    description: "We connect you with the true spirit of Munsiyari through guided village walks, cultural experiences, and meaningful interactions with the local community.",
  },
];

const timeline = [
  {
    year: "The Vision",
    title: "Born from the Mountains",
    description: "Samatha Stay was conceived with a simple but profound idea — to share the magic of Munsiyari with travelers who seek peace, simplicity, and authentic connection.",
  },
  {
    year: "The Place",
    title: "Sarmoli Village",
    description: "Located in Sarmoli, one of Munsiyari's most scenic villages, our homestay sits at an altitude offering unobstructed views of the Panchachuli range — five peaks that have inspired poets and mountaineers alike.",
  },
  {
    year: "The Name",
    title: "What 'Samatha' Means",
    description: "'Samatha' (समथ) is a Sanskrit word meaning calmness, equanimity, and mental peace. The name reflects our philosophy: come as you are, leave renewed.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-earth-50 dark:bg-stone-950 min-h-screen">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end pb-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80"
          alt="Himalayan peaks"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.3em] text-earth-300 mb-3"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-semibold text-white leading-none"
            style={{ fontFamily: "var(--font-cormorant, serif)" }}
          >
            About
            <br />
            <span className="italic text-earth-200">Samatha Stay</span>
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <p className="text-xs uppercase tracking-[0.25em] text-earth-600 dark:text-earth-400 font-medium mb-4">
                Who We Are
              </p>
              <h2
                className="text-4xl font-display font-semibold leading-tight text-stone-900 dark:text-stone-50 mb-6"
                style={{ fontFamily: "var(--font-cormorant, serif)" }}
              >
                A Home in the Himalayas
              </h2>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-5">
                Samatha Stay is more than a place to sleep — it's a living, breathing experience of the Himalayan way of life. Located in the village of Sarmoli in Munsiyari, Uttarakhand, our homestay sits at over 2,650 meters above sea level, commanding breathtaking views of the magnificent Panchachuli peaks.
              </p>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-5">
                We started Samatha Stay because we believe that travel should be transformative, not just transactional. Every guest who stays with us becomes part of our extended family, welcomed with genuine warmth, nourished with home-cooked food, and guided through experiences that reveal the true soul of this extraordinary place.
              </p>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed">
                Our philosophy is simple: <em>शांत · सरल · सुंदर</em> — peaceful, simple, and beautiful. We invite you to slow down, breathe deeply, and let the mountains do the rest.
              </p>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=600&q=80"
                    alt="Mountain view"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl overflow-hidden aspect-square shadow-xl">
                    <img
                      src="https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600&q=80"
                      alt="Kumaoni food"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-square shadow-xl">
                    <img
                      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80"
                      alt="Himalayan landscape"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-white dark:bg-stone-900">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              eyebrow="What We Believe In"
              title="Our Values"
              subtitle="The principles that guide every experience at Samatha Stay"
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.12}>
                <div className="p-6 rounded-2xl bg-earth-50 dark:bg-stone-800 border border-earth-100 dark:border-stone-700 hover:shadow-lg transition-all duration-300">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3
                    className="text-lg font-display font-semibold text-stone-900 dark:text-stone-50 mb-3"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / Story chapters */}
      <section className="py-24 px-6 bg-earth-50 dark:bg-stone-950">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Our Journey"
              title="The Samatha Story"
            />
          </AnimatedSection>
          <div className="space-y-12">
            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.15}>
                <div className="flex gap-8 items-start">
                  <div className="w-20 shrink-0">
                    <span className="text-xs uppercase tracking-widest text-earth-600 dark:text-earth-400 font-medium">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex-1 pb-12 border-b border-stone-200 dark:border-stone-800 last:border-0">
                    <h3
                      className="text-2xl font-display font-semibold text-stone-900 dark:text-stone-50 mb-3"
                      style={{ fontFamily: "var(--font-cormorant, serif)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-stone-500 dark:text-stone-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="py-24 px-6 bg-stone-900">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Around Us"
              title="Munsiyari's Wonders"
              subtitle="Samatha Stay is your base camp for exploring some of Uttarakhand's most extraordinary natural sites"
              light
            />
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Panchachuli Peaks", icon: "🏔️", distance: "View from room" },
              { name: "Birthi Falls", icon: "💧", distance: "35 km" },
              { name: "Khaliya Top", icon: "⛰️", distance: "11 km trek" },
              { name: "Maheshwari Kund", icon: "🌊", distance: "Local drive" },
            ].map((place, i) => (
              <AnimatedSection key={place.name} delay={i * 0.1}>
                <div className="glass-dark rounded-2xl p-6 text-center hover:bg-white/10 transition-all">
                  <div className="text-4xl mb-3">{place.icon}</div>
                  <p
                    className="font-display font-semibold text-white text-lg mb-1"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    {place.name}
                  </p>
                  <p className="text-white/40 text-xs">{place.distance}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
