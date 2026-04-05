import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/common/Navbar';
import Hero from './components/home/Hero';
import ProductGrid from './components/shop/ProductGrid';
import CartDrawer from './components/cart/CartDrawer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-[var(--bg-primary)] transition-colors duration-300">
          <Navbar />
          <main>
            <Hero />
            <ProductGrid />
          </main>
          <CartDrawer />
          
          <footer className="py-12 border-t border-[var(--border)] text-center text-[var(--text-secondary)]">
            <div className="container mx-auto px-6">
              <p className="mb-4">© 2026 POD STORE. All rights reserved.</p>
              <div className="flex justify-center gap-6 text-sm">
                <a href="#" className="hover:text-[var(--accent)]">About Us</a>
                <a href="#" className="hover:text-[var(--accent)]">Shipping Info</a>
                <a href="#" className="hover:text-[var(--accent)]">Terms of Service</a>
                <a href="#" className="hover:text-[var(--accent)]">Privacy Policy</a>
              </div>
            </div>
          </footer>
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;

