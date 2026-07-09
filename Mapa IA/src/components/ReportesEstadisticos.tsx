import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { 
  ResponsiveContainer, 
  BarChart as RechartsBarChart, 
  Bar as RechartsBar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend as RechartsLegend
} from 'recharts';
import { TaskItem, ProcessFlow, WeeklyChecklist, FinalChecklist } from '../types';
import { 
  Clock, 
  Coins, 
  Target, 
  Award, 
  Calendar, 
  Flame, 
  BarChart3, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  TrendingUp, 
  ArrowRight, 
  Play, 
  CheckSquare, 
  Clock3,
  ListCollapse,
  Milestone,
  Info,
  FileDown,
  Users
} from 'lucide-react';

interface ReportesEstadisticosProps {
  tasks: TaskItem[];
  flows: ProcessFlow[];
  weeklyChecklist: WeeklyChecklist;
  finalChecklist: FinalChecklist;
}

// Logical definitions for MAPA phases, key deliverables, and critical decision points
interface PhaseMetadata {
  id: number;
  name: string;
  tag: string;
  targetDays: number;
  description: string;
}

const PHASES_METADATA: PhaseMetadata[] = [
  { id: 1, tag: 'M', name: 'Mapear (Auditoría)', targetDays: 7, description: 'Auditoría Express para registrar cuellos de botella y estimar fricción.' },
  { id: 2, tag: 'A', name: 'Analizar (Flujos)', targetDays: 7, description: 'Mapear bloques: Entrada, Pasos, Decisiones, Salida y Seguimiento.' },
  { id: 3, tag: 'P', name: 'Priorizar (Matriz)', targetDays: 5, description: 'Crossover de impacto, frecuencia, dolor, facilidad y riesgo en la Matriz IA.' },
  { id: 4, tag: 'A', name: 'Automatizar (Piloto)', targetDays: 11, description: 'Diseño lógico de disparadores, reglas de salida y control humano.' }
];

