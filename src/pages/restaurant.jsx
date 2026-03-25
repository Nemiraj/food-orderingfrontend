import { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { ArrowLeft, Star, Clock, Bike, Plus, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { useCart } from '@/store/use-cart';
import { motion } from 'framer-motion';
import { apiGetRestaurant, apiGetMenu } from '@/lib/api';

export default function RestaurantPage() {
  const [, params] = useRoute('/restaurant/:id');
  const id = params?.id;
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const { addItem, items } = useCart();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([apiGetRestaurant(id), apiGetMenu(id)])
      .then(([rest, menu]) => { setRestaurant(rest); setMenuItems(menu); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="flex justify-center py-32"><Loader2 className="w-10 h-10 animate-spin text-orange-400" /></div>
    </div>
  );

  if (!restaurant) return (
    <div className="min-h-screen" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="max-w-2xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Restaurant not found</h2>
        <Link href="/"><button className="bg-orange-500 text-white px-6 py-2.5 rounded-full font-semibold">Return Home</button></Link>
      </div>
    </div>
  );

  const categories = ['All', ...new Set(menuItems.map((i) => i.category))];
  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter((i) => i.category === activeCategory);
  const getCartQty = (itemId) => items.find((i) => i.menuItemId === itemId)?.quantity || 0;

  return (
    <div className="min-h-screen pb-24" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />

      {/* Hero */}
      <div className="relative h-72 overflow-hidden">
        <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute top-4 left-4">
          <Link href="/"><button className="flex items-center gap-2 bg-white/90 backdrop-blur-sm text-gray-800 font-semibold px-4 py-2 rounded-full text-sm hover:bg-white transition-colors"><ArrowLeft className="w-4 h-4" />Back</button></Link>
        </div>
        <div className="absolute bottom-6 left-6 text-white">
          <span className="text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-2 inline-block">{restaurant.category}</span>
          <h1 className="text-4xl font-display font-black">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
            <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />{restaurant.rating}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{restaurant.deliveryTime}</span>
            <span className="flex items-center gap-1"><Bike className="w-3.5 h-3.5" />₹{restaurant.deliveryFee.toFixed(2)} delivery</span>
          </div>
        </div>
        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-white text-gray-900 font-bold px-6 py-3 rounded-2xl text-lg">Currently Closed</span>
          </div>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8">
        {/* Category filter */}
        <div className="flex gap-3 overflow-x-auto pb-3 mb-8">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="space-y-4">
          {filtered.map((item, i) => {
            const qty = getCartQty(item._id);
            return (
              <motion.div key={item._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="bg-white rounded-2xl p-4 flex gap-4 items-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <img src={item.imageUrl} alt={item.name} className="w-24 h-24 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    {item.isPopular && <span className="text-xs bg-orange-100 text-orange-600 font-semibold px-2 py-0.5 rounded-full flex-shrink-0">Popular</span>}
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-2">{item.description}</p>
                  <p className="text-lg font-display font-black text-gray-900">₹{item.price.toFixed(2)}</p>
                </div>
                <button
                  disabled={!restaurant.isOpen}
                  onClick={() => addItem(
                    { menuItemId: item._id, name: item.name, price: item.price },
                    restaurant._id, restaurant.name, restaurant.deliveryFee
                  )}
                  className={`flex items-center gap-1.5 font-semibold px-4 py-2.5 rounded-xl text-sm transition-all flex-shrink-0 ${!restaurant.isOpen ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
                      qty > 0 ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-orange-50 text-orange-600 hover:bg-orange-100 border border-orange-200'
                    }`}
                >
                  <Plus className="w-4 h-4" />
                  {qty > 0 ? `Add (${qty})` : 'Add'}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
