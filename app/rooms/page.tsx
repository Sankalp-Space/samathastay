"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { Wifi, Droplets, Eye, Coffee, Utensils, ShieldCheck, Wind, Star } from "lucide-react";

const rooms = [
  {
    id: "best-view",
    name: "Best View Room",
    tagline: "The Panchachuli Panorama",
    description:
      "Our signature room, designed to deliver the most spectacular mountain views at Samatha Stay. Floor-level windows frame the entire Panchachuli range, turning every morning into a visual masterpiece. The room blends modern comfort with traditional Kumaoni aesthetics — warm textures, handcrafted décor, and a cozy sitting area.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80",
      "https://images.unsplash.com/photo-1614595755818-9e3eb86de69b?w=600&q=80",
    ],
    amenities: ["Panchachuli View", "Hot Water", "Free Wi-Fi", "Attached Bath", "Room Service", "Mountain Café"],
    tag: "Most Popular",
    tagColor: "bg-earth-600",
    maxGuests: 2,
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    tagline: "The Valley Retreat",
    description:
      "A spacious and elegantly appointed room with traditional Kumaoni décor touches and partial mountain views. The Deluxe Room offers a perfect blend of comfort and authenticity — ideal for those who want that extra bit of luxury without compromising on the genuine mountain experience.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80",
    ],
    amenities: ["Valley View", "Hot Water", "Free Wi-Fi", "Attached Bath", "Room Service", "Mountain Café"],
    tag: "Premium",
    tagColor: "bg-stone-700",
    maxGuests: 3,
  },
  {
    id: "economy",
    name: "Economy Room",
    tagline: "Cozy Mountain Comfort",
    description:
      "Simple, clean, and thoughtfully designed — the Economy Room gives you everything you need for a comfortable mountain stay without frills. Ideal for solo travelers and backpackers who know what truly matters: fresh air, good food, and the sound of the mountains.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=600&q=80",
    ],
    amenities: ["Garden View", "Hot Water", "Free Wi-Fi", "Attached Bath", "Shared Lounge"],
    tag: "Best Value",
    tagColor: "bg-forest-700",
    maxGuests: 2,
  },
  {
    id: "standard",
    name: "Standard Room",
    tagline: "The Simple Retreat",
    description:
      "A warm and welcoming room that captures the essence of Samatha Stay's philosophy — simplicity is the ultimate luxury. Clean interiors, comfortable beds, hot water, and the peaceful sounds of the mountains outside your window.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=600&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80",
    ],
    amenities: ["Mountain Air", "Hot Water", "Free Wi-Fi", "Attached Bath"],
    tag: "Classic",
    tagColor: "bg-earth-800",
    maxGuests: 2,
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  "Panchachuli View": <Eye size={14} />,
  "Valley View": <Eye size={14} />,
  "Garden View": <Eye size={14} />,
  "Mountain Air": <Wind size={14} />,
  "Hot Water": <Droplets size={14} />,
  "Free Wi-Fi": <Wifi size={14} />,
  "Attached Bath": <ShieldCheck size={14} />,
  "Room Service": <Coffee size={14} />,
  "Mountain Café": <Utensils size={14} />,
  "Shared Lounge": <Star size={14} />,
};

export default function RoomsPage() {
  const [activeRoom, setActiveRoom] = useState<string | null>(null);

  return (
    <div className="bg-earth-50 dark:bg-stone-950 min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[360px] flex items-end pb-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=80"
          alt="Room at Samatha Stay"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/50 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.3em] text-earth-300 mb-3"
          >
            Where You Sleep
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-semibold text-white leading-none"
            style={{ fontFamily: "var(--font-cormorant, serif)" }}
          >
            Rooms &amp; Stay
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
            Every room at Samatha Stay is a sanctuary — thoughtfully designed with clean interiors, mountain-facing windows, traditional touches, and all the amenities you need for a peaceful Himalayan retreat.
          </p>
        </AnimatedSection>
      </section>

      {/* Room Cards */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          {rooms.map((room, i) => (
            <AnimatedSection key={room.id} delay={i * 0.1}>
              <div
                className={`group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-white dark:bg-stone-900 shadow-xl shadow-stone-200/50 dark:shadow-none border border-stone-100 dark:border-stone-800 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-video lg:aspect-auto min-h-[300px]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className={`absolute top-5 left-5 text-xs font-medium px-3 py-1.5 rounded-full ${room.tagColor} text-white`}>
                    {room.tag}
                  </span>
                </div>

                {/* Info */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <p className="text-xs uppercase tracking-widest text-earth-500 dark:text-earth-400 mb-2">
                    {room.tagline}
                  </p>
                  <h2
                    className="text-3xl md:text-4xl font-display font-semibold text-stone-900 dark:text-stone-50 mb-4"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    {room.name}
                  </h2>
                  <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-6 text-sm">
                    {room.description}
                  </p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities.map((a) => (
                      <span
                        key={a}
                        className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-400 bg-earth-50 dark:bg-stone-800 border border-earth-100 dark:border-stone-700 px-3 py-1.5 rounded-full"
                      >
                        {amenityIcons[a]}
                        {a}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-stone-400 mb-8">
                    <Star size={12} className="text-earth-500" />
                    <span>Up to {room.maxGuests} guests</span>
                  </div>

                  <div className="flex gap-3">
                    <motion.a
                      href="https://wa.me/919910135320?text=Hi! I would like to enquire about the booking."
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex-1 text-center px-5 py-3 bg-green-600 hover:bg-green-500 text-white rounded-full text-sm font-medium transition-all"
                    >
                      Book via WhatsApp
                    </motion.a>
                    <Link
                      href="/contact"
                      className="flex-1 text-center px-5 py-3 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full text-sm font-medium transition-all"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Common Amenities */}
      <section className="py-24 px-6 bg-white dark:bg-stone-900">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              eyebrow="In Every Room"
              title="All Included Amenities"
              subtitle="Everything you need for a comfortable mountain stay comes as standard"
            />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: "🔥", label: "Hot Water 24/7" },
                { icon: "📶", label: "Free Wi-Fi" },
                { icon: "🍽️", label: "Home-Cooked Meals" },
                { icon: "🔒", label: "24/7 Security" },
                { icon: "🚗", label: "Pickup/Drop Service" },
                { icon: "🧺", label: "Laundry Service" },
                { icon: "🗺️", label: "Local Tour Assistance" },
                { icon: "☕", label: "Mountain Café" },
              ].map((amenity) => (
                <div key={amenity.label} className="flex items-center gap-3 p-4 rounded-xl bg-earth-50 dark:bg-stone-800">
                  <span className="text-2xl">{amenity.icon}</span>
                  <span className="text-sm text-stone-700 dark:text-stone-300">{amenity.label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
