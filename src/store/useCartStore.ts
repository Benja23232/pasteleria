import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Definimos qué forma tiene un producto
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
  totalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      
      addToCart: (producto) => set((state) => {
        // Nos fijamos si la torta ya está en el carrito
        const existe = state.cart.find((p) => p.id === producto.id);
        
        if (existe) {
          // Si ya está, le sumamos 1 a la cantidad
          return {
            cart: state.cart.map((p) =>
              p.id === producto.id ? { ...p, cantidad: (p.cantidad || 1) + 1 } : p
            ),
          };
        }
        // Si no está, la agregamos con cantidad 1
        return { cart: [...state.cart, { ...producto, cantidad: 1 }] };
      }),

      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((p) => p.id !== id),
      })),

      totalItems: () => {
        return get().cart.reduce((total, item) => total + (item.cantidad || 1), 0);
      },
    }),
    {
      name: 'torta-argentina-storage', // Nombre del archivo invisible que se guarda en el navegador
    }
  )
);