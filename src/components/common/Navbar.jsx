import { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Menu, X, ArrowRight, Search as SearchIcon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onSearch }) {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearch(val);
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Our Vision', href: '#' },
  ];

  return (
    <nav className={`navbar sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'nav-scrolled py-3' : 'py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between blur-bg">
        <div className="flex items-center gap-12">
          <a href="/" className="logo-text">
            POD<span className="brand-dot">.</span>STORE
          </a>
          
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold tracking-tight text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all flex items-center gap-1 group"
              >
                {link.name}
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center relative mr-2">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="overflow-hidden hidden sm:block"
                >
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchValue}
                    onChange={handleSearchChange}
                    placeholder="Search..."
                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl py-2 px-4 focus:outline-none focus:border-[var(--accent)] text-sm font-medium"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`p-3 rounded-xl transition-all flex items-center justify-center ${isSearchOpen ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--accent)]'}`}
              aria-label="Toggle search"
            >
              {isSearchOpen ? <X size={20} /> : <SearchIcon size={20} />}
            </button>
          </div>

          <button 
            onClick={toggleTheme} 
            className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--accent)] transition-all flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button 
            className="lg:hidden p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col bg-[var(--bg-primary)] p-8 pt-24"
          >
            {/* Mobile Search */}
            <div className="mb-10">
              <input
                type="text"
                value={searchValue}
                onChange={handleSearchChange}
                placeholder="Search collection..."
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl py-4 px-6 focus:outline-none focus:border-[var(--accent)] text-lg font-bold"
              />
            </div>

            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-4xl font-extrabold tracking-tight hover:text-[var(--accent)] transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="mt-auto pt-10 border-t border-[var(--border)]">
              <p className="text-[var(--text-secondary)] font-medium mb-6">Connect with us</p>
              <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center font-bold">IG</div>
                 <div className="w-12 h-12 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center font-bold">X</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .navbar {
          background: rgba(var(--bg-primary), 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid transparent;
        }
        .nav-scrolled {
          background: var(--bg-primary);
          border-color: var(--border);
          box-shadow: 0 10px 30px -15px rgba(0,0,0,0.1);
        }
        .container {
           max-width: 1280px; margin: 0 auto;
        }
        .logo-text {
          font-size: 2rem;
          font-weight: 900;
          letter-spacing: -2px;
          color: var(--text-primary);
        }
        .brand-dot { color: var(--accent); }
        .bg-\[var\(--bg-primary\)\] { background: var(--bg-primary); }
        @media (max-width: 640px) {
          .logo-text { font-size: 1.5rem; }
        }
      `}} />
    </nav>
  );
}
