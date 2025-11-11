import { Card, CardContent } from "@/components/ui/card";
import { Heart, Eye } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">
          Our Mission & Vision
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  Mission
                </h3>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                To empower individuals and families through compassion, service, and opportunity.
              </p>
            </CardContent>
          </Card>
          
          <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  Vision
                </h3>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                A strong, inclusive, and thriving Sudanese-American community in Michigan.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;