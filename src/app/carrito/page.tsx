"use client";

import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';

export default function CarritoPage() {
  const { items, removeFromCart } = useCartStore();

  // Calcular el total de la compra
  const total = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  // --- ESTADO: CARRITO VACÍO ---
  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-5 bg-[#FDFBF7]">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-center max-w-md w-full">
          {/* Ícono de bolsa vacía con el tono de la marca */}
          <div className="w-24 h-24 bg-[#55121F]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#55121F]">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2 font-serif">Tu carrito está vacío</h1>
          <p className="text-gray-500 mb-8 font-light">Parece que aún no has agregado ninguna de nuestras especialidades.</p>
          
          <Link 
            href="/tienda" 
            className="inline-block w-full bg-[#55121F] hover:bg-[#3A0C15] text-[#FDFBF7] px-6 py-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 tracking-wide"
          >
            Explorar Productos
          </Link>
        </div>
      </main>
    );
  }

  // --- ESTADO: CARRITO CON PRODUCTOS ---
  return (
    <main className="min-h-screen bg-[#FDFBF7] py-12 md:py-20 px-5">
      <div className="max-w-3xl mx-auto">
        
        {/* Encabezado */}
        <div className="flex justify-between items-end mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#55121F] font-serif">
            Tu Pedido
          </h1>
          <Link href="/tienda" className="text-[#55121F] font-semibold hover:underline mb-1 text-sm md:text-base">
            Seguir comprando
          </Link>
        </div>
        
        {/* Contenedor Principal */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          {/* Lista de Productos */}
          <div className="p-6 md:p-8">
            {items.map((item) => (
              <div 
                key={item.id} 
                className="flex justify-between items-center py-5 border-b border-gray-100 last:border-0 group"
              >
                {/* Info del Producto */}
                <div className="flex flex-col">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#55121F] transition-colors font-serif">
                    {item.nombre}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1 font-light">
                    Cantidad: <span className="font-semibold text-gray-700">{item.cantidad}</span> x ${item.precio.toLocaleString('es-AR')}
                  </p>
                </div>

                {/* Precio Total e Ícono Eliminar */}
                <div className="flex items-center gap-4 md:gap-8">
                  <span className="font-black text-xl text-gray-900">
                    ${(item.precio * item.cantidad).toLocaleString('es-AR')}
                  </span>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                    title="Eliminar producto"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sección de Total y Botón de Pago */}
          <div className="bg-[#FDFBF7]/50 p-6 md:p-8 border-t border-gray-100">
            
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="font-bold text-gray-700">${total.toLocaleString('es-AR')}</span>
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold text-gray-900 font-serif">Total a pagar</span>
              <span className="text-3xl font-black text-[#55121F]">
                ${total.toLocaleString('es-AR')}
              </span>
            </div>

            {/* Botón premium oscuro */}
            <button className="w-full bg-[#2A0910] hover:bg-black text-[#FDFBF7] py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-[#2A0910]/20 transform hover:-translate-y-1 flex justify-center items-center gap-3 tracking-wide">
              {/* Ícono de WhatsApp */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Enviar pedido por WhatsApp
            </button>
            <p className="text-center text-gray-400 text-xs mt-4 font-light">
              El pago se coordina directamente con nosotros.
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}