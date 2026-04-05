import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function StickyCartMobile() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {cartCount > 0 && (
        <motion.div
           initial={{ y: 100, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           exit={{ y: 100, opacity: 0 }}
           transition={{ type: 'spring', damping: 25, stiffness: 300 }}
           className="mobile-sticky-footer md:hidden"
        >
          <div className="p-4 bg-[var(--bg-primary)] border-t border-[var(--border)] shadow-[0_-15px_30px_rgba(0,0,0,0.1)] backdrop-blur-md bg-opacity-70">
             <button 
                onClick={() => setIsCartOpen(true)}
                className="w-full primary-btn flex items-center justify-between px-8 py-5 rounded-2xl shadow-[0_10px_25px_-5px_var(--accent-soft)] transform active:scale-95 transition-all text-lg font-extrabold"
             >
                <div className="flex items-center gap-3">
                   <ShoppingBag size={24} />
                   <span>View My Bag</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="h-6 w-px bg-white/20"></div>
                   <span className="bg-white text-[var(--accent)] px-3 py-1 rounded-full text-sm font-black">{cartCount}</span>
                </div>
             </button>
          </div>
          
          <style dangerouslySetInnerHTML={{ __html: `
            .mobile-sticky-footer {
               position: fixed; bottom: 0; left: 0; width: 100%; z-index: 40;
            }
            @media (min-width: 768px) {
               .mobile-sticky-footer { display: none; }
            }
          `}} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
