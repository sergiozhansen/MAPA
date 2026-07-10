import React, { useState } from 'react';
import { TaskItem, WeeklyChecklist } from '../types';
import { Plus, Trash2, HelpCircle, Flame, CheckCircle2, ChevronRight, Sparkles, Clock, Users, ShieldAlert, Award, AlertTriangle, TrendingUp, Pencil } from 'lucide-react';

const isHumanOnlyTask = (text: string) => {
  const lowercase = text.toLowerCase();
  const humanKeywords = [
    'reunion estrategica', 'reunión estratégica',
    'planificacion estrategica', 'planificación estratégica',
    'estrategica', 'estratégica',
    'coaching', 'sesion individual', 'evaluacion de desempeño', 'evaluación de desempeño',
    'pensar', 'logotipo', 'disenar logotipo', 'diseñar logotipo',
    'terapia', 'psicologo', 'psicólogo', 'conversar con cliente',
    'videollamada con cliente', 'decisiones directivas', 'lluvia de ideas',
    'brainstorming', 'creatividad', 'creativo'
  ];
  return humanKeywords.some(keyword => lowercase.includes(keyword));
};

interface AuditoriaExpressProps {
  tasks: TaskItem[];
  onAddTask: (task: Omit<TaskItem, 'id' | 'createdAt'>) => void;
  onDeleteTask: (id: string) => void;
  onUpdateTask: (task: TaskItem) => void;
  checklist: WeeklyChecklist['week1'];
  onUpdateChecklist: (key: keyof WeeklyChecklist['week1'], value: boolean) => void;
  onImportFromCatalog: () => void;
}

