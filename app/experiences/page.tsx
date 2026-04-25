"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const mainExperiences = [
  {
    id: 1,
    title: "Guided Village Walks",
    subtitle: "Cultural Immersion",
    description:
      "Walk through the ancient lanes of Sarmoli village with our knowledgeable local guides. Discover traditional Kumaoni architecture, meet local artisans, and understand the daily rhythms of mountain life that have remained unchanged for centuries.",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80",
    details: ["Duration: 2–3 hours", "Difficulty: Easy", "Season: Year-round"],
    color: "from-forest-600 to-forest-900",
    icon: "🥾",
  },
  {
    id: 2,
    title: "Himalayan Treks",
    subtitle: "Adventure",
    description:
      "Explore the dramatic landscapes around Munsiyari on guided treks. The crown jewel is Khaliya Top (3,500m) — a ridge offering 360° views of the Panchachuli, Nanda Devi, and Rajramba peaks. Other options include the sacred Maheshwari Kund and local forest trails.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
    details: ["Duration: 4–8 hours", "Difficulty: Moderate", "Season: Apr–Nov"],
    color: "from-blue-700 to-indigo-900",
    icon: "⛰️",
  },
  {
    id: 3,
    title: "Bonfire Evenings",
    subtitle: "Community & Warmth",
    description:
      "As the Himalayan evening descends, gather around a crackling bonfire under a sky blazing with stars. Share stories with fellow travelers, listen to local folklore from our hosts, sip on mountain chai, and let the quiet magic of the mountains settle deep into your bones.",
    image: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=900&q=80",
    details: ["Duration: Evening", "Season: Year-round", "Included in stay"],
    color: "from-earth-600 to-earth-900",
    icon: "🔥",
  },
  {
    id: 4,
    title: "Organic Farm-to-Table",
    subtitle: "Culinary Experience",
    description:
      "Every meal at Samatha Stay is a cultural event. Our kitchen celebrates Kumaoni cuisine — wholesome, nourishing, and prepared with ingredients sourced from local farms and forest. Seasonal vegetables, lentil preparations, and traditional breads that you won't find anywhere else.",
    image: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=900&q=80",
    details: ["3 meals daily", "Vegetarian-forward", "Local organic ingredients"],
    color: "from-amber-600 to-orange-900",
    icon: "🍽️",
  },
  {
    id: 5,
    title: "Birthi Falls",
    subtitle: "Natural Wonder",
    description:
      "Located about 35km from Munsiyari, Birthi Falls is one of Uttarakhand's most spectacular waterfalls, dropping nearly 400 feet through dense forest. We'll arrange your visit to this natural wonder, including a picnic lunch by the falls if you wish.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
    details: ["Distance: 35 km", "Duration: Half-day", "Transport arranged"],
    color: "from-teal-600 to-cyan-900",
    icon: "💧",
  },
  {
    id: 6,
    title: "Stargazing Nights",
    subtitle: "Astronomy",
    description:
      "Munsiyari's high altitude and distance from city lights makes it one of the best stargazing destinations in India. On clear nights, the Milky Way is visible with the naked eye. We'll guide you through the constellations and share the stories woven into Kumaoni sky-lore.",
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=80",
    details: ["Duration: 1–2 hours", "Season: Oct–Mar best", "Guided"],
    color: "from-indigo-700 to-purple-900",
    icon: "⭐",
  },
];

export default function ExperiencesPage() {
  return (
    <div className="bg-earth-50 dark:bg-stone-950 min-h-screen">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end pb-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600&q=80"
          alt="Mountain experience"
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
            What Awaits You
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-semibold text-white leading-none"
            style={{ fontFamily: "var(--font-cormorant, serif)" }}
          >
            Experiences
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
            At Samatha Stay, we believe the best experiences happen when you slow down. Every activity is designed to deepen your connection with the mountains, the culture, and yourself.
          </p>
        </AnimatedSection>
      </section>

      {/* Experience Cards */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {mainExperiences.map((exp, i) => (
            <AnimatedSection key={exp.id} delay={0.1}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-xl shadow-stone-200/50 dark:shadow-none lg:h-[460px] ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-56 lg:h-full">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-40`} />
                  <div className="absolute bottom-6 left-6">
                    <span className="text-5xl">{exp.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white dark:bg-stone-900 p-8 md:p-12 flex flex-col justify-center overflow-hidden">
                  <p className="text-xs uppercase tracking-widest text-earth-500 dark:text-earth-400 mb-2">
                    {exp.subtitle}
                  </p>
                  <h2
                    className="text-3xl md:text-4xl font-display font-semibold text-stone-900 dark:text-stone-50 mb-4"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    {exp.title}
                  </h2>
                  <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-6 line-clamp-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {exp.details.map((d) => (
                      <span
                        key={d}
                        className="text-xs text-stone-600 dark:text-stone-400 bg-earth-50 dark:bg-stone-800 border border-earth-100 dark:border-stone-700 px-3 py-1.5 rounded-full"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
            alt="Mountains"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-display font-semibold text-white mb-4"
              style={{ fontFamily: "var(--font-cormorant, serif)" }}
            >
              Ready to Experience
              <span className="italic text-earth-200"> the Mountains?</span>
            </h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              All experiences are customizable and can be arranged for your specific travel dates and group size.
            </p>
            <motion.a
              href="https://wa.me/919910135320?text=Hi! I would like to plan a stay and experiences at Samatha Stay."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-medium text-sm transition-all shadow-lg"
            >
              <span>💬</span> Plan via WhatsApp
            </motion.a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
