import { create } from 'zustand';

interface CartItem {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

interface CartStore {
  items: CartItem[];
  addToCart: (producto: any) => void;
  removeFromCart: (id: number) => void;
  totalItems: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  addToCart: (producto) => set((state) => {
    const existingItem = state.items.find((item) => item.id === producto.id);
    if (existingItem) {
      return {
        items: state.items.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        ),
      };
    }
    return { items: [...state.items, { ...producto, cantidad: 1 }] };
  }),

  removeFromCart: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id),
  })),

  totalItems: () => get().items.reduce((acc, item) => acc + item.cantidad, 0),
}));