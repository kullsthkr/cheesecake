
import { FC } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface CheesecakeCardProps {
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: string;
  image: string;
}

const CheesecakeCard: FC<CheesecakeCardProps> = ({
  name,
  price,
  originalPrice,
  rating,
  reviews,
  image,
}) => {
  return (
    <Card className="relative overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-105">
      <div className="absolute top-2 right-2 h-5 w-5 bg-green-500 rounded-full border-2 border-white" />
      <CardContent className="p-0 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-auto transition-transform duration-300 ease-in-out group-hover:scale-110 will-change-transform" 
        />
      </CardContent>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{name}</h3>
        <div className="flex items-center">
            <p className="text-lg font-bold text-primary mr-2">₹{price.toFixed(2)}</p>
            {originalPrice && <p className="text-sm text-muted-foreground line-through">₹{originalPrice.toFixed(2)}</p>}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
            <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
            <span>{rating}</span>
            <span className="mx-1">•</span>
            <span>{reviews}</span>
        </div>
      </div>
      <CardFooter className="p-4 pt-0">
        <div className="flex w-full gap-2">
            <Button className="w-full">Add To Cart</Button>
            <Button className="w-full" variant="outline">Buy Now</Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CheesecakeCard;
