import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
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
            className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[var(--bg-primary)] z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-[var(--border)] flex justify-between items-center bg-[var(--bg-secondary)]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} className="text-[var(--accent)]" />
                <h2 className="text-xl font-bold">Shopping Bag</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-[var(--accent-soft)] rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="mb-6 p-10 bg-[var(--bg-secondary)] rounded-full text-[var(--accent)]">
                    <ShoppingBag size={64} />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Your bag is empty</h3>
                  <p className="text-[var(--text-secondary)] mb-8">Looks like you haven't added anything yet.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="w-full primary-btn"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 border border-[var(--border)] rounded-2xl bg-[var(--bg-secondary)] shadow-sm">
                      <div className="w-24 h-24 rounded-xl overflow-hidden bg-white border border-[var(--border)] flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold text-lg">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:bg-red-50 rounded-full p-1 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-3 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg p-1">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 hover:bg-[var(--accent-soft)] rounded transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="font-semibold w-6 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 hover:bg-[var(--accent-soft)] rounded transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="font-bold text-[var(--accent)]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-[var(--border)] bg-[var(--bg-secondary)]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg text-[var(--text-secondary)] font-medium">Subtotal</span>
                  <span className="text-2xl font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full primary-btn hover:shadow-lg transform transition-all active:scale-95 text-lg font-bold">
                  Checkout Now
                </button>
                <p className="text-xs text-center text-[var(--text-secondary)] mt-4">
                  Free shipping on orders over $100
                </p>
              </div>
            )}
          </motion.div>

          <style dangerouslySetInnerHTML={{ __html: `
            .fixed { position: fixed; }
            .inset-0 { top: 0; left: 0; right: 0; bottom: 0; }
            .right-0 { right: 0; }
            .top-0 { top: 0; }
            .bottom-0 { bottom: 0; }
            .z-\[100\] { z-index: 100; }
            .z-\[101\] { z-index: 101; }
            .bg-black\/40 { background: rgba(0,0,0,0.4); }
            .backdrop-blur-sm { backdrop-filter: blur(4px); }
            .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); }
            .w-full { width: 100%; }
            .max-w-md { max-width: 28rem; }
            .flex-col { display: flex; flex-direction: column; }
            .primary-btn { background: var(--accent); color: white; padding: 1rem 1.5rem; border-radius: 12px; font-weight: 600; width: 100%; border: none; cursor: pointer; transition: 0.2s; }
            .primary-btn:hover { background: var(--accent-hover); }
            .overflow-y-auto { overflow-y: auto; }
            .flex-1 { flex: 1; }
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            @media (max-width: 480px) {
              .max-w-md { max-width: 100%; }
            }
          `}} />
        </>
      )}
    </AnimatePresence>
  );
}
