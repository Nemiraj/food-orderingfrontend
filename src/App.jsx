import { Switch, Route } from 'wouter';
import { CartSidebar } from '@/components/layout/CartSidebar';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { AuthModal } from '@/components/layout/AuthModal';
import { useState } from 'react';
import Home from './pages/home';
import RestaurantPage from './pages/restaurant';
import CheckoutPage from './pages/checkout';
import OrderTrackingPage from './pages/order-tracking';
import OrderHistoryPage from './pages/order-history';
import NotFound from './pages/not-found';

function ProtectedRoute({ component: Component }) {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!user) return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl mb-2">🔐</div>
        <h2 className="text-2xl font-display font-black text-gray-900">Sign in required</h2>
        <p className="text-gray-500">Please sign in to access this page.</p>
        <button onClick={() => setShowAuth(true)} className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-full transition-colors shadow-lg shadow-orange-200 mt-2">
          Sign In
        </button>
      </div>
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );

  return <Component />;
}

function AppRoutes() {
  return (
    <div className="relative min-h-screen">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/restaurant/:id" component={RestaurantPage} />
        <Route path="/checkout"><ProtectedRoute component={CheckoutPage} /></Route>
        <Route path="/order/:id/tracking"><ProtectedRoute component={OrderTrackingPage} /></Route>
        <Route path="/orders"><ProtectedRoute component={OrderHistoryPage} /></Route>
        <Route component={NotFound} />
      </Switch>
      <CartSidebar />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
