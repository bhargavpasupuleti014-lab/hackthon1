import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Clock, IndianRupee } from "lucide-react";

interface IdeaCardProps {
  title: string;
  description: string;
  image: string;
  roi: "High" | "Medium" | "Low";
  cost: string;
  time: string;
  category: string;
}

export function IdeaCard({ title, description, image, roi, cost, time, category }: IdeaCardProps) {
  return (
    <Card className="overflow-hidden group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-muted/40">
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <CardHeader className="p-5">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20">
            {category}
          </Badge>
          <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
            <TrendingUp className="w-3 h-3" />
            {roi} ROI
          </div>
        </div>
        <CardTitle className="font-heading text-xl text-primary">{title}</CardTitle>
        <CardDescription className="line-clamp-2 mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <IndianRupee className="w-4 h-4" />
            {cost}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {time}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0">
        <Button variant="outline" className="w-full group-hover:border-primary group-hover:text-primary">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
