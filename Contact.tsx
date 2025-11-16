import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Order Received!",
      description: "We'll contact you shortly to discuss your cake order.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Order Your Cake
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's create something delicious together. Fill out the form below and we'll get back to you shortly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
            <div>
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-12"
              />
            </div>
            <div>
              <Input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="h-12"
              />
            </div>
            <div>
              <Textarea
                placeholder="Tell us about your cake... (flavor, size, occasion, special requests)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="min-h-32"
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[var(--shadow-elegant)]"
            >
              Send Order Request
            </Button>
          </form>

          <div className="mt-12 text-center space-y-2 text-muted-foreground">
            <p className="flex items-center justify-center gap-2">
              <span>📧</span> contact@pancake.com
            </p>
            <p className="flex items-center justify-center gap-2">
              <span>📞</span> (555) 123-4567
            </p>
            <p className="flex items-center justify-center gap-2">
              <span>📍</span> 123 Baker Street, Sweet City
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
