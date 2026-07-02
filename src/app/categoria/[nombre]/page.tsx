import { supabase } from '@/lib/supabase';
import Link from 'next/link';
// 1. Importamos el nuevo botón de cliente
import BotonAgregar from '@/components/BotonAgregar';

export default async function CategoriaPage({ params }: { params: Promise<{ nombre: string }> }) {
  
  const resolvedParams = await params;
  const categoriaNombre = decodeURIComponent(resolvedParams.nombre);

  const { data: productos, error } = await supabase
    .from('productos')
    .select('*')
    .eq('categoria', categoriaNombre)
    .order('id', { ascending: true });

  if (error) {
    return <div className="p-10 text-red-500">Error al cargar los productos.</div>;
  }

  const imagenPorDefecto = "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop";

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans">
      
      {/* HEADER DE LA CATEGORÍA Y BOTÓN VOLVER */}
      <header className="pt-12 pb-10 px-5 max-w-7xl mx-auto border-b border-gray-200/60 mb-10">
        <Link 
          href="/" 
          className="inline-flex items-center text-gray-500 hover:text-[#55121F] transition-colors mb-6 font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a categorías
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#55121F] capitalize font-serif">
          {categoriaNombre}
        </h1>
        <p className="text-gray-500 mt-3 font-light">
          {productos?.length === 0 ? "No hay productos en esta categoría por el momento." : `Mostrando ${productos?.length} especialidades.`}
        </p>
      </header>

      {/* GRILLA DE PRODUCTOS DE LA CATEGORÍA */}
      <section className="max-w-7xl mx-auto px-5 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          
          {productos?.map((producto) => (
            <div 
              key={producto.id} 
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group"
            >
              <div className="h-56 overflow-hidden relative bg-gray-100">
                <img 
                  src={producto.imagen_url || imagenPorDefecto} 
                  alt={producto.nombre} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <h2 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[#55121F] transition-colors font-serif">
                  {producto.nombre}
                </h2>
                <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed font-light">
                  {producto.descripcion}
                </p>
                
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                  <span className="text-2xl font-black text-gray-900">
                    ${producto.precio.toLocaleString('es-AR')}
                  </span>
                  {/* 2. Usamos el componente que maneja la lógica de Zustand */}
                  <BotonAgregar producto={producto} />
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}