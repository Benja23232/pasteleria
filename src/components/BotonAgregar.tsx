"use client";

import { useCartStore } from '@/store/useCartStore';

export default function BotonAgregar({ producto }: { producto: any }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <button 
      onClick={() => addToCart(producto)}
      className="bg-[#55121F] hover:bg-[#3A0C15] text-[#FDFBF7] px-5 py-2.5 rounded-xl transition-colors font-semibold shadow-md hover:shadow-lg transform active:scale-95"
    >
      Agregar
    </button>
  );
}