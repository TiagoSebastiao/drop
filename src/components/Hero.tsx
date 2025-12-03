import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Star, ChevronDown } from 'lucide-react';
import heroProjector from '@/assets/hero-projector.jpg';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen overflow-hidden">
      {/* Background with parallax */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-background via-card to-background"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
      
      {/* Warm ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative container mx-auto px-4 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
              <Star className="w-4 h-4 fill-primary" />
              <span className="text-sm font-medium">Rated #1 Portable Projector 2024</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Cinema Quality,{' '}
              <span className="text-gradient">Anywhere</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Transform any space into your personal theater. The LumiView Pro delivers stunning 4K visuals with 
              rich, immersive sound – all in a sleek, portable design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                Shop Now
              </Button>
              <Button variant="outline" size="xl" className="gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-medium"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-warm-amber text-warm-amber" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">10,000+ happy customers</p>
              </div>
            </div>
          </div>

          {/* Product Image with parallax */}
          <div
            className="relative"
            style={{ transform: `translateY(${scrollY * -0.1}px)` }}
          >
            <div className="relative animate-float">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl scale-90" />
              
              <img
                src={heroProjector}
                alt="LumiView Pro 4K Projector"
                className="relative w-full max-w-lg mx-auto rounded-3xl shadow-2xl"
              />
              
              {/* Floating badges */}
              <div className="absolute -left-4 top-1/4 bg-card p-4 rounded-xl shadow-lg animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <p className="text-2xl font-bold text-foreground">4K</p>
                <p className="text-xs text-muted-foreground">Ultra HD</p>
              </div>
              
              <div className="absolute -right-4 bottom-1/4 bg-card p-4 rounded-xl shadow-lg animate-fade-up" style={{ animationDelay: '0.5s' }}>
                <p className="text-2xl font-bold text-foreground">300"</p>
                <p className="text-xs text-muted-foreground">Screen Size</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-muted-foreground">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
