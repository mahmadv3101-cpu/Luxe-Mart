import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, Theme, Address } from '@/types';

interface CartStore {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number, size?: string, color?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,
      subtotal: 0,
      addItem: (product, quantity = 1, size, color) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.product._id === product._id && item.size === size && item.color === color
          );
          if (existingIndex > -1) {
            const items = [...state.items];
            items[existingIndex].quantity += quantity;
            return {
              items,
              itemCount: state.itemCount + quantity,
              subtotal: state.subtotal + product.price * quantity,
            };
          }
          const newItem: CartItem = { product, quantity, size, color };
          return {
            items: [...state.items, newItem],
            itemCount: state.itemCount + quantity,
            subtotal: state.subtotal + product.price * quantity,
          };
        });
      },
      removeItem: (productId) => {
        set((state) => {
          const item = state.items.find((i) => i.product._id === productId);
          if (!item) return state;
          return {
            items: state.items.filter((i) => i.product._id !== productId),
            itemCount: state.itemCount - item.quantity,
            subtotal: state.subtotal - item.product.price * item.quantity,
          };
        });
      },
      updateQuantity: (productId, quantity) => {
        set((state) => {
          const item = state.items.find((i) => i.product._id === productId);
          if (!item) return state;
          const diff = quantity - item.quantity;
          return {
            items: state.items.map((i) =>
              i.product._id === productId ? { ...i, quantity } : i
            ),
            itemCount: state.itemCount + diff,
            subtotal: state.subtotal + item.product.price * diff,
          };
        });
      },
      clearCart: () => set({ items: [], itemCount: 0, subtotal: 0 }),
      isInCart: (productId) => get().items.some((item) => item.product._id === productId),
    }),
    { name: 'luxe-cart' }
  )
);

interface WishlistStore {
  items: string[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (productId) =>
        set((state) => ({
          items: state.items.includes(productId) ? state.items : [...state.items, productId],
        })),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((id) => id !== productId),
        })),
      toggleItem: (productId) => {
        const { items } = get();
        if (items.includes(productId)) {
          set({ items: items.filter((id) => id !== productId) });
        } else {
          set({ items: [...items, productId] });
        }
      },
      isInWishlist: (productId) => get().items.includes(productId),
    }),
    { name: 'luxe-wishlist' }
  )
);

interface CompareStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  isInCompare: (productId: string) => boolean;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          if (state.items.length >= 4) return state;
          if (state.items.find((p) => p._id === product._id)) return state;
          return { items: [...state.items, product] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((p) => p._id !== productId),
        })),
      clearAll: () => set({ items: [] }),
      isInCompare: (productId) => get().items.some((p) => p._id === productId),
    }),
    { name: 'luxe-compare' }
  )
);

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'luxe-theme' }
  )
);

interface UIStore {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isCartOpen: boolean;
  isQuickViewOpen: boolean;
  quickViewProduct: Product | null;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setCartOpen: (open: boolean) => void;
  setQuickViewOpen: (open: boolean, product?: Product | null) => void;
}

export const useUIStore = create<UIStore>()((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isCartOpen: false,
  isQuickViewOpen: false,
  quickViewProduct: null,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setCartOpen: (open) => set({ isCartOpen: open }),
  setQuickViewOpen: (open, product = null) =>
    set({ isQuickViewOpen: open, quickViewProduct: product }),
}));

interface AddressStore {
  addresses: Address[];
  setAddresses: (addresses: Address[]) => void;
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  removeAddress: (id: string) => void;
}

export const useAddressStore = create<AddressStore>()(
  persist(
    (set) => ({
      addresses: [],
      setAddresses: (addresses) => set({ addresses }),
      addAddress: (address) =>
        set((state) => ({
          addresses: [...state.addresses, address],
        })),
      updateAddress: (id, updated) =>
        set((state) => ({
          addresses: state.addresses.map((a) =>
            a._id === id ? { ...a, ...updated } : a
          ),
        })),
      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a._id !== id),
        })),
    }),
    { name: 'luxe-addresses' }
  )
);

interface FilterStore {
  selectedCategory: string | null;
  selectedBrands: string[];
  priceRange: [number, number];
  selectedSizes: string[];
  selectedColors: string[];
  minRating: number;
  sortBy: string;
  viewMode: 'grid' | 'list';
  setCategory: (category: string | null) => void;
  setBrands: (brands: string[]) => void;
  setPriceRange: (range: [number, number]) => void;
  setSizes: (sizes: string[]) => void;
  setColors: (colors: string[]) => void;
  setRating: (rating: number) => void;
  setSortBy: (sort: string) => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  clearFilters: () => void;
}

export const useFilterStore = create<FilterStore>()((set) => ({
  selectedCategory: null,
  selectedBrands: [],
  priceRange: [0, 5000],
  selectedSizes: [],
  selectedColors: [],
  minRating: 0,
  sortBy: 'newest',
  viewMode: 'grid',
  setCategory: (category) => set({ selectedCategory: category }),
  setBrands: (brands) => set({ selectedBrands: brands }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSizes: (sizes) => set({ selectedSizes: sizes }),
  setColors: (colors) => set({ selectedColors: colors }),
  setRating: (rating) => set({ minRating: rating }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setViewMode: (mode) => set({ viewMode: mode }),
  clearFilters: () =>
    set({
      selectedCategory: null,
      selectedBrands: [],
      priceRange: [0, 5000],
      selectedSizes: [],
      selectedColors: [],
      minRating: 0,
    }),
}));
