"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useCartStore } from '@/store/useCartStore';

export default function TiendaPage() {
  const [productos, setProductos] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [filtro, setFiltro] = useState<string>('Todas');
  const [cargando, setCargando] = useState(true);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    async function cargarProductos() {
      const { data, error } = await supabase
        .from('productos')
        .select('*')
        .order('id', { ascending: true });

      if (data) {
        setProductos(data);
        const categoriasUnicas = Array.from(new Set(data.map((p) => p.categoria)));
        setCategorias(categoriasUnicas as string[]);
      }
      if (error) console.error('Error cargando la base de datos', error);
      
      setCargando(false);
    }
    cargarProductos();
  }, []);

  const productosFiltrados = filtro === 'Todas' 
    ? productos 
    : productos.filter((p) => p.categoria === filtro);

  const imagenPorDefecto = "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop";

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans pb-24">
      
      {/* Cabecera Luminosa y Elegante */}
      <header className="pt-24 pb-12 px-5 text-center relative">
        <span className="text-[#55121F] text-xs font-bold tracking-widest uppercase mb-3 block">
          Nuestro Catálogo
        </span>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4 font-serif">
          Todas las Especialidades
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto font-light">
          Descubrí nuestras creaciones artesanales. Cada producto está elaborado con los mejores ingredientes y mucho amor.
        </p>
      </header>

      <section className="max-w-7xl mx-auto px-5">
        
        {/* Barra de Filtros estilo "Pills" (Botones) */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          <button
            onClick={() => setFiltro('Todas')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 tracking-wide border ${
              filtro === 'Todas'
                ? 'bg-[#55121F] text-[#FDFBF7] border-[#55121F] shadow-md'
                : 'bg-transparent text-gray-600 border-gray-300 hover:border-[#55121F] hover:text-[#55121F]'
            }`}
          >
            Todas
          </button>
          
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltro(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 tracking-wide border capitalize ${
                filtro === cat
                  ? 'bg-[#55121F] text-[#FDFBF7] border-[#55121F] shadow-md'
                  : 'bg-transparent text-gray-600 border-gray-300 hover:border-[#55121F] hover:text-[#55121F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Estado de Carga */}
        {cargando ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-[#55121F]/20 border-t-[#55121F] rounded-full animate-spin"></div>
          </div>
        ) : (
          /* Grilla de Productos Filtrados */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {productosFiltrados.map((producto) => (
              <div 
                key={producto.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group"
              >
                {/* Contenedor de Imagen (Más alto para que luzca la pastelería) */}
                <div className="h-64 overflow-hidden relative bg-gray-50">
                  <img 
                    src={producto.imagen_url || imagenPorDefecto} 
                    alt={producto.nombre} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Etiqueta de Categoría Flotante */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold text-[#55121F] uppercase tracking-widest shadow-sm">
                    {producto.categoria}
                  </div>
                </div>
                
                {/* Contenido de la Tarjeta */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[#55121F] transition-colors font-serif leading-tight">
                    {producto.nombre}
                  </h2>
                  <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed font-light">
                    {producto.descripcion}
                  </p>
                  
                  {/* Footer de la tarjeta: Precio y Botón */}
                  <div className="flex justify-between items-center mt-auto pt-5 border-t border-gray-100">
                    <span className="text-2xl font-black text-[#55121F]">
                      ${producto.precio.toLocaleString('es-AR')}
                    </span>
                    
                    {/* Botón con Ícono */}
                    <button 
                      onClick={() => addToCart(producto)}
                      className="flex items-center justify-center bg-gray-900 hover:bg-[#55121F] text-white p-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg transform active:scale-95 group/btn"
                      title="Agregar al pedido"
                    >
                      <svg className="w-5 h-5 transform group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Mensaje por si una categoría se queda sin productos */}
        {!cargando && productosFiltrados.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-serif text-gray-900 mb-2">No hay especialidades aquí</h3>
            <p className="text-gray-500 font-light">Pronto agregaremos nuevos productos a esta categoría.</p>
          </div>
        )}

      </section>
    </main>
  );
}