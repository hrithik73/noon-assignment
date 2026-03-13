import { create } from 'zustand';

interface CartState {
  items: Map<string, number>;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  getItemCount: () => number;
  getItemQuantity: (productId: string) => number;
  triggerBounce: () => void;
  bounceKey: number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: new Map(),
  bounceKey: 0,

  addItem: (productId: string) => {
    set((state) => {
      const newItems = new Map(state.items);
      const currentQty = newItems.get(productId) || 0;
      newItems.set(productId, currentQty + 1);
      return { items: newItems, bounceKey: state.bounceKey + 1 };
    });
  },

  removeItem: (productId: string) => {
    set((state) => {
      const newItems = new Map(state.items);
      const currentQty = newItems.get(productId) || 0;
      if (currentQty > 1) {
        newItems.set(productId, currentQty - 1);
      } else {
        newItems.delete(productId);
      }
      return { items: newItems };
    });
  },

  getItemCount: () => {
    const { items } = get();
    let total = 0;
    items.forEach((qty) => {
      total += qty;
    });
    return total;
  },

  getItemQuantity: (productId: string) => {
    return get().items.get(productId) || 0;
  },

  triggerBounce: () => {
    set((state) => ({ bounceKey: state.bounceKey + 1 }));
  },
}));

export const selectItemCount = (state: CartState) => {
  let total = 0;
  state.items.forEach((qty) => {
    total += qty;
  });
  return total;
};

export const selectBounceKey = (state: CartState) => state.bounceKey;
