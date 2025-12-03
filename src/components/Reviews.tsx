import { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Mitchell',
    role: 'Home Theater Enthusiast',
    rating: 5,
    text: "Absolutely blown away by the picture quality! We've watched countless movies and the colors are so vibrant. The built-in speakers are surprisingly powerful too.",
    avatar: 'SM',
  },
  {
    name: 'James Chen',
    role: 'Tech Reviewer',
    rating: 5,
    text: "Best portable projector I've tested this year. The 4K resolution is crisp, setup is a breeze, and the Android TV integration makes it incredibly versatile.",
    avatar: 'JC',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Movie Night Host',
    rating: 5,
    text: "Our outdoor movie nights have never been better! The brightness is perfect even in low ambient light. Worth every penny.",
    avatar: 'ER',
  },
  {
    name: 'Michael Thompson',
    role: 'Business Professional',
    rating: 5,
    text: "Use it for both presentations and entertainment. The portability factor is huge – I take it everywhere. Client meetings have never looked better.",
    avatar: 'MT',
  },
];

const Reviews = () => {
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
    <section id="reviews" ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-1/2 bg-gradient-to-b from-transparent to-card/50" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-6 h-6 fill-warm-amber text-warm-amber" />
              ))}
            </div>
            <span className="text-lg font-semibold text-foreground">4.9/5</span>
            <span className="text-muted-foreground">from 2,500+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`card-elevated p-8 rounded-2xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              
              <div className="flex mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-warm-amber text-warm-amber" />
                ))}
              </div>

              <p className="text-foreground text-lg leading-relaxed mb-6">"{review.text}"</p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-primary">{review.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
