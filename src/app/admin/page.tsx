"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminPanel() {
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  const cargarPedidos = async () => {
    setCargando(true);
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .order('created_at', { ascending: false }); // Trae el más nuevo primero

    if (!error && data) {
      setPedidos(data);
    }
    setCargando(false);
  };

  useEffect(() => {
    cargarPedidos();
  }, []);

  const toggleEntregado = async (id: number, estadoActual: boolean) => {
    const { error } = await supabase
      .from('pedidos')
      .update({ entregado: !estadoActual })
      .eq('id', id);

    if (!error) {
      // Actualizamos el estado local y la pantalla se reordena sola al instante
      setPedidos(pedidos.map(p => p.id === id ? { ...p, entregado: !estadoActual } : p));
    }
  };

  if (cargando) {
    return <div className="min-h-screen flex items-center justify-center font-sans text-gray-500">Cargando panel de control...</div>;
  }

  // FILTRAMOS LOS PEDIDOS EN DOS GRUPOS EN TIEMPO REAL
  const pedidosPendientes = pedidos.filter(p => !p.entregado);
  const pedidosEntregados = pedidos.filter(p => p.entregado);

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans pt-24 px-5 pb-20">
      <div className="max-w-5xl mx-auto">
        
        <header className="mb-10 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-4xl font-bold font-serif text-gray-900">Panel de Pedidos</h1>
            <p className="text-gray-500 mt-1 font-light">Gestioná y organizá las entregas de la pastelería.</p>
          </div>
          <button 
            onClick={cargarPedidos}
            className="bg-[#55121F] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#3A0C15] transition-colors"
          >
            Actualizar Lista
          </button>
        </header>

        {pedidos.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl text-center border text-gray-400">No entró ningún pedido todavía.</div>
        ) : (
          <div className="space-y-12">
            
            {/* --- SECCIÓN 1: PEDIDOS PENDIENTES --- */}
            <div>
              <h2 className="text-xl font-bold font-serif text-amber-700 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                Pedidos Pendientes ({pedidosPendientes.length})
              </h2>
              
              {pedidosPendientes.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-dashed border-gray-200 text-center text-gray-400 text-sm font-light">
                  ¡Al día! No hay pedidos pendientes de entrega. 🎉
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {pedidosPendientes.map((pedido) => (
                    <div 
                      key={pedido.id} 
                      className="p-6 rounded-2xl border border-[#55121F]/10 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-bold text-gray-400">
                            #{pedido.id} - {new Date(pedido.created_at).toLocaleDateString('es-AR')}
                          </span>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 tracking-tight">{pedido.contenido}</h3>
                        <p className="text-xs text-gray-500 mt-1">CP Destino: <span className="font-semibold">{pedido.codigo_postal}</span></p>
                      </div>

                      <div className="flex sm:flex-row md:flex-col items-end justify-between w-full md:w-auto gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                        <span className="text-2xl font-black text-gray-900">${pedido.total.toLocaleString('es-AR')}</span>
                        <button
                          onClick={() => toggleEntregado(pedido.id, pedido.entregado)}
                          className="px-5 py-2 rounded-xl text-xs font-bold tracking-wide uppercase shadow-sm bg-[#25D366] text-white hover:bg-[#1ebd5a] transition-colors"
                        >
                          ✓ Tildar Entrega
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* --- SECCIÓN 2: HISTORIAL DE ENTREGADOS --- */}
            <div className="pt-8 border-t border-gray-200">
              <h2 className="text-xl font-bold font-serif text-gray-400 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span>
                Historial de Entregados ({pedidosEntregados.length})
              </h2>

              {pedidosEntregados.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm font-light">
                  Aún no se registraron entregas en este período.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {pedidosEntregados.map((pedido) => (
                    <div 
                      key={pedido.id} 
                      className="p-6 rounded-2xl border border-gray-200 bg-gray-50/60 opacity-60 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
                    >
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-bold text-gray-400">
                            #{pedido.id} - {new Date(pedido.created_at).toLocaleDateString('es-AR')}
                          </span>
                        </div>
                        {/* Texto tachado para denotar que ya está resuelto */}
                        <h3 className="text-base font-normal text-gray-500 line-through tracking-tight">{pedido.contenido}</h3>
                        <p className="text-xs text-gray-400 mt-1">CP Destino: {pedido.codigo_postal}</p>
                      </div>

                      <div className="flex sm:flex-row md:flex-col items-end justify-between w-full md:w-auto gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                        <span className="text-xl font-bold text-gray-500">${pedido.total.toLocaleString('es-AR')}</span>
                        <button
                          onClick={() => toggleEntregado(pedido.id, pedido.entregado)}
                          className="px-4 py-1.5 rounded-xl text-xs font-bold tracking-wide uppercase bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors"
                        >
                          Desmarcar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </main>
  );
}