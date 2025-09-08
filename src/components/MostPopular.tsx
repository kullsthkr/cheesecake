
import { FC } from "react";

const products = [
  {
    name: "Mango",
    price: "From ₹ 135.00",
    image: "https://images.unsplash.com/photo-1580910141253-0b60995856b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Blueberry Ice Cream Sandwich",
    price: "₹ 200.00",
    image: "https://images.unsplash.com/photo-1580910141253-0b60995856b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Malai Kulfi",
    price: "₹ 117.00",
    image: "https://images.unsplash.com/photo-1580910141253-0b60995856b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "New York Style Cheesecake",
    price: "₹ 340.00",
    image: "https://images.unsplash.com/photo-1580910141253-0b60995856b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const MostPopular: FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-6">
          Most Popular
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="text-center">
              <img src={product.image} alt={product.name} className="w-full h-auto object-cover mb-4" />
              <h3 className="text-xl font-bold">{product.name}</h3>
              <p className="text-muted-foreground">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MostPopular;
