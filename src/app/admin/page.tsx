"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminPanel() {
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  // 1. Buscamos los pedidos guardados
  const cargarPedidos = async () => {
    setCargando(true);
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .order('created_at', { ascending: false }); // El más nuevo primero

    if (!error && data) {
      setPedidos(data);
    }
    setCargando(false);
  };

  useEffect(() => {
    cargarPedidos();
  }, []);

  // 2. Función para marcar como Entregado / Pendiente
  const toggleEntregado = async (id: number, estadoActual: boolean) => {
    const { error } = await supabase
      .from('pedidos')
      .update({ entregado: !estadoActual })
      .eq('id', id);

    if (!error) {
      // Actualizamos la lista local en la pantalla al toque
      setPedidos(pedidos.map(p => p.id === id ? { ...p, entregado: !estadoActual } : p));
    }
  };

  if (cargando) {
    return <div className="min-h-screen flex items-center justify-center font-sans text-gray-500">Cargando panel de control...</div>;
  }

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans pt-24 px-5 pb-20">
      <div className="max-w-5xl mx-auto">
        
        <header className="mb-10 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-4xl font-bold font-serif text-gray-900">Panel de Pedidos</h1>
            <p className="text-gray-500 mt-1 font-light">Gestioná y tildá las entregas de la pastelería.</p>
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
          <div className="grid grid-cols-1 gap-4">
            {pedidos.map((pedido) => (
              <div 
                key={pedido.id} 
                className={`p-6 rounded-2xl border transition-all bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm ${
                  pedido.entregado ? 'opacity-60 border-gray-200 bg-gray-50/50' : 'border-[#55121F]/10'
                }`}
              >
                {/* Info del pedido */}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-gray-400">
                      #{pedido.id} - {new Date(pedido.created_at).toLocaleDateString('es-AR')}
                    </span>
                    <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full ${
                      pedido.entregado ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {pedido.entregado ? 'Entregado' : 'Pendiente'}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 tracking-tight">{pedido.contenido}</h3>
                  <p className="text-xs text-gray-500 mt-1">CP Destino: <span className="font-semibold">{pedido.codigo_postal}</span></p>
                </div>

                {/* Importe y Botón de Tildar */}
                <div className="flex sm:flex-row md:flex-col items-end justify-between w-full md:w-auto gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                  <span className="text-2xl font-black text-gray-900">${pedido.total.toLocaleString('es-AR')}</span>
                  
                  <button
                    onClick={() => toggleEntregado(pedido.id, pedido.entregado)}
                    className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wide uppercase shadow-sm transition-all ${
                      pedido.entregado 
                        ? 'bg-gray-200 text-gray-600 hover:bg-gray-300' 
                        : 'bg-[#25D366] text-white hover:bg-[#1ebd5a]'
                    }`}
                  >
                    {pedido.entregado ? 'Desmarcar' : '✓ Tildar Entrega'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}