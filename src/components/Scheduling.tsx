import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Calendar, Clock, User, Phone, CheckCircle2, AlertCircle, CalendarClock } from 'lucide-react';
import type { Appointment } from '../types';

const SERVICES = [
  { id: 'psychology', name: 'Psicologia' },
  { id: 'nutrition', name: 'Nutrição' },
];

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
];

type Step = 1 | 2 | 3;

export function Scheduling() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Partial<Appointment>>({
    serviceId: '',
    date: '',
    time: '',
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    agreedToReminders: false,
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData((prev) => ({
      ...prev,
      [name]: val,
    }));
    setError(null);
  };

  const handleServiceSelect = (serviceId: string) => {
    setFormData((prev) => ({ ...prev, serviceId }));
    setError(null);
  };

  const handleTimeSelect = (time: string) => {
    setFormData((prev) => ({ ...prev, time }));
    setError(null);
  };

  const proceedToDetails = () => {
    if (!formData.serviceId || !formData.date || !formData.time) {
      setError('Por favor, selecione o serviço, data e horário para prosseguir.');
      return;
    }
    setCurrentStep(2);
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.patientName || !formData.patientPhone) {
      setError('Preencha os campos obrigatórios (Nome e WhatsApp).');
      return;
    }
    
    if (!formData.agreedToReminders) {
      setError('Você precisa concordar com as políticas de confirmação para agendar.');
      return;
    }

    try {
      import('../lib/storage').then(({ saveAppointment }) => {
        saveAppointment(formData as Appointment);
      });
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      setCurrentStep(3);
    } catch (err) {
      setError('Ocorreu um erro ao agendar. Tente novamente.');
    }
  };

  const resetForm = () => {
    setFormData({
      serviceId: '',
      date: '',
      time: '',
      patientName: '',
      patientPhone: '',
      patientEmail: '',
      agreedToReminders: false,
    });
    setCurrentStep(1);
    setError(null);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="py-24 bg-stone-50" id="agendamento">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-stone-800 tracking-tight">Agende sua Consulta</h2>
          <p className="mt-3 text-stone-600 font-medium">
            Processo simples e rápido. Confirmação digital inteligente para o seu conforto.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
          
          {/* Progress Indicator */}
          {currentStep < 3 && (
            <div className="bg-purple-50/50 px-6 py-4 border-b border-purple-100 flex items-center justify-between">
              <span className={`text-sm font-semibold ${currentStep === 1 ? 'text-purple-800' : 'text-purple-400'}`}>
                1. Data e Horário
              </span>
              <span className="text-purple-300">/</span>
              <span className={`text-sm font-semibold ${currentStep === 2 ? 'text-purple-800' : 'text-purple-400'}`}>
                2. Seus Dados
              </span>
            </div>
          )}

          <div className="p-6 md:p-8">
            
            {error && (
              <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-2xl flex items-start gap-3 border border-red-100">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Service Selection */}
                <div>
                  <h3 className="text-sm font-bold text-stone-700 mb-3 uppercase tracking-wider">Especialidade</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleServiceSelect(s.id)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          formData.serviceId === s.id
                            ? 'border-purple-600 bg-purple-50 ring-1 ring-purple-600'
                            : 'border-stone-200 hover:border-purple-300 hover:bg-stone-50'
                        }`}
                      >
                        <span className={`block font-bold ${
                          formData.serviceId === s.id ? 'text-purple-900' : 'text-stone-700'
                        }`}>
                          {s.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div>
                  <h3 className="text-sm font-bold text-stone-700 mb-3 uppercase tracking-wider">Data</h3>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                    <input
                      type="date"
                      name="date"
                      min={today}
                      value={formData.date || ''}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-shadow text-stone-700 font-medium"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <h3 className="text-sm font-bold text-stone-700 mb-3 uppercase tracking-wider">Horário Disponível</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => handleTimeSelect(t)}
                        className={`py-2 rounded-xl border text-sm font-bold transition-all ${
                          formData.time === t
                            ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
                            : 'border-stone-200 text-stone-600 hover:border-teal-400 hover:bg-teal-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={proceedToDetails}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-2xl transition-colors shadow-sm"
                  >
                    Continuar
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <form onSubmit={handleFormSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                
                {/* Summary Box */}
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 flex items-center gap-4 text-sm text-stone-600 font-medium">
                  <CalendarClock className="h-5 w-5 text-teal-600" />
                  <div>
                    <p>
                      <span className="font-bold text-stone-900">
                        {SERVICES.find(s => s.id === formData.serviceId)?.name}
                      </span>
                    </p>
                    <p>
                      {formData.date && new Date(formData.date + 'T12:00:00').toLocaleDateString('pt-BR')} às {formData.time}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="ml-auto text-teal-600 hover:text-teal-700 font-bold underline"
                  >
                    Alterar
                  </button>
                </div>

                <div>
                  <label htmlFor="patientName" className="block text-sm font-bold text-stone-700 mb-1">
                    Nome Completo *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                    <input
                      type="text"
                      id="patientName"
                      name="patientName"
                      value={formData.patientName || ''}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-600 text-stone-900 font-medium"
                      placeholder="Ex: João da Silva"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="patientPhone" className="block text-sm font-bold text-stone-700 mb-1">
                    WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                    <input
                      type="tel"
                      id="patientPhone"
                      name="patientPhone"
                      value={formData.patientPhone || ''}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-600 text-stone-900 font-medium"
                      placeholder="(32) 99999-9999"
                    />
                  </div>
                </div>

                <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-2xl flex items-start gap-3 mt-8">
                  <input
                    type="checkbox"
                    id="agreedToReminders"
                    name="agreedToReminders"
                    checked={formData.agreedToReminders || false}
                    onChange={handleInputChange}
                    className="mt-1 h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-600"
                  />
                  <label htmlFor="agreedToReminders" className="text-sm text-amber-900 leading-relaxed cursor-pointer font-medium">
                    <strong className="block mb-1 text-amber-950">Importante: Sistema Antifalta (No-show)</strong>
                    Estou ciente e concordo em receber um lembrete no WhatsApp e <strong>confirmar minha presença até 24h antes da consulta</strong>. Consultas não confirmadas serão automaticamente canceladas.
                  </label>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="w-1/3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-3.5 rounded-2xl transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    Finalizar Agendamento
                  </button>
                </div>
              </form>
            )}

            {currentStep === 3 && (
              <div className="py-8 text-center animate-in zoom-in-95 duration-500">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-teal-100 text-teal-600 mb-6">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-stone-900 mb-2 tracking-tight">
                  Pré-agendamento realizado!
                </h3>
                <p className="text-stone-600 mb-8 max-w-sm mx-auto font-medium">
                  Os detalhes foram enviados para o seu número. 
                  <br className="my-2" />
                  <span className="font-bold text-stone-800">
                    Lembre-se: Enviaremos uma mensagem 24h antes para confirmação definitiva da sua consulta.
                  </span>
                </p>
                
                <button
                  onClick={resetForm}
                  className="text-teal-600 hover:text-teal-700 font-bold px-6 py-2 rounded-xl border border-teal-200 hover:bg-teal-50 transition-colors"
                >
                  Fazer novo agendamento
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
