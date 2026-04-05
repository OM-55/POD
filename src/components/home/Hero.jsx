import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-left"
        >
          <span className="text-[var(--accent)] font-semibold tracking-widest uppercase text-sm mb-4 block">New Collection</span>
          <h1 className="text-5xl lg:text-7xl mb-6 leading-[1.1] font-bold">
            Redefine Your <br />
            <span className="text-gradient">Daily Wear</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] mb-10 max-w-lg leading-relaxed">
            Premium essentials designed for quality, crafted for style, and delivered with passion. Discover the new standard in everyday comfort.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="primary-btn">Shop T-Shirts</button>
            <button className="secondary-btn">Explore Shirts</button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "backOut" }}
          className="flex-1 relative"
        >
          <div className="hero-img-container">
               <img src="/minimalist_tshirt_white.png" alt="Hero Product" className="hero-img rounded-3xl" />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-[var(--accent-soft)] rounded-full blur-3xl z-[-1]"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[var(--accent-soft)] rounded-full blur-3xl z-[-1]"></div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .hero-section {
          background: radial-gradient(circle at top right, var(--bg-secondary), transparent 40%);
          overflow: hidden;
          padding: 4rem 2rem;
        }
        .container {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 4rem;
        }
        .flex-1 { flex: 1; }
        .text-gradient {
          background: linear-gradient(90deg, var(--accent), #f39c12);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .primary-btn {
          background: var(--accent);
          color: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: var(--transition);
        }
        .primary-btn:hover { background: var(--accent-hover); transform: translateY(-3px); }
        .secondary-btn {
          border: 1px solid var(--border);
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: var(--transition);
        }
        .secondary-btn:hover { background: var(--bg-secondary); border-color: var(--accent); }
        .hero-img-container {
          position: relative;
          z-index: 1;
          box-shadow: var(--shadow-md);
          border-radius: 2rem;
          overflow: hidden;
        }
        .hero-img {
          width: 100%;
          display: block;
          transform: scale(1.05);
        }
        @media (max-width: 1024px) {
          .container { flex-direction: column; text-align: center; }
          .hero-section h1 { font-size: 3.5rem; }
        }
      `}} />
    </section>
  );
}
