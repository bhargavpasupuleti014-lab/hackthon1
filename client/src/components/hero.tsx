import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/modern_indian_living_room_with_warm_lighting.png";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-background">
      <div className="container relative z-10 flex flex-col items-center pb-16 pt-20 text-center md:pb-24 md:pt-32 lg:pb-32 lg:pt-40">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl max-w-4xl"
        >
          Unlock Your Home's <span className="text-primary">Hidden Value</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          Smart, personalized recommendations to transform your living space and increase your property's market worth. Tailored for modern Indian homes.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link href="/my-home">
            <Button size="lg" className="h-12 px-8 text-lg gap-2">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/recommendations">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
              Browse Ideas
            </Button>
          </Link>
        </motion.div>
      </div>
      
      {/* Hero Image Background with Gradient Overlay */}
      <div className="absolute inset-0 -z-10 h-full w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/50 to-background" />
        <img 
          src={heroImage} 
          alt="Modern Indian Living Room" 
          className="h-full w-full object-cover opacity-40"
        />
      </div>
    </div>
  );
}
