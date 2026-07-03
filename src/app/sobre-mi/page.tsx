import Link from 'next/link';

export default function SobreMiPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans pb-20">
      
      {/* 1. CABECERA */}
      <header className="pt-24 pb-16 px-5 text-center relative border-b border-[#55121F]/10">
        <span className="text-[#55121F] text-xs font-bold tracking-widest uppercase mb-3 block">
          Nuestra Historia
        </span>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4 font-serif">
         Pasteleria <span className="italic text-[#55121F]">Barelle</span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto font-light">
          Conocé las manos y la pasión detrás de cada capa de nuestra tradicional Torta Argentina.
        </p>
      </header>

      {/* 2. SECCIÓN PRINCIPAL: BIOGRAFÍA + FOTO DEL LOCAL/PASTELERA */}
      <section className="max-w-5xl mx-auto px-5 py-20">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Foto principal (Local o Pastelera) */}
          <div className="w-full md:w-1/2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl bg-[#55121F]/5">
              {/* Le dejé una foto genérica de un taller de pastelería para el boceto. 
                  Cuando tengas la foto real, cambiala por "/pastelera.jpeg" o similar */}
              <img 
                src="/logo.jpeg" 
                alt="Nuestro taller de pastelería" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-2 border-white/30 rounded-[2rem] m-4 pointer-events-none"></div>
            </div>
          </div>

          {/* Textos de la historia */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h2 className="text-3xl font-serif text-gray-900 mb-6 leading-tight">
              "Mi objetivo siempre fue rescatar el sabor de <span className="text-[#55121F] italic">las recetas de antes</span>"
            </h2>
            
            <div className="space-y-5 text-gray-600 font-light leading-relaxed">
              <p>
                [ PÁRRAFO 1: Acá la clienta puede contar un poco sobre sus inicios. Por ejemplo: "Todo empezó en la cocina de mi abuela, donde descubrí que la pastelería es mucho más que mezclar ingredientes..." ]
              </p>
              <p>
                [ PÁRRAFO 2: Acá puede hablar sobre por qué eligió especializarse. "Decidí perfeccionar la Torta Argentina porque es un clásico que requiere paciencia. Cada capa fina de masa es un homenaje a nuestra cultura..." ]
              </p>
              <p>
                [ PÁRRAFO 3: Cierre emotivo. "Hoy, desde mi taller, horneo cada pedido de forma personalizada para asegurar que en cada festejo tengan la mejor calidad posible en su mesa." ]
              </p>
            </div>
            
            {/* Firma decorativa */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <span className="font-serif text-2xl text-[#55121F] italic block mb-1">
                [Nombre de la Pastelera]
              </span>
              <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">
                Fundadora & Pastelera
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. GALERÍA DE LA TORTA (3 fotos para lucir el producto) */}
      <section className="max-w-7xl mx-auto px-5 py-10">
        <div className="text-center mb-10">
          <h3 className="text-2xl font-serif text-gray-900 mb-2">Nuestro mayor orgullo</h3>
          <p className="text-gray-500 font-light text-sm">Capas infinitas, horneadas a la perfección.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Detalle 1 (Ej: La torta entera) */}
          <div className="aspect-square rounded-2xl overflow-hidden shadow-sm bg-gray-100">
            <img src="/completa.jpeg" alt="Detalle Torta Argentina" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
          </div>
          {/* Detalle 2 (Ej: Una porción cortada) */}
          <div className="aspect-square rounded-2xl overflow-hidden shadow-sm bg-gray-100">
            <img src="/porcion.jpeg" alt="Detalle capas Torta Argentina" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
          </div>
          {/* Detalle 3 (Ej: Primer plano del dulce de leche) */}
          <div className="aspect-square rounded-2xl overflow-hidden shadow-sm bg-gray-100">
            <img src="/torta.jpeg" alt="Detalle dulce de leche" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
          </div>
        </div>
      </section>

      {/* 4. LLAMADO A LA ACCIÓN */}
      <section className="max-w-4xl mx-auto px-5 py-20 text-center">
        <h3 className="text-2xl md:text-3xl font-serif text-gray-900 mb-6">
          ¿Querés probar nuestra especialidad?
        </h3>
        <Link 
          href="/#variantes" 
          className="inline-block bg-[#55121F] hover:bg-[#3A0C15] text-[#FDFBF7] px-8 py-4 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 tracking-wide"
        >
          Ver Opciones y Tamaños
        </Link>
      </section>

    </main>
  );
}