import { motion, useScroll, useTransform } from "motion/react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(42, 24, 16, 0)", "rgba(42, 24, 16, 0.95)"]
  );

  const backdropBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(10px)"]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      style={{ backgroundColor, backdropFilter: backdropBlur }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2"
          >
            <div className="relative">
              <motion.div
                className="w-10 h-10 rounded-full border-2 border-[#B8935E] flex items-center justify-center"
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.6 }}
              >
                <span
                  className="text-[#D4AF79] text-xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  D
                </span>
              </motion.div>
            </div>
            <div>
              <div
                className="text-xl text-[#FAF7F2]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Divine Donuts
              </div>
            </div>
          </motion.a>

          {/* Desktop Menu */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:flex items-center gap-12"
          >
            {["Home", "About", "Products", "Contact"].map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#FAF7F2] relative group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <span className="tracking-wider">{item}</span>
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B8935E] group-hover:w-full transition-all duration-300"
                />
              </motion.a>
            ))}
          </motion.div>

          {/* Cart & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2"
            >
              <ShoppingBag className="w-6 h-6 text-[#FAF7F2]" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#B8935E] text-[#FAF7F2] rounded-full flex items-center justify-center text-xs">
                0
              </span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[#FAF7F2]"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMobileMenuOpen ? "auto" : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-6 space-y-4">
            {["Home", "About", "Products", "Contact"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-[#FAF7F2] py-2 border-b border-[#B8935E]/20"
                whileHover={{ x: 10 }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}