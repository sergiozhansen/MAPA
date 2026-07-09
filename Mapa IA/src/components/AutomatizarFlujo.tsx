import React, { useState } from 'react';
import { TaskItem, PilotFlow, WeeklyChecklist, FinalChecklist } from '../types';
import { Play, Sparkles, CheckCircle2, ShieldAlert, Heart, Calendar, ArrowRight, Save, LayoutGrid } from 'lucide-react';

interface AutomatizarFlujoProps {
  pilotTask: TaskItem | null;
  pilotFlow: PilotFlow | null;
  onSavePilotFlow: (flow: PilotFlow) => void;
  weeklyChecklist: WeeklyChecklist;
  onUpdateChecklist: (stage: 'week1' | 'week2' | 'week3' | 'week4', key: string, value: boolean) => void;
  finalChecklist: FinalChecklist;
  onUpdateFinalChecklist: (key: keyof FinalChecklist, value: boolean) => void;
}

export default function AutomatizarFlujo({
  pilotTask,
  pilotFlow,
  onSavePilotFlow,
  weeklyChecklist,
  onUpdateChecklist,
  finalChecklist,
  onUpdateFinalChecklist
}: AutomatizarFlujoProps) {
  // Form State for Simple Pilot Design
  const [disparador, setDisparador] = useState('');
  const [entradaData, setEntradaData] = useState('');
  const [regla, setRegla] = useState('');
  const [salidaData, setSalidaData] = useState('');
  const [control, setControl] = useState('');

  React.useEffect(() => {
    if (pilotFlow) {
      setDisparador(pilotFlow.disparador || '');
      setEntradaData(pilotFlow.entradaData || '');
      setRegla(pilotFlow.regla || '');
      setSalidaData(pilotFlow.salidaData || '');
      setControl(pilotFlow.control || '');
    } else {
      setDisparador('');
      setEntradaData('');
      setRegla('');
      setSalidaData('');
      setControl('');
    }
  }, [pilotFlow, pilotTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pilotTask) return;

    onSavePilotFlow({
      taskId: pilotTask.id,
      taskName: pilotTask.name,
      disparador,
      entradaData,
      regla,
      salidaData,
      control,
      isVerified: true
    });
  };

  return (
    <div className="space-y-8 animate-fade-in" id="automatizar-section">
      {/* Cabecera */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -z-10" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600">Sección 6 y 7</span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Plan de Acción & Primer Flujo Simple</h2>
          <p className="text-slate-600 mt-2 max-w-2xl text-sm leading-relaxed">
            El entusiasmo inicial muere cuando intentas automatizar demasiado. Este plan reduce el riesgo: una automatización piloto de bajo riesgo y alto retorno, una mejora medible y supervisión semanal.
          </p>
        </div>
      </div>

      {/* Plan de Acción de 30 Días */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-800 flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-amber-500" />
          Plan de Implementación de 30 Días
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              week: 'Semana 1',
              title: 'Auditoría',
              desc: 'Inventario de tareas',
              req: 'checklist',
              checks: [
                { k: 'registered15', parent: 'week1' as const, lbl: 'Inventariar tareas durante 5 días' },
                { k: 'total20', parent: 'week1' as const, lbl: 'Elegir tus finalistas' },
              ]
            },
            {
              week: 'Semana 2',
              title: 'Mapeo',
              desc: 'Flujos claros',
              req: 'checklist',
              checks: [
                { k: 'ventasMapeado', parent: 'week2' as const, lbl: 'Mapear ventas/atención' },
                { k: 'bottlenecksFound', parent: 'week2' as const, lbl: 'Localizar cuellos de botella' },
              ]
            },
            {
              week: 'Semana 3',
              title: 'Priorización',
              desc: 'Matriz e Impacto',
              req: 'checklist',
              checks: [
                { k: 'calculatedReturn', parent: 'week3' as const, lbl: 'Calcular ROI en horas' },
                { k: 'pilotChosen', parent: 'week3' as const, lbl: 'Elegir el piloto de bajo riesgo' },
              ]
            },
            {
              week: 'Semana 4',
              title: 'Implementación',
              desc: 'Flujo probado',
              req: 'checklist',
              checks: [
                { k: 'flowDesigned', parent: 'week4' as const, lbl: 'Diseñar el primer flujo' },
                { k: 'flowTested', parent: 'week4' as const, lbl: 'Medir tiempo recuperado' },
              ]
            }
          ].map((w, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-100 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600">{w.week}</span>
                <span className="text-xs font-semibold text-slate-800">{w.title}</span>
              </div>
              <p className="text-xs text-slate-500 leading-normal">{w.desc}</p>
              
              <div className="space-y-1.5 pt-2">
                {w.checks.map((chk, cIdx) => {
                  const val = (weeklyChecklist[chk.parent] as any)[chk.k];
                  return (
                    <label key={cIdx} className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={val}
                        onChange={(e) => onUpdateChecklist(chk.parent, chk.k, e.target.checked)}
                        className="rounded text-amber-500 border-slate-300 focus:ring-amber-500 bg-white w-3 h-3"
                      />
                      <span className={`text-[10px] ${val ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{chk.lbl}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Diseño del Flujo Piloto vs Checklist Final de Validación */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Lado Izquierdo: Formulario de Diseño */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex justify-between items-start pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-md font-semibold text-slate-900 flex items-center gap-2">
                  <Play className="w-5 h-5 text-amber-500" />
                  Diseño de tu Primer Flujo Simple
                </h3>
                <p className="text-xs text-slate-500 mt-1">De la teoría a la acción. Estructura el piloto seleccionado.</p>
              </div>
              <span className="text-[9px] bg-amber-50 text-amber-700 border border-amber-100 px-2 py-1 rounded font-bold uppercase tracking-wider">
                Acción Semanal
              </span>
            </div>

            {!pilotTask ? (
              <div className="text-center py-20 border border-dashed border-slate-250 rounded-lg space-y-4">
                <LayoutGrid className="w-10 h-10 text-slate-350 mx-auto" />
                <p className="text-slate-600 text-sm">Falta seleccionar la tarea piloto prioritaria.</p>
                <p className="text-slate-400 text-xs px-8">
                  Regresa a la pestaña <b>3. Priorizar (P)</b>, selecciona una tarea con alto puntaje y haz clic en "Marcar como Piloto".
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Tarea Piloto Seleccionada</span>
                    <span className="text-sm font-semibold text-slate-800">{pilotTask.name}</span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono bg-white border border-slate-200 px-2 py-0.5 rounded">ID: {pilotTask.id}</span>
                </div>

                {/* Disparador */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    1. Disparador (Entrada Automática)
                  </label>
                  <input
                    type="text"
                    value={disparador}
                    onChange={(e) => setDisparador(e.target.value)}
                    placeholder="Ej. Llega un nuevo formulario de contacto en la web o webhook"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-amber-550"
                    required
                  />
                  <p className="text-[10px] text-slate-400 mt-1">¿Qué inicia técnicamente la automatización? (enlace, correo, webhook, etc.)</p>
                </div>

                {/* Entrada (Datos necesarios) */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    2. Datos de Entrada requeridos
                  </label>
                  <input
                    type="text"
                    value={entradaData}
                    onChange={(e) => setEntradaData(e.target.value)}
                    placeholder="Ej. Nombre, Correo, Servicio solicitado, Presupuesto estimado"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-amber-550"
                    required
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Los datos indispensables que el sistema necesita extraer para trabajar.</p>
                </div>

                {/* Regla lógica simple */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    3. Regla de Negocio (Lógica)
                  </label>
                  <input
                    type="text"
                    value={regla}
                    onChange={(e) => setRegla(e.target.value)}
                    placeholder="Ej. SI presupuesto > $2000, escribir propuesta VIP; SI NO, enviar folleto general"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-amber-550"
                    required
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Condición directa de decisión: Si ocurre A, ejecutar acción B.</p>
                </div>

                {/* Salida */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    4. Salida Generada
                  </label>
                  <input
                    type="text"
                    value={salidaData}
                    onChange={(e) => setSalidaData(e.target.value)}
                    placeholder="Ej. Correo electrónico redactado automáticamente en estado Borrador"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-amber-550"
                    required
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Entrega final generada: mensaje, PDF, actualización de CRM, etc.</p>
                </div>

                {/* Control / Supervisión Humana */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    5. Control de Calidad (Revisión)
                  </label>
                  <input
                    type="text"
                    value={control}
                    onChange={(e) => setControl(e.target.value)}
                    placeholder="Ej. El dueño revisa y edita el borrador antes de pulsar formalmente 'Enviar'"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-amber-550"
                    required
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Filtro de seguridad humana para validar el resultado antes de que escale al cliente.</p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg cursor-pointer flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <Save className="w-4 h-4" />
                    Guardar Diseño Piloto
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Lado Derecho: Checklist Final de Validación + Riesgos preventivos */}
        <div className="lg:col-span-5 space-y-6">
          {/* Validación Final Checklist */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Checklist Final de Validación
            </h3>
            
            <div className="space-y-3.5" id="final-validation-checklist">
              {[
                { k: 'procesoClaro' as const, lbl: 'Proceso claro', query: '¿Puedo explicar el flujo completo en menos de 2 minutos?' },
                { k: 'tareaRepetitiva' as const, lbl: 'Tarea repetitiva', query: '¿Ocurre verdaderamente al menos una vez por semana?' },
                { k: 'datosDisponibles' as const, lbl: 'Datos disponibles', query: '¿Tengo toda la información estructurada que se necesita?' },
                { k: 'reglasSimples' as const, lbl: 'Reglas simples', query: '¿La decisión puede explicarse mediante condiciones objetivas?' },
                { k: 'riesgoControlado' as const, lbl: 'Riesgo controlado', query: '¿Puedo revisar, editar o ver el resultado antes de enviar?' },
                { k: 'roiEvidente' as const, lbl: 'ROI evidente', query: '¿Recupera tiempo inmediato o reduce errores de forma medible?' },
                { k: 'responsableDefinido' as const, lbl: 'Responsable definido', query: '¿Alguien revisará y auditará el flujo de forma semanal?' },
              ].map((item) => (
                <label
                  key={item.k}
                  className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={finalChecklist[item.k]}
                    onChange={(e) => onUpdateFinalChecklist(item.k, e.target.checked)}
                    className="mt-1 rounded border-slate-300 text-amber-500 focus:ring-amber-500 bg-white"
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-800 block">{item.lbl}</span>
                    <span className="text-[10px] text-slate-500 leading-normal">{item.query}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Riesgos Comunes */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3.5 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-emerald-600" />
              Riesgos Comunes y Señales de Alerta
            </h3>

            <div className="space-y-3 max-w-none text-[11px] text-slate-600 leading-relaxed">
              {[
                { risk: 'Automatizar caos', alert: 'Nadie entiende el proceso actual sin la solución o software', cure: 'Simplificar y mapear antes de integrar' },
                { risk: 'Exceso de herramientas', alert: 'Cinco aplicaciones distintas para una sola tarea', cure: 'Reducir a una sola herramienta base' },
                { risk: 'Datos malos e incompletos', alert: 'Formularios con información vacía o duplicada', cure: 'Lanzar validaciones obligatorias' },
                { risk: 'Sin medición', alert: 'No tienes idea de cuántas horas se ahorraron', cure: 'Inundar logs de estadísticas antes/después' },
                { risk: 'Delegar todo a procesos automáticos', alert: 'El correo automático se envía sin revisión humana', cure: 'Mantener control de calidad obligatorio' }
              ].map((r, idx) => (
                <div key={idx} className="border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>⚡ {r.risk}</span>
                    <span className="text-rose-600">Alerta ⚠️</span>
                  </div>
                  <p className="mt-0.5 text-slate-500">Señal: {r.alert}</p>
                  <p className="text-emerald-600 font-semibold">Mitigación: {r.cure}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
