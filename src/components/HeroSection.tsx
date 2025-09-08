
import { H1, Lead } from "./ui/typography";
import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="flex items-center bg-background py-24 sm:py-32"
    >
      <div className="container">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div className="text-center md:text-left">
            <H1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-bakery-brown text-right">
              Where Every Bite Tells a Sweet Story
            </H1>
            <Lead className="mt-6 text-lg sm:text-xl">
              Indulge in handcrafted desserts made with love. From rich chocolate
              cakes to delicate cheesecakes, each bite is a moment of pure
              happiness.
            </Lead>
            <div className="mt-8 flex justify-center md:justify-start gap-4">
                <Button size="lg">Shop Now</Button>
                <Button size="lg" variant="outline">Our Story</Button>
            </div>
          </div>
          <div className="flex justify-center">
            <img src="/src/assets/hero-cake.jpg" alt="Delicious Cake" className="rounded-xl shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
