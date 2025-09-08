
import { FC } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MojitoCardProps {
  name: string;
  price: number;
  image: string;
}

const MojitoCard: FC<MojitoCardProps> = ({ name, price, image }) => {
  return (
    <Card className="bg-[#ddc3ac] border-none rounded-2xl text-center shadow-lg w-full">
      <CardHeader className="pt-8 pb-4">
        <CardTitle className="text-5xl font-serif text-[#6a4f4b]">{name}</CardTitle>
      </CardHeader>
      <CardContent className="relative flex justify-center items-center pb-8">
        <img src={image} alt={name} className="w-80 h-80 object-contain drop-shadow-lg" />
        <div className="absolute top-16 right-20 bg-[#8B4513] text-white py-2 px-6 rounded-md transform rotate-[15deg]">
          <span className="text-xl font-bold">{price}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default MojitoCard;
