import React, { useState } from 'react';
import { ProcessFlow, WeeklyChecklist, SubprocesoItem, ActividadItem } from '../types';
import { BookOpen, AlertTriangle, ArrowRight, CheckCircle2, Save, FileText, Settings, HelpCircle, GitPullRequest, Pencil, Trash2, Plus, X, ChevronRight, Layers, Users, Clock, Briefcase } from 'lucide-react';

interface MapaProcesosProps {
  flows: ProcessFlow[];
  onSaveFlow: (flow: ProcessFlow) => void;
  onDeleteFlow: (area: string) => void;
  checklist: WeeklyChecklist['week2'];
  onUpdateChecklist: (key: keyof WeeklyChecklist['week2'], value: boolean) => void;
}

const DEFAULT_AREAS = ['Ventas', 'Atención al Cliente', 'Administración', 'Operaciones', 'Marketing'];

export default function MapaProcesos({
  flows,
  onSaveFlow,
  onDeleteFlow,
  checklist,
  onUpdateChecklist
}: MapaProcesosProps) {
  // Combine preseeded default areas with any customized flow areas present
  const allAreas = Array.from(new Set([
    ...DEFAULT_AREAS,
    ...flows.map(f => f.area)
  ]));

  const [selectedArea, setSelectedArea] = useState<string>('Ventas');
  
  // Custom Process edit/addition states
  const [isAddingProcess, setIsAddingProcess] = useState(false);
  const [newAreaName, setNewAreaName] = useState('');
  const [editingAreaName, setEditingAreaName] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  // Form state for basic mapping fields
  const [entrada, setEntrada] = useState('');
  const [pasos, setPasos] = useState('');
  const [decisiones, setDecisiones] = useState('');
  const [salida, setSalida] = useState('');
  const [seguimiento, setSeguimiento] = useState('');

  // --- SUBPROCESOS CRUD STATES ---
  const [isAddingSub, setIsAddingSub] = useState(false);
  const [subName, setSubName] = useState('');
  const [subDesc, setSubDesc] = useState('');
  const [subDependencia, setSubDependencia] = useState('');
  const [editingSubId, setEditingSubId] = useState<string | null>(null);

  // --- ACTIVIDADES CRUD STATES ---
  const [addingActToSubId, setAddingActToSubId] = useState<string | null>(null);
  const [actName, setActName] = useState('');
  const [actTipo, setActTipo] = useState<'manual' | 'semiautomatica' | 'automatizada'>('manual');
  const [actTiempo, setActTiempo] = useState<number>(10);
  const [actResp, setActResp] = useState('Dueño');
  const [actFrecuencia, setActFrecuencia] = useState<'diaria' | 'semanal'>('diaria');
  const [editingActId, setEditingActId] = useState<string | null>(null);

  const currentFlow = flows.find(f => f.area === selectedArea);

  // Update form fields when selected area shifts
  React.useEffect(() => {
    if (currentFlow) {
      setEntrada(currentFlow.entrada || '');
      setPasos(currentFlow.pasosRepetitivos || '');
      setDecisiones(currentFlow.decisiones || '');
      setSalida(currentFlow.salida || '');
      setSeguimiento(currentFlow.seguimiento || '');
    } else {
      setEntrada('');
      setPasos('');
      setDecisiones('');
      setSalida('');
      setSeguimiento('');
    }
    // Cancel editing fields so there's no state spillover
    setIsAddingSub(false);
    setEditingSubId(null);
    setAddingActToSubId(null);
    setEditingActId(null);
  }, [selectedArea, currentFlow]);

  // Save the general mapping textareas
  const handleSaveGeneralMapping = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveFlow({
      area: selectedArea,
      entrada: entrada.trim(),
      pasosRepetitivos: pasos.trim(),
      decisiones: decisiones.trim(),
      salida: salida.trim(),
      seguimiento: seguimiento.trim(),
      isCompleted: true,
      subprocesos: currentFlow?.subprocesos || []
    });
  };

  // --- PROCESS CRUD ---
  const handleCreateProcessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameTrimmed = newAreaName.trim();
    if (!nameTrimmed) return;

    if (allAreas.some(area => area.toLowerCase() === nameTrimmed.toLowerCase())) {
      alert('Ya existe un proceso con este nombre.');
      return;
    }

    const blankFlow: ProcessFlow = {
      area: nameTrimmed,
      entrada: '',
      pasosRepetitivos: '',
      decisiones: '',
      salida: '',
      seguimiento: '',
      isCompleted: false,
      subprocesos: []
    };

    onSaveFlow(blankFlow);
    setSelectedArea(nameTrimmed);
    setNewAreaName('');
    setIsAddingProcess(false);
  };

  const handleStartRename = (area: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingAreaName(area);
    setRenameValue(area);
  };

  const handleSaveRename = (oldName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newNameTrimmed = renameValue.trim();
    if (!newNameTrimmed || newNameTrimmed === oldName) {
      setEditingAreaName(null);
      return;
    }

    if (allAreas.some(area => area.toLowerCase() === newNameTrimmed.toLowerCase() && area !== oldName)) {
      alert('Ya existe un proceso con este nombre.');
      return;
    }

    const matchFlow = flows.find(f => f.area === oldName);
    
    // Create or update flow with new area name
    const updatedFlow: ProcessFlow = matchFlow 
      ? { ...matchFlow, area: newNameTrimmed } 
      : {
          area: newNameTrimmed,
          entrada: '',
          pasosRepetitivos: '',
          decisiones: '',
          salida: '',
          seguimiento: '',
          isCompleted: false,
          subprocesos: []
        };

    onSaveFlow(updatedFlow);
    onDeleteFlow(oldName); // Clean old entry in db

    if (selectedArea === oldName) {
      setSelectedArea(newNameTrimmed);
    }
    setEditingAreaName(null);
  };

  const handleDeleteProcessClick = (area: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`¿Estás seguro de que deseas eliminar el proceso "${area}"? Se perderá toda la información mapeada.`)) {
      onDeleteFlow(area);
      if (selectedArea === area) {
        setSelectedArea('Ventas');
      }
    }
  };

  // --- SUBPROCESOS CRUD ---
  const handleOpenAddSubForm = () => {
    setEditingSubId(null);
    setSubName('');
    setSubDesc('');
    setSubDependencia('');
    setIsAddingSub(true);
  };

  const handleSaveSubproceso = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim()) return;

    const baseFlow = currentFlow || {
      area: selectedArea,
      entrada: entrada,
      pasosRepetitivos: pasos,
      decisiones: decisiones,
      salida: salida,
      seguimiento: seguimiento,
      isCompleted: false,
      subprocesos: []
    };

    const subs = baseFlow.subprocesos || [];
    let updatedSubs: SubprocesoItem[];

    if (editingSubId) {
      updatedSubs = subs.map(s => s.id === editingSubId ? { 
        ...s, 
        nombre: subName.trim(), 
        descripcion: subDesc.trim(),
        dependenciaProceso: subDependencia ? subDependencia : undefined
      } : s);
    } else {
      updatedSubs = [...subs, {
        id: `sub-${Date.now()}`,
        nombre: subName.trim(),
        descripcion: subDesc.trim(),
        dependenciaProceso: subDependencia ? subDependencia : undefined,
        actividades: []
      }];
    }

    onSaveFlow({
      ...baseFlow,
      subprocesos: updatedSubs
    });

    setSubName('');
    setSubDesc('');
    setSubDependencia('');
    setEditingSubId(null);
    setIsAddingSub(false);
  };

  const handleStartEditSub = (sub: SubprocesoItem) => {
    setEditingSubId(sub.id);
    setSubName(sub.nombre);
    setSubDesc(sub.descripcion || '');
    setSubDependencia(sub.dependenciaProceso || '');
    setIsAddingSub(true);
  };

  const handleDeleteSubproceso = (subId: string) => {
    if (!currentFlow) return;
    if (confirm('¿Deseas eliminar este subproceso y sus actividades?')) {
      const updatedSubs = (currentFlow.subprocesos || []).filter(s => s.id !== subId);
      onSaveFlow({
        ...currentFlow,
        subprocesos: updatedSubs
      });
    }
  };

  // --- ACTIVIDADES CRUD ---
  const handleOpenAddActForm = (subId: string) => {
    setAddingActToSubId(subId);
    setEditingActId(null);
    setActName('');
    setActTipo('manual');
    setActTiempo(10);
    setActResp('Dueño');
    setActFrecuencia('diaria');
  };

  const handleSaveActividad = (e: React.FormEvent, subId: string) => {
    e.preventDefault();
    if (!actName.trim()) return;

    const baseFlow = currentFlow || {
      area: selectedArea,
      entrada: entrada,
      pasosRepetitivos: pasos,
      decisiones: decisiones,
      salida: salida,
      seguimiento: seguimiento,
      isCompleted: false,
      subprocesos: []
    };

    const subs = baseFlow.subprocesos || [];
    const updatedSubs = subs.map(sub => {
      if (sub.id !== subId) return sub;

      const activities = sub.actividades || [];
      let updatedActs: ActividadItem[];

      if (editingActId) {
        updatedActs = activities.map(a => a.id === editingActId ? {
          ...a,
          nombre: actName.trim(),
          tipo: actTipo,
          tiempoMinutos: actTiempo,
          responsable: actResp,
          frecuencia: actFrecuencia
        } : a);
      } else {
        updatedActs = [...activities, {
          id: `act-${Date.now()}`,
          nombre: actName.trim(),
          tipo: actTipo,
          tiempoMinutos: actTiempo,
          responsable: actResp,
          frecuencia: actFrecuencia
        }];
      }

      return {
        ...sub,
        actividades: updatedActs
      };
    });

    onSaveFlow({
      ...baseFlow,
      subprocesos: updatedSubs
    });

    // Reset
    setActName('');
    setActTipo('manual');
    setActTiempo(10);
    setActResp('Dueño');
    setActFrecuencia('diaria');
    setEditingActId(null);
    setAddingActToSubId(null);
  };

  const handleStartEditAct = (subId: string, act: ActividadItem) => {
    setAddingActToSubId(subId);
    setEditingActId(act.id);
    setActName(act.nombre);
    setActTipo(act.tipo);
    setActTiempo(act.tiempoMinutos);
    setActResp(act.responsable);
    setActFrecuencia(act.frecuencia || 'diaria');
  };

  const handleDeleteAct = (subId: string, actId: string) => {
    if (!currentFlow) return;
    if (confirm('¿Deseas eliminar esta actividad?')) {
      const updatedSubs = (currentFlow.subprocesos || []).map(sub => {
        if (sub.id !== subId) return sub;
        return {
          ...sub,
          actividades: sub.actividades.filter(a => a.id !== actId)
        };
      });

      onSaveFlow({
        ...currentFlow,
        subprocesos: updatedSubs
      });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="mapa-procesos-section">
      {/* Cabecera */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Sección 2</span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">El Mapa Completo de Procesos</h2>
          <p className="text-slate-600 mt-2 max-w-2xl text-sm leading-relaxed">
            Si miras tu negocio como una lista de tareas sueltas, todo parece urgente. 
            Mapear tus procesos te permite visualizar el flujo operativo, estructurar sus subprocesos y actividades clave, y detectar cuellos de botella exactos.
          </p>
        </div>
      </div>

      {/* Checklist de Progreso Semanal */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Checklist de Requisitos - Semana 2 (Mapeo de Flujos)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'ventasMapeado' as const, label: 'Mapeé el proceso completo de Ventas' },
            { key: 'clienteMapeado' as const, label: 'Mapeé el proceso de Atención al Cliente' },
            { key: 'adminMapeado' as const, label: 'Mapeé el proceso de Administración' },
            { key: 'bottlenecksFound' as const, label: 'Identifiqué cuellos de botella claros (pasos repetitivos excesivos)' }
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 cursor-pointer transition-all select-none"
            >
              <input
                type="checkbox"
                checked={checklist[item.key]}
                onChange={(e) => onUpdateChecklist(item.key, e.target.checked)}
                className="mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 bg-white"
              />
              <span className={`text-sm ${checklist[item.key] ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Diagrama Guía */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          Metodología de Bloques del Proceso
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative">
          {[
            { title: '1. Entrada', desc: '¿Qué inicia el trabajo?', detail: 'Ej: Llega un formulario, WhatsApp o email', color: 'border-teal-200 bg-teal-50/40 text-teal-800' },
            { title: '2. Pasos', desc: '¿Qué se hace repetidamente?', detail: 'Ej: Revisar si califica, armar cotización', color: 'border-emerald-200 bg-emerald-50/40 text-emerald-800' },
            { title: '3. Decisión', desc: '¿Qué regla se evalúa?', detail: 'Ej: ¿Presupuesto mayor o menor a X?', color: 'border-amber-200 bg-amber-50/40 text-amber-800' },
            { title: '4. Salida', desc: '¿Qué se entrega o envía?', detail: 'Ej: Se genera un PDF o borrador de email', color: 'border-indigo-200 bg-indigo-50/40 text-indigo-800' },
            { title: '5. Seguimiento', desc: '¿Qué ocurre después?', detail: 'Ej: Enviar recordatorio en 3 días, actualizar CRM', color: 'border-rose-200 bg-rose-50/40 text-rose-800' }
          ].map((step, idx) => (
            <div key={idx} className={`p-4 rounded-xl border ${step.color} relative`}>
              <h4 className="font-bold text-slate-800 text-sm flex items-center justify-between font-sans">
                <span>{step.title}</span>
                {idx < 4 && <ArrowRight className="w-4 h-4 text-slate-300 hidden sm:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-10 font-mono" />}
              </h4>
              <p className="text-xs text-slate-600 font-medium mt-1">{step.desc}</p>
              <p className="text-[10px] text-slate-500 mt-2 bg-white/75 border border-slate-100 p-2 rounded leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Selector de Áreas y Formulario */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Panel Izquierdo: Selección de Procesos / Progreso */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Mapear Procesos</h3>
            <button
              onClick={() => setIsAddingProcess(!isAddingProcess)}
              className="text-xs text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1 bg-emerald-50 border border-emerald-100 p-1 px-2 rounded-lg cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Crear</span>
            </button>
          </div>

          {/* Formulario de creación de proceso */}
          {isAddingProcess && (
            <form onSubmit={handleCreateProcessSubmit} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5 animate-slide-in">
              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nombre del Nuevo Proceso</label>
                <input
                  type="text"
                  required
                  value={newAreaName}
                  onChange={(e) => setNewAreaName(e.target.value)}
                  placeholder="Ej. Logística de Envíos"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-emerald-500 font-sans"
                />
              </div>
              <div className="flex gap-1.5 justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddingProcess(false)}
                  className="px-2 py-1 text-[10px] bg-slate-200 hover:bg-slate-250 text-slate-600 rounded font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-2 py-1 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white rounded font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  Crear
                </button>
              </div>
            </form>
          )}

          <div className="space-y-2">
            {allAreas.map((areaItem) => {
              const flowItem = flows.find(f => f.area === areaItem);
              const isActive = selectedArea === areaItem;
              const isEditingRenaming = editingAreaName === areaItem;

              return (
                <div
                  key={areaItem}
                  onClick={() => !isEditingRenaming && setSelectedArea(areaItem)}
                  className={`group w-full p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                    isActive
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1 mr-2">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${flowItem?.isCompleted ? 'bg-emerald-500 shadow-sm' : 'bg-slate-300'}`} />
                    {isEditingRenaming ? (
                      <div className="flex items-center gap-1 w-full" onClick={e => e.stopPropagation()}>
                        <input
                          type="text"
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-xs text-slate-800 w-full focus:outline-none focus:border-emerald-500 font-sans"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveRename(areaItem, e as any);
                            if (e.key === 'Escape') setEditingAreaName(null);
                          }}
                        />
                        <button
                          onClick={(e) => handleSaveRename(areaItem, e)}
                          className="p-1 text-emerald-600 hover:text-emerald-700 bg-emerald-50 border border-emerald-100 rounded cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setEditingAreaName(null); }}
                          className="p-1 text-slate-400 hover:text-slate-500 bg-slate-50 border border-slate-150 rounded cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-sm truncate font-medium">{areaItem}</span>
                    )}
                  </div>

                  {!isEditingRenaming && (
                    <div className="flex items-center gap-1 shrink-0">
                      {/* Edit label status */}
                      {flowItem?.isCompleted ? (
                        <span className="text-[8.5px] text-emerald-700 uppercase font-mono tracking-wider font-bold bg-emerald-100/50 py-0.5 px-1.5 rounded-full border border-emerald-100 hidden group-hover:hidden md:inline-block">
                          Mapeado
                        </span>
                      ) : (
                        <span className="text-[8.5px] text-slate-400 uppercase font-mono tracking-wider hidden group-hover:hidden md:inline-block">
                          Pendiente
                        </span>
                      )}

                      {/* Floating actions for custom/any process */}
                      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 md:opacity-20 transition-opacity">
                        <button
                          onClick={(e) => handleStartRename(areaItem, e)}
                          className="p-1 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors cursor-pointer"
                          title="Cambiar nombre"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        
                        <button
                          onClick={(e) => handleDeleteProcessClick(areaItem, e)}
                          className="p-1 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                          title="Eliminar proceso"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs text-slate-600 leading-relaxed shadow-xs">
            <div className="flex gap-2 text-emerald-700 font-semibold mb-1">
              <Settings className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Sugerencia del Consultor</span>
            </div>
            Dibuja y diseña las actividades de tus procesos clave. Puedes crear nuevos procesos de negocio ilimitados y añadir sus respectivos subprocesos operativos en el panel interior para modularizar el trabajo.
          </div>
        </div>

        {/* Panel Derecho: Formulario de Definición de Bloques */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-sm shadow-slate-100/30" id="process-mapping-form">
          <div className="border-b border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <h3 className="text-md font-semibold text-slate-900 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-emerald-600" />
                Definición Estratégica: {selectedArea}
              </h3>
              <p className="text-xs text-slate-500 mt-1">Completa los bloques operativos macro esenciales para esta área.</p>
            </div>
            {currentFlow?.isCompleted && (
              <span className="self-start sm:self-center text-xs text-emerald-700 font-semibold flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 rounded-lg px-2.5 py-1 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Flujo macro guardado
              </span>
            )}
          </div>

          <form onSubmit={handleSaveGeneralMapping} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  1. Entrada del Proceso
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400" title="¿Cómo llega el trabajo a ti?" />
                </label>
                <textarea
                  rows={2}
                  value={entrada}
                  onChange={(e) => setEntrada(e.target.value)}
                  placeholder="Ej. El cliente envía un correo con solicitud de presupuesto o escribe por WhatsApp."
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  2. Pasos Repetitivos
                  <GitPullRequest className="w-3.5 h-3.5 text-slate-400" title="Pasos que se repiten una y otra vez" />
                </label>
                <textarea
                  rows={2}
                  value={pasos}
                  onChange={(e) => setPasos(e.target.value)}
                  placeholder="Ej. Leer solicitud, buscar archivo Word de propuesta, copiar datos del cliente, enviarlo."
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-sans"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  3. Decisiones / Reglas
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400" title="Condición o evaluación humana que se repite" />
                </label>
                <textarea
                  rows={2}
                  value={decisiones}
                  onChange={(e) => setDecisiones(e.target.value)}
                  placeholder="Ej. Si califica (presupuesto > $1000) se asigna a consultor senior, sino a junior."
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  4. Salida / Entregable
                  <FileText className="w-3.5 h-3.5 text-slate-400" title="¿Qué documento o actualización resulta?" />
                </label>
                <textarea
                  rows={2}
                  value={salida}
                  onChange={(e) => setSalida(e.target.value)}
                  placeholder="Ej. Archivo PDF de propuesta guardado en Google Drive y enlace enviado por correo."
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-sans"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1 font-sans">
                5. Seguimiento o Siguiente Acción
                <AlertTriangle className="w-3.5 h-3.5 text-slate-400 font-mono" title="¿Qué ocurre después del entregable?" />
              </label>
              <textarea
                rows={2}
                value={seguimiento}
                onChange={(e) => setSeguimiento(e.target.value)}
                placeholder="Ej. Revisar en 3 días si el cliente respondió; si no, enviar un mensaje de seguimiento."
                className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-sans"
                required
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all shadow-sm"
              >
                <Save className="w-4 h-4 font-mono" />
                Guardar Definición General de {selectedArea}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* --- NUEVA SECCIÓN DETALLADA: SUBPROCESOS Y ACTIVIDADES --- */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-150 pb-5 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <GitPullRequest className="w-5 h-5 text-emerald-600" />
              Estructura Operativa: Subprocesos y Actividades para {selectedArea}
            </h3>
            <p className="text-xs text-slate-500 mt-1">Identifica y agrega los subprocesos específicos y las actividades que los componen para tener un nivel de detalle granular.</p>
          </div>

          <button
            onClick={handleOpenAddSubForm}
            className="self-start sm:self-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4 font-mono" />
            <span>Agregar Subproceso</span>
          </button>
        </div>

        {/* Formulario de Subproceso (inline) */}
        {isAddingSub && (
          <form onSubmit={handleSaveSubproceso} className="bg-slate-50 border border-slate-250/60 rounded-xl p-5 mb-6 space-y-4 max-w-2xl animate-fade-in shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-emerald-600" />
                {editingSubId ? 'Modificar Subproceso' : 'Nuevo Subproceso'}
              </h4>
              <button
                type="button"
                onClick={() => setIsAddingSub(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nombre del Subproceso</label>
                <input
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="Ej. Calificación de Prospecto"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Proceso del que Depende</label>
                <select
                  value={subDependencia}
                  onChange={(e) => setSubDependencia(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-medium font-sans"
                >
                  <option value="">Ninguno</option>
                  {allAreas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Descripción o Finalidad (Opcional)</label>
                <input
                  type="text"
                  value={subDesc}
                  onChange={(e) => setSubDesc(e.target.value)}
                  placeholder="Ej. Evaluar si cumple con el perfil ideal de cliente y presupuesto mínimo."
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 font-sans"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsAddingSub(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-250 text-slate-600 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5 font-mono" />
                <span>{editingSubId ? 'Actualizar Subproceso' : 'Guardar Subproceso'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Grid de Subprocesos */}
        {(!currentFlow?.subprocesos || currentFlow.subprocesos.length === 0) ? (
          <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <Layers className="w-10 h-10 text-slate-300 mb-3" />
            <p className="text-slate-600 text-sm font-semibold">No has desglosado ningún subproceso para {selectedArea}.</p>
            <p className="text-slate-400 text-xs mt-1">Haz clic en el botón "Agregar Subproceso" de arriba para comenzar.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {currentFlow.subprocesos.map((sub, index) => {
              const isFormAddingActToThisSub = addingActToSubId === sub.id;

              return (
                <div
                  key={sub.id}
                  className="border border-slate-200 rounded-xl bg-white hover:border-slate-300 transition-colors shadow-xs overflow-hidden"
                >
                  {/* Header de subproceso */}
                  <div className="bg-slate-50/60 border-b border-slate-150 p-4 md:px-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold font-mono">
                          {index + 1}
                        </span>
                        <h4 className="font-bold text-slate-800 text-sm">{sub.nombre}</h4>
                        {sub.dependenciaProceso && (
                          <span className="inline-flex items-center text-[10px] text-teal-800 bg-teal-50 border border-teal-150 px-2 py-0.5 rounded-full font-semibold font-sans shadow-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mr-1.5" />
                            Depende de: {sub.dependenciaProceso}
                          </span>
                        )}
                      </div>
                      {sub.descripcion && (
                        <p className="text-xs text-slate-500 pl-7">{sub.descripcion}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pl-7 sm:pl-0">
                      <button
                        onClick={() => handleOpenAddActForm(sub.id)}
                        className="py-1 px-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-700 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Agregar Actividad</span>
                      </button>

                      <button
                        onClick={() => handleStartEditSub(sub)}
                        className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors cursor-pointer"
                        title="Editar subproceso"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDeleteSubproceso(sub.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                        title="Eliminar subproceso"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Formulario Actividad Inline */}
                  {isFormAddingActToThisSub && (
                    <form
                      onSubmit={(e) => handleSaveActividad(e, sub.id)}
                      className="bg-sky-50/40 border-b border-sky-100 p-4 space-y-4 animate-fade-in"
                    >
                      <div className="flex items-center justify-between">
                        <h5 className="text-xs font-bold text-slate-700 flex items-center gap-1">
                          <Settings className="w-3.5 h-3.5 text-blue-600" />
                          {editingActId ? 'Modificar Actividad' : 'Nueva Actividad'}
                        </h5>
                        <button
                          type="button"
                          onClick={() => setAddingActToSubId(null)}
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nombre de la Actividad</label>
                          <input
                            type="text"
                            required
                            value={actName}
                            onChange={(e) => setActName(e.target.value)}
                            placeholder="Ej. Copiar datos del contacto al Excel o CRM"
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-blue-500 font-sans"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tipo de Tarea</label>
                          <select
                            value={actTipo}
                            onChange={(e: any) => setActTipo(e.target.value)}
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-blue-500 text-medium"
                          >
                            <option value="manual">👤 Manual</option>
                            <option value="semiautomatica">⚙️ Semiautomática</option>
                            <option value="automatizada">🤖 Automatizada</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Frecuencia</label>
                          <select
                            value={actFrecuencia}
                            onChange={(e: any) => setActFrecuencia(e.target.value)}
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-blue-500 text-medium"
                          >
                            <option value="diaria">📅 Diaria</option>
                            <option value="semanal">🔁 Semanal</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Responsable</label>
                          <select
                            value={actResp}
                            onChange={(e) => setActResp(e.target.value)}
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-blue-550 text-medium"
                          >
                            <option value="Dueño">Dueño</option>
                            <option value="Admin">Admin</option>
                            <option value="Ventas">Ventas</option>
                            <option value="Soporte">Soporte</option>
                            <option value="Equipo">Equipo</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
                        <div className="flex items-center gap-2 max-w-xs">
                          <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Tiempo Estimado (minutos):</label>
                          <input
                            type="number"
                            min="1"
                            max="480"
                            value={actTiempo}
                            onChange={(e) => setActTiempo(parseInt(e.target.value) || 10)}
                            className="w-16 px-2 py-1 text-center bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold"
                          />
                        </div>

                        <div className="flex gap-2 justify-end">
                          <button
                            type="button"
                            onClick={() => setAddingActToSubId(null)}
                            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-250 text-slate-600 rounded-md text-xs font-semibold cursor-pointer"
                          >
                            Cancelar
                          </button>
                          <button
                            type="submit"
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5 font-mono" />
                            <span>{editingActId ? 'Actualizar Actividad' : 'Agregar Actividad'}</span>
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* Cuerpo de subproceso (Actividades) */}
                  <div className="p-4 md:px-5">
                    {(!sub.actividades || sub.actividades.length === 0) ? (
                      <p className="text-xs text-slate-400 italic py-2">No hay actividades registradas en este subproceso. Utiliza la opción de "Agregar Actividad" arriba.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                              <th className="py-2">Actividad</th>
                              <th className="py-2 px-2 text-center">Tipo</th>
                              <th className="py-2 px-2 text-center">Frecuencia</th>
                              <th className="py-2 px-2 text-center">Tiempo</th>
                              <th className="py-2 px-2 text-center">Responsable</th>
                              <th className="py-2 text-right">Acciones</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sub.actividades.map((act) => {
                              let typeBg = 'bg-rose-50 text-rose-700 border-rose-100/50';
                              let typeLabel = 'Manual';
                              if (act.tipo === 'semiautomatica') {
                                typeBg = 'bg-amber-50 text-amber-700 border-amber-100/50';
                                typeLabel = 'Semiautomática';
                              } else if (act.tipo === 'automatizada') {
                                typeBg = 'bg-emerald-50 text-emerald-700 border-emerald-100/50';
                                typeLabel = 'Automatizada';
                              }

                              return (
                                <tr key={act.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 text-xs transition-colors group">
                                  <td className="py-3 font-medium text-slate-700 max-w-sm truncate">{act.nombre}</td>
                                  <td className="py-3 px-2 text-center">
                                    <span className={`inline-block py-0.5 px-2 rounded-full text-[10px] font-medium border ${typeBg}`}>
                                      {typeLabel}
                                    </span>
                                  </td>
                                  <td className="py-3 px-2 text-center">
                                    <span className="inline-block py-0.5 px-2 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200">
                                      {act.frecuencia || 'diaria'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-2 text-center font-mono text-slate-600 font-semibold">{act.tiempoMinutos} min</td>
                                  <td className="py-3 px-2 text-center text-slate-700">
                                    <span className="bg-slate-100/80 p-1 px-2 rounded-md font-medium text-[11px] text-slate-600">
                                      {act.responsable}
                                    </span>
                                  </td>
                                  <td className="py-3 text-right whitespace-nowrap space-x-1">
                                    <button
                                      onClick={() => handleStartEditAct(sub.id, act)}
                                      className="p-1 px-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer inline-flex items-center"
                                      title="Editar actividad"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteAct(sub.id, act.id)}
                                      className="p-1 px-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer inline-flex items-center"
                                      title="Eliminar actividad"
                                    >
                                      <Trash2 className="w-3.5 h-3.5 font-mono" />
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
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
