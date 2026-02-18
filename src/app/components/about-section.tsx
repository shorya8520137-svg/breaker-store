import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-32 bg-[#E8DFD4] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#B8935E]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#C9A77C]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, scale: 0.95, filter: "blur(10px)" }
            }
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1716237388463-14fdbfc0ca5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBwYXN0cnklMjBjaGVmJTIwaGFuZHMlMjBkb3VnaHxlbnwxfHx8fDE3NzE0MzQ3MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Chef crafting pastry"
                className="w-full h-[600px] object-cover"
              />
              {/* Floating particles overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/60 rounded-full"
                    initial={{
                      x: Math.random() * 100 + "%",
                      y: "110%",
                    }}
                    animate={{
                      y: "-10%",
                    }}
                    transition={{
                      duration: Math.random() * 8 + 6,
                      repeat: Infinity,
                      ease: "linear",
                      delay: Math.random() * 3,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Decorative golden accent */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-4 border-[#B8935E] rounded-sm -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-4"
            >
              <span className="text-[#B8935E] tracking-[0.3em] uppercase text-sm">
                Our Story
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-5xl md:text-6xl mb-8 text-[#2A1810]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Where Art Meets
              <br />
              <span className="text-[#B8935E] italic">Donut Perfection</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="space-y-6 text-[#3E2A1F]/80"
            >
              <p className="text-lg leading-relaxed">
                For over two decades, our master bakers have been crafting
                exquisite donuts that blend traditional techniques with innovative
                artistry and premium ingredients.
              </p>

              <p className="text-lg leading-relaxed">
                Every morning before dawn, our team begins the meticulous
                process of hand-selecting the finest ingredients—organic flour,
                rich butter, Madagascar vanilla, and Belgian chocolate—creating
                donuts that are truly exceptional.
              </p>

              <p className="text-lg leading-relaxed">
                We believe that luxury lies in the details: the perfect rise of
                our dough, the glossy finish of our glazes, the delicate balance
                of sweetness and texture that makes each bite an unforgettable
                experience.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-12 flex items-center gap-8"
            >
              <div className="text-center">
                <div className="text-4xl text-[#B8935E] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  30+
                </div>
                <div className="text-sm text-[#3E2A1F]/60 tracking-wide">
                  Years Experience
                </div>
              </div>
              <div className="w-px h-16 bg-[#B8935E]/30" />
              <div className="text-center">
                <div className="text-4xl text-[#B8935E] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  100%
                </div>
                <div className="text-sm text-[#3E2A1F]/60 tracking-wide">
                  Handcrafted Daily
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}