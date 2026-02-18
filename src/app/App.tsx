import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { AboutSection } from "./components/about-section";
import { ProductSection } from "./components/product-section";
import { TestimonialSection } from "./components/testimonial-section";
import { Footer } from "./components/footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductSection />
        <TestimonialSection />
      </main>
      <Footer />
    </div>
  );
}
