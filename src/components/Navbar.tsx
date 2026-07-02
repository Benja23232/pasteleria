"use client";

import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';

export default function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    // Fondo bordó oscuro con un poco de transparencia para mantener el efecto moderno
    <nav className="bg-[#55121F]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#3b0b14] shadow-md">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        
        {/* Logo de texto - Si más adelante querés poner la imagen del logo acá, se puede */}
        <Link href="/" className="text-3xl font-serif text-[#FDFBF7] tracking-wider hover:opacity-80 transition-opacity">
          Pastelería<span className="text-white/50">.</span>
        </Link>

        <div className="flex items-center gap-8 md:gap-10">
          
          {/* Enlaces */}
          <div className="hidden md:flex gap-8 text-lg font-medium tracking-wide text-[#FDFBF7]/80">
            <Link href="/" className="hover:text-[#FDFBF7] transition-colors">
              Inicio
            </Link>
            <Link href="/productos" className="hover:text-[#FDFBF7] transition-colors">
              Tienda
            </Link>
            <Link href="/sobre-mi" className="hover:text-[#FDFBF7] transition-colors">
              Sobre mí
            </Link>
          </div>

          {/* Ícono del Carrito */}
          <Link 
            href="/carrito" 
            className="relative p-2 text-[#FDFBF7]/80 hover:text-[#FDFBF7] transition-colors group"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            
            <span className="absolute top-0 right-0 bg-white text-[#55121F] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-[#55121F] shadow-sm">
              {totalItems}
            </span>
          </Link>

        </div>
      </div>
    </nav>
  );
}