import Link from 'next/link';
// Importamos el botón interactivo que ya tenías
import BotonAgregar from '@/components/BotonAgregar';

// 1. CREAMOS LA LISTA DE VARIANTES MANUALMENTE (Acá manejás los precios y descripciones)
const variantesTorta = [
  {
    id: 'torta-1kg',
    nombre: 'Torta Argentina - 1 kg',
    descripcion: 'Rinde aproximadamente 8 a 10 porciones. Ideal para reuniones íntimas y disfrutar en familia.',
    precio: 15000,
    imagen_url: '/logo.jpeg',
    categoria: 'Torta Argentina'
  },
  {
    id: 'torta-2kg',
    nombre: 'Torta Argentina - 2 kg',
    descripcion: 'Rinde aproximadamente 18 a 20 porciones. Perfecta para cumpleaños y festejos con amigos.',
    precio: 28000,
    imagen_url: '/logo.jpeg',
    categoria: 'Torta Argentina'
  },
  {
    id: 'torta-3kg',
    nombre: 'Torta Argentina - 3 kg',
    descripcion: 'Rinde 30 porciones o más. Pensada para grandes eventos y celebraciones especiales.',
    precio: 40000,
    imagen_url: '/logo.jpeg',
    categoria: 'Torta Argentina'
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans flex flex-col">
      
      {/* 1. HERO SECTION (Exactamente igual a tu diseño) */}
      <section className="relative bg-[#FDFBF7] py-16 sm:py-20 overflow-hidden border-b border-[#55121F]/10">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        
        <div className="relative max-w-7xl mx-auto px-5 text-center z-10">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-4 font-serif">
            Elaboración <span className="text-[#55121F] italic">Artesanal</span>
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-xl mx-auto mb-8 font-light">
            Endulzamos tus momentos especiales con ingredientes de primera calidad y recetas de autor.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a 
              href="#variantes" 
              className="w-full sm:w-auto inline-block bg-[#55121F] hover:bg-[#3A0C15] text-[#FDFBF7] px-8 py-3.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 tracking-wide"
            >
              Ver Especialidades
            </a>
            <Link 
              href="/tienda" 
              className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-[#55121F] text-[#55121F] hover:bg-[#55121F] hover:text-[#FDFBF7] px-8 py-3 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5 tracking-wide group"
            >
              Ver Productos
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. PILARES DE LA MARCA (Exactamente igual a tu diseño) */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          
          <div className="text-center px-4 py-4 md:py-0 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#55121F]/5 rounded-full flex items-center justify-center mb-4 text-[#55121F]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2 font-serif text-lg">Materia Prima Premium</h3>
            <p className="text-sm text-gray-500 font-light">Utilizamos ingredientes seleccionados de la más alta calidad para garantizar un sabor inolvidable.</p>
          </div>

          <div className="text-center px-4 py-4 md:py-0 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#55121F]/5 rounded-full flex items-center justify-center mb-4 text-[#55121F]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2 font-serif text-lg">Elaboración Diaria</h3>
            <p className="text-sm text-gray-500 font-light">Horneamos todos nuestros productos en el día para que lleguen a tu mesa con la máxima frescura.</p>
          </div>

          <div className="text-center px-4 py-4 md:py-0 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#55121F]/5 rounded-full flex items-center justify-center mb-4 text-[#55121F]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2 font-serif text-lg">Hecho con Pasión</h3>
            <p className="text-sm text-gray-500 font-light">Cada receta esconde dedicación y amor por la pastelería artesanal, cuidando cada mínimo detalle.</p>
          </div>

        </div>
      </section>

      {/* 3. NUEVA SECCIÓN: VARIANTES DE TORTA ARGENTINA (Reemplaza a las categorías) */}
      <section id="variantes" className="py-20 max-w-5xl mx-auto px-5 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 font-serif">Opciones de Torta Argentina</h2>
          <div className="w-16 h-1 bg-[#55121F] mx-auto rounded-full opacity-80"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {variantesTorta.map((variante) => (
            <div 
              key={variante.id} 
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 flex flex-col group"
            >
              <div className="aspect-[16/10] bg-gray-200 overflow-hidden relative">
                <img 
                  src="torta.jpeg" 
                  alt={variante.nombre} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 text-gray-900 font-serif group-hover:text-[#55121F] transition-colors">
                  {variante.nombre}
                </h3>
                <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed font-light">
                  {variante.descripcion}
                </p>
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                  <span className="text-2xl font-black text-gray-900">
                    ${variante.precio.toLocaleString('es-AR')}
                  </span>
                  {/* Botón que manda el producto al carrito de Zustand */}
                  <BotonAgregar producto={variante} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HISTORIA / MINI SOBRE MÍ (Exactamente igual a tu diseño) */}
      <section className="bg-white py-20 border-t border-gray-100 flex-grow">
        <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center gap-12 md:gap-20">
          
          {/* Contenedor del Logo */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative aspect-square w-full max-w-[400px] overflow-hidden rounded-[2rem] shadow-xl bg-[#55121F]">
              <img 
                src="/logo.jpeg" 
                alt="Logo de la Pastelería" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-2 border-white/20 rounded-[2rem] m-4 pointer-events-none"></div>
            </div>
          </div>

          {/* Texto de la historia */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <span className="text-[#55121F] text-xs font-bold tracking-widest uppercase mb-3 block">Nuestra Esencia</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-serif leading-tight">
              El arte de crear <br/><span className="italic text-[#55121F]">dulces recuerdos</span>
            </h2>
            <p className="text-gray-600 mb-6 font-light leading-relaxed">
              Detrás de cada torta y cada postre hay horas de dedicación, pruebas y una pasión inmensa por la pastelería. Creemos que los mejores momentos de la vida se celebran alrededor de una mesa compartiendo algo dulce.
            </p>
            <p className="text-gray-600 mb-8 font-light leading-relaxed">
              Por eso, seleccionamos los mejores ingredientes para que nuestras recetas no solo se vean hermosas, sino que te hagan cerrar los ojos en el primer bocado.
            </p>
            
            <Link 
              href="/sobre-mi" 
              className="inline-flex items-center text-[#55121F] font-bold hover:text-[#3A0C15] transition-colors group"
            >
              Conocé más sobre nosotros
              <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

        </div>
      </section>

      {/* 5. FOOTER (Exactamente igual a tu diseño) */}
      <footer className="bg-[#2A0910] text-[#FDFBF7]/70 py-8 border-t border-[#55121F] text-xs font-light">
        <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Pastelería Boutique. Todos los derechos reservados.</p>
          <div className="space-x-6">
            <a href="#" className="hover:text-[#FDFBF7] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#FDFBF7] transition-colors">Facebook</a>
          </div>
        </div>
      </footer>

    </main>
  );
}