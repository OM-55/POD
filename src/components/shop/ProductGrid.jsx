import { products } from '../../data/products';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';

export default function ProductGrid() {
  const categories = ['All', 'T-Shirts', 'Shirts'];
  
  return (
    <section className="product-grid-section container mx-auto px-6 py-20 lg:py-32">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
        <div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">New Arrivals</h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-lg">
            A curated selection of our latest designs, crafted with precision and style.
          </p>
        </div>
        
        <div className="flex gap-4 scrollbar-hide overflow-x-auto pb-4">
          {categories.map((category) => (
            <button 
              key={category} 
              className={`category-chip ${category === 'All' ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .product-grid-section {
          max-width: 1280px;
          margin: 0 auto;
          text-align: left;
           padding-bottom: 8rem;
        }
        .category-chip {
          padding: 0.6rem 1.4rem;
          border: 1px solid var(--border);
          border-radius: 99px;
          font-weight: 500;
          font-size: 0.9rem;
          transition: var(--transition);
          white-space: nowrap;
        }
        .category-chip:hover { border-color: var(--accent); color: var(--accent); }
        .category-chip.active { background: var(--accent); color: white; border-color: var(--accent); box-shadow: var(--shadow-md); }
        .grid {
          display: grid;
          gap: 2rem;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        }
        @media (max-width: 640px) {
          .grid { grid-template-columns: 1fr; }
        }
      `}} />
    </section>
  );
}
