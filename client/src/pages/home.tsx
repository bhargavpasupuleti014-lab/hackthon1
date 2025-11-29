import { Navbar, Footer } from "@/components/layout";
import { Hero } from "@/components/hero";
import { IdeaCard } from "@/components/idea-card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import balconyImg from "@assets/generated_images/cozy_indian_balcony_garden_makeover.png";
import kitchenImg from "@assets/generated_images/modern_modular_kitchen_design.png";
import livingImg from "@assets/generated_images/modern_indian_living_room_with_warm_lighting.png";

export default function Home() {
  const featuredIdeas = [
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
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        
        <section className="py-20 container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
                High-Value Improvements
              </h2>
              <p className="text-lg text-muted-foreground">
                Handpicked renovation ideas that offer the best return on investment for Indian homes.
              </p>
            </div>
            <Link href="/recommendations">
              <Button variant="ghost" className="group text-primary">
                View all ideas <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredIdeas.map((idea, index) => (
              <IdeaCard key={index} {...idea} />
            ))}
          </div>
        </section>

        <section className="py-20 bg-primary/5">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary mb-6">
              Ready to increase your home's value?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Get a personalized report based on your property type, location, and budget.
            </p>
            <Link href="/my-home">
              <Button size="lg" className="h-14 px-10 text-lg shadow-xl shadow-primary/20">
                Start Your Evaluation
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
