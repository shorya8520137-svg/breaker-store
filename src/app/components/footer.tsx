import { motion } from "motion/react";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-[#2A1810] text-[#FAF7F2] pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-12 h-12 rounded-full border-2 border-[#B8935E] flex items-center justify-center">
                  <span
                    className="text-[#D4AF79] text-2xl"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    D
                  </span>
                </div>
                <div
                  className="text-2xl text-[#FAF7F2]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Divine Donuts
                </div>
              </div>
              <p className="text-[#E8DFD4]/80 leading-relaxed">
                Crafting extraordinary donuts with passion, tradition, and
                artistry since 2004.
              </p>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-lg mb-6 text-[#B8935E]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {["About Us", "Our Products", "Catering", "Press", "Careers"].map(
                  (link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-[#E8DFD4]/80 hover:text-[#B8935E] transition-colors duration-300 inline-block relative group"
                        whileHover={{ x: 5 }}
                      >
                        <span>{link}</span>
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-[#B8935E] group-hover:w-full transition-all duration-300" />
                      </motion.a>
                    </li>
                  )
                )}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg mb-6 text-[#B8935E]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Visit Us
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B8935E] mt-1 flex-shrink-0" />
                  <span className="text-[#E8DFD4]/80">
                    123 Boulevard Saint-Germain
                    <br />
                    Paris, France 75006
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#B8935E] flex-shrink-0" />
                  <span className="text-[#E8DFD4]/80">+33 1 42 22 13 09</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#B8935E] flex-shrink-0" />
                  <span className="text-[#E8DFD4]/80">hello@lapatisserie.com</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Hours & Social */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-lg mb-6 text-[#B8935E]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Opening Hours
              </h3>
              <ul className="space-y-2 text-[#E8DFD4]/80 mb-8">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>7:00 - 19:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>8:00 - 20:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>8:00 - 17:00</span>
                </li>
              </ul>

              {/* Social Icons */}
              <div className="flex gap-4">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-[#B8935E]/30 flex items-center justify-center text-[#B8935E] hover:bg-[#B8935E] hover:text-[#2A1810] transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-[#B8935E]/20 pt-12 mb-12"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl mb-4 text-[#B8935E]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Join Our Newsletter
            </h3>
            <p className="text-[#E8DFD4]/80 mb-6">
              Subscribe to receive exclusive offers and updates about our latest creations.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-[#3E2A1F] border border-[#B8935E]/30 rounded-sm text-[#FAF7F2] placeholder:text-[#E8DFD4]/50 focus:outline-none focus:border-[#B8935E] transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-[#B8935E] text-[#FAF7F2] rounded-sm hover:bg-[#D4AF79] transition-colors duration-300"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-[#B8935E]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#E8DFD4]/60"
        >
          <p>© 2026 La Pâtisserie. All rights reserved.</p>
          <div className="flex gap-6">
            <motion.a
              href="#"
              className="hover:text-[#B8935E] transition-colors"
              whileHover={{ y: -2 }}
            >
              Privacy Policy
            </motion.a>
            <motion.a
              href="#"
              className="hover:text-[#B8935E] transition-colors"
              whileHover={{ y: -2 }}
            >
              Terms of Service
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}