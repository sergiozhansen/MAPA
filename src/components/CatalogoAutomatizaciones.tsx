import React, { useState } from 'react';
import { CATALOGO_AUTOMATIZACIONES, DIRECTORIO_HERRAMIENTAS_2026, CatalogItem, ToolItem } from '../data/catalogo';
import { Search, Sparkles, Plus, Clock, Cpu, CheckCircle, AppWindow, Wrench, ChevronRight, HelpCircle, BookOpen, TrendingUp } from 'lucide-react';
import CalculadoraEscalamiento from './CalculadoraEscalamiento';

interface CatalogoAutomatizacionesProps {
  onImportItem: (item: CatalogItem) => void;
  importedIds: string[];
}

export default function CatalogoAutomatizaciones({
  onImportItem,
  importedIds
}: CatalogoAutomatizacionesProps) {
  const [subSection, setSubSection] = useState<'catalogo' | 'calculadora' | 'directorio'>('catalogo');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  // Categories for Catalog
  const catalogCategories = ['Todos', 'Ventas', 'Administración', 'Marketing', 'Atención al Cliente', 'Operaciones', 'Uso personal'];
  
  // Categories for Tools Directory
  const toolCategories = ['Todos', 'Automatización', 'Contenido', 'Ventas', 'Atención al cliente', 'Productividad', 'Agentes IA'];

  // Reset category on sub-tab switch to safeguard filter bounds
  const handleSubTabSwitch = (tab: 'catalogo' | 'calculadora' | 'directorio') => {
    setSubSection(tab);
    setSearchTerm('');
    setActiveCategory('Todos');
  };

  // Filter Catalog Items
  const filteredCatalogItems = CATALOGO_AUTOMATIZACIONES.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.problem.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tool.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === 'Todos' || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // Filter Tool Items
  const filteredToolItems = DIRECTORIO_HERRAMIENTAS_2026.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.useCase.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Normalize category match strictly
    const matchesCategory = activeCategory === 'Todos' || 
      item.category.toLowerCase() === activeCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in" id="catalogo-section">
      {/* Sub-Header Metodológico MAPA IA */}
      <div className="bg-white border-2 border-[#111113] text-[#111113] rounded-none p-6 md:p-8 relative overflow-hidden shadow-none">
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-[#111113] text-white px-2.5 py-1 rounded-none border-0">
              Material Avanzado Método M.A.P.A.™
            </span>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-[#2563eb] text-white px-2.5 py-1 rounded-none border-0">
              Versión 2026
            </span>
          </div>
          
          <div className="space-y-1.5 md:max-w-3xl">
            <h2 className="text-xl md:text-3xl font-syne font-extrabold text-[#111113] tracking-tight flex items-center gap-2 uppercase">
              <Cpu className="w-5.5 h-5.5 text-[#2563eb] shrink-0" />
              Catálogo Ampliado de Automatizaciones
            </h2>
            <p className="text-[#111113]/80 text-xs md:text-sm leading-relaxed text-left">
              Combina la <b>Sección 5 (Catálogo ampliado)</b> para integrar flujos prácticos directamente a tu hoja de auditoría,
              y el <b>Bono #2 (Directorio herramientas 2026)</b> para definir el stack tecnológico ideal para tu primer prototipo.
            </p>
          </div>

          {/* Sub-nav de pestañas de catálogo */}
          <div className="flex p-1 bg-[#f2efeb] border-2 border-[#111113] rounded-none self-start max-w-2xl mt-2 w-full sm:w-auto">
            <button
              onClick={() => handleSubTabSwitch('catalogo')}
              className={`flex-1 py-1.5 px-2 md:px-4 rounded-none text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                subSection === 'catalogo'
                  ? 'bg-[#2563eb] text-white shadow-none font-bold'
                  : 'text-[#111113]/70 hover:text-[#111113] font-medium'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              Catálogo (120)
            </button>
            <button
              onClick={() => handleSubTabSwitch('calculadora')}
              className={`flex-1 py-1.5 px-2 md:px-4 rounded-none text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                subSection === 'calculadora'
                  ? 'bg-[#2563eb] text-white shadow-none font-bold'
                  : 'text-[#111113]/70 hover:text-[#111113] font-medium'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              Calculadora
            </button>
            <button
              onClick={() => handleSubTabSwitch('directorio')}
              className={`flex-1 py-1.5 px-2 md:px-4 rounded-none text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                subSection === 'directorio'
                  ? 'bg-[#2563eb] text-white shadow-none font-bold'
                  : 'text-[#111113]/70 hover:text-[#111113] font-medium'
              }`}
            >
              <Wrench className="w-3.5 h-3.5 shrink-0" />
              Directorio (Bono #2)
            </button>
          </div>
        </div>
      </div>

      {/* Regla Central de Filosofía MAPA IA */}
      <div className="bg-[#f2efeb]/65 border-2 border-[#111113] rounded-none p-4 flex gap-3 items-start shadow-none">
        <HelpCircle className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
        <div className="text-left">
          <p className="text-xs font-mono font-bold text-[#111113] uppercase tracking-wide">
            Filosofía MAPA IA™: "No automatices herramientas. Automatiza problemas"
          </p>
          <p className="text-[11px] text-[#111113]/85 leading-normal mt-0.5">
            Identifica primero las ineficiencias de tu proceso. Una vez priorizada la tarea repetitiva relevante, selecciona los conectores correspondientes de este directorio para dar vida al flujo. No empieces configurando automatizaciones complejas que tu negocio aún no requiere.
          </p>
        </div>
      </div>

      {/* Controles de Búsqueda y Categorías */}
      {subSection !== 'calculadora' && (
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          {/* Filtros de Categorías Dinámicos */}
          <div className="flex flex-wrap gap-1.5 self-start">
            {subSection === 'catalogo' ? (
              catalogCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-none text-xs font-mono font-bold cursor-pointer transition-all ${
                    activeCategory === cat
                      ? 'bg-[#111113] text-white shadow-none font-bold'
                      : 'bg-white text-[#111113]/80 hover:text-[#111113] border-2 border-[#111113]'
                  }`}
                >
                  {cat}
                </button>
              ))
            ) : (
              toolCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-none text-xs font-mono font-bold cursor-pointer transition-all ${
                    activeCategory === cat
                      ? 'bg-[#111113] text-white shadow-none font-bold'
                      : 'bg-white text-[#111113]/80 hover:text-[#111113] border-2 border-[#111113]'
                  }`}
                >
                  {cat}
                </button>
              ))
            )}
          </div>

          {/* Input de Búsqueda de alta visibilidad */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#111113]/60 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                subSection === 'catalogo'
                  ? "Buscar por flujo, problema o herramienta..."
                  : "Buscar herramientas por utilidad o caso..."
              }
              className="w-full pl-9 pr-4 py-2 bg-white border-2 border-[#111113] rounded-none text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#2563eb] transition-all"
            />
          </div>
        </div>
      )}

      {/* RENDER VIEW 1: CATALOGO DE AUTOMATIZACIONES (SECCIÓN 5) */}
      {subSection === 'catalogo' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="catalog-grid">
          {filteredCatalogItems.map((item) => {
            const isImported = importedIds.includes(item.name);
            
            return (
              <div
                key={item.id}
                className="bg-white border-2 border-[#111113] rounded-none p-5 hover:bg-[#f2efeb]/15 transition-all flex flex-col justify-between group space-y-4 relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono font-bold text-[#2563eb] uppercase tracking-widest bg-[#2563eb]/5 px-2.5 py-0.5 rounded-none border border-[#2563eb]/30">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-[#111113]/60 font-mono font-bold bg-[#f2efeb] px-1.5 py-0.5 rounded-none border border-[#111113]/25">
                      Ref: {item.id}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <h4 className="font-syne font-extrabold text-[#111113] text-sm md:text-base leading-snug group-hover:text-[#2563eb] transition-colors uppercase">
                      {item.name}
                    </h4>
                    <div className="text-[11px] text-[#111113]/85 leading-relaxed">
                      <b className="text-[#111113] block text-[10px] font-mono uppercase tracking-wider mb-1">Problema y Flujo Validado:</b>
                      <p className="bg-[#f2efeb]/30 p-2.5 border border-[#111113]/10 font-mono text-xs text-left">
                        {item.problem}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5 pt-3.5 border-t-2 border-[#111113]/10">
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div className="flex items-center gap-1.5 text-[#111113] bg-[#f2efeb] p-1.5 rounded-none border border-[#111113]/35">
                      <Clock className="w-3.5 h-3.5 text-[#2563eb] shrink-0" />
                      <span className="truncate">Ahorro: <b>{item.savingsHours}h/sem</b></span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#111113] bg-[#f2efeb] p-1.5 rounded-none border border-[#111113]/35" title={item.tool}>
                      <Cpu className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="font-bold truncate">{item.tool.split(',')[0]} + IA</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className={`text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-none border ${
                      item.difficulty === 'Baja'
                        ? 'bg-emerald-50 text-emerald-775 border-emerald-300'
                        : item.difficulty === 'Media'
                        ? 'bg-amber-50 text-amber-705 border-amber-300'
                        : 'bg-rose-50 text-rose-705 border-rose-300'
                    }`}>
                      Dificultad: {item.difficulty}
                    </span>

                    {isImported ? (
                      <span className="text-[9px] text-emerald-700 font-mono font-bold flex items-center gap-1 bg-emerald-50 border border-emerald-300 p-1 px-2.5 rounded-none uppercase">
                        <CheckCircle className="w-3.5 h-3.5 fill-emerald-500/15 text-emerald-500" />
                        Importado
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          onImportItem(item);
                          window.open(item.templateUrl, '_blank', 'noopener,noreferrer');
                        }}
                        aria-label={`Importar a Auditoría y abrir template: ${item.name}`}
                        className="px-3 py-1.5 bg-[#2563eb] hover:bg-[#2563eb]/90 active:translate-y-[1px] text-white rounded-none text-xs font-mono font-bold cursor-pointer transition-all flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Importar a Auditoría
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredCatalogItems.length === 0 && (
            <div className="col-span-full text-center py-16 border-2 border-dashed border-[#111113]/20 rounded-none bg-white">
              <Search className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-[#111113] font-bold text-sm uppercase font-syne">No encontramos automatizaciones que coincidan con la búsqueda.</p>
              <p className="text-[#111113]/60 text-xs mt-1 font-mono">Prueba reajustando la palabra clave o el filtro de área.</p>
            </div>
          )}
        </div>
      )}

      {/* RENDER VIEW 1.5: CALCULADORA DE ESCALAMIENTO INTERACTIVA */}
      {subSection === 'calculadora' && (
        <CalculadoraEscalamiento />
      )}

      {/* RENDER VIEW 2: DIRECTORIO DE HERRAMIENTAS IA (BONO #2 - CONTEXTO 2026) */}
      {subSection === 'directorio' && (
        <div className="space-y-5" id="directorio-section">
          {/* Tarjeta de Resumen Estadístico Directivo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border-2 border-[#111113] p-4 rounded-none flex items-center gap-3 shadow-none">
              <div className="p-3 bg-[#f2efeb] text-[#111113] rounded-none border border-[#111113] shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="text-left font-mono">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Elementos</p>
                <p className="text-base font-black text-[#111113]">{DIRECTORIO_HERRAMIENTAS_2026.length} Herramientas IA</p>
              </div>
            </div>
            <div className="bg-white border-2 border-[#111113] p-4 rounded-none flex items-center gap-3 shadow-none">
              <div className="p-3 bg-[#f2efeb] text-[#111113] rounded-none border border-[#111113] shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-left font-mono">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Categorías</p>
                <p className="text-base font-black text-[#111113]">6 Clotas de Trabajo</p>
              </div>
            </div>
            <div className="bg-white border-2 border-[#111113] p-4 rounded-none flex items-center gap-3 shadow-none">
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-none border border-emerald-300 shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="text-left font-mono">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Metodología 2026</p>
                <p className="text-base font-black text-[#111113]">Validado al 100%</p>
              </div>
            </div>
          </div>

          {/* Grid de herramientas interactivas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredToolItems.map((tool, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-[#111113] rounded-none p-5 hover:bg-[#f2efeb]/10 transition-all flex flex-col justify-between text-left relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#2563eb] bg-[#2563eb]/5 border border-[#2563eb]/35 px-2 py-0.5 rounded-none">
                      {tool.category}
                    </span>
                    <span className={`text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-none border ${
                      tool.complexity === 'Baja'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : tool.complexity === 'Media'
                        ? 'bg-amber-50 text-amber-700 border-amber-300'
                        : 'bg-rose-50 text-rose-705 border-rose-300'
                    }`}>
                      Complejidad: {tool.complexity}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-syne font-extrabold text-[#111113] flex items-center gap-1.5 uppercase tracking-tight">
                      <AppWindow className="w-4 h-4 text-[#2563eb]" />
                      {tool.name}
                    </h4>
                    <p className="text-[#111113]/85 text-xs mt-1.5 leading-relaxed font-mono">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t-2 border-[#111113]/10 space-y-1.5">
                  <p className="text-[10px] font-mono font-bold text-[#111113] uppercase tracking-wide flex items-center gap-1">
                    <ChevronRight className="w-3.5 h-3.5 text-[#2563eb]" />
                    Casos de Uso Recomendados (2026):
                  </p>
                  <p className="text-[#111113]/85 text-[11px] leading-relaxed bg-[#f2efeb]/50 p-2 border border-[#111113]/15 font-mono text-left">
                    {tool.useCase}
                  </p>
                </div>
              </div>
            ))}

            {filteredToolItems.length === 0 && (
              <div className="col-span-full text-center py-16 border-2 border-dashed border-[#111113]/20 rounded-none bg-white">
                <Wrench className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-[#111113] font-bold text-sm uppercase font-syne">No encontramos herramientas en el directorio bajo ese filtro.</p>
                <p className="text-[#111113]/60 text-xs mt-1 font-mono">Prueba reajustando la palabra clave o el filtro de área.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
