import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/store/use-cart';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { useEffect } from 'react';

export function CartSidebar() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getSubtotal, restaurantName } = useCart();
  const [, setLocation] = useLocation();
  const subtotal = getSubtotal();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold">Your Order</h2>
                  {restaurantName && <p className="text-sm text-gray-500">From {restaurantName}</p>}
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center text-4xl">🛒</div>
                  <div>
                    <h3 className="text-xl font-bold font-display text-gray-900">Cart is empty</h3>
                    <p className="text-gray-500 mt-1 max-w-[250px] text-sm">Explore restaurants and add some delicious items.</p>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors">
                    Browse Restaurants
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.menuItemId}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex gap-4 bg-gray-50 p-4 rounded-2xl"
                      >
                        {item.imageUrl ? (
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-gray-200 flex items-center justify-center flex-shrink-0 text-2xl">🍽️</div>
                        )}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-semibold text-gray-900 leading-tight text-sm line-clamp-2">{item.name}</h4>
                            <button onClick={() => removeItem(item.menuItemId)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-orange-500">₹{(item.price * item.quantity).toFixed(2)}</span>
                            <div className="flex items-center bg-white rounded-full p-1 shadow-sm border border-gray-100">
                              <button onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center font-semibold text-sm">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-100">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-400 mb-5">Delivery fee & taxes at checkout.</p>
                <button
                  onClick={() => { setIsOpen(false); setLocation('/checkout'); }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
                >
                  Go to Checkout
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
