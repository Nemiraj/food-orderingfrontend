import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Search, Star, Clock, Bike, ArrowRight, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { motion } from 'framer-motion';
import { apiGetRestaurants } from '@/lib/api';

const CATEGORIES = [
  { name: 'All', icon: '🍽️' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'Sushi', icon: '🍣' },
  { name: 'Indian', icon: '🍛' },
  { name: 'Healthy', icon: '🥗' },
  { name: 'Desserts', icon: '🍰' },
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = {};
    if (category !== 'All') params.category = category;
    if (search) params.search = search;
    setLoading(true);
    apiGetRestaurants(params)
      .then(setRestaurants)
      .catch(() => setRestaurants([]))
      .finally(() => setLoading(false));
  }, [search, category]);

  return (
    <div className="min-h-screen pb-20" style={{ background: 'hsl(30,33%,98%)' }}>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-12 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80" alt="Food background" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(30,33%,98%)] via-[hsl(30,33%,98%)]/70 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
              ⚡ Delivery in under 30 minutes
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight text-gray-900 mb-6">
              Craving something{' '}
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">delicious?</span>
            </h1>
            <p className="text-xl text-gray-500 mb-10 max-w-lg leading-relaxed">
              Get the best food from top local restaurants delivered straight to your door. Fast, fresh, and hot.
            </p>

            <div className="bg-white p-2 rounded-2xl shadow-2xl shadow-black/10 flex gap-2 border border-gray-100 max-w-xl">
              <div className="flex items-center gap-3 flex-1 px-3">
                <Search className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search for restaurants or dishes..."
                  className="w-full py-2 text-gray-800 placeholder-gray-400 bg-transparent outline-none font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-xl transition-colors shadow-lg shadow-orange-200">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="grid grid-cols-3 gap-4 mb-12 max-w-lg">
          {[{ val: '50+', label: 'Restaurants' }, { val: '30min', label: 'Avg Delivery' }, { val: '4.8★', label: 'Rating' }].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl font-display font-black text-gray-900">{s.val}</div>
              <div className="text-xs text-gray-400 font-medium mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-10 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button key={cat.name} onClick={() => setCategory(cat.name)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${category === cat.name
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                  : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-100'
                }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Restaurants grid */}
        <h2 className="text-3xl font-display font-black text-gray-900 mb-6">
          {category === 'All' ? 'All Restaurants' : category}
          {search && <span className="text-orange-500"> · "{search}"</span>}
        </h2>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-orange-400" />
          </div>
        ) : restaurants.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-500">Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((r, i) => (
              <motion.div key={r._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={`/restaurant/${r._id}`}>
                  <div className={`bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group ${!r.isOpen ? 'opacity-60' : ''}`}>
                    <div className="relative h-48 overflow-hidden">
                      <img src={r.imageUrl} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {!r.isOpen && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="bg-white text-gray-900 font-bold px-4 py-2 rounded-full text-sm">Closed</span>
                        </div>
                      )}
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        {r.rating}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-lg font-display font-bold text-gray-900">{r.name}</h3>
                        <span className="text-xs font-semibold bg-orange-50 text-orange-500 px-2.5 py-1 rounded-full ml-2 flex-shrink-0">{r.category}</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3 line-clamp-2">{r.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-400 font-medium">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{r.deliveryTime}</span>
                        <span className="flex items-center gap-1"><Bike className="w-3.5 h-3.5" />₹{r.deliveryFee.toFixed(2)} delivery</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