export default function ReportesEstadisticos({
  tasks,
  flows,
  weeklyChecklist,
  finalChecklist
}: ReportesEstadisticosProps) {
  // Tab states for reports desk
  const [reportTab, setReportTab] = useState<'roi' | 'tiempos' | 'cuellos' | 'trazabilidad'>('roi');
  const [savingsChartMode, setSavingsChartMode] = useState<'tiempo' | 'dinero'>('dinero');
  const [workloadChartMode, setWorkloadChartMode] = useState<'horas' | 'costos'>('horas');

  // Interactive local states for tracking real-world days spent per phase
  const [daysMapear, setDaysMapear] = useState<number>(6);
  const [daysAnalizar, setDaysAnalizar] = useState<number>(8);
  const [daysPriorizar, setDaysPriorizar] = useState<number>(4);
  const [daysAutomatizar, setDaysAutomatizar] = useState<number>(12);

  // Helper mapping
  const getDaysSpent = (phaseId: number): number => {
    switch (phaseId) {
      case 1: return daysMapear;
      case 2: return daysAnalizar;
      case 3: return daysPriorizar;
      case 4: return daysAutomatizar;
      default: return 0;
    }
  };

  const getTargetDays = (phaseId: number): number => {
    switch (phaseId) {
      case 1: return 7;
      case 2: return 7;
      case 3: return 5;
      case 4: return 11;
      default: return 0;
    }
  };

  // Predefined milestones with dynamic programmatic resolver
  const processMilestones = [
    {
      phaseId: 1,
      phaseName: 'Mapear (Auditoría)',
      id: 'm1_tasks_10',
      label: 'Registrar al menos 10 actividades en el inventario',
      deliverable: 'Auditoría Express Inicial',
      decisionPoint: '¿Los procesos listados cubren toda tu rutina operativa semanal habitual?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => items.length >= 10
    },
    {
      phaseId: 1,
      phaseName: 'Mapear (Auditoría)',
      id: 'm1_tasks_15',
      label: 'Alcanzar el inventario mínimo recomendado de 15 actividades',
      deliverable: 'Inventario de Tareas Representativo',
      decisionPoint: '¿Has incluido tareas eventuales que ocurren solo a fin de mes?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => items.length >= 15
    },
    {
      phaseId: 1,
      phaseName: 'Mapear (Auditoría)',
      id: 'm1_duration',
      label: 'Estimar duración neta y frecuencia semanal de tareas',
      deliverable: 'Matriz de tiempos netos consumidos',
      decisionPoint: '¿Los tiempos estimados contemplan pequeñas interrupciones?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week1.durationEstimated || items.some(t => t.minutesPerTime > 0)
    },
    {
      phaseId: 1,
      phaseName: 'Mapear (Auditoría)',
      id: 'm1_pain',
      label: 'Clasificar nivel de molestia o fricción operativa (Dolor 1-5)',
      deliverable: 'Mapa de calor de molestia subjetiva',
      decisionPoint: '¿Los picos de máximo dolor coinciden con demoras en el servicio?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week1.painMarked || items.some(t => t.pain > 0)
    },
    {
      phaseId: 2,
      phaseName: 'Analizar (Flujos)',
      id: 'm2_ventas',
      label: 'Mapear flujo operativo de Comercial / Ventas',
      deliverable: 'Diagrama de bloques de cotización comercial',
      decisionPoint: '¿Quién recibe el contacto y en cuánto tiempo se redacta una propuesta standard?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => pf.some(f => f.area === 'Ventas' && f.isCompleted)
    },
    {
      phaseId: 2,
      phaseName: 'Analizar (Flujos)',
      id: 'm2_soporte',
      label: 'Mapear flujo operativo de Atención al Cliente',
      deliverable: 'Flujograma de soporte y consultas frecuentes',
      decisionPoint: '¿Qué porcentaje de dudas se resuelven copiando y pegando plantillas?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => pf.some(f => f.area === 'Atención al Cliente' && f.isCompleted)
    },
    {
      phaseId: 2,
      phaseName: 'Analizar (Flujos)',
      id: 'm2_admin',
      label: 'Mapear flujo operativo de Administración',
      deliverable: 'Bloques de archivo y conciliación fiscal de facturas',
      decisionPoint: '¿Manejas criterios claros para aprobar gastos menores de inmediato?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => pf.some(f => f.area === 'Administración' && f.isCompleted)
    },
    {
      phaseId: 2,
      phaseName: 'Analizar (Flujos)',
      id: 'm2_bottlenecks',
      label: 'Confirmar hallazgo de cuellos de botella en flujos mapeados',
      deliverable: 'Inventario de fricción y cuellos comerciales',
      decisionPoint: '¿Cuál de los pasos manuales mapeados demora más y aporta menos valor?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week2.bottlenecksFound
    },
    {
      phaseId: 3,
      phaseName: 'Priorizar (Matriz)',
      id: 'm3_roi',
      label: 'Calcular el retorno financiero del tiempo recuperable',
      deliverable: 'Análisis proyectado de rentabilidad y ROI',
      decisionPoint: '¿La tarifa asignada representa el costo de oportunidad real del dueño/equipo?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week3.calculatedReturn || items.some(t => (t.priorityTotal || 0) > 0)
    },
    {
      phaseId: 3,
      phaseName: 'Priorizar (Matriz)',
      id: 'm3_facility',
      label: 'Calificar facilidad y riesgo de los candidatos',
      deliverable: 'Calificación de 5 dimensiones de la Matriz IA',
      decisionPoint: '¿Es factible automatizar sin programar código desde cero?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week3.scoredFacility || items.some(t => t.facilityScore && t.facilityScore > 0)
    },
    {
      phaseId: 3,
      phaseName: 'Priorizar (Matriz)',
      id: 'm3_pilot',
      label: 'Elegir candidato piloto de alta prioridad en la zona verde',
      deliverable: 'Ficha del Candidato Piloto de Automatización',
      decisionPoint: '¿El piloto seleccionado tiene prioridad >= 20 y riesgo controlado?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week3.pilotChosen
    },
    {
      phaseId: 4,
      phaseName: 'Automatizar (Piloto)',
      id: 'm4_design',
      label: 'Diseñar el flujo lógico interactivo de automatización',
      deliverable: 'Fórmula de disparador, reglas lógicas y alertas piloto',
      decisionPoint: '¿Se han definido mecanismos de control para cuando falle el sistema automático?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week4.flowDesigned
    },
    {
      phaseId: 4,
      phaseName: 'Automatizar (Piloto)',
      id: 'm4_test',
      label: 'Validar piloto y realizar simulacro/test exitoso',
      deliverable: 'Protocolo de pruebas y confirmación operacional',
      decisionPoint: '¿Las alertas y correos automáticos llegaron al destinatario con formato óptimo?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week4.flowTested
    },
    {
      phaseId: 4,
      phaseName: 'Automatizar (Piloto)',
      id: 'm4_savings',
      label: 'Evaluar ahorros medidos post-automatización',
      deliverable: 'Dashboard de ahorros de horas validados',
      decisionPoint: '¿Qué tareas se priorizarán ahora con el tiempo liberado en este ciclo?',
      checkCompleted: (items: TaskItem[], pf: ProcessFlow[], wc: WeeklyChecklist) => wc.week4.savingsMeasured
    }
  ];

  // Interactive individual minutes saved per task (State)
  const [customMinutesSaved, setCustomMinutesSaved] = useState<Record<string, number>>({});

  const getMinutesSavedForTask = (task: TaskItem): number => {
    if (customMinutesSaved[task.id] !== undefined) {
      return customMinutesSaved[task.id];
    }
    // Default to 70% of execution time (matching original MAPA 0.7 coefficient)
    return Math.round(task.minutesPerTime * 0.7);
  };

  // Calculations for Metrics
  const totalTasks = tasks.length;

  // Time recuperable: (minutes * freq) / 60 for task which is automatizable, otherwise 0
  const hoursSavedPerWeek = tasks.reduce((sum, task) => {
    if (!task.automatizable) return sum;
    const minSaved = getMinutesSavedForTask(task);
    return sum + (minSaved * task.frequency) / 60;
  }, 0);

  const monthlySavings = tasks.reduce((sum, task) => {
    if (!task.automatizable) return sum;
    const minSaved = getMinutesSavedForTask(task);
    const weeklyHours = (minSaved * task.frequency) / 60;
    return sum + (weeklyHours * 4 * task.hourlyValue);
  }, 0);

  const avgPain = totalTasks > 0 
    ? (tasks.reduce((sum, t) => sum + t.pain, 0) / totalTasks) 
    : 0;

  // Areas distribution
  const areas = ['Marketing', 'Ventas', 'Atención al Cliente', 'Administración', 'Operaciones'] as const;
  const areaStats = areas.map(area => {
    const areaTasks = tasks.filter(t => t.area === area);
    const count = areaTasks.length;
    const hours = areaTasks.reduce((sum, t) => sum + (t.minutesPerTime * t.frequency) / 60, 0);
    const saved = areaTasks.reduce((sum, t) => {
      if (!t.automatizable) return sum;
      const minSaved = getMinutesSavedForTask(t);
      return sum + (minSaved * t.frequency) / 60;
    }, 0);
    return { area, count, hours, saved };
  });

  const maxSavedArea = Math.max(...areaStats.map(s => s.saved), 1);

  // Compile data for the comparative bar chart
  const automatizableTasks = tasks.filter(t => t.automatizable);

  const savingsChartData = automatizableTasks.map(t => {
    const minutesSaved = getMinutesSavedForTask(t);
    const freq = t.frequency;
    const hourlyValue = t.hourlyValue;

    // Monthly Baseline spent 
    const currentHoursMonthly = (t.minutesPerTime * freq * 4) / 60;
    const currentCostMonthly = currentHoursMonthly * hourlyValue;

    // Monthly Savings 
    const savedHoursMonthly = (minutesSaved * freq * 4) / 60;
    const savedCostMonthly = savedHoursMonthly * hourlyValue;

    return {
      id: t.id,
      name: t.name,
      // Truncate name for axis display
      shortName: t.name.length > 15 ? `${t.name.substring(0, 13)}...` : t.name,
      // Hours mode data
      "Horas Gastadas": parseFloat(currentHoursMonthly.toFixed(1)),
      "Horas Ahorradas": parseFloat(savedHoursMonthly.toFixed(1)),
      // Money mode data
      "Costo Actual": Math.round(currentCostMonthly),
      "Ahorro Mensual": Math.round(savedCostMonthly),
    };
  });

  // Quadrants
  const quadrants = {
    automatizar: tasks.filter(t => (t.priorityTotal || 0) >= 20).length,
    planificar: tasks.filter(t => (t.priorityTotal || 0) >= 15 && (t.priorityTotal || 0) < 20).length,
    simplificar: tasks.filter(t => (t.priorityTotal || 0) >= 10 && (t.priorityTotal || 0) < 15).length,
    evitar: tasks.filter(t => (t.priorityTotal || 0) > 0 && (t.priorityTotal || 0) < 10).length,
    pendiente: tasks.filter(t => !(t.priorityTotal)).length
  };

  // Compile calculations for Team Workload Distribution Chart
  const teamResponsibles = ['Dueño', 'Admin', 'Ventas', 'Equipo'];
  const totalCompanyHours = tasks.reduce((sum, t) => sum + (t.frequency * t.minutesPerTime) / 60, 0);

  const workloadDistributionData = teamResponsibles.map(resp => {
    const roleTasks = tasks.filter(t => t.responsible === resp);
    const weeklyHours = roleTasks.reduce((sum, t) => sum + (t.frequency * t.minutesPerTime) / 60, 0);
    const sharesPercentage = totalCompanyHours > 0 ? Math.round((weeklyHours / totalCompanyHours) * 100) : 0;
    const monthlyCost = roleTasks.reduce((sum, t) => sum + ((t.frequency * t.minutesPerTime) / 60) * 4 * t.hourlyValue, 0);

    return {
      name: resp,
      "Horas Semanales": parseFloat(weeklyHours.toFixed(1)),
      "Costo Mensual ($)": Math.round(monthlyCost),
      "Porcentaje Carga (%)": sharesPercentage,
      "Cantidad Tareas": roleTasks.length,
    };
  });

  // Resolve completion and on-time status of each milestone
  const milestonesWithStatus = processMilestones.map(m => {
    const isCompleted = m.checkCompleted(tasks, flows, weeklyChecklist);
    const targetDays = getTargetDays(m.phaseId);
    const realDaysSpent = getDaysSpent(m.phaseId);
    const isOnTime = isCompleted && realDaysSpent <= targetDays;

    return {
      ...m,
      isCompleted,
      isOnTime
    };
  });

  // Calculate percentage of milestones completed on time
  const totalMilestonesCount = milestonesWithStatus.length;
  const completedMilestones = milestonesWithStatus.filter(m => m.isCompleted);
  const completedCount = completedMilestones.length;
  const onTimeMilestones = completedMilestones.filter(m => m.isOnTime);
  const onTimeCount = onTimeMilestones.length;
  
  const onTimePercentage = completedCount > 0 
    ? Math.round((onTimeCount / completedCount) * 100) 
    : 0;

  // Let's identify specific bottlenecks dynamically
  const sortedTasksByTime = [...tasks]
    .map(t => ({
      ...t,
      weeklyHours: (t.minutesPerTime * t.frequency) / 60,
      weeklyCost: ((t.minutesPerTime * t.frequency) / 60) * 4 * t.hourlyValue
    }))
    .sort((a, b) => b.weeklyHours - a.weeklyHours);

  // High Pain and High Frequency tasks are severe operational fatigue risks
  const severeBottlenecks = sortedTasksByTime.filter(t => t.pain >= 4 && t.frequency >= 3);

  // Certifications percentages per phase
  const mMilestones = milestonesWithStatus.filter(m => m.phaseId === 1);
  const aMilestones = milestonesWithStatus.filter(m => m.phaseId === 2);
  const pMilestones = milestonesWithStatus.filter(m => m.phaseId === 3);
  const fMilestones = milestonesWithStatus.filter(m => m.phaseId === 4);

  const mProgressPct = Math.round((mMilestones.filter(m => m.isCompleted).length / mMilestones.length) * 100);
  const aProgressPct = Math.round((aMilestones.filter(m => m.isCompleted).length / aMilestones.length) * 100);
  const pProgressPct = Math.round((pMilestones.filter(m => m.isCompleted).length / pMilestones.length) * 100);
  const fProgressPct = Math.round((fMilestones.filter(m => m.isCompleted).length / fMilestones.length) * 100);
  const validationPct = Math.round((Object.values(finalChecklist).filter(Boolean).length / 7) * 100);

  const overallMAPAPct = Math.round((mProgressPct + aProgressPct + pProgressPct + fProgressPct + validationPct) / 5);

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const exportPDF = () => {
    setIsGeneratingPdf(true);
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      let y = 15;
      const marginX = 15;
      const pageWidth = 210;
      const contentWidth = pageWidth - (marginX * 2);

      const drawFooter = () => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184); // slate-400
        doc.text('Metodologia MAPA de Registro de Procesos - AI Studio Applet', marginX, 287);
        doc.text(`Generado el ${new Date().toLocaleDateString('es-ES')} - Pagina ${doc.getNumberOfPages()}`, pageWidth - marginX, 287, { align: 'right' });
      };

      const checkPageBreak = (neededSpace: number) => {
        if (y + neededSpace > 275) {
          drawFooter();
          doc.addPage();
          y = 20;
        }
      };

      // PAGE 1: PORTADA & ESTADÍSTICAS GENERALES
      doc.setFillColor(29, 78, 216); // Royal Blue #1D4ED8
      doc.rect(0, 0, pageWidth, 5, 'F');

      y += 10;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(15, 23, 42); // slate-900
      doc.text('DIAGNOSTICO OPERACIONAL MAPA', marginX, y);
      
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105); // slate-600
      doc.text('Reporte Ejecutivo de Presentacion de Avance y Optimizacion de Procesos', marginX, y);

      y += 12;
      // Main Panel Background rect
      doc.setFillColor(248, 250, 252); // slate-50
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.rect(marginX, y, contentWidth, 35, 'FD');

      // Add Certificación Circle Mock in PDF
      doc.setFillColor(29, 78, 216); // blue-600
      doc.circle(marginX + 15, y + 17, 10, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text(`${overallMAPAPct}%`, marginX + 15, y + 21, { align: 'center' });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59); // slate-800
      doc.text('Certificacion MAPA Oficial', marginX + 30, y + 12);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      const summaryText = 'Este reporte detalla el avance del plan de 30 dias del proceso MAPA, evaluando los cuellos de botella operativos y proyectando el Retorno Financiero (ROI) por automatizacion inteligente de tareas repetitivas.';
      const wrappedText = doc.splitTextToSize(summaryText, contentWidth - 40);
      doc.text(wrappedText, marginX + 30, y + 18);

      y += 45;
      
      // SECTION 1: MÉTRICAS CLAVE DE IMPACTO
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(29, 78, 216); // blue-700
      doc.text('1. Metricas de ROI y Retorno de Inversion', marginX, y);
      doc.setDrawColor(219, 234, 254); // blue-100
      doc.line(marginX, y + 2, marginX + 60, y + 2);

      y += 10;
      const colWidth = (contentWidth - 8) / 3;
      
      // Card 1: Tiempo Recuperado
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.rect(marginX, y, colWidth, 30, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139); // slate-500
      doc.text('TIEMPO LIBERADO', marginX + 4, y + 7);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.setTextColor(15, 23, 42);
      doc.text(`${hoursSavedPerWeek.toFixed(1)} h/sem`, marginX + 4, y + 17);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(`Equivale a ${(hoursSavedPerWeek * 4).toFixed(0)}h al mes`, marginX + 4, y + 25);

      // Card 2: Retorno Financiero
      doc.rect(marginX + colWidth + 4, y, colWidth, 30, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('RETORNO MENSUAL CAJA', marginX + colWidth + 8, y + 7);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(16, 185, 129); // emerald-500
      doc.text(`$${monthlySavings.toLocaleString('es-ES', { maximumFractionDigits: 0 })} USD`, marginX + colWidth + 8, y + 17);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text('Ahorro por tarifa hora', marginX + colWidth + 8, y + 25);

      // Card 3: Dolor Operativo
      doc.rect(marginX + (colWidth * 2) + 8, y, colWidth, 30, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('DOLOR OPERATIVO', marginX + (colWidth * 2) + 12, y + 7);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.setTextColor(245, 158, 11); // amber-500
      doc.text(`${avgPain.toFixed(1)} / 5.0`, marginX + (colWidth * 2) + 12, y + 17);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(`Friccion de ${totalTasks} tareas`, marginX + (colWidth * 2) + 12, y + 25);

      y += 40;

      // SECTION 2: COMPARACIÓN DE TIEMPOS DE FASE
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(29, 78, 216);
      doc.text('2. Desempeno de Plazos Metodologicos (Meta: 30 Dias)', marginX, y);
      doc.line(marginX, y + 2, marginX + 80, y + 2);

      y += 10;
      doc.setFillColor(241, 245, 249); // slate-100
      doc.rect(marginX, y, contentWidth, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);
      doc.text('Fase del Proceso MAPA', marginX + 4, y + 5);
      doc.text('Plazo Objetivo (Meta)', marginX + 80, y + 5);
      doc.text('Dias Reales Tomados', marginX + 125, y + 5);
      doc.text('Estado / Desviacion', marginX + 165, y + 5);

      y += 8;
      PHASES_METADATA.forEach((phase) => {
        const realVal = getDaysSpent(phase.id);
        const targetVal = phase.targetDays;
        const deviation = realVal - targetVal;
        const statusText = deviation <= 0 ? 'A tiempo' : `+${deviation} dias de retraso`;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        doc.text(phase.name, marginX + 4, y + 5);
        doc.text(`${targetVal} dias`, marginX + 80, y + 5);
        doc.text(`${realVal} dias`, marginX + 125, y + 5);

        if (deviation <= 0) {
          doc.setTextColor(16, 185, 129); // emerald
        } else {
          doc.setTextColor(239, 68, 68); // rose
        }
        doc.setFont('helvetica', 'bold');
        doc.text(statusText, marginX + 165, y + 5);

        doc.setDrawColor(241, 245, 249);
        doc.line(marginX, y + 8, marginX + contentWidth, y + 8);
        y += 8;
      });

      y += 4;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`Tasa de cumplimiento de hitos completados de forma puntual: ${onTimePercentage}%`, marginX + 4, y);

      drawFooter();

      // PAGE 2: CUELLOS DE BOTELLA Y TRAZABILIDAD
      doc.addPage();
      y = 15;

      doc.setFillColor(29, 78, 216); // Royal Blue #1D4ED8
      doc.rect(0, 0, pageWidth, 5, 'F');

      y += 10;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(29, 78, 216);
      doc.text('3. Analis de Cuellos de Botella de Tiempo', marginX, y);
      doc.line(marginX, y + 2, marginX + 70, y + 2);

      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('Tareas con la mayor perdida de tiempo real neto semanal en tus operaciones:', marginX, y);

      y += 6;

      if (sortedTasksByTime.length === 0) {
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(148, 163, 184);
        doc.text('No hay tareas registradas en la Auditoria Express.', marginX + 4, y + 5);
        y += 15;
      } else {
        doc.setFillColor(241, 245, 249);
        doc.rect(marginX, y, contentWidth, 8, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        doc.text('Identificador & Tarea', marginX + 4, y + 5);
        doc.text('Area', marginX + 75, y + 5);
        doc.text('Frecuencia', marginX + 115, y + 5);
        doc.text('Perdida Semanal', marginX + 140, y + 5);
        doc.text('Fuga Mensual', marginX + 170, y + 5);

        y += 8;
        sortedTasksByTime.slice(0, 5).forEach((task) => {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8.5);
          doc.setTextColor(15, 23, 42);
          
          const displayName = task.name.length > 32 ? `${task.name.substring(0, 30)}...` : task.name;
          doc.text(`[${task.id}] ${displayName}`, marginX + 4, y + 5);
          doc.text(task.area, marginX + 75, y + 5);
          doc.text(`${task.frequency} veces`, marginX + 115, y + 5);
          
          doc.setFont('helvetica', 'bold');
          doc.text(`${task.weeklyHours.toFixed(1)} hrs`, marginX + 140, y + 5);
          doc.setTextColor(16, 185, 129);
          doc.text(`$${task.weeklyCost.toFixed(0)} USD`, marginX + 170, y + 5);
          
          doc.setDrawColor(241, 245, 249);
          doc.line(marginX, y + 8, marginX + contentWidth, y + 8);
          y += 8;
        });
      }

      y += 10;
      checkPageBreak(30);

      // Section 4: Hitos y Trazabilidad del Proceso
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(29, 78, 216);
      doc.text('4. Trazabilidad General e Hitos del Plan', marginX, y);
      doc.line(marginX, y + 2, marginX + 70, y + 2);

      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('Estatus detallado de hitos criticos y entregables para la certificacion MAPA:', marginX, y);

      y += 6;

      milestonesWithStatus.forEach((m) => {
        checkPageBreak(16);

        doc.setFillColor(m.isCompleted ? 240 : 250, m.isCompleted ? 253 : 250, m.isCompleted ? 250 : 250); // soft colored backgrounds
        doc.setDrawColor(226, 232, 240);
        doc.rect(marginX, y, contentWidth, 14, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        if (m.isCompleted) {
          doc.setTextColor(16, 185, 129);
          doc.text('[X] COMPLETADO', marginX + 3, y + 5);
        } else {
          doc.setTextColor(100, 116, 139);
          doc.text('[ ] PENDIENTE', marginX + 3, y + 5);
        }

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(15, 23, 42);
        const wrappedText = doc.splitTextToSize(m.label, contentWidth - 45);
        doc.text(wrappedText, marginX + 38, y + 5);

        // Subline with deliverable and decision point details without emoji
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        
        let decisionTrunc = m.decisionPoint;
        if (decisionTrunc.length > 55) {
          decisionTrunc = `${decisionTrunc.substring(0, 52)}...`;
        }
        
        doc.text(`Entregable: ${m.deliverable}  |  Decision: ${decisionTrunc}`, marginX + 4, y + 10);

        y += 15;
      });

      drawFooter();

      doc.save(`MAPA_Reporte_Estadistico_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="reportes-section">
      {/* Header Desk */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full">
              Consola Analítica
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">Reportes Estadísticos e Hitos MAPA</h2>
            <p className="text-slate-600 mt-2 max-w-2xl text-sm leading-relaxed">
              Monitorea el plan de 30 días en tiempo real. Analiza los cuellos de botella del negocio, 
              controla los tiempos esperados vs de ejecución, visualiza el ROI y audita la trazabilidad operacional de los hitos.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={exportPDF}
              disabled={isGeneratingPdf}
              className="px-5 py-3 h-12 rounded-xl text-xs font-bold uppercase tracking-wider bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white flex items-center justify-center gap-2 shadow-sm cursor-pointer border border-blue-700 transition-all duration-200 w-full sm:w-auto"
            >
              {isGeneratingPdf ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  Exportar Reporte PDF
                </>
              )}
            </button>

            <div className="bg-slate-50 border border-slate-150 rounded-xl px-4 py-2 shadow-xs flex items-center gap-3 h-12 shrink-0">
              <div className="w-8 h-8 shrink-0 rounded-full border-2 border-dashed border-blue-500 flex items-center justify-center font-bold text-sm font-mono text-blue-700 bg-white">
                {overallMAPAPct}%
              </div>
              <div>
                <span className="text-[9px] text-slate-500 font-bold uppercase block tracking-wider leading-none">Avance</span>
                <span className="text-[10.5px] text-slate-800 font-bold leading-none block mt-1">MAPA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary tab switcher */}
      <div className="flex border-b border-slate-200 gap-1 overflow-x-auto pb-px">
        <button
          onClick={() => setReportTab('roi')}
          className={`px-4 py-2.5 font-semibold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            reportTab === 'roi'
              ? 'border-blue-600 text-blue-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Métricas de ROI & Impacto
        </button>
        <button
          onClick={() => setReportTab('tiempos')}
          className={`px-4 py-2.5 font-semibold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            reportTab === 'tiempos'
              ? 'border-blue-600 text-blue-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          <Clock3 className="w-4 h-4" />
          Tiempos de Fase & Hitos ágiles
        </button>
        <button
          onClick={() => setReportTab('cuellos')}
          className={`px-4 py-2.5 font-semibold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            reportTab === 'cuellos'
              ? 'border-blue-600 text-blue-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          <Flame className="w-4 h-4" />
          Análisis de Cuellos de Botella
        </button>
        <button
          onClick={() => setReportTab('trazabilidad')}
          className={`px-4 py-2.5 font-semibold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            reportTab === 'trazabilidad'
              ? 'border-blue-600 text-blue-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          <Milestone className="w-4 h-4" />
          Trazabilidad y Criterios MAPA
        </button>
      </div>

      {/* Tab Contents */}
      {reportTab === 'roi' && (
        <div className="space-y-6 animate-fade-in">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Hours Saved Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Clock className="w-16 h-16 text-blue-600" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Tiempo Liberado</span>
              <h3 className="text-3xl font-extrabold text-slate-900 font-mono flex items-baseline gap-1">
                {hoursSavedPerWeek.toFixed(1)} <span className="text-xs text-slate-500 font-normal">horas/sem</span>
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Representa liberar <b>{(hoursSavedPerWeek * 4).toFixed(0)} horas al mes</b>, devolviéndote tiempo estratégico para crecer.
              </p>
            </div>

            {/* Financial ROI Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Coins className="w-16 h-16 text-emerald-600" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Retorno de Caja Mensual</span>
              <h3 className="text-3xl font-extrabold text-emerald-600 font-mono flex items-baseline gap-1">
                ${monthlySavings.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                <span className="text-xs text-slate-500 font-normal">USD</span>
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Ahorros financieros reales basados en tu tarifa de valor hora asignada.
              </p>
            </div>

            {/* General Pain Level */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Target className="w-16 h-16 text-amber-600" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Foco de Dolor Operativo</span>
              <div className="flex items-center gap-2 mt-1">
                <h3 className="text-3xl font-extrabold text-slate-900 font-mono">{avgPain.toFixed(1)}</h3>
                <span className="text-slate-500 text-xs">/ 5.0 máximo</span>
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Grado acumulado de quejas, estrés y retrasos o ineficiencias en tus {totalTasks} tareas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Distribution Graph by Department */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800">Distribución de Ahorros por Departamento</h4>
                <p className="text-xs text-slate-500">Estimación de horas útiles recuperadas por cada área del negocio</p>
              </div>

              <div className="space-y-4 pt-2">
                {areaStats.map((item, idx) => {
                  const pct = (item.saved / maxSavedArea) * 100;
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-700 font-semibold">{item.area}</span>
                        <span className="text-slate-500 font-mono">
                          {item.saved.toFixed(1)}h/sem ({item.count} {item.count === 1 ? 'tarea' : 'tareas'})
                        </span>
                      </div>
                      <div className="w-full h-3.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100 flex shadow-inner">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(2, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Matriz opportunities classification breakdown */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-sm">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-1">Clasificación de Oportunidades (Matriz IA)</h4>
                <p className="text-xs text-slate-500">Conteo según el puntaje final de la matriz (máximo 25 puntos)</p>
              </div>

              <div className="grid grid-cols-2 gap-4 my-4">
                <div className="bg-emerald-50/40 border border-emerald-100 p-3.5 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block">Automatizar Primero</span>
                    <span className="text-xs text-slate-500">Puntaje 20-25</span>
                  </div>
                  <span className="text-2xl font-black font-mono text-emerald-600">{quadrants.automatizar}</span>
                </div>

                <div className="bg-blue-50/40 border border-blue-100 p-3.5 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-blue-800 font-bold uppercase tracking-widest block">Planificar</span>
                    <span className="text-xs text-slate-500">Puntaje 15-19</span>
                  </div>
                  <span className="text-2xl font-black font-mono text-blue-600">{quadrants.planificar}</span>
                </div>

                <div className="bg-amber-50/40 border border-amber-100 p-3.5 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-amber-800 font-bold uppercase tracking-widest block">Simplificar</span>
                    <span className="text-xs text-slate-500">Puntaje 10-14</span>
                  </div>
                  <span className="text-2xl font-black font-mono text-amber-600">{quadrants.simplificar}</span>
                </div>

                <div className="bg-rose-50/40 border border-rose-100 p-3.5 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-rose-800 font-bold uppercase tracking-widest block">Evitar por ahora</span>
                    <span className="text-xs text-slate-500">Puntaje &lt; 10</span>
                  </div>
                  <span className="text-2xl font-black font-mono text-rose-500">{quadrants.evitar}</span>
                </div>
              </div>

              <div className="text-xs text-slate-600 text-center border-t border-slate-100 pt-3 flex items-center justify-center gap-1.5">
                <Info className="w-4 h-4 text-slate-400" />
                <span>Tienes <b>{quadrants.pendiente}</b> tareas pendientes de evaluar para priorizarlas.</span>
              </div>
            </div>
          </div>

          {/* GRÁFICO DE DISTRIBUCIÓN DE CARGA POR RESPONSABLE (DUEÑO, ADMIN, VENTAS) */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-150">
              <div>
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Métricas de Carga de Trabajo de Equipo y Asignación de Roles
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Evalúa la distribución de responsabilidades en tareas repetitivas. Identifica si el Dueño o Ventas tienen un cuello de botella físico.
                </p>
              </div>

              {/* Mode Selector for Workload display */}
              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 shrink-0 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setWorkloadChartMode('horas')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    workloadChartMode === 'horas'
                      ? 'bg-white text-slate-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Ver Horas / Sem
                </button>
                <button
                  type="button"
                  onClick={() => setWorkloadChartMode('costos')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    workloadChartMode === 'costos'
                      ? 'bg-white text-slate-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Ver Costo Mensual
                </button>
              </div>
            </div>

            {totalCompanyHours === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-300 rounded-xl bg-slate-50/50">
                <p className="text-sm font-semibold text-slate-700">No hay tareas e inventario ingresados</p>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Por favor, ve al módulo de Mapear e ingresa actividades repetitivas de tu negocio para analizar su carga.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left: Recharts Bar Chart of Load */}
                <div className="lg:col-span-7 bg-slate-50/40 rounded-xl border border-slate-150 p-5 flex flex-col justify-between">
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Carga de Trabajo Relativa por Perfil ({workloadChartMode === 'horas' ? 'Horas Semanales' : 'Costo Mensual Base'})
                    </h5>
                    <span className="text-[10px] text-slate-500 block">Compara el aporte de cada perfil a la carga repetitiva total de la empresa</span>
                  </div>

                  <div className="w-full h-[260px] text-xs mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsBarChart
                        data={workloadDistributionData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                        barSize={32}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis 
                          dataKey="name" 
                          stroke="#64748b" 
                          fontSize={11}
                          tickLine={false} 
                          axisLine={false}
                        />
                        <YAxis 
                          stroke="#64748b" 
                          fontSize={10}
                          tickLine={false} 
                          axisLine={false}
                          tickFormatter={(val) => workloadChartMode === 'costos' ? `$${val}` : `${val}h`}
                        />
                        <RechartsTooltip 
                          cursor={{ fill: 'rgba(51, 65, 85, 0.03)' }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-slate-900 text-white p-3 rounded-lg shadow-md text-xs leading-relaxed">
                                  <p className="font-extrabold border-b border-white/10 pb-1 mb-1.5 text-slate-200">📊 {data.name}</p>
                                  <p className="flex justify-between gap-6"><span>Horas:</span> <span className="font-mono font-bold text-blue-400">{data["Horas Semanales"]} h/sem</span></p>
                                  <p className="flex justify-between gap-6"><span>Porcentaje Carga:</span> <span className="font-mono font-bold text-amber-400">{data["Porcentaje Carga (%)"]}%</span></p>
                                  <p className="flex justify-between gap-6"><span>Costo Mensual:</span> <span className="font-mono font-bold text-emerald-400">${data["Costo Mensual ($)"]} USD</span></p>
                                  <p className="flex justify-between gap-6 border-t border-white/10 pt-1 mt-1 text-[10px] text-slate-400"><span>Tareas:</span> <span className="font-semibold">{data["Cantidad Tareas"]} registradas</span></p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <RechartsBar 
                          dataKey={workloadChartMode === 'horas' ? "Horas Semanales" : "Costo Mensual ($)"} 
                          fill="#3b82f6" 
                          radius={[6, 6, 0, 0]}
                        />
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-relaxed pt-2">
                    💡 **Tip Operativo:** El Dueño idealmente debería representar menos del 15% de la carga de tareas manuales repetitivas, delegando el resto a **Admin** o **Ventas** para enfocarse en crecimiento del negocio.
                  </p>
                </div>

                {/* Right: Detailed Summary Table / Scorecard and diagnostic tips */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                      Auditoría de Carga Humana ({teamResponsibles.length} perfiles)
                    </span>

                    <div className="space-y-3.5">
                      {workloadDistributionData.map((item) => {
                        let statusColor = 'text-emerald-700 bg-emerald-50 border-emerald-100';
                        let advice = '';

                        if (item["Horas Semanales"] > 40) {
                          statusColor = 'text-rose-700 bg-rose-50 border-rose-100 font-bold animate-pulse';
                          advice = '⚠️ Alerta de agotamiento grave para este perfil. Redistribuir tareas.';
                        } else if (item["Horas Semanales"] > 25) {
                          statusColor = 'text-amber-700 bg-amber-50 border-amber-100';
                          advice = '⚡ Carga elevada. Comienza a automatizar priorizando sus tareas.';
                        } else if (item["Horas Semanales"] === 0) {
                          statusColor = 'text-slate-400 bg-slate-50 border-slate-100';
                          advice = '💤 No tiene actividades registradas en la auditoría.';
                        } else {
                          advice = '✅ Carga sostenible y equilibrada dentro del límite saludable.';
                        }

                        return (
                          <div key={item.name} className="p-3.5 bg-slate-50/70 border border-slate-200 rounded-xl space-y-1.5 transition-all hover:bg-slate-100">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-extrabold text-slate-800">{item.name}</span>
                              <span className={`text-[9.5px] px-2 py-0.5 border rounded-full ${statusColor}`}>
                                {item["Horas Semanales"]}h / sem ({item["Porcentaje Carga (%)"]}% del total)
                              </span>
                            </div>

                            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                              <span>Tareas: <b className="text-slate-700">{item["Cantidad Tareas"]}</b></span>
                              <span>Costo proyectado: <b className="text-slate-700">${item["Costo Mensual ($)"].toLocaleString('es-ES')} USD/mes</b></span>
                            </div>

                            <p className="text-[9.5px] text-slate-500 pt-1 leading-normal italic">
                              {advice}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/30 border border-blue-150 rounded-xl text-xs text-blue-900/90 leading-relaxed font-sans mt-auto">
                    ⚖️ **Diagnóstico de Carga:** El acoplamiento ideal de un negocio robusto busca que las tareas de **Ventas** y **Admin** sean sistematizadas. Al liberar su tiempo, puedes maximizar las ventas sin incrementar los costos de contratación.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CALCULADORA AVANZADA DE AHORROS Y COMPARATIVA DE BARRAS */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-150">
              <div>
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-650" />
                  Módulo de Planificación y Acondicionamiento de Ahorros
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Ajusta los minutos exactos ahorrados por ejecución de cada tarea de automatización para simular el impacto en horas y dinero en tiempo real.
                </p>
              </div>

              {/* Chart Mode Selector */}
              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 shrink-0 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setSavingsChartMode('dinero')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    savingsChartMode === 'dinero'
                      ? 'bg-white text-slate-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Ver en USD ($)
                </button>
                <button
                  type="button"
                  onClick={() => setSavingsChartMode('tiempo')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    savingsChartMode === 'tiempo'
                      ? 'bg-white text-slate-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Ver en Horas (h)
                </button>
              </div>
            </div>

            {automatizableTasks.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-300 rounded-xl bg-slate-50/50">
                <p className="text-sm font-semibold text-slate-700">No hay tareas marcadas como automatizables</p>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Por favor, ve al Catálogo de Automatizaciones o a la Auditoría y marca algunas tareas como "Automatizable" para ver y simular su ahorro aquí.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side: Slide controls for minutes per task */}
                <div className="lg:col-span-5 space-y-4 max-h-[420px] overflow-y-auto pr-2">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                    Ajuste individual por tarea ({automatizableTasks.length} automatizadas)
                  </span>

                  <div className="space-y-3.5">
                    {automatizableTasks.map((task) => {
                      const minutesSaved = getMinutesSavedForTask(task);
                      const pctSaved = Math.round((minutesSaved / task.minutesPerTime) * 100);
                      const tSavedHours = (minutesSaved * task.frequency * 4) / 60;
                      const tSavedCash = tSavedHours * task.hourlyValue;

                      return (
                        <div key={task.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2.5">
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <span className="text-[9px] px-2 py-0.5 bg-blue-50 border border-blue-100 text-blue-805 font-bold rounded-full uppercase tracking-wider">
                                {task.area}
                              </span>
                              <h5 className="font-bold text-xs text-slate-800 mt-1.5">{task.name}</h5>
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] text-slate-400 block">Tarifa:</span>
                              <span className="font-mono text-xs font-bold text-slate-800">${task.hourlyValue}/h</span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-600">Minutos ahorrados por ejecución:</span>
                              <span className="font-mono font-bold text-blue-600 shrink-0">
                                {minutesSaved} <span className="text-slate-400 font-normal">/ {task.minutesPerTime} min</span>
                              </span>
                            </div>
                            {/* Simple beautiful input range */}
                            <input
                              type="range"
                              min="0"
                              max={task.minutesPerTime}
                              value={minutesSaved}
                              onChange={(e) => {
                                const newval = parseInt(e.target.value) || 0;
                                setCustomMinutesSaved(prev => ({
                                  ...prev,
                                  [task.id]: newval
                                }));
                              }}
                              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                            />
                            <div className="flex justify-between items-center text-[10px] text-slate-400">
                              <span>0 min</span>
                              <span className="font-bold text-blue-500">{pctSaved}% optimizado</span>
                              <span>{task.minutesPerTime} min max</span>
                            </div>
                          </div>

                          <div className="flex justify-between pt-2 border-t border-slate-200/50 text-[10.5px] items-center">
                            <span className="text-slate-500 font-bold">Ahorro Mensual:</span>
                            <div className="flex gap-2 text-slate-700 font-mono">
                              <span className="font-bold text-blue-700">{tSavedHours.toFixed(1)} hrs</span>
                              <span className="text-slate-400">|</span>
                              <span className="font-bold text-emerald-600">${Math.round(tSavedCash).toLocaleString('es-ES')} USD</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right side: Comparative Recharts Column Bar graph */}
                <div className="lg:col-span-7 bg-slate-50/40 rounded-xl border border-slate-150 p-4 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        {savingsChartMode === 'dinero' ? 'Comparación Financiera: Costo Mensual vs. Ahorro ($)' : 'Comparación Temporal: Tiempo Requerido vs. Ahorro (Horas)'}
                      </h5>
                      <span className="text-[10px] text-slate-500 text-left block">Muestra las ineficiencias remanentes frente a la optimización generada</span>
                    </div>
                  </div>

                  {/* Recharts Graphical Display */}
                  <div className="w-full h-[300px] text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsBarChart
                        data={savingsChartData}
                        margin={{ top: 20, right: 10, left: -10, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="shortName" 
                          stroke="#94a3b8" 
                          fontSize={9.5}
                          tickLine={false} 
                          axisLine={false}
                        />
                        <YAxis 
                          stroke="#94a3b8" 
                          fontSize={9}
                          tickLine={false} 
                          axisLine={false}
                          tickFormatter={(value) => savingsChartMode === 'dinero' ? `$${value}` : `${value}h`}
                        />
                        <RechartsTooltip 
                          cursor={{ fill: 'rgba(148, 163, 184, 0.05)' }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-slate-900 text-white p-3.5 rounded-lg border border-slate-850 shadow-md text-[11px] leading-relaxed max-w-xs">
                                  <p className="font-bold text-xs border-b border-white/10 pb-1 mb-1.5 text-slate-200">{data.name}</p>
                                  {savingsChartMode === 'dinero' ? (
                                    <div className="space-y-1">
                                      <p className="flex justify-between gap-5"><span className="text-slate-400">Costo Actual:</span> <span className="font-mono font-semibold">${data["Costo Actual"]} USD</span></p>
                                      <p className="flex justify-between gap-5 text-emerald-400 font-bold"><span className="text-slate-400 font-normal">Ahorro Mensual:</span> <span className="font-mono">${data["Ahorro Mensual"]} USD</span></p>
                                      <p className="flex justify-between gap-5 text-slate-400 border-t border-white/5 pt-1 mt-1 text-[10px]"><span className="text-slate-400">Remanente Neto:</span> <span className="font-mono">${data["Costo Actual"] - data["Ahorro Mensual"]} USD</span></p>
                                    </div>
                                  ) : (
                                    <div className="space-y-1">
                                      <p className="flex justify-between gap-5"><span className="text-slate-400">Tiempo Actual:</span> <span className="font-mono font-semibold">{data["Horas Gastadas"]} h</span></p>
                                      <p className="flex justify-between gap-5 text-blue-400 font-bold"><span className="text-slate-450">Ahorros Logrados:</span> <span className="font-mono">{data["Horas Ahorradas"]} h</span></p>
                                      <p className="flex justify-between gap-5 text-slate-400 border-t border-white/5 pt-1 mt-1 text-[10px]"><span className="text-slate-400">Remanente Neto:</span> <span className="font-mono">{(data["Horas Gastadas"] - data["Horas Ahorradas"]).toFixed(1)} h</span></p>
                                    </div>
                                  )}
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <RechartsLegend 
                          verticalAlign="top" 
                          height={36} 
                          iconSize={10}
                          iconType="circle"
                          wrapperStyle={{ fontSize: '10.5px', paddingBottom: '10px' }}
                        />
                        {savingsChartMode === 'dinero' ? (
                          <>
                            <RechartsBar 
                              dataKey="Costo Actual" 
                              fill="#94a3b8" 
                              name="Costo Mensual Baseline ($)" 
                              radius={[4, 4, 0, 0]}
                              fillOpacity={0.4}
                            />
                            <RechartsBar 
                              dataKey="Ahorro Mensual" 
                              fill="#10b981" 
                              name="Ahorro Mensual Generado ($)" 
                              radius={[4, 4, 0, 0]} 
                            />
                          </>
                        ) : (
                          <>
                            <RechartsBar 
                              dataKey="Horas Gastadas" 
                              fill="#94a3b8" 
                              name="Tiempo Gastado Baseline (Horas)" 
                              radius={[4, 4, 0, 0]}
                              fillOpacity={0.4}
                            />
                            <RechartsBar 
                              dataKey="Horas Ahorradas" 
                              fill="#3b82f6" 
                              name="Horas Mensuales Ahorradas (Horas)" 
                              radius={[4, 4, 0, 0]} 
                            />
                          </>
                        )}
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="text-[11px] text-slate-500 leading-normal border-t border-slate-100 pt-3">
                    💡 **Consejo:** El gráfico compara el costo o tiempo actual gastado en tareas repetitivas (barra gris) frente al retorno financiero o temporal obtenido (barra de color). Ajustando los deslizadores de la izquierda verás reflejado el impacto de inmediato.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {reportTab === 'tiempos' && (
        <div className="space-y-6 animate-fade-in">
          {/* Interactive Days Configuration Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-600" />
              Ingresa los días reales tomados para cada etapa (Simulación)
            </h4>
            <p className="text-xs text-slate-600 mb-5 leading-relaxed">
              La metodología MAPA está calculada para completarse en **30 días**. Ajusta tus días reales con los controles 
              para ver el porcentaje de hitos completados y la comparación respecto al tiempo objetivo recomendado:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
              {PHASES_METADATA.map((phase) => {
                const isM = phase.id === 1;
                const isA = phase.id === 2;
                const isP = phase.id === 3;
                const isF = phase.id === 4;
                const currentVal = isM ? daysMapear : isA ? daysAnalizar : isP ? daysPriorizar : daysAutomatizar;
                const setVal = isM ? setDaysMapear : isA ? setDaysAnalizar : isP ? setDaysPriorizar : setDaysAutomatizar;

                return (
                  <div key={phase.id} className="bg-white p-3 rounded-lg border border-slate-200 space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-800">{phase.name}</span>
                      <span className="text-[10px] text-slate-500 block font-mono">Meta: {phase.targetDays}d</span>
                    </div>
                    
                    <div className="flex items-center gap-2 justify-between">
                      <button
                        onClick={() => setVal(Math.max(1, currentVal - 1))}
                        className="w-7 h-7 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded flex items-center justify-center font-bold text-sm cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-md font-bold text-blue-600 font-mono">{currentVal} días</span>
                      <button
                        onClick={() => setVal(Math.min(25, currentVal + 1))}
                        className="w-7 h-7 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded flex items-center justify-center font-bold text-sm cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Visual SVG Double Bar Chart: Target vs Real days */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800">Gráfico: Tiempo Esperado (Meta: 30 días) vs. Tiempo Real</h4>
                <p className="text-xs text-slate-500">Comparativa en días netos para completar cada fase lógica en tu agenda</p>
              </div>

              {/* Responsive SVG Chart */}
              <div className="w-full aspect-video min-h-[190px] relative mt-4">
                <svg viewBox="0 0 500 220" className="w-full h-full overflow-visible select-none">
                  {/* Grid Lines */}
                  {[0, 5, 10, 15, 20].map((level, i) => {
                    const y = 170 - (level * 7);
                    return (
                      <g key={i}>
                        <line x1="45" y1={y} x2="480" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                        <text x="35" y={y + 3} fill="#94a3b8" fontSize="9" textAnchor="end" className="font-mono">{level}d</text>
                      </g>
                    );
                  })}

                  {/* Axis lines */}
                  <line x1="45" y1="170" x2="480" y2="170" stroke="#cbd5e1" strokeWidth="1.5" />
                  <line x1="45" y1="30" x2="45" y2="170" stroke="#cbd5e1" strokeWidth="1.5" />

                  {/* Draw double bars for each phase */}
                  {PHASES_METADATA.map((phase, idx) => {
                    const xCenter = 80 + idx * 110;
                    const realD = getDaysSpent(phase.id);
                    const targetD = phase.targetDays;

                    // Compute Y coordinates
                    const yTarget = 170 - (targetD * 7);
                    const hTarget = targetD * 7;

                    const yReal = 170 - (realD * 7);
                    const hReal = realD * 7;

                    const barWidth = 24;

                    return (
                      <g key={phase.id} className="group">
                        {/* Target Bar */}
                        <rect 
                          x={xCenter - barWidth - 2} 
                          y={yTarget} 
                          width={barWidth} 
                          height={hTarget} 
                          rx="3" 
                          fill="#94a3b8" 
                          className="opacity-40"
                        />
                        <text x={xCenter - barWidth/2 - 2} y={yTarget - 4} fill="#64748b" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">
                          {targetD}
                        </text>

                        {/* Real Bar */}
                        <rect 
                          x={xCenter + 2} 
                          y={yReal} 
                          width={barWidth} 
                          height={hReal} 
                          rx="3" 
                          fill={realD <= targetD ? '#3b82f6' : '#ef4444'} 
                        />
                        <text x={xCenter + barWidth/2 + 2} y={yReal - 4} fill={realD <= targetD ? '#1d4ed8' : '#b91c1c'} fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">
                          {realD}
                        </text>

                        {/* Labels */}
                        <text x={xCenter} y="185" fill="#334155" fontSize="10" fontWeight="bold" textAnchor="middle">
                          {phase.name.split(' ')[0]}
                        </text>
                        <text x={xCenter} y="196" fill="#64748b" fontSize="8" textAnchor="middle">
                          Sem {idx + 1}
                        </text>
                      </g>
                    );
                  })}

                  {/* Legend */}
                  <g transform="translate(300, 10)">
                    <rect x="0" y="0" width="10" height="10" rx="2" fill="#94a3b8" className="opacity-40" />
                    <text x="15" y="9" fill="#64748b" fontSize="9">Tiempo Objetivo</text>
                    <rect x="110" y="0" width="10" height="10" rx="2" fill="#3b82f6" />
                    <text x="125" y="9" fill="#64748b" fontSize="9">Tiempo Real</text>
                  </g>
                </svg>
              </div>

              <div className="border-t border-slate-100 pt-3 mt-4 text-xs text-slate-500 leading-normal">
                💡 **Consejo:** Un indicador rojo en el gráfico denota una demora respecto del plazo meta metodológico. 
                Si te excedes de la meta, simplifica el alcance del flujo piloto para recuperar el aliento de los 30 días.
              </div>
            </div>

            {/* Circular Gauge: Milestones completed on time */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between items-center text-center">
              <div className="w-full text-left">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800">Cumplimiento de Hitos</h4>
                <p className="text-xs text-slate-500">¿Qué porcentaje de hitos completados se lograron dentro del tiempo objetivo?</p>
              </div>

              {/* Circular Gauge SVG */}
              <div className="relative w-36 h-36 my-4 select-none">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {/* Background Track Circle */}
                  <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="11" fill="transparent" />
                  
                  {/* Foreground Circle representing onTimePercentage */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    stroke={onTimePercentage >= 70 ? '#10b981' : onTimePercentage >= 40 ? '#3b82f6' : '#ef4444'} 
                    strokeWidth="11" 
                    fill="transparent" 
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - onTimePercentage / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                {/* Center text rendering percentage */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black font-mono text-slate-900 leading-none">{onTimePercentage}%</span>
                  <span className="text-[10px] text-slate-500 font-bold block mt-1 uppercase">A tiempo</span>
                </div>
              </div>

              {/* Quantitative Counters */}
              <div className="w-full grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-xs">
                <div className="space-y-0.5">
                  <span className="text-slate-500 text-[10px] uppercase font-bold block">Logrados y a tiempo</span>
                  <span className="text-md font-bold text-emerald-600 font-mono">{onTimeCount} / {completedCount}</span>
                </div>
                <div className="space-y-0.5 border-l border-slate-150">
                  <span className="text-slate-500 text-[10px] uppercase font-bold block">Con retraso o pendientes</span>
                  <span className="text-md font-bold text-slate-600 font-mono">{totalMilestonesCount - onTimeCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {reportTab === 'cuellos' && (
        <div className="space-y-6 animate-fade-in">
          {/* Top consuming bottlenecks list */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800">Ranking: Cuellos de Botella de Tiempo en tu Agenda</h4>
              <p className="text-xs text-slate-500">
                La multiplicación de frecuencia semanal por minutos por ejecución determina las mayores fugas de tiempo real neto.
              </p>
            </div>

            {sortedTasksByTime.length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-500">
                Aun no registras tareas en tu Auditoría de Procesos. Comienza agregándolas en la sección de Mapeo.
              </div>
            ) : (
              <div className="space-y-4 pt-4">
                {sortedTasksByTime.slice(0, 5).map((task, idx) => {
                  const weeklyHours = task.weeklyHours;
                  const monthlyVal = task.weeklyCost;
                  const isSevere = task.pain >= 4;

                  return (
                    <div key={task.id} className="bg-slate-50/50 border border-slate-150 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:bg-slate-50">
                      <div className="flex items-start gap-3">
                        <span className="w-7 h-7 shrink-0 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-xs font-mono text-slate-700">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-mono font-bold text-slate-500">{task.id}</span>
                            <h5 className="text-sm font-semibold text-slate-900">{task.name}</h5>
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">
                              {task.area}
                            </span>
                            {isSevere && (
                              <span className="text-[9px] uppercase tracking-widest font-black text-rose-700 bg-rose-50 border border-rose-100 rounded px-1.5 py-0.5 flex items-center gap-1">
                                <Flame className="w-3 h-3 text-rose-600 fill-rose-600/10" />
                                Dolor Alto
                              </span>
                            )}
                          </div>
                          
                          <p className="text-xs text-slate-600 mt-1">
                            Se ejecuta <b>{task.frequency} veces por semana</b>, tomando tras bastidores <b>{task.minutesPerTime} minutos</b> por vez.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 shrink-0 font-mono w-full sm:w-auto border-t sm:border-t-0 border-slate-100 mt-2 sm:mt-0 pt-2 sm:pt-0">
                        <div className="space-y-0.5">
                          <span className="text-[9px] text-slate-500 uppercase font-bold block">Pérdida Semanal</span>
                          <span className="text-xs font-bold text-slate-800">{weeklyHours.toFixed(1)} horas</span>
                        </div>
                        <div className="space-y-0.5 pl-4 border-l border-slate-150">
                          <span className="text-[9px] text-slate-500 uppercase font-bold block">Valor de Fuga Mensual</span>
                          <span className="text-xs font-bold text-emerald-600">${monthlyVal.toFixed(0)} USD</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Severe pain fatigue alarms */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 animate-pulse" />
                  Zonas de Agotamiento Operacional Crítico
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Tareas donde se acoplan: Frecuencia (&gt;= 3 veces/sem) + Nivel de Dolor extremo (&gt;= 4/5).
                </p>
              </div>

              {severeBottlenecks.length === 0 ? (
                <div className="text-center py-10 bg-emerald-50/20 border border-emerald-100 rounded-xl mt-4 p-4 text-xs text-emerald-800 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>¡Excelente! No tienes tareas con alto dolor operacional y alta frecuencia simultáneos.</span>
                </div>
              ) : (
                <div className="space-y-2 mt-4 max-h-[180px] overflow-y-auto pr-1">
                  {severeBottlenecks.map(task => (
                    <div key={task.id} className="p-3 bg-rose-50/30 border border-rose-100 rounded-lg flex items-center justify-between gap-3 text-xs text-rose-900">
                      <div>
                        <span className="font-bold underline text-[10px] uppercase font-mono tracking-wider text-rose-700 block">{task.area}</span>
                        <span className="font-semibold">{task.name}</span>
                      </div>
                      <span className="font-bold px-2 py-0.5 bg-rose-100 border border-rose-200 rounded text-rose-700 font-mono text-[10px]">
                        Dolor {task.pain}/5
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-normal">
                📍 **Diagnóstic operacional:** Aliviar inmediatamente estas actividades repetitivas de alta fricción con automatizaciones sencillas. 
                Cada tarea resuelta en esta sección incrementa la estabilidad de retención del talento y evita errores de facturación o fuga de prospectos.
              </div>
            </div>

            {/* Automation gap & next recommendations */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-blue-800">Próximos Pasos Metodológicos Recomendados</h4>
                <p className="text-xs text-slate-500 mt-1">Cómo actuar estratégicamente sobre tus datos analíticos</p>
              </div>

              <div className="space-y-3.5 mt-4 text-xs text-slate-700 leading-relaxed">
                <div className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-150 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                  <p>
                    <b>Desbloquea el Piloto:</b> Prioriza la tarea que libere más de 2 horas por semana inmediatamente en la pestaña 
                    <b> 3. Priorizar</b>. No importa que parezca compleja, el método te guiará.
                  </p>
                </div>
                
                <div className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-150 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                  <p>
                    <b>Aplica el Control de Riesgo:</b> Revisa las tareas marcadas con riesgo técnico representativo. Recuerda siempre 
                    incluir aprobaciones humanas mediante una alerta interna o correo de borrador antes del envío.
                  </p>
                </div>

                <div className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-pink-50 border border-pink-150 text-pink-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
                  <p>
                    <b>Exporta y Presenta la Auditoría:</b> Puedes usar el botón de **Respaldar** (JSON) para descargar 
                    el reporte consolidado y compartirlo con tu consultor certificado Mapa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {reportTab === 'trazabilidad' && (
        <div className="space-y-6 animate-fade-in pb-4">
          {/* Detailed tabular analysis of MAPA phases milestones satisfying paragraph 2 */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <div>
                <h4 className="text-md font-bold text-slate-950">Desglose de Fases, Hitos y Entregables del Proceso MAPA</h4>
                <p className="text-xs text-slate-500 mt-1 col-span-2">
                  La metodología de optimización MAPA se compone de fases lógicas con metas medibles. Monitorea entregables y puntos de decisión:
                </p>
              </div>
              <span className="p-1 px-3 bg-slate-50 border border-slate-150 rounded text-xs text-slate-600 block shrink-0 font-semibold font-mono">
                Total Fases: 4 | Meta: 30 Días
              </span>
            </div>

            {/* List of milestones grouped by Phase */}
            <div className="space-y-8">
              {PHASES_METADATA.map((phase) => {
                const phaseMilestonesMapped = milestonesWithStatus.filter(m => m.phaseId === phase.id);
                const actualSpentD = getDaysSpent(phase.id);
                const progressCount = phaseMilestonesMapped.filter(m => m.isCompleted).length;
                const progressPct = Math.round((progressCount / phaseMilestonesMapped.length) * 100);

                return (
                  <div key={phase.id} className="border border-slate-150 rounded-xl overflow-hidden shadow-xs bg-slate-50/30">
                    {/* Header bar of phase representation */}
                    <div className="bg-slate-50 border-b border-slate-150 p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center shadow-xs">
                          {phase.tag}
                        </span>
                        <div>
                          <h5 className="font-bold text-sm text-slate-900">{phase.name}</h5>
                          <p className="text-xs text-slate-500 leading-tight">{phase.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right text-xs">
                          <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">Hito de Tiempo</span>
                          <span className={`font-semibold ${actualSpentD <= phase.targetDays ? 'text-emerald-700' : 'text-rose-700 animate-pulse'}`}>
                            Meta: {phase.targetDays} días | Real: {actualSpentD}d ({actualSpentD <= phase.targetDays ? 'A tiempo' : 'Fuera de plazo'})
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center font-bold text-xs font-mono text-slate-800">
                          {progressPct}%
                        </div>
                      </div>
                    </div>

                    {/* Milestones and deliverables index list */}
                    <div className="divide-y divide-slate-150 bg-white">
                      {phaseMilestonesMapped.map((milestone) => (
                        <div key={milestone.id} className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:bg-slate-50/40">
                          <div className="space-y-1 md:max-w-xl">
                            <div className="flex items-start gap-2">
                              {milestone.isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <div className="w-4 h-4 rounded-full border border-slate-350 shrink-0 mt-0.5 bg-slate-50" />
                              )}
                              <div>
                                <h6 className={`text-xs font-bold leading-normal ${milestone.isCompleted ? 'text-slate-800' : 'text-slate-500'}`}>
                                  {milestone.label}
                                </h6>
                                <p className="text-[11px] text-slate-500 pt-0.5">
                                  📦 <b>Entregable clave:</b> <span className="text-slate-600 italic font-mono bg-slate-50 px-1 py-0.5 rounded border border-slate-100">{milestone.deliverable}</span>
                                </p>
                              </div>
                            </div>
                            
                            {/* Critical Decision Point display */}
                            <div className="pl-6 pt-1">
                              <span className="text-[10.5px] text-indigo-700 font-semibold bg-indigo-50/50 border border-indigo-100 px-2 py-0.5 rounded inline-block">
                                ⚖️ <b>Punto de Decisión Crítico:</b> {milestone.decisionPoint}
                              </span>
                            </div>
                          </div>

                          {/* Phase/milestone status badges */}
                          <div className="shrink-0 flex items-center gap-2 pl-6 md:pl-0">
                            {milestone.isCompleted ? (
                              <>
                                <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-100 rounded px-2 py-1">
                                  Completado
                                </span>
                                {milestone.isOnTime ? (
                                  <span className="text-[10px] text-indigo-800 font-bold uppercase tracking-wider bg-indigo-50 border border-indigo-100 rounded px-2 py-1">
                                    A Tiempo ⏰
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-rose-800 font-bold uppercase tracking-wider bg-rose-50 border border-rose-100 rounded px-2 py-1">
                                    Con Retraso
                                  </span>
                                )}
                              </>
                            ) : (
                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-100 border border-slate-200 rounded px-2 py-1">
                                Pendiente
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