export default function AuditoriaExpress({
  tasks,
  onAddTask,
  onDeleteTask,
  onUpdateTask,
  checklist,
  onUpdateChecklist,
  onImportFromCatalog
}: AuditoriaExpressProps) {
  const [name, setName] = useState('');
  const [area, setArea] = useState<TaskItem['area']>('Ventas');
  const [frequency, setFrequency] = useState(5);
  const [minutesPerTime, setMinutesPerTime] = useState(30);
  const [responsible, setResponsible] = useState('Dueño');
  const [pain, setPain] = useState(3);
  const [automatizable, setAutomatizable] = useState(true);
  const [hourlyValue, setHourlyValue] = useState(25);
  const [personsInvolved, setPersonsInvolved] = useState(1);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const handleStartEdit = (task: TaskItem) => {
    setEditingTaskId(task.id);
    setName(task.name);
    setArea(task.area);
    setFrequency(task.frequency);
    setMinutesPerTime(task.minutesPerTime);
    setResponsible(task.responsible);
    setPain(task.pain);
    setAutomatizable(task.automatizable);
    setHourlyValue(task.hourlyValue);
    setPersonsInvolved(task.personsInvolved || 1);

    const formElement = document.getElementById('add-task-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setName('');
    setArea('Ventas');
    setFrequency(5);
    setMinutesPerTime(30);
    setResponsible('Dueño');
    setPain(3);
    setAutomatizable(true);
    setHourlyValue(25);
    setPersonsInvolved(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingTaskId) {
      const originalTask = tasks.find(t => t.id === editingTaskId);
      if (originalTask) {
        onUpdateTask({
          ...originalTask,
          name: name.trim(),
          area,
          frequency,
          minutesPerTime,
          responsible,
          pain,
          automatizable,
          hourlyValue,
          personsInvolved,
        });
      }
      setEditingTaskId(null);
    } else {
      onAddTask({
        area,
        name: name.trim(),
        frequency,
        minutesPerTime,
        responsible,
        pain,
        automatizable,
        hourlyValue,
        personsInvolved,
      });
    }

    setName('');
    setArea('Ventas');
    setFrequency(5);
    setMinutesPerTime(30);
    setResponsible('Dueño');
    setPain(3);
    setAutomatizable(true);
    setHourlyValue(25);
    setPersonsInvolved(1);
  };
  return (
    <div className="space-y-8 animate-fade-in" id="auditoria-section">
      {/* Cabecera de Sección */}
      <div className="bg-white border-2 border-[#111113] rounded-none p-6 md:p-8 relative overflow-hidden shadow-none">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#2563eb] font-bold">[Sección 1: Auditoría Express]</span>
            <h2 className="text-2xl md:text-4xl font-syne font-extrabold text-[#111113] mt-1.5 uppercase tracking-tight">Auditoría de tu Negocio</h2>
            <p className="text-[#111113]/80 mt-2 max-w-2xl text-sm leading-relaxed">
              Detecta rápidamente las tareas repetitivas que consumen tu tiempo sin generar valor real directo.
              Registra cada actividad para construir tu inventario inicial.
            </p>
          </div>
          <button
            onClick={onImportFromCatalog}
            className="self-start md:self-center px-4 py-2.5 bg-[#111113] hover:bg-slate-800 text-white rounded-none text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-none border border-[#111113]"
            id="import-catalog-btn"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            Explorar Catálogo de 120 Ideas
          </button>
        </div>
      </div>

      {/* Checklist de Progreso Semanal */}
      <div className="bg-white border-2 border-[#111113] rounded-none p-5 shadow-none">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111113] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#2563eb]" />
          Requisitos de Progreso - Semana 1 (Auditoría)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'registered15' as const, label: 'Registré tareas periódicas durante 5 días laborables' },
            { key: 'durationEstimated' as const, label: 'Anoté duración aproximada de cada tarea' },
            { key: 'painMarked' as const, label: 'Identifiqué y marqué nivel de dolor o foco perdido (1-5)' },
            { key: 'total20' as const, label: `Inventarié actividades clave (actualmente: ${tasks.length} total)` }
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-start gap-3 p-3 rounded-none bg-[#f2efeb]/60 border border-[#111113]/20 hover:border-[#111113] cursor-pointer transition-all"
            >
              <input
                type="checkbox"
                checked={checklist[item.key]}
                onChange={(e) => onUpdateChecklist(item.key, e.target.checked)}
                className="mt-1 rounded-none border-[#111113] text-[#2563eb] focus:ring-[#2563eb] bg-white"
              />
              <span className={`text-sm ${checklist[item.key] ? 'text-slate-400 line-through' : 'text-[#111113]/90'}`}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Grid del Formulario de Captura + Tabla */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Formulario de Captura */}
        <div className="lg:col-span-4 bg-white border-2 border-[#111113] rounded-none p-6 shadow-none" id="add-task-form">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#111113] mb-4 flex items-center gap-2">
            {editingTaskId ? (
              <>
                <Pencil className="w-5 h-5 text-indigo-600 shrink-0" />
                Modificar Tarea
              </>
            ) : (
              <>
                <Plus className="w-5 h-5 text-[#2563eb] shrink-0" />
                Nueva Tarea Repetitiva
              </>
            )}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1 flex justify-between">
                <span>Nombre de la Tarea</span>
                {isHumanOnlyTask(name) && (
                  <span className="text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 border border-amber-300 text-[8px] uppercase tracking-wider animate-pulse flex items-center gap-0.5">
                    ⚠️ REGLA DE FILTRO HUMANO
                  </span>
                )}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Enviar propuesta estándar"
                className={`w-full px-3 py-2 bg-white border-2 ${
                  isHumanOnlyTask(name) ? 'border-amber-400' : 'border-[#111113]'
                } rounded-none text-[#111113] focus:outline-none focus:border-[#2563eb] transition-colors text-sm`}
                required
              />
              {isHumanOnlyTask(name) && (
                <div className="mt-1.5 p-2 bg-amber-50 border border-amber-300 rounded-none text-[11px] text-amber-800 leading-normal">
                  <b>Nota de Filtro Humano:</b> Esta actividad parece implicar juicio de opinión, estrategia, creatividad o empatía personal estrecha. Te sugerimos mantenerla manual, simplificándola o delegándola, ya que automatizarla al 100% podría degradar la experiencia de marca.
                </div>
              )}
              {/* Sugerencias Rápidas */}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { tag: 'Enviar correos', name: 'Enviar correos de seguimiento' },
                  { tag: 'Emitir facturas', name: 'Emitir o revisar facturas' },
                  { tag: 'Organizar citas', name: 'Organizar citas y agenda' },
                  { tag: 'Llenar planillas', name: 'Llenar planilla de contactos' }
                ].map((sug, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setName(sug.name)}
                    className="text-[9.5px] bg-[#f2efeb] hover:bg-slate-200 text-[#111113] border border-[#111113]/30 px-2 py-0.5 rounded-none transition-all cursor-pointer font-mono font-medium"
                  >
                    + {sug.tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1">Área o Proceso</label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value as TaskItem['area'])}
                  className="w-full px-2.5 py-2 bg-white border-2 border-[#111113] rounded-none text-[#111113] focus:outline-none focus:border-[#2563eb] transition-colors text-sm font-medium"
                >
                  <option value="Ventas">Ventas</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Atención al Cliente">Atención al Cliente</option>
                  <option value="Administración">Administración</option>
                  <option value="Operaciones">Operaciones</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1">Responsable</label>
                <select
                  value={responsible}
                  onChange={(e) => setResponsible(e.target.value)}
                  className="w-full px-2.5 py-2 bg-white border-2 border-[#111113] rounded-none text-[#111113] focus:outline-none focus:border-[#2563eb] transition-colors text-sm font-medium"
                >
                  <option value="Dueño">Dueño</option>
                  <option value="Admin">Admin</option>
                  <option value="Ventas">Ventas</option>
                  <option value="Equipo">Equipo</option>
                </select>
              </div>
            </div>

            <div className="space-y-3.5 border-t-2 border-[#111113]/10 pt-3">
              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1 flex justify-between items-center">
                  <span className="flex items-center gap-1">
                    Veces/Semana: <b className="text-[#2563eb] text-xs font-mono">{frequency}</b>
                  </span>
                  <span className="group relative">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400 cursor-help" />
                    <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block bg-[#111113] text-white text-[10px] p-2 rounded-none w-44 z-50 normal-case leading-normal font-normal">
                      ¿Cuántas veces repites esta tarea en una semana estándar?
                    </span>
                  </span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={frequency}
                  onChange={(e) => setFrequency(parseInt(e.target.value))}
                  className="w-full accent-[#2563eb] h-1.5 bg-[#f2efeb] rounded-none appearance-none cursor-pointer mb-1"
                />
                <div className="flex justify-between text-[8px] text-[#111113]/50 font-mono">
                  <span>1 vez/sem</span>
                  <span>15 veces</span>
                  <span>30 veces</span>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1 flex justify-between items-center">
                  <span className="flex items-center gap-1">
                    Duración: <b className="text-[#2563eb] text-xs font-mono">{minutesPerTime}m</b>
                  </span>
                  <span className="group relative">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400 cursor-help" />
                    <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block bg-[#111113] text-white text-[10px] p-2 rounded-none w-44 z-50 normal-case leading-normal font-normal">
                      Minutos promedio invertidos cada vez que la realizas.
                    </span>
                  </span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="180"
                  step="5"
                  value={minutesPerTime}
                  onChange={(e) => setMinutesPerTime(parseInt(e.target.value))}
                  className="w-full accent-[#2563eb] h-1.5 bg-[#f2efeb] rounded-none appearance-none cursor-pointer mb-1"
                />
                <div className="flex justify-between text-[8px] text-[#111113]/50 font-mono">
                  <span>5m</span>
                  <span>90m (1.5h)</span>
                  <span>180m (3h)</span>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    Personas: <b className="text-[#2563eb] font-mono text-xs">{personsInvolved}</b>
                  </span>
                  <Users className="w-3.5 h-3.5 text-slate-450" />
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={personsInvolved}
                  onChange={(e) => setPersonsInvolved(parseInt(e.target.value))}
                  className="w-full accent-[#2563eb] h-1.5 bg-[#f2efeb] rounded-none appearance-none cursor-pointer mb-1"
                />
                <div className="flex justify-between text-[8px] text-[#111113]/50 font-mono">
                  <span>1 pers.</span>
                  <span>5 pers.</span>
                  <span>10 pers.</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t-2 border-[#111113]/10 pt-3">
              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1 flex items-center gap-1">
                  Dolor (1-5)
                  <Flame className="w-3 h-3 text-amber-500" />
                </label>
                <select
                  value={pain}
                  onChange={(e) => setPain(parseInt(e.target.value))}
                  className="w-full px-2 py-2 bg-white border-2 border-[#111113] rounded-none text-[#111113] focus:outline-none focus:border-[#2563eb] text-sm font-medium"
                >
                  <option value="1">1 - Sin dolor</option>
                  <option value="2">2 - Molestia menor</option>
                  <option value="3">3 - Moderado</option>
                  <option value="4">4 - Alto estrés</option>
                  <option value="5">5 - Crítico</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-mono font-bold text-[#111113]/70 uppercase tracking-wider mb-1">Valor Hora ($)</label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={hourlyValue}
                  onChange={(e) => setHourlyValue(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 bg-white border-2 border-[#111113] rounded-none text-[#111113] focus:outline-none focus:border-[#2563eb] text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div className="py-2">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={automatizable}
                  onChange={(e) => setAutomatizable(e.target.checked)}
                  className="rounded-none border-2 border-[#111113] text-[#2563eb] focus:ring-[#2563eb] bg-white"
                />
                <span className="text-xs font-mono text-[#111113]/80">¿Es automatizable?</span>
              </label>
            </div>

            <div className="flex gap-2">
              {editingTaskId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 py-2.5 bg-[#f2efeb] hover:bg-slate-200 text-[#111113] rounded-none text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer mt-2 border border-[#111113]"
                >
                  Cancelar
                </button>
              )}
              <button
                type="submit"
                className={`flex-1 py-2.5 rounded-none text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 text-white ${
                  editingTaskId 
                    ? 'bg-indigo-600 hover:bg-indigo-700' 
                    : 'bg-[#2563eb] hover:bg-blue-700'
                }`}
              >
                {editingTaskId ? (
                  <>
                    <Pencil className="w-4 h-4" />
                    Actualizar
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Ingresar Tarea
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Listado en Tabla / Grid */}
        <div className="lg:col-span-8 bg-white border-2 border-[#111113] rounded-none p-6 flex flex-col justify-between shadow-none">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#111113]">Inventario de Tareas</h3>
              <span className="text-xs text-[#111113]/80 font-mono bg-[#f2efeb] px-2.5 py-1 rounded-none border border-[#111113]/30 font-bold">
                {tasks.length} {tasks.length === 1 ? 'tarea' : 'tareas'}
              </span>
            </div>

            {tasks.length === 0 ? (
              <div className="text-center py-16 border-2 border-dashed border-[#111113]/20 rounded-none space-y-3">
                <HelpCircle className="w-10 h-10 text-[#111113]/20 mx-auto" />
                <p className="text-slate-500 text-sm">No has capturado ninguna tarea en el inventario.</p>
                <p className="text-slate-400 text-xs px-4">
                  Prueba añadiendo una tarea de forma manual a la izquierda o haz clic en "Explorador de Catálogo" para precargar.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse" id="tasks-table">
                  <thead>
                    <tr className="border-b-2 border-[#111113] text-[#111113]/70 text-[9px] font-mono font-bold uppercase tracking-wider bg-[#f2efeb]/40">
                      <th className="py-3 px-3">ID</th>
                      <th className="py-3 px-3">Área / Tarea</th>
                      <th className="py-3 px-3 text-center">Frec/Sem</th>
                      <th className="py-3 px-3 text-center">Min/Vez</th>
                      <th className="py-3 px-3 text-center">Pers</th>
                      <th className="py-3 px-3 text-center">Horas/Sem</th>
                      <th className="py-3 px-3 text-center">Dolor</th>
                      <th className="py-3 px-3 text-center">Auto?</th>
                      <th className="py-3 px-3 text-right">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111113]/10">
                    {tasks.map((task) => {
                      const computedHours = ((task.frequency * task.minutesPerTime * (task.personsInvolved || 1)) / 60).toFixed(1);
                      return (
                        <tr key={task.id} className="hover:bg-[#f2efeb]/30 text-sm transition-colors group">
                          <td className="py-3 px-3 text-slate-400 font-mono text-xs">{task.id}</td>
                          <td className="py-3 px-3">
                            <div>
                              <p className="font-bold text-[#111113]">{task.name}</p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                <span className="inline-block text-[9px] text-[#2563eb] bg-[#2563eb]/5 border border-[#2563eb]/20 px-2 py-0.5 rounded-none font-bold uppercase">
                                  {task.area}
                                </span>
                                <select
                                  value={task.responsible}
                                  onChange={(e) => {
                                    onUpdateTask({
                                      ...task,
                                      responsible: e.target.value
                                    });
                                  }}
                                  className="inline-block text-[9.5px] font-mono font-bold text-[#111113] bg-[#f2efeb] hover:bg-slate-200 border border-[#111113]/30 px-1.5 py-0.5 rounded-none cursor-pointer transition-all focus:outline-none"
                                  title="Reasignar responsable de inmediato"
                                >
                                  <option value="Dueño">👤 Dueño</option>
                                  <option value="Admin">🛠️ Admin</option>
                                  <option value="Ventas">💼 Ventas</option>
                                  <option value="Equipo">👥 Equipo</option>
                                </select>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-center text-[#111113]/80 font-mono text-xs">{task.frequency}</td>
                          <td className="py-3 px-3 text-center text-[#111113]/80 font-mono text-xs">{task.minutesPerTime}m</td>
                          <td className="py-3 px-3 text-center text-[#111113]/80 font-mono text-xs">{task.personsInvolved || 1}</td>
                          <td className="py-3 px-3 text-center font-mono text-xs">
                            <span className="text-[#2563eb] font-bold">{computedHours}h</span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="inline-flex justify-center items-center gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Flame
                                  key={i}
                                  className={`w-3 h-3 ${i < task.pain ? 'text-amber-500 fill-amber-500/20' : 'text-slate-200'}`}
                                />
                              ))}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            {task.automatizable ? (
                              <span className="text-emerald-700 text-xs bg-emerald-50 px-2 py-0.5 rounded-none border border-emerald-300 font-bold uppercase">Sí</span>
                            ) : (
                              <span className="text-slate-500 text-xs bg-slate-100 px-2 py-0.5 rounded-none border border-slate-300 font-bold uppercase">No</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right whitespace-nowrap space-x-1">
                            <button
                              onClick={() => handleStartEdit(task)}
                              className="p-1 px-2 text-[#111113]/60 hover:text-indigo-600 hover:bg-indigo-50 rounded-none transition-all cursor-pointer inline-flex items-center"
                              title="Modificar tarea"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onDeleteTask(task.id)}
                              className="p-1 px-2 text-[#111113]/60 hover:text-red-600 hover:bg-red-50 rounded-none transition-all cursor-pointer inline-flex items-center"
                              title="Eliminar tarea"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {tasks.length > 0 && (
            <div className="mt-8 border-t-2 border-[#111113]/10 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
              <p className="text-xs text-[#111113]/60 font-mono">
                Al terminar tu captura, avanza a la siguiente pestaña para analizar flujos lógicos.
              </p>
              <div className="flex gap-2">
                <span className="text-xs text-[#111113] bg-[#f2efeb] border-2 border-[#111113] rounded-none px-3 py-1.5 flex items-center gap-1.5 font-bold font-mono">
                  <Clock className="w-4 h-4 text-[#2563eb]" />
                  Total horas censadas:{' '}
                  <span className="text-[#2563eb]">
                    {tasks.reduce((sum, t) => sum + (t.frequency * t.minutesPerTime * (t.personsInvolved || 1)) / 60, 0).toFixed(1)}h/semana
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECCIÓN GESTIÓN DE EQUIPOS: MEDICIÓN Y CARGA */}
      <div className="bg-white border-2 border-[#111113] rounded-none p-6 md:p-8 space-y-6 shadow-none mt-8 animate-fade-in" id="gestion-equipos-sec">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-[#111113]/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 bg-[#2563eb] text-white rounded-none">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-syne font-extrabold uppercase tracking-tight text-[#111113]">Gestión de Equipos y Carga Operativa</h3>
                <p className="text-xs text-[#111113]/75 mt-0.5">
                  Mapea, equilibra y gestiona los costos operacionales del personal analizando el tiempo censado en tareas repetitivas.
                </p>
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-[#111113] text-white border border-[#111113] px-2.5 py-1 rounded-none font-bold uppercase tracking-wider select-none shrink-0 self-start md:self-auto">
            Metodología MAPA™ Equipos
          </span>
        </div>

        {/* Roles grid list representing: Dueño, Admin, Ventas and others */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Dueño', 'Admin', 'Ventas', 'Equipo'].map((role) => {
            const roleTasks = tasks.filter(t => t.responsible === role);
            const totalHours = roleTasks.reduce((sum, t) => sum + (t.frequency * t.minutesPerTime * (t.personsInvolved || 1)) / 60, 0);
            
            // Average cost for the role (calculated or customized per task)
            const roleHourlyBase = roleTasks.length > 0 
              ? Math.round(roleTasks.reduce((sum, t) => sum + t.hourlyValue, 0) / roleTasks.length) 
              : (role === 'Dueño' ? 50 : role === 'Admin' ? 20 : role === 'Ventas' ? 25 : 15);

            // Workload warning conditions: 40h standard threshold
            const capacityPercentage = Math.round((totalHours / 40) * 100);
            let statusText = 'Normal';
            let statusBadgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-300';
            
            if (totalHours > 40) {
              statusText = 'Sobrecargado ⚠️';
              statusBadgeClass = 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse';
            } else if (totalHours > 25) {
              statusText = 'Carga Elevada';
              statusBadgeClass = 'bg-amber-50 text-amber-700 border-amber-300';
            } else if (totalHours === 0) {
              statusText = 'Sin Actividades';
              statusBadgeClass = 'bg-slate-50 text-[#111113]/40 border-slate-300';
            }

            return (
              <div 
                key={role} 
                className={`p-5 rounded-none border-2 flex flex-col justify-between transition-all shadow-none ${
                  totalHours > 40 
                    ? 'border-rose-500 bg-rose-50/10' 
                    : roleTasks.length > 0 ? 'border-[#111113] bg-[#f2efeb]/20' : 'border-[#111113]/25 bg-slate-50 opacity-70'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-syne font-extrabold text-sm text-[#111113] flex items-center gap-1.5 uppercase">
                        {role === 'Dueño' ? '👤 Dueño' : role === 'Admin' ? '🛠️ Admin' : role === 'Ventas' ? '💼 Ventas' : '👥 Equipo'}
                      </h4>
                      <p className="text-[10px] text-[#111113]/60 font-mono mt-0.5">{roleTasks.length} {roleTasks.length === 1 ? 'tarea' : 'tareas'}</p>
                    </div>
                    <span className={`text-[8.5px] px-2 py-0.5 font-mono font-bold uppercase tracking-wider rounded-none border ${statusBadgeClass}`}>
                      {statusText}
                    </span>
                  </div>

                  {/* Hourly cost block helper */}
                  <div className="bg-white border border-[#111113]/30 p-3 rounded-none space-y-1.5">
                    <div className="flex justify-between items-center text-[10.5px]">
                      <span className="text-slate-500 font-bold">Costo Hora Base:</span>
                      <span className="font-mono font-black text-[#111113]">${roleHourlyBase}/h</span>
                    </div>
                    <div className="flex gap-1.5 items-center">
                      <input 
                        type="number"
                        min="1"
                        max="300"
                        defaultValue={roleHourlyBase}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          if (val > 0) {
                            // Bulk update matching tasks immediately
                            tasks.forEach(t => {
                              if (t.responsible === role && t.hourlyValue !== val) {
                                onUpdateTask({ ...t, hourlyValue: val });
                              }
                            });
                          }
                        }}
                        className="w-full px-2 py-1 text-center bg-[#f2efeb] border border-[#111113]/30 rounded-none text-xs font-bold font-mono focus:outline-none focus:bg-white"
                        title="Cambia el valor de este campo para actualizar en tiempo real la tarifa de todas las tareas pertenecientes a este perfil."
                        placeholder="$"
                      />
                    </div>
                    <span className="text-[8px] text-slate-400 block font-mono">Actualización directa</span>
                  </div>

                  {/* Hours summary process block */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[11px] items-baseline font-mono">
                      <span className="text-[#111113]/70 font-bold">Horas/Semana:</span>
                      <span className="text-[#111113] font-bold">{totalHours.toFixed(1)}h <span className="text-[#111113]/40 text-[9px]">/ 40h</span></span>
                    </div>
                    <div className="w-full h-3 bg-[#f2efeb] border border-[#111113]/30 rounded-none overflow-hidden">
                      <div 
                        className={`h-full rounded-none transition-all duration-300 border-r border-[#111113] ${
                          totalHours > 40 ? 'bg-rose-500' : totalHours > 25 ? 'bg-amber-500' : 'bg-[#2563eb]'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(3, capacityPercentage))}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                      <span>Carga: {capacityPercentage}%</span>
                      <span>Máx: 40h/sem</span>
                    </div>
                  </div>
                </div>

                {roleTasks.length > 0 && (
                  <div className="text-[10px] text-slate-500 border-t border-[#111113]/10 mt-4 pt-3 max-h-[85px] overflow-y-auto space-y-1">
                    <span className="font-bold text-slate-400 uppercase tracking-widest block text-[8px] font-mono">Tareas:</span>
                    {roleTasks.map(t => (
                      <span key={t.id} className="block truncate text-[9.5px] leading-tight text-slate-600 font-mono">📌 {t.name} ({((t.frequency * t.minutesPerTime * (t.personsInvolved || 1))/60).toFixed(1)}h)</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
