import { ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrustSection() {
  const features = [
    {
      icon: <ShieldCheck size={40} className="text-[var(--accent)]" />,
      title: 'Premium Quality Fabric',
      description: 'Sustainably sourced 100% organic cotton fabrics built to last through every season.'
    },
    {
      icon: <Truck size={40} className="text-[var(--accent)]" />,
      title: 'Fast Worldwide Shipping',
      description: 'Dispatched within 48 hours with reliable global tracking. We deliver with care.'
    },
    {
      icon: <RotateCcw size={40} className="text-[var(--accent)]" />,
      title: 'Hassle-Free Returns',
      description: 'Not the perfect fit? No problem. We offer a 30-day extended return policy.'
    }
  ];

  return (
    <section className="trust-section bg-[var(--bg-secondary)] py-24 mb-32">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
        {features.map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="flex flex-col items-center text-center p-8 bg-[var(--bg-primary)] rounded-3xl shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="mb-6 p-4 rounded-2xl bg-[var(--accent-soft)] group-hover:scale-110 transition-transform duration-500">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight px-4">{feature.title}</h3>
            <p className="text-[var(--text-secondary)] font-medium leading-relaxed max-w-xs">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .trust-section {
          background: var(--bg-secondary);
          position: relative;
          z-index: 10;
        }
        .container {
          max-width: 1280px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .gap-16 { gap: 2rem; }
          .trust-section { padding: 4rem 1rem; }
        }
      `}} />
    </section>
  );
}
