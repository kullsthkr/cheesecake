
import { FC } from "react";
import { Badge } from "@/components/ui/badge";

interface PosterProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
}

const Poster: FC<PosterProps> = ({ title, description, tags, image }) => {
  return (
    <div className="bg-yellow-100 rounded-lg shadow-lg overflow-hidden md:col-span-2 lg:col-span-3">
      <div className="md:flex">
        <div className="md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-bakery-brown mb-4">{title}</h2>
          <p className="text-muted-foreground mb-6">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <div className="md:w-1/2">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default Poster;
