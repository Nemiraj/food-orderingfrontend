import { useState } from 'react';
import { useLocation, Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { ArrowLeft, CreditCard, Banknote, Wallet, Ticket, Loader2 } from 'lucide-react';
import { useCart } from '@/store/use-cart';
import { useAuth } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { apiPlaceOrder, apiValidateCoupon } from '@/lib/api';

export default function CheckoutPage() {
  const [, setLocation] = useLocation();
  const { items, restaurantId, restaurantName, getSubtotal, deliveryFee, clearCart } = useCart();
  const { user } = useAuth();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      customerName: user?.name || '',
      customerPhone: user?.phone || '',
      customerAddress: user?.address || '',
      paymentMethod: 'card',
    },
  });

  const paymentMethod = watch('paymentMethod');
  const subtotal = getSubtotal();
  const finalTotal = Math.max(0, subtotal + deliveryFee - discount);

  if (items.length === 0) { setLocation('/'); return null; }

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setCouponMsg('');
    try {
      const res = await apiValidateCoupon(couponCode);
      setDiscount(res.discount);
      setCouponMsg(`✅ ${res.message}`);
    } catch (err) {
      setDiscount(0);
      setCouponMsg(`❌ ${err.message}`);
    } finally {
      setCouponLoading(false);
    }
  };

  const onSubmit = async (data) => {
    if (!restaurantId || !restaurantName) return;
    setIsSubmitting(true);
    setError('');
    try {
      const order = await apiPlaceOrder({
        restaurantId,
        restaurantName,
        customerName: data.customerName,
        customerAddress: data.customerAddress,
        customerPhone: data.customerPhone,
        paymentMethod: data.paymentMethod,
        items: items.map((i) => ({ menuItemId: i.menuItemId, name: i.name, price: i.price, quantity: i.quantity })),
        subtotal,
        deliveryFee,
        discount,
        total: finalTotal,
        couponCode,
      });
      clearCart();
      setLocation(`/order/${order._id}/tracking`);
    } catch (err) {
      setError(err.message || 'Failed to place order. Please try again.');
      setIsSubmitting(false);
    }
  };

  const PAYMENT_OPTIONS = [
    { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
    { id: 'cash', label: 'Cash on Delivery', icon: Banknote },
    { id: 'wallet', label: 'Digital Wallet', icon: Wallet },
  ];

  return (
    <div className="min-h-screen pb-24" style={{ background: 'hsl(30,20%,96%)' }}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Link href="/"><button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-medium mb-6 transition-colors"><ArrowLeft className="w-4 h-4" />Back</button></Link>
        <h1 className="text-4xl font-display font-black text-gray-900 mb-8">Checkout</h1>

        {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-6 font-medium">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left column */}
          <div className="lg:col-span-3 space-y-6">
            {/* Delivery details */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-display font-bold mb-5">Delivery Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-600 mb-1.5 block">Full Name</label>
                  <input {...register('customerName', { required: 'Name is required', minLength: { value: 2, message: 'Name too short' } })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-medium" placeholder="Your full name" />
                  {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 mb-1.5 block">Phone Number</label>
                  <input {...register('customerPhone', { required: 'Phone is required', minLength: { value: 10, message: 'Enter a valid phone number' } })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-medium" placeholder="+1 234 567 8900" />
                  {errors.customerPhone && <p className="text-red-500 text-xs mt-1">{errors.customerPhone.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 mb-1.5 block">Delivery Address</label>
                  <textarea {...register('customerAddress', { required: 'Address is required', minLength: { value: 5, message: 'Address too short' } })}
                    rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm font-medium resize-none" placeholder="Full delivery address" />
                  {errors.customerAddress && <p className="text-red-500 text-xs mt-1">{errors.customerAddress.message}</p>}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-display font-bold mb-5">Payment Method</h2>
              <div className="space-y-3">
                {PAYMENT_OPTIONS.map(({ id, label, icon: Icon }) => (
                  <label key={id} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === id ? 'border-orange-400 bg-orange-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <input type="radio" {...register('paymentMethod')} value={id} className="sr-only" />
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-gray-800">{label}</span>
                    {paymentMethod === id && <div className="ml-auto w-5 h-5 rounded-full border-2 border-orange-500 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-orange-500" /></div>}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm sticky top-24">
              <h2 className="text-xl font-display font-bold mb-5">Order Summary</h2>
              <p className="text-sm text-gray-500 mb-4">From <span className="font-semibold text-gray-800">{restaurantName}</span></p>

              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item.menuItemId} className="flex justify-between text-sm">
                    <span className="text-gray-700">{item.quantity}× {item.name}</span>
                    <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2 text-sm mb-5">
                <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-500"><span>Delivery fee</span><span>₹{deliveryFee.toFixed(2)}</span></div>
                {discount > 0 && <div className="flex justify-between text-green-600 font-medium"><span>Discount</span><span>-₹{discount.toFixed(2)}</span></div>}
                <div className="flex justify-between text-gray-900 font-bold text-base pt-2 border-t border-gray-100"><span>Total</span><span>₹{finalTotal.toFixed(2)}</span></div>
              </div>

              {/* Coupon */}
              <div className="mb-5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Coupon code"
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none font-medium" />
                  </div>
                  <button type="button" onClick={handleApplyCoupon} disabled={couponLoading}
                    className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors disabled:opacity-60 flex items-center gap-1">
                    {couponLoading && <Loader2 className="w-3 h-3 animate-spin" />}
                    Apply
                  </button>
                </div>
                {couponMsg && <p className="text-xs mt-1.5 font-medium text-gray-600">{couponMsg}</p>}
              </div>

              <button type="submit" disabled={isSubmitting}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-4 rounded-2xl transition-colors shadow-lg shadow-orange-200 flex items-center justify-center gap-2">
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                Place Order · ₹{finalTotal.toFixed(2)}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">Try: SAVE10, FIRST20, RUSH5</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
