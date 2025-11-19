import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, TrendingUp } from "lucide-react";
import Image from "next/image";

interface DestinationCardProps {
  name: string;
  region: string;
  price: string;
  dataAmount: string;
  validity: string;
  image: string;
  popular?: boolean;
}

export const DestinationCard = ({
  name,
  region,
  price,
  dataAmount,
  validity,
  image,
  popular = false,
}: DestinationCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={500}
          height={500}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {popular && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            Popular
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-3 left-3 text-white">
          <h3 className="text-xl font-bold">{name}</h3>
          <div className="flex items-center text-sm mt-1 opacity-90">
            <MapPin className="h-3 w-3 mr-1" />
            {region}
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-2xl font-bold text-primary">{price}</div>
            <div className="text-sm text-muted-foreground mt-1">
              {dataAmount} • {validity}
            </div>
          </div>
        </div>
        <Button className="w-full bg-gradient-to-r from-primary to-primary-light hover:opacity-90 transition-opacity">
          View Plans
        </Button>
      </div>
    </Card>
  );
};
