
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import SmallJarBigCravings from "@/components/SmallJarBigCravings";
import MostPopular from "@/components/MostPopular";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <SmallJarBigCravings />
      <MostPopular />
      <section className="py-24 sm:py-32 bg-bakery-cream">
        <div className="container">
          <ProductGrid />
        </div>
      </section>
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Index;
