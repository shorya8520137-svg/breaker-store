import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sophie Laurent",
    role: "Food Critic, Le Monde",
    content:
      "An absolute masterpiece of pastry artistry. Every bite transports you to the boulevards of Paris. The attention to detail is simply extraordinary.",
    rating: 5,
  },
  {
    id: 2,
    name: "James Mitchell",
    role: "Executive Chef",
    content:
      "I've traveled the world sampling the finest bakeries, and this stands among the very best. The croissants are transcendent—crispy, buttery perfection.",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Rossi",
    role: "Lifestyle Blogger",
    content:
      "Not just desserts, but edible art. The mirror glaze on their chocolate tarts is mesmerizing. A true luxury experience that's worth every moment.",
    rating: 5,
  },
];

export function TestimonialSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="py-32 bg-[#E8DFD4] relative overflow-hidden">
      {/* Decorative blur elements */}
      <div className="absolute top-40 left-20 w-96 h-96 bg-[#B8935E]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-[#C9A77C]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#B8935E] tracking-[0.3em] uppercase text-sm">
            Testimonials
          </span>
          <h2
            className="text-5xl md:text-6xl mt-4 text-[#2A1810]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our <span className="italic text-[#B8935E]">Guests Say</span>
          </h2>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-sm shadow-2xl p-12 md:p-16 relative overflow-hidden">
              {/* Decorative quote icon */}
              <div className="absolute top-8 left-8 text-[#B8935E]/20">
                <Quote className="w-20 h-20" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6 justify-center">
                    {[...Array(testimonials[currentIndex].rating)].map(
                      (_, i) => (
                        <motion.svg
                          key={i}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: i * 0.1, duration: 0.5 }}
                          className="w-6 h-6 fill-[#B8935E]"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </motion.svg>
                      )
                    )}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-xl md:text-2xl text-[#2A1810] mb-8 text-center leading-relaxed">
                    "{testimonials[currentIndex].content}"
                  </p>

                  {/* Author */}
                  <div className="text-center">
                    <div
                      className="text-2xl text-[#2A1810] mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-[#B8935E] text-sm tracking-wide">
                      {testimonials[currentIndex].role}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#B8935E]/5 to-transparent pointer-events-none" />
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-12">
              <motion.button
                whileHover={{ scale: 1.1, x: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full border-2 border-[#B8935E] flex items-center justify-center text-[#B8935E] hover:bg-[#B8935E] hover:text-white transition-colors duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-[#B8935E]"
                        : "w-2 bg-[#B8935E]/30"
                    }`}
                    whileHover={{ scale: 1.2 }}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1, x: 2 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full border-2 border-[#B8935E] flex items-center justify-center text-[#B8935E] hover:bg-[#B8935E] hover:text-white transition-colors duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
