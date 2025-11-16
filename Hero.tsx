import heroImage from "@/assets/hero-cake.jpg";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Delicious artisan cakes" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">
            Cakes Baked with <span className="text-primary">Love</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Handcrafted artisan cakes made fresh daily with the finest ingredients. Every slice tells a story of passion and perfection.
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[var(--shadow-elegant)]"
          >
            Order Your Cake Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
