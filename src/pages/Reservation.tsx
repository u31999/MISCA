import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, CreditCard, Users, MapPin, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";

const Reservation = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    duration: "",
    eventType: "",
    isMember: "",
    isActiveMember: "",
    specialRequests: ""
  });

  const basePrice = 1000; // Base price per day
  const memberDiscount = 0.5; // 50% discount for active members

  const calculatePrice = () => {
    if (formData.isMember === "yes" && formData.isActiveMember === "yes") {
      return basePrice * (1 - memberDiscount);
    }
    return basePrice;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.date || !formData.time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const finalPrice = calculatePrice();
    
    toast({
      title: "Reservation Submitted",
      description: `Your reservation for ${formData.date} has been submitted. Total: $${finalPrice}`,
    });
  };

  const finalPrice = calculatePrice();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <div className="bg-footer-bg text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-primary">BLUE NILE CENTER</h1>
            <Button 
              variant="outline" 
              className="text-white border-white hover:bg-white hover:text-footer-bg"
              onClick={() => window.history.back()}
            >
              ← Back to Home
            </Button>
          </div>
          <p className="text-white/80 text-lg mt-2">Event Hall Reservation System</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Reservation Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  Reserve Event Hall
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below to reserve the Blue Nile Center for your event.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
                    
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="your.email@example.com"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="(810) 555-0123"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Event Details</h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date">Reservation Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange("date", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="time">Start Time *</Label>
                        <Input
                          id="time"
                          type="time"
                          value={formData.time}
                          onChange={(e) => handleInputChange("time", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="duration">Duration</Label>
                        <Select onValueChange={(value) => handleInputChange("duration", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="4-hours">4 Hours</SelectItem>
                            <SelectItem value="8-hours">8 Hours</SelectItem>
                            <SelectItem value="full-day">Full Day</SelectItem>
                            <SelectItem value="weekend">Weekend</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="eventType">Event Type</Label>
                        <Select onValueChange={(value) => handleInputChange("eventType", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select event type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="wedding">Wedding</SelectItem>
                            <SelectItem value="cultural">Cultural Event</SelectItem>
                            <SelectItem value="conference">Conference</SelectItem>
                            <SelectItem value="celebration">Celebration</SelectItem>
                            <SelectItem value="meeting">Community Meeting</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Membership Status */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Membership Status</h3>
                    
                    <div>
                      <Label className="text-base font-medium">Are you a MISCA-FLINT member?</Label>
                      <RadioGroup 
                        className="mt-2"
                        onValueChange={(value) => handleInputChange("isMember", value)}
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="member-yes" />
                          <Label htmlFor="member-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="member-no" />
                          <Label htmlFor="member-no">No</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {formData.isMember === "yes" && (
                      <div>
                        <Label className="text-base font-medium">Is your membership active?</Label>
                        <RadioGroup 
                          className="mt-2"
                          onValueChange={(value) => handleInputChange("isActiveMember", value)}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="active-yes" />
                            <Label htmlFor="active-yes">Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="active-no" />
                            <Label htmlFor="active-no">No</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    )}
                  </div>

                  {/* Special Requests */}
                  <div>
                    <Label htmlFor="specialRequests">Special Requests or Notes</Label>
                    <Textarea
                      id="specialRequests"
                      value={formData.specialRequests}
                      onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                      placeholder="Any special requirements, setup preferences, or additional information..."
                      className="min-h-[100px]"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-semibold"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Proceed to Payment - ${finalPrice}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary & Info */}
          <div className="space-y-6">
            {/* Price Summary */}
            <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-foreground flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Price:</span>
                    <span className="font-semibold">${basePrice}</span>
                  </div>
                  
                  {formData.isMember === "yes" && formData.isActiveMember === "yes" && (
                    <div className="flex justify-between text-green-600">
                      <span>Member Discount (50%):</span>
                      <span>-${basePrice * memberDiscount}</span>
                    </div>
                  )}
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Amount:</span>
                      <span className="text-primary">${finalPrice}</span>
                    </div>
                  </div>
                </div>

                {formData.date && (
                  <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                    <div className="text-sm space-y-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{formData.date}</span>
                      </div>
                      {formData.time && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>{formData.time}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-foreground flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">
                      Blue Nile Center<br />
                      Flint, Michigan
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">(810) 555-0123</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">reservations@miscaflint.org</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    <strong>Note:</strong> Active MISCA-FLINT members receive a 50% discount on hall rentals. 
                    Membership verification may be required.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Hall Features */}
            <Card className="shadow-elegant border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-foreground flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Hall Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• Capacity: Up to 200 guests</li>
                  <li>• Full kitchen facilities</li>
                  <li>• Audio/Visual equipment</li>
                  <li>• Tables and chairs included</li>
                  <li>• Parking available</li>
                  <li>• Wheelchair accessible</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Reservation;