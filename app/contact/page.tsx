"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Phone, Mail, MapPin, Instagram, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dates: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello! I'd like to enquire about a stay at Samatha Stay.%0A%0AName: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0ADates: ${form.dates}%0AGuests: ${form.guests}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919910135320?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="bg-earth-50 dark:bg-stone-950 min-h-screen">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] flex items-end pb-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1600&q=80"
          alt="Munsiyari contact"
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
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/60 mt-2"
          >
            We'd love to welcome you to Samatha Stay
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left: Info */}
            <AnimatedSection direction="left" className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <p className="text-xs uppercase tracking-widest text-earth-600 dark:text-earth-400 mb-2">
                    Find Us
                  </p>
                  <h2
                    className="text-3xl font-display font-semibold text-stone-900 dark:text-stone-50 mb-6"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    Contact &amp; Directions
                  </h2>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  <a
                    href="tel:+919910135320"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 hover:border-earth-300 dark:hover:border-earth-700 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-earth-100 dark:bg-earth-900/50 flex items-center justify-center text-earth-700 dark:text-earth-400 group-hover:bg-earth-600 group-hover:text-white transition-all shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-500 mb-0.5">Call or WhatsApp</p>
                      <p className="text-stone-900 dark:text-stone-100 font-medium">+91 9910135320</p>
                    </div>
                  </a>

                  <a
                    href="mailto:samathastay@gmail.com"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 hover:border-earth-300 dark:hover:border-earth-700 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-earth-100 dark:bg-earth-900/50 flex items-center justify-center text-earth-700 dark:text-earth-400 group-hover:bg-earth-600 group-hover:text-white transition-all shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-500 mb-0.5">Email Us</p>
                      <p className="text-stone-900 dark:text-stone-100 font-medium">samathastay@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-earth-100 dark:bg-earth-900/50 flex items-center justify-center text-earth-700 dark:text-earth-400 shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-500 mb-0.5">Address</p>
                      <p className="text-stone-900 dark:text-stone-100 font-medium text-sm leading-relaxed">
                        Shank Dhura, Sarmoli,<br />
                        Munsiyari, Uttarakhand 262554
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://instagram.com/samathastay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 hover:border-pink-300 dark:hover:border-pink-700 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-900/20 flex items-center justify-center text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-all shrink-0">
                      <Instagram size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-500 mb-0.5">Instagram</p>
                      <p className="text-stone-900 dark:text-stone-100 font-medium">@samathastay</p>
                    </div>
                  </a>
                </div>

                {/* WhatsApp CTA */}
                <motion.a
                  href="https://wa.me/919910135320?text=Hi! I would like to book a stay at Samatha Stay."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-3 w-full py-4 bg-green-600 hover:bg-green-500 text-white rounded-2xl font-medium text-sm transition-all shadow-lg"
                >
                  <span className="text-xl">💬</span>
                  Quick Book via WhatsApp
                </motion.a>

                {/* Booking Platforms */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
                    Also Available On
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["MakeMyTrip", "Goibibo", "Booking.com", "Agoda"].map((platform) => (
                      <span
                        key={platform}
                        className="text-xs bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 px-3 py-1.5 rounded-full"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Right: Form + Map */}
            <AnimatedSection direction="right" delay={0.2} className="lg:col-span-3">
              <div className="space-y-8">
                {/* Enquiry Form */}
                <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 shadow-xl shadow-stone-200/50 dark:shadow-none border border-stone-100 dark:border-stone-800">
                  <h3
                    className="text-2xl font-display font-semibold text-stone-900 dark:text-stone-50 mb-6"
                    style={{ fontFamily: "var(--font-cormorant, serif)" }}
                  >
                    Send an Enquiry
                  </h3>

                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-4">🙏</div>
                      <p className="text-lg font-display text-stone-900 dark:text-stone-100 mb-2"
                        style={{ fontFamily: "var(--font-cormorant, serif)" }}>
                        Thank you for reaching out!
                      </p>
                      <p className="text-stone-500 text-sm">
                        We've opened WhatsApp for you. We'll respond within a few hours.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 text-sm text-earth-600 hover:text-earth-800 underline"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your name"
                            className="w-full px-4 py-3 rounded-xl bg-earth-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:border-earth-400 dark:focus:border-earth-600 transition-colors placeholder:text-stone-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                            Email
                          </label>
                          <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            type="email"
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 rounded-xl bg-earth-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:border-earth-400 dark:focus:border-earth-600 transition-colors placeholder:text-stone-400"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                            Phone / WhatsApp *
                          </label>
                          <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full px-4 py-3 rounded-xl bg-earth-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:border-earth-400 dark:focus:border-earth-600 transition-colors placeholder:text-stone-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                            Number of Guests
                          </label>
                          <select
                            name="guests"
                            value={form.guests}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-earth-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:border-earth-400 dark:focus:border-earth-600 transition-colors"
                          >
                            <option value="">Select guests</option>
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5+">5+ Guests</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                          Check-in / Check-out Dates
                        </label>
                        <input
                          name="dates"
                          value={form.dates}
                          onChange={handleChange}
                          placeholder="e.g. 15 Dec – 18 Dec 2024"
                          className="w-full px-4 py-3 rounded-xl bg-earth-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:border-earth-400 dark:focus:border-earth-600 transition-colors placeholder:text-stone-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={3}
                          placeholder="Any specific requirements or questions..."
                          className="w-full px-4 py-3 rounded-xl bg-earth-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:border-earth-400 dark:focus:border-earth-600 transition-colors placeholder:text-stone-400 resize-none"
                        />
                      </div>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-earth-700 hover:bg-earth-600 text-white rounded-xl font-medium text-sm transition-all shadow-lg"
                      >
                        <Send size={16} />
                        Send Enquiry via WhatsApp
                      </motion.button>
                    </form>
                  )}
                </div>

                {/* Map */}
                <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-100 dark:border-stone-800 h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.123456789!2d80.2389!3d30.0669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a1a3c2d3e4f5a6%3A0xabcdef1234567890!2sSarmoli%2C+Munsiyari%2C+Uttarakhand!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Samatha Stay Location"
                  />
                </div>

                <div className="bg-earth-50 dark:bg-stone-900 rounded-2xl p-5 border border-earth-100 dark:border-stone-800">
                  <p className="text-xs uppercase tracking-widest text-earth-600 dark:text-earth-400 mb-2">
                    How to Reach
                  </p>
                  <div className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
                    <p><strong className="text-stone-800 dark:text-stone-200">By Air:</strong> Pantnagar Airport (250 km) → Drive to Munsiyari</p>
                    <p><strong className="text-stone-800 dark:text-stone-200">By Train:</strong> Kathgodam Station (212 km) → Taxi/Bus to Munsiyari</p>
                    <p><strong className="text-stone-800 dark:text-stone-200">By Road:</strong> NH9 via Almora or Pithoragarh. Samatha Stay is at Sarmoli village, Munsiyari.</p>
                    <p className="text-earth-600 dark:text-earth-400 pt-1">📍 We offer pickup/drop services from Munsiyari town.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
