"use client";
import { HeroSearch } from "@/components/e-sim/HeroSearch";
import { Button } from "@/components/ui/button";
import { Star, Globe, Zap, Shield, Clock } from "lucide-react";
import heroBackground from "@/assets/hero-bg.jpg";
import parisImage from "@/assets/paris.jpg";
import tokyoImage from "@/assets/tokyo.jpg";
import newYorkImage from "@/assets/new-york.jpg";
import londonImage from "@/assets/london.jpg";
import dubaiImage from "@/assets/dubai.jpg";
import sydneyImage from "@/assets/sydney.jpg";
import { DestinationCard } from "@/components/e-sim/DestinationCard";
import FAQ from "@/components/e-sim/FAQ";
import RegionalE_sim from "@/components/e-sim/RegionalE-sim";
import Reviews from "@/components/e-sim/Reviews";

const E_SimPage = () => {
  const destinations = [
  {
    name: "France",
    region: "Europe",
    price: "2,700 FCFA",  // $4.50
    dataAmount: "1GB",
    validity: "7 Days",
    image: parisImage,
    popular: true,
  },
  {
    name: "Japan",
    region: "Asia",
    price: "3,900 FCFA",  // $6.50
    dataAmount: "2GB",
    validity: "7 Days",
    image: tokyoImage,
    popular: true,
  },
  {
    name: "United States",
    region: "North America",
    price: "5,100 FCFA",  // $8.50
    dataAmount: "3GB",
    validity: "7 Days",
    image: newYorkImage,
    popular: true,
  },
  {
    name: "United Kingdom",
    region: "Europe",
    price: "3,300 FCFA",  // $5.50
    dataAmount: "1GB",
    validity: "7 Days",
    image: londonImage,
  },
  {
    name: "UAE",
    region: "Middle East",
    price: "4,500 FCFA",  // $7.50
    dataAmount: "2GB",
    validity: "7 Days",
    image: dubaiImage,
  },
  {
    name: "Australia",
    region: "Oceania",
    price: "5,700 FCFA",  // $9.50
    dataAmount: "3GB",
    validity: "7 Days",
    image: sydneyImage,
  },
];


  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Instant Activation",
      description: "Get connected in under 2 minutes",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "150+ Countries",
      description: "Global coverage across all continents",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "No Roaming Fees",
      description: "Local rates wherever you travel",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "24/7 Support",
      description: "Always here to help you stay connected",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">      
      <main>
        <section 
          className="relative py-24 md:py-32 overflow-hidden"
          style={{
            backgroundImage: `url(${heroBackground.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background/95"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-8">
              <div className="inline-block mb-4 px-4 py-1 bg-accent rounded-full text-sm font-medium text-accent-foreground">
                INSTANT ESIM DATA • LOCAL NUMBERS • 150+ COUNTRIES • NO ROAMING FEES
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                Stay Connected Worldwide
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-2">
                Unlimited Data in 2 Minutes
              </p>
              <div className="flex items-center justify-center gap-2 mb-8">
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <Star className="h-5 w-5 fill-primary text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">4.8</span>
                <span className="text-sm text-muted-foreground">/ 5 based on 6.94K+ reviews</span>
              </div>
            </div>
            
            <div className="flex justify-center mb-8">
              <HeroSearch />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="min-w-[180px] ">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                  alt="Download on App Store" 
                  className="h-10"
                />
              </button>
              <button className="min-w-[180px] ">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                  alt="Get it on Google Play" 
                  className="h-10"
                />
              </button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Top-Selling eSIM Products
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose from our most popular destinations and stay connected wherever your journey takes you
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {destinations.map((destination, index) => (
                <DestinationCard key={index} {...destination} />
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" variant="outline">
                View All Destinations
              </Button>
            </div>
          </div>
        </section>
        <RegionalE_sim/>
        <FAQ/>
        <Reviews/>
      </main>

    </div>
  );
};

export default E_SimPage;
