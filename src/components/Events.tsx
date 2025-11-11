import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MapPin } from "lucide-react";
import eventCultural from "@/assets/event-cultural.jpg";
import eventWorkshop from "@/assets/event-workshop.jpg";
import eventOutreach from "@/assets/event-outreach.jpg";

const Events = () => {
  const upcomingEvents = [
    {
      title: "Cultural Heritage Celebration",
      date: "March 15, 2024",
      time: "6:00 PM - 10:00 PM",
      location: "Blue Nile Center",
      description: "Join us for an evening celebrating Sudanese culture with traditional music, dance, and cuisine.",
      image: eventCultural
    },
    {
      title: "Educational Workshop Series",
      date: "March 22, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "Community Hall",
      description: "Professional development and educational opportunities for community members.",
      image: eventWorkshop
    },
    {
      title: "Community Outreach Program",
      date: "March 29, 2024",
      time: "10:00 AM - 3:00 PM",
      location: "Various Locations",
      description: "Volunteer-driven initiatives to support families and individuals in need.",
      image: eventOutreach
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Upcoming Events &{" "}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Community Programs
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground text-center mb-16">
            Stay connected with our latest events, cultural celebrations, and community gatherings.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="shadow-soft border-0 bg-card/80 backdrop-blur-sm hover:shadow-elegant transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-footer-bg/60 via-transparent to-transparent" />
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="w-5 h-5 mr-3 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="w-5 h-5 mr-3 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="w-5 h-5 mr-3 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {event.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;