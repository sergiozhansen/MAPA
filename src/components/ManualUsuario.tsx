import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { 
  BookOpen, 
  Download, 
  CheckCircle, 
  ListOrdered, 
  LayoutDashboard, 
  Zap, 
  GitCommit, 
  Clock, 
  HelpCircle, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  ClipboardList,
  Eye,
  FileText
} from 'lucide-react';

export default function ManualUsuario() {
  const [activeManualSection, setActiveManualSection] = useState<'intro' | 'registro' | 'funciones' | 'casos'>('intro');
  const [exporting, setExporting] = useState(false);

  // Function to generate the multi-page PDF manual using jsPDF
  const handleExportPDF = () => {
    try {
      setExporting(true);
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);

      // Utility function to draw header/footer
      const drawHeaderFooter = (pageNumber: number, totalPages: number) => {
        // Draw thin header line
        doc.setDrawColor(17, 17, 19);
        doc.setLineWidth(0.3);
        doc.line(margin, 15, pageWidth - margin, 15);

        // Header Text
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(17, 17, 19);
        doc.text('MANUAL DE USUARIO OFICIAL | METODOLOGÍA MAPA IA™', margin, 12);
        doc.setFont('Helvetica', 'normal');
        doc.text('VERSIÓN 2026', pageWidth - margin - 22, 12);

        // Draw footer line
        doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);

        // Footer Text
        doc.setFontSize(7);
        doc.setTextColor(100, 100, 100);
        doc.text('© 2026 Mapa IA™ por Sergio Hansen. Todos los derechos reservados.', margin, pageHeight - 10);
        doc.text(`Página ${pageNumber} de ${totalPages}`, pageWidth - margin - 18, pageHeight - 10);
      };

      // Utility to print wrapped text block and update current y position
      const printWrappedText = (text: string, x: number, y: number, width: number, size: number, style: 'normal' | 'bold' = 'normal', color: [number, number, number] = [17, 17, 19]) => {
        doc.setFont('Helvetica', style);
        doc.setFontSize(size);
        doc.setTextColor(color[0], color[1], color[2]);
        const lines = doc.splitTextToSize(text, width);
        doc.text(lines, x, y);
        return y + (lines.length * (size * 0.35 + 1.2)) + 3; // return new y with breathing room
      };

      // ==========================================
      // PAGE 1: PORTADA (COVER PAGE)
      // ==========================================
      // Decorative Borders (Brutalist style)
      doc.setDrawColor(17, 17, 19);
      doc.setLineWidth(1.5);
      doc.rect(10, 10, pageWidth - 20, pageHeight - 20); // main outer border
      
      doc.setFillColor(242, 239, 235); // off-white color
      doc.rect(12, 12, pageWidth - 24, 45, 'F'); // Top title box bg
      
      // Title border
      doc.setLineWidth(0.8);
      doc.rect(12, 12, pageWidth - 24, 45);

      // Title Text
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(28);
      doc.setTextColor(17, 17, 19);
      doc.text('MAPA IA', pageWidth / 2, 28, { align: 'center' });
      
      doc.setFontSize(11);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(37, 99, 235); // Brand Blue
      doc.text('METODOLOGÍA OFICIAL DE AUTOMATIZACIÓN DE NEGOCIOS', pageWidth / 2, 38, { align: 'center' });
      
      doc.setFontSize(8);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(17, 17, 19);
      doc.text('[ MAPEAR  |  ANALIZAR  |  PRIORIZAR  |  AUTOMATIZAR ]', pageWidth / 2, 45, { align: 'center' });

      // Subtitle Box
      let currentY = 75;
      currentY = printWrappedText(
        'MANUAL DE USUARIO COMPLETO Y DIRECTIVAS DE DESPLIEGUE',
        margin,
        currentY,
        contentWidth,
        14,
        'bold',
        [17, 17, 19]
      );

      currentY += 5;
      currentY = printWrappedText(
        'Este manual detalla de forma práctica y conceptual el uso de la Plataforma de Diagnóstico y Planificación MAPA IA™, diseñada para guiar a empresas, consultores y profesionales autónomos en la erradicación de cuellos de botella mediante automatizaciones visuales (n8n, Make) y agentes autónomos de Inteligencia Artificial para el año 2026.',
        margin,
        currentY,
        contentWidth,
        10,
        'normal',
        [80, 80, 80]
      );

      // Minimalist Steps Flow Visual in Cover
      currentY += 15;
      doc.setDrawColor(17, 17, 19);
      doc.setLineWidth(0.5);
      doc.setFillColor(242, 239, 235);
      
      // Step cards on cover
      const cardWidth = (contentWidth - 10) / 4;
      const steps = [
        { num: 'M', title: 'MAPEAR', desc: 'Inventario' },
        { num: 'A', title: 'ANALIZAR', desc: 'Costos' },
        { num: 'P', title: 'PRIORIZAR', desc: 'Matriz' },
        { num: 'A', title: 'AUTOMATIZAR', desc: 'Piloto' }
      ];

      steps.forEach((step, idx) => {
        const cx = margin + (idx * (cardWidth + 3.3));
        doc.rect(cx, currentY, cardWidth, 25);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(14);
        doc.setTextColor(37, 99, 235);
        doc.text(step.num, cx + (cardWidth / 2), currentY + 8, { align: 'center' });
        doc.setFontSize(8);
        doc.setTextColor(17, 17, 19);
        doc.text(step.title, cx + (cardWidth / 2), currentY + 15, { align: 'center' });
        doc.setFontSize(7);
        doc.setTextColor(120, 120, 120);
        doc.text(step.desc, cx + (cardWidth / 2), currentY + 21, { align: 'center' });
      });

      // Cover Metadata Info Box
      currentY = 190;
      doc.setLineWidth(0.5);
      doc.rect(margin, currentY, contentWidth, 50);
      doc.setFillColor(255, 255, 255);
      
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(17, 17, 19);
      doc.text('DATOS E IDENTIFICACIÓN DEL MANUAL:', margin + 6, currentY + 8);
      
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.text('• Autor de la Metodología: Sergio Hansen', margin + 6, currentY + 16);
      doc.text('• Ecosistema Tecnológico: n8n, Make, Power Automate, OpenAI, Anthropic', margin + 6, currentY + 23);
      doc.text('• Versión Aplicativa: v3.4 (Plan de 30 Días & Escalamiento de 12 Meses)', margin + 6, currentY + 30);
      doc.text('• Restricciones de Red: Base de Datos Aislada / Google Firebase Auth Sincronizado', margin + 6, currentY + 37);
      doc.text('• Objetivo del Piloto: Recuperar un mínimo de 1 hora semanal en 30 días.', margin + 6, currentY + 44);

      // Page footer text on cover page (no drawHeaderFooter for cover to keep pristine layout)
      doc.setFontSize(8);
      doc.setFont('Helvetica', 'bold');
      doc.text('DOCUMENTO DE ACCESO RESTRINGIDO PARA SOCIOS OPERATIVOS MAPA IA™', pageWidth / 2, pageHeight - 20, { align: 'center' });
      
      // ==========================================
      // PAGE 2: INDICE E INTRODUCCIÓN
      // ==========================================
      doc.addPage();
      drawHeaderFooter(2, 6);

      currentY = 25;
      currentY = printWrappedText('ÍNDICE SISTEMÁTICO DEL MANUAL', margin, currentY, contentWidth, 16, 'bold', [37, 99, 235]);
      
      // Index items
      const indexItems = [
        { page: '1', title: 'Portada y Resumen Técnico Ejecutivo' },
        { page: '2', title: 'Índice de Materia e Introducción General a MAPA IA™' },
        { page: '3', title: 'Paso 1: Mapear - Registro de Tareas y Auditoría Express con Ejemplos' },
        { page: '4', title: 'Paso 2: Analizar - Cuantificación de Pérdidas y Trazabilidad Analítica' },
        { page: '5', title: 'Paso 3: Priorizar - Matriz de Decisión Multivariable de 5 Criterios' },
        { page: '6', title: 'Paso 4: Automatizar - El Flujo Piloto de 30 Días e Integración de Sistemas' }
      ];

      doc.setDrawColor(17, 17, 19);
      doc.setLineWidth(0.3);
      
      indexItems.forEach((item) => {
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.text(item.title, margin, currentY);
        
        doc.setFont('Helvetica', 'normal');
        doc.text(`.............................................................................................................................. Pag. ${item.page}`, margin + 50, currentY, { align: 'right' });
        currentY += 8;
      });

      currentY += 10;
      currentY = printWrappedText('INTRODUCCIÓN A LA FILOSOFÍA MAPA IA™', margin, currentY, contentWidth, 13, 'bold');
      
      currentY = printWrappedText(
        'La mayoría de las empresas fracasan al automatizar porque intentan implementar herramientas en lugar de resolver problemas reales. La metodología MAPA IA™ invierte este paradigma centrándose estrictamente en el "Dolor Operativo" y en la tasa de retorno de tiempo.',
        margin,
        currentY,
        contentWidth,
        10,
        'normal',
        [40, 40, 40]
      );

      currentY = printWrappedText(
        'Regla de Oro Metodológica:\n"No automatices herramientas de moda. Automatiza tareas repetitivas frecuentes. Comienza con un piloto de bajo riesgo y alta probabilidad de éxito en tus primeros 30 días."',
        margin,
        currentY,
        contentWidth,
        10,
        'bold',
        [37, 99, 235]
      );

      currentY = printWrappedText(
        'Este software sistematiza el proceso para que puedas tomar decisiones basadas en números y no en opiniones, calculando exactamente cuántas horas y dinero estás perdiendo semanalmente y estructurando el primer flujo de automatización listo para desplegar.',
        margin,
        currentY,
        contentWidth,
        10,
        'normal',
        [40, 40, 40]
      );

      // ==========================================
      // PAGE 3: PASO 1 - MAPEAR Y AUDITORÍA EXPRESS
      // ==========================================
      doc.addPage();
      drawHeaderFooter(3, 6);

      currentY = 25;
      currentY = printWrappedText('PASO 1: MAPEAR EL FLUJO OPERATIVO REAL', margin, currentY, contentWidth, 16, 'bold', [37, 99, 235]);
      
      currentY = printWrappedText(
        'La primera fase consiste en levantar un inventario exhaustivo de todas las actividades repetitivas que se realizan en el negocio. No debes juzgar si son automatizables o no en este punto; el objetivo es catalogar.',
        margin,
        currentY,
        contentWidth,
        9.5,
        'normal',
        [50, 50, 50]
      );

      currentY = printWrappedText('GUÍA DE REGISTRO DE DATOS (AUDITORÍA EXPRESS):', margin, currentY, contentWidth, 11, 'bold');
      
      currentY = printWrappedText(
        'Para registrar una tarea en la Auditoría Express, debes ingresar las siguientes variables críticas:\n' +
        '1. Nombre de la Tarea: Acción clara (Ej: "Traspasar leads de Excel a CRM").\n' +
        '2. Frecuencia Semanal: Veces que repites la actividad en 7 días (Rango de 1 a 100).\n' +
        '3. Duración Promedio (Minutos): Cuánto tardas cada vez (Ej: 15 minutos).\n' +
        '4. Nivel de Dolor Operativo (1-5): Estrés o fricción mental que te causa la tarea.\n' +
        '5. Costo de la Hora (USD): Cuánto vale la hora laboral de quien realiza el proceso.',
        margin,
        currentY,
        contentWidth,
        9,
        'normal',
        [30, 30, 30]
      );

      // Draw Sample Table of Data
      currentY += 3;
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('TABLA EJEMPLO DE REGISTRO EN AUDITORÍA EXPRESS:', margin, currentY);
      currentY += 5;

      // Header Table Box
      doc.setFillColor(17, 17, 19);
      doc.rect(margin, currentY, contentWidth, 8, 'F');
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text('ID', margin + 2, currentY + 5.5);
      doc.text('Tarea / Actividad Levantada', margin + 12, currentY + 5.5);
      doc.text('Frec', margin + 85, currentY + 5.5);
      doc.text('Dur (Min)', margin + 100, currentY + 5.5);
      doc.text('Dolor', margin + 120, currentY + 5.5);
      doc.text('Costo/H', margin + 135, currentY + 5.5);
      doc.text('Pérdida/Sem', margin + 152, currentY + 5.5);

      const sampleRows = [
        { id: 'T-01', name: 'Traspasar consultas de email a CRM', frec: '10', dur: '15 min', pain: '4/5', cost: '$25', loss: '$62.50' },
        { id: 'T-02', name: 'Emitir y enviar facturas manuales', frec: '5', dur: '30 min', pain: '5/5', cost: '$20', loss: '$50.00' },
        { id: 'T-03', name: 'Enviar correos de seguimiento a leads', frec: '15', dur: '10 min', pain: '3/5', cost: '$25', loss: '$62.50' }
      ];

      currentY += 8;
      doc.setLineWidth(0.3);
      doc.setDrawColor(17, 17, 19);
      doc.setTextColor(17, 17, 19);

      sampleRows.forEach((row) => {
        // bg shading for table row
        doc.setFillColor(242, 239, 235);
        doc.rect(margin, currentY, contentWidth, 8, 'F');
        doc.rect(margin, currentY, contentWidth, 8); // border

        doc.setFont('Helvetica', 'bold');
        doc.text(row.id, margin + 2, currentY + 5.5);
        doc.setFont('Helvetica', 'normal');
        doc.text(row.name, margin + 12, currentY + 5.5);
        doc.text(row.frec, margin + 85, currentY + 5.5);
        doc.text(row.dur, margin + 100, currentY + 5.5);
        doc.text(row.pain, margin + 120, currentY + 5.5);
        doc.text(row.cost, margin + 135, currentY + 5.5);
        doc.setFont('Helvetica', 'bold');
        doc.text(row.loss, margin + 152, currentY + 5.5);
        
        currentY += 8;
      });

      currentY += 8;
      currentY = printWrappedText(
        'Fórmula de Pérdida Financiera Semanal:\n' +
        'Pérdida Semanal = (Frecuencia Semanal * (Duración en Minutos / 60)) * Costo de Hora',
        margin,
        currentY,
        contentWidth,
        9,
        'bold',
        [37, 99, 235]
      );

      // ==========================================
      // PAGE 4: PASO 2 - ANALIZAR Y REPORTES
      // ==========================================
      doc.addPage();
      drawHeaderFooter(4, 6);

      currentY = 25;
      currentY = printWrappedText('PASO 2: ANALIZAR - EL DIAGNÓSTICO FINANCIERO', margin, currentY, contentWidth, 16, 'bold', [37, 99, 235]);

      currentY = printWrappedText(
        'El módulo "Analizar" toma toda la información registrada en el Paso 1 y la procesa en un completo Dashboard de KPIs de Costos Hundidos y Tiempo Desperdiciado. Su objetivo es brindarle al directivo o dueño de negocio el número real de lo que cuesta el status quo.',
        margin,
        currentY,
        contentWidth,
        9.5,
        'normal',
        [50, 50, 50]
      );

      currentY = printWrappedText('MÉTRICAS CLAVE ANALIZADAS EN EL DASHBOARD:', margin, currentY, contentWidth, 11, 'bold');

      currentY = printWrappedText(
        '• Horas Perdidas Semanales: Representa el tiempo absoluto que el equipo gasta en tareas mecánicas. Si supera las 10 horas, el negocio está en alerta crítica de productividad.\n' +
        '• Costo Mensual Directo: Gasto de nómina hundido en tareas repetitivas (Horas semanales * Costo promedio * 4.33 semanas).\n' +
        '• Proyección de Fuga Anual (12 Meses): El impacto financiero total a largo plazo si no se interviene. Esta métrica es vital para autorizar presupuestos de software.',
        margin,
        currentY,
        contentWidth,
        9,
        'normal',
        [40, 40, 40]
      );

      // Example calculation Box
      currentY += 5;
      doc.setDrawColor(37, 99, 235);
      doc.setLineWidth(0.5);
      doc.setFillColor(242, 239, 235);
      doc.rect(margin, currentY, contentWidth, 40, 'FD');

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(37, 99, 235);
      doc.text('EJEMPLO DE DIAGNÓSTICO EN TIEMPO REAL:', margin + 5, currentY + 7);

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(17, 17, 19);
      doc.text('Caso: Pyme de Servicios Profesionales con 4 tareas repetitivas activas levantadas.', margin + 5, currentY + 14);
      doc.text('- Tiempo Total Perdido: 12.5 horas a la semana del consultor principal.', margin + 5, currentY + 20);
      doc.text('- Costo de Hora Estimado: $35 USD.', margin + 5, currentY + 26);
      doc.setFont('Helvetica', 'bold');
      doc.text('- COSTO OPERATIVO MENSUAL: $1,894.38 USD  | Fuga Anual Proyectada: $22,732.50 USD', margin + 5, currentY + 33);
      
      currentY += 45;
      currentY = printWrappedText('LA TRAZABILIDAD ANALÍTICA DE PROCESOS (SECCIÓN 2):', margin, currentY, contentWidth, 11, 'bold');
      
      currentY = printWrappedText(
        'El Mapa de Procesos de la metodología MAPA IA™ exige registrar no solo la tarea, sino el flujo de información completo:\n' +
        '- Entrada (Trigger): Qué evento detona el proceso.\n' +
        '- Pasos Manuales: Acciones consecutivas repetitivas.\n' +
        '- Puntos de Decisión: Qué bifurcaciones lógicas existen en el flujo.\n' +
        '- Salida (Output): Cuál es el entregable final o acción de cierre.',
        margin,
        currentY,
        contentWidth,
        9,
        'normal',
        [45, 45, 45]
      );

      // ==========================================
      // PAGE 5: PASO 3 - PRIORIZAR Y EVALUACIÓN
      // ==========================================
      doc.addPage();
      drawHeaderFooter(5, 6);

      currentY = 25;
      currentY = printWrappedText('PASO 3: PRIORIZACIÓN BASADA EN MATRIZ IA™', margin, currentY, contentWidth, 16, 'bold', [37, 99, 235]);

      currentY = printWrappedText(
        'No todo lo que se puede automatizar se debe automatizar de inmediato. El Step 3 "Priorizar" introduce la Matriz IA™ de 5 Variables de Sergio Hansen. Cada proceso levantado recibe un puntaje estimado de 1 a 5 para determinar su urgencia y viabilidad.',
        margin,
        currentY,
        contentWidth,
        9.5,
        'normal',
        [50, 50, 50]
      );

      currentY = printWrappedText('LOS 5 CRITERIOS DE LA MATRIZ IA™:', margin, currentY, contentWidth, 11, 'bold');

      const criterios = [
        { c: '1. Impacto (1-5)', d: 'Cuánto dinero, estrés o tiempo se recuperará al automatizar el proceso.' },
        { c: '2. Frecuencia (1-5)', d: 'Cuántas veces al día o semana ocurre la tarea. Tareas diarias puntúan 5/5.' },
        { c: '3. Dolor (1-5)', d: 'Fricción emocional, aburrimiento o potencial de error humano.' },
        { c: '4. Facilidad (1-5)', d: 'Si el proceso se puede automatizar con herramientas "No-Code" sencillas (Make/Zapier).' },
        { c: '5. Riesgo (1-5)', d: 'Menor riesgo operacional si la automatización falla = mayor puntaje (ej: Marketing es 5, Facturación es 2).' }
      ];

      criterios.forEach((crit) => {
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(37, 99, 235);
        doc.text(crit.c, margin, currentY);
        
        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(50, 50, 50);
        currentY = printWrappedText(`: ${crit.d}`, margin + 30, currentY, contentWidth - 30, 9);
      });

      currentY += 5;
      currentY = printWrappedText('RANGOS DE DECISIÓN METODOLÓGICA (PUNTAJE TOTAL/25):', margin, currentY, contentWidth, 11, 'bold');

      currentY = printWrappedText(
        '• De 20 a 25 Puntos: "AUTOMATIZAR PRIMERO" (Prioridad crítica de piloto).\n' +
        '• De 15 a 19 Puntos: "PLANIFICAR PARA EL MES" (Intermedio o complejidad media).\n' +
        '• De 10 a 14 Puntos: "SIMPLIFICAR ANTES" (Requiere reordenar el proceso manualmente antes).\n' +
        '• Menos de 10 Puntos: "NO AUTOMATIZAR TODAVÍA" (Proceso de bajo retorno).',
        margin,
        currentY,
        contentWidth,
        9,
        'normal',
        [40, 40, 40]
      );

      // Simple priority calculation example box
      currentY += 2;
      doc.setDrawColor(17, 17, 19);
      doc.rect(margin, currentY, contentWidth, 22);
      doc.setFillColor(255, 255, 255);
      
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text('EJEMPLO DE EVALUACIÓN MULTIVARIABLE:', margin + 4, currentY + 6);
      doc.setFont('Helvetica', 'normal');
      doc.text('Tarea: "Enviar propuesta comercial estándar a leads de la web"', margin + 4, currentY + 12);
      doc.setFont('Helvetica', 'bold');
      doc.text('Puntaje: Impacto(5) + Frecuencia(5) + Dolor(4) + Facilidad(5) + Riesgo(4) = 23/25. DECISIÓN: AUTOMATIZAR PILOTO', margin + 4, currentY + 18);

      // ==========================================
      // PAGE 6: PASO 4 - AUTOMATIZAR Y PLAN PILOTO
      // ==========================================
      doc.addPage();
      drawHeaderFooter(6, 6);

      currentY = 25;
      currentY = printWrappedText('PASO 4: AUTOMATIZAR - PLAN PILOTO DE 30 DÍAS', margin, currentY, contentWidth, 16, 'bold', [37, 99, 235]);

      currentY = printWrappedText(
        'Una vez priorizada la tarea estrella con puntaje superior a 20, el sistema te ayuda a construir la Estructura Operativa del primer Flujo Piloto para desplegar de inmediato. Este flujo debe ser implementado y probado en los primeros 30 días.',
        margin,
        currentY,
        contentWidth,
        9.5,
        'normal',
        [50, 50, 50]
      );

      currentY = printWrappedText('ESTRUCTURA TÉCNICA DEL PRIMER FLUJO SIMPLE:', margin, currentY, contentWidth, 11, 'bold');

      currentY = printWrappedText(
        'Un flujo de automatización robusto consta de 5 componentes secuenciales:\n\n' +
        '1. Disparador (Trigger): Evento que enciende el flujo de forma automática y asíncrona sin intervención humana. (Ej: Se registra una nueva fila en Google Sheets).\n\n' +
        '2. Entrada de Datos: Qué variables viajan desde el origen (Ej: "Nombre del Cliente", "Email", "Servicio Interesado").\n\n' +
        '3. Regla Lógica de la IA: La toma de decisiones automatizada condicional. (Ej: Si la columna "Servicio" es "Premium", enviar un email personalizado a través de ChatGPT; de lo contrario, responder con plantilla estándar).\n\n' +
        '4. Salida (Output): Cuál es la acción final realizada por el robot o la IA (Ej: Generar PDF en Google Drive y enviarlo por Gmail).\n\n' +
        '5. Control Humano de Seguridad: Un punto de control para revisar el resultado antes de que se envíe o guarde, garantizando la reputación de la empresa.',
        margin,
        currentY,
        contentWidth,
        9,
        'normal',
        [40, 40, 40]
      );

      currentY += 5;
      doc.setDrawColor(17, 17, 19);
      doc.setLineWidth(0.4);
      doc.rect(margin, currentY, contentWidth, 30);
      doc.setFillColor(242, 239, 235);
      
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text('EJEMPLO DE AUTOMATIZACIÓN DE PROSPECCIÓN (ZAPIER / MAKE):', margin + 4, currentY + 6);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.text('• Trigger: Nuevo lead registrado en formulario de Facebook Ads.', margin + 4, currentY + 12);
      doc.text('• Lógica IA: ChatGPT clasifica el perfil del lead según su tamaño de empresa.', margin + 4, currentY + 18);
      doc.text('• Salida: Registrar en CRM Pipedrive y enviar alerta instantánea a Slack con enlace de WhatsApp.', margin + 4, currentY + 24);

      // Save PDF
      doc.save('Manual_de_Usuario_MAPA_IA_2026.pdf');
      setExporting(false);
    } catch (error) {
      console.error('Error al generar PDF:', error);
      setExporting(false);
      alert('Hubo un error al generar el PDF del manual. Intente nuevamente.');
    }
  };

  return (
    <div className="bg-white rounded-none border-2 border-[#111113] p-6 space-y-8 animate-fade-in text-left shadow-none">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-2 border-[#111113] pb-5">
        <div className="space-y-1">
          <span className="text-[9px] bg-[#111113] text-white font-mono font-bold px-2.5 py-1 rounded-none uppercase tracking-wider">
            Material Educativo & Soporte Oficial
          </span>
          <h3 className="text-xl md:text-2xl font-syne font-extrabold text-[#111113] tracking-tight flex items-center gap-2 uppercase">
            <BookOpen className="w-5.5 h-5.5 text-[#2563eb] shrink-0" />
            Manual de Usuario y Directivas MAPA IA™
          </h3>
          <p className="text-[#111113]/75 text-xs md:text-sm font-mono">
            Aprende a registrar tareas, mapear procesos, priorizar con criterios de la Matriz IA™ y exportar tu manual oficial en PDF.
          </p>
        </div>

        <button
          onClick={handleExportPDF}
          disabled={exporting}
          className="px-4 py-2 bg-[#2563eb] hover:bg-[#2563eb]/95 text-white text-xs font-mono font-bold rounded-none border-2 border-[#111113] transition-all cursor-pointer flex items-center gap-2 active:translate-y-[1px] disabled:opacity-50"
        >
          <Download className="w-4 h-4 animate-pulse" />
          {exporting ? 'Generando PDF...' : 'Descargar Manual PDF'}
        </button>
      </div>

      {/* Grid del Manual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar de navegación interna */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
            Secciones del Manual
          </span>
          <button
            onClick={() => setActiveManualSection('intro')}
            className={`w-full p-3 text-left border-2 flex items-center gap-3 transition-all cursor-pointer ${
              activeManualSection === 'intro'
                ? 'bg-[#2563eb] border-[#111113] text-white font-bold'
                : 'bg-white border-[#111113]/20 text-[#111113]/80 hover:bg-[#f2efeb]/50'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <div className="text-left font-mono">
              <p className="text-xs uppercase font-bold">1. Filosofía MAPA IA</p>
              <p className="text-[9px] opacity-80">"No automatices herramientas"</p>
            </div>
          </button>

          <button
            onClick={() => setActiveManualSection('registro')}
            className={`w-full p-3 text-left border-2 flex items-center gap-3 transition-all cursor-pointer ${
              activeManualSection === 'registro'
                ? 'bg-[#2563eb] border-[#111113] text-white font-bold'
                : 'bg-white border-[#111113]/20 text-[#111113]/80 hover:bg-[#f2efeb]/50'
            }`}
          >
            <ClipboardList className="w-4 h-4 shrink-0" />
            <div className="text-left font-mono">
              <p className="text-xs uppercase font-bold">2. Guía de Registro</p>
              <p className="text-[9px] opacity-80">Cómo registrar tareas y flujos</p>
            </div>
          </button>

          <button
            onClick={() => setActiveManualSection('funciones')}
            className={`w-full p-3 text-left border-2 flex items-center gap-3 transition-all cursor-pointer ${
              activeManualSection === 'funciones'
                ? 'bg-[#2563eb] border-[#111113] text-white font-bold'
                : 'bg-white border-[#111113]/20 text-[#111113]/80 hover:bg-[#f2efeb]/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <div className="text-left font-mono">
              <p className="text-xs uppercase font-bold">3. Funciones de la App</p>
              <p className="text-[9px] opacity-80">Explicación de cada sección</p>
            </div>
          </button>

          <button
            onClick={() => setActiveManualSection('casos')}
            className={`w-full p-3 text-left border-2 flex items-center gap-3 transition-all cursor-pointer ${
              activeManualSection === 'casos'
                ? 'bg-[#2563eb] border-[#111113] text-white font-bold'
                : 'bg-white border-[#111113]/20 text-[#111113]/80 hover:bg-[#f2efeb]/50'
            }`}
          >
            <GitCommit className="w-4 h-4 shrink-0" />
            <div className="text-left font-mono">
              <p className="text-xs uppercase font-bold">4. Ejemplo Piloto</p>
              <p className="text-[9px] opacity-80">Flujo de 30 días n8n/Make</p>
            </div>
          </button>
        </div>

        {/* Contenido Visual Interactivo */}
        <div className="lg:col-span-8 bg-[#f2efeb]/10 border-2 border-[#111113] p-6 space-y-6">
          {activeManualSection === 'intro' && (
            <div className="space-y-4">
              <h4 className="text-lg font-syne font-extrabold text-[#111113] uppercase">
                1. Filosofía MAPA IA™: Automatiza Problemas, No Herramientas
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-mono">
                La metodología MAPA IA™ (Mapear, Analizar, Priorizar, Automatizar) desarrollada por Sergio Hansen, parte de un principio inflexible: 
                <strong className="text-[#111113] bg-[#f2efeb] px-1 py-0.5"> la tecnología sin un diagnóstico operativo previo es solo gasto.</strong>
              </p>

              <div className="border-l-4 border-[#2563eb] pl-4 py-1 font-mono text-xs text-slate-800 bg-[#f2efeb]/40 p-3">
                <strong>La Regla de Oro del Retorno:</strong> Si una automatización no te libera al menos una hora semanal de fricción o estrés operativo para reenfocarte en ventas o crecimiento estratégico, no debe ser automatizada en tus primeros 30 días.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white border border-[#111113]/30">
                  <p className="text-xs font-bold text-[#111113] uppercase font-mono mb-1">❌ Lo que hace la mayoría:</p>
                  <p className="text-[11px] text-slate-500 font-mono leading-relaxed">
                    Compran licencias de n8n, ChatGPT o Make y se preguntan "¿Qué puedo hacer?". Esto genera flujos inútiles que no solucionan cuellos de botella reales y sobre-complican la operación.
                  </p>
                </div>
                <div className="p-4 bg-white border border-[#111113]/30">
                  <p className="text-xs font-bold text-[#2563eb] uppercase font-mono mb-1">✅ Lo que propone MAPA IA™:</p>
                  <p className="text-[11px] text-slate-500 font-mono leading-relaxed">
                    Mapea el negocio, calcula el costo mensual de las tareas repetitivas en la Auditoría Express, prioriza la ganadora, y solo entonces se diseña la lógica usando herramientas precisas del directorio 2026.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'registro' && (
            <div className="space-y-4">
              <h4 className="text-lg font-syne font-extrabold text-[#111113] uppercase">
                2. Ejemplos de Registro de Datos y Parámetros
              </h4>
              <p className="text-xs text-slate-700 font-mono leading-relaxed">
                A continuación se muestra un ejemplo exacto de cómo registrar y evaluar una tarea repetitiva en la plataforma para simular su retorno.
              </p>

              {/* Ejemplo de registro interactivo */}
              <div className="bg-white border-2 border-[#111113] p-4 font-mono space-y-3">
                <div className="flex justify-between items-center border-b border-[#111113]/10 pb-2">
                  <span className="text-[10px] font-bold uppercase text-[#2563eb]">FICHA DE REGISTRO EN VIVO (EJEMPLO)</span>
                  <span className="text-[9px] bg-[#f2efeb] px-1.5 py-0.5 border border-[#111113]/30 font-bold">ID: T-01</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-left">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">1. TAREA / DOLOR IDENTIFICADO</p>
                    <p className="font-bold text-[#111113]">"Responder consultas de prospectos por WhatsApp"</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">2. ÁREA OPERATIVA</p>
                    <p className="font-bold text-[#111113]">Ventas & Marketing</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">3. FRECUENCIA SEMANALES</p>
                    <p className="font-bold text-[#111113]">25 veces por semana</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">4. TIEMPO POR EVENTO</p>
                    <p className="font-bold text-[#111113]">12 minutos (5 horas/semana perdidas)</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">5. VALOR COSTO HORA</p>
                    <p className="font-bold text-[#111113]">$30 USD/hora</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">6. DOLOR OPERATIVO (ESTRÉS)</p>
                    <p className="font-bold text-amber-600">4 / 5 (Fricción media)</p>
                  </div>
                </div>

                <div className="border-t border-[#111113]/10 pt-3 flex flex-wrap justify-between items-center text-xs gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">PÉRDIDA ANUAL DE TIEMPO</span>
                    <span className="font-black text-[#111113]">260 Horas / año</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">PÉRDIDA ANUAL FINANCIERA</span>
                    <span className="font-black text-rose-600">$7,800 USD fugados</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#2563eb] font-bold block">PRIORIDAD DE IMPLEMENTACIÓN</span>
                    <span className="font-mono bg-[#2563eb]/10 text-[#2563eb] px-2 py-0.5 font-bold">22/25 (Súper Crítica)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'funciones' && (
            <div className="space-y-4">
              <h4 className="text-lg font-syne font-extrabold text-[#111113] uppercase">
                3. Secciones del Software y Funciones Asociadas
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-mono">
                La plataforma de software MAPA IA™ está estructurada en pestañas dinámicas con funciones altamente enfocadas en el diagnóstico analítico:
              </p>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex gap-3 items-start">
                  <span className="bg-[#111113] text-white font-bold p-1 px-2.5 text-[10px] shrink-0">1</span>
                  <div>
                    <p className="font-bold text-[#111113] uppercase">Módulo Mapear (Auditoría & Mapa de Procesos)</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      Permite registrar las tareas operativas una a una. Cuenta con la opción "Importar desde Catálogo" para precargar flujos validados, y "Mapa de Procesos" para definir Entradas, Pasos y Salidas operativas.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="bg-[#111113] text-white font-bold p-1 px-2.5 text-[10px] shrink-0">2</span>
                  <div>
                    <p className="font-bold text-[#111113] uppercase">Módulo Analizar (Diagnóstico & Reportes)</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      Consolida los números. Muestra gráficos interactivos del desglose de costos por áreas (Ventas, Administración, etc.) y calcula el retorno financiero de un despliegue escalonado a 12 meses.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="bg-[#111113] text-white font-bold p-1 px-2.5 text-[10px] shrink-0">3</span>
                  <div>
                    <p className="font-bold text-[#111113] uppercase">Módulo Priorizar (Matriz de Selección IA)</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      Aplica la Matriz multivariable para cada tarea. Permite ajustar manualmente la Frecuencia, Impacto, Dolor, Facilidad y Riesgo de cada tarea registrada para determinar la tarea Piloto.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="bg-[#111113] text-white font-bold p-1 px-2.5 text-[10px] shrink-0">4</span>
                  <div>
                    <p className="font-bold text-[#111113] uppercase">Módulo Automatizar (Diseño de Flujo Piloto)</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      Permite estructurar técnicamente la automatización ganadora definiendo el disparador, las variables, la lógica inteligente y los controles de aprobación antes de lanzar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'casos' && (
            <div className="space-y-4">
              <h4 className="text-lg font-syne font-extrabold text-[#111113] uppercase">
                4. Estructura del Primer Flujo Piloto de 30 Días
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-mono">
                La automatización de un proceso priorizado debe cumplir de forma rigurosa la siguiente anatomía lógica para evitar errores operativos:
              </p>

              <div className="bg-[#f2efeb] p-4 border border-[#111113]/30 space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#2563eb] rounded-full inline-block animate-ping" />
                  <span className="font-bold text-[#111113] uppercase">EJEMPLO: ENVÍO DE COTIZACIÓN + REGISTRO CRM</span>
                </div>

                <div className="space-y-2 text-[11px] text-slate-650">
                  <p>
                    <strong className="text-[#111113] block font-bold">1. DISPARADOR (TRIGGER):</strong>
                    Se recibe una nueva respuesta en el formulario web de Typeform.
                  </p>
                  <p>
                    <strong className="text-[#111113] block font-bold">2. EXTRACCIÓN Y MAPEO:</strong>
                    Se extraen las variables: <code className="bg-white px-1">nombre</code>, <code className="bg-white px-1">correo</code>, y <code className="bg-white px-1">solicitud_presupuesto</code>.
                  </p>
                  <p>
                    <strong className="text-[#111113] block font-bold">3. REGLA LÓGICA IA:</strong>
                    La IA analiza si el monto solicitado es inferior a $2,000 USD. Si es así, asigna plantilla comercial estándar. Si es superior, envía alerta prioritaria de llamada.
                  </p>
                  <p>
                    <strong className="text-[#111113] block font-bold">4. CONTROL HUMANO RECOMENDADO:</strong>
                    El borrador de la cotización se almacena en Gmail y se envía una notificación por Slack al comercial. El comercial revisa y pulsa el botón "Aprobar y Enviar" para concretar el despacho.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
