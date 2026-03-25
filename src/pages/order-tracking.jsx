import { useRoute, Link } from 'wouter';
import { CheckCircle2, Clock, ChefHat, Bike, Package, XCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { apiGetOrder, apiUpdateOrderStatus } from '@/lib/api';

const STATUS_STEPS = [
  { id: 'placed', label: 'Order Placed', icon: Clock, desc: 'Your order has been received' },
  { id: 'preparing', label: 'Preparing', icon: ChefHat, desc: 'Chef is cooking your food' },
  { id: 'on_the_way', label: 'On the Way', icon: Bike, desc: 'Your order is heading to you' },
  { id: 'delivered', label: 'Delivered', icon: Package, desc: 'Enjoy your meal!' },
];
const STATUS_SEQUENCE = ['placed', 'preparing', 'on_the_way', 'delivered'];

export default function OrderTrackingPage() {
  const [, params] = useRoute('/order/:id/tracking');
  const orderId = params?.id;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    apiGetOrder(orderId).then(setOrder).catch(console.error).finally(() => setLoading(false));
  }, [orderId]);

  // Auto-advance status
  useEffect(() => {
    if (!order || order.status === 'delivered' || order.status === 'cancelled') return;
    const currentIndex = STATUS_SEQUENCE.indexOf(order.status);
    if (currentIndex < STATUS_SEQUENCE.length - 1) {
      const timer = setTimeout(async () => {
        try {
          const updated = await apiUpdateOrderStatus(orderId, STATUS_SEQUENCE[currentIndex + 1]);
          setOrder(updated);
        } catch { }
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [order?.status]);

  if (loading) return (
    <div className="min-h-screen" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="flex justify-center py-32"><Loader2 className="w-10 h-10 animate-spin text-orange-400" /></div>
    </div>
  );

  if (!order) return (
    <div className="min-h-screen" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="max-w-2xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Order not found</h2>
        <Link href="/"><button className="bg-orange-500 text-white px-6 py-2.5 rounded-full font-semibold">Return Home</button></Link>
      </div>
    </div>
  );

  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.id === order.status);
  const isCancelled = order.status === 'cancelled';

  const statusColors = { placed: 'bg-blue-100 text-blue-700', preparing: 'bg-yellow-100 text-yellow-700', on_the_way: 'bg-orange-100 text-orange-600', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-600' };
  const statusLabels = { placed: 'Placed', preparing: 'Preparing', on_the_way: 'On the Way', delivered: 'Delivered', cancelled: 'Cancelled' };

  return (
    <div className="min-h-screen pb-24" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-black text-gray-900">Track Order</h1>
            <p className="text-gray-500 mt-1">Order #{order._id.slice(-8).toUpperCase()}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
            {statusLabels[order.status] || order.status}
          </span>
        </div>

        {/* Progress */}
        {!isCancelled && (
          <div className="bg-white rounded-3xl p-6 mb-6 border border-gray-100 shadow-sm">
            <div className="relative">
              <div className="absolute top-6 left-6 right-6 h-0.5 bg-gray-100" />
              <div className="absolute top-6 left-6 h-0.5 bg-orange-500 transition-all duration-700"
                style={{ width: `${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%` }} />
              <div className="relative flex justify-between">
                {STATUS_STEPS.map((step, i) => {
                  const isComplete = i < currentStepIndex;
                  const isCurrent = i === currentStepIndex;
                  const Icon = step.icon;
                  return (
                    <div key={step.id} className="flex flex-col items-center gap-2 w-20 text-center">
                      <motion.div animate={isCurrent ? { scale: [1, 1.1, 1] } : {}} transition={{ repeat: Infinity, duration: 2 }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 z-10 transition-all ${isComplete ? 'bg-orange-500 border-orange-500 text-white' :
                            isCurrent ? 'bg-white border-orange-500 text-orange-500 shadow-lg shadow-orange-200' :
                              'bg-white border-gray-200 text-gray-300'
                          }`}
                      >
                        {isComplete ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-5 h-5" />}
                      </motion.div>
                      <div>
                        <p className={`text-xs font-bold ${isCurrent ? 'text-orange-500' : isComplete ? 'text-gray-700' : 'text-gray-400'}`}>{step.label}</p>
                        {isCurrent && <p className="text-xs text-gray-400 mt-0.5 leading-tight">{step.desc}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {isCancelled && (
          <div className="bg-red-50 border border-red-200 rounded-3xl p-6 mb-6 flex items-center gap-4">
            <XCircle className="w-10 h-10 text-red-500 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-red-700">Order Cancelled</h3>
              <p className="text-sm text-red-500">This order has been cancelled.</p>
            </div>
          </div>
        )}

        {/* Order details */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-display font-bold text-gray-900 mb-4">Order Details</h3>
          <p className="text-sm text-gray-500 mb-3">From <span className="font-semibold text-gray-800">{order.restaurantName}</span></p>
          <div className="space-y-2 mb-5">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-gray-700">{item.quantity}× {item.name}</span>
                <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4 space-y-1 text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{order.subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-500"><span>Delivery fee</span><span>₹{order.deliveryFee.toFixed(2)}</span></div>
            {order.discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹{order.discount.toFixed(2)}</span></div>}
            <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-100"><span>Total</span><span>₹{order.total.toFixed(2)}</span></div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
            <p><span className="font-medium text-gray-700">Delivering to:</span> {order.customerAddress}</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/"><button className="text-orange-500 font-semibold hover:underline">← Back to Home</button></Link>
        </div>
      </div>
    </div>
  );
}
