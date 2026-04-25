"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { Wifi, Droplets, Eye, ShieldCheck } from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "Best View Room",
    description: "Wake up to the full panorama of the Panchachuli peaks. This signature room offers the most breathtaking mountain views at Samatha Stay.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    tag: "Most Popular",
    amenities: ["Mountain View", "Hot Water", "Free Wi-Fi", "Attached Bath"],
  },
  {
    id: 2,
    name: "Deluxe Room",
    description: "A spacious, beautifully appointed room with traditional Kumaoni décor touches, offering comfort and a glimpse of the surrounding peaks.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    tag: "Premium",
    amenities: ["Valley View", "Hot Water", "Free Wi-Fi", "Attached Bath"],
  },
  {
    id: 3,
    name: "Standard Room",
    description: "Cozy, clean, and thoughtfully designed — perfect for the traveler who values simplicity, comfort, and the true mountain experience.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    tag: "Best Value",
    amenities: ["Garden View", "Hot Water", "Free Wi-Fi", "Attached Bath"],
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  "Mountain View": <Eye size={12} />,
  "Valley View": <Eye size={12} />,
  "Garden View": <Eye size={12} />,
  "Hot Water": <Droplets size={12} />,
  "Free Wi-Fi": <Wifi size={12} />,
  "Attached Bath": <ShieldCheck size={12} />,
};

export default function FeaturedRooms() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white dark:bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Where You Sleep"
            title="Our Rooms"
            subtitle="Every room at Samatha Stay is a sanctuary — thoughtfully designed, locally inspired, and perfectly positioned to bring the Himalayas to your doorstep."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <AnimatedSection key={room.id} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="group rounded-3xl overflow-hidden bg-earth-50 dark:bg-stone-900 shadow-lg shadow-stone-200/60 dark:shadow-none border border-stone-100 dark:border-stone-800"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
                  <span className="absolute top-4 right-4 text-xs font-medium px-3 py-1 rounded-full bg-earth-600/90 text-white backdrop-blur-sm">
                    {room.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3
                    className="text-xl font-display font-semibold text-stone-900 dark:text-stone-50 mb-2"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    {room.name}
                  </h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed mb-4">
                    {room.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {room.amenities.map((a) => (
                      <span
                        key={a}
                        className="flex items-center gap-1.5 text-[11px] text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-full"
                      >
                        {amenityIcons[a]}
                        {a}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/rooms"
                    className="text-sm font-medium text-earth-700 dark:text-earth-400 hover:text-earth-900 dark:hover:text-earth-200 flex items-center gap-1 group/link"
                  >
                    View Details
                    <span className="transition-transform group-hover/link:translate-x-1">→</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-medium text-sm hover:opacity-90 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            View All Rooms
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
