"use client";

import { useCartStore } from '@/store/useCartStore';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CarritoPage() {
  const [montado, setMontado] = useState(false);
  const [codigoPostal, setCodigoPostal] = useState('');
  const [costoEnvio, setCostoEnvio] = useState(0);
  const [estadoEnvio, setEstadoEnvio] = useState<'pendiente' | 'calculado' | 'coordinar'>('pendiente');
  const [cargando, setCargando] = useState(false);

  const cart = useCartStore((state) => state.cart) || [];
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart || (() => {})); // Por si tenés una función de limpiar carrito
  
  useEffect(() => {
    setMontado(true);
  }, []);

  const subtotal = cart.reduce((acc: number, item: any) => acc + (item.precio * (item.cantidad || 1)), 0);
  const totalFinal = subtotal + costoEnvio;

  const calcularEnvio = () => {
    const cp = parseInt(codigoPostal);
    if (!cp) {
      setEstadoEnvio('pendiente');
      setCostoEnvio(0);
      return;
    }
    if (cp >= 1000 && cp <= 1499) {
      setCostoEnvio(3000);
      setEstadoEnvio('calculado');
    } else if (cp >= 1500 && cp <= 1900) {
      setCostoEnvio(5500);
      setEstadoEnvio('calculado');
    } else {
      setCostoEnvio(0);
      setEstadoEnvio('coordinar');
    }
  };

  // FUNCIÓN ASÍNCRONA PARA GUARDAR EN SUPABASE Y LUEGO ENVIAR
  const procesarPedido = async () => {
    if (cart.length === 0) return;
    setCargando(true);

    // 1. Armamos el texto detallado del pedido para la base de datos
    let detallePedido = "";
    cart.forEach((item: any) => {
      detallePedido += `${item.cantidad || 1}x ${item.nombre} | `;
    });

    try {
      // 2. Insertamos el pedido en Supabase
      const { error } = await supabase
        .from('pedidos')
        .insert([
          {
            contenido: detallePedido,
            total: totalFinal,
            codigo_postal: codigoPostal || 'No especificado',
            entregado: false
          }
        ]);

      if (error) throw error;

      // 3. Si se guardó bien, disparamos el WhatsApp
      const numeroWhatsApp = "5492392400685"; // Cambiar por el real
      let mensaje = "¡Hola! Quiero encargar la Auténtica Torta Argentina:%0A%0A";
      
      cart.forEach((item: any) => {
        const cantidad = item.cantidad || 1;
        mensaje += `▪ ${cantidad}x ${item.nombre} ($${(item.precio * cantidad).toLocaleString('es-AR')})%0A`;
      });

      mensaje += `%0A*Subtotal:* $${subtotal.toLocaleString('es-AR')}%0A`;
      mensaje += `*Envío:* ${estadoEnvio === 'calculado' ? `$${costoEnvio}` : 'A coordinar'}%0A`;
      mensaje += `*Total estimado:* $${totalFinal.toLocaleString('es-AR')}%0A`;

      const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
      window.open(url, '_blank');
      
    } catch (err) {
      console.error("Error al registrar pedido:", err);
      alert("Hubo un problema al procesar tu pedido. Intentá de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  if (!montado) return null;

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-5 text-center">
        <h1 className="text-3xl font-serif text-gray-900 mb-4">Tu pedido está vacío</h1>
        <Link href="/#variantes" className="bg-[#55121F] text-[#FDFBF7] px-8 py-3.5 rounded-full text-sm font-semibold">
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
        </header>

        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden mb-8">
          <ul className="divide-y divide-gray-100">
            {cart.map((item: any) => (
              <li key={item.id} className="p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold font-serif text-gray-900">{item.nombre}</h3>
                  <p className="text-sm text-gray-500">Cantidad: {item.cantidad || 1}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xl font-bold text-[#55121F]">${(item.precio * (item.cantidad || 1)).toLocaleString('es-AR')}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-400 underline">Quitar</button>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="p-6 bg-gray-50 border-t border-gray-100">
            <div className="flex gap-3">
              <input type="number" placeholder="Tu Código Postal" value={codigoPostal} onChange={(e) => setCodigoPostal(e.target.value)} className="flex-grow px-4 py-3 rounded-xl border" />
              <button onClick={calcularEnvio} className="bg-gray-800 text-white px-6 py-3 rounded-xl">Calcular</button>
            </div>
          </div>

          <div className="bg-gray-100 p-6 flex flex-col gap-2">
            <div className="flex justify-between"><span>Subtotal:</span><span>${subtotal.toLocaleString('es-AR')}</span></div>
            <div className="flex justify-between pb-3 border-b"><span>Envío:</span><span>{estadoEnvio === 'calculado' ? `$${costoEnvio}` : 'A coordinar'}</span></div>
            <div className="flex justify-between mt-2"><span className="font-bold">Total:</span><span className="text-2xl font-black text-[#55121F]">${totalFinal.toLocaleString('es-AR')}</span></div>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            onClick={procesarPedido}
            disabled={cargando}
            className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-lg disabled:opacity-50"
          >
            {cargando ? 'Procesando...' : 'Enviar pedido por WhatsApp'}
          </button>
        </div>
      </div>
    </main>
  );
}