import { CalendarCheck, ShieldCheck, Clock, Users } from 'lucide-react';

export function Hero() {
  return (
    <section className="bg-stone-50 pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 text-purple-800 text-sm font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-purple-600"></span>
            Abordagem humanizada e baseada em evidências
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-stone-800 tracking-tight leading-tight">
            Cuidado especializado para sua mente e corpo.
          </h1>
          <p className="mt-6 text-lg text-stone-600 leading-relaxed max-w-xl">
            Clínica de excelência em Psicologia e Nutrição. 
            Agende sua consulta online com total sigilo e praticidade, sem esperas no telefone.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <a
              href="#agendamento"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3.5 rounded-2xl font-bold text-lg transition-colors shadow-sm"
            >
              Agendar Primeira Consulta
            </a>
          </div>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-6 text-stone-600 text-sm font-semibold">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5 text-teal-600" />
              <span>Agendamento 100% Online</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              <span>Centenas de pacientes acolhidos</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-teal-600" />
              <span>Ambiente Seguro e Sigiloso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
