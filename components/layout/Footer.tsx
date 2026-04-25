import Link from "next/link";
import { Mountain, Mail, Phone, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-earth-500 to-forest-600 flex items-center justify-center">
                <Mountain size={18} className="text-white" />
              </div>
              <div>
                <p className="font-display text-xl text-white font-semibold">Samatha Stay</p>
                <p className="text-[10px] uppercase tracking-widest text-white/40">शांत • सरल • सुंदर</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-white/50">
              A peaceful Himalayan homestay in Munsiyari, where the mountains become your morning view and simplicity becomes luxury.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/samathastay"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-earth-400 hover:text-earth-400 transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://wa.me/919910135320"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-forest-400 hover:text-forest-400 transition-all text-xs font-bold"
              >
                WA
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Explore</p>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/about", label: "About Us" },
                { href: "/rooms", label: "Rooms & Stay" },
                { href: "/experiences", label: "Experiences" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-earth-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Contact</p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 items-start">
                <MapPin size={14} className="text-earth-400 mt-0.5 shrink-0" />
                <span>Shank Dhura, Sarmoli, Munsiyari, Uttarakhand 262554</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone size={14} className="text-earth-400 shrink-0" />
                <a href="tel:+919910135320" className="hover:text-white transition-colors">
                  +91 9910135320
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail size={14} className="text-earth-400 shrink-0" />
                <a href="mailto:samathastay@gmail.com" className="hover:text-white transition-colors">
                  samathastay@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© 2024 Samatha Stay. All rights reserved.</p>
          <p>Designed with love for the mountains</p>
        </div>
      </div>
    </footer>
  );
}
