import React from 'react';
import { TaskItem, ProcessFlow, WeeklyChecklist, FinalChecklist, PilotFlow } from '../types';
import { AlertCircle, CheckCircle, Bell, ShieldAlert, BadgeInfo, Info } from 'lucide-react';

interface AlertasTrazabilidadProps {
  tasks: TaskItem[];
  flows: ProcessFlow[];
  weeklyChecklist: WeeklyChecklist;
  finalChecklist: FinalChecklist;
  pilotTask: TaskItem | null;
  pilotFlow: PilotFlow | null;
}

export default function AlertasTrazabilidad({
  tasks,
  flows,
  weeklyChecklist,
  finalChecklist,
  pilotTask,
  pilotFlow
}: AlertasTrazabilidadProps) {
  
  // Real-time calculated alert engine
  const activeAlerts: { id: string; type: 'success' | 'warning' | 'info'; title: string; text: string; stage: string }[] = [];

  // Mapear Stage Alerts
  if (tasks.length === 0) {
    activeAlerts.push({
      id: 'm-empty',
      type: 'info',
      stage: 'Mapear',
      title: 'Auditoría Vacía',
      text: 'Comienza agregando tareas periódicas de tu agenda a la Auditoría o importa ideas desde el catálogo.'
    });
  } else if (tasks.length < 15) {
    activeAlerts.push({
      id: 'm-low',
      type: 'warning',
      stage: 'Mapear',
      title: 'Inventario Incompleto',
      text: `El PDF recomienda registrar un mínimo de 15 actividades repetitivas. Actualmente llevas ${tasks.length} tareas.`
    });
  } else {
    activeAlerts.push({
      id: 'm-complete',
      type: 'success',
      stage: 'Mapear',
      title: 'Auditoría Exitosa',
      text: `¡Fantástico! Tienes un inventario de ${tasks.length} tareas, listo para analizar flujos.`
    });
  }

  // Analizar Stage Alerts
  const completedFlowsCount = flows.filter(f => f.isCompleted).length;
  if (completedFlowsCount < 3) {
    activeAlerts.push({
      id: 'a-low',
      type: 'info',
      stage: 'Analizar',
      title: 'Mapeo de Procesos Requerido',
      text: `Dibuja al menos 3 procesos (Ventas, Atención y Administración) para localizar cuellos de botella. Llevas ${completedFlowsCount} de 3 mapeados.`
    });
  } else {
    activeAlerts.push({
      id: 'a-success',
      type: 'success',
      stage: 'Analizar',
      title: 'Procesos Estructurados',
      text: `¡Excelente trazabilidad! Has mapeado ${completedFlowsCount} procesos clave de tu agenda comercial.`
    });
  }

  // Priorizar Stage Alerts
  const scoredTasks = tasks.filter(t => t.priorityTotal && t.priorityTotal > 0);
  const unscoredTasks = tasks.filter(t => !t.priorityTotal || t.priorityTotal === 0);
  if (tasks.length > 0 && unscoredTasks.length > 0) {
    activeAlerts.push({
      id: 'p-pending',
      type: 'warning',
      stage: 'Priorizar',
      title: 'Evaluaciones Pendientes',
      text: `Tienes ${unscoredTasks.length} tareas registradas sin puntuar en la Matriz de Prioridad. Evalúalas de 1 a 5.`
    });
  }

  const highPriorityTasks = tasks.filter(t => (t.priorityTotal || 0) >= 20);
  if (highPriorityTasks.length > 0) {
    const totalPotentialHours = highPriorityTasks.reduce((sum, t) => sum + (t.minutesPerTime * t.frequency * 0.70) / 60, 0);
    activeAlerts.push({
      id: 'p-gems',
      type: 'success',
      stage: 'Priorizar',
      title: 'Oportunidades Doradas Detectadas',
      text: `¡Felicidades! Se detectaron ${highPriorityTasks.length} tareas en la Zona de Impacto Alto (puntos >= 20). Potencial ahorro de ${totalPotentialHours.toFixed(1)}h/sem.`
    });
  }

  // Pilot Flow / Automatizar Alerts
  if (!pilotTask) {
    activeAlerts.push({
      id: 'flux-none',
      type: 'info',
      stage: 'Automatizar',
      title: 'Piloto sin Definir',
      text: 'Elige tu primera automatización piloto de bajo riesgo y alto impacto desde la sección de Priorización.'
    });
  } else {
    activeAlerts.push({
      id: 'flux-selected',
      type: 'success',
      stage: 'Automatizar',
      title: 'Piloto Activado',
      text: `Elegiste "${pilotTask.name}" como tu automatización piloto. Procede a diseñar su flujo lógico simple.`
    });

    if (pilotTask.riskScore && pilotTask.riskScore <= 2) {
      activeAlerts.push({
        id: 'flux-risk',
        type: 'warning',
        stage: 'Automatizar',
        title: 'Alerta de Riesgo Alto',
        text: `¡Atención! El piloto "${pilotTask.name}" tiene clasificación de riesgo operativa crítica. Asegúrate de incluir control humano.`
      });
    }

    if (pilotFlow && pilotFlow.isVerified) {
      activeAlerts.push({
        id: 'flux-designed',
        type: 'success',
        stage: 'Automatizar',
        title: 'Flujo Piloto Diseñado',
        text: `El disparador, reglas analíticas, salidas y controles de "${pilotTask.name}" han sido guardados satisfactoriamente.`
      });
    }
  }

  // Checklist Validation Warnings
  const uncheckedValidatorCount = Object.values(finalChecklist).filter(v => !v).length;
  if (pilotTask && uncheckedValidatorCount > 0) {
    activeAlerts.push({
      id: 'val-pending',
      type: 'warning',
      stage: 'Trazabilidad',
      title: 'Checklist de Validación Requerido',
      text: `Tienes ${uncheckedValidatorCount} advertencias de validación sin checkear antes de invertir dinero o tiempo.`
    });
  } else if (pilotTask && uncheckedValidatorCount === 0) {
    activeAlerts.push({
      id: 'val-ready',
      type: 'success',
      stage: 'Trazabilidad',
      title: 'Validación Completada',
      text: '¡Enhorabuena! Tu proceso piloto pasó los 7 filtros del Checklist Final de Automatización. Riesgo de errores mitigado.'
    });
  }

  return (
    <div className="space-y-4 animate-fade-in" id="alertas-section">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <Bell className="w-4 h-4 text-blue-600" />
          Alertas Automatizadas de Trazabilidad ({activeAlerts.length})
        </h4>
        <span className="text-[10px] text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200 font-medium">
          Monitor de Estado
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`border rounded-xl p-4 flex gap-3 transition-all shadow-sm ${
              alert.type === 'success'
                ? 'bg-emerald-50/50 border-emerald-100 text-emerald-900'
                : alert.type === 'warning'
                ? 'bg-amber-50/50 border-amber-100 text-amber-900'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
            {alert.type === 'warning' && <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />}
            {alert.type === 'info' && <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />}

            <div className="space-y-1 w-full">
              <div className="flex justify-between items-center gap-2">
                <span className="font-semibold text-xs text-slate-900">{alert.title}</span>
                <span className={`text-[9px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded font-medium border ${
                  alert.type === 'success'
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                    : alert.type === 'warning'
                    ? 'bg-amber-50 border-amber-150 text-amber-805'
                    : 'bg-blue-50 border-blue-100 text-blue-800'
                }`}>
                  {alert.stage}
                </span>
              </div>
              <p className="text-slate-600 text-xs leading-normal">{alert.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
