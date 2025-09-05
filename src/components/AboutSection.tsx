import { Heart, Award, Clock } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every dessert is crafted with passion and attention to detail"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "We use only the finest ingredients sourced from trusted suppliers"
    },
    {
      icon: Clock,
      title: "Fresh Daily",
      description: "Our products are baked fresh every day for the best taste"
    }
  ];

  return (
    <section id="about" className="py-20 bg-bakery-cream">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-bakery-brown mb-4">
            Why Choose Bella Bakes?
          </h2>
          <p className="text-lg text-bakery-cream-foreground max-w-2xl mx-auto">
            We believe in creating moments of joy through exceptional desserts. Our commitment to quality and craftsmanship sets us apart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-bakery-brown mb-3">
                {feature.title}
              </h3>
              <p className="text-bakery-cream-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;