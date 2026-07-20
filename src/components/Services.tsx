import { Brain, Apple } from 'lucide-react';

export function Services() {
  return (
    <section className="py-20 bg-white" id="servicos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-stone-800 tracking-tight">Nossas Especialidades</h2>
          <p className="mt-4 text-stone-600 text-lg font-medium">
            Profissionais dedicados ao seu bem-estar, com atendimento humanizado 
            e estrutura de ponta em Juiz de Fora.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Psychology Card */}
          <div className="bg-purple-50/50 rounded-3xl p-8 border border-purple-100 hover:border-purple-300 hover:shadow-sm transition-all">
            <div className="h-14 w-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
              <Brain className="h-7 w-7 text-purple-700" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800 mb-3">Psicologia</h3>
            <p className="text-stone-600 leading-relaxed font-medium">
              Atendimento psicoterapêutico para adolescentes e adultos. 
              Foco no autoconhecimento, manejo de ansiedade, estresse e desenvolvimento pessoal.
            </p>
          </div>

          {/* Nutrition Card */}
          <div className="bg-teal-50/50 rounded-3xl p-8 border border-teal-100 hover:border-teal-300 hover:shadow-sm transition-all">
            <div className="h-14 w-14 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
              <Apple className="h-7 w-7 text-teal-700" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800 mb-3">Nutrição</h3>
            <p className="text-stone-600 leading-relaxed font-medium">
              Planos alimentares individualizados focados em reeducação, 
              emagrecimento saudável e nutrição clínica preventiva e esportiva.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
