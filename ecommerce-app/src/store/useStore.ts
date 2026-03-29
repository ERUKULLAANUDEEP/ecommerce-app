import { create } from 'zustand';
import type { Product, CartItem } from '../types';

interface StoreState {
  // Products state
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;

  // Navigation state
  currentView: 'home' | 'product' | 'cart';
  selectedProductId: string | null;
  searchQuery: string;
  navigate: (view: 'home' | 'product' | 'cart', productId?: string) => void;
  setSearchQuery: (query: string) => void;

  // Cart state
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  products: [],
  isLoading: false,
  error: null,
  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('http://localhost:3001/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      set({ products: data, isLoading: false });
    } catch (err) {
      set({ error: (err as Error).message, isLoading: false });
    }
  },

  currentView: 'home',
  selectedProductId: null,
  searchQuery: '',
  navigate: (view, productId) => {
    set({ currentView: view, selectedProductId: productId || null });
  },
  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  cart: [],
  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      });
    } else {
      set({ cart: [...cart, { ...product, quantity }] });
    }
  },
  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.id !== productId) });
  },
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set({
      cart: get().cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    });
  },
  clearCart: () => set({ cart: [] })
}));
