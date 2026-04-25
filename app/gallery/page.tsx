"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=500&q=70",
    caption: "Panchachuli Peak Views",
    category: "Views",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=70",
    caption: "Himalayan Sunrise",
    category: "Views",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=70",
    caption: "Mountain Landscape",
    category: "Views",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=70",
    caption: "Best View Room",
    category: "Rooms",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=70",
    caption: "Deluxe Room Interior",
    category: "Rooms",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=500&q=70",
    caption: "Kumaoni Cuisine",
    category: "Food",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=500&q=70",
    caption: "Bonfire Evening",
    category: "Experiences",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&q=70",
    caption: "Mountain Trail",
    category: "Experiences",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500&q=70",
    caption: "Starry Night Sky",
    category: "Views",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&q=70",
    caption: "Birthi Waterfall",
    category: "Experiences",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&q=70",
    caption: "Cozy Room",
    category: "Rooms",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80",
    thumb: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=70",
    caption: "Village Life",
    category: "Culture",
    wide: false,
  },
];

const categories = ["All", "Views", "Rooms", "Experiences", "Food", "Culture"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const next = () => setLightbox((i) => (i !== null ? (i + 1) % filtered.length : null));

  return (
    <div className="bg-earth-50 dark:bg-stone-950 min-h-screen">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[300px] flex items-end pb-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1600&q=80"
          alt="Gallery"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/50 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-display font-semibold text-white leading-none"
            style={{ fontFamily: "var(--font-cormorant, serif)" }}
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/60 mt-2"
          >
            Munsiyari through our lens
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pt-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-earth-700 text-white shadow-lg"
                    : "bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-earth-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 pb-24"
          >
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  onClick={() => setLightbox(i)}
                  className="break-inside-avoid group cursor-pointer rounded-2xl overflow-hidden relative"
                >
                  <div className={`overflow-hidden ${img.wide ? "aspect-video" : "aspect-[3/4]"}`}>
                    <img
                      src={img.thumb}
                      alt={img.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white font-medium text-sm">{img.caption}</p>
                      <span className="text-xs text-white/60 bg-white/20 px-2 py-0.5 rounded-full mt-1 inline-block">
                        {img.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all z-10"
            >
              <X size={20} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all z-10"
            >
              <ChevronLeft size={24} />
            </button>
            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl max-h-[85vh] w-full mx-12 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightbox].src}
                alt={filtered[lightbox].caption}
                className="w-full h-full object-contain rounded-2xl"
              />
              <p className="text-center text-white/70 mt-4 text-sm">
                {filtered[lightbox].caption} · {lightbox + 1} / {filtered.length}
              </p>
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all z-10"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
