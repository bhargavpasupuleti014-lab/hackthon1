import { Navbar, Footer } from "@/components/layout";
import { IdeaCard } from "@/components/idea-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

import balconyImg from "@assets/generated_images/cozy_indian_balcony_garden_makeover.png";
import kitchenImg from "@assets/generated_images/modern_modular_kitchen_design.png";
import livingImg from "@assets/generated_images/modern_indian_living_room_with_warm_lighting.png";

export default function Recommendations() {
  const allIdeas = [
    {
      title: "Balcony Garden Oasis",
      description: "Transform your utility balcony into a lush green retreat with vertical gardens and cozy seating. High appeal for urban buyers.",
      image: balconyImg,
      roi: "High" as const,
      cost: "₹25k - ₹50k",
      time: "3-5 Days",
      category: "Outdoor"
    },
    {
      title: "Modular Kitchen Upgrade",
      description: "Modernize your cooking space with efficient storage, soft-close cabinets, and under-cabinet lighting.",
      image: kitchenImg,
      roi: "High" as const,
      cost: "₹1.5L - ₹3L",
      time: "2-3 Weeks",
      category: "Kitchen"
    },
    {
      title: "Premium Living Room Lighting",
      description: "Layered lighting solution with warm LED strips, false ceiling accents, and a statement chandelier.",
      image: livingImg,
      roi: "Medium" as const,
      cost: "₹40k - ₹80k",
      time: "1 Week",
      category: "Living Room"
    },
    {
      title: "Bathroom Spa Retreat",
      description: "Upgrade fixtures to brass/matte black, add a glass partition, and install warm lighting for a spa-like feel.",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800&auto=format&fit=crop",
      roi: "High" as const,
      cost: "₹80k - ₹1.5L",
      time: "1-2 Weeks",
      category: "Bathroom"
    },
    {
      title: "Smart Home Entry",
      description: "Install a smart lock, video doorbell, and motion-sensor lighting for security and modern appeal.",
      image: "https://images.unsplash.com/photo-1558002038-1091a16627a3?q=80&w=800&auto=format&fit=crop",
      roi: "Medium" as const,
      cost: "₹20k - ₹35k",
      time: "1 Day",
      category: "Technology"
    },
    {
      title: "Fresh Coat of Paint",
      description: "Use premium washable emulsion in neutral warm tones (beige, greige, off-white) to brighten the space.",
      image: "https://images.unsplash.com/photo-1589834390005-5d4fb9bf3ccd?q=80&w=800&auto=format&fit=crop",
      roi: "High" as const,
      cost: "₹30k - ₹60k",
      time: "3-4 Days",
      category: "General"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container py-12 px-4 md:px-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold text-primary">Improvement Ideas</h1>
          <p className="text-muted-foreground">Browse our curated library of home enhancement recommendations.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search for ideas (e.g. 'kitchen', 'paint')" className="pl-9 h-10" />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allIdeas.map((idea, index) => (
            <IdeaCard key={index} {...idea} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
