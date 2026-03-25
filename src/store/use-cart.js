import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      restaurantName: null,
      deliveryFee: 0,
      isOpen: false,

      addItem: (newItem, restId, restName, fee) => {
        set((state) => {
          const isDifferentRestaurant = state.restaurantId !== null && state.restaurantId !== restId;
          let updatedItems = isDifferentRestaurant ? [] : [...state.items];
          const existingIndex = updatedItems.findIndex((i) => i.menuItemId === newItem.menuItemId);
          if (existingIndex > -1) {
            updatedItems[existingIndex] = { ...updatedItems[existingIndex], quantity: updatedItems[existingIndex].quantity + 1 };
          } else {
            updatedItems.push({ ...newItem, quantity: 1 });
          }
          return { items: updatedItems, restaurantId: restId, restaurantName: restName, deliveryFee: fee, isOpen: true };
        });
      },

      removeItem: (menuItemId) => {
        set((state) => {
          const updatedItems = state.items.filter((i) => i.menuItemId !== menuItemId);
          return {
            items: updatedItems,
            ...(updatedItems.length === 0 ? { restaurantId: null, restaurantName: null, deliveryFee: 0 } : {}),
          };
        });
      },

      updateQuantity: (menuItemId, quantity) => {
        if (quantity <= 0) { get().removeItem(menuItemId); return; }
        set((state) => ({
          items: state.items.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity } : i)),
        }));
      },

      clearCart: () => set({ items: [], restaurantId: null, restaurantName: null, deliveryFee: 0 }),
      setIsOpen: (isOpen) => set({ isOpen }),
      getSubtotal: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0),
      getTotal: () => {
        const sub = get().getSubtotal();
        return sub > 0 ? sub + get().deliveryFee : 0;
      },
    }),
    {
      name: 'foodrush-cart',
      partialize: (state) => ({ items: state.items, restaurantId: state.restaurantId, restaurantName: state.restaurantName, deliveryFee: state.deliveryFee }),
    }
  )
);
