export const RESTAURANTS = [
  {
    id: 1,
    name: "The Pizza Lab",
    category: "Pizza",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    minOrder: 15,
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    description: "Artisan pizzas crafted with house-made dough and premium toppings from local farms.",
    isOpen: true,
  },
  {
    id: 2,
    name: "Burger Republic",
    category: "Burgers",
    rating: 4.6,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 12,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    description: "Smash burgers, crispy fries and thick milkshakes. Made fresh every order.",
    isOpen: true,
  },
  {
    id: 3,
    name: "Sakura Sushi",
    category: "Sushi",
    rating: 4.9,
    deliveryTime: "30-45 min",
    deliveryFee: 3.99,
    minOrder: 20,
    imageUrl: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80",
    description: "Authentic Japanese sushi crafted daily by master chefs. Fresh fish, premium rice.",
    isOpen: true,
  },
  {
    id: 4,
    name: "Spice Garden",
    category: "Indian",
    rating: 4.7,
    deliveryTime: "35-50 min",
    deliveryFee: 2.49,
    minOrder: 18,
    imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    description: "Authentic North & South Indian cuisine. Rich curries, fresh naan, aromatic biryanis.",
    isOpen: true,
  },
  {
    id: 5,
    name: "Green Bowl",
    category: "Healthy",
    rating: 4.5,
    deliveryTime: "15-25 min",
    deliveryFee: 1.49,
    minOrder: 10,
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    description: "Nutritious and delicious bowls, salads and smoothies. Fuel your body the right way.",
    isOpen: true,
  },
  {
    id: 6,
    name: "Sweet Dreams",
    category: "Desserts",
    rating: 4.4,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 8,
    imageUrl: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80",
    description: "Handcrafted desserts, pastries and ice cream. Pure indulgence in every bite.",
    isOpen: false,
  },
];

export const MENU_ITEMS = [
  // Pizza Lab
  { id: 101, restaurantId: 1, name: "Margherita Classic", description: "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil", price: 14.99, category: "Signature Pizzas", imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 102, restaurantId: 1, name: "Truffle Mushroom", description: "Truffle cream, wild mushrooms, fontina, fresh thyme, parmesan", price: 19.99, category: "Signature Pizzas", imageUrl: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 103, restaurantId: 1, name: "Spicy Arrabbiata", description: "Spicy tomato sauce, salami, jalapeños, chili flakes, mozzarella", price: 17.99, category: "Signature Pizzas", imageUrl: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 104, restaurantId: 1, name: "Garlic Bread Sticks", description: "Fresh-baked bread, roasted garlic butter, herbs, dipping marinara", price: 6.99, category: "Sides & Starters", imageUrl: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 105, restaurantId: 1, name: "Caesar Salad", description: "Romaine, house-made dressing, croutons, parmesan shavings", price: 9.99, category: "Sides & Starters", imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 106, restaurantId: 1, name: "Tiramisu", description: "Classic Italian dessert with mascarpone, espresso, ladyfingers", price: 7.99, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80", isAvailable: true, isPopular: true },

  // Burger Republic
  { id: 201, restaurantId: 2, name: "Classic Smash", description: "Double smash patties, american cheese, pickles, mustard, onion", price: 12.99, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 202, restaurantId: 2, name: "BBQ Bacon Beast", description: "Thick patty, crispy bacon, BBQ sauce, coleslaw, cheddar, brioche bun", price: 15.99, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 203, restaurantId: 2, name: "Veggie Deluxe", description: "Black bean patty, avocado, roasted pepper, spinach, chipotle mayo", price: 13.99, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 204, restaurantId: 2, name: "Crispy Fries", description: "Double-fried golden fries, sea salt, house seasoning", price: 4.99, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 205, restaurantId: 2, name: "Onion Rings", description: "Beer-battered thick cut onion rings, served with ranch dip", price: 5.99, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 206, restaurantId: 2, name: "Chocolate Shake", description: "Thick and creamy hand-spun chocolate milkshake", price: 6.99, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80", isAvailable: true, isPopular: false },

  // Sakura Sushi
  { id: 301, restaurantId: 3, name: "Salmon Nigiri (6pc)", description: "Fresh Atlantic salmon over seasoned sushi rice, wasabi", price: 16.99, category: "Nigiri", imageUrl: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 302, restaurantId: 3, name: "Dragon Roll", description: "Shrimp tempura inside, avocado on top, eel sauce, sesame", price: 18.99, category: "Specialty Rolls", imageUrl: "https://images.unsplash.com/photo-1617196034099-57a7b5f29b27?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 303, restaurantId: 3, name: "Spicy Tuna Roll", description: "Fresh tuna, spicy mayo, cucumber, sesame seeds", price: 15.99, category: "Specialty Rolls", imageUrl: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 304, restaurantId: 3, name: "Miso Soup", description: "Traditional dashi broth, silken tofu, wakame, green onion", price: 4.99, category: "Starters", imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80", isAvailable: true, isPopular: false },

  // Spice Garden
  { id: 401, restaurantId: 4, name: "Butter Chicken", description: "Tender chicken in rich tomato-butter sauce, cream, aromatic spices", price: 16.99, category: "Mains", imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 402, restaurantId: 4, name: "Lamb Biryani", description: "Slow-cooked basmati rice with tender lamb, saffron, crispy onions", price: 18.99, category: "Mains", imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 403, restaurantId: 4, name: "Paneer Tikka", description: "Marinated cottage cheese, bell peppers, onions, tandoor-grilled", price: 14.99, category: "Mains", imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 404, restaurantId: 4, name: "Garlic Naan (3pc)", description: "Soft tandoor-baked flatbread with roasted garlic and butter", price: 5.99, category: "Breads", imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 405, restaurantId: 4, name: "Mango Lassi", description: "Thick yogurt drink blended with ripe Alphonso mangoes", price: 5.49, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1571006682768-f8b9e3d3eb81?w=400&q=80", isAvailable: true, isPopular: false },

  // Green Bowl
  { id: 501, restaurantId: 5, name: "Acai Power Bowl", description: "Acai blend, granola, fresh banana, blueberries, honey drizzle", price: 12.99, category: "Bowls", imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 502, restaurantId: 5, name: "Quinoa Harvest Bowl", description: "Quinoa, roasted sweet potato, chickpeas, kale, tahini dressing", price: 13.99, category: "Bowls", imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80", isAvailable: true, isPopular: false },
  { id: 503, restaurantId: 5, name: "Green Goddess Smoothie", description: "Spinach, banana, mango, coconut water, chia seeds", price: 8.99, category: "Smoothies", imageUrl: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=400&q=80", isAvailable: true, isPopular: true },

  // Sweet Dreams
  { id: 601, restaurantId: 6, name: "Belgian Waffles", description: "Crispy waffles, whipped cream, fresh strawberries, maple syrup", price: 9.99, category: "Waffles", imageUrl: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80", isAvailable: true, isPopular: true },
  { id: 602, restaurantId: 6, name: "Molten Lava Cake", description: "Warm chocolate cake with liquid center, vanilla ice cream", price: 8.99, category: "Cakes", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80", isAvailable: true, isPopular: true },
];

export const VALID_COUPONS = {
  'SAVE10': 10,
  'FIRST20': 20,
  'RUSH5': 5,
};
