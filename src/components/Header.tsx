import { Activity, LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-stone-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-teal-700">
          <Activity className="h-7 w-7" />
          <span className="font-extrabold text-xl tracking-tight text-stone-800">Clínica Demo</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            to="/admin"
            className="text-stone-500 hover:text-teal-600 font-bold text-sm transition-colors flex items-center gap-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Admin</span>
          </Link>
          <a
            href="#agendamento"
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-sm"
          >
            Agendar Consulta
          </a>
        </nav>
      </div>
    </header>
  );
}
