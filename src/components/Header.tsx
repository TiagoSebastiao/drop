import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#products', label: 'Products' },
    { href: '#bundles', label: 'Bundles' },
    { href: '#features', label: 'Features' },
    { href: '#reviews', label: 'Reviews' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-2'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Animated gradient line */}
      <div 
        className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent transition-opacity duration-500 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with animation */}
          <a 
            href="/" 
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary via-accent to-warm-amber flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-primary/30">
                <span className="text-primary-foreground font-serif font-bold text-xl">L</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-warm-amber rounded-full animate-pulse opacity-80" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-semibold text-foreground tracking-tight transition-all duration-300 group-hover:text-primary">
                LumiView
              </span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase -mt-1 transition-all duration-300 group-hover:tracking-[0.2em]">
                Premium Cinema
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-5 py-2.5 text-foreground/70 hover:text-foreground transition-all duration-300 font-medium group"
                onMouseEnter={() => setActiveLink(link.href)}
                onMouseLeave={() => setActiveLink('')}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="relative z-10">{link.label}</span>
                
                {/* Hover background */}
                <span 
                  className={`absolute inset-0 rounded-full bg-primary/10 scale-0 transition-transform duration-300 ease-out ${
                    activeLink === link.href ? 'scale-100' : ''
                  }`}
                />
                
                {/* Bottom indicator */}
                <span 
                  className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300 ${
                    activeLink === link.href ? 'w-6' : 'w-0'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* CTA Button - Desktop */}
            <Button
              variant="gradient"
              size="sm"
              className="hidden lg:flex items-center gap-2 rounded-full px-5 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
              onClick={() => setIsCartOpen(true)}
            >
              <Sparkles className="h-4 w-4" />
              <span>Shop Now</span>
            </Button>

            {/* Cart Button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative group rounded-full hover:bg-primary/10 transition-all duration-300"
              onClick={() => setIsCartOpen(true)}
            >
              <div className="relative">
                <ShoppingCart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-primary to-accent text-primary-foreground text-xs rounded-full flex items-center justify-center font-bold animate-scale-in shadow-lg">
                    {totalItems}
                  </span>
                )}
              </div>
              
              {/* Ripple effect on hover */}
              <span className="absolute inset-0 rounded-full bg-primary/5 scale-0 group-hover:scale-150 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden relative rounded-full hover:bg-primary/10 transition-all duration-300 overflow-hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className="relative w-5 h-5">
                <Menu 
                  className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                  }`} 
                />
                <X 
                  className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                  }`} 
                />
              </div>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
            isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="py-4 space-y-1">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-xl transition-all duration-300 font-medium transform hover:translate-x-2"
                style={{ 
                  transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)'
                }}
              >
                {link.label}
              </a>
            ))}
            
            {/* Mobile CTA */}
            <div 
              className="pt-4 px-4"
              style={{ 
                transitionDelay: isMobileMenuOpen ? '200ms' : '0ms',
                opacity: isMobileMenuOpen ? 1 : 0 
              }}
            >
              <Button
                variant="gradient"
                className="w-full rounded-full"
                onClick={() => {
                  setIsCartOpen(true);
                  setIsMobileMenuOpen(false);
                }}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Shop Now
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
