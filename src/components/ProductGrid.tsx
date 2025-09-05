import ProductCard from "./ProductCard";
import Poster from "./Poster";
import MojitoCard from "./MojitoCard";
import chocolateCupcake from "@/assets/chocolate-cupcake.jpg";
import cheesecake from "@/assets/cheesecake.jpg";
import tiramisu from "@/assets/tiramisu.jpg";

const ProductGrid = () => {
  const products = [
    {
      id: "1",
      name: "Chocolate Mousse Cupcake",
      price: 150,
      originalPrice: 180,
      rating: 4.8,
      image: chocolateCupcake,
      isCustomizable: true,
    },
    {
      id: "2",
      name: "Blueberry Cheesecake",
      price: 320,
      rating: 4.9,
      image: cheesecake,
      isCustomizable: true,
    },
    {
      id: "3",
      name: "Classic Tiramisu",
      price: 280,
      rating: 4.7,
      image: tiramisu,
      isCustomizable: false,
    },
    {
      id: "4",
      name: "Red Velvet Cupcake",
      price: 165,
      rating: 4.6,
      image: chocolateCupcake,
      isCustomizable: true,
    },
    {
      id: "5",
      name: "Strawberry Cheesecake",
      price: 340,
      originalPrice: 380,
      rating: 4.9,
      image: cheesecake,
      isCustomizable: true,
    },
    {
      id: "6",
      name: "Coffee Tiramisu",
      price: 300,
      rating: 4.8,
      image: tiramisu,
      isCustomizable: false,
    },
  ];

  const firstRowProducts = products.slice(0, 3);
  const secondRowProducts = products.slice(3);

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-bakery-brown mb-4">
            Our Sweet Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of artisanal desserts, each crafted with premium ingredients and boundless creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {firstRowProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
          <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Poster />
              <MojitoCard />
              <MojitoCard />
              <MojitoCard />
          </div>
          {secondRowProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-primary hover:text-primary/80 font-medium text-lg transition-colors">
            View All Products →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
