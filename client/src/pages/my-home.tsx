import { useState } from "react";
import { Navbar, Footer } from "@/components/layout";
import { PropertyForm } from "@/components/property-form";
import { IdeaCard } from "@/components/idea-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import balconyImg from "@assets/generated_images/cozy_indian_balcony_garden_makeover.png";
import kitchenImg from "@assets/generated_images/modern_modular_kitchen_design.png";

export default function MyHome() {
  const [hasResults, setHasResults] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12 px-4 md:px-6 bg-muted/20">
        <div className="container max-w-5xl">
          {!hasResults ? (
            <div className="max-w-3xl mx-auto">
               <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-primary mb-3">Evaluate Your Property</h1>
                <p className="text-muted-foreground text-lg">
                  Fill in the details below to get a personalized roadmap for increasing your home's value.
                </p>
              </div>
              <PropertyForm onSubmitSuccess={() => setHasResults(true)} />
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center gap-2 mb-8">
                <Button variant="ghost" onClick={() => setHasResults(false)} className="pl-0 hover:pl-2 transition-all">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to form
                </Button>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-6 mb-10 flex items-start gap-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-bold text-emerald-800 mb-2">Analysis Complete</h2>
                  <p className="text-emerald-700">
                    Based on your location in <strong>Indiranagar, Bangalore</strong> and budget of <strong>₹5,00,000</strong>, 
                    we've identified 3 high-impact improvements that could increase your property value by approximately <strong>12-15%</strong>.
                  </p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-primary mb-6">Top Recommendations for You</h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 mb-12">
                <IdeaCard 
                  title="Modular Kitchen Upgrade"
                  description="Modernize your cooking space with efficient storage, soft-close cabinets, and under-cabinet lighting."
                  image={kitchenImg}
                  roi="High"
                  cost="₹2.5L"
                  time="3 Weeks"
                  category="Kitchen"
                />
                <IdeaCard 
                  title="Balcony Garden Oasis"
                  description="Transform your utility balcony into a lush green retreat. High appeal in Bangalore's market."
                  image={balconyImg}
                  roi="High"
                  cost="₹45k"
                  time="4 Days"
                  category="Outdoor"
                />
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
