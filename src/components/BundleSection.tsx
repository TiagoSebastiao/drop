import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Package } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import heroProjector from '@/assets/hero-projector.jpg';
import tripodImage from '@/assets/tripod.jpg';
import backpackImage from '@/assets/backpack.jpg';

const accessories = [
  {
    id: 'tripod',
    name: 'Pro Tripod Stand',
    description: 'Adjustable aluminum tripod with 360° rotation',
    price: 79,
    image: tripodImage,
  },
  {
    id: 'backpack',
    name: 'Travel Backpack',
    description: 'Padded carrying case with accessory compartments',
    price: 59,
    image: backpackImage,
  },
];

const bundles = [
  {
    id: 'essential-bundle',
    name: 'Essential Bundle',
    items: ['LumiView Pro 4K', 'Pro Tripod Stand'],
    originalPrice: 578,
    bundlePrice: 529,
    savings: 49,
    popular: false,
  },
  {
    id: 'complete-bundle',
    name: 'Complete Bundle',
    items: ['LumiView Pro 4K', 'Pro Tripod Stand', 'Travel Backpack'],
    originalPrice: 637,
    bundlePrice: 569,
    savings: 68,
    popular: true,
  },
];

const BundleSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleAccessory = (id: string) => {
    setSelectedAccessories(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleAddBundle = (bundle: typeof bundles[0]) => {
    addItem({
      id: bundle.id,
      name: bundle.name,
      price: bundle.bundlePrice,
      image: heroProjector,
      isBundle: true,
    });
    toast({
      title: "Bundle added!",
      description: `${bundle.name} has been added to your cart. You save $${bundle.savings}!`,
    });
  };

  const handleAddAccessory = (accessory: typeof accessories[0]) => {
    addItem({
      id: accessory.id,
      name: accessory.name,
      price: accessory.price,
      image: accessory.image,
    });
    toast({
      title: "Added to cart!",
      description: `${accessory.name} has been added to your cart.`,
    });
  };

  return (
    <section id="bundles" ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Parallax background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-warm-amber/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Save More</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
            Bundle & Save
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Get everything you need for the ultimate viewing experience. 
            Bundle accessories and save up to 15%.
          </p>
        </div>

        {/* Accessories */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {accessories.map((accessory, index) => (
            <div
              key={accessory.id}
              className={`card-elevated p-6 rounded-2xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex gap-6">
                <div className="w-32 h-32 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={accessory.image}
                    alt={accessory.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{accessory.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{accessory.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-foreground">${accessory.price}</span>
                    <Button variant="outline" size="sm" onClick={() => handleAddAccessory(accessory)}>
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bundle Options */}
        <div className="grid md:grid-cols-2 gap-8">
          {bundles.map((bundle, index) => (
            <div
              key={bundle.id}
              className={`relative card-elevated p-8 rounded-2xl transition-all duration-700 ${
                bundle.popular ? 'ring-2 ring-primary' : ''
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${(index + 2) * 150}ms` }}
            >
              {bundle.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 mb-6">
                <Package className="w-6 h-6 text-primary" />
                <h3 className="font-serif text-2xl font-semibold text-foreground">{bundle.name}</h3>
              </div>

              <div className="space-y-3 mb-6">
                {bundle.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-4xl font-bold text-foreground">${bundle.bundlePrice}</span>
                <span className="text-lg text-muted-foreground line-through">${bundle.originalPrice}</span>
                <span className="bg-warm-amber/20 text-warm-brown px-3 py-1 rounded-full text-sm font-medium">
                  Save ${bundle.savings}
                </span>
              </div>

              <Button
                variant={bundle.popular ? 'hero' : 'outline'}
                size="lg"
                className="w-full"
                onClick={() => handleAddBundle(bundle)}
              >
                Add Bundle to Cart
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BundleSection;
