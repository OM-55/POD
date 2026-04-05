import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="product-card group"
    >
      <div className="img-wrapper relative overflow-hidden rounded-2xl bg-secondary mb-4 aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button 
            onClick={() => addToCart(product)}
            className="p-3 bg-white text-black rounded-full shadow-lg hover:bg-[var(--accent)] hover:text-white transition-all transform translate-y-8 group-hover:translate-y-0 duration-300"
          >
            <ShoppingCart size={22} />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start">
        <div>
          <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-1 block">
            {product.category}
          </span>
          <h3 className="text-lg font-semibold hover:text-[var(--accent)] transition-colors cursor-pointer">
            {product.name}
          </h3>
        </div>
        <span className="text-lg font-bold text-[var(--accent)]">
          ${product.price.toFixed(2)}
        </span>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .product-card {
          width: 100%;
          transition: transform 0.3s;
          padding: 1rem;
          border-radius: 1.5rem;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-md);
          border-color: var(--accent);
        }
        .img-wrapper {
          background: var(--bg-secondary);
          overflow: hidden;
          position: relative;
          aspect-ratio: 1/1;
        }
        .img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 1rem;
        }
      `}} />
    </motion.div>
  );
}
