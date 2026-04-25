"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function CTABanner() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="Himalayan mountains"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <AnimatedSection>
          <p className="text-xs uppercase tracking-[0.3em] text-earth-300 mb-4 font-medium">
            Your Mountain Home Awaits
          </p>
          <h2
            className="text-4xl md:text-6xl font-display font-semibold mb-6 leading-tight"
            style={{ fontFamily: "var(--font-cormorant, serif)" }}
          >
            Begin Your Himalayan
            <br />
            <span className="italic text-earth-200">Journey Today</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Inauguration special discounts available. Book directly and experience the warmth of Samatha Stay.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://wa.me/919910135320?text=Hello! I would like to book a stay at Samatha Stay."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <span className="text-lg">💬</span>
              Book via WhatsApp
            </motion.a>
            <Link
              href="/contact"
              className="px-8 py-4 glass hover:bg-white/20 text-white rounded-full font-medium text-sm transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
