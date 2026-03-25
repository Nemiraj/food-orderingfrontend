const BASE = import.meta.env.VITE_API_URL || 'https://food-orderingbackend-2.onrender.com/api';

function getToken() {
  return localStorage.getItem('foodrush_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

// Auth
export const apiRegister = (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) });
export const apiLogin = (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) });
export const apiGetMe = () => request('/auth/me');
export const apiUpdateProfile = (body) => request('/auth/profile', { method: 'PATCH', body: JSON.stringify(body) });

// Restaurants
export const apiGetRestaurants = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/restaurants${qs ? '?' + qs : ''}`);
};
export const apiGetRestaurant = (id) => request(`/restaurants/${id}`);

// Menu
export const apiGetMenu = (restaurantId) => request(`/menu?restaurantId=${restaurantId}`);

// Orders
export const apiPlaceOrder = (body) => request('/orders', { method: 'POST', body: JSON.stringify(body) });
export const apiGetOrders = () => request('/orders');
export const apiGetOrder = (id) => request(`/orders/${id}`);
export const apiUpdateOrderStatus = (id, status) =>
  request(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });

// Coupons
export const apiValidateCoupon = (code) =>
  request('/coupons/validate', { method: 'POST', body: JSON.stringify({ code }) });
