import { Button } from "./ui/button";
import heroImage from "@/assets/hero-cake.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[80vh] bg-bakery-warm overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/20"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-bakery-brown/20"></div>
        <div className="absolute top-40 right-20 w-16 h-16 rounded-full bg-primary/30"></div>
      </div>

      <div className="container relative z-10 flex items-center min-h-[80vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-bakery-brown leading-tight">
                Our Delicious
                <span className="block text-primary">Creations</span>
              </h1>
              <p className="text-lg md:text-xl text-bakery-brown/80 max-w-2xl">
                Indulge in handcrafted desserts made with love. From rich chocolate cakes to delicate cheesecakes, 
                each bite is a moment of pure happiness.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Shop Now
              </Button>
              <Button variant="outline" size="lg" className="border-bakery-brown text-bakery-brown hover:bg-bakery-brown hover:text-bakery-brown-foreground">
                Our Story
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Delicious chocolate cake"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-bakery-brown/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;