import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Zap, 
  Sliders, 
  HelpCircle, 
  Layout, 
  Settings, 
  BarChart, 
  CheckCircle,
  Briefcase,
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';

export default function CalculadoraEscalamiento() {
  // Parámetros de control
  const [totalAuts, setTotalAuts] = useState<number>(12); // Rango 1 a 120
  const [hourlyValue, setHourlyValue] = useState<number>(25); // Valor hora en USD o similar
  const [hoursPerAut, setHoursPerAut] = useState<number>(3.5); // Horas/sem promedio por automatización
  const [adoptionPattern, setAdoptionPattern] = useState<'lineal' | 'acelerado' | 'agresivo'>('lineal');

  // Ajustes prefijados metodológicos
  const handleSetPreset = (auts: number, pattern: 'lineal' | 'acelerado' | 'agresivo') => {
    setTotalAuts(auts);
    setAdoptionPattern(pattern);
  };

  // Cálculos dinámicos mes a mes
  const monthsData = useMemo(() => {
    const data = [];
    const hoursPerMonthPerAut = hoursPerAut * 4.33; // 4.33 semanas promedio por mes

    let prevActives = 0;

    for (let m = 1; m <= 12; m++) {
      let actives = 0;
      if (adoptionPattern === 'lineal') {
        actives = Math.round((totalAuts * m) / 12);
      } else if (adoptionPattern === 'acelerado') {
        // Exponencial para dar rampa de madurez lenta y acelerar al final
        actives = Math.round(totalAuts * Math.pow(m / 12, 1.8));
      } else {
        // Agresivo desde el principio (raíz cuadrada)
        actives = Math.round(totalAuts * Math.pow(m / 12, 0.5));
      }

      // Asegurar acotamiento físico de valores dentro de límites razonables
      if (actives > totalAuts) actives = totalAuts;
      if (m === 12) actives = totalAuts; // Garantizar meta de fin de período

      const addedThisMonth = Math.max(0, actives - prevActives);
      prevActives = actives;

      // Cálculo del beneficio operacional de este mes en particular
      const hoursSavedThisMonth = actives * hoursPerMonthPerAut;
      const savingsCashThisMonth = hoursSavedThisMonth * hourlyValue;

      // Acumuladores del beneficio histórico de meses previos
      const prevCumulativeCash = data.length > 0 ? data[data.length - 1].cumulativeCash : 0;
      const prevCumulativeHours = data.length > 0 ? data[data.length - 1].cumulativeHours : 0;

      const cumulativeCash = prevCumulativeCash + savingsCashThisMonth;
      const cumulativeHours = prevCumulativeHours + hoursSavedThisMonth;

      data.push({
        numMes: m,
        mesLabel: `Mes ${m}`,
        actives,
        added: addedThisMonth,
        hoursSaved: Math.round(hoursSavedThisMonth),
        savingsCash: Math.round(savingsCashThisMonth),
        cumulativeCash: Math.round(cumulativeCash),
        cumulativeHours: Math.round(cumulativeHours)
      });
    }

    return data;
  }, [totalAuts, hourlyValue, hoursPerAut, adoptionPattern]);

  // Totales consolidadas de la corrida anual
  const finalSummary = useMemo(() => {
    const lastMonth = monthsData[11];
    const totalHoursYear = monthsData.reduce((acc, curr) => acc + curr.hoursSaved, 0);
    const totalCashYear = monthsData.reduce((acc, curr) => acc + curr.savingsCash, 0);
    // Encontrar semanas completas liberadas (basado en una jornada típica de 40 horas laborales)
    const equivalentWeeksSaved = Math.round((totalHoursYear / 40) * 10) / 10;

    return {
      activesAtMonth12: lastMonth.actives,
      totalHoursYear,
      totalCashYear,
      equivalentWeeksSaved
    };
  }, [monthsData]);

  return (
    <div className="bg-white rounded-none border-2 border-[#111113] p-6 space-y-8 animate-fade-in text-left shadow-none">
      {/* Encabezado Principal de la Calculadora */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-2 border-[#111113] pb-5">
        <div className="space-y-1">
          <span className="text-[9px] bg-[#111113] text-white font-mono font-bold px-2.5 py-1 rounded-none uppercase tracking-wider">
            Simulador Estratégico Multivariable - Escalamiento 12 Meses
          </span>
          <h3 className="text-lg md:text-2xl font-syne font-extrabold text-[#111113] tracking-tight flex items-center gap-2 uppercase">
            <TrendingUp className="w-5.5 h-5.5 text-[#2563eb] shrink-0" />
            Calculadora de Retorno Operacional y Escalamiento IA
          </h3>
          <p className="text-[#111113]/75 text-xs md:text-sm font-mono">
            Proyecta cuantitativamente las horas liberadas y el dinero recuperado al expandir la automatización de forma progresiva.
          </p>
        </div>

        {/* Acciones Rápidas - Presets */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-center">
          <button
            onClick={() => handleSetPreset(3, 'lineal')}
            className="px-2.5 py-1.5 bg-white hover:bg-[#f2efeb] text-[#111113] text-[10px] font-mono font-bold rounded-none border-2 border-[#111113] transition-all cursor-pointer flex items-center gap-1"
          >
            Piloto (3 auts.)
          </button>
          <button
            onClick={() => handleSetPreset(12, 'lineal')}
            className="px-2.5 py-1.5 bg-white hover:bg-[#f2efeb] text-[#111113] text-[10px] font-mono font-bold rounded-none border-2 border-[#111113] transition-all cursor-pointer flex items-center gap-1"
          >
            Acción MAPA (12 auts.)
          </button>
          <button
            onClick={() => handleSetPreset(60, 'acelerado')}
            className="px-2.5 py-1.5 bg-white hover:bg-[#f2efeb] text-[#2563eb] text-[10px] font-mono font-bold rounded-none border-2 border-[#111113] transition-all cursor-pointer flex items-center gap-1"
          >
            Escalamiento (60 auts.)
          </button>
          <button
            onClick={() => handleSetPreset(120, 'acelerado')}
            className="px-2.5 py-1.5 bg-[#2563eb] hover:bg-[#2563eb]/95 text-white text-[10px] font-mono font-bold rounded-none border-2 border-[#111113] transition-all cursor-pointer flex items-center gap-1.5"
          >
            Catálogo Completo (120)
          </button>
        </div>
      </div>

      {/* Grid Central: Sliders Izquierda, Gráfico Derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Lado Izquierdo: Controles de los Parámetros */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#f2efeb]/20 p-5 rounded-none border-2 border-[#111113] shadow-none space-y-5">
            <h4 className="text-xs font-mono font-bold uppercase text-[#111113] tracking-wider flex items-center gap-2 border-b-2 border-[#111113]/10 pb-2">
              <Sliders className="w-4 h-4 text-[#2563eb]" />
              Parámetros del Escalamiento
            </h4>

            {/* Slider 1: Cantidad de Automatizaciones */}
            <div className="space-y-1.5 text-left">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-slate-600 block">Meta de Automatizaciones:</span>
                <span className="text-[#2563eb]">{totalAuts} de 120 activas</span>
              </div>
              <input
                type="range"
                min="1"
                max="120"
                step="1"
                value={totalAuts}
                onChange={(e) => setTotalAuts(Number(e.target.value))}
                className="w-full h-2 bg-[#f2efeb] border border-[#111113]/30 rounded-none appearance-none cursor-pointer accent-[#2563eb] focus:outline-none"
              />
              <span className="text-[10px] text-slate-400 block font-mono text-right">
                Mes 12 Meta Final
              </span>
            </div>

            {/* Slider 2: Valor Hora en Dólares */}
            <div className="space-y-1.5 text-left">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-slate-600 block">Valor Costo de la Hora (USD):</span>
                <span className="text-[#111113]">${hourlyValue}/hora</span>
              </div>
              <input
                type="range"
                min="5"
                max="150"
                step="5"
                value={hourlyValue}
                onChange={(e) => setHourlyValue(Number(e.target.value))}
                className="w-full h-2 bg-[#f2efeb] border border-[#111113]/30 rounded-none appearance-none cursor-pointer accent-[#2563eb] focus:outline-none"
              />
              <span className="text-[10px] text-slate-400 block font-mono text-right">
                Rango $5 a $150 USD
              </span>
            </div>

            {/* Slider 3: Rendimiento por Automatización */}
            <div className="space-y-1.5 text-left">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-slate-600 block">Eficiencia por Proceso:</span>
                <span className="text-emerald-700">{hoursPerAut} horas/semana</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={hoursPerAut}
                onChange={(e) => setHoursPerAut(Number(e.target.value))}
                className="w-full h-2 bg-[#f2efeb] border border-[#111113]/30 rounded-none appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
              />
              <span className="text-[10px] text-slate-400 block font-mono text-right">
                Promedio del catálogo es ~3.5 h/sem
              </span>
            </div>

            {/* Selector: Ritmo de Implementación */}
            <div className="space-y-2 text-left">
              <span className="text-xs font-mono font-bold text-slate-700 block">Ritmo de Despliegue en 12 Meses:</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setAdoptionPattern('lineal')}
                  className={`py-2 px-1 text-center rounded-none text-[10px] font-mono font-bold border-2 transition-all cursor-pointer ${
                    adoptionPattern === 'lineal'
                      ? 'bg-[#2563eb] border-[#111113] text-white'
                      : 'bg-white border-[#111113] text-[#111113] hover:bg-[#f2efeb]'
                  }`}
                >
                  Lineal (Constante)
                </button>
                <button
                  onClick={() => setAdoptionPattern('acelerado')}
                  className={`py-2 px-1 text-center rounded-none text-[10px] font-mono font-bold border-2 transition-all cursor-pointer ${
                    adoptionPattern === 'acelerado'
                      ? 'bg-[#2563eb] border-[#111113] text-white'
                      : 'bg-white border-[#111113] text-[#111113] hover:bg-[#f2efeb]'
                  }`}
                >
                  Acelerado (Curva)
                </button>
                <button
                  onClick={() => setAdoptionPattern('agresivo')}
                  className={`py-2 px-1 text-center rounded-none text-[10px] font-mono font-bold border-2 transition-all cursor-pointer ${
                    adoptionPattern === 'agresivo'
                      ? 'bg-[#2563eb] border-[#111113] text-white'
                      : 'bg-white border-[#111113] text-[#111113] hover:bg-[#f2efeb]'
                  }`}
                >
                  Agresivo (Rápido)
                </button>
              </div>
            </div>
          </div>

          {/* Información Metodológica Clave */}
          <div className="bg-[#f2efeb]/60 border-2 border-[#111113] rounded-none p-4 flex gap-3 text-left shadow-none">
            <HelpCircle className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#111113] uppercase tracking-wider font-mono">
                ¿Cómo interpretar el gráfico?
              </p>
              <p className="text-[11px] text-slate-700 font-mono leading-normal">
                Las <b>barras grises/moradas</b> muestran la adición progresiva de procesos automatizados mes a mes.
                La <b>línea azul</b> representa el <b>retorno financiero acumulado</b>, ilustrando el poder del interés compuesto en la eficiencia operacional del negocio.
              </p>
            </div>
          </div>
        </div>

        {/* Lado Derecho: Reporte Dinámico de Resultados y Gráfico */}
        <div className="lg:col-span-7 space-y-6">
          {/* KPI Dashboard */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* KPI 1: Horas Totales Recuperadas */}
            <div className="bg-white border-2 border-[#111113] rounded-none p-4 shadow-none text-left relative overflow-hidden">
              <div className="flex justify-between items-start">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#111113]/60 font-mono">
                  Horas Libres Año 1
                </p>
                <Clock className="w-4 h-4 text-[#2563eb] shrink-0" />
              </div>
              <p className="text-xl md:text-2xl font-syne font-extrabold text-[#111113] mt-2 uppercase">
                {finalSummary.totalHoursYear.toLocaleString()} hrs
              </p>
              <span className="text-[10px] text-slate-500 font-mono block mt-1">
                Equivale a <b>{finalSummary.equivalentWeeksSaved} semanas</b> completas
              </span>
            </div>

            {/* KPI 2: Retorno Financiero */}
            <div className="bg-white border-2 border-[#111113] rounded-none p-4 shadow-none text-left relative overflow-hidden">
              <div className="flex justify-between items-start">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#111113]/60 font-mono">
                  Retorno Acumulado
                </p>
                <DollarSign className="w-4 h-4 text-[#2563eb] shrink-0" />
              </div>
              <p className="text-xl md:text-2xl font-syne font-extrabold text-[#2563eb] mt-2 uppercase">
                ${finalSummary.totalCashYear.toLocaleString()} USD
              </p>
              <span className="text-[10px] text-slate-500 font-mono block mt-1">
                Ahorros operacionales netos
              </span>
            </div>

            {/* KPI 3: Automatizaciones fin de año */}
            <div className="bg-white border-2 border-[#111113] rounded-none p-4 shadow-none text-left relative overflow-hidden">
              <div className="flex justify-between items-start">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#111113]/60 font-mono">
                  Meta del Mes 12
                </p>
                <Zap className="w-4 h-4 text-emerald-600 shrink-0" />
              </div>
              <p className="text-xl md:text-2xl font-syne font-extrabold text-emerald-700 mt-2 uppercase">
                {finalSummary.activesAtMonth12} Procesos
              </p>
              <span className="text-[10px] text-slate-500 font-mono block mt-1">
                Velocidad promedio: <b>{Math.max(1, Math.round((totalAuts / 12) * 10) / 10)} aut/mes</b>
              </span>
            </div>
          </div>

          {/* Gráfico Recharts de alta calidad */}
          <div className="bg-white border-2 border-[#111113] rounded-none p-4 shadow-none">
            <h5 className="text-xs font-bold text-[#111113] uppercase tracking-widest mb-3 text-left font-mono border-b border-[#111113]/10 pb-2">
              Curva de Crecimiento del Retorno (12 Meses)
            </h5>
            
            <div className="h-64 md:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={monthsData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="mesLabel" 
                    tick={{ fontSize: 10, fill: '#64748b', fontWeight: 'bold' }}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickLine={false}
                  />
                  <YAxis 
                    yAxisId="left" 
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                    label={{ value: 'Auts. Activas', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 10, fill: '#64748b', fontWeight: '600' } }}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right"
                    tickFormatter={(val) => `$${val >= 1000 ? (val / 1000) + 'k' : val}`}
                    tick={{ fontSize: 10, fill: '#4f46e5', fontWeight: 'bold' }}
                    axisLine={false}
                    tickLine={false}
                    label={{ value: 'Ahorro Acum. (USD)', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fontSize: 10, fill: '#4f46e5', fontWeight: '600' } }}
                  />
                  <Tooltip 
                    contentStyle={{ fontSize: '11px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }} 
                    formatter={(value: any, name: string) => {
                      if (name === "actives") return [value, "Automatizaciones Activas"];
                      if (name === "cumulativeCash") return [`$${value.toLocaleString()} USD`, "Ahorro Económico Acumulado"];
                      return [value, name];
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                  <Bar 
                    yAxisId="left" 
                    dataKey="actives" 
                    name="actives"
                    fill="#cbd5e1" 
                    radius={[4, 4, 0, 0]} 
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="cumulativeCash" 
                    name="cumulativeCash"
                    stroke="#4f46e5" 
                    strokeWidth={2.5} 
                    dot={{ r: 4, strokeWidth: 1, fill: '#fff' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Plan Táctico de Acción Sugerido para 12 meses */}
          <div className="bg-white border-2 border-[#111113] text-[#111113] rounded-none p-5 text-left shadow-none">
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563eb] mb-2">
              Hoja de Ruta Metodológica de 12 Meses Recomendada
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="space-y-1 bg-[#f2efeb]/50 p-3 rounded-none border border-[#111113]/20">
                <p className="text-[10px] font-extrabold text-[#2563eb] font-mono uppercase tracking-widest">Trimestre 1: Pilotos</p>
                <p className="text-[11px] text-[#111113]/85 font-mono leading-relaxed">
                  Implementa las primeras <b>3 automatizaciones de baja dificultad</b> del catálogo. El objetivo es estabilizar el flujo de trabajo inicial y entrenar al personal sin fricciones operacionales.
                </p>
              </div>
              <div className="space-y-1 bg-[#f2efeb]/50 p-3 rounded-none border border-[#111113]/20">
                <p className="text-[10px] font-extrabold text-indigo-700 font-mono uppercase tracking-widest">Trimestre 2 y 3: Conexión</p>
                <p className="text-[11px] text-[#111113]/85 font-mono leading-relaxed">
                  Escala de <b>4 a 12 automatizaciones de media complejidad</b> en áreas clave como Ventas y Administración para erradicar cuellos de botella de entrada de Leads o Facturación.
                </p>
              </div>
              <div className="space-y-1 bg-[#f2efeb]/50 p-3 rounded-none border border-[#111113]/20">
                <p className="text-[10px] font-extrabold text-emerald-800 font-mono uppercase tracking-widest">Trimestre 4: Agentes Autónomos</p>
                <p className="text-[11px] text-[#111113]/85 font-mono leading-relaxed">
                  Implementa agentes de IA avanzados para labores complejas. Consolida la meta anual, liberando hasta <b>{finalSummary.totalHoursYear.toLocaleString()} horas de trabajo</b> permanentes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
