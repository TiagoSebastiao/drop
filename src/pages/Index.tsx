import { CartProvider } from '@/contexts/CartContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import BundleSection from '@/components/BundleSection';
import Features from '@/components/Features';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';

const Index = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <ProductShowcase />
          <BundleSection />
          <Features />
          <Reviews />
        </main>
        <Footer />
        <CartSidebar />
      </div>
    </CartProvider>
  );
};

export default Index;
