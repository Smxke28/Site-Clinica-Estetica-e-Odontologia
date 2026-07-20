import { Activity } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-50 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-6 w-6 text-teal-400" />
            <span className="font-extrabold text-xl tracking-tight text-white">Clínica Demo</span>
          </div>
          <p className="text-stone-400 text-sm font-medium">
            Agendamento inteligente e acolhimento clínico de excelência.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4">Contato</h4>
          <address className="not-italic text-sm text-stone-400 space-y-2 font-medium">
            <p>Rua Exemplo, 123 - Centro</p>
            <p>Juiz de Fora, MG</p>
            <p>contato@clinicademo.com.br</p>
          </address>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Horário de Funcionamento</h4>
          <ul className="text-sm text-stone-400 space-y-2 font-medium">
            <li>Segunda a Sexta: 08:00 às 19:00</li>
            <li>Sábados: 08:00 às 12:00</li>
            <li>Domingos e Feriados: Fechado</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-800 text-sm text-stone-500 font-medium text-center">
        &copy; {new Date().getFullYear()} Clínica Demo. Produto para demonstração comercial.
      </div>
    </footer>
  );
}
