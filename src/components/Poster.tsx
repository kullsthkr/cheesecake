
import { Badge } from "@/components/ui/badge";
import posterImage from "@/assets/cheesecake.jpg";

const Poster = () => {
  return (
    <div className="bg-yellow-100 rounded-lg shadow-lg overflow-hidden md:col-span-2 lg:col-span-3">
      <div className="md:flex">
        <div className="md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-bakery-brown mb-4">Blueberry cheesecake</h2>
          <p className="text-muted-foreground mb-6">
            A luscious blueberry cheesecake with a buttery graham cracker crust, creamy and rich cheese filling, and a vibrant blueberry topping. Each bite blends velvety sweetness with a hint of tang, complemented by bursts of juicy berries, creating a perfect balance of flavor and texture for dessert lovers.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">dessert</Badge>
            <Badge variant="outline">buttery</Badge>
            <Badge variant="outline">tangy</Badge>
            <Badge variant="outline">creamy</Badge>
            <Badge variant="outline">cheesecake</Badge>
          </div>
        </div>
        <div className="md:w-1/2">
          <img src={posterImage} alt="Blueberry cheesecake" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default Poster;
