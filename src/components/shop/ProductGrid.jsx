import { useState, useMemo } from 'react';
import { products } from '../../data/products';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

export default function ProductGrid({ searchQuery = '' }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'T-Shirts', 'Shirts'];
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);
  
  return (
    <section id="new-arrivals" className="product-grid-section container mx-auto px-6 py-20 lg:py-40">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: 'easeOut' }}
           className="max-w-xl"
        >
          <h2 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight">Curated <span className="text-[var(--accent)]">Selection</span></h2>
          <p className="text-[var(--text-secondary)] text-xl font-light leading-relaxed">
            Our most popular designs, crafted for those who value subtle details and premium comfort.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex gap-4 scrollbar-hide overflow-x-auto pb-4"
        >
          {categories.map((category) => (
            <button 
              key={category} 
              onClick={() => setActiveCategory(category)}
              className={`category-chip ${category === activeCategory ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </motion.div>
      </div>

      {filteredProducts.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
               <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
               >
                 <ProductCard product={product} />
               </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-40 border-2 border-dashed border-[var(--border)] rounded-3xl"
        >
          <Search size={48} className="mx-auto mb-6 opacity-20" />
          <h3 className="text-3xl font-bold mb-2">No results found</h3>
          <p className="text-[var(--text-secondary)]">Try adjusting your search or filters.</p>
        </motion.div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .product-grid-section {
          max-width: 1280px;
          margin: 0 auto;
          text-align: left;
           padding-bottom: 12rem;
        }
        .category-chip {
          padding: 0.8rem 1.8rem;
          border: 1px solid var(--border);
          border-radius: 99px;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
          background: var(--bg-primary);
        }
        .category-chip:hover { border-color: var(--accent); transform: translateY(-3px); box-shadow: var(--shadow-sm); }
        .category-chip.active { background: var(--accent); color: white; border-color: var(--accent); box-shadow: 0 10px 25px -5px var(--accent-soft); }
        .grid {
          display: grid;
          gap: 3rem;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        }
        @media (max-width: 768px) {
          .grid { grid-template-columns: 1fr; gap: 2rem; }
          .product-grid-section h2 { font-size: 3rem; }
          .category-chip { font-size: 0.9rem; padding: 0.6rem 1.4rem; }
        }
      `}} />
    </section>
  );
}
