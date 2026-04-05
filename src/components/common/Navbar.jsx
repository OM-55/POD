import { useState } from 'react';
import { ShoppingBag, Moon, Sun, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'All', href: '#' },
    { name: 'T-Shirts', href: '#' },
    { name: 'Shirts', href: '#' },
  ];

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between" style={{ backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)' }}>
      <div className="flex items-center gap-8">
        <a href="/" className="text-2xl font-bold tracking-tighter" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
          POD<span style={{ color: 'var(--accent)' }}>STORE</span>
        </a>
        
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-[var(--accent)] transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-[var(--accent-soft)] transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 rounded-full hover:bg-[var(--accent-soft)] transition-colors"
          aria-label="Open cart"
        >
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[var(--accent)] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>

        <button 
          className="md:hidden p-2 rounded-full hover:bg-[var(--accent-soft)] transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full glass p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      <style dangerouslySetInnerHTML={{ __html: `
        nav {
          display: flex;
          justify-content: space-between;
          padding: 1.25rem 2rem;
          background: var(--bg-primary);
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
        }
      `}} />
    </nav>
  );
}
