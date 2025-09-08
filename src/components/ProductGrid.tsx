
import { FC } from "react";
import Poster from "./Poster";
import MojitoCard from "./MojitoCard";
import CheesecakeCard from "./CheesecakeCard";
import posterImage from "@/assets/cheesecake.jpg";
import mojitoImage from "@/assets/tiramisu.jpg";
import cheesecakeImage from "@/assets/cheesecake.jpg";

const ProductGrid: FC = () => {
  const posterData = {
    title: "Blueberry cheesecake",
    description:
      "A luscious blueberry cheesecake with a buttery graham cracker crust, creamy and rich cheese filling, and a vibrant blueberry topping. Each bite blends velvety sweetness with a hint of tang, complemented by bursts of juicy berries, creating a perfect balance of flavor and texture for dessert lovers.",
    tags: ["dessert", "buttery", "tangy", "creamy", "cheesecake"],
    image: posterImage,
  };

  const mojitoData = {
    name: "Mojito",
    price: 199,
    image: mojitoImage,
  };

  const cheesecakeData = [
    {
      name: "Candy Meadow Cupcake",
      price: 120.0,
      originalPrice: 150.0,
      rating: 4.5,
      reviews: "Corner Swan Klat",
      image: cheesecakeImage,
    },
    {
      name: "Candy Meadow Cupcake",
      price: 120.0,
      originalPrice: 150.0,
      rating: 4.5,
      reviews: "Corner Swan Klat",
      image: cheesecakeImage,
    },
    {
      name: "Candy Meadow Cupcake",
      price: 120.0,
      originalPrice: 150.0,
      rating: 4.5,
      reviews: "Corner Swan Klat",
      image: cheesecakeImage,
    },
    {
      name: "Candy Meadow Cupcake",
      price: 120.0,
      originalPrice: 150.0,
      rating: 4.5,
      reviews: "Corner Swan Klat",
      image: cheesecakeImage,
    },
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">Our Cheesecake</h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
        To craft a heavenly, creamy, homemade cheesecakes that blend quality, affordability, and joy-bringing a slice of happiness to every heart, one slice at a time.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-24 justify-items-center">
        {cheesecakeData.map((cheesecake, index) => (
          <CheesecakeCard key={index} {...cheesecake} />
        ))}
      </div>

      <div className="mb-24">
        <Poster {...posterData} />
      </div>
        
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 justify-items-center">
        <MojitoCard {...mojitoData} />
        <MojitoCard {...mojitoData} />
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
        {cheesecakeData.map((cheesecake, index) => (
          <CheesecakeCard key={index} {...cheesecake} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
