import Hero from "@/components/Hero";
import About from "@/components/About";
import MissionVision from "@/components/MissionVision";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import ReservationCTA from "@/components/ReservationCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Events />
      <ReservationCTA />
      <About />
      <MissionVision />
      <Gallery />
      <Footer />
    </div>
  );
};

export default Index;
