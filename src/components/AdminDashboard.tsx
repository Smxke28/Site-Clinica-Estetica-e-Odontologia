import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Activity, LogOut, Search, Plus, Calendar as CalendarIcon, FileText, TrendingUp, ChevronLeft } from 'lucide-react';
import { getPatients, savePatient, seedInitialData } from '../lib/storage';
import type { Patient, Session, Metric } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function AdminDashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form states
  const [newSessionNotes, setNewSessionNotes] = useState('');
  const [newWeight, setNewWeight] = useState('');
  const [newBodyFat, setNewBodyFat] = useState('');

  useEffect(() => {
    seedInitialData();
    setPatients(getPatients());
  }, []);

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setNewSessionNotes('');
    setNewWeight('');
    setNewBodyFat('');
  };

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !newSessionNotes.trim()) return;

    const newSession: Session = {
      id: `s_${Date.now()}`,
      date: new Date().toISOString(),
      notes: newSessionNotes
    };

    const updatedPatient = {
      ...selectedPatient,
      sessions: [newSession, ...selectedPatient.sessions]
    };

    savePatient(updatedPatient);
    setSelectedPatient(updatedPatient);
    setPatients(getPatients());
    setNewSessionNotes('');
  };

  const handleAddMetric = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !newWeight) return;

    const newMetric: Metric = {
      id: `m_${Date.now()}`,
      date: new Date().toISOString(),
      weight: parseFloat(newWeight),
      bodyFat: newBodyFat ? parseFloat(newBodyFat) : undefined
    };

    const updatedPatient = {
      ...selectedPatient,
      metrics: [...selectedPatient.metrics, newMetric].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    };

    savePatient(updatedPatient);
    setSelectedPatient(updatedPatient);
    setPatients(getPatients());
    setNewWeight('');
    setNewBodyFat('');
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* Sidebar - hidden on mobile when a patient is selected */}
      <aside className={`w-full md:w-80 bg-white border-r border-slate-200 flex-col ${selectedPatient ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-teal-900 text-white">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-teal-300" />
            <span className="font-semibold tracking-tight">Admin Demo</span>
          </div>
          <Link to="/" className="text-teal-200 hover:text-white transition-colors" title="Voltar ao site">
            <LogOut className="h-5 w-5" />
          </Link>
        </div>

        <div className="p-4 border-b border-slate-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-200 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredPatients.length === 0 ? (
            <div className="p-4 text-center text-sm text-slate-500">Nenhum paciente encontrado.</div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredPatients.map(patient => (
                <li key={patient.id}>
                  <button
                    onClick={() => handlePatientSelect(patient)}
                    className={`w-full text-left p-4 hover:bg-slate-50 transition-colors ${selectedPatient?.id === patient.id ? 'bg-teal-50 border-l-4 border-teal-600' : 'border-l-4 border-transparent'}`}
                  >
                    <p className="font-medium text-slate-900">{patient.name}</p>
                    <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
                      <span>{patient.phone}</span>
                      <span className="capitalize">{patient.serviceId === 'nutrition' ? 'Nutrição' : 'Psicologia'}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col h-screen overflow-hidden ${!selectedPatient ? 'hidden md:flex' : 'flex'}`}>
        {!selectedPatient ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <Users className="h-16 w-16 mb-4 text-slate-300" />
            <p>Selecione um paciente para ver os detalhes</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 shrink-0">
              <button 
                onClick={() => setSelectedPatient(null)}
                className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">{selectedPatient.name}</h1>
                <p className="text-sm text-slate-500 flex gap-4 mt-1">
                  <span>{selectedPatient.phone}</span>
                  <span className="capitalize text-teal-600 font-medium">{selectedPatient.serviceId === 'nutrition' ? 'Nutrição' : 'Psicologia'}</span>
                </p>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-5xl mx-auto space-y-8">
                
                {/* Evolution Chart (Nutrition only for now) */}
                {selectedPatient.serviceId === 'nutrition' && (
                  <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                      <h2 className="font-medium text-slate-900 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-teal-600" />
                        Evolução Corporal
                      </h2>
                    </div>
                    <div className="p-6">
                      {selectedPatient.metrics.length >= 2 ? (
                        <div className="h-64 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={selectedPatient.metrics.map(m => ({
                              ...m,
                              dataFormatada: new Date(m.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
                            }))}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                              <XAxis dataKey="dataFormatada" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                              <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dx={-10} />
                              <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                labelStyle={{ color: '#64748B', marginBottom: '4px' }}
                              />
                              <Area type="monotone" dataKey="weight" name="Peso (kg)" stroke="#0D9488" strokeWidth={3} fill="#CCFBF1" />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-500 text-center py-8">Adicione pelo menos 2 registros para visualizar o gráfico.</p>
                      )}

                      {/* Add Metric Form */}
                      <form onSubmit={handleAddMetric} className="mt-6 flex gap-3 items-end bg-slate-50 p-4 rounded-lg">
                        <div className="flex-1">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Peso (kg)</label>
                          <input 
                            type="number" step="0.1" required
                            value={newWeight} onChange={e => setNewWeight(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-teal-500 focus:border-teal-500"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Fat % (Opcional)</label>
                          <input 
                            type="number" step="0.1"
                            value={newBodyFat} onChange={e => setNewBodyFat(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-teal-500 focus:border-teal-500"
                          />
                        </div>
                        <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                          <Plus className="h-4 w-4" /> Registrar
                        </button>
                      </form>
                    </div>
                  </section>
                )}

                {/* Session Notes */}
                <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50">
                    <h2 className="font-medium text-slate-900 flex items-center gap-2">
                      <FileText className="h-4 w-4 text-teal-600" />
                      Histórico de Sessões
                    </h2>
                  </div>
                  
                  <div className="p-6">
                    {/* Add Session Form */}
                    <form onSubmit={handleAddSession} className="mb-8">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Anotações da Nova Sessão</label>
                      <div className="relative">
                        <textarea
                          rows={3}
                          required
                          value={newSessionNotes}
                          onChange={e => setNewSessionNotes(e.target.value)}
                          placeholder="Como foi a consulta hoje?"
                          className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                        />
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                          <Plus className="h-4 w-4" /> Salvar Evolução
                        </button>
                      </div>
                    </form>

                    {/* Timeline */}
                    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                      {selectedPatient.sessions.length === 0 ? (
                        <p className="text-center text-sm text-slate-500 py-4">Nenhuma sessão registrada ainda.</p>
                      ) : (
                        selectedPatient.sessions.map((session) => (
                          <div key={session.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-teal-100 text-teal-600 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                              <CalendarIcon className="h-4 w-4" />
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                              <time className="text-xs font-medium text-teal-600 mb-2 block">
                                {new Date(session.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                              </time>
                              <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                                {session.notes}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </section>

              </div>
            </div>
          </>
        )}
      </main>

    </div>
  );
}
