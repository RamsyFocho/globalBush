"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;
  price?: string;
  buttonText: string;
  link:string;
  variant?: "default" | "featured";
}

export const ServiceCard = ({
  title,
  description,
  icon: Icon,
  image,
  price,
  buttonText,
  link,
  variant = "default",
}: ServiceCardProps) => {
    const router = useRouter();
    const handleRedirect = (link:string) => {
     router.push(link);
    };
  return (
    <Card className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in ${
      variant === "featured" ? "bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20" : ""
    }`}>
      {image && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={image}
            alt={title}
            width={500}
          height={500}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className={`absolute top-4 right-4 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm ${
            variant === "featured" 
              ? "bg-primary/90" 
              : "bg-background/90"
          }`}>
            <Icon className={`h-6 w-6 ${
              variant === "featured" ? "text-white" : "text-primary"
            }`} />
          </div>
        </div>
      )}
      
      <div className="p-6">
        {!image && (
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${
            variant === "featured" 
              ? "bg-gradient-to-br from-primary to-primary-light" 
              : "bg-secondary"
          }`}>
            <Icon className={`h-7 w-7 ${
              variant === "featured" ? "text-white" : "text-primary"
            }`} />
          </div>
        )}
        
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4 min-h-[40px]">{description}</p>
        
        {price && (
          <div className="mb-4">
            <span className="text-xs text-muted-foreground">FROM</span>
            <div className="text-2xl font-bold text-primary">{price}</div>
          </div>
        )}
        
        <Button 
        onClick={()=>handleRedirect(link)}
          className="w-full bg-gradient-to-r from-primary to-primary-light hover:opacity-90 transition-all duration-300 hover:scale-105"
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  );
};
