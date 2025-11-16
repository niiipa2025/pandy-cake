const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Our Story
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              At Pan Cake, we believe that every celebration deserves a cake as special as the moment itself. 
              Founded with a passion for baking and a love for creating memories, we've been crafting artisan 
              cakes that bring joy to every occasion.
            </p>
            <p>
              Our master bakers use only the finest ingredients - from premium Belgian chocolate to Madagascar 
              vanilla - ensuring every bite is an experience to remember. Each cake is made fresh to order, 
              with attention to detail that sets us apart.
            </p>
            <p className="text-primary font-semibold">
              From our pan to your celebration, with love.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
