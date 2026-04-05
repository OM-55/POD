import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/common/Navbar';
import Hero from './components/home/Hero';
import ProductGrid from './components/shop/ProductGrid';
import CartDrawer from './components/cart/CartDrawer';
import TrustSection from './components/home/TrustSection';
import InstagramSection from './components/home/InstagramSection';
import StickyCartMobile from './components/cart/StickyCartMobile';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-[var(--bg-primary)] transition-colors duration-300">
          <Navbar onSearch={setSearchQuery} />
          <main>
            <Hero />
            <TrustSection />
            <ProductGrid searchQuery={searchQuery} />
            <InstagramSection />
          </main>
          <CartDrawer />
          <StickyCartMobile />
          
          <footer className="py-20 border-t border-[var(--border)] text-center text-[var(--text-secondary)]">
            <div className="container mx-auto px-6">
               <div className="logo-text mb-8" style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                 POD<span className="brand-dot" style={{ color: 'var(--accent)' }}>.</span>STORE
               </div>
              <p className="mb-4 font-bold text-sm">© 2026 POD STORE. PREMIUM APPAREL FOR PERSONALITIES.</p>
              <div className="flex justify-center gap-10 text-xs font-bold tracking-widest uppercase mt-8 opacity-60">
                <a href="#" className="hover:text-[var(--accent)] transition-colors">About</a>
                <a href="#" className="hover:text-[var(--accent)] transition-colors">Shipping</a>
                <a href="#" className="hover:text-[var(--accent)] transition-colors">Legal</a>
                <a href="#" className="hover:text-[var(--accent)] transition-colors">Privacy</a>
              </div>
            </div>
          </footer>
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;


