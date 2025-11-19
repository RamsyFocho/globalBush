import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface ReviewCardProps {
  name: string;
  location: string;
  rating: number;
  review: string;
  date: string;
}

export const ReviewCard = ({ name, location, rating, review, date }: ReviewCardProps) => {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">{location}</p>
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
          ))}
        </div>
      </div>
      <p className="text-sm text-foreground leading-relaxed mb-3">{review}</p>
      <p className="text-xs text-muted-foreground">{date}</p>
    </Card>
  );
};
