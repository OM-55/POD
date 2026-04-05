import { useState, useMemo, useEffect } from 'react';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';

export default function ProductGrid({ searchQuery = '' }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Using standard Shopify collection products JSON endpoint
        const response = await fetch('https://onesitetwoguys.myshopify.com/collections/tshirts/products.json');
        if (!response.ok) throw new Error('Failed to fetch collection');
        const data = await response.json();
        
        // Map Shopify data to internal product format
        const mappedProducts = data.products.map(p => ({
          id: p.id,
          name: p.title,
          tagline: p.body_html.replace(/<[^>]*>?/gm, '').substring(0, 60) + '...', // Strip HTML for tagline
          price: parseFloat(p.variants[0]?.price || 0),
          category: 'T-Shirts',
          image: p.images[0]?.src || '/minimalist_tshirt_white.png',
          handle: p.handle,
          description: p.body_html.replace(/<[^>]*>?/gm, '')
        }));
        
        setProducts(mappedProducts);
      } catch (err) {
        console.error("Shopify fetch error:", err);
        setError("Could not load collection.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [products, searchQuery]);
  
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
          <span className="text-[var(--accent)] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Official Collection</span>
          <h2 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight">T-Shirts</h2>
          <p className="text-[var(--text-secondary)] text-xl font-light leading-relaxed">
            Premium essentials sourced directly from our Shopify store. Quality in every stitch.
          </p>
        </motion.div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-40">
          <Loader2 size={48} className="animate-spin text-[var(--accent)] mb-4" />
          <p className="text-xl font-medium opacity-50">Loading collection...</p>
        </div>
      ) : error ? (
        <div className="text-center py-40 border-2 border-dashed border-[var(--border)] rounded-3xl">
          <p className="text-xl text-red-500 font-bold mb-4">{error}</p>
          <p className="text-[var(--text-secondary)]">Please ensure the Shopify store is public.</p>
        </div>
      ) : filteredProducts.length > 0 ? (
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
          <h3 className="text-3xl font-bold mb-2">No products found</h3>
          <p className="text-[var(--text-secondary)]">We couldn't find any items matching your search or collection.</p>
        </motion.div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .product-grid-section {
          max-width: 1280px;
          margin: 0 auto;
          text-align: left;
           padding-bottom: 12rem;
        }
        .grid {
          display: grid;
          gap: 3rem;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        }
        @media (max-width: 768px) {
          .grid { grid-template-columns: 1fr; gap: 2rem; }
          .product-grid-section h2 { font-size: 3rem; }
        }
      `}} />
    </section>
  );
}
