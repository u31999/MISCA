import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const Gallery = () => {
  const galleryImages = [
    {
      src: gallery1,
      alt: "Community celebration with traditional elements",
      title: "Cultural Celebrations"
    },
    {
      src: gallery2,
      alt: "Community event with diverse participation",
      title: "Community Events"
    },
    {
      src: gallery3,
      alt: "Educational workshop and community learning",
      title: "Educational Initiatives"
    }
  ];

  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Gallery{" "}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Preview
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground text-center mb-16">
            A curated glimpse into our story — through images of shared moments, celebrations, and service.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-elegant transition-all duration-300 hover:scale-105">
                <div className="aspect-w-4 aspect-h-3 relative">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-footer-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-semibold text-lg">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="text-primary hover:text-primary/80 font-semibold text-lg transition-colors duration-300 border-b-2 border-primary/20 hover:border-primary">
              View Full Gallery →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;