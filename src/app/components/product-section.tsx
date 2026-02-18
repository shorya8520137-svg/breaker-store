import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Classic Glazed Donut",
    description: "Signature soft & fluffy glaze",
    price: "₹120",
    image: "https://images.unsplash.com/photo-1529685594910-3b12ce0b9120?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGF6ZWQlMjBkb251dHMlMjBzdGFjayUyMGJha2VyeXxlbnwxfHx8fDE3NzE0MzU0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Belgian Chocolate Donut",
    description: "Rich dark chocolate coating",
    price: "₹180",
    image: "https://images.unsplash.com/photo-1647888788780-a93b8c1499aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkb251dHMlMjBsdXh1cnklMjBkZXNzZXJ0fGVufDF8fHx8MTc3MTQzNTQwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Rainbow Sprinkle Donut",
    description: "Colorful & delightful treat",
    price: "₹150",
    image: "https://images.unsplash.com/photo-1670307335965-02cd42292094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb251dCUyMHNwcmlua2xlcyUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTQzNTQwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Gourmet Assorted Box",
    description: "Six premium donut varieties",
    price: "₹850",
    image: "https://images.unsplash.com/photo-1622801076429-c40b28161123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZG9udXRzJTIwY29sb3JmdWwlMjBnbGF6ZXxlbnwxfHx8fDE3NzE0MzU0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    name: "Mini Donut Holes",
    description: "Bite-sized perfection (12 pcs)",
    price: "₹250",
    image: "https://images.unsplash.com/photo-1763004818721-e5868ca1b32b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb251dCUyMGhvbGVzJTIwbWluaSUyMGRvbnV0c3xlbnwxfHx8fDE3NzE0MzU0MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    name: "Cream Filled Donut",
    description: "Fluffy with custard cream",
    price: "₹160",
    image: "https://images.unsplash.com/photo-1767939409311-fa76713560cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxsZWQlMjBkb251dHMlMjBjcmVhbSUyMGRlc3NlcnR8ZW58MXx8fHwxNzcxNDM1NDA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        whileHover={{ y: -12 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative overflow-hidden rounded-sm bg-white shadow-lg"
      >
        {/* Image Container */}
        <div className="relative h-80 overflow-hidden">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.6 }}
          />

          {/* Glossy overlay effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%", y: "-100%" }}
            animate={isHovered ? { x: "100%", y: "100%" } : { x: "-100%", y: "-100%" }}
            transition={{ duration: 0.8 }}
          />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-[#2A1810]/40 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={
                isHovered
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.8, opacity: 0 }
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-[#B8935E] text-[#FAF7F2] rounded-sm flex items-center gap-2 shadow-xl"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </motion.button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="p-6 relative">
          <h3 className="text-2xl mb-2 text-[#2A1810]" style={{ fontFamily: "'Playfair Display', serif" }}>
            {product.name}
          </h3>
          <p className="text-[#3E2A1F]/70 mb-4">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl text-[#B8935E]" style={{ fontFamily: "'Playfair Display', serif" }}>
              {product.price}
            </span>
            <motion.div
              className="w-12 h-12 rounded-full border-2 border-[#B8935E] flex items-center justify-center"
              whileHover={{ rotate: 90, borderColor: "#D4AF79" }}
              transition={{ duration: 0.3 }}
            >
              <ShoppingCart className="w-5 h-5 text-[#B8935E]" />
            </motion.div>
          </div>
        </div>

        {/* 3D Tilt Shadow Effect */}
        <motion.div
          className="absolute inset-0 -z-10 bg-[#B8935E]/20 rounded-sm blur-2xl"
          animate={
            isHovered
              ? { scale: 1.05, opacity: 0.5 }
              : { scale: 0.95, opacity: 0 }
          }
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
}

export function ProductSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-32 bg-[#FAF7F2]">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#B8935E] tracking-[0.3em] uppercase text-sm">
            Our Collection
          </span>
          <h2
            className="text-5xl md:text-6xl mt-4 text-[#2A1810]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Exquisite <span className="italic text-[#B8935E]">Creations</span>
          </h2>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}