import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[var(--bg-primary)] z-[101] shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden"
          >
            <div className="px-8 py-10 border-b border-[var(--border)] flex justify-between items-center bg-[var(--bg-secondary)]">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl font-extrabold tracking-tight">Shopping Bag</h2>
                  <span className="text-sm font-bold bg-[var(--accent)] text-white px-2 py-0.5 rounded-full">{cartItems.length}</span>
                </div>
                <p className="text-[var(--text-secondary)] font-medium text-sm">Your premium selection is saved</p>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-3 bg-[var(--bg-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] rounded-2xl border border-[var(--border)] transition-all transform hover:rotate-90"
                aria-label="Close cart"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-10">
                  <div className="mb-8 p-12 bg-[var(--bg-secondary)] rounded-full text-[var(--accent)] opacity-20 transform hover:scale-110 transition-transform">
                    <ShoppingBag size={80} strokeWidth={1} />
                  </div>
                  <h3 className="text-3xl font-extrabold tracking-tight mb-4">Your bag is empty</h3>
                  <p className="text-[var(--text-secondary)] mb-10 text-lg font-medium">Looks like you haven't added anything yet. Discover our latest collections.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="primary-btn px-10 flex items-center justify-center gap-3 group"
                  >
                    Start Shopping
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-8">
                  {cartItems.map((item) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={item.id} 
                      className="flex gap-6 p-6 border border-[var(--border)] rounded-3xl bg-[var(--bg-primary)] hover:border-[var(--accent)] transition-all shadow-sm group"
                    >
                      <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border)] flex-shrink-0 flex items-center justify-center p-4">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain filter drop-shadow-md group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-extrabold text-xl tracking-tight mb-1">{item.name}</h4>
                            <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest">{item.category}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="bg-transparent text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-50 rounded-full p-2 transition-all"
                            aria-label="Remove item"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                        
                        <div className="flex justify-between items-end mt-4">
                          <div className="flex items-center gap-4 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-1 shadow-inner">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 px-2 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] rounded-lg transition-colors"
                            >
                              <Minus size={18} />
                            </button>
                            <span className="font-extrabold text-lg w-6 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 px-2 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] rounded-lg transition-colors"
                            >
                              <Plus size={18} />
                            </button>
                          </div>
                          <span className="font-extrabold text-2xl text-[var(--accent)]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-8 border-t border-[var(--border)] bg-[var(--bg-secondary)] relative z-20">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-[var(--text-secondary)] font-bold">Subtotal</span>
                  <span className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-3 mb-8 text-[var(--accent)] bg-[var(--accent-soft)] p-3 rounded-2xl border border-[var(--accent-soft)]">
                  <ShieldCheck size={20} />
                  <p className="text-xs font-extrabold uppercase tracking-widest">Safe & Secure Checkout Guaranteed</p>
                </div>
                <button className="primary-btn py-5 flex items-center justify-center gap-4 shadow-[0_15px_40px_-5px_var(--accent)] transform active:scale-95 transition-all text-xl font-extrabold mb-4">
                  Proceed to Checkout
                  <ArrowRight size={22} />
                </button>
                <button 
                   onClick={() => setIsCartOpen(false)}
                   className="w-full py-4 text-[var(--text-secondary)] font-bold hover:text-[var(--accent)] transition-all"
                >
                   Continue Shopping
                </button>
              </div>
            )}
          </motion.div>

          <style dangerouslySetInnerHTML={{ __html: `
            .fixed { position: fixed; } .inset-0 { top: 0; left: 0; right: 0; bottom: 0; }
            .bg-black\/60 { background: rgba(0,0,0,0.6); } .z-\[101\] { z-index: 101; }
            .primary-btn { background: var(--accent); color: white; border-radius: 1.25rem; border: none; cursor: pointer; transition: 0.3s; width: 100%; box-shadow: 0 10px 25px -5px var(--accent-soft); }
            .primary-btn:hover { background: var(--accent-hover); transform: translateY(-3px); }
            .scrollbar-hide::-webkit-scrollbar { display: none; }
          `}} />
        </>
      )}
    </AnimatePresence>
  );
}
