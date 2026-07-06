import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Producto {
  id: string;
  nombre: string;
  precio: number;
  imagen_url?: string;
  cantidad?: number;
}

interface CartState {
  cart: Producto[];
  addToCart: (producto: Producto) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void; // <-- 1. Agregamos la función al "molde"
  totalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      
      addToCart: (producto) => set((state) => {
        const existe = state.cart.find((p) => p.id === producto.id);
        if (existe) {
          return {
            cart: state.cart.map((p) =>
              p.id === producto.id ? { ...p, cantidad: (p.cantidad || 1) + 1 } : p
            ),
          };
        }
        return { cart: [...state.cart, { ...producto, cantidad: 1 }] };
      }),

      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((p) => p.id !== id),
      })),

      // <-- 2. Creamos la función que resetea el carrito dejándolo vacío
      clearCart: () => set({ cart: [] }), 

      totalItems: () => {
        return get().cart.reduce((total, item) => total + (item.cantidad || 1), 0);
      },
    }),
    {
      name: 'torta-argentina-storage',
    }
  )
);