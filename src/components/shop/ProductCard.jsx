import { motion } from 'framer-motion';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
      className="product-card group"
    >
      <div className="img-wrapper relative overflow-hidden rounded-2xl bg-secondary mb-6 aspect-square group-hover:shadow-[0_20px_40px_-20px_var(--accent)] transition-shadow duration-500">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-700" 
        />
        
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 flex gap-2">
          <button 
            onClick={() => addToCart(product)}
            className="flex-1 py-3 bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] rounded-xl shadow-lg hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] transition-all font-semibold flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} />
            + Cart
          </button>
          
          <a
            href={product.buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 bg-[var(--accent)] text-white rounded-xl shadow-lg hover:bg-[var(--accent-hover)] transition-all font-semibold flex items-center justify-center gap-2"
          >
            <ExternalLink size={18} />
            Buy Now
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-1 px-2">
        <div className="flex justify-between items-start">
          <span className="text-[10px] text-[var(--accent)] font-bold uppercase tracking-widest bg-[var(--accent-soft)] px-2 py-1 rounded inline-block">
            {product.category}
          </span>
          <span className="text-xl font-bold text-[var(--text-primary)]">
            ${product.price.toFixed(2)}
          </span>
        </div>
        
        <h3 className="text-xl font-bold tracking-tight hover:text-[var(--accent)] transition-colors cursor-pointer mt-2">
          {product.name}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] font-medium leading-tight">
          {product.tagline}
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .product-card {
          padding: 1.5rem;
          border-radius: 2rem;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .product-card:hover {
          transform: translateY(-8px);
          border-color: var(--accent);
        }
        .img-wrapper {
          background: var(--bg-secondary);
          position: relative;
          aspect-ratio: 1/1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.5rem;
        }
        .img-wrapper img {
          max-width: 100%;
          max-height: 100%;
          filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1));
        }
        .flex-1 { flex: 1; }
      `}} />
    </motion.div>
  );
}
