import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ShoppingBag, Clock, User, LogOut, ChevronDown } from 'lucide-react';
import { useCart } from '../../store/use-cart';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { AuthModal } from './AuthModal';

export function Navbar() {
  const [location] = useLocation();
  const cartItems = useCart((state) => state.items);
  const setIsOpen = useCart((state) => state.setIsOpen);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const { user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 w-full glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform">
                <span className="text-white text-xl">🍔</span>
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Todoom
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/orders" className="text-gray-500 hover:text-gray-900 font-medium flex items-center gap-2 transition-colors px-4 py-2 rounded-full hover:bg-gray-100">
                <Clock className="w-4 h-4" />
                My Orders
              </Link>

              <button onClick={() => setIsOpen(true)} className="relative flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-full transition-colors shadow-lg shadow-orange-200">
                <ShoppingBag className="w-5 h-5" />
                <span>Cart</span>
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="bg-white text-orange-500 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {user ? (
                <div className="relative">
                  <button onClick={() => setShowUserMenu((v) => !v)} className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                      <span className="text-orange-600 font-bold text-sm">{user.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{user.name.split(' ')[0]}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }} transition={{ duration: 0.15 }} className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-bold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-400 truncate">{user.email}</p>
                        </div>
                        <Link href="/orders" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors w-full">
                          <Clock className="w-4 h-4 text-gray-400" />
                          My Orders
                        </Link>
                        <button onClick={() => { logout(); setShowUserMenu(false); }} className="flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors w-full">
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button onClick={() => setShowAuthModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors font-semibold text-sm text-gray-700">
                  <User className="w-4 h-4" />
                  Sign In
                </button>
              )}
            </div>

            <div className="flex md:hidden items-center gap-3">
              <button className="relative p-2" onClick={() => setIsOpen(true)}>
                <ShoppingBag className="w-6 h-6 text-gray-700" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{totalItems}</span>
                )}
              </button>
              {user ? (
                <button onClick={logout} className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <span className="text-orange-600 font-bold text-sm">{user.name.charAt(0).toUpperCase()}</span>
                </button>
              ) : (
                <button onClick={() => setShowAuthModal(true)} className="p-2">
                  <User className="w-6 h-6 text-gray-700" />
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
}
