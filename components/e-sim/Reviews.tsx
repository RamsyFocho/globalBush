import { ReviewCard } from "./ReviewCard";
import { Star } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      location: "United States",
      rating: 5,
      review:
        "Absolutely amazing service! I traveled to Japan and had instant connectivity as soon as I landed. The setup was incredibly easy and the data speeds were excellent throughout my trip.",
      date: "2 weeks ago",
    },
    {
      name: "Michael Chen",
      location: "Singapore",
      rating: 5,
      review:
        "Used this eSIM for my Europe trip covering 5 countries. No issues at all, seamless connectivity everywhere. Much cheaper than international roaming!",
      date: "1 month ago",
    },
    {
      name: "Emma Williams",
      location: "Australia",
      rating: 4,
      review:
        "Great service overall. Had a small issue with activation initially but customer support was very responsive and helped me resolve it quickly. Data speeds were good throughout my trip to Thailand.",
      date: "3 weeks ago",
    },
    {
      name: "David Martinez",
      location: "Spain",
      rating: 5,
      review:
        "Been using eTravelSIM for all my business trips. It's reliable, affordable, and saves me the hassle of buying local SIMs. The app is user-friendly and makes managing data super easy.",
      date: "1 week ago",
    },
    {
      name: "Lisa Anderson",
      location: "Canada",
      rating: 5,
      review:
        "Perfect for travelers! Used it during my South America backpacking trip. Coverage was excellent even in remote areas. Highly recommend to anyone who travels frequently.",
      date: "2 months ago",
    },
    {
      name: "James Wilson",
      location: "United Kingdom",
      rating: 4,
      review:
        "Very convenient service. Installation was straightforward and connectivity was reliable. Only wish there were more affordable options for longer stays.",
      date: "3 weeks ago",
    },
  ];

  const stats = [
    { value: "4.8", label: "Average Rating" },
    { value: "6,940+", label: "Reviews" },
    { value: "150+", label: "Countries" },
    { value: "98%", label: "Satisfaction" },
  ];

  return (
    
      
      <main className="flex-1">
        <section className="bg-gradient-to-b from-accent to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-center">
              Customer Reviews
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              See what our customers say about their experience with eTravelSIM
            </p>

            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex items-center">
                <Star className="h-6 w-6 fill-primary text-primary" />
                <Star className="h-6 w-6 fill-primary text-primary" />
                <Star className="h-6 w-6 fill-primary text-primary" />
                <Star className="h-6 w-6 fill-primary text-primary" />
                <Star className="h-6 w-6 fill-primary text-primary" />
              </div>
              <span className="text-2xl font-bold text-foreground">4.8</span>
              <span className="text-muted-foreground">out of 5</span>
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <ReviewCard key={index} {...review} />
              ))}
            </div>
          </div>
        </section>
      </main>
    
  );
};

export default Reviews;
