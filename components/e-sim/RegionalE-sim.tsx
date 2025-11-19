
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe2 } from "lucide-react";

const Regional = () => {
  const regions = [
  {
    name: "Europe",
    countries: "45+ Countries",
    plans: [
      { data: "1GB", days: "7 Days", price: "5,100 FCFA" },  // $8.50
      { data: "3GB", days: "15 Days", price: "11,100 FCFA" }, // $18.50
      { data: "5GB", days: "30 Days", price: "17,100 FCFA" }, // $28.50
    ],
  },
  {
    name: "Asia",
    countries: "30+ Countries",
    plans: [
      { data: "2GB", days: "7 Days", price: "7,500 FCFA" },  // $12.50
      { data: "5GB", days: "15 Days", price: "14,700 FCFA" }, // $24.50
      { data: "10GB", days: "30 Days", price: "25,500 FCFA" }, // $42.50
    ],
  },
  {
    name: "Americas",
    countries: "25+ Countries",
    plans: [
      { data: "1GB", days: "7 Days", price: "6,300 FCFA" },  // $10.50
      { data: "3GB", days: "15 Days", price: "13,500 FCFA" }, // $22.50
      { data: "5GB", days: "30 Days", price: "21,300 FCFA" }, // $35.50
    ],
  },
  {
    name: "Global",
    countries: "150+ Countries",
    plans: [
      { data: "1GB", days: "7 Days", price: "9,300 FCFA" },  // $15.50
      { data: "3GB", days: "15 Days", price: "19,500 FCFA" }, // $32.50
      { data: "10GB", days: "30 Days", price: "39,300 FCFA" }, // $65.50
    ],
  },
];


  return (
    
      <main className="flex-1">
        <section className="bg-gradient-to-b from-accent to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-center">
              Regional eSIM Plans
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Travel across multiple countries with our regional data plans
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {regions.map((region, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-1">
                        {region.name}
                      </h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Globe2 className="h-4 w-4 mr-1" />
                        {region.countries}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {region.plans.map((plan, planIndex) => (
                      <div
                        key={planIndex}
                        className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-accent transition-colors"
                      >
                        <div>
                          <div className="font-semibold text-foreground">
                            {plan.data}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {plan.days}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-primary">
                            {plan.price}
                          </div>
                          <Button size="sm" className="mt-2">
                            Select
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
  );
};

export default Regional;
