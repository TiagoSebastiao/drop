import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Zap, Volume2, Wifi, Battery } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import heroProjector from '@/assets/hero-projector.jpg';

const features = [
  { icon: Zap, text: '4K Ultra HD Resolution' },
  { icon: Volume2, text: 'Dolby Atmos Sound' },
  { icon: Wifi, text: 'Smart WiFi Streaming' },
  { icon: Battery, text: '4-Hour Battery Life' },
];

const ProductShowcase = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: 'projector-main',
      name: 'LumiView Pro 4K Projector',
      price: 499,
      image: heroProjector,
    });
    toast({
      title: "Added to cart!",
      description: "LumiView Pro 4K Projector has been added to your cart.",
    });
  };

  return (
    <section id="products" ref={sectionRef} className="py-24 bg-card relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-warm-amber/10 rounded-full blur-[80px]" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Featured Product</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
            LumiView Pro 4K
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Experience cinema-quality entertainment with our flagship projector. 
            Perfect for movie nights, gaming, or professional presentations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-warm-amber/20 rounded-3xl blur-2xl scale-95" />
              <img
                src={heroProjector}
                alt="LumiView Pro 4K Projector"
                className="relative w-full rounded-3xl shadow-xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-bold text-foreground">$499</span>
                <span className="text-xl text-muted-foreground line-through">$699</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">Save $200</span>
              </div>
              <p className="text-muted-foreground">Free shipping on all orders over $100</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-background rounded-xl"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Specs */}
            <div className="space-y-3">
              {[
                '3840 x 2160 native resolution',
                '2000 ANSI lumens brightness',
                'HDR10+ & Dolby Vision support',
                'Android TV built-in',
                '2-year warranty included',
              ].map((spec, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground">{spec}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="xl" className="w-full sm:w-auto" onClick={handleAddToCart}>
              Add to Cart - $499
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
