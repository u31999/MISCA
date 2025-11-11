import { Button } from "@/components/ui/button";
import { Calendar, Users, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ReservationCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Reserve Our Event Hall
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Host your special events at the Blue Nile Center. Our spacious hall is perfect for 
            weddings, cultural celebrations, conferences, and community gatherings.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 py-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Up to 200 Guests</h3>
              <p className="text-sm text-muted-foreground">Spacious venue for large events</p>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Prime Location</h3>
              <p className="text-sm text-muted-foreground">Accessible with ample parking</p>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Member Discounts</h3>
              <p className="text-sm text-muted-foreground">50% off for active members</p>
            </div>
          </div>

          <div className="pt-4">
            <Button 
              size="lg"
              onClick={() => navigate("/reservation")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Your Event Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationCTA;
