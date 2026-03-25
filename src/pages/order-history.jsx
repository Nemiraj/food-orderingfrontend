import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useOrders } from '@/store/use-orders';
import { Navbar } from '@/components/layout/Navbar';
import { Package, ArrowRight, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { apiGetOrders } from '@/lib/api';

function StatusBadge({ status }) {
  const styles = { placed: 'bg-blue-100 text-blue-700', preparing: 'bg-yellow-100 text-yellow-700', on_the_way: 'bg-orange-100 text-orange-600', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-600' };
  const labels = { placed: 'Placed', preparing: 'Preparing', on_the_way: 'On the Way', delivered: 'Delivered', cancelled: 'Cancelled' };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {labels[status] || status}
    </span>
  );
}

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiGetOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen pb-24" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h1 className="text-4xl font-display font-black mb-2 text-gray-900">My Orders</h1>
        <p className="text-gray-500 mb-8">View and track your recent orders.</p>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-orange-400" /></div>
        ) : orders.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">📦</div>
            <h3 className="text-2xl font-bold mb-2 text-gray-900">No orders yet</h3>
            <p className="text-gray-500 mb-6">Looks like you haven't ordered anything recently.</p>
            <Link href="/"><button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors shadow-lg shadow-orange-200">Start Ordering</button></Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:border-orange-200 hover:shadow-md transition-all group overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between p-6 gap-5">
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Package className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <h3 className="text-xl font-bold text-gray-900">{order.restaurantName}</h3>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="text-sm text-gray-400 font-medium mb-2">
                        {format(new Date(order.createdAt), "MMM d, yyyy 'at' h:mm a")} · {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-1 max-w-md">
                        {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex md:flex-col items-center md:items-end justify-between gap-3 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 flex-shrink-0">
                    <span className="text-2xl font-display font-black text-gray-900">₹{order.total.toFixed(2)}</span>
                    <Link href={`/order/${order._id}/tracking`}>
                      <button className="flex items-center gap-2 border border-gray-200 text-gray-600 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 font-semibold px-5 py-2 rounded-full transition-all text-sm">
                        {order.status === 'delivered' || order.status === 'cancelled' ? 'View Details' : 'Track Order'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
