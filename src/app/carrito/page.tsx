"use client";

import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CarritoPage() {
  const [montado, setMontado] = useState(false);
  
  // Estados para manejar el envío
  const [codigoPostal, setCodigoPostal] = useState('');
  const [costoEnvio, setCostoEnvio] = useState(0);
  const [estadoEnvio, setEstadoEnvio] = useState<'pendiente' | 'calculado' | 'coordinar'>('pendiente');

  const cart = useCartStore((state) => state.cart) || [];
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  
  useEffect(() => {
    setMontado(true);
  }, []);

  const subtotal = cart.reduce((acc: number, item: any) => acc + (item.precio * (item.cantidad || 1)), 0);
  const totalFinal = subtotal + costoEnvio;

  // LÓGICA DE TARIFAS POR CÓDIGO POSTAL
  const calcularEnvio = () => {
    const cp = parseInt(codigoPostal);

    if (!cp) {
      setEstadoEnvio('pendiente');
      setCostoEnvio(0);
      return;
    }

    // --- ACÁ PODÉS EDITAR LOS PRECIOS Y CÓDIGOS POSTALES DE TU CLIENTA ---
    if (cp >= 1000 && cp <= 1499) {
      // Ejemplo: Rango para Capital Federal (CABA)
      setCostoEnvio(3000);
      setEstadoEnvio('calculado');
    } 
    else if (cp >= 1500 && cp <= 1900) {
      // Ejemplo: Rango para Gran Buenos Aires (GBA)
      setCostoEnvio(5500);
      setEstadoEnvio('calculado');
    } 
    else if (cp === 7100) {
      // Ejemplo: Un código postal exacto (ej: Dolores, cuna de la torta argentina)
      setCostoEnvio(1500);
      setEstadoEnvio('calculado');
    } 
    else {
      // Si pone un código postal que no está en la lista, el envío es a coordinar
      setCostoEnvio(0);
      setEstadoEnvio('coordinar');
    }
  };

  const enviarWhatsApp = () => {
    const numeroWhatsApp = "5491112345678"; // ACORDATE DE CAMBIAR ESTO POR EL DE ELLA

    let mensaje = "¡Hola! Quiero encargar la Auténtica Torta Argentina:%0A%0A";

    // Productos
    cart.forEach((item: any) => {
      const cantidad = item.cantidad || 1;
      const sub = item.precio * cantidad;
      mensaje += `▪ ${cantidad}x ${item.nombre} ($${sub.toLocaleString('es-AR')})%0A`;
    });

    mensaje += `%0A*Subtotal:* $${subtotal.toLocaleString('es-AR')}%0A`;

    // Envío
    if (estadoEnvio === 'calculado') {
      mensaje += `*Envío (CP ${codigoPostal}):* $${costoEnvio.toLocaleString('es-AR')}%0A`;
    } else if (estadoEnvio === 'coordinar') {
      mensaje += `*Envío (CP ${codigoPostal}):* A cotizar / coordinar por acá.%0A`;
    } else {
      mensaje += `*Envío:* A coordinar.%0A`;
    }

    // Total final
    mensaje += `%0A*Total estimado:* $${totalFinal.toLocaleString('es-AR')}%0A`;
    mensaje += `%0APor favor, confirmame la disponibilidad y cómo seguimos con el pago. ¡Gracias!`;

    const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
    window.open(url, '_blank');
  };

  if (!montado) return null;

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-5 text-center">
        <div className="w-20 h-20 bg-[#55121F]/10 rounded-full flex items-center justify-center mb-6 text-[#55121F]">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-serif text-gray-900 mb-4">Tu pedido está vacío</h1>
        <p className="text-gray-500 mb-8 font-light max-w-md">
          Todavía no elegiste ningún tamaño. Volvé al inicio para ver nuestras opciones de Torta Argentina.
        </p>
        <Link 
          href="/#variantes" 
          className="bg-[#55121F] text-[#FDFBF7] px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#3A0C15] transition-colors tracking-wide shadow-md"
        >
          Ver Opciones
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans pb-20 pt-24 px-5">
      <div className="max-w-3xl mx-auto">
        
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-bold font-serif text-gray-900">Resumen del Pedido</h1>
          <p className="text-gray-500 mt-2 font-light">Revisá tu selección y calculá el envío.</p>
        </header>

        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden mb-8">
          
          {/* LISTA DE PRODUCTOS */}
          <ul className="divide-y divide-gray-100">
            {cart.map((item: any) => (
              <li key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.imagen_url || '/logo.jpeg'} alt={item.nombre} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-lg font-bold font-serif text-gray-900">{item.nombre}</h3>
                  <p className="text-sm text-gray-500 mt-1">Cantidad: {item.cantidad || 1}</p>
                </div>
                
                <div className="flex flex-col items-center sm:items-end gap-3">
                  <span className="text-xl font-bold text-[#55121F]">
                    ${((item.precio * (item.cantidad || 1))).toLocaleString('es-AR')}
                  </span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors underline"
                  >
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>
          
          {/* SECCIÓN: CALCULAR ENVÍO */}
          <div className="p-6 bg-gray-50 border-t border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              ¿A dónde lo enviamos?
            </label>
            <div className="flex gap-3">
              <input 
                type="number" 
                placeholder="Ingresá tu Código Postal" 
                value={codigoPostal}
                onChange={(e) => setCodigoPostal(e.target.value)}
                className="flex-grow px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#55121F] focus:border-transparent transition-all"
              />
              <button 
                onClick={calcularEnvio}
                className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                Calcular
              </button>
            </div>
            
            {/* Mensajes de feedback del envío */}
            {estadoEnvio === 'calculado' && (
              <p className="text-sm text-[#25D366] font-medium mt-3 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                El costo de envío a tu zona es de ${costoEnvio.toLocaleString('es-AR')}.
              </p>
            )}
            {estadoEnvio === 'coordinar' && (
              <p className="text-sm text-amber-600 font-medium mt-3 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                Tu zona requiere cotización especial. Lo coordinaremos por WhatsApp.
              </p>
            )}
          </div>

          {/* FILA DE TOTALES */}
          <div className="bg-gray-100 p-6 flex flex-col gap-2 border-t border-gray-200">
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-serif">Subtotal:</span>
              <span className="font-medium">${subtotal.toLocaleString('es-AR')}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600 pb-3 border-b border-gray-300">
              <span className="font-serif">Envío:</span>
              <span className="font-medium">
                {estadoEnvio === 'calculado' ? `$${costoEnvio.toLocaleString('es-AR')}` : 
                 estadoEnvio === 'coordinar' ? 'A coordinar' : '-'}
              </span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-lg font-serif text-gray-800 font-bold">Total estimado:</span>
              <span className="text-2xl font-black text-[#55121F]">
                ${totalFinal.toLocaleString('es-AR')}
              </span>
            </div>
          </div>

        </div>

        {/* BOTÓN MÁGICO DE WHATSAPP */}
        <div className="flex justify-center md:justify-end">
          <button 
            onClick={enviarWhatsApp}
            className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Enviar pedido por WhatsApp
          </button>
        </div>

      </div>
    </main>
  );
}