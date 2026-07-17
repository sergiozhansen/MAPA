import React, { useState } from 'react';
import { TaskItem, WeeklyChecklist } from '../types';
import { auth } from '../lib/firebase';
import { Award, Flame, Zap, AlertTriangle, Play, HelpCircle, CheckCircle2, DollarSign, Calculator, Sparkles } from 'lucide-react';

interface PriorizacionIAProps {
  tasks: TaskItem[];
  onUpdateTask: (task: TaskItem) => void;
  checklist: WeeklyChecklist['week3'];
  onUpdateChecklist: (key: keyof WeeklyChecklist['week3'], value: boolean) => void;
  onSetPilotTask: (task: TaskItem) => void;
  pilotTaskId: string;
}

export default function PriorizacionIA({
  tasks,
  onUpdateTask,
  checklist,
  onUpdateChecklist,
  onSetPilotTask,
  pilotTaskId
}: PriorizacionIAProps) {
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  // Values for the currently selected task's matrix scores
  const [impact, setImpact] = useState(3);
  const [freqScore, setFreqScore] = useState(3);
  const [painScore, setPainScore] = useState(3);
  const [facility, setFacility] = useState(3);
  const [risk, setRisk] = useState(3);
  const [percentAuto, setPercentAuto] = useState(70);

  // Gemini AI Recommendation states
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{
    isAutomatizable?: boolean;
    nonAutomatizableReason?: string;
    scores: {
      impactScore: number;
      frequencyScore: number;
      painScore: number;
      facilityScore: number;
      riskScore: number;
    };
    rationale: {
      impact: string;
      facility: string;
      risk: string;
    };
    actionPlan: string;
  } | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const selectedTask = tasks.find(t => t.id === selectedTaskId) || tasks[0];

  React.useEffect(() => {
    if (selectedTask) {
      setImpact(selectedTask.impactScore || 3);
      setFreqScore(selectedTask.frequencyScore || 3);
      setPainScore(selectedTask.painScore || 3);
      setFacility(selectedTask.facilityScore || 3);
      setRisk(selectedTask.riskScore || 3);
      // Clear previous AI suggestion when selecting a different task
      setAiResult(null);
      setAiError(null);
      // Determine percentAuto defaults if not present
      if (selectedTask.automatizable && !selectedTask.impactScore) {
        setPercentAuto(70);
      } else {
        setPercentAuto(70);
      }
    }
  }, [selectedTaskId, selectedTask]);

  const handleAnalyzeTaskWithGemini = async () => {
    if (!selectedTask) return;
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);

    try {
      const token = auth.currentUser ? await auth.currentUser.getIdToken() : null;
      const response = await fetch('/api/gemini/analyze-task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ task: selectedTask })
      });

      if (!response.ok) {
        throw new Error('No se pudo establecer conexión con el recomendador de IA. Asegúrate de que el servidor esté encendido.');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setAiResult(data);
    } catch (err: any) {
      console.error('Gemini Analysis Error:', err);
      setAiError(err.message || 'Ocurrió un error inesperado al consultar a Gemini.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleApplyAiSuggestion = () => {
    if (!aiResult) return;
    setImpact(aiResult.scores.impactScore || 3);
    setFreqScore(aiResult.scores.frequencyScore || 3);
    setPainScore(aiResult.scores.painScore || 3);
    setFacility(aiResult.scores.facilityScore || 3);
    setRisk(aiResult.scores.riskScore || 3);
  };

  const handleUpdateScores = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask) return;

    const total = impact + freqScore + painScore + facility + risk;
    onUpdateTask({
      ...selectedTask,
      impactScore: impact,
      frequencyScore: freqScore,
      painScore: painScore,
      facilityScore: facility,
      riskScore: risk,
      priorityTotal: total
    });
  };

  // Get decision class and tier based on score
  const getDecision = (score?: number) => {
    if (!score) return { text: 'Pendiente evaluar', color: 'text-slate-400 bg-slate-950/40 border-slate-800' };
    if (score >= 20) return { text: 'Automatizar Primero', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    if (score >= 15) return { text: 'Planificar el Mes', color: 'text-teal-400 bg-teal-500/10 border-teal-500/20' };
    if (score >= 10) return { text: 'Simplificar Antes', color: 'text-amber-400 bg-amber-500/15 border-amber-500/20' };
    return { text: 'Evitar por ahora', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
  };

  // Pre-calculate coordinates for SVG scatter matrix
  // X: Facilidad (1 to 5), Y: Impacto (1 to 5)
  // Mapping 1-5 score to 10%-90% coordinates inside the 300x300 viewBox
  const getCoords = (facScore: number = 3, impScore: number = 3) => {
    // Normalization to SVG space
    const x = 50 + (facScore - 1) * 60; // 50 to 290
    const y = 290 - (impScore - 1) * 60; // 50 to 290 (Y is inverted: high score = low Y in SVG)
    return { x, y };
  };

  return (
    <div className="space-y-8 animate-fade-in" id="priorizacion-ia-section">
      {/* Cabecera */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Sección 3 y 4</span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Matriz de Priorización y Retorno de Tiempo</h2>
          <p className="text-slate-600 mt-2 max-w-2xl text-sm leading-relaxed">
            Calcula el retorno de horas recuperables de tus tareas y cruza su impacto contra la facilidad de implementación. El cuadrante verde es tu primera zona de acción.
          </p>
        </div>
      </div>

      {/* Checklist de Progreso Semanal */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Checklist de Requisitos - Semana 3 (Priorización de Candidatos)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { key: 'calculatedReturn' as const, label: 'Calculé horas de retorno y valor mensual aproximado' },
            { key: 'scoredFacility' as const, label: 'Puntué cada tarea del 1 al 5 en los criterios de la matriz' },
            { key: 'pilotChosen' as const, label: 'Elegí y marqué mi Primera Automatización Piloto (20-25 pts)' }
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Panel Izquierdo: Matriz IA Interactiva de 4 Cuadrantes */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-800">Matriz de Decisión</h3>
            <p className="text-xs text-slate-500 mt-1">Ubica cada tarea por facilidad e impacto. Haz clic en los círculos para ver sus detalles.</p>
          </div>

          {/* SVG Matrix Chart */}
          <div className="relative w-full aspect-square max-w-[420px] mx-auto bg-slate-50 rounded-xl border border-slate-100 p-4 shadow-inner">
            <svg viewBox="0 0 340 340" className="w-full h-full overflow-visible font-sans select-none">
              {/* Grid Background Lines (4 Quadrants) */}
              <line x1="170" y1="30" x2="170" y2="310" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="30" y1="170" x2="310" y2="170" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Axis Labels */}
              <text x="170" y="335" fill="#64748b" fontSize="10" fontWeight="bold" textAnchor="middle">
                Facilidad de Implementación →
              </text>
              <text x="10" y="170" fill="#64748b" fontSize="10" fontWeight="bold" textAnchor="middle" transform="rotate(-90 10 170)">
                Impacto en Tiempo Recuperado →
              </text>

              {/* Quadrant Titles / Labels in Corners */}
              {/* Top-Right: Automatizar Primero */}
              <text x="240" y="47" fill="#059669" fontSize="9" fontWeight="bold" textAnchor="middle">
                Automatizar Primero (20-25)
              </text>

              {/* Top-Left: Planificar */}
              <text x="100" y="47" fill="#0284c7" fontSize="9" fontWeight="bold" textAnchor="middle">
                Planificar (15-19)
              </text>

              {/* Bottom-Right: Delegar o Simplificar */}
              <text x="240" y="295" fill="#d97706" fontSize="9" fontWeight="bold" textAnchor="middle">
                Delegar o Simplificar (10-14)
              </text>

              {/* Bottom-Left: Evitar */}
              <text x="100" y="295" fill="#e11d48" fontSize="9" fontWeight="bold" textAnchor="middle">
                Evitar por ahora (&lt;10)
              </text>

              {/* Render Tasks as interactive Circles */}
              {tasks.filter(t => t.facilityScore && t.impactScore).map((task) => {
                const { x, y } = getCoords(task.facilityScore, task.impactScore);
                const isSelected = task.id === selectedTaskId;
                const isPilot = task.id === pilotTaskId;
                
                // Color mapping matching decision tier
                let bubbleColor = '#475569'; // default
                const score = task.priorityTotal || 0;
                if (score >= 20) bubbleColor = '#10b981'; // green
                else if (score >= 15) bubbleColor = '#06b6d4'; // cyan
                else if (score >= 10) bubbleColor = '#f59e0b'; // amber
                else if (score > 0) bubbleColor = '#ef4444'; // red

                return (
                  <g
                    key={task.id}
                    className="cursor-pointer transition-all hover:scale-110"
                    onClick={() => setSelectedTaskId(task.id)}
                  >
                    {/* Glowing ring for active task */}
                    {isSelected && (
                      <circle cx={x} cy={y} r="14" fill="none" stroke={bubbleColor} strokeWidth="2" className="animate-pulse" />
                    )}
                    {/* Dot background highlight */}
                    <circle cx={x} cy={y} r="8" fill={bubbleColor} fillOpacity={isSelected ? "1" : "0.75"} className="transition-all" />
                    
                    {/* Star or dot differentiator if it is pilot */}
                    {isPilot && (
                      <circle cx={x} cy={y} r="10" fill="none" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 2" />
                    )}

                    {/* Task identifier label (T-001) */}
                    <text x={x} y={y - 12} fill={isSelected ? "#000000" : "#475569"} fontSize="8" fontWeight="bold" textAnchor="middle">
                      {task.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-5 p-4 bg-slate-50 border border-slate-100 rounded-lg text-xs space-y-2">
            <h4 className="font-semibold text-slate-700 flex items-center gap-1.5 font-mono">
              <Calculator className="w-3.5 h-3.5 text-blue-500" />
              Fórmula de Retorno del Tiempo:
            </h4>
            <p className="text-slate-600 leading-normal">
              <b>Horas recuperables/semana</b> = <code className="text-blue-700 font-mono font-semibold bg-white border border-slate-200 px-1 py-0.5 rounded">(minutos * frecuencia * personas * 0.70) ÷ 60</code> (asumiendo 70% de automatización del flujo).
            </p>
            <p className="text-slate-600 leading-normal">
              <b>Valor mensual aproximado ($)</b> = <code className="text-blue-700 font-mono font-semibold bg-white border border-slate-200 px-1 py-0.5 rounded">horas recuperadas/sem * 4 semanas * tarifa hora</code>.
            </p>
          </div>
        </div>

        {/* Panel Derecho: Evaluación de Criterios + ROI del Candidato */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-800 mb-4">Evaluación y ROI</h3>
            
            {tasks.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-sm">
                Registra tareas en el paso de Auditoría antes de priorizarlas aquí.
              </div>
            ) : (
              <div className="space-y-6">
                {/* Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Selecciona tarea para evaluar:</label>
                  <select
                     value={selectedTaskId}
                     onChange={(e) => setSelectedTaskId(e.target.value)}
                     className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-500 text-sm appearance-none select-style"
                     style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='gray' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`, backgroundPosition: 'right 10px center', backgroundRepeat: 'no-repeat' }}
                  >
                    <option value="" disabled>-- Selecciona de la lista --</option>
                    {tasks.map(t => (
                      <option key={t.id} value={t.id}>
                        [{t.id}] {t.name} ({t.area})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedTask && (
                  <div className="space-y-6">
                    {/* Resumen de ROI rápido */}
                    {(() => {
                      const estimatedHours = ((selectedTask.frequency * selectedTask.minutesPerTime * (selectedTask.personsInvolved || 1) * 0.7) / 60);
                      const estimatedSavings = estimatedHours * 4 * selectedTask.hourlyValue;
                      const dInfo = getDecision(selectedTask.priorityTotal);
                      return (
                        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 shadow-sm">
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Ahorro Estimado Semanal</span>
                            <p className="text-xl font-bold font-mono text-blue-600">{estimatedHours.toFixed(1)} <span className="text-xs text-slate-500 font-sans">horas</span></p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Valor Mensual de Retorno</span>
                            <p className="text-xl font-bold font-mono text-emerald-600">${estimatedSavings.toFixed(0)} <span className="text-xs text-slate-500 font-sans">USD</span></p>
                          </div>
                          <div className="col-span-2 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                            <span className="text-xs text-slate-600">Puntaje Total: <b className="text-slate-800 font-mono">{selectedTask.priorityTotal || 'N/A'}/25</b></span>
                            <span className={`text-[11px] font-bold uppercase tracking-wider border rounded-full px-2.5 py-1 ${dInfo.color}`}>
                              {dInfo.text}
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Gemini AI recommendation CTA & Panel */}
                    <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 space-y-3.5 relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full -mr-4 -mt-4" />
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-blue-500 fill-blue-100 animate-pulse" />
                          Recomendación de Copiloto IA (low-latency)
                        </div>
                        <span className="text-[9px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-mono font-semibold uppercase">
                          gemini-3.1-flash-lite
                        </span>
                      </div>

                      {aiError && (
                        <div className="p-2.5 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-lg leading-relaxed">
                          <b>Error:</b> {aiError}
                        </div>
                      )}

                      {!aiResult && !aiLoading && (
                        <div className="flex flex-col items-center gap-2 py-2">
                          <p className="text-[11px] text-slate-500 text-center leading-normal max-w-xs">
                            ¿No estás seguro de los puntajes? Deja que el modelo Gemini analice el dolor, la frecuencia y determine la facilidad del flujo.
                          </p>
                          <button
                            type="button"
                            onClick={handleAnalyzeTaskWithGemini}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-lg hover:scale-[1.01] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-blue-100"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Predecir Puntajes con IA
                          </button>
                        </div>
                      )}

                      {aiLoading && (
                        <div className="flex flex-col items-center justify-center py-6 gap-2">
                          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          <span className="text-xs text-slate-500 font-medium animate-pulse">Gemini evaluando la complejidad...</span>
                        </div>
                      )}

                      {aiResult && (
                        <div className="space-y-3 pt-1">
                          {aiResult.isAutomatizable === false && (
                            <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg text-xs text-amber-900 leading-normal flex items-start gap-2">
                              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-bounce" />
                              <div>
                                <b className="font-bold text-amber-800 uppercase block mb-0.5">⚠️ ALERTA DE FILTRO IA: JUICIO HUMANO</b>
                                {aiResult.nonAutomatizableReason || 'Esta actividad posee componentes críticos de empatía, toma de decisión humana, creatividad o estrategia que requieren la presencia indispensable de una persona.'}
                              </div>
                            </div>
                          )}

                          <div className="grid grid-cols-5 gap-1.5 text-center">
                            {[
                              { label: 'Impacto', score: aiResult.scores.impactScore },
                              { label: 'Frec.', score: aiResult.scores.frequencyScore },
                              { label: 'Dolor', score: aiResult.scores.painScore },
                              { label: 'Fácil', score: aiResult.scores.facilityScore },
                              { label: 'Riesgo', score: aiResult.scores.riskScore },
                            ].map((s, index) => (
                              <div key={index} className="bg-white border border-slate-100 p-1.5 rounded-lg shadow-sm">
                                <p className="text-[9px] text-slate-400 font-semibold truncate uppercase tracking-tight">{s.label}</p>
                                <p className="text-sm font-black text-blue-600 font-mono mt-0.5">{s.score}/5</p>
                              </div>
                            ))}
                          </div>

                          <div className="text-xs space-y-1.5 text-slate-600 leading-normal bg-white p-3 rounded-lg border border-slate-100 shadow-inner">
                            <p><b>🔍 Impacto Técnico:</b> {aiResult.rationale.impact}</p>
                            <p><b>🛠️ Integraciones:</b> {aiResult.rationale.facility}</p>
                            <p><b>⚠️ Control de Riesgo:</b> {aiResult.rationale.risk}</p>
                            <div className="pt-2 mt-2 border-t border-slate-100">
                              <p className="text-[11px] font-bold text-slate-800 uppercase tracking-wide mb-1 flex items-center gap-1">
                                <Zap className="w-3 h-3 text-amber-500" />
                                Plan Práctico Sugerido (No-Code):
                              </p>
                              <p className="text-slate-600 text-[11px] whitespace-pre-wrap">{aiResult.actionPlan}</p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={handleApplyAiSuggestion}
                            className="w-full py-1.5 text-center bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold text-xs rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            🪄 Aplicar Puntuaciones Sugeridas en el Formulario
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Formulario de Evaluación */}
                    <form onSubmit={handleUpdateScores} className="space-y-4 border-t border-slate-100 pt-4">
                      <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider">Puntajes (1 a 5)</h4>
                      
                      {/* Impacto */}
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="col-span-1 text-xs text-slate-600 font-semibold">1. Impacto:</label>
                        <select
                          value={impact}
                          onChange={(e) => setImpact(parseInt(e.target.value))}
                          className="col-span-2 px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                        >
                          <option value="1">1 - Casi nulo (menos de 30m/sem)</option>
                          <option value="2">2 - Bajo (30m a 2h/sem)</option>
                          <option value="3">3 - Moderado (2h a 4h/sem)</option>
                          <option value="4">4 - Alto (4h a 8h/sem)</option>
                          <option value="5">5 - Crítico (más de 8h/sem)</option>
                        </select>
                      </div>

                      {/* Frecuencia */}
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="col-span-1 text-xs text-slate-600 font-semibold">2. Frecuencia:</label>
                        <select
                          value={freqScore}
                          onChange={(e) => setFreqScore(parseInt(e.target.value))}
                          className="col-span-2 px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                        >
                          <option value="1">1 - Eventual (&lt; 1 vez/mes)</option>
                          <option value="2">2 - Ocasional (1 vez/semana)</option>
                          <option value="3">3 - Frecuente (2-3 veces/semana)</option>
                          <option value="4">4 - Diaria (1 vez al día)</option>
                          <option value="5">5 - Constante (varias veces al día)</option>
                        </select>
                      </div>

                      {/* Dolor */}
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="col-span-1 text-xs text-slate-600 font-semibold">3. Dolor:</label>
                        <select
                          value={painScore}
                          onChange={(e) => setPainScore(parseInt(e.target.value))}
                          className="col-span-2 px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                        >
                          <option value="1">1 - Fluye sin problema</option>
                          <option value="2">2 - Aburrido pero tolerable</option>
                          <option value="3">3 - Cansador en picos de trabajo</option>
                          <option value="4">4 - Foco interrumpido constantemente</option>
                          <option value="5">5 - Genera alto estrés u olvidos activos</option>
                        </select>
                      </div>

                      {/* Facilidad */}
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="col-span-1 text-xs text-slate-600 font-semibold">4. Facilidad:</label>
                        <select
                          value={facility}
                          onChange={(e) => setFacility(parseInt(e.target.value))}
                          className="col-span-2 px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                        >
                          <option value="1">1 - Compleja (requiere integrar SAP/ERPs)</option>
                          <option value="2">2 - Difícil (requiere scripts y código)</option>
                          <option value="3">3 - Media (Zaps estándares con 1-2 etapas)</option>
                          <option value="4">4 - Fácil (1 plantilla de prompt simple)</option>
                          <option value="5">5 - Muy Fácil (Automatizable en 10 min, ej. calendly)</option>
                        </select>
                      </div>

                      {/* Riesgo */}
                      <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="col-span-1 text-xs text-slate-600 font-semibold flex items-center gap-1">
                          5. Riesgo Bajo:
                          <span className="group relative">
                            <HelpCircle className="w-3 h-3 text-slate-400 cursor-help" />
                            <span className="absolute bottom-full right-0 mb-1 hidden group-hover:block bg-slate-900 text-white p-2 text-[10px] w-48 rounded leading-normal z-50 normal-case shadow-md">
                              Menor riesgo de falla = mayor puntaje. 5 es sin impacto crítico si falla.
                            </span>
                          </span>
                        </label>
                        <select
                          value={risk}
                          onChange={(e) => setRisk(parseInt(e.target.value))}
                          className="col-span-2 px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                        >
                          <option value="1">1 - Fatal si falla (ej. pérdida de cuentas completas)</option>
                          <option value="2">2 - Alto (malestar crítico de clientes)</option>
                          <option value="3">3 - Moderado (retrasos subsanables de datos)</option>
                          <option value="4">4 - Bajo (falla genera alarma menor)</option>
                          <option value="5">5 - Nulo (si falla se hace manual y listo)</option>
                        </select>
                      </div>

                      <div className="pt-3 flex gap-2 justify-end">
                        <button
                          type="submit"
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg cursor-pointer transition-all flex items-center gap-1.5 shadow-sm"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          Calcular Puntos y Guardar
                        </button>

                        {(selectedTask.priorityTotal || 0) >= 15 && (
                          <button
                            type="button"
                            onClick={() => onSetPilotTask(selectedTask)}
                            className={`px-4 py-2 font-bold text-xs rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                              pilotTaskId === selectedTask.id
                                ? 'bg-amber-500 text-white border border-amber-400'
                                : 'bg-white text-amber-600 hover:bg-slate-50 border border-amber-300'
                            }`}
                          >
                            <Play className="w-3.5 h-3.5" />
                            {pilotTaskId === selectedTask.id ? 'Piloto Seleccionado ⭐' : 'Marcar como Piloto'}
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
