import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-soft border-0 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
                About{" "}
                <span className="bg-gradient-gold bg-clip-text text-transparent">
                  MISCA-FLINT
                </span>
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
                MISCA-FLINT is a nonprofit organization devoted to uplifting and supporting 
                the Sudanese-American community in Michigan. We offer cultural programs, 
                educational initiatives, and community outreach that foster connection and belonging.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;