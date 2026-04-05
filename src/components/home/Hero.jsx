import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('new-arrivals');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="container mx-auto px-6 py-20 lg:py-40 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="text-[var(--accent)] font-bold tracking-[0.2em] uppercase text-xs mb-6 block drop-shadow-sm">EST. 2026</span>
          <h1 className="text-6xl lg:text-8xl mb-8 leading-[1] font-extrabold tracking-tight">
            Wear Your <br />
            <span className="text-gradient">Personality</span>
          </h1>
          <p className="text-xl lg:text-2xl text-[var(--text-secondary)] mb-12 max-w-xl mx-auto leading-relaxed font-light">
            Minimal. Relatable. You. Discover essentials that don't just fit your body, but your lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={scrollToProducts} className="primary-btn hover-elevate px-10 py-5">
              Shop Now
            </button>
            <button className="secondary-btn hover-elevate px-10 py-5">
              Our Story
            </button>
          </div>
        </motion.div>

        {/* Decorative visual elements */}
        <div className="absolute inset-x-0 -bottom-px h-24 bg-gradient-to-t from-[var(--bg-primary)] to-transparent pointer-events-none"></div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .hero-section {
          position: relative;
          background: radial-gradient(circle at 50% 0%, var(--accent-soft), transparent 60%);
          overflow: hidden;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }
        .container {
          max-width: 1280px;
          margin: 0 auto;
          z-index: 10;
        }
        .text-gradient {
          background: linear-gradient(135deg, var(--accent), #f472b6, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-size: 200% auto;
          animation: textShimmer 5s ease infinite;
        }
        @keyframes textShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .hover-elevate {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
        }
        .hover-elevate:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px -10px var(--accent-soft);
        }
        .bg-gradient-to-t {
           background: linear-gradient(0deg, var(--bg-primary) 0%, transparent 100%);
        }
        @media (max-width: 1024px) {
          .hero-section h1 { font-size: 4rem; }
        }
      `}} />
    </section>
  );
}
