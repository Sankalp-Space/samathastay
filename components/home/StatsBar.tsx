"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";

const stats = [
  { value: "3+", label: "Luxury Rooms" },
  { value: "2650m", label: "Altitude" },
  { value: "5+", label: "Experiences" },
  { value: "∞", label: "Mountain Views" },
];

export default function StatsBar() {
  return (
    <section className="py-12 bg-earth-700 dark:bg-earth-900">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p
                  className="text-4xl font-display font-semibold text-earth-100"
                  style={{ fontFamily: "var(--font-cormorant, serif)" }}
                >
                  {stat.value}
                </p>
                <p className="text-earth-300/70 text-xs uppercase tracking-widest mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
