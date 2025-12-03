import { useEffect, useRef, useState } from 'react';
import { Projector, Volume2, Wifi, Smartphone, Moon, Shield } from 'lucide-react';

const features = [
  {
    icon: Projector,
    title: '4K Ultra HD',
    description: 'Crystal clear picture with 3840x2160 native resolution and HDR10+ support.',
  },
  {
    icon: Volume2,
    title: 'Immersive Sound',
    description: 'Built-in Dolby Atmos speakers deliver theater-quality audio.',
  },
  {
    icon: Wifi,
    title: 'Smart Streaming',
    description: 'Android TV built-in with access to all your favorite streaming apps.',
  },
  {
    icon: Smartphone,
    title: 'Easy Casting',
    description: 'Seamlessly cast from any device with AirPlay and Chromecast support.',
  },
  {
    icon: Moon,
    title: 'Night Mode',
    description: 'Reduced blue light for comfortable late-night viewing sessions.',
  },
  {
    icon: Shield,
    title: '2-Year Warranty',
    description: 'Full coverage warranty with free shipping on repairs.',
  },
];

const Features = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-warm-amber/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
            Premium Features
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Every detail is designed for the ultimate viewing experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group p-8 bg-background rounded-2xl transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
