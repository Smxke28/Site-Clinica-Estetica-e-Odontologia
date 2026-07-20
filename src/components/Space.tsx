import { Check } from 'lucide-react';

export function Space() {
  return (
    <section className="py-20 bg-white border-t border-stone-100" id="espaco">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 rounded-3xl overflow-hidden shadow-sm border border-stone-100 relative">
            <img 
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80" 
              alt="Ambiente acolhedor do consultório com poltrona e plantas" 
              className="w-full h-[450px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-extrabold text-stone-800 mb-6 tracking-tight">
              Um ambiente pensado para o seu bem-estar
            </h2>
            <p className="text-stone-600 leading-relaxed mb-8 text-lg font-medium">
              Nosso espaço foi cuidadosamente planejado para oferecer conforto, 
              privacidade e tranquilidade desde o momento em que você chega. 
              Acreditamos que o ambiente é o primeiro passo para o acolhimento.
            </p>
            <ul className="space-y-4 text-stone-700 font-semibold">
              <li className="flex items-center gap-3">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-purple-100 text-purple-700 shrink-0">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span>Iluminação natural e design biofílico</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-teal-100 text-teal-700 shrink-0">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span>Isolamento acústico para total privacidade e sigilo</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-purple-100 text-purple-700 shrink-0">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span>Conforto térmico e ambiente silencioso</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
