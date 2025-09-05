import { Star, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { H3 } from "./ui/typography";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  isCustomizable?: boolean;
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  originalPrice, 
  rating, 
  image, 
  isCustomizable = false 
}: ProductCardProps) => {
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? "fill-primary text-primary" 
            : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card border-border/50">
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Availability Badge - a 14px x 14px square with slightly rounded corners */}
          <div className="absolute top-3 right-3">
            <div className="w-3.5 h-3.5 bg-green-500 border-2 border-white shadow-sm" style={{ borderRadius: '4px' }}></div>
          </div>
          
          {/* Customizable Badge */}
          {isCustomizable && (
            <Badge className="absolute top-3 left-3 bg-bakery-brown text-bakery-brown-foreground">
              Customizable
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Title */}
          <H3 className="text-card-foreground group-hover:text-primary transition-colors">
            {name}
          </H3>

          {/* Rating */}
          <div className="flex items-center gap-1">
            {renderStars()}
            <span className="text-sm text-muted-foreground ml-1">({rating})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-bakery-brown">
              ₹{price.toLocaleString()}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button 
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              size="sm"
            >
              Buy Now
            </Button>
            <Button 
              variant="outline"
              className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              size="sm"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;