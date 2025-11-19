import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const HeroSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-2xl">
      <div className="relative">
        <Input
          type="text"
          placeholder="Where are you travelling to?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-14 pl-6 pr-32 text-base rounded-full border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-lg"
        />
        <Button
          type="submit"
          size="lg"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-10 px-2 md:px-6 bg-gradient-to-r from-primary to-primary-light hover:opacity-90 transition-opacity"
        >
          <Search className="h-4 w-4 mr-2" />
          <span className="hidden md:block">Search</span>
        </Button>
      </div>
    </form>
  );
};
